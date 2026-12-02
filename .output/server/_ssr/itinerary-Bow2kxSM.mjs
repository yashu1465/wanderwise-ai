import { g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { v as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { n as generateItinerary } from "./ai.functions-Dv2SBkzY.mjs";
import { t as Button } from "./button-Bq5vK6RO.mjs";
import { a as CardTitle, i as CardHeader, n as CardContent, r as CardDescription, t as Card } from "./card-CtX3ithx.mjs";
import { t as supabase } from "./client-BMSN-yRO.mjs";
import { a as useQueryClient, r as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { r as itineraryQuery } from "./queries-DNBNlu64.mjs";
import { t as useActiveTrip } from "./use-active-trip-CW9YghWo.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { C as LoaderCircle, L as CircleAlert, U as CalendarRange, f as Printer, k as Download, l as Sparkles, s as Trash2 } from "../_libs/lucide-react.mjs";
import { n as AlertDescription, r as AlertTitle, t as Alert } from "./alert-CX7GK8Td.mjs";
import { t as Skeleton } from "./skeleton-D9W9wFsj.mjs";
import { n as formatDate, r as formatMoney, t as daysBetween } from "./format-OPJvI5fA.mjs";
import { t as E } from "../_libs/jspdf.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/itinerary-Bow2kxSM.js
var import_jsx_runtime = require_jsx_runtime();
function ItineraryPage() {
	const { trip, isLoading } = useActiveTrip();
	const queryClient = useQueryClient();
	const { data: days = [], isLoading: loadingDays } = useQuery(itineraryQuery(trip?.id ?? null));
	const totalDays = trip ? Math.max(1, daysBetween(trip.start_date, trip.end_date)) : 0;
	const generate = useMutation({
		mutationFn: async () => {
			if (!trip) throw new Error("Create a trip first.");
			const { data: auth } = await supabase.auth.getUser();
			if (!auth.user) throw new Error("Please sign in again to generate an itinerary.");
			const res = await generateItinerary({ data: {
				days: Math.min(21, totalDays),
				trip: {
					source: trip.source,
					destination: trip.destination,
					startDate: trip.start_date,
					endDate: trip.end_date,
					budget: Number(trip.budget),
					travelers: trip.travelers,
					travelType: trip.travel_type,
					transport: trip.transport,
					hotelPreference: trip.hotel_preference,
					notes: trip.notes ?? ""
				}
			} });
			await supabase.from("itinerary_days").delete().eq("trip_id", trip.id);
			const start = new Date(trip.start_date);
			const rows = res.days.map((d) => {
				const date = new Date(start);
				date.setDate(start.getDate() + (d.day - 1));
				return {
					user_id: auth.user.id,
					trip_id: trip.id,
					day_number: d.day,
					day_date: date.toISOString().slice(0, 10),
					title: d.title,
					morning: d.morning,
					afternoon: d.afternoon,
					evening: d.evening,
					hotel: d.hotel,
					travel_notes: d.travel,
					estimated_cost: d.cost
				};
			});
			const { error } = await supabase.from("itinerary_days").insert(rows);
			if (error) throw new Error(error.message);
		},
		onSuccess: async () => {
			await queryClient.invalidateQueries({ queryKey: ["itinerary", trip?.id] });
			await queryClient.refetchQueries({ queryKey: ["itinerary", trip?.id] });
			toast.success("Itinerary generated");
		},
		onError: (e) => toast.error(e.message)
	});
	const clear = useMutation({
		mutationFn: async () => {
			if (!trip) return;
			const { error } = await supabase.from("itinerary_days").delete().eq("trip_id", trip.id);
			if (error) throw new Error(error.message);
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["itinerary", trip?.id] });
			toast.success("Itinerary cleared");
		},
		onError: (e) => toast.error(e.message)
	});
	function exportPdf() {
		if (!trip) return;
		const doc = new E({
			unit: "pt",
			format: "a4"
		});
		const margin = 44;
		let y = margin;
		doc.setFontSize(18);
		doc.text(`${trip.source} → ${trip.destination}`, margin, y);
		y += 20;
		doc.setFontSize(11);
		doc.text(`${formatDate(trip.start_date)} – ${formatDate(trip.end_date)}`, margin, y);
		y += 26;
		days.forEach((d) => {
			if (y > 760) {
				doc.addPage();
				y = margin;
			}
			doc.setFontSize(13);
			doc.text(`Day ${d.day_number}: ${d.title ?? ""}`, margin, y);
			y += 16;
			doc.setFontSize(10);
			[
				`Morning: ${d.morning ?? "-"}`,
				`Afternoon: ${d.afternoon ?? "-"}`,
				`Evening: ${d.evening ?? "-"}`,
				`Stay: ${d.hotel ?? "-"}`,
				`Getting around: ${d.travel_notes ?? "-"}`,
				`Estimated: ${formatMoney(Number(d.estimated_cost))}`
			].forEach((line) => {
				doc.splitTextToSize(line, 505).forEach((l) => {
					doc.text(l, margin, y);
					y += 13;
				});
			});
			y += 10;
		});
		doc.save(`voyagr-${trip.destination.toLowerCase()}-itinerary.pdf`);
	}
	const total = days.reduce((s, d) => s + Number(d.estimated_cost), 0);
	if (isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-64 w-full rounded-2xl" });
	if (!trip) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		className: "shadow-card",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "No trip selected" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: "Create a trip to generate an itinerary." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/plan",
				children: "Plan a trip"
			})
		}) })]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-end justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-3xl font-semibold tracking-tight",
					children: "Itinerary"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 text-muted-foreground",
					children: [
						trip.destination,
						" · ",
						formatDate(trip.start_date),
						" – ",
						formatDate(trip.end_date),
						" ·",
						" ",
						days.length ? `${formatMoney(total)} estimated` : "no plan yet"
					]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "no-print flex flex-wrap gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							onClick: () => generate.mutate(),
							disabled: generate.isPending,
							children: [generate.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "mr-2 size-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "mr-2 size-4" }), days.length ? "Regenerate" : "Generate with AI"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							onClick: exportPdf,
							disabled: !days.length,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "mr-2 size-4" }), " PDF"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							onClick: () => window.print(),
							disabled: !days.length,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "mr-2 size-4" }), " Print"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							onClick: () => clear.mutate(),
							disabled: !days.length,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
						})
					]
				})]
			}),
			generate.isError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Alert, {
				variant: "destructive",
				className: "no-print",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "size-4" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertTitle, { children: "Couldn't generate the itinerary" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDescription, { children: generate.error instanceof Error ? generate.error.message : "Something went wrong." })
				]
			}),
			loadingDays || generate.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3",
				children: [[
					0,
					1,
					2
				].map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-36 w-full rounded-2xl" }, i)), generate.isPending && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "Generating your personalized itinerary…"
				})]
			}) : days.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				className: "shadow-card",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
					className: "flex flex-col items-start gap-3 pt-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarRange, { className: "size-6 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-muted-foreground",
						children: [
							"No plan yet. Generate a ",
							totalDays,
							"-day itinerary tailored to your budget and preferences."
						]
					})]
				})
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-4",
				children: days.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "shadow-card",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
							className: "text-lg",
							children: [
								"Day ",
								d.day_number,
								" · ",
								d.title
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm font-medium text-primary",
							children: formatMoney(Number(d.estimated_cost))
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: d.day_date ? formatDate(d.day_date) : null })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
						className: "grid gap-3 sm:grid-cols-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slot, {
								label: "Morning",
								text: d.morning
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slot, {
								label: "Afternoon",
								text: d.afternoon
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slot, {
								label: "Evening",
								text: d.evening
							}),
							d.hotel && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slot, {
								label: "Stay",
								text: d.hotel
							}),
							d.travel_notes && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slot, {
								label: "Getting around",
								text: d.travel_notes
							})
						]
					})]
				}, d.id))
			})
		]
	});
}
function Slot({ label, text }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl bg-muted/60 p-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs font-medium tracking-wide text-muted-foreground uppercase",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-sm",
			children: text || "—"
		})]
	});
}
//#endregion
export { ItineraryPage as component };
