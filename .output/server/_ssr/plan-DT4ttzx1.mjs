import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { _ as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { v as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { i as objectType, o as stringType, r as numberType } from "../_libs/zod.mjs";
import { r as getAiSuggestions } from "./ai.functions-Dv2SBkzY.mjs";
import { t as Button } from "./button-Bq5vK6RO.mjs";
import { a as CardTitle, i as CardHeader, n as CardContent, r as CardDescription, t as Card } from "./card-CtX3ithx.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { t as supabase } from "./client-BMSN-yRO.mjs";
import { a as useQueryClient, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { C as LoaderCircle, l as Sparkles } from "../_libs/lucide-react.mjs";
import { t as Markdown } from "../_libs/react-markdown+[...].mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { t as Textarea } from "./textarea-kko37XEX.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-Dg1urBTx.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/plan-DT4ttzx1.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var schema = objectType({
	source: stringType().trim().min(2, "Where are you starting from?").max(120),
	destination: stringType().trim().min(2, "Where are you going?").max(120),
	start_date: stringType().min(1, "Pick a start date"),
	end_date: stringType().min(1, "Pick an end date"),
	budget: numberType().min(0).max(1e8),
	travelers: numberType().int().min(1).max(50),
	travel_type: stringType().max(40),
	transport: stringType().max(40),
	hotel_preference: stringType().max(40),
	notes: stringType().trim().max(1e3)
});
function PlanPage() {
	const navigate = useNavigate();
	const queryClient = useQueryClient();
	const [form, setForm] = (0, import_react.useState)({
		source: "",
		destination: "",
		start_date: "",
		end_date: "",
		budget: "40000",
		travelers: "2",
		travel_type: "couple",
		transport: "flight",
		hotel_preference: "standard",
		notes: ""
	});
	const [advice, setAdvice] = (0, import_react.useState)("");
	const set = (k) => (v) => setForm((f) => ({
		...f,
		[k]: v
	}));
	function parse() {
		const parsed = schema.safeParse({
			...form,
			budget: Number(form.budget || 0),
			travelers: Number(form.travelers || 1)
		});
		if (!parsed.success) {
			toast.error(parsed.error.issues[0]?.message ?? "Check the form");
			return null;
		}
		if (new Date(parsed.data.end_date) < new Date(parsed.data.start_date)) {
			toast.error("End date must be after the start date");
			return null;
		}
		return parsed.data;
	}
	const save = useMutation({
		mutationFn: async () => {
			const data = parse();
			if (!data) throw new Error("invalid");
			const { data: auth } = await supabase.auth.getUser();
			if (!auth.user) throw new Error("You need to be signed in.");
			const { data: row, error } = await supabase.from("trips").insert({
				...data,
				user_id: auth.user.id
			}).select("id").single();
			if (error) throw new Error(error.message);
			return row.id;
		},
		onSuccess: async (id) => {
			window.localStorage.setItem("voyagr:active-trip", id);
			await queryClient.invalidateQueries({ queryKey: ["trips"] });
			toast.success("Trip created");
			navigate({ to: "/itinerary" });
		},
		onError: (e) => {
			if (e.message !== "invalid") toast.error(e.message);
		}
	});
	const suggest = useMutation({
		mutationFn: async () => {
			const data = parse();
			if (!data) throw new Error("invalid");
			return (await getAiSuggestions({ data: { trip: {
				source: data.source,
				destination: data.destination,
				startDate: data.start_date,
				endDate: data.end_date,
				budget: data.budget,
				travelers: data.travelers,
				travelType: data.travel_type,
				transport: data.transport,
				hotelPreference: data.hotel_preference
			} } })).text;
		},
		onSuccess: setAdvice,
		onError: (e) => {
			if (e.message !== "invalid") toast.error(e.message);
		}
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "text-3xl font-semibold tracking-tight",
			children: "Plan a trip"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-muted-foreground",
			children: "Tell us the basics — the AI fills in the rest."
		})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-6 lg:grid-cols-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "shadow-card lg:col-span-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Travel details" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: "All fields help the AI tailor its recommendations." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
					className: "grid gap-4 sm:grid-cols-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "From",
							id: "source",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "source",
								value: form.source,
								maxLength: 120,
								placeholder: "Bengaluru",
								onChange: (e) => set("source")(e.target.value)
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "To",
							id: "destination",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "destination",
								value: form.destination,
								maxLength: 120,
								placeholder: "Goa",
								onChange: (e) => set("destination")(e.target.value)
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Start date",
							id: "start",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "start",
								type: "date",
								value: form.start_date,
								onChange: (e) => set("start_date")(e.target.value)
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "End date",
							id: "end",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "end",
								type: "date",
								value: form.end_date,
								onChange: (e) => set("end_date")(e.target.value)
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Budget (INR)",
							id: "budget",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "budget",
								type: "number",
								min: 0,
								value: form.budget,
								onChange: (e) => set("budget")(e.target.value)
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Travellers",
							id: "travelers",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "travelers",
								type: "number",
								min: 1,
								max: 50,
								value: form.travelers,
								onChange: (e) => set("travelers")(e.target.value)
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Trip type",
							id: "type",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
								value: form.travel_type,
								onChange: set("travel_type"),
								options: [
									"solo",
									"couple",
									"family",
									"friends",
									"business"
								]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Transport",
							id: "transport",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
								value: form.transport,
								onChange: set("transport"),
								options: [
									"flight",
									"train",
									"bus",
									"car"
								]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Hotel preference",
							id: "hotel",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
								value: form.hotel_preference,
								onChange: set("hotel_preference"),
								options: [
									"budget",
									"standard",
									"luxury"
								]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "sm:col-span-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Notes for the AI",
								id: "notes",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
									id: "notes",
									value: form.notes,
									maxLength: 1e3,
									placeholder: "We love seafood, prefer slow mornings, travelling with a toddler…",
									onChange: (e) => set("notes")(e.target.value)
								})
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap gap-3 sm:col-span-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								onClick: () => save.mutate(),
								disabled: save.isPending,
								children: [save.isPending && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "mr-2 size-4 animate-spin" }), "Save trip"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "outline",
								onClick: () => suggest.mutate(),
								disabled: suggest.isPending,
								children: [suggest.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "mr-2 size-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "mr-2 size-4" }), "Get AI suggestions"]
							})]
						})
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "shadow-card lg:col-span-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-4 text-primary" }), " AI suggestions"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: "Places, budget split, packing list and safety tips." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: suggest.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "Thinking about your trip…"
				}) : advice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "prose prose-sm dark:prose-invert max-w-none",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Markdown, { children: advice })
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "Fill in the form and tap “Get AI suggestions”."
				}) })]
			})]
		})]
	});
}
function Field({ label, id, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
			htmlFor: id,
			children: label
		}), children]
	});
}
function Choice({ value, onChange, options }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
		value,
		onValueChange: onChange,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
			className: "w-full",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: options.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
			value: o,
			className: "capitalize",
			children: o
		}, o)) })]
	});
}
//#endregion
export { PlanPage as component };
