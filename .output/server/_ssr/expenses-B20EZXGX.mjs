import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { v as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { i as objectType, o as stringType, r as numberType } from "../_libs/zod.mjs";
import { t as Button } from "./button-Bq5vK6RO.mjs";
import { a as CardTitle, i as CardHeader, n as CardContent, r as CardDescription, t as Card } from "./card-CtX3ithx.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { t as supabase } from "./client-BMSN-yRO.mjs";
import { a as useQueryClient, r as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { n as expensesQuery } from "./queries-DNBNlu64.mjs";
import { t as useActiveTrip } from "./use-active-trip-CW9YghWo.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { s as Trash2 } from "../_libs/lucide-react.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { n as formatDate, r as formatMoney } from "./format-OPJvI5fA.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-Dg1urBTx.mjs";
import { t as Progress } from "./progress-DOIEKRJF.mjs";
import { n as expenseCategories, t as categoryColors } from "./travel-data-D6_OLI2P.mjs";
import { a as Tooltip, i as ResponsiveContainer, n as Pie, o as Legend, r as Cell, t as PieChart } from "../_libs/recharts+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/expenses-B20EZXGX.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var schema = objectType({
	title: stringType().trim().min(2, "Give the expense a name").max(120),
	amount: numberType().positive("Amount must be greater than zero").max(1e7),
	category: stringType().max(30),
	spent_on: stringType().min(1, "Pick a date")
});
function ExpensesPage() {
	const { trip } = useActiveTrip();
	const queryClient = useQueryClient();
	const { data: expenses = [] } = useQuery(expensesQuery(trip?.id ?? null));
	const [form, setForm] = (0, import_react.useState)({
		title: "",
		amount: "",
		category: "food",
		spent_on: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)
	});
	const add = useMutation({
		mutationFn: async () => {
			const parsed = schema.safeParse({
				...form,
				amount: Number(form.amount)
			});
			if (!parsed.success) throw new Error(parsed.error.issues[0]?.message ?? "Check the form");
			const { data: auth } = await supabase.auth.getUser();
			if (!auth.user) throw new Error("Sign in first");
			const { error } = await supabase.from("expenses").insert({
				...parsed.data,
				user_id: auth.user.id,
				trip_id: trip?.id ?? null
			});
			if (error) throw new Error(error.message);
		},
		onSuccess: () => {
			setForm({
				...form,
				title: "",
				amount: ""
			});
			queryClient.invalidateQueries({ queryKey: ["expenses"] });
			toast.success("Expense added");
		},
		onError: (e) => toast.error(e.message)
	});
	const remove = useMutation({
		mutationFn: async (id) => {
			const { error } = await supabase.from("expenses").delete().eq("id", id);
			if (error) throw new Error(error.message);
		},
		onSuccess: () => queryClient.invalidateQueries({ queryKey: ["expenses"] }),
		onError: (e) => toast.error(e.message)
	});
	const total = expenses.reduce((s, e) => s + Number(e.amount), 0);
	const budget = Number(trip?.budget ?? 0);
	const pct = budget > 0 ? Math.min(100, Math.round(total / budget * 100)) : 0;
	const chart = expenseCategories.map((c) => ({
		name: c,
		value: expenses.filter((e) => e.category === c).reduce((s, e) => s + Number(e.amount), 0)
	})).filter((d) => d.value > 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-3xl font-semibold tracking-tight",
				children: "Expenses"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-1 text-muted-foreground",
				children: [
					trip ? `Tracking spend for ${trip.destination}` : "Tracking all spend",
					" · ",
					formatMoney(total),
					" total"
				]
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-6 lg:grid-cols-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "shadow-card lg:col-span-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Add an expense" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: "Every entry updates your budget instantly." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "title",
									children: "What was it?"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "title",
									maxLength: 120,
									value: form.title,
									placeholder: "Beach shack dinner",
									onChange: (e) => setForm({
										...form,
										title: e.target.value
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-4 sm:grid-cols-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "amount",
										children: "Amount (INR)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "amount",
										type: "number",
										min: 0,
										value: form.amount,
										onChange: (e) => setForm({
											...form,
											amount: e.target.value
										})
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "date",
										children: "Date"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "date",
										type: "date",
										value: form.spent_on,
										onChange: (e) => setForm({
											...form,
											spent_on: e.target.value
										})
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Category" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									value: form.category,
									onValueChange: (v) => setForm({
										...form,
										category: v
									}),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
										className: "w-full",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: expenseCategories.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: c,
										className: "capitalize",
										children: c
									}, c)) })]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								className: "w-full",
								onClick: () => add.mutate(),
								disabled: add.isPending,
								children: "Add expense"
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "shadow-card lg:col-span-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Budget & split" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: budget > 0 ? `${formatMoney(total)} of ${formatMoney(budget)} used (${pct}%)` : "No budget set" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
						className: "space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Progress, { value: pct }), chart.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground",
							children: "Add expenses to see the category breakdown."
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-64",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
								width: "100%",
								height: "100%",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PieChart, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pie, {
										data: chart,
										dataKey: "value",
										nameKey: "name",
										innerRadius: 55,
										outerRadius: 95,
										children: chart.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { fill: categoryColors[d.name] }, d.name))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { formatter: (v) => formatMoney(v) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, {})
								] })
							})
						})]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "shadow-card",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "History" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
					className: "divide-y divide-border",
					children: expenses.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "py-4 text-sm text-muted-foreground",
						children: "No expenses logged yet."
					}) : expenses.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-4 py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-medium",
							children: e.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-muted-foreground capitalize",
							children: [
								e.category,
								" · ",
								formatDate(e.spent_on)
							]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold",
								children: formatMoney(Number(e.amount))
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "ghost",
								size: "icon",
								"aria-label": "Delete",
								onClick: () => remove.mutate(e.id),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
							})]
						})]
					}, e.id))
				})]
			})
		]
	});
}
//#endregion
export { ExpensesPage as component };
