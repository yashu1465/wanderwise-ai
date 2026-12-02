import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useMutation } from "@tanstack/react-query";
import { z } from "zod";
import { AlertCircle, ArrowLeftRight, Loader2 } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authenticated/currency-converter")({
  head: () => ({
    meta: [
      { title: "Currency Converter — Voyagr" },
      {
        name: "description",
        content: "Convert between currencies using up-to-date exchange rates for your trip budget.",
      },
      { property: "og:title", content: "Currency Converter — Voyagr" },
      { property: "og:description", content: "Quickly convert travel money between currencies." },
    ],
  }),
  component: CurrencyConverterPage,
});

// ---------------------------------------------------------------------------
// Currencies offered in the dropdowns. Every code below is returned by the
// exchange-rate service. Add more by adding a { code, name } line.
// ---------------------------------------------------------------------------
const CURRENCIES = [
  { code: "INR", name: "Indian Rupee" },
  { code: "USD", name: "US Dollar" },
  { code: "EUR", name: "Euro" },
  { code: "GBP", name: "British Pound" },
  { code: "AED", name: "UAE Dirham" },
  { code: "SGD", name: "Singapore Dollar" },
  { code: "AUD", name: "Australian Dollar" },
  { code: "CAD", name: "Canadian Dollar" },
  { code: "JPY", name: "Japanese Yen" },
  { code: "THB", name: "Thai Baht" },
  { code: "MYR", name: "Malaysian Ringgit" },
  { code: "IDR", name: "Indonesian Rupiah" },
  { code: "TRY", name: "Turkish Lira" },
  { code: "CHF", name: "Swiss Franc" },
  { code: "MVR", name: "Maldivian Rufiyaa" },
  { code: "CNY", name: "Chinese Yuan" },
  { code: "KRW", name: "South Korean Won" },
] as const;

// ---------------------------------------------------------------------------
// Exchange rates: ExchangeRate-API "Open Access" endpoint.
//  - Free, no API key needed (so there is no secret to configure or leak).
//  - The provider only refreshes its data once per day and rate-limits
//    repeated requests, so one downloaded table is reused for up to an hour.
//  - The terms require a visible attribution link (shown at the bottom).
// ---------------------------------------------------------------------------
const RATES_URL = "https://open.er-api.com/v6/latest/USD";
const CACHE_MS = 60 * 60 * 1000; // 1 hour
const TIMEOUT_MS = 10_000;

const ratesResponse = z.object({
  result: z.string(),
  "error-type": z.string().optional(),
  time_last_update_unix: z.number().optional(),
  time_next_update_unix: z.number().optional(),
  rates: z.record(z.string(), z.number()).optional(),
});

type RateTable = {
  rates: Record<string, number>;
  updatedUnix: number | null;
  nextUpdateUnix: number | null;
  fetchedAt: number;
};

let cachedTable: RateTable | null = null;

async function loadRates(): Promise<RateTable> {
  if (cachedTable && Date.now() - cachedTable.fetchedAt < CACHE_MS) return cachedTable;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  let res: Response;
  try {
    res = await fetch(RATES_URL, { signal: controller.signal });
  } catch (err) {
    if (err instanceof DOMException && err.name === "AbortError") {
      throw new Error("The exchange-rate service took too long to respond. Please try again.");
    }
    throw new Error(
      "Couldn't reach the exchange-rate service. Check your internet connection and try again.",
    );
  } finally {
    clearTimeout(timer);
  }

  if (res.status === 429) {
    throw new Error(
      "The exchange-rate service is limiting requests right now. Please wait a few minutes and try again.",
    );
  }
  if (!res.ok) {
    throw new Error(
      `The exchange-rate service returned an error (HTTP ${res.status}). Please try again later.`,
    );
  }

  let json: unknown;
  try {
    json = await res.json();
  } catch {
    throw new Error("The exchange-rate service sent a response that couldn't be read.");
  }

  const parsed = ratesResponse.safeParse(json);
  if (!parsed.success || parsed.data.result !== "success" || !parsed.data.rates) {
    const reason = parsed.success ? parsed.data["error-type"] : undefined;
    throw new Error(
      `The exchange-rate service couldn't provide rates${reason ? ` (${reason})` : ""}. Please try again later.`,
    );
  }

  cachedTable = {
    rates: parsed.data.rates,
    updatedUnix: parsed.data.time_last_update_unix ?? null,
    nextUpdateUnix: parsed.data.time_next_update_unix ?? null,
    fetchedAt: Date.now(),
  };
  return cachedTable;
}

