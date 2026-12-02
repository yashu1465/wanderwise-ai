import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { z } from "zod";
import { CheckCircle2, XCircle } from "lucide-react";
import QRCode from "qrcode";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { bookingsQuery } from "@/lib/queries";
import { formatDate, formatMoney } from "@/lib/format";
import { DEMO_NOTICE, isActiveBooking, paymentLabel, readBookingDetails } from "@/lib/booking-status";

export const Route = createFileRoute("/_authenticated/confirmation")({
  validateSearch: z.object({ ref: z.string().max(40).default("") }),
  head: () => ({
    meta: [
      { title: "Booking details — Voyagr" },
      { name: "description", content: "Your demo booking reference, QR code and details." },
      { property: "og:title", content: "Booking details — Voyagr" },
      { property: "og:description", content: "Demo booking reference and details." },
    ],
  }),
  component: Confirmation,
});

function Confirmation() {
  const { ref } = Route.useSearch();
  const { data: bookings = [], isLoading } = useQuery(bookingsQuery());
  // Only the booking that matches the reference is ever shown, never "the latest one".
  const booking = ref ? bookings.find((b) => b.booking_ref === ref) : undefined;
  const [qr, setQr] = useState("");

  useEffect(() => {
    if (!booking) return;
    QRCode.toDataURL(`VOYAGR-DEMO:${booking.booking_ref}`, { margin: 1, width: 220 })
      .then(setQr)
      .catch(() => {});
  }, [booking]);

  if (isLoading) return <Skeleton className="h-72 w-full rounded-2xl" />;
  if (!booking)
    return (
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>No booking found</CardTitle>
          <CardDescription>
            {ref
              ? "We couldn't find a booking with that reference on your account."
              : "No booking reference was given. Open a booking from My bookings."}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          <Button asChild>
            <Link to="/bookings">My bookings</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/options">Browse options</Link>
          </Button>
        </CardContent>
      </Card>
    );

  const active = isActiveBooking(booking);
  const details = readBookingDetails(booking.traveler_details);

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="text-center">
        {active ? (
          <CheckCircle2 className="mx-auto size-14 text-primary" />
        ) : (
          <XCircle className="mx-auto size-14 text-muted-foreground" />
        )}
        <h1 className="mt-4 text-3xl font-semibold tracking-tight">
          {active ? "Demo booking saved" : `Booking ${booking.status}`}
        </h1>
        <p className="mt-1 text-muted-foreground">
          Reference <span className="font-mono font-medium text-foreground">{booking.booking_ref}</span>
        </p>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">{DEMO_NOTICE}</p>
      </div>

      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>{booking.title}</CardTitle>
          <CardDescription>
            {booking.provider} · saved {formatDate(booking.created_at)}
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6 sm:grid-cols-[1fr_auto]">
          <div className="space-y-2 text-sm">
            <Row label="Type" value={booking.type} />
            <Row label="Status" value={booking.status} />
            {details.destination && <Row label="Destination" value={details.destination} />}
            {details.route && <Row label="Route / place" value={details.route} />}
            <Row label="Payment" value={paymentLabel(booking.payment_method)} />
            <Row label="Amount" value={`${formatMoney(Number(booking.price))} (estimate)`} />
          </div>
          {qr && active && (
            <div className="self-center text-center">
              <img src={qr} alt="Demo booking QR code" className="size-40 rounded-xl bg-white p-2" />
              <p className="mt-1 text-xs text-muted-foreground">Demo code, not a real ticket</p>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="no-print flex flex-wrap justify-center gap-3">
        <Button onClick={() => window.print()}>Print summary</Button>
        <Button asChild variant="outline">
          <Link to="/bookings">All bookings</Link>
        </Button>
        <Button asChild variant="ghost">
          <Link to="/dashboard">Back to dashboard</Link>
        </Button>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4">
      <span className="text-muted-foreground">{label}</span>
      <span className="text-right font-medium capitalize">{value}</span>
    </div>
  );
}