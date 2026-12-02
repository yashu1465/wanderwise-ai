// Budget planning helpers for the Options and Checkout pages.
//
// IMPORTANT: every number produced here is a ROUGH PLANNING ESTIMATE made by
// this app from distance and a simple cost level per city. None of them are
// live fares, quotes or verified prices. The UI must always label them as
// estimates and tell the user to check live prices.

import { daysBetween, formatMoney } from "@/lib/format";
import type { Trip } from "@/lib/queries";
import {
  getOptionsFor,
  resolveDestination,
  type OptionCategory,
  type PlannerOption,
  type ResolvedDestination,
} from "@/lib/destination-data";

export const ESTIMATE_LABEL = "Rough planning estimate · check live prices";

/** How the TOTAL trip budget (for all travellers) is split between categories. */
export const BUDGET_SHARES = {
  transport: 0.4,
  stay: 0.35,
  food: 0.15,
  activities: 0.1,
} as const;

export type BudgetPool = keyof typeof BUDGET_SHARES;

export const POOL_LABELS: Record<BudgetPool, string> = {
  transport: "Transport",
  stay: "Accommodation",
  food: "Food",
  activities: "Activities",
};

export type TripLike = Pick<
  Trip,
  "budget" | "travelers" | "start_date" | "end_date" | "source" | "destination" | "transport"
>;

export type TripContext = {
  /** Total budget in INR for ALL travellers. */
  budget: number;
  travelers: number;
  /** Inclusive number of days (12 Apr to 18 Apr = 7). */
  days: number;
  /** Hotel nights: days - 1 (at least 1). */
  nights: number;
  origin: string;
  destination: string;
  transport: string;
  /** Allowance per category in INR for ALL travellers. */
  pools: Record<BudgetPool, number>;
};

export function buildTripContext(trip: TripLike): TripContext {
  const budget = Math.max(0, Number(trip.budget) || 0);
  const travelers = Math.max(1, Math.floor(Number(trip.travelers) || 1));
  const days = daysBetween(trip.start_date, trip.end_date);
  const nights = Math.max(1, days - 1);
  return {
    budget,
    travelers,
    days,
    nights,
    origin: trip.source,
    destination: trip.destination,
    transport: trip.transport,
    pools: {
      transport: Math.round(budget * BUDGET_SHARES.transport),
      stay: Math.round(budget * BUDGET_SHARES.stay),
      food: Math.round(budget * BUDGET_SHARES.food),
      activities: Math.round(budget * BUDGET_SHARES.activities),
    },
  };
}

// ---------------------------------------------------------------------------
// Place table: coordinates (for distance) and a rough cost level per city.
// Keys are the city ids used by destination-data.ts.
// ---------------------------------------------------------------------------

type Place = { lat: number; lon: number; india: boolean; cost: number };

