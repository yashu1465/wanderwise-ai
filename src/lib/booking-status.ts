// Small helpers shared by the Bookings page, the Dashboard, Checkout and the
// Confirmation page so they all agree on what an "active" booking is.

import type { Json } from "@/integrations/supabase/types";
import type { Booking } from "@/lib/queries";

/** Statuses that must never be counted as an active booking. */
const INACTIVE_STATUSES = new Set(["cancelled", "failed"]);

export function isActiveBooking(b: Pick<Booking, "status">): boolean {
  return !INACTIVE_STATUSES.has((b.status ?? "").trim().toLowerCase());
}

export function countActiveBookings(bookings: ReadonlyArray<Pick<Booking, "status">>): number {
  return bookings.filter(isActiveBooking).length;
}

export function countCancelledBookings(bookings: ReadonlyArray<Pick<Booking, "status">>): number {
  return bookings.filter((b) => (b.status ?? "").trim().toLowerCase() === "cancelled").length;
}

export const DEMO_NOTICE = "Demo payment: no real money was processed and no real ticket or reservation was issued.";

/**
 * This app has no payment gateway, so every payment is a demo. New bookings
 * store payment_method as "demo-card", "demo-upi" or "demo-netbanking"; older
 * rows saved before this change stored plain "card" / "upi" / "netbanking".
 */
export function paymentLabel(method: string | null | undefined): string {
  const m = (method ?? "").replace(/^demo-/, "").trim().toLowerCase();
  const name = m === "card" ? "card" : m === "upi" ? "UPI" : m === "netbanking" ? "net banking" : m || "payment";
  return `Demo ${name} (no real payment)`;
}

export type BookingDetails = {
  name?: string | undefined;
  email?: string | undefined;
  phone?: string | undefined;
  destination?: string | undefined;
  route?: string | undefined;
  basis?: string | undefined;
  estimate: boolean;
};

type JsonObject = { [key: string]: Json | undefined };

function isObject(v: Json | undefined): v is JsonObject {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

function text(v: Json | undefined): string | undefined {
  return typeof v === "string" ? v : undefined;
}

/** Safely reads the traveller_details JSON (older rows only have name/email/phone). */
export function readBookingDetails(raw: Json): BookingDetails {
  if (!isObject(raw)) return { estimate: false };
  const rawOption = raw["option"];
  const option: JsonObject = isObject(rawOption) ? rawOption : {};
  return {
    name: text(raw["name"]),
    email: text(raw["email"]),
    phone: text(raw["phone"]),
    destination: text(option["destination"]),
    route: text(option["route"]),
    basis: text(option["basis"]),
    estimate: raw["estimate"] === true,
  };
}