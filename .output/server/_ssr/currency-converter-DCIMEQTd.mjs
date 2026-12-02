import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { v as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { a as recordType, i as objectType, o as stringType, r as numberType } from "../_libs/zod.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { t as Button } from "./button-Bq5vK6RO.mjs";
import { a as CardTitle, i as CardHeader, n as CardContent, r as CardDescription, t as Card } from "./card-CtX3ithx.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { C as LoaderCircle, J as ArrowLeftRight, L as CircleAlert } from "../_libs/lucide-react.mjs";
import { n as AlertDescription, r as AlertTitle, t as Alert } from "./alert-CX7GK8Td.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-Dg1urBTx.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/currency-converter-DCIMEQTd.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var CURRENCIES = [
	{
		code: "INR",
		name: "Indian Rupee"
	},
	{
		code: "USD",
		name: "US Dollar"
	},
	{
		code: "EUR",
		name: "Euro"
	},
	{
		code: "GBP",
		name: "British Pound"
	},
	{
		code: "AED",
		name: "UAE Dirham"
	},
	{
		code: "SGD",
		name: "Singapore Dollar"
	},
	{
		code: "AUD",
		name: "Australian Dollar"
	},
	{
		code: "CAD",
		name: "Canadian Dollar"
	},
	{
		code: "JPY",
		name: "Japanese Yen"
	},
	{
		code: "THB",
		name: "Thai Baht"
	},
	{
		code: "MYR",
		name: "Malaysian Ringgit"
	},
	{
		code: "IDR",
		name: "Indonesian Rupiah"
	},
	{
		code: "TRY",
		name: "Turkish Lira"
	},
	{
		code: "CHF",
		name: "Swiss Franc"
	},
	{
		code: "MVR",
		name: "Maldivian Rufiyaa"
	},
	{
		code: "CNY",
		name: "Chinese Yuan"
	},
	{
		code: "KRW",
		name: "South Korean Won"
	}
];
var RATES_URL = "https://open.er-api.com/v6/latest/USD";
var CACHE_MS = 36e5;
var TIMEOUT_MS = 1e4;
var ratesResponse = objectType({
	result: stringType(),
	"error-type": stringType().optional(),
	time_last_update_unix: numberType().optional(),
	time_next_update_unix: numberType().optional(),
	rates: recordType(stringType(), numberType()).optional()
});
var cachedTable = null;
async function loadRates() {
	if (cachedTable && Date.now() - cachedTable.fetchedAt < CACHE_MS) return cachedTable;
	const controller = new AbortController();
	const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
	let res;
	try {
		res = await fetch(RATES_URL, { signal: controller.signal });
	} catch (err) {
		if (err instanceof DOMException && err.name === "AbortError") throw new Error("The exchange-rate service took too long to respond. Please try again.");
		throw new Error("Couldn't reach the exchange-rate service. Check your internet connection and try again.");
	} finally {
		clearTimeout(timer);
	}
	if (res.status === 429) throw new Error("The exchange-rate service is limiting requests right now. Please wait a few minutes and try again.");
	if (!res.ok) throw new Error(`The exchange-rate service returned an error (HTTP ${res.status}). Please try again later.`);
	let json;
	try {
		json = await res.json();
	} catch {
		throw new Error("The exchange-rate service sent a response that couldn't be read.");
	}
	const parsed = ratesResponse.safeParse(json);
	if (!parsed.success || parsed.data.result !== "success" || !parsed.data.rates) {
		const reason = parsed.success ? parsed.data["error-type"] : void 0;
		throw new Error(`The exchange-rate service couldn't provide rates${reason ? ` (${reason})` : ""}. Please try again later.`);
	}
	cachedTable = {
		rates: parsed.data.rates,
		updatedUnix: parsed.data.time_last_update_unix ?? null,
		nextUpdateUnix: parsed.data.time_next_update_unix ?? null,
		fetchedAt: Date.now()
	};
	return cachedTable;
}
async function runConversion({ amount, from, to }) {
	const table = await loadRates();
	const fromRate = table.rates[from];
	const toRate = table.rates[to];
	if (!fromRate || !toRate) throw new Error(`No exchange rate is available for ${!fromRate ? from : to} right now.`);
	const rate = toRate / fromRate;
	return {
		amount,
		from,
		to,
		rate,
		inverseRate: fromRate / toRate,
		converted: amount * rate,
		updatedUnix: table.updatedUnix,
		nextUpdateUnix: table.nextUpdateUnix
	};
}
function parseAmount(raw) {
	const cleaned = raw.trim().replace(/,/g, "");
	if (!cleaned) return { error: "Enter an amount to convert." };
	if (!/^(\d+(\.\d*)?|\.\d+)$/.test(cleaned)) return { error: "Enter a valid number, for example 1500 or 249.99." };
	const value = Number(cleaned);
	if (!Number.isFinite(value)) return { error: "Enter a valid number." };
	if (value <= 0) return { error: "Amount must be greater than zero." };
	if (value > 0xe8d4a51000) return { error: "That amount is too large." };
	return { value };
}
function formatCurrency(value, code) {
	try {
		return new Intl.NumberFormat(void 0, {
			style: "currency",
			currency: code,
			...value < 1 ? { maximumFractionDigits: 4 } : {}
		}).format(value);
	} catch {
		return `${value.toFixed(2)} ${code}`;
	}
}
function formatRate(value) {
	return new Intl.NumberFormat(void 0, { maximumSignificantDigits: 6 }).format(value);
}
function formatPlain(value) {
	return new Intl.NumberFormat(void 0, { maximumFractionDigits: 6 }).format(value);
}
function formatWhen(unix) {
	if (!unix) return null;
	return (/* @__PURE__ */ new Date(unix * 1e3)).toLocaleString(void 0, {
		dateStyle: "medium",
		timeStyle: "short"
	});
}
function currencyName(code) {
	return CURRENCIES.find((c) => c.code === code)?.name ?? code;
}
function CurrencyConverterPage() {
	const [amount, setAmount] = (0, import_react.useState)("1000");
	const [from, setFrom] = (0, import_react.useState)("INR");
	const [to, setTo] = (0, import_react.useState)("USD");
	const [amountError, setAmountError] = (0, import_react.useState)(null);
	const [pairError, setPairError] = (0, import_react.useState)(null);
	const convert = useMutation({ mutationFn: runConversion });
	function handleSubmit(e) {
		e.preventDefault();
		const parsed = parseAmount(amount);
		const sameCurrency = from === to;
		setAmountError("error" in parsed ? parsed.error : null);
		setPairError(sameCurrency ? "Choose two different currencies." : null);
		if ("error" in parsed || sameCurrency) return;
		convert.mutate({
			amount: parsed.value,
			from,
			to
		});
	}
	function swap() {
		const nextFrom = to;
		const nextTo = from;
		setFrom(nextFrom);
		setTo(nextTo);
		setPairError(null);
		const parsed = parseAmount(amount);
		if (convert.isSuccess && "value" in parsed) convert.mutate({
			amount: parsed.value,
			from: nextFrom,
			to: nextTo
		});
		else convert.reset();
	}
	const result = convert.data;
	const updatedAt = result ? formatWhen(result.updatedUnix) : null;
	const nextUpdateAt = result ? formatWhen(result.nextUpdateUnix) : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-3xl font-semibold tracking-tight",
				children: "Currency Converter"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-muted-foreground",
				children: "Convert money between currencies to plan your trip budget."
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-6 lg:grid-cols-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "shadow-card lg:col-span-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Convert" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: "Choose your currencies, enter an amount and tap Convert." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleSubmit,
						noValidate: true,
						className: "grid gap-4 sm:grid-cols-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2 sm:col-span-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "amount",
										children: "Amount"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "amount",
										type: "text",
										inputMode: "decimal",
										autoComplete: "off",
										placeholder: "e.g. 1000",
										value: amount,
										maxLength: 20,
										"aria-invalid": !!amountError,
										className: cn(amountError && "border-destructive focus-visible:ring-destructive"),
										onChange: (e) => {
											setAmount(e.target.value);
											if (amountError) setAmountError(null);
										}
									}),
									amountError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-destructive",
										children: amountError
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "from-currency",
									children: "From currency"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									value: from,
									onValueChange: (v) => {
										setFrom(v);
										setPairError(null);
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
										id: "from-currency",
										className: "w-full",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: CURRENCIES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem, {
										value: c.code,
										children: [
											c.code,
											" — ",
											c.name
										]
									}, c.code)) })]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "to-currency",
										children: "To currency"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
										value: to,
										onValueChange: (v) => {
											setTo(v);
											setPairError(null);
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
											id: "to-currency",
											className: cn("w-full", pairError && "border-destructive"),
											"aria-invalid": !!pairError,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: CURRENCIES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem, {
											value: c.code,
											children: [
												c.code,
												" — ",
												c.name
											]
										}, c.code)) })]
									}),
									pairError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-destructive",
										children: pairError
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap gap-3 sm:col-span-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									type: "submit",
									disabled: convert.isPending,
									children: [convert.isPending && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "mr-2 size-4 animate-spin" }), "Convert"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									type: "button",
									variant: "outline",
									onClick: swap,
									disabled: convert.isPending,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeftRight, { className: "mr-2 size-4" }), "Swap currencies"]
								})]
							})
						]
					}) })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "shadow-card lg:col-span-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Result" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: "Converted amount and the exchange rate used." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
						"aria-live": "polite",
						children: convert.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "flex items-center gap-2 text-sm text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }), " Fetching the latest exchange rates…"]
						}) : convert.isError ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Alert, {
							variant: "destructive",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "size-4" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertTitle, { children: "Couldn't convert right now" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDescription, { children: convert.error.message })
							]
						}) : result ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-sm text-muted-foreground",
										children: [
											formatPlain(result.amount),
											" ",
											result.from,
											" ="
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-3xl font-semibold tracking-tight break-words",
										children: formatCurrency(result.converted, result.to)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-sm text-muted-foreground",
										children: currencyName(result.to)
									})
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1 rounded-xl bg-muted/60 p-3 text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
										"1 ",
										result.from,
										" = ",
										formatRate(result.rate),
										" ",
										result.to
									] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-muted-foreground",
										children: [
											"1 ",
											result.to,
											" = ",
											formatRate(result.inverseRate),
											" ",
											result.from
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted-foreground",
									children: [
										updatedAt ? `Rates last updated: ${updatedAt}.` : "Last-updated time not provided.",
										" ",
										"The rate provider refreshes its data once a day",
										nextUpdateAt ? ` (next update: ${nextUpdateAt})` : "",
										"."
									]
								})
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground",
							children: "Enter an amount and tap “Convert” to see the result."
						})
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-xs text-muted-foreground",
				children: [
					"Indicative rates for trip planning — banks and card networks add their own margin.",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "https://www.exchangerate-api.com",
						target: "_blank",
						rel: "noopener noreferrer",
						className: "underline underline-offset-2 hover:text-foreground",
						children: "Rates By Exchange Rate API"
					})
				]
			})
		]
	});
}
//#endregion
export { CurrencyConverterPage as component };
