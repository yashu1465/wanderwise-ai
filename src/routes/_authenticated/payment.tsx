import { useMemo, useRef, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { z } from "zod";
import { toast } from "sonner";
import { Loader2, Lock } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { bookingsQuery } from "@/lib/queries";
import { formatMoney, makeBookingRef } from "@/lib/format";
import { useActiveTrip } from "@/hooks/use-active-trip";
import { isActiveBooking } from "@/lib/booking-status";
import {
  ESTIMATE_LABEL,
  POOL_LABELS,
  buildTripContext,
  checkBudget,
  getTripOptions,
  isBookableCategory,
} from "@/lib/price-estimates";

export const Route = createFileRoute("/_authenticated/payment")({
  // Option ids can be long (they contain place names), so the old 40-character
  // limit rejected many of them before the page could even load.
  validateSearch: z.object({ option: z.string().max(300).default("") }),
  head: () => ({
    meta: [
      { title: "Checkout — Voyagr" },
      { name: "description", content: "Review your selection and complete a demo checkout." },
      { property: "og:title", content: "Checkout — Voyagr" },
      { property: "og:description", content: "Demo checkout for your travel booking." },
    ],
  }),
  component: PaymentPage,
});

const traveller = z.object({
  name: z.string().trim().min(2, "Enter the traveller name").max(80),
  email: z.string().trim().email("Enter a valid email").max(255),
  phone: z.string().trim().min(6, "Enter a valid phone number").max(20),
});

function Notice({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Card className="mx-auto max-w-2xl shadow-card">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{children}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-wrap gap-2">
        <Button asChild>
          <Link to="/options">Back to options</Link>
        </Button>
        <Button asChild variant="outline">
          <Link to="/bookings">My bookings</Link>
        </Button>
      </CardContent>
    </Card>
  );
}

function PaymentPage() {
  const { option: optionId } = Route.useSearch();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { trip, isLoading: tripLoading } = useActiveTrip();
  const { data: bookings = [], isLoading: bookingsLoading } = useQuery(bookingsQuery());

  const [method, setMethod] = useState("card");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    card: "",
    expiry: "",
    cvv: "",
    upi: "",
  });
  // One reference per checkout attempt: repeated clicks can never create two bookings.
  const [attemptRef] = useState(() => makeBookingRef());
  const inFlight = useRef(false);

  // Rebuild the chosen option from the active trip. It is NEVER replaced by a different option.
  const found = useMemo(() => {
    if (!trip || !optionId) return null;
    const option = getTripOptions({ source: trip.source, destination: trip.destination }).options.find(
      (o) => o.id === optionId,
    );
    if (!option) return null;
    const ctx = buildTripContext(trip);
    return { option, ctx, check: checkBudget(option, ctx) };
  }, [trip, optionId]);

  const duplicate = useMemo(() => {
    if (!found || !trip) return undefined;
    return bookings.find(
      (b) =>
        isActiveBooking(b) &&
        b.trip_id === trip.id &&
        b.title === found.option.title &&
        b.type === found.option.category,
    );
  }, [bookings, found, trip]);

  const pay = useMutation({
    mutationFn: async () => {
      if (!found || !trip) throw new Error("This option is no longer available for your trip.");
      const estimate = found.check.estimate;
      if (!isBookableCategory(found.option.category) || found.check.status !== "within" || !estimate) {
        throw new Error("This option can't be booked: it has no estimate inside your budget.");
      }
      const parsed = traveller.safeParse(form);
      if (!parsed.success) throw new Error(parsed.error.issues[0]?.message ?? "Check your details");
      if (method === "card" && form.card.replace(/\s/g, "").length < 12) {
        throw new Error("Enter a valid card number");
      }
      if (method === "upi" && !form.upi.includes("@")) {
        throw new Error("Enter a UPI ID like name@bank");
      }
      const { data: auth } = await supabase.auth.getUser();
      if (!auth.user) throw new Error("Sign in first");

      // Already saved by an earlier click of this same attempt? Then reuse it.
      const { data: sameRef } = await supabase
        .from("bookings")
        .select("booking_ref")
        .eq("user_id", auth.user.id)
        .eq("booking_ref", attemptRef)
        .limit(1);
      if (sameRef && sameRef.length > 0) return attemptRef;

      // Same option already actively booked on this trip? Don't book it twice.
      const { data: existing, error: existingError } = await supabase
        .from("bookings")
        .select("booking_ref")
        .eq("user_id", auth.user.id)
        .eq("trip_id", trip.id)
        .eq("title", found.option.title)
        .eq("type", found.option.category)
        .neq("status", "cancelled")
        .neq("status", "failed")
        .limit(1);
      if (existingError) throw new Error(existingError.message);
      if (existing && existing.length > 0) {
        throw new Error("You already have an active booking for this option on this trip.");
      }

      await new Promise((r) => setTimeout(r, 1200)); // simulated demo processing

      const { error } = await supabase.from("bookings").insert({
        user_id: auth.user.id,
        trip_id: trip.id,
        booking_ref: attemptRef,
        title: found.option.title,
        provider: found.option.badge,
        type: found.option.category,
        price: estimate.total,
        status: "confirmed",
        payment_method: `demo-${method}`,
        image_url: null,
        traveler_details: {
          ...parsed.data,
          demo: true,
          estimate: true,
          option: {
            id: found.option.id,
            category: found.option.category,
            title: found.option.title,
            destination: found.option.destination,
            route: found.option.location,
            basis: estimate.basis,
          },
        },
      });
      if (error) throw new Error(error.message);
      return attemptRef;
    },
    onSuccess: async (ref) => {
      await queryClient.invalidateQueries({ queryKey: ["bookings"] });
      toast.success("Demo booking saved. No real payment was made.");
      navigate({ to: "/confirmation", search: { ref } });
    },
    onError: (e) => toast.error(e.message),
    onSettled: () => {
      inFlight.current = false;
    },
  });

  function handlePay() {
    if (inFlight.current || pay.isPending) return;
    inFlight.current = true;
    pay.mutate();
  }

  if (tripLoading) return <p className="text-muted-foreground">Loading your trip…</p>;

  if (!trip) {
    return (
      <Notice title="No trip selected">
        Create or select a trip first, then pick an option to book.
      </Notice>
    );
  }

  if (!optionId) {
    return <Notice title="No option selected">Choose a flight, hotel or rental car on the Options page first.</Notice>;
  }

  if (!found) {
    return (
      <Notice title="We couldn't find that option">
        It isn't available for your current trip ({trip.source} → {trip.destination}). If you switched
        trips, go back to Options and choose again. Nothing was booked and no other option was
        substituted.
      </Notice>
    );
  }

  const { option, ctx, check } = found;
  const estimate = check.estimate;

  if (!isBookableCategory(option.category)) {
    return (
      <Notice title="This option can't be booked">
        {option.title} is for planning only. In this app only flights, hotels and rental cars can be
        booked in demo checkout.
      </Notice>
    );
  }

  if (!estimate) {
    return (
      <Notice title="No estimate for this option">
        "{ctx.origin}" isn't one of the cities in this app's data, so this route can't be checked
        against your budget and can't be booked here. Check live prices with an airline or flight
        search site.
      </Notice>
    );
  }

  if (check.status === "over") {
    return (
      <Notice title="Over your budget">
        The estimated {formatMoney(estimate.total)} is above your{" "}
        {POOL_LABELS[check.pool].toLowerCase()} allowance of {formatMoney(check.poolAmount)}. We haven't
        changed your budget and haven't booked anything.
      </Notice>
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Checkout</h1>
        <p className="mt-1 text-muted-foreground">
          Demo payment: no real money is processed, no payment provider is connected, and no card data
          is stored.
        </p>
      </div>

      {duplicate && (
        <div className="rounded-xl border border-destructive/40 bg-destructive/10 p-3 text-sm">
          You already have an active booking for this option on this trip (reference{" "}
          <span className="font-mono">{duplicate.booking_ref}</span>). Cancel it in{" "}
          <Link to="/bookings" className="underline">
            My bookings
          </Link>{" "}
          first if you want to book it again.
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-5">
        <Card className="shadow-card lg:col-span-3">
          <CardHeader>
            <CardTitle>Traveller & demo payment</CardTitle>
            <CardDescription>
              This saves a demo booking to your account. Nothing is emailed or issued.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">Full name</Label>
                <Input
                  id="name"
                  maxLength={80}
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  maxLength={255}
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="phone">Phone</Label>
                <Input
                  id="phone"
                  maxLength={20}
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </div>
            </div>

            <Separator />

            <RadioGroup value={method} onValueChange={setMethod} className="grid gap-3 sm:grid-cols-3">
              {[
                { id: "card", label: "Card (demo)" },
                { id: "upi", label: "UPI (demo)" },
                { id: "netbanking", label: "Net banking (demo)" },
              ].map((m) => (
                <Label
                  key={m.id}
                  htmlFor={m.id}
                  className="flex cursor-pointer items-center gap-2 rounded-xl border border-border p-3"
                >
                  <RadioGroupItem id={m.id} value={m.id} />
                  {m.label}
                </Label>
              ))}
            </RadioGroup>

            {method === "card" && (
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="space-y-2 sm:col-span-3">
                  <Label htmlFor="card">Card number</Label>
                  <Input
                    id="card"
                    inputMode="numeric"
                    maxLength={19}
                    placeholder="4242 4242 4242 4242"
                    value={form.card}
                    onChange={(e) => setForm({ ...form, card: e.target.value })}
                  />
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="expiry">Expiry</Label>
                  <Input
                    id="expiry"
                    maxLength={5}
                    placeholder="MM/YY"
                    value={form.expiry}
                    onChange={(e) => setForm({ ...form, expiry: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cvv">CVV</Label>
                  <Input
                    id="cvv"
                    maxLength={4}
                    value={form.cvv}
                    onChange={(e) => setForm({ ...form, cvv: e.target.value })}
                  />
                </div>
              </div>
            )}

            {method === "upi" && (
              <div className="space-y-2">
                <Label htmlFor="upi">UPI ID</Label>
                <Input
                  id="upi"
                  placeholder="name@bank"
                  maxLength={60}
                  value={form.upi}
                  onChange={(e) => setForm({ ...form, upi: e.target.value })}
                />
              </div>
            )}

            <p className="text-xs text-muted-foreground">
              Demo mode: no payment gateway is configured, so no real payment can happen here. Booking
              this only saves a demo record. A real payment provider would have to be connected before
              any real money could move.
            </p>

            <Button
              className="w-full"
              onClick={handlePay}
              disabled={pay.isPending || bookingsLoading || !!duplicate}
            >
              {pay.isPending ? (
                <Loader2 className="mr-2 size-4 animate-spin" />
              ) : (
                <Lock className="mr-2 size-4" />
              )}
              {pay.isPending ? "Processing demo payment…" : `Complete demo booking · ${formatMoney(estimate.total)} (estimate)`}
            </Button>
          </CardContent>
        </Card>

        <Card className="h-fit shadow-card lg:col-span-2">
          <CardHeader>
            <CardTitle>Booking summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <p className="font-medium">{option.title}</p>
              <p className="text-sm text-muted-foreground">{option.subtitle}</p>
              <p className="mt-1 text-sm text-muted-foreground">{option.location}</p>
            </div>
            <div className="flex flex-wrap gap-1">
              <Badge variant="outline">{option.badge}</Badge>
              <Badge variant="secondary">Demo booking</Badge>
            </div>
            <Separator />
            <div className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Trip</span>
                <span>
                  {trip.source} → {trip.destination}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Travellers</span>
                <span>{ctx.travelers}</span>
              </div>
            </div>
            <Separator />
            <div className="flex justify-between text-base font-semibold">
              <span>Estimated total</span>
              <span>{formatMoney(estimate.total)}</span>
            </div>
            <p className="text-xs text-muted-foreground">{estimate.basis}</p>
            <p className="text-xs text-muted-foreground">
              {ESTIMATE_LABEL}. This is not a live fare or a quote.
            </p>
            <p className="text-xs text-muted-foreground">
              Fits your {POOL_LABELS[check.pool].toLowerCase()} allowance of {formatMoney(check.poolAmount)}.
            </p>
            <Button asChild variant="ghost" size="sm" className="w-full">
              <Link to="/options">Change selection</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}