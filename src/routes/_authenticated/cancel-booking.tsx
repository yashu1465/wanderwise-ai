import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Ban, CheckCircle2, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { formatMoney } from "@/lib/format";

export const Route = createFileRoute("/_authenticated/cancel-booking")({
  head: () => ({
    meta: [
      { title: "Cancel a booking — Voyagr" },
      { name: "description", content: "Cancel your saved bookings." },
    ],
  }),
  component: CancelBookingPage,
});

// Generated Supabase types may not know every column, so use an untyped handle.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const bookingsTable = () => (supabase as any).from("bookings");

const REASONS = [
  "Change in travel plans",
  "Personal or family emergency",
  "Health-related issues",
  "Financial reasons",
  "Found a better deal",
  "Change of destination",
  "Booking made by mistake",
  "Visa or documentation issues",
  "Transportation or accommodation issues",
  "Other",
] as const;

type BookingRow = {
  id: string;
  status?: string | null;
  created_at?: string | null;
  booked_at?: unknown;
  title?: unknown;
  option_title?: unknown;
  destination?: unknown;
  destination_city?: unknown;
  provider?: unknown;
  booking_type?: unknown;
  type?: unknown;
  booking_ref?: unknown;
  total_price?: unknown;
  amount?: unknown;
  total?: unknown;
  price?: unknown;
  travel_date?: unknown;
  start_date?: unknown;
  check_in?: unknown;
};

type Done = {
  id: string;
  title: string;
  ref: string | null;
  reason: string;
  notes: string;
  cancelledAt: string;
};

function text(v: unknown): string | null {
  return typeof v === "string" && v.trim() ? v : null;
}
function num(v: unknown): number | null {
  if (typeof v === "number" && Number.isFinite(v)) return v;
  if (typeof v === "string" && v.trim() !== "" && Number.isFinite(Number(v))) return Number(v);
  return null;
}
function titleOf(b: BookingRow): string {
  return text(b.title) ?? text(b.option_title) ?? text(b.destination) ?? text(b.destination_city) ?? "Booking";
}
function amountOf(b: BookingRow): number | null {
  return num(b.total_price) ?? num(b.amount) ?? num(b.total) ?? num(b.price);
}
function travelDateOf(b: BookingRow): string | null {
  return text(b.travel_date) ?? text(b.start_date) ?? text(b.check_in);
}
function bookedOn(b: BookingRow): string | null {
  const raw = text(b.booked_at) ?? text(b.created_at);
  return raw ? new Date(raw).toLocaleDateString() : null;
}
function statusOf(b: BookingRow): string {
  return (b.status ?? "pending").toString().toLowerCase();
}
function canCancel(b: BookingRow): boolean {
  const s = statusOf(b);
  return s === "pending" || s === "confirmed";
}

function Detail({ label, value }: { label: string; value: string | null }) {
  if (!value) return null;
  return (
    <p className="text-sm text-muted-foreground">
      <span className="font-medium text-foreground">{label}:</span> {value}
    </p>
  );
}

function BookingSummary({ b }: { b: BookingRow }) {
  const amount = amountOf(b);
  return (
    <div className="space-y-1">
      <p className="font-semibold leading-tight">{titleOf(b)}</p>
      <Detail label="Booking ID" value={text(b.booking_ref) ?? b.id} />
      <Detail label="Destination" value={text(b.destination) ?? text(b.destination_city)} />
      <Detail label="Provider" value={text(b.provider)} />
      <Detail label="Type" value={text(b.booking_type) ?? text(b.type)} />
      <Detail label="Booked on" value={bookedOn(b)} />
      <Detail label="Travel date" value={travelDateOf(b)} />
      <Detail label="Total (estimate)" value={amount !== null ? formatMoney(amount) : null} />
    </div>
  );
}

