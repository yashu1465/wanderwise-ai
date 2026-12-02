import { useEffect, useMemo, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import {
  BedDouble,
  Car,
  Compass,
  Heart,
  Landmark,
  MapPin,
  Plane,
  Utensils,
  type LucideIcon,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  OPTION_CATEGORIES,
  categoryTabLabels,
  listSupportedDestinations,
  type OptionCategory,
} from "@/lib/destination-data";
import {
  BUDGET_SHARES,
  ESTIMATE_LABEL,
  POOL_LABELS,
  buildTripContext,
  checkBudget,
  getTripOptions,
  isBookableCategory,
  type TripContext,
} from "@/lib/price-estimates";
import { computeMinimumBudget } from "@/lib/minimum-budget";
import { formatMoney } from "@/lib/format";
import { useActiveTrip } from "@/hooks/use-active-trip";
import { optionToWishlistItem, useWishlist } from "@/hooks/use-wishlist";

export const Route = createFileRoute("/_authenticated/options")({
  head: () => ({
    meta: [
      { title: "Travel options — Voyagr" },
      {
        name: "description",
        content:
          "Flights, hotels, rental cars, attractions and restaurants for your destination.",
      },
      { property: "og:title", content: "Travel options — Voyagr" },
      {
        property: "og:description",
        content: "Options that follow your selected trip.",
      },
    ],
  }),
  component: OptionsPage,
});

const ICONS: Record<OptionCategory, LucideIcon> = {
  flight: Plane,
  hotel: BedDouble,
  car: Car,
  attraction: Landmark,
  restaurant: Utensils,
  activity: Compass,
};

function CardHeader({ category }: { category: OptionCategory }) {
  const Icon = ICONS[category] ?? MapPin;
  return (
    <div className="flex h-28 w-full items-center justify-center bg-muted">
      <Icon className="size-10 text-primary" aria-hidden="true" />
    </div>
  );
}

function plural(n: number, word: string) {
  return `${n} ${word}${n === 1 ? "" : "s"}`;
}

function BudgetPlan({ ctx }: { ctx: TripContext }) {
  const perPersonFoodPerDay = ctx.pools.food / ctx.travelers / ctx.days;
  const perPersonActivities = ctx.pools.activities / ctx.travelers;
  const cells: Array<{ label: string; amount: number; hint: string }> = [
    {
      label: `${POOL_LABELS.transport} (${Math.round(BUDGET_SHARES.transport * 100)}%)`,
      amount: ctx.pools.transport,
      hint: "Flights and rentals share this allowance",
    },
    {
      label: `${POOL_LABELS.stay} (${Math.round(BUDGET_SHARES.stay * 100)}%)`,
      amount: ctx.pools.stay,
      hint: `For ${plural(ctx.nights, "night")}`,
    },
    {
      label: `${POOL_LABELS.food} (${Math.round(BUDGET_SHARES.food * 100)}%)`,
      amount: ctx.pools.food,
      hint: `About ${formatMoney(Math.round(perPersonFoodPerDay))} per person per day`,
    },
    {
      label: `${POOL_LABELS.activities} (${Math.round(BUDGET_SHARES.activities * 100)}%)`,
      amount: ctx.pools.activities,
      hint: `About ${formatMoney(Math.round(perPersonActivities))} per person`,
    },
  ];
  return (
    <Card className="shadow-card">
      <CardContent className="space-y-3 pt-6">
        <div>
          <p className="font-medium">Your budget plan</p>
          <p className="text-sm text-muted-foreground">
            {formatMoney(ctx.budget)} total for {plural(ctx.travelers, "traveller")} ·{" "}
            {plural(ctx.days, "day")} / {plural(ctx.nights, "night")}. Each allowance below is for
            everyone together, not per person.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {cells.map((c) => (
            <div key={c.label} className="rounded-xl bg-muted/60 p-3">
              <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                {c.label}
              </p>
              <p className="mt-1 text-lg font-semibold">{formatMoney(c.amount)}</p>
              <p className="text-xs text-muted-foreground">{c.hint}</p>
            </div>
          ))}
        </div>
        {ctx.budget <= 0 && (
          <p className="rounded-xl border border-destructive/40 bg-destructive/10 p-3 text-sm">
            This trip has a budget of {formatMoney(0)}, so no priced option can fit it. Create a
            new trip with a budget to see options that match.
          </p>
        )}
      </CardContent>
    </Card>
  );
}

function OptionsPage() {
  const navigate = useNavigate();
  const { trip, trips, isLoading, select } = useActiveTrip();
  const wishlist = useWishlist();
  const [type, setType] = useState<OptionCategory>("flight");
  const [place, setPlace] = useState("all");

  const tripId = trip?.id;
  const tripDestination = trip?.destination;
  const tripSource = trip?.source;
  const tripTransport = trip?.transport;

  useEffect(() => {
    setPlace("all");
    setType(tripTransport === "car" ? "car" : "flight");
  }, [tripId, tripDestination, tripTransport]);

  const ctx = useMemo(() => (trip ? buildTripContext(trip) : null), [trip]);

  // Minimum realistic budget for this transport mode, destination, travellers and duration.
  const minimum = useMemo(() => {
    if (!ctx || !tripDestination) return null;
    return computeMinimumBudget({
      origin: tripSource ?? "",
      destination: tripDestination,
      transport: tripTransport,
      travelers: ctx.travelers,
      days: ctx.days,
      nights: ctx.nights,
    });
  }, [ctx, tripDestination, tripSource, tripTransport]);

  const belowMinimum =
    !!ctx && !!minimum && !minimum.unavailableReason && ctx.budget < minimum.minimum;

  const tripOptions = useMemo(
    () =>
      tripDestination
        ? getTripOptions({ source: tripSource ?? "", destination: tripDestination })
        : null,
    [tripDestination, tripSource],
  );

  const evaluated = useMemo(() => {
    if (!tripOptions || !ctx) return [];
    return tripOptions.options
      .filter((o) => place === "all" || o.destinationId === place)
      .map((option) => ({ option, check: checkBudget(option, ctx) }));
  }, [tripOptions, ctx, place]);

  // Options whose estimate is above the budget allowance are never shown.
  const visible = useMemo(() => evaluated.filter((e) => e.check.status !== "over"), [evaluated]);

  const counts = useMemo(() => {
    const c: Record<OptionCategory, number> = {
      flight: 0,
      hotel: 0,
      car: 0,
      attraction: 0,
      restaurant: 0,
      activity: 0,
    };
    for (const e of visible) c[e.option.category] += 1;
    return c;
  }, [visible]);

  const hiddenCounts = useMemo(() => {
    const c: Record<OptionCategory, number> = {
      flight: 0,
      hotel: 0,
      car: 0,
      attraction: 0,
      restaurant: 0,
      activity: 0,
    };
    for (const e of evaluated) if (e.check.status === "over") c[e.option.category] += 1;
    return c;
  }, [evaluated]);

  const list = visible.filter((e) => e.option.category === type);

  // ---- Loading state ----
  if (isLoading) {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-semibold tracking-tight">Travel options</h1>
        <Card className="shadow-card">
          <CardContent className="pt-6">
            <p className="text-muted-foreground">Loading your trips…</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  // ---- No trip selected ----
  if (!trip || !ctx) {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-semibold tracking-tight">Travel options</h1>
        <Card className="shadow-card">
          <CardContent className="pt-6">
            <p className="text-muted-foreground">
              No trip selected. Create or select a trip first, and these options will follow its
              destination.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  // ---- Unsupported destination ----
  if (!tripOptions?.resolved) {
    const supported = listSupportedDestinations();
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-semibold tracking-tight">Travel options</h1>
        <Card className="shadow-card">
          <CardContent className="space-y-3 pt-6">
            <p className="font-medium">
              We don't have destination data for "{trip.destination}" yet, so no options are shown.
            </p>
            <p className="text-sm text-muted-foreground">
              Supported in India: {supported.india.join(", ")}.
            </p>
            <p className="text-sm text-muted-foreground">
              Supported internationally: {supported.international.join(", ")}.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const resolved = tripOptions.resolved;

  function emptyMessage(): string {
    const label = categoryTabLabels[type].toLowerCase();
    if (type === "flight" && tripOptions?.sameCity) {
      return "Your starting point and destination are the same city, so there are no flights to show.";
    }
    if (type === "flight" && (tripOptions?.warnings.length ?? 0) > 0) {
      return tripOptions?.warnings.join(" ") ?? "";
    }
    const hidden = hiddenCounts[type];
    const sample = evaluated.find((e) => e.option.category === type && e.check.status === "over");
    if (hidden > 0 && sample) {
      const share = Math.round(BUDGET_SHARES[sample.check.pool] * 100);
      let msg =
        `All ${hidden} ${label} option${hidden === 1 ? "" : "s"} have an estimated cost above your ` +
        `${POOL_LABELS[sample.check.pool].toLowerCase()} allowance of ${formatMoney(sample.check.poolAmount)} ` +
        `(${share}% of your ${formatMoney(ctx?.budget ?? 0)} budget for ${plural(ctx?.travelers ?? 1, "traveller")}). ` +
        `We don't show options above your budget, and your budget has not been changed.`;
      if (type === "flight" && counts.car > 0) {
        msg += " Rental cars that fit your transport allowance are available in the Rental cars tab.";
      }
      return msg;
    }
    return `No ${label} data for ${resolved.name} yet.`;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Travel options</h1>
          <p className="mt-1 text-muted-foreground">
            Curated for {trip.source} → {resolved.name}
          </p>
          {resolved.note && (
            <p className="mt-1 text-sm text-muted-foreground">{resolved.note}</p>
          )}
        </div>
        <div className="flex w-full flex-wrap gap-3 sm:w-auto">
          {trips.length > 1 && (
            <div className="w-full sm:w-60">
              <p className="mb-2 text-sm font-medium">Trip</p>
              <Select value={trip.id} onValueChange={(id) => select(id)}>
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {trips.map((t) => (
                    <SelectItem key={t.id} value={t.id}>
                      {t.source} → {t.destination}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}
          {resolved.cityIds.length > 1 && (
            <div className="w-full sm:w-52">
              <p className="mb-2 text-sm font-medium">Place</p>
              <Select value={place} onValueChange={setPlace}>
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All in {resolved.name}</SelectItem>
                  {resolved.cityIds.map((id, i) => (
                    <SelectItem key={id} value={id}>
                      {resolved.cityNames[i]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}
        </div>
      </div>

      <BudgetPlan ctx={ctx} />

      {belowMinimum && minimum && (
        <Card className="border-destructive/40 shadow-card">
          <CardContent className="space-y-3 pt-6">
            <p className="font-semibold text-destructive">
              Your budget is too low for this destination. Please increase your budget.
            </p>
            <p className="text-sm">
              Your budget is {formatMoney(ctx.budget)}. A realistic minimum for {resolved.name} by{" "}
              {minimum.mode} for {plural(ctx.travelers, "traveller")} over {plural(ctx.days, "day")} is
              about <span className="font-semibold">{formatMoney(minimum.minimum)}</span>.
            </p>
            <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
              {minimum.transportCost !== null && (
                <li>Return {minimum.mode} travel: about {formatMoney(minimum.transportCost)}</li>
              )}
              <li>Stay ({plural(ctx.nights, "night")}): about {formatMoney(minimum.stayCost)}</li>
              <li>Food, local transport and sightseeing: about {formatMoney(minimum.dailyCost)}</li>
            </ul>
            {minimum.notes.map((n) => (
              <p key={n} className="text-xs text-muted-foreground">
                {n}
              </p>
            ))}
            <p className="text-sm text-muted-foreground">
              To plan this trip, raise the budget, reduce the number of days or travellers, or choose
              a closer destination or a cheaper transport mode. No options are shown as affordable
              until the budget reaches the minimum.
            </p>
          </CardContent>
        </Card>
      )}

      {minimum?.unavailableReason && (
        <p className="rounded-xl bg-muted/60 p-3 text-sm">{minimum.unavailableReason}</p>
      )}

      {!belowMinimum && (
        <>
          <p className="text-sm text-muted-foreground">
            Attractions come from this app's destination data. Flights are routes only, and hotels,
            restaurants and rentals are demo suggestions, not live listings. Any price shown is a{" "}
            <span className="font-medium text-foreground">rough planning estimate</span> made by
            this app for budgeting. It is not a live fare or a quote, so check live prices before you
            rely on it. Options whose estimate is above your budget are hidden.
          </p>

          {(trip.transport === "train" || trip.transport === "bus") && (
            <p className="rounded-xl bg-muted/60 p-3 text-sm">
              You chose {trip.transport} travel. This app has no {trip.transport} data, so none is
              shown. Flights and rental cars below are alternatives, checked against your transport
              allowance.
            </p>
          )}

          <Tabs value={type} onValueChange={(v) => setType(v as OptionCategory)}>
            <TabsList className="flex-wrap">
              {OPTION_CATEGORIES.map((t) => (
                <TabsTrigger key={t} value={t}>
                  {categoryTabLabels[t]} ({counts[t]})
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>

          {list.length > 0 && hiddenCounts[type] > 0 && (
            <p className="text-sm text-muted-foreground">
              {hiddenCounts[type]} more {categoryTabLabels[type].toLowerCase()} option
              {hiddenCounts[type] === 1 ? " is" : "s are"} hidden because the estimated cost is
              above your budget allowance.
            </p>
          )}

          {list.length === 0 ? (
            <Card className="shadow-card">
              <CardContent className="pt-6">
                <p className="text-muted-foreground">{emptyMessage()}</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {list.map(({ option: o, check }) => {
                const item = optionToWishlistItem(o, trip.id ? String(trip.id) : null);
                const saved = wishlist.isSaved(item);
                const priced = isBookableCategory(o.category);
                const canBook = priced && check.status === "within";
                return (
                  <Card key={o.id} className="overflow-hidden pt-0 shadow-card">
                    <CardHeader category={o.category} />
                    <CardContent className="space-y-3">
                      <div>
                        <h3 className="font-semibold leading-tight">{o.title}</h3>
                        <p className="text-sm text-muted-foreground">{o.subtitle}</p>
                      </div>
                      <p className="flex items-center gap-1 text-sm text-muted-foreground">
                        <MapPin className="size-3.5" /> {o.location}
                      </p>
                      <p className="text-sm text-muted-foreground">{o.description}</p>
                      <div className="flex flex-wrap gap-1">
                        <Badge variant="outline">{o.badge}</Badge>
                        {o.tags.map((t) => (
                          <Badge key={t} variant="secondary">
                            {t}
                          </Badge>
                        ))}
                      </div>
                      {priced && (
                        <div className="rounded-xl bg-muted/60 p-3">
                          {check.estimate ? (
                            <>
                              <p className="text-lg font-semibold">
                                {formatMoney(check.estimate.total)}{" "}
                                <span className="text-xs font-normal text-muted-foreground">
                                  estimate
                                </span>
                              </p>
                              <p className="text-xs text-muted-foreground">
                                {check.estimate.basis}
                              </p>
                              <p className="mt-1 text-xs text-muted-foreground">
                                {ESTIMATE_LABEL}. Fits your {POOL_LABELS[check.pool].toLowerCase()}{" "}
                                allowance of {formatMoney(check.poolAmount)}.
                              </p>
                            </>
                          ) : (
                            <p className="text-xs text-muted-foreground">
                              No estimate is available: "{ctx.origin}" is not one of the cities in
                              this app's data, so this route can't be checked against your budget
                              or booked here. Check live prices with an airline or flight search
                              site.
                            </p>
                          )}
                        </div>
                      )}
                      <div className="flex items-center justify-between pt-1">
                        <span className="text-sm text-muted-foreground">
                          {priced
                            ? canBook
                              ? "Demo booking only"
                              : "Not bookable here"
                            : o.badge === "Real place" || o.badge === "Local tip"
                              ? "From this app's data"
                              : "Not bookable — demo"}
                        </span>
                        <div className="flex gap-1">
                          <Button
                            variant={saved ? "default" : "ghost"}
                            size="icon"
                            aria-label={
                              saved
                                ? `Remove ${o.title} from wishlist`
                                : `Save ${o.title} to wishlist`
                            }
                            disabled={wishlist.isBusy(item)}
                            onClick={() => wishlist.toggle(item)}
                          >
                            <Heart className={saved ? "size-4 fill-current" : "size-4"} />
                          </Button>
                          {canBook && (
                            <Button
                              size="sm"
                              onClick={() =>
                                navigate({
                                  to: "/payment",
                                  search: { option: o.id },
                                })
                              }
                            >
                              Book (demo)
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </>
      )}
    </div>
  );
}