const PLACES: Record<string, Place> = {
  delhi: { lat: 28.61, lon: 77.21, india: true, cost: 1.0 },
  mumbai: { lat: 19.08, lon: 72.88, india: true, cost: 1.2 },
  bengaluru: { lat: 12.97, lon: 77.59, india: true, cost: 1.1 },
  chennai: { lat: 13.08, lon: 80.27, india: true, cost: 1.0 },
  hyderabad: { lat: 17.39, lon: 78.49, india: true, cost: 1.0 },
  goa: { lat: 15.5, lon: 73.83, india: true, cost: 1.1 },
  jaipur: { lat: 26.91, lon: 75.79, india: true, cost: 0.9 },
  agra: { lat: 27.18, lon: 78.01, india: true, cost: 0.8 },
  kolkata: { lat: 22.57, lon: 88.36, india: true, cost: 0.9 },
  kochi: { lat: 9.93, lon: 76.27, india: true, cost: 0.9 },
  varanasi: { lat: 25.32, lon: 82.97, india: true, cost: 0.7 },
  udaipur: { lat: 24.59, lon: 73.71, india: true, cost: 1.0 },
  rishikesh: { lat: 30.09, lon: 78.27, india: true, cost: 0.7 },
  manali: { lat: 32.24, lon: 77.19, india: true, cost: 0.8 },
  srinagar: { lat: 34.08, lon: 74.8, india: true, cost: 0.9 },
  dubai: { lat: 25.2, lon: 55.27, india: false, cost: 1.1 },
  singapore: { lat: 1.35, lon: 103.82, india: false, cost: 1.2 },
  paris: { lat: 48.86, lon: 2.35, india: false, cost: 1.3 },
  london: { lat: 51.51, lon: -0.13, india: false, cost: 1.4 },
  new_york: { lat: 40.71, lon: -74.01, india: false, cost: 1.5 },
  tokyo: { lat: 35.68, lon: 139.69, india: false, cost: 1.2 },
  bangkok: { lat: 13.76, lon: 100.5, india: false, cost: 0.6 },
  bali: { lat: -8.65, lon: 115.22, india: false, cost: 0.6 },
  rome: { lat: 41.9, lon: 12.5, india: false, cost: 1.1 },
  istanbul: { lat: 41.01, lon: 28.98, india: false, cost: 0.7 },
  sydney: { lat: -33.87, lon: 151.21, india: false, cost: 1.3 },
  kuala_lumpur: { lat: 3.14, lon: 101.69, india: false, cost: 0.6 },
  barcelona: { lat: 41.39, lon: 2.17, india: false, cost: 1.0 },
  amsterdam: { lat: 52.37, lon: 4.9, india: false, cost: 1.2 },
  maldives: { lat: 4.18, lon: 73.51, india: false, cost: 1.6 },
};

function distanceKm(a: Place, b: Place): number {
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLon = toRad(b.lon - a.lon);
  const h =
    Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLon / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.min(1, Math.sqrt(h)));
}

const roundTo = (n: number, step: number) => Math.round(n / step) * step;
const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

/** City id for an origin typed by the user, or null if it is not one of the supported cities. */
export function originCityId(origin: string | null | undefined): string | null {
  if (!origin) return null;
  const r = resolveDestination(origin);
  return r && r.kind === "city" ? (r.cityIds[0] ?? null) : null;
}

/** One-way, per-person flight estimate in INR, or null when it cannot be estimated. */
function flightFare(fromId: string, toId: string): number | null {
  const a = PLACES[fromId];
  const b = PLACES[toId];
  if (!a || !b || fromId === toId) return null;
  const km = distanceKm(a, b);
  if (a.india && b.india) return clamp(roundTo(2200 + 2.7 * km, 50), 2500, 12000);
  return clamp(roundTo(8000 + 4.2 * km, 100), 9000, 150000);
}

const HOTEL_PER_ROOM_NIGHT = { budget: 1500, standard: 3500, luxury: 9000 } as const;
type HotelTier = keyof typeof HOTEL_PER_ROOM_NIGHT;

const CAR_PER_VEHICLE_DAY = {
  scooter: { price: 500, seats: 2 },
  hatchback: { price: 1800, seats: 4 },
  "suv-driver": { price: 4500, seats: 6 },
} as const;
type CarKey = keyof typeof CAR_PER_VEHICLE_DAY;

const INTERNATIONAL_FACTOR = 2.6;

function plural(n: number, word: string) {
  return `${n} ${word}${n === 1 ? "" : "s"}`;
}

export type PriceEstimate = {
  /** Estimated total in INR for the whole party / stay / rental period. */
  total: number;
  /** Plain-language explanation of how the total was worked out. */
  basis: string;
};

