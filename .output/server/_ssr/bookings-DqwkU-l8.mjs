import { g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { v as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Button } from "./button-Bq5vK6RO.mjs";
import { a as CardTitle, i as CardHeader, n as CardContent, r as CardDescription, t as Card } from "./card-CtX3ithx.mjs";
import { t as supabase } from "./client-BMSN-yRO.mjs";
import { a as useQueryClient, r as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { a as tripsQuery, t as bookingsQuery } from "./queries-DNBNlu64.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Badge } from "./badge-D1Dupn2y.mjs";
import { t as Skeleton } from "./skeleton-D9W9wFsj.mjs";
import { n as formatDate, r as formatMoney } from "./format-OPJvI5fA.mjs";
import { a as paymentLabel, i as isActiveBooking, n as countActiveBookings, o as readBookingDetails, r as countCancelledBookings } from "./booking-status-9qmmFEAl.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/bookings-DqwkU-l8.js
var import_jsx_runtime = require_jsx_runtime();
function BookingsPage() {
	const queryClient = useQueryClient();
	const { data: bookings = [], isLoading, error } = useQuery(bookingsQuery());
	const { data: trips = [] } = useQuery(tripsQuery());
	const cancel = useMutation({
		mutationFn: async (id) => {
			const { error } = await supabase.from("bookings").update({ status: "cancelled" }).eq("id", id);
			if (error) throw new Error(error.message);
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["bookings"] });
			toast.success("Booking cancelled");
		},
		onError: (e) => toast.error(e.message)
	});
	if (isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-64 w-full rounded-2xl" });
	if (error) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
		className: "shadow-card",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Couldn't load your bookings" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: error.message })] })
	});
	const active = bookings.filter(isActiveBooking);
	const inactive = bookings.filter((b) => !isActiveBooking(b));
	const activeCount = countActiveBookings(bookings);
	const cancelledCount = countCancelledBookings(bookings);
	function destinationOf(b) {
		const fromDetails = readBookingDetails(b.traveler_details).destination;
		if (fromDetails) return fromDetails;
		const trip = trips.find((t) => t.id === b.trip_id);
		return trip ? trip.destination : null;
	}
	function renderBooking(b, isActive) {
		const destination = destinationOf(b);
		const pendingThis = cancel.isPending && cancel.variables === b.id;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
			className: isActive ? "shadow-card" : "opacity-70 shadow-card",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
				className: "flex flex-wrap items-center gap-4 pt-6",
				children: [
					b.image_url && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: b.image_url,
						alt: b.title,
						className: "h-20 w-28 rounded-xl object-cover"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-48 flex-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-semibold",
										children: b.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										variant: isActive ? "default" : "secondary",
										className: "capitalize",
										children: b.status
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										variant: "outline",
										children: "Demo payment"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-muted-foreground",
								children: [
									b.provider,
									" · ",
									b.type,
									" · ",
									formatDate(b.created_at)
								]
							}),
							destination && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-muted-foreground",
								children: ["Destination: ", destination]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: paymentLabel(b.payment_method)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-mono text-xs text-muted-foreground",
								children: b.booking_ref
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-lg font-semibold",
							children: [formatMoney(Number(b.price)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "ml-1 text-xs font-normal text-muted-foreground",
								children: "est."
							})]
						}), isActive && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "outline",
							size: "sm",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/confirmation",
								search: { ref: b.booking_ref },
								children: "Details"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							size: "sm",
							disabled: pendingThis,
							onClick: () => cancel.mutate(b.id),
							children: pendingThis ? "Cancelling…" : "Cancel"
						})] })]
					})
				]
			})
		}, b.id);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "text-3xl font-semibold tracking-tight",
			children: "My bookings"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-1 text-muted-foreground",
			children: [
				activeCount,
				" active booking",
				activeCount === 1 ? "" : "s",
				cancelledCount > 0 ? ` · ${cancelledCount} cancelled` : "",
				". Payments in this app are demos, so nothing here is a real reservation."
			]
		})] }), bookings.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "shadow-card",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Nothing booked yet" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: "Pick a flight, hotel or rental car to get started." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/options",
					children: "Browse options"
				})
			}) })]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [active.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "shadow-card",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "No active bookings" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: "All your bookings have been cancelled." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/options",
					children: "Browse options"
				})
			}) })]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-4",
			children: active.map((b) => renderBooking(b, true))
		}), inactive.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "space-y-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
				className: "text-lg font-semibold tracking-tight",
				children: [
					"Cancelled or failed (",
					inactive.length,
					")"
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-4",
				children: inactive.map((b) => renderBooking(b, false))
			})]
		})] })]
	});
}
//#endregion
export { BookingsPage as component };
