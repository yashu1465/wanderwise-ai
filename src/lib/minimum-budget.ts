// Minimum realistic budget for a trip, based on transport mode, destination,
// travellers and duration. All figures are rough planning floors in INR,
// not live fares or quotes.
import { resolveDestination } from "@/lib/destination-data";

type Tier = "india" | "low" | "mid" | "high";

type CityInfo = { lat: number; lon: number; tier: Tier };

// Lowest sensible costs per tier: room per night (shared by 2) and daily
// food + local transport + sightseeing per person.
const TIER_COSTS: Record<Tier, { room: number; daily: number }> = {
  india: { room: 900, daily: 500 },
  low: { room: 2500, daily: 1500 },
  mid: { room: 5000, daily: 3000 },
  high: { room: 8000, daily: 4500 },
};

const CITY_INFO: Record<string, CityInfo> = {
  delhi: { lat: 28.61, lon: 77.21, tier: "india" },
  mumbai: { lat: 19.08, lon: 72.88, tier: "india" },
  bengaluru: { lat: 12.97, lon: 77.59, tier: "india" },
  chennai: { lat: 13.08, lon: 80.27, tier: "india" },
  hyderabad: { lat: 17.39, lon: 78.48, tier: "india" },
  goa: { lat: 15.5, lon: 73.83, tier: "india" },
  jaipur: { lat: 26.91, lon: 75.79, tier: "india" },
  agra: { lat: 27.18, lon: 78.01, tier: "india" },
  kolkata: { lat: 22.57, lon: 88.36, tier: "india" },
  kochi: { lat: 9.93, lon: 76.27, tier: "india" },
  varanasi: { lat: 25.32, lon: 83.01, tier: "india" },
  udaipur: { lat: 24.58, lon: 73.71, tier: "india" },
  rishikesh: { lat: 30.09, lon: 78.27, tier: "india" },
  manali: { lat: 32.24, lon: 77.19, tier: "india" },
  srinagar: { lat: 34.08, lon: 74.8, tier: "india" },
  bangkok: { lat: 13.76, lon: 100.5, tier: "low" },
  kuala_lumpur: { lat: 3.14, lon: 101.69, tier: "low" },
  bali: { lat: -8.65, lon: 115.22, tier: "low" },
  istanbul: { lat: 41.01, lon: 28.98, tier: "low" },
  dubai: { lat: 25.2, lon: 55.27, tier: "mid" },
  singapore: { lat: 1.35, lon: 103.82, tier: "mid" },
  rome: { lat: 41.9, lon: 12.5, tier: "mid" },
  barcelona: { lat: 41.39, lon: 2.17, tier: "mid" },
  paris: { lat: 48.86, lon: 2.35, tier: "high" },
  london: { lat: 51.51, lon: -0.13, tier: "high" },
  new_york: { lat: 40.71, lon: -74.01, tier: "high" },
  tokyo: { lat: 35.68, lon: 139.69, tier: "high" },
  sydney: { lat: -33.87, lon: 151.21, tier: "high" },
  amsterdam: { lat: 52.37, lon: 4.9, tier: "high" },
  maldives: { lat: 4.18, lon: 73.51, tier: "high" },
};

export type TransportMode = "flight" | "train" | "bus" | "car";

export type MinimumBudgetInput = {
  origin: string;
  destination: string;
  transport: string | null | undefined;
  travelers: number;
  days: number;
  nights: number;
};

export type MinimumBudget = {
  minimum: number;
  transportCost: number | null;
  stayCost: number;
  dailyCost: number;
  mode: TransportMode;
  /** Set when the chosen transport can't be used for this route (e.g. train abroad). */
  unavailableReason: string | null;
  notes: string[];
};

export type BudgetCheck = {
  ok: boolean;
  message: string | null;
  result: MinimumBudget | null;
};

function toMode(value: string | null | undefined): TransportMode {
  const v = (value ?? "").trim().toLowerCase();
  if (v === "train" || v === "bus" || v === "car") return v;
  return "flight";
}

