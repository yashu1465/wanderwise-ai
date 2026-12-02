//#region node_modules/.nitro/vite/services/ssr/assets/booking-status-9qmmFEAl.js
/** Statuses that must never be counted as an active booking. */
var INACTIVE_STATUSES = /* @__PURE__ */ new Set(["cancelled", "failed"]);
function isActiveBooking(b) {
	return !INACTIVE_STATUSES.has((b.status ?? "").trim().toLowerCase());
}
function countActiveBookings(bookings) {
	return bookings.filter(isActiveBooking).length;
}
function countCancelledBookings(bookings) {
	return bookings.filter((b) => (b.status ?? "").trim().toLowerCase() === "cancelled").length;
}
var DEMO_NOTICE = "Demo payment: no real money was processed and no real ticket or reservation was issued.";
/**
* This app has no payment gateway, so every payment is a demo. New bookings
* store payment_method as "demo-card", "demo-upi" or "demo-netbanking"; older
* rows saved before this change stored plain "card" / "upi" / "netbanking".
*/
function paymentLabel(method) {
	const m = (method ?? "").replace(/^demo-/, "").trim().toLowerCase();
	return `Demo ${m === "card" ? "card" : m === "upi" ? "UPI" : m === "netbanking" ? "net banking" : m || "payment"} (no real payment)`;
}
function isObject(v) {
	return typeof v === "object" && v !== null && !Array.isArray(v);
}
function text(v) {
	return typeof v === "string" ? v : void 0;
}
/** Safely reads the traveller_details JSON (older rows only have name/email/phone). */
function readBookingDetails(raw) {
	if (!isObject(raw)) return { estimate: false };
	const rawOption = raw["option"];
	const option = isObject(rawOption) ? rawOption : {};
	return {
		name: text(raw["name"]),
		email: text(raw["email"]),
		phone: text(raw["phone"]),
		destination: text(option["destination"]),
		route: text(option["route"]),
		basis: text(option["basis"]),
		estimate: raw["estimate"] === true
	};
}
//#endregion
export { paymentLabel as a, isActiveBooking as i, countActiveBookings as n, readBookingDetails as o, countCancelledBookings as r, DEMO_NOTICE as t };