type ConversionInput = { amount: number; from: string; to: string };

type ConversionResult = ConversionInput & {
  converted: number;
  rate: number;
  inverseRate: number;
  updatedUnix: number | null;
  nextUpdateUnix: number | null;
};

async function runConversion({ amount, from, to }: ConversionInput): Promise<ConversionResult> {
  const table = await loadRates();
  const fromRate = table.rates[from];
  const toRate = table.rates[to];
  if (!fromRate || !toRate) {
    throw new Error(`No exchange rate is available for ${!fromRate ? from : to} right now.`);
  }
  // Every rate in the table is quoted against USD, so any pair is a ratio.
  const rate = toRate / fromRate;
  return {
    amount,
    from,
    to,
    rate,
    inverseRate: fromRate / toRate,
    converted: amount * rate,
    updatedUnix: table.updatedUnix,
    nextUpdateUnix: table.nextUpdateUnix,
  };
}

// ---------------------------------------------------------------------------
// Small helpers
// ---------------------------------------------------------------------------
function parseAmount(raw: string): { value: number } | { error: string } {
  const cleaned = raw.trim().replace(/,/g, "");
  if (!cleaned) return { error: "Enter an amount to convert." };
  if (!/^(\d+(\.\d*)?|\.\d+)$/.test(cleaned)) {
    return { error: "Enter a valid number, for example 1500 or 249.99." };
  }
  const value = Number(cleaned);
  if (!Number.isFinite(value)) return { error: "Enter a valid number." };
  if (value <= 0) return { error: "Amount must be greater than zero." };
  if (value > 1_000_000_000_000) return { error: "That amount is too large." };
  return { value };
}

function formatCurrency(value: number, code: string): string {
  try {
    return new Intl.NumberFormat(undefined, {
      style: "currency",
      currency: code,
      ...(value < 1 ? { maximumFractionDigits: 4 } : {}),
    }).format(value);
  } catch {
    return `${value.toFixed(2)} ${code}`;
  }
}

function formatRate(value: number): string {
  return new Intl.NumberFormat(undefined, { maximumSignificantDigits: 6 }).format(value);
}

function formatPlain(value: number): string {
  return new Intl.NumberFormat(undefined, { maximumFractionDigits: 6 }).format(value);
}

