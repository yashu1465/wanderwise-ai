import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { _ as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { v as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Button } from "./button-Bq5vK6RO.mjs";
import { n as CardContent, t as Card } from "./card-CtX3ithx.mjs";
import { t as useActiveTrip } from "./use-active-trip-CW9YghWo.mjs";
import { E as Heart, G as BedDouble, H as Car, T as Landmark, j as Compass, p as Plane, r as Utensils, y as MapPin } from "../_libs/lucide-react.mjs";
import { n as TabsList, r as TabsTrigger, t as Tabs } from "./tabs-Cc1SNP8P.mjs";
import { t as Badge } from "./badge-D1Dupn2y.mjs";
import { r as formatMoney } from "./format-OPJvI5fA.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-Dg1urBTx.mjs";
import { a as resolveDestination, i as listSupportedDestinations, n as categoryTabLabels, t as OPTION_CATEGORIES } from "./destination-data-Bl6dgf8-.mjs";
import { i as useWishlist, r as optionToWishlistItem } from "./use-wishlist-t7AQY1Rz.mjs";
import { a as checkBudget, i as buildTripContext, o as getTripOptions, r as POOL_LABELS, s as isBookableCategory, t as BUDGET_SHARES } from "./price-estimates-CEMkDk1I.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/options-COkFWrFT.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var TIER_COSTS = {
	india: {
		room: 900,
		daily: 500
	},
	low: {
		room: 2500,
		daily: 1500
	},
	mid: {
		room: 5e3,
		daily: 3e3
	},
	high: {
		room: 8e3,
		daily: 4500
	}
};
var CITY_INFO = {
	delhi: {
		lat: 28.61,
		lon: 77.21,
		tier: "india"
	},
	mumbai: {
		lat: 19.08,
		lon: 72.88,
		tier: "india"
	},
	bengaluru: {
		lat: 12.97,
		lon: 77.59,
		tier: "india"
	},
	chennai: {
		lat: 13.08,
		lon: 80.27,
		tier: "india"
	},
	hyderabad: {
		lat: 17.39,
		lon: 78.48,
		tier: "india"
	},
	goa: {
		lat: 15.5,
		lon: 73.83,
		tier: "india"
	},
	jaipur: {
		lat: 26.91,
		lon: 75.79,
		tier: "india"
	},
	agra: {
		lat: 27.18,
		lon: 78.01,
		tier: "india"
	},
	kolkata: {
		lat: 22.57,
		lon: 88.36,
		tier: "india"
	},
	kochi: {
		lat: 9.93,
		lon: 76.27,
		tier: "india"
	},
	varanasi: {
		lat: 25.32,
		lon: 83.01,
		tier: "india"
	},
	udaipur: {
		lat: 24.58,
		lon: 73.71,
		tier: "india"
	},
	rishikesh: {
		lat: 30.09,
		lon: 78.27,
		tier: "india"
	},
	manali: {
		lat: 32.24,
		lon: 77.19,
		tier: "india"
	},
	srinagar: {
		lat: 34.08,
		lon: 74.8,
		tier: "india"
	},
	bangkok: {
		lat: 13.76,
		lon: 100.5,
		tier: "low"
	},
	kuala_lumpur: {
		lat: 3.14,
		lon: 101.69,
		tier: "low"
	},
	bali: {
		lat: -8.65,
		lon: 115.22,
		tier: "low"
	},
	istanbul: {
		lat: 41.01,
		lon: 28.98,
		tier: "low"
	},
	dubai: {
		lat: 25.2,
		lon: 55.27,
		tier: "mid"
	},
	singapore: {
		lat: 1.35,
		lon: 103.82,
		tier: "mid"
	},
	rome: {
		lat: 41.9,
		lon: 12.5,
		tier: "mid"
	},
	barcelona: {
		lat: 41.39,
		lon: 2.17,
		tier: "mid"
	},
	paris: {
		lat: 48.86,
		lon: 2.35,
		tier: "high"
	},
	london: {
		lat: 51.51,
		lon: -.13,
		tier: "high"
	},
	new_york: {
		lat: 40.71,
		lon: -74.01,
		tier: "high"
	},
	tokyo: {
		lat: 35.68,
		lon: 139.69,
		tier: "high"
	},
	sydney: {
		lat: -33.87,
		lon: 151.21,
		tier: "high"
	},
	amsterdam: {
		lat: 52.37,
		lon: 4.9,
		tier: "high"
	},
	maldives: {
		lat: 4.18,
		lon: 73.51,
		tier: "high"
	}
};
function toMode(value) {
	const v = (value ?? "").trim().toLowerCase();
	if (v === "train" || v === "bus" || v === "car") return v;
	return "flight";
}
function haversineKm(a, b) {
	const rad = (d) => d * Math.PI / 180;
	const dLat = rad(b.lat - a.lat);
	const dLon = rad(b.lon - a.lon);
	const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLon / 2) ** 2;
	return 12742 * Math.asin(Math.min(1, Math.sqrt(h)));
}
function originCityId(origin) {
	const r = resolveDestination(origin);
	if (!r || r.kind !== "city") return null;
	return r.cityIds[0] ?? null;
}
function forCity(destId, originId, input) {
	const dest = CITY_INFO[destId];
	if (!dest) return null;
	const mode = toMode(input.transport);
	const travelers = Math.max(1, Math.round(input.travelers));
	const days = Math.max(1, Math.round(input.days));
	const nights = Math.max(0, Math.round(input.nights));
	const costs = TIER_COSTS[dest.tier];
	const stayCost = Math.ceil(travelers / 2) * costs.room * nights;
	const dailyCost = travelers * costs.daily * days;
	const notes = [];
	let transportCost = null;
	let unavailableReason = null;
	const origin = originId ? CITY_INFO[originId] : void 0;
	if (!originId || !origin) notes.push("Your starting city isn't in this app's data, so the travel cost could not be estimated.");
	else if (originId === destId) transportCost = 0;
	else {
		const international = origin.tier !== "india" || dest.tier !== "india";
		const gcKm = haversineKm(origin, dest);
		const roadKm = gcKm * 1.3;
		if (mode === "flight") transportCost = (international ? 6e3 + 3.2 * gcKm : 1500 + 2.2 * gcKm) * 2 * travelers;
		else if (international) unavailableReason = `${mode === "car" ? "Driving" : mode === "train" ? "Train" : "Bus"} isn't a realistic option for this international route. Choose flight instead.`;
		else if (mode === "train") transportCost = (100 + .45 * roadKm) * 2 * travelers;
		else if (mode === "bus") transportCost = (100 + .8 * roadKm) * 2 * travelers;
		else {
			const vehicles = Math.ceil(travelers / 4);
			transportCost = 7 * roadKm * 2 * vehicles;
		}
	}
	const total = (transportCost ?? 0) + stayCost + dailyCost;
	return {
		minimum: Math.ceil(total / 100) * 100,
		transportCost: transportCost === null ? null : Math.round(transportCost),
		stayCost: Math.round(stayCost),
		dailyCost: Math.round(dailyCost),
		mode,
		unavailableReason,
		notes
	};
}
/**
* Minimum realistic total budget for the trip, or null if the destination isn't in the app's data.
* For a state with several supported cities, the cheapest city is used.
*/
function computeMinimumBudget(input) {
	const dest = resolveDestination(input.destination);
	if (!dest) return null;
	const originId = originCityId(input.origin);
	let best = null;
	for (const id of dest.cityIds) {
		const r = forCity(id, originId, input);
		if (r && (!best || r.minimum < best.minimum)) best = r;
	}
	if (!best) return null;
	best.notes.push("Rough planning floor: return transport, a shared budget room, food, local transport and sightseeing. It is not a live fare or quote.");
	return best;
}
var ICONS = {
	flight: Plane,
	hotel: BedDouble,
	car: Car,
	attraction: Landmark,
	restaurant: Utensils,
	activity: Compass
};
function CardHeader({ category }) {
	const Icon = ICONS[category] ?? MapPin;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex h-28 w-full items-center justify-center bg-muted",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
			className: "size-10 text-primary",
			"aria-hidden": "true"
		})
	});
}
function plural(n, word) {
	return `${n} ${word}${n === 1 ? "" : "s"}`;
}
function BudgetPlan({ ctx }) {
	const perPersonFoodPerDay = ctx.pools.food / ctx.travelers / ctx.days;
	const perPersonActivities = ctx.pools.activities / ctx.travelers;
	const cells = [
		{
			label: `${POOL_LABELS.transport} (${Math.round(BUDGET_SHARES.transport * 100)}%)`,
			amount: ctx.pools.transport,
			hint: "Flights and rentals share this allowance"
		},
		{
			label: `${POOL_LABELS.stay} (${Math.round(BUDGET_SHARES.stay * 100)}%)`,
			amount: ctx.pools.stay,
			hint: `For ${plural(ctx.nights, "night")}`
		},
		{
			label: `${POOL_LABELS.food} (${Math.round(BUDGET_SHARES.food * 100)}%)`,
			amount: ctx.pools.food,
			hint: `About ${formatMoney(Math.round(perPersonFoodPerDay))} per person per day`
		},
		{
			label: `${POOL_LABELS.activities} (${Math.round(BUDGET_SHARES.activities * 100)}%)`,
			amount: ctx.pools.activities,
			hint: `About ${formatMoney(Math.round(perPersonActivities))} per person`
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
		className: "shadow-card",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
			className: "space-y-3 pt-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-medium",
					children: "Your budget plan"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted-foreground",
					children: [
						formatMoney(ctx.budget),
						" total for ",
						plural(ctx.travelers, "traveller"),
						" ·",
						" ",
						plural(ctx.days, "day"),
						" / ",
						plural(ctx.nights, "night"),
						". Each allowance below is for everyone together, not per person."
					]
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-4",
					children: cells.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl bg-muted/60 p-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-medium tracking-wide text-muted-foreground uppercase",
								children: c.label
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-lg font-semibold",
								children: formatMoney(c.amount)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: c.hint
							})
						]
					}, c.label))
				}),
				ctx.budget <= 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "rounded-xl border border-destructive/40 bg-destructive/10 p-3 text-sm",
					children: [
						"This trip has a budget of ",
						formatMoney(0),
						", so no priced option can fit it. Create a new trip with a budget to see options that match."
					]
				})
			]
		})
	});
}
function OptionsPage() {
	const navigate = useNavigate();
	const { trip, trips, isLoading, select } = useActiveTrip();
	const wishlist = useWishlist();
	const [type, setType] = (0, import_react.useState)("flight");
	const [place, setPlace] = (0, import_react.useState)("all");
	const tripId = trip?.id;
	const tripDestination = trip?.destination;
	const tripSource = trip?.source;
	const tripTransport = trip?.transport;
	(0, import_react.useEffect)(() => {
		setPlace("all");
		setType(tripTransport === "car" ? "car" : "flight");
	}, [
		tripId,
		tripDestination,
		tripTransport
	]);
	const ctx = (0, import_react.useMemo)(() => trip ? buildTripContext(trip) : null, [trip]);
	const minimum = (0, import_react.useMemo)(() => {
		if (!ctx || !tripDestination) return null;
		return computeMinimumBudget({
			origin: tripSource ?? "",
			destination: tripDestination,
			transport: tripTransport,
			travelers: ctx.travelers,
			days: ctx.days,
			nights: ctx.nights
		});
	}, [
		ctx,
		tripDestination,
		tripSource,
		tripTransport
	]);
	const belowMinimum = !!ctx && !!minimum && !minimum.unavailableReason && ctx.budget < minimum.minimum;
	const tripOptions = (0, import_react.useMemo)(() => tripDestination ? getTripOptions({
		source: tripSource ?? "",
		destination: tripDestination
	}) : null, [tripDestination, tripSource]);
	const evaluated = (0, import_react.useMemo)(() => {
		if (!tripOptions || !ctx) return [];
		return tripOptions.options.filter((o) => place === "all" || o.destinationId === place).map((option) => ({
			option,
			check: checkBudget(option, ctx)
		}));
	}, [
		tripOptions,
		ctx,
		place
	]);
	const visible = (0, import_react.useMemo)(() => evaluated.filter((e) => e.check.status !== "over"), [evaluated]);
	const counts = (0, import_react.useMemo)(() => {
		const c = {
			flight: 0,
			hotel: 0,
			car: 0,
			attraction: 0,
			restaurant: 0,
			activity: 0
		};
		for (const e of visible) c[e.option.category] += 1;
		return c;
	}, [visible]);
	const hiddenCounts = (0, import_react.useMemo)(() => {
		const c = {
			flight: 0,
			hotel: 0,
			car: 0,
			attraction: 0,
			restaurant: 0,
			activity: 0
		};
		for (const e of evaluated) if (e.check.status === "over") c[e.option.category] += 1;
		return c;
	}, [evaluated]);
	const list = visible.filter((e) => e.option.category === type);
	if (isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "text-3xl font-semibold tracking-tight",
			children: "Travel options"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
			className: "shadow-card",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
				className: "pt-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-muted-foreground",
					children: "Loading your trips…"
				})
			})
		})]
	});
	if (!trip || !ctx) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "text-3xl font-semibold tracking-tight",
			children: "Travel options"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
			className: "shadow-card",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
				className: "pt-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-muted-foreground",
					children: "No trip selected. Create or select a trip first, and these options will follow its destination."
				})
			})
		})]
	});
	if (!tripOptions?.resolved) {
		const supported = listSupportedDestinations();
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-3xl font-semibold tracking-tight",
				children: "Travel options"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				className: "shadow-card",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
					className: "space-y-3 pt-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "font-medium",
							children: [
								"We don't have destination data for \"",
								trip.destination,
								"\" yet, so no options are shown."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-muted-foreground",
							children: [
								"Supported in India: ",
								supported.india.join(", "),
								"."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-muted-foreground",
							children: [
								"Supported internationally: ",
								supported.international.join(", "),
								"."
							]
						})
					]
				})
			})]
		});
	}
	const resolved = tripOptions.resolved;
	function emptyMessage() {
		const label = categoryTabLabels[type].toLowerCase();
		if (type === "flight" && tripOptions?.sameCity) return "Your starting point and destination are the same city, so there are no flights to show.";
		if (type === "flight" && (tripOptions?.warnings.length ?? 0) > 0) return tripOptions?.warnings.join(" ") ?? "";
		const hidden = hiddenCounts[type];
		const sample = evaluated.find((e) => e.option.category === type && e.check.status === "over");
		if (hidden > 0 && sample) {
			const share = Math.round(BUDGET_SHARES[sample.check.pool] * 100);
			let msg = `All ${hidden} ${label} option${hidden === 1 ? "" : "s"} have an estimated cost above your ${POOL_LABELS[sample.check.pool].toLowerCase()} allowance of ${formatMoney(sample.check.poolAmount)} (${share}% of your ${formatMoney(ctx?.budget ?? 0)} budget for ${plural(ctx?.travelers ?? 1, "traveller")}). We don't show options above your budget, and your budget has not been changed.`;
			if (type === "flight" && counts.car > 0) msg += " Rental cars that fit your transport allowance are available in the Rental cars tab.";
			return msg;
		}
		return `No ${label} data for ${resolved.name} yet.`;
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-end justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-3xl font-semibold tracking-tight",
						children: "Travel options"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-muted-foreground",
						children: [
							"Curated for ",
							trip.source,
							" → ",
							resolved.name
						]
					}),
					resolved.note && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted-foreground",
						children: resolved.note
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex w-full flex-wrap gap-3 sm:w-auto",
					children: [trips.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "w-full sm:w-60",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mb-2 text-sm font-medium",
							children: "Trip"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: trip.id,
							onValueChange: (id) => select(id),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
								className: "w-full",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: trips.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem, {
								value: t.id,
								children: [
									t.source,
									" → ",
									t.destination
								]
							}, t.id)) })]
						})]
					}), resolved.cityIds.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "w-full sm:w-52",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mb-2 text-sm font-medium",
							children: "Place"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: place,
							onValueChange: setPlace,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
								className: "w-full",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem, {
								value: "all",
								children: ["All in ", resolved.name]
							}), resolved.cityIds.map((id, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: id,
								children: resolved.cityNames[i]
							}, id))] })]
						})]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BudgetPlan, { ctx }),
			belowMinimum && minimum && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				className: "border-destructive/40 shadow-card",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
					className: "space-y-3 pt-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-semibold text-destructive",
							children: "Your budget is too low for this destination. Please increase your budget."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm",
							children: [
								"Your budget is ",
								formatMoney(ctx.budget),
								". A realistic minimum for ",
								resolved.name,
								" by",
								" ",
								minimum.mode,
								" for ",
								plural(ctx.travelers, "traveller"),
								" over ",
								plural(ctx.days, "day"),
								" is about ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold",
									children: formatMoney(minimum.minimum)
								}),
								"."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "list-disc space-y-1 pl-5 text-sm text-muted-foreground",
							children: [
								minimum.transportCost !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
									"Return ",
									minimum.mode,
									" travel: about ",
									formatMoney(minimum.transportCost)
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
									"Stay (",
									plural(ctx.nights, "night"),
									"): about ",
									formatMoney(minimum.stayCost)
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["Food, local transport and sightseeing: about ", formatMoney(minimum.dailyCost)] })
							]
						}),
						minimum.notes.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: n
						}, n)),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground",
							children: "To plan this trip, raise the budget, reduce the number of days or travellers, or choose a closer destination or a cheaper transport mode. No options are shown as affordable until the budget reaches the minimum."
						})
					]
				})
			}),
			minimum?.unavailableReason && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "rounded-xl bg-muted/60 p-3 text-sm",
				children: minimum.unavailableReason
			}),
			!belowMinimum && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted-foreground",
					children: [
						"Attractions come from this app's destination data. Flights are routes only, and hotels, restaurants and rentals are demo suggestions, not live listings. Any price shown is a",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-medium text-foreground",
							children: "rough planning estimate"
						}),
						" made by this app for budgeting. It is not a live fare or a quote, so check live prices before you rely on it. Options whose estimate is above your budget are hidden."
					]
				}),
				(trip.transport === "train" || trip.transport === "bus") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "rounded-xl bg-muted/60 p-3 text-sm",
					children: [
						"You chose ",
						trip.transport,
						" travel. This app has no ",
						trip.transport,
						" data, so none is shown. Flights and rental cars below are alternatives, checked against your transport allowance."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tabs, {
					value: type,
					onValueChange: (v) => setType(v),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsList, {
						className: "flex-wrap",
						children: OPTION_CATEGORIES.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
							value: t,
							children: [
								categoryTabLabels[t],
								" (",
								counts[t],
								")"
							]
						}, t))
					})
				}),
				list.length > 0 && hiddenCounts[type] > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted-foreground",
					children: [
						hiddenCounts[type],
						" more ",
						categoryTabLabels[type].toLowerCase(),
						" option",
						hiddenCounts[type] === 1 ? " is" : "s are",
						" hidden because the estimated cost is above your budget allowance."
					]
				}),
				list.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					className: "shadow-card",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
						className: "pt-6",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-muted-foreground",
							children: emptyMessage()
						})
					})
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
					children: list.map(({ option: o, check }) => {
						const item = optionToWishlistItem(o, trip.id ? String(trip.id) : null);
						const saved = wishlist.isSaved(item);
						const priced = isBookableCategory(o.category);
						const canBook = priced && check.status === "within";
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
							className: "overflow-hidden pt-0 shadow-card",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { category: o.category }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
								className: "space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-semibold leading-tight",
										children: o.title
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted-foreground",
										children: o.subtitle
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "flex items-center gap-1 text-sm text-muted-foreground",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "size-3.5" }),
											" ",
											o.location
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted-foreground",
										children: o.description
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
											variant: "outline",
											children: o.badge
										}), o.tags.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
											variant: "secondary",
											children: t
										}, t))]
									}),
									priced && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "rounded-xl bg-muted/60 p-3",
										children: check.estimate ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-lg font-semibold",
												children: [
													formatMoney(check.estimate.total),
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-xs font-normal text-muted-foreground",
														children: "estimate"
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-muted-foreground",
												children: check.estimate.basis
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "mt-1 text-xs text-muted-foreground",
												children: [
													"Rough planning estimate · check live prices",
													". Fits your ",
													POOL_LABELS[check.pool].toLowerCase(),
													" ",
													"allowance of ",
													formatMoney(check.poolAmount),
													"."
												]
											})
										] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-muted-foreground",
											children: [
												"No estimate is available: \"",
												ctx.origin,
												"\" is not one of the cities in this app's data, so this route can't be checked against your budget or booked here. Check live prices with an airline or flight search site."
											]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between pt-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-sm text-muted-foreground",
											children: priced ? canBook ? "Demo booking only" : "Not bookable here" : o.badge === "Real place" || o.badge === "Local tip" ? "From this app's data" : "Not bookable — demo"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												variant: saved ? "default" : "ghost",
												size: "icon",
												"aria-label": saved ? `Remove ${o.title} from wishlist` : `Save ${o.title} to wishlist`,
												disabled: wishlist.isBusy(item),
												onClick: () => wishlist.toggle(item),
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: saved ? "size-4 fill-current" : "size-4" })
											}), canBook && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												size: "sm",
												onClick: () => navigate({
													to: "/payment",
													search: { option: o.id }
												}),
												children: "Book (demo)"
											})]
										})]
									})
								]
							})]
						}, o.id);
					})
				})
			] })
		]
	});
}
//#endregion
export { OptionsPage as component };