export function estimateOption(option: PlannerOption, ctx: TripContext): PriceEstimate | null {
  const place = PLACES[option.destinationId];

  if (option.category === "flight") {
    const from = originCityId(ctx.origin);
    if (!from) return null;
    const fare = flightFare(from, option.destinationId);
    if (fare === null) return null;
    return {
      total: fare * ctx.travelers,
      basis: `About ${formatMoney(fare)} per person, one-way × ${plural(ctx.travelers, "traveller")}`,
    };
  }

  if (option.category === "hotel") {
    if (!place) return null;
    const tier = option.id.slice(option.id.lastIndexOf("-") + 1) as HotelTier;
    const base = HOTEL_PER_ROOM_NIGHT[tier];
    if (base === undefined) return null;
    const perRoom = roundTo(base * (place.india ? 1 : INTERNATIONAL_FACTOR) * place.cost, 50);
    const rooms = Math.ceil(ctx.travelers / 2);
    return {
      total: perRoom * ctx.nights * rooms,
      basis: `About ${formatMoney(perRoom)} per room per night × ${plural(ctx.nights, "night")} × ${plural(rooms, "room")} (2 travellers per room)`,
    };
  }

  if (option.category === "car") {
    if (!place) return null;
    const match = /^car-[a-z_]+-(scooter|hatchback|suv-driver)$/.exec(option.id);
    const key = match?.[1] as CarKey | undefined;
    if (!key) return null;
    const spec = CAR_PER_VEHICLE_DAY[key];
    const perDay = roundTo(spec.price * (place.india ? 1 : INTERNATIONAL_FACTOR) * place.cost, 50);
    const vehicles = Math.ceil(ctx.travelers / spec.seats);
    return {
      total: perDay * ctx.days * vehicles,
      basis: `About ${formatMoney(perDay)} per vehicle per day × ${plural(ctx.days, "day")} × ${plural(vehicles, "vehicle")} (seats ${spec.seats} each)`,
    };
  }

  return null;
}

// ---------------------------------------------------------------------------
// Budget checks
// ---------------------------------------------------------------------------

const POOL_OF: Record<OptionCategory, BudgetPool> = {
  flight: "transport",
  car: "transport",
  hotel: "stay",
  restaurant: "food",
  attraction: "activities",
  activity: "activities",
};

/** Only these categories have an estimate and can be booked in demo checkout. */
export function isBookableCategory(category: OptionCategory): boolean {
  return category === "flight" || category === "hotel" || category === "car";
}

export type BudgetStatus =
  | "within" // has an estimate and fits the allowance
  | "over" // has an estimate that exceeds the allowance
  | "no-estimate" // priced category, but no estimate can be made
  | "not-priced"; // category has no prices in this app (food, attractions, activities)

export type BudgetCheck = {
  status: BudgetStatus;
  pool: BudgetPool;
  poolAmount: number;
  estimate: PriceEstimate | null;
};

export function checkBudget(option: PlannerOption, ctx: TripContext): BudgetCheck {
  const pool = POOL_OF[option.category];
  const poolAmount = ctx.pools[pool];
  if (!isBookableCategory(option.category)) {
    return { status: "not-priced", pool, poolAmount, estimate: null };
  }
  const estimate = estimateOption(option, ctx);
  if (!estimate) return { status: "no-estimate", pool, poolAmount, estimate: null };
  return { status: estimate.total <= poolAmount ? "within" : "over", pool, poolAmount, estimate };
}

// ---------------------------------------------------------------------------
// Trip-aware option list (shared by Options and Checkout so ids always match)
// ---------------------------------------------------------------------------

export type TripOptions = {
  resolved: ResolvedDestination | null;
  options: PlannerOption[];
  /** True when the origin is the same city as the destination, so flights were removed. */
  sameCity: boolean;
  warnings: string[];
};

export function getTripOptions(trip: Pick<TripLike, "source" | "destination">): TripOptions {
  const result = getOptionsFor(trip.destination, trip.source);
  const fromId = originCityId(trip.source);
  const hadFlights = result.options.some((o) => o.category === "flight");
  const options = fromId
    ? result.options.filter((o) => !(o.category === "flight" && o.destinationId === fromId))
    : result.options;
  const sameCity = hadFlights && !options.some((o) => o.category === "flight");
  return { resolved: result.resolved, options, sameCity, warnings: result.warnings };
}