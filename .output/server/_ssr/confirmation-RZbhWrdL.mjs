import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { v as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Button } from "./button-Bq5vK6RO.mjs";
import { a as CardTitle, i as CardHeader, n as CardContent, r as CardDescription, t as Card } from "./card-CtX3ithx.mjs";
import { r as useQuery } from "../_libs/tanstack__react-query.mjs";
import { t as bookingsQuery } from "./queries-DNBNlu64.mjs";
import { F as CircleX, I as CircleCheck } from "../_libs/lucide-react.mjs";
import { r as Route$10 } from "./router-DUd2ZXH1.mjs";
import { t as Skeleton } from "./skeleton-D9W9wFsj.mjs";
import { n as formatDate, r as formatMoney } from "./format-OPJvI5fA.mjs";
import { a as paymentLabel, i as isActiveBooking, o as readBookingDetails, t as DEMO_NOTICE } from "./booking-status-9qmmFEAl.mjs";
import { t as require_lib } from "../_libs/qrcode.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/confirmation-RZbhWrdL.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var import_lib = /* @__PURE__ */ __toESM(require_lib());
function Confirmation() {
	const { ref } = Route$10.useSearch();
	const { data: bookings = [], isLoading } = useQuery(bookingsQuery());
	const booking = ref ? bookings.find((b) => b.booking_ref === ref) : void 0;
	const [qr, setQr] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		if (!booking) return;
		import_lib.toDataURL(`VOYAGR-DEMO:${booking.booking_ref}`, {
			margin: 1,
			width: 220
		}).then(setQr).catch(() => {});
	}, [booking]);
	if (isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-72 w-full rounded-2xl" });
	if (!booking) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		className: "shadow-card",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "No booking found" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: ref ? "We couldn't find a booking with that reference on your account." : "No booking reference was given. Open a booking from My bookings." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
			className: "flex flex-wrap gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/bookings",
					children: "My bookings"
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				variant: "outline",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/options",
					children: "Browse options"
				})
			})]
		})]
	});
	const active = isActiveBooking(booking);
	const details = readBookingDetails(booking.traveler_details);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-2xl space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "text-center",
				children: [
					active ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "mx-auto size-14 text-primary" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "mx-auto size-14 text-muted-foreground" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-4 text-3xl font-semibold tracking-tight",
						children: active ? "Demo booking saved" : `Booking ${booking.status}`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-muted-foreground",
						children: ["Reference ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono font-medium text-foreground",
							children: booking.booking_ref
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mx-auto mt-2 max-w-md text-sm text-muted-foreground",
						children: DEMO_NOTICE
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "shadow-card",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: booking.title }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardDescription, { children: [
					booking.provider,
					" · saved ",
					formatDate(booking.created_at)
				] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
					className: "grid gap-6 sm:grid-cols-[1fr_auto]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								label: "Type",
								value: booking.type
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								label: "Status",
								value: booking.status
							}),
							details.destination && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								label: "Destination",
								value: details.destination
							}),
							details.route && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								label: "Route / place",
								value: details.route
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								label: "Payment",
								value: paymentLabel(booking.payment_method)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								label: "Amount",
								value: `${formatMoney(Number(booking.price))} (estimate)`
							})
						]
					}), qr && active && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "self-center text-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: qr,
							alt: "Demo booking QR code",
							className: "size-40 rounded-xl bg-white p-2"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs text-muted-foreground",
							children: "Demo code, not a real ticket"
						})]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "no-print flex flex-wrap justify-center gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => window.print(),
						children: "Print summary"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						variant: "outline",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/bookings",
							children: "All bookings"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						variant: "ghost",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/dashboard",
							children: "Back to dashboard"
						})
					})
				]
			})
		]
	});
}
function Row({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex justify-between gap-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-muted-foreground",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-right font-medium capitalize",
			children: value
		})]
	});
}
//#endregion
export { Confirmation as component };
