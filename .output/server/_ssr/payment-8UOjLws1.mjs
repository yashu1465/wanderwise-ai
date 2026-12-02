import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { _ as useNavigate, g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { v as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { i as objectType, o as stringType } from "../_libs/zod.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { t as Button } from "./button-Bq5vK6RO.mjs";
import { a as CardTitle, i as CardHeader, n as CardContent, r as CardDescription, t as Card } from "./card-CtX3ithx.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { t as supabase } from "./client-BMSN-yRO.mjs";
import { a as useQueryClient, r as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { t as bookingsQuery } from "./queries-DNBNlu64.mjs";
import { t as useActiveTrip } from "./use-active-trip-CW9YghWo.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { C as LoaderCircle, P as Circle, S as Lock } from "../_libs/lucide-react.mjs";
import { n as Route$3 } from "./router-DUd2ZXH1.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { t as Badge } from "./badge-D1Dupn2y.mjs";
import { i as makeBookingRef, r as formatMoney } from "./format-OPJvI5fA.mjs";
import { i as isActiveBooking } from "./booking-status-9qmmFEAl.mjs";
import { a as checkBudget, i as buildTripContext, n as ESTIMATE_LABEL, o as getTripOptions, r as POOL_LABELS, s as isBookableCategory } from "./price-estimates-CEMkDk1I.mjs";
import { t as Separator } from "./separator-B3hsz7IR.mjs";
import { n as RadioGroupIndicator, r as RadioGroupItem$1, t as RadioGroup$1 } from "../_libs/radix-ui__react-radio-group.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/payment-8UOjLws1.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var RadioGroup = import_react.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroup$1, {
		className: cn("grid gap-2", className),
		...props,
		ref
	});
});
RadioGroup.displayName = RadioGroup$1.displayName;
var RadioGroupItem = import_react.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroupItem$1, {
		ref,
		className: cn("aspect-square h-4 w-4 rounded-full border border-primary text-primary shadow cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50", className),
		...props,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroupIndicator, {
			className: "flex items-center justify-center",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Circle, { className: "h-3.5 w-3.5 fill-primary" })
		})
	});
});
RadioGroupItem.displayName = RadioGroupItem$1.displayName;
var traveller = objectType({
	name: stringType().trim().min(2, "Enter the traveller name").max(80),
	email: stringType().trim().email("Enter a valid email").max(255),
	phone: stringType().trim().min(6, "Enter a valid phone number").max(20)
});
function Notice({ title, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		className: "mx-auto max-w-2xl shadow-card",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
			className: "flex flex-wrap gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/options",
					children: "Back to options"
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				variant: "outline",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/bookings",
					children: "My bookings"
				})
			})]
		})]
	});
}
function PaymentPage() {
	const { option: optionId } = Route$3.useSearch();
	const navigate = useNavigate();
	const queryClient = useQueryClient();
	const { trip, isLoading: tripLoading } = useActiveTrip();
	const { data: bookings = [], isLoading: bookingsLoading } = useQuery(bookingsQuery());
	const [method, setMethod] = (0, import_react.useState)("card");
	const [form, setForm] = (0, import_react.useState)({
		name: "",
		email: "",
		phone: "",
		card: "",
		expiry: "",
		cvv: "",
		upi: ""
	});
	const [attemptRef] = (0, import_react.useState)(() => makeBookingRef());
	const inFlight = (0, import_react.useRef)(false);
	const found = (0, import_react.useMemo)(() => {
		if (!trip || !optionId) return null;
		const option = getTripOptions({
			source: trip.source,
			destination: trip.destination
		}).options.find((o) => o.id === optionId);
		if (!option) return null;
		const ctx = buildTripContext(trip);
		return {
			option,
			ctx,
			check: checkBudget(option, ctx)
		};
	}, [trip, optionId]);
	const duplicate = (0, import_react.useMemo)(() => {
		if (!found || !trip) return void 0;
		return bookings.find((b) => isActiveBooking(b) && b.trip_id === trip.id && b.title === found.option.title && b.type === found.option.category);
	}, [
		bookings,
		found,
		trip
	]);
	const pay = useMutation({
		mutationFn: async () => {
			if (!found || !trip) throw new Error("This option is no longer available for your trip.");
			const estimate = found.check.estimate;
			if (!isBookableCategory(found.option.category) || found.check.status !== "within" || !estimate) throw new Error("This option can't be booked: it has no estimate inside your budget.");
			const parsed = traveller.safeParse(form);
			if (!parsed.success) throw new Error(parsed.error.issues[0]?.message ?? "Check your details");
			if (method === "card" && form.card.replace(/\s/g, "").length < 12) throw new Error("Enter a valid card number");
			if (method === "upi" && !form.upi.includes("@")) throw new Error("Enter a UPI ID like name@bank");
			const { data: auth } = await supabase.auth.getUser();
			if (!auth.user) throw new Error("Sign in first");
			const { data: sameRef } = await supabase.from("bookings").select("booking_ref").eq("user_id", auth.user.id).eq("booking_ref", attemptRef).limit(1);
			if (sameRef && sameRef.length > 0) return attemptRef;
			const { data: existing, error: existingError } = await supabase.from("bookings").select("booking_ref").eq("user_id", auth.user.id).eq("trip_id", trip.id).eq("title", found.option.title).eq("type", found.option.category).neq("status", "cancelled").neq("status", "failed").limit(1);
			if (existingError) throw new Error(existingError.message);
			if (existing && existing.length > 0) throw new Error("You already have an active booking for this option on this trip.");
			await new Promise((r) => setTimeout(r, 1200));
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
						basis: estimate.basis
					}
				}
			});
			if (error) throw new Error(error.message);
			return attemptRef;
		},
		onSuccess: async (ref) => {
			await queryClient.invalidateQueries({ queryKey: ["bookings"] });
			toast.success("Demo booking saved. No real payment was made.");
			navigate({
				to: "/confirmation",
				search: { ref }
			});
		},
		onError: (e) => toast.error(e.message),
		onSettled: () => {
			inFlight.current = false;
		}
	});
	function handlePay() {
		if (inFlight.current || pay.isPending) return;
		inFlight.current = true;
		pay.mutate();
	}
	if (tripLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-muted-foreground",
		children: "Loading your trip…"
	});
	if (!trip) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Notice, {
		title: "No trip selected",
		children: "Create or select a trip first, then pick an option to book."
	});
	if (!optionId) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Notice, {
		title: "No option selected",
		children: "Choose a flight, hotel or rental car on the Options page first."
	});
	if (!found) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Notice, {
		title: "We couldn't find that option",
		children: [
			"It isn't available for your current trip (",
			trip.source,
			" → ",
			trip.destination,
			"). If you switched trips, go back to Options and choose again. Nothing was booked and no other option was substituted."
		]
	});
	const { option, ctx, check } = found;
	const estimate = check.estimate;
	if (!isBookableCategory(option.category)) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Notice, {
		title: "This option can't be booked",
		children: [option.title, " is for planning only. In this app only flights, hotels and rental cars can be booked in demo checkout."]
	});
	if (!estimate) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Notice, {
		title: "No estimate for this option",
		children: [
			"\"",
			ctx.origin,
			"\" isn't one of the cities in this app's data, so this route can't be checked against your budget and can't be booked here. Check live prices with an airline or flight search site."
		]
	});
	if (check.status === "over") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Notice, {
		title: "Over your budget",
		children: [
			"The estimated ",
			formatMoney(estimate.total),
			" is above your",
			" ",
			POOL_LABELS[check.pool].toLowerCase(),
			" allowance of ",
			formatMoney(check.poolAmount),
			". We haven't changed your budget and haven't booked anything."
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-5xl space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-3xl font-semibold tracking-tight",
				children: "Checkout"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-muted-foreground",
				children: "Demo payment: no real money is processed, no payment provider is connected, and no card data is stored."
			})] }),
			duplicate && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-xl border border-destructive/40 bg-destructive/10 p-3 text-sm",
				children: [
					"You already have an active booking for this option on this trip (reference",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-mono",
						children: duplicate.booking_ref
					}),
					"). Cancel it in",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/bookings",
						className: "underline",
						children: "My bookings"
					}),
					" ",
					"first if you want to book it again."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-6 lg:grid-cols-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "shadow-card lg:col-span-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Traveller & demo payment" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: "This saves a demo booking to your account. Nothing is emailed or issued." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-4 sm:grid-cols-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "name",
											children: "Full name"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "name",
											maxLength: 80,
											value: form.name,
											onChange: (e) => setForm({
												...form,
												name: e.target.value
											})
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "email",
											children: "Email"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "email",
											type: "email",
											maxLength: 255,
											value: form.email,
											onChange: (e) => setForm({
												...form,
												email: e.target.value
											})
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2 sm:col-span-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "phone",
											children: "Phone"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "phone",
											maxLength: 20,
											value: form.phone,
											onChange: (e) => setForm({
												...form,
												phone: e.target.value
											})
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroup, {
								value: method,
								onValueChange: setMethod,
								className: "grid gap-3 sm:grid-cols-3",
								children: [
									{
										id: "card",
										label: "Card (demo)"
									},
									{
										id: "upi",
										label: "UPI (demo)"
									},
									{
										id: "netbanking",
										label: "Net banking (demo)"
									}
								].map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
									htmlFor: m.id,
									className: "flex cursor-pointer items-center gap-2 rounded-xl border border-border p-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroupItem, {
										id: m.id,
										value: m.id
									}), m.label]
								}, m.id))
							}),
							method === "card" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-4 sm:grid-cols-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2 sm:col-span-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "card",
											children: "Card number"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "card",
											inputMode: "numeric",
											maxLength: 19,
											placeholder: "4242 4242 4242 4242",
											value: form.card,
											onChange: (e) => setForm({
												...form,
												card: e.target.value
											})
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2 sm:col-span-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "expiry",
											children: "Expiry"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "expiry",
											maxLength: 5,
											placeholder: "MM/YY",
											value: form.expiry,
											onChange: (e) => setForm({
												...form,
												expiry: e.target.value
											})
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "cvv",
											children: "CVV"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "cvv",
											maxLength: 4,
											value: form.cvv,
											onChange: (e) => setForm({
												...form,
												cvv: e.target.value
											})
										})]
									})
								]
							}),
							method === "upi" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "upi",
									children: "UPI ID"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "upi",
									placeholder: "name@bank",
									maxLength: 60,
									value: form.upi,
									onChange: (e) => setForm({
										...form,
										upi: e.target.value
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: "Demo mode: no payment gateway is configured, so no real payment can happen here. Booking this only saves a demo record. A real payment provider would have to be connected before any real money could move."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								className: "w-full",
								onClick: handlePay,
								disabled: pay.isPending || bookingsLoading || !!duplicate,
								children: [pay.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "mr-2 size-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "mr-2 size-4" }), pay.isPending ? "Processing demo payment…" : `Complete demo booking · ${formatMoney(estimate.total)} (estimate)`]
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "h-fit shadow-card lg:col-span-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Booking summary" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
						className: "space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-medium",
									children: option.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted-foreground",
									children: option.subtitle
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-sm text-muted-foreground",
									children: option.location
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
									variant: "outline",
									children: option.badge
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
									variant: "secondary",
									children: "Demo booking"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted-foreground",
										children: "Trip"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										trip.source,
										" → ",
										trip.destination
									] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted-foreground",
										children: "Travellers"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: ctx.travelers })]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between text-base font-semibold",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Estimated total" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatMoney(estimate.total) })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: estimate.basis
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-muted-foreground",
								children: [ESTIMATE_LABEL, ". This is not a live fare or a quote."]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-muted-foreground",
								children: [
									"Fits your ",
									POOL_LABELS[check.pool].toLowerCase(),
									" allowance of ",
									formatMoney(check.poolAmount),
									"."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								variant: "ghost",
								size: "sm",
								className: "w-full",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/options",
									children: "Change selection"
								})
							})
						]
					})]
				})]
			})
		]
	});
}
//#endregion
export { PaymentPage as component };