function CancelBookingPage() {
  const queryClient = useQueryClient();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [reason, setReason] = useState("");
  const [notes, setNotes] = useState("");
  const [confirming, setConfirming] = useState(false);
  const [done, setDone] = useState<Done | null>(null);

  const query = useQuery({
    queryKey: ["bookings-cancel"],
    queryFn: async (): Promise<BookingRow[]> => {
      const { data: auth } = await supabase.auth.getUser();
      if (!auth.user) throw new Error("Please sign in first");
      const { data, error } = await bookingsTable()
        .select("*")
        .eq("user_id", auth.user.id)
        .order("created_at", { ascending: false });
      if (error) throw new Error(error.message);
      return (data ?? []) as BookingRow[];
    },
  });

  const eligible = useMemo(() => (query.data ?? []).filter(canCancel), [query.data]);
  const selected = eligible.find((b) => b.id === selectedId) ?? null;

  const cancel = useMutation({
    mutationFn: async (input: { b: BookingRow; reason: string; notes: string }): Promise<Done> => {
      const { data: auth } = await supabase.auth.getUser();
      if (!auth.user) throw new Error("Please sign in first");
      const cancelledAt = new Date().toISOString();
      // Only rows that are still pending/confirmed are updated, so a repeat click can't cancel twice.
      const { data, error } = await bookingsTable()
        .update({
          status: "cancelled",
          cancellation_reason: input.reason,
          cancellation_notes: input.notes.trim() || null,
          cancelled_at: cancelledAt,
          refund_status: "not_applicable",
          refund_amount: 0,
        })
        .eq("id", input.b.id)
        .eq("user_id", auth.user.id)
        .in("status", ["pending", "confirmed"])
        .select("id");
      if (error) throw new Error(error.message);
      if (!data || data.length === 0) {
        throw new Error("This booking was already cancelled or can no longer be cancelled.");
      }
      return {
        id: input.b.id,
        title: titleOf(input.b),
        ref: text(input.b.booking_ref),
        reason: input.reason,
        notes: input.notes.trim(),
        cancelledAt,
      };
    },
    onSuccess: async (result) => {
      setDone(result);
      setConfirming(false);
      setSelectedId(null);
      setReason("");
      setNotes("");
      await queryClient.invalidateQueries({ queryKey: ["bookings-cancel"] });
      await queryClient.invalidateQueries({ queryKey: ["bookings"] });
    },
    onError: (e: Error) => {
      setConfirming(false);
      toast.error(e.message);
      void queryClient.invalidateQueries({ queryKey: ["bookings-cancel"] });
    },
  });

  function goToConfirm() {
    if (!reason) {
      toast.error("Please select a reason for cancelling.");
      return;
    }
    if (reason === "Other" && !notes.trim()) {
      toast.error("Please explain your reason.");
      return;
    }
    setConfirming(true);
  }

  // ---------- Success screen ----------
  if (done) {
    return (
      <div className="mx-auto max-w-xl space-y-4">
        <Card className="shadow-card">
          <CardContent className="space-y-4 pt-6">
            <div className="flex items-center gap-2 text-primary">
              <CheckCircle2 className="size-6" />
              <h1 className="text-2xl font-semibold tracking-tight">Booking cancelled</h1>
            </div>
            <p>Your booking has been successfully cancelled.</p>
            <div className="space-y-1">
              <Detail label="Booking" value={done.title} />
              <Detail label="Booking ID" value={done.ref ?? done.id} />
              <Detail label="Cancelled on" value={new Date(done.cancelledAt).toLocaleString()} />
              <Detail label="Reason" value={done.reason} />
              <Detail label="Your note" value={done.notes || null} />
            </div>
            <div className="rounded-xl bg-muted/60 p-3 text-sm">
              <p className="font-medium">Refund status</p>
              <p className="text-muted-foreground">
                No refund is due. This is a demo booking, and no payment was taken or processed. If
                you paid a real provider separately, contact them for refund details.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button asChild>
                <a href="/bookings">Go to My bookings</a>
              </Button>
              <Button variant="outline" onClick={() => setDone(null)}>
                Cancel another booking
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // ---------- Main screen ----------
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Cancel a booking</h1>
          <p className="mt-1 text-muted-foreground">
            Select a booking, tell us why, and confirm. Only pending or confirmed bookings are listed.
          </p>
        </div>
        <Button asChild variant="outline" size="sm">
          <a href="/bookings">Back to bookings</a>
        </Button>
      </div>

      {query.isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {[0, 1].map((i) => (
            <Skeleton key={i} className="h-44 w-full rounded-2xl" />
          ))}
        </div>
      ) : query.error ? (
        <p className="text-destructive">Couldn't load bookings: {(query.error as Error).message}</p>
      ) : eligible.length === 0 ? (
        <Card className="shadow-card">
          <CardContent className="pt-6">
            <p className="text-muted-foreground">
              You have no bookings that can be cancelled. Already cancelled bookings are in My bookings.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-3">
            <h2 className="text-lg font-semibold">1. Choose a booking</h2>
            {eligible.map((b) => {
              const active = b.id === selectedId;
              return (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setSelectedId(b.id)}
                  className={`w-full rounded-2xl border p-4 text-left transition-colors ${
                    active ? "border-primary bg-accent" : "border-border hover:bg-accent/50"
                  }`}
                >
                  <div className="mb-2 flex justify-end">
                    <Badge variant="secondary">{statusOf(b)}</Badge>
                  </div>
                  <BookingSummary b={b} />
                </button>
              );
            })}
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-semibold">2. Reason for cancelling</h2>
            {!selected ? (
              <Card className="shadow-card">
                <CardContent className="pt-6">
                  <p className="text-muted-foreground">Select a booking on the left to continue.</p>
                </CardContent>
              </Card>
            ) : (
              <Card className="shadow-card">
                <CardContent className="space-y-4 pt-6">
                  <p className="text-sm font-medium">Why are you cancelling? (required)</p>
                  <div className="space-y-2">
                    {REASONS.map((r) => (
                      <label key={r} className="flex cursor-pointer items-center gap-2 text-sm">
                        <input
                          type="radio"
                          name="cancel-reason"
                          checked={reason === r}
                          onChange={() => setReason(r)}
                          className="size-4 accent-current"
                        />
                        {r}
                      </label>
                    ))}
                  </div>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    maxLength={500}
                    rows={4}
                    placeholder={
                      reason === "Other"
                        ? "Please explain your reason (required)"
                        : "Tell us more in your own words (optional)"
                    }
                    className="w-full rounded-lg border border-border bg-background p-2 text-sm"
                  />
                  <Button variant="destructive" onClick={goToConfirm}>
                    <Ban className="mr-2 size-4" />
                    Cancel booking
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      )}

      {/* ---------- Confirmation modal ---------- */}
      {confirming && selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="max-h-[90vh] w-full max-w-lg space-y-4 overflow-y-auto rounded-2xl border border-border bg-background p-6 shadow-card">
            <h2 className="text-xl font-semibold">Confirm cancellation</h2>
            <BookingSummary b={selected} />
            <div className="space-y-1">
              <Detail label="Reason" value={reason} />
              <Detail label="Your note" value={notes.trim() || null} />
            </div>
            <div className="rounded-xl bg-muted/60 p-3 text-sm">
              <p>
                <span className="font-medium">Cancellation charges:</span> none calculated. No
                payment was taken for this demo booking.
              </p>
              <p>
                <span className="font-medium">Estimated refund:</span> not applicable. If you paid a
                real provider separately, contact them for refund details.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                variant="destructive"
                disabled={cancel.isPending}
                onClick={() => cancel.mutate({ b: selected, reason, notes })}
              >
                {cancel.isPending ? (
                  <Loader2 className="mr-2 size-4 animate-spin" />
                ) : (
                  <Ban className="mr-2 size-4" />
                )}
                Confirm Cancellation
              </Button>
              <Button variant="outline" disabled={cancel.isPending} onClick={() => setConfirming(false)}>
                Go Back
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}