function formatWhen(unix: number | null): string | null {
  if (!unix) return null;
  return new Date(unix * 1000).toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

function currencyName(code: string): string {
  return CURRENCIES.find((c) => c.code === code)?.name ?? code;
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------
function CurrencyConverterPage() {
  const [amount, setAmount] = useState("1000");
  const [from, setFrom] = useState("INR");
  const [to, setTo] = useState("USD");
  const [amountError, setAmountError] = useState<string | null>(null);
  const [pairError, setPairError] = useState<string | null>(null);

  const convert = useMutation<ConversionResult, Error, ConversionInput>({
    mutationFn: runConversion,
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = parseAmount(amount);
    const sameCurrency = from === to;

    setAmountError("error" in parsed ? parsed.error : null);
    setPairError(sameCurrency ? "Choose two different currencies." : null);
    if ("error" in parsed || sameCurrency) return;

    convert.mutate({ amount: parsed.value, from, to });
  }

  function swap() {
    const nextFrom = to;
    const nextTo = from;
    setFrom(nextFrom);
    setTo(nextTo);
    setPairError(null);

    // If a result is already on screen, refresh it for the swapped pair so it
    // never shows currencies that don't match the dropdowns.
    const parsed = parseAmount(amount);
    if (convert.isSuccess && "value" in parsed) {
      convert.mutate({ amount: parsed.value, from: nextFrom, to: nextTo });
    } else {
      convert.reset();
    }
  }

  const result = convert.data;
  const updatedAt = result ? formatWhen(result.updatedUnix) : null;
  const nextUpdateAt = result ? formatWhen(result.nextUpdateUnix) : null;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Currency Converter</h1>
        <p className="mt-1 text-muted-foreground">
          Convert money between currencies to plan your trip budget.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <Card className="shadow-card lg:col-span-3">
          <CardHeader>
            <CardTitle>Convert</CardTitle>
            <CardDescription>Choose your currencies, enter an amount and tap Convert.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} noValidate className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="amount">Amount</Label>
                <Input
                  id="amount"
                  type="text"
                  inputMode="decimal"
                  autoComplete="off"
                  placeholder="e.g. 1000"
                  value={amount}
                  maxLength={20}
                  aria-invalid={!!amountError}
                  className={cn(amountError && "border-destructive focus-visible:ring-destructive")}
                  onChange={(e) => {
                    setAmount(e.target.value);
                    if (amountError) setAmountError(null);
                  }}
                />
                {amountError && <p className="text-xs text-destructive">{amountError}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="from-currency">From currency</Label>
                <Select
                  value={from}
                  onValueChange={(v) => {
                    setFrom(v);
                    setPairError(null);
                  }}
                >
                  <SelectTrigger id="from-currency" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {CURRENCIES.map((c) => (
                      <SelectItem key={c.code} value={c.code}>
                        {c.code} — {c.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="to-currency">To currency</Label>
                <Select
                  value={to}
                  onValueChange={(v) => {
                    setTo(v);
                    setPairError(null);
                  }}
                >
                  <SelectTrigger
                    id="to-currency"
                    className={cn("w-full", pairError && "border-destructive")}
                    aria-invalid={!!pairError}
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {CURRENCIES.map((c) => (
                      <SelectItem key={c.code} value={c.code}>
                        {c.code} — {c.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {pairError && <p className="text-xs text-destructive">{pairError}</p>}
              </div>

              <div className="flex flex-wrap gap-3 sm:col-span-2">
                <Button type="submit" disabled={convert.isPending}>
                  {convert.isPending && <Loader2 className="mr-2 size-4 animate-spin" />}
                  Convert
                </Button>
                <Button type="button" variant="outline" onClick={swap} disabled={convert.isPending}>
                  <ArrowLeftRight className="mr-2 size-4" />
                  Swap currencies
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        <Card className="shadow-card lg:col-span-2">
          <CardHeader>
            <CardTitle>Result</CardTitle>
            <CardDescription>Converted amount and the exchange rate used.</CardDescription>
          </CardHeader>
          <CardContent aria-live="polite">
            {convert.isPending ? (
              <p className="flex items-center gap-2 text-sm text-muted-foreground">
                <Loader2 className="size-4 animate-spin" /> Fetching the latest exchange rates…
              </p>
            ) : convert.isError ? (
              <Alert variant="destructive">
                <AlertCircle className="size-4" />
                <AlertTitle>Couldn't convert right now</AlertTitle>
                <AlertDescription>{convert.error.message}</AlertDescription>
              </Alert>
            ) : result ? (
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground">
                    {formatPlain(result.amount)} {result.from} =
                  </p>
                  <p className="mt-1 text-3xl font-semibold tracking-tight break-words">
                    {formatCurrency(result.converted, result.to)}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">{currencyName(result.to)}</p>
                </div>
                <div className="space-y-1 rounded-xl bg-muted/60 p-3 text-sm">
                  <p>
                    1 {result.from} = {formatRate(result.rate)} {result.to}
                  </p>
                  <p className="text-muted-foreground">
                    1 {result.to} = {formatRate(result.inverseRate)} {result.from}
                  </p>
                </div>
                <p className="text-xs text-muted-foreground">
                  {updatedAt ? `Rates last updated: ${updatedAt}.` : "Last-updated time not provided."}{" "}
                  The rate provider refreshes its data once a day
                  {nextUpdateAt ? ` (next update: ${nextUpdateAt})` : ""}.
                </p>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                Enter an amount and tap “Convert” to see the result.
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      <p className="text-xs text-muted-foreground">
        Indicative rates for trip planning — banks and card networks add their own margin.{" "}
        <a
          href="https://www.exchangerate-api.com"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 hover:text-foreground"
        >
          Rates By Exchange Rate API
        </a>
      </p>
    </div>
  );
}