function haversineKm(a: CityInfo, b: CityInfo): number {
  const rad = (d: number) => (d * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat);
  const dLon = rad(b.lon - a.lon);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLon / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.min(1, Math.sqrt(h)));
}

function inr(n: number): string {
  return `₹${Math.round(n).toLocaleString("en-IN")}`;
}

function originCityId(origin: string): string | null {
  const r = resolveDestination(origin);
  if (!r || r.kind !== "city") return null;
  return r.cityIds[0] ?? null;
}

type CityResult = Omit<MinimumBudget, "notes"> & { notes: string[] };

function forCity(destId: string, originId: string | null, input: MinimumBudgetInput): CityResult | null {
  const dest = CITY_INFO[destId];
  if (!dest) return null;

  const mode = toMode(input.transport);
  const travelers = Math.max(1, Math.round(input.travelers));
  const days = Math.max(1, Math.round(input.days));
  const nights = Math.max(0, Math.round(input.nights));
  const costs = TIER_COSTS[dest.tier];

  const rooms = Math.ceil(travelers / 2);
  const stayCost = rooms * costs.room * nights;
  const dailyCost = travelers * costs.daily * days;
  const notes: string[] = [];

  let transportCost: number | null = null;
  let unavailableReason: string | null = null;

  const origin = originId ? CITY_INFO[originId] : undefined;
  if (!originId || !origin) {
    notes.push("Your starting city isn't in this app's data, so the travel cost could not be estimated.");
  } else if (originId === destId) {
    transportCost = 0;
  } else {
    const international = origin.tier !== "india" || dest.tier !== "india";
    const gcKm = haversineKm(origin, dest);
    const roadKm = gcKm * 1.3;
    if (mode === "flight") {
      const oneWay = international ? 6000 + 3.2 * gcKm : 1500 + 2.2 * gcKm;
      transportCost = oneWay * 2 * travelers;
    } else if (international) {
      unavailableReason = `${mode === "car" ? "Driving" : mode === "train" ? "Train" : "Bus"} isn't a realistic option for this international route. Choose flight instead.`;
    } else if (mode === "train") {
      transportCost = (100 + 0.45 * roadKm) * 2 * travelers;
    } else if (mode === "bus") {
      transportCost = (100 + 0.8 * roadKm) * 2 * travelers;
    } else {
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
    notes,
  };
}

/**
 * Minimum realistic total budget for the trip, or null if the destination isn't in the app's data.
 * For a state with several supported cities, the cheapest city is used.
 */
export function computeMinimumBudget(input: MinimumBudgetInput): MinimumBudget | null {
  const dest = resolveDestination(input.destination);
  if (!dest) return null;
  const originId = originCityId(input.origin);

  let best: CityResult | null = null;
  for (const id of dest.cityIds) {
    const r = forCity(id, originId, input);
    if (r && (!best || r.minimum < best.minimum)) best = r;
  }
  if (!best) return null;

  best.notes.push(
    "Rough planning floor: return transport, a shared budget room, food, local transport and sightseeing. It is not a live fare or quote.",
  );
  return best;
}

/** Checks an entered budget against the minimum. Use it on the Plan a Trip form and on Options. */
export function validateBudget(budget: number, input: MinimumBudgetInput): BudgetCheck {
  const result = computeMinimumBudget(input);
  if (!result || result.unavailableReason) return { ok: true, message: null, result };
  if (Number.isFinite(budget) && budget >= result.minimum) return { ok: true, message: null, result };
  return {
    ok: false,
    message: `Your budget is too low for this destination. Please increase your budget. Estimated minimum for this trip: ${inr(result.minimum)} (${result.mode}, ${input.travelers} traveller${input.travelers === 1 ? "" : "s"}, ${input.days} day${input.days === 1 ? "" : "s"}).`,
    result,
  };
}