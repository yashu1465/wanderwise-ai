import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { v as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as chatWithAssistant } from "./ai.functions-Dv2SBkzY.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { t as Button } from "./button-Bq5vK6RO.mjs";
import { n as CardContent, t as Card } from "./card-CtX3ithx.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { t as useActiveTrip } from "./use-active-trip-CW9YghWo.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { C as LoaderCircle, d as Send, l as Sparkles } from "../_libs/lucide-react.mjs";
import { t as Markdown } from "../_libs/react-markdown+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/assistant-BGUg-0Rm.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var starters = [
	"What should I pack?",
	"Suggest a 1-day food crawl",
	"How do I get around cheaply?",
	"Is this budget realistic?"
];
function Assistant() {
	const { trip } = useActiveTrip();
	const [messages, setMessages] = (0, import_react.useState)([{
		role: "assistant",
		content: "Hi! I'm your travel assistant. Ask me anything about your trip and I'll keep it practical."
	}]);
	const [input, setInput] = (0, import_react.useState)("");
	const send = useMutation({
		mutationFn: async (text) => {
			const history = messages.slice(-10);
			return (await chatWithAssistant({ data: {
				message: text,
				history,
				trip: trip ? {
					source: trip.source,
					destination: trip.destination,
					startDate: trip.start_date,
					endDate: trip.end_date,
					budget: Number(trip.budget),
					travelers: trip.travelers,
					travelType: trip.travel_type,
					transport: trip.transport,
					hotelPreference: trip.hotel_preference
				} : null
			} })).text;
		},
		onSuccess: (text) => setMessages((m) => [...m, {
			role: "assistant",
			content: text
		}]),
		onError: (e) => toast.error(e.message)
	});
	function submit(text) {
		const clean = text.trim().slice(0, 2e3);
		if (!clean || send.isPending) return;
		setMessages((m) => [...m, {
			role: "user",
			content: clean
		}]);
		setInput("");
		send.mutate(clean);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-3xl space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
				className: "flex items-center gap-2 text-3xl font-semibold tracking-tight",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-6 text-primary" }), " AI assistant"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-muted-foreground",
				children: trip ? `Answering with context for ${trip.destination}.` : "Save a trip for tailored answers."
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				className: "shadow-card",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
					className: "space-y-4 pt-6",
					children: [messages.map((m, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: cn("max-w-[85%] rounded-2xl px-4 py-3 text-sm", m.role === "user" ? "ml-auto bg-primary text-primary-foreground" : "bg-muted text-foreground"),
						children: m.role === "assistant" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "prose prose-sm dark:prose-invert max-w-none",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Markdown, { children: m.content })
						}) : m.content
					}, i)), send.isPending && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 text-sm text-muted-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }), " Thinking…"]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-2",
				children: starters.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					size: "sm",
					onClick: () => submit(s),
					children: s
				}, s))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: (e) => {
					e.preventDefault();
					submit(input);
				},
				className: "flex gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					value: input,
					maxLength: 2e3,
					placeholder: "Ask about visas, weather, food, budget…",
					onChange: (e) => setInput(e.target.value)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "submit",
					disabled: send.isPending,
					"aria-label": "Send",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "size-4" })
				})]
			})
		]
	});
}
//#endregion
export { Assistant as component };
