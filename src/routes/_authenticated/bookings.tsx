import { createFileRoute, Link } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { bookingsQuery, tripsQuery, type Booking } from "@/lib/queries";
import { formatDate, formatMoney } from "@/lib/format";
import {
  countActiveBookings,
  countCancelledBookings,
  isActiveBooking,
  paymentLabel,
  readBookingDetails,
} from "@/lib/booking-status";

export const Route = createFileRoute("/_authenticated/bookings")({
  head: () => ({
    meta: [
      { title: "My bookings — Voyagr" },
      { name: "description", content: "All your flight, hotel and activity bookings with references and status." },
      { property: "og:title", content: "My bookings — Voyagr" },
      { property: "og:description", content: "Manage every booking in one list." },
    ],
  }),
  component: BookingsPage,
});

function BookingsPage() {
  const queryClient = useQueryClient();
  const { data: bookings = [], isLoading, error } = useQuery(bookingsQuery());
  const { data: trips = [] } = useQuery(tripsQuery());

  const cancel = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("bookings").update({ status: "cancelled" }).eq("id", id);
      if (error) throw new Error(error.message);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bookings"] });
      toast.success("Booking cancelled");
    },
    onError: (e) => toast.error(e.message),
  });

  if (isLoading) return <Skeleton className="h-64 w-full rounded-2xl" />;

  if (error) {
    return (
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Couldn't load your bookings</CardTitle>
          <CardDescription>{error.message}</CardDescription>
        </CardHeader>
      </Card>
    );
  }

  const active = bookings.filter(isActiveBooking);
  const inactive = bookings.filter((b) => !isActiveBooking(b));
  const activeCount = countActiveBookings(bookings);
  const cancelledCount = countCancelledBookings(bookings);

  function destinationOf(b: Booking): string | null {
    const fromDetails = readBookingDetails(b.traveler_details).destination;
    if (fromDetails) return fromDetails;
    const trip = trips.find((t) => t.id === b.trip_id);
    return trip ? trip.destination : null;
  }

  function renderBooking(b: Booking, isActive: boolean) {
    const destination = destinationOf(b);
    const pendingThis = cancel.isPending && cancel.variables === b.id;
    return (
      <Card key={b.id} className={isActive ? "shadow-card" : "opacity-70 shadow-card"}>
        <CardContent className="flex flex-wrap items-center gap-4 pt-6">
          {b.image_url && (
            <img src={b.image_url} alt={b.title} className="h-20 w-28 rounded-xl object-cover" />
          )}
          <div className="min-w-48 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-semibold">{b.title}</h3>
              <Badge variant={isActive ? "default" : "secondary"} className="capitalize">
                {b.status}
              </Badge>
              <Badge variant="outline">Demo payment</Badge>
            </div>
            <p className="text-sm text-muted-foreground">
              {b.provider} · {b.type} · {formatDate(b.created_at)}
            </p>
            {destination && <p className="text-sm text-muted-foreground">Destination: {destination}</p>}
            <p className="text-xs text-muted-foreground">{paymentLabel(b.payment_method)}</p>
            <p className="font-mono text-xs text-muted-foreground">{b.booking_ref}</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-lg font-semibold">
              {formatMoney(Number(b.price))}
              <span className="ml-1 text-xs font-normal text-muted-foreground">est.</span>
            </span>
            {isActive && (
              <>
                <Button asChild variant="outline" size="sm">
                  <Link to="/confirmation" search={{ ref: b.booking_ref }}>
                    Details
                  </Link>
                </Button>
                <Button variant="ghost" size="sm" disabled={pendingThis} onClick={() => cancel.mutate(b.id)}>
                  {pendingThis ? "Cancelling…" : "Cancel"}
                </Button>
              </>
            )}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">My bookings</h1>
        <p className="mt-1 text-muted-foreground">
          {activeCount} active booking{activeCount === 1 ? "" : "s"}
          {cancelledCount > 0 ? ` · ${cancelledCount} cancelled` : ""}. Payments in this app are demos, so
          nothing here is a real reservation.
        </p>
      </div>

      {bookings.length === 0 ? (
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Nothing booked yet</CardTitle>
            <CardDescription>Pick a flight, hotel or rental car to get started.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild>
              <Link to="/options">Browse options</Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <>
          {active.length === 0 ? (
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>No active bookings</CardTitle>
                <CardDescription>All your bookings have been cancelled.</CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild>
                  <Link to="/options">Browse options</Link>
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">{active.map((b) => renderBooking(b, true))}</div>
          )}

          {inactive.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-lg font-semibold tracking-tight">Cancelled or failed ({inactive.length})</h2>
              <div className="grid gap-4">{inactive.map((b) => renderBooking(b, false))}</div>
            </section>
          )}
        </>
      )}
    </div>
  );
}