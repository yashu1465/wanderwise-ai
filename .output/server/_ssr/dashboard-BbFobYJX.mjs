import { g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { v as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Button } from "./button-Bq5vK6RO.mjs";
import { a as CardTitle, i as CardHeader, n as CardContent, r as CardDescription, t as Card } from "./card-CtX3ithx.mjs";
import { r as useQuery } from "../_libs/tanstack__react-query.mjs";
import { i as profileQuery, n as expensesQuery, t as bookingsQuery } from "./queries-DNBNlu64.mjs";
import { t as useActiveTrip } from "./use-active-trip-CW9YghWo.mjs";
import { N as CloudSun, U as CalendarRange, b as Luggage, n as Wallet, o as TrendingUp, p as Plane, y as MapPin } from "../_libs/lucide-react.mjs";
import { t as Badge } from "./badge-D1Dupn2y.mjs";
import { t as Skeleton } from "./skeleton-D9W9wFsj.mjs";
import { n as formatDate, r as formatMoney, t as daysBetween } from "./format-OPJvI5fA.mjs";
import { n as countActiveBookings } from "./booking-status-9qmmFEAl.mjs";
import { t as Progress } from "./progress-DOIEKRJF.mjs";
import { r as recommendedDestinations } from "./travel-data-D6_OLI2P.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/dashboard-BbFobYJX.js
var import_jsx_runtime = require_jsx_runtime();
var codeLabel = (code) => {
	if (code === 0) return "Clear sky";
	if (code <= 3) return "Partly cloudy";
	if (code <= 48) return "Foggy";
	if (code <= 67) return "Rain";
	if (code <= 77) return "Snow";
	if (code <= 82) return "Showers";
	return "Thunderstorms";
};
async function fetchWeather(destination) {
	const place = (await fetch(`https://geocoding-api.open-meteo.com/v1/search?count=1&language=en&format=json&name=${encodeURIComponent(destination)}`).then((r) => r.json())).results?.[0];
	if (!place) return null;
	const wx = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,weather_code,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min&forecast_days=4&timezone=auto`).then((r) => r.json());
	return {
		place: [place.name, place.country].filter(Boolean).join(", "),
		temp: Math.round(wx.current.temperature_2m),
		wind: Math.round(wx.current.wind_speed_10m),
		code: wx.current.weather_code,
		daily: wx.daily.time.slice(0, 4).map((date, i) => ({
			date,
			max: Math.round(wx.daily.temperature_2m_max[i] ?? 0),
			min: Math.round(wx.daily.temperature_2m_min[i] ?? 0)
		}))
	};
}
function WeatherCard({ destination }) {
	const { data, isLoading } = useQuery({
		queryKey: ["weather", destination],
		queryFn: () => fetchWeather(destination),
		staleTime: 18e5
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		className: "shadow-card",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
			className: "flex items-center gap-2 text-lg",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudSun, { className: "size-4 text-primary" }), " Weather"]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardDescription, {
			className: "flex items-center gap-1",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "size-3" }),
				" ",
				data?.place ?? destination
			]
		})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-24 w-full" }) : data ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-4xl font-semibold",
				children: [data.temp, "°C"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm text-muted-foreground",
				children: [
					codeLabel(data.code),
					" · wind ",
					data.wind,
					" km/h"
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 grid grid-cols-4 gap-2 text-center text-xs",
				children: data.daily.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-lg bg-muted p-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted-foreground",
						children: new Date(d.date).toLocaleDateString("en-IN", { weekday: "short" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "font-medium",
						children: [
							d.max,
							"° / ",
							d.min,
							"°"
						]
					})]
				}, d.date))
			})
		] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted-foreground",
			children: "Weather unavailable for this destination."
		}) })]
	});
}
function Dashboard() {
	const { trip, isLoading } = useActiveTrip();
	const { data: profile } = useQuery(profileQuery());
	const { data: bookings = [] } = useQuery(bookingsQuery());
	const { data: expenses = [] } = useQuery(expensesQuery(trip?.id ?? null));
	const spent = expenses.reduce((s, e) => s + Number(e.amount), 0);
	const budget = Number(trip?.budget ?? 0);
	const pct = budget > 0 ? Math.min(100, Math.round(spent / budget * 100)) : 0;
	const nights = trip ? daysBetween(trip.start_date, trip.end_date) : 0;
	const countdown = trip ? Math.max(0, Math.ceil((new Date(trip.start_date).getTime() - Date.now()) / 864e5)) : 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-end justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
					className: "text-3xl font-semibold tracking-tight",
					children: [
						"Hello",
						profile?.full_name ? `, ${profile.full_name.split(" ")[0]}` : "",
						" 👋"
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-muted-foreground",
					children: "Here's how your travel plans are shaping up."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/plan",
						children: "Plan a new trip"
					})
				})]
			}),
			isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-40 w-full rounded-2xl" }) : trip ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 lg:grid-cols-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "gradient-hero border-0 text-primary-foreground shadow-glow lg:col-span-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
							className: "w-fit bg-primary-foreground/15 text-primary-foreground",
							children: countdown === 0 ? "Happening now" : `In ${countdown} days`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
							className: "text-3xl",
							children: [
								trip.source,
								" → ",
								trip.destination
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardDescription, {
							className: "text-primary-foreground/80",
							children: [
								formatDate(trip.start_date),
								" – ",
								formatDate(trip.end_date),
								" · ",
								nights,
								" nights ·",
								" ",
								trip.travelers,
								" traveller",
								trip.travelers > 1 ? "s" : ""
							]
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
						className: "flex flex-wrap gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								variant: "secondary",
								size: "sm",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/itinerary",
									children: "View itinerary"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								variant: "secondary",
								size: "sm",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/options",
									children: "Browse options"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								variant: "secondary",
								size: "sm",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/assistant",
									children: "Ask the AI"
								})
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WeatherCard, { destination: trip.destination })]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "shadow-card",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "No trips yet" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: "Create your first trip and Voyagr will do the heavy lifting." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/plan",
						children: "Plan a trip"
					})
				}) })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						icon: Wallet,
						label: "Budget",
						value: formatMoney(budget),
						hint: `${pct}% used`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						icon: TrendingUp,
						label: "Spent",
						value: formatMoney(spent),
						hint: `${expenses.length} entries`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						icon: Plane,
						label: "Bookings",
						value: String(countActiveBookings(bookings)),
						hint: "active (not cancelled)"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						icon: CalendarRange,
						label: "Nights",
						value: String(nights),
						hint: "on this trip"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "shadow-card",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
					className: "text-lg",
					children: "Budget health"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardDescription, { children: [
					formatMoney(spent),
					" of ",
					formatMoney(budget),
					" used"
				] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
					className: "space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Progress, { value: pct }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground",
							children: budget === 0 ? "Set a budget on your trip to track this." : pct > 90 ? "You're close to your limit — review your expenses." : `${formatMoney(Math.max(0, budget - spent))} still available.`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "outline",
							size: "sm",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/expenses",
								children: "Manage expenses"
							})
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-4 flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Luggage, { className: "size-4 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-xl font-semibold tracking-tight",
					children: "Recommended for you"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
				children: recommendedDestinations.slice(0, 3).map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "overflow-hidden pt-0 shadow-card",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: d.image,
						alt: d.name,
						loading: "lazy",
						className: "h-40 w-full object-cover"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-baseline justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-semibold",
							children: d.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm text-primary",
							children: formatMoney(d.fromPrice)
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted-foreground",
						children: d.blurb
					})] })]
				}, d.name))
			})] })
		]
	});
}
function StatCard({ icon: Icon, label, value, hint }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
		className: "shadow-card",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
			className: "pt-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm text-muted-foreground",
						children: label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-4 text-primary" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-2xl font-semibold",
					children: value
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted-foreground",
					children: hint
				})
			]
		})
	});
}
//#endregion
export { Dashboard as component };
