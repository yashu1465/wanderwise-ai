import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  BedDouble,
  Car,
  Compass,
  Heart,
  Landmark,
  Loader2,
  MapPin,
  Plane,
  Trash2,
  Utensils,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { recommendedDestinations } from "@/lib/travel-data";
import {
  categoryTabLabels,
  getOptionsFor,
  resolveDestination,
  slugify,
  type OptionCategory,
} from "@/lib/destination-data";
import { formatMoney } from "@/lib/format";
import { useActiveTrip } from "@/hooks/use-active-trip";
import {
  categoryLabel,
  favoriteDestination,
  optionToWishlistItem,
  useWishlist,
  type WishlistItem,
} from "@/hooks/use-wishlist";

export const Route = createFileRoute("/_authenticated/favorites")({
  head: () => ({
    meta: [
      { title: "My Wishlist — Voyagr" },
      { name: "description", content: "Your favourite travel destinations and experiences." },
    ],
  }),
  component: FavoritesPage,
});

const ALL = "all";
const SAVEABLE_TYPES: OptionCategory[] = ["attraction", "hotel", "restaurant", "activity", "car"];

const ICONS: Record<string, LucideIcon> = {
  flight: Plane,
  hotel: BedDouble,
  car: Car,
  attraction: Landmark,
  restaurant: Utensils,
  activity: Compass,
  destination: MapPin,
};

// Category filter tabs: which saved categories each tab includes.
const CATEGORY_TABS: Array<{ id: string; label: string; match: string[] }> = [
  { id: "all", label: "All", match: [] },
  { id: "destination", label: "Destinations", match: ["destination"] },
  { id: "hotel", label: "Hotels", match: ["hotel"] },
  { id: "restaurant", label: "Restaurants", match: ["restaurant"] },
  { id: "activity", label: "Activities", match: ["activity"] },
  { id: "attraction", label: "Attractions", match: ["attraction"] },
  { id: "transport", label: "Transport", match: ["car", "flight"] },
];

function CardHeader({ category }: { category: string | null | undefined }) {
  const Icon = (category ? ICONS[category] : undefined) ?? MapPin;
  return (
    <div className="flex h-28 w-full items-center justify-center bg-muted">
      <Icon className="size-10 text-primary" aria-hidden="true" />
    </div>
  );
}

function FavoritesPage() {
  const { trip } = useActiveTrip();
  const wishlist = useWishlist();
  const [place, setPlace] = useState(ALL);
  const [categoryTab, setCategoryTab] = useState("all");
  const [suggestType, setSuggestType] = useState<OptionCategory>("attraction");

  const tripId = trip?.id ? String(trip.id) : null;

  // Destination dropdown: every place that has saved items.
  const placeCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const f of wishlist.favorites) {
      const d = favoriteDestination(f);
      map.set(d, (map.get(d) ?? 0) + 1);
    }
    return map;
  }, [wishlist.favorites]);

  const visible = useMemo(() => {
    const tab = CATEGORY_TABS.find((t) => t.id === categoryTab);
    return wishlist.favorites.filter((f) => {
      if (place !== ALL && favoriteDestination(f) !== place) return false;
      if (tab && tab.match.length > 0 && !tab.match.includes(f.category ?? "")) return false;
      return true;
    });
  }, [wishlist.favorites, place, categoryTab]);

  // Items you can still save for the chosen destination.
  const placeOptions = useMemo(() => (place === ALL ? [] : getOptionsFor(place).options), [place]);
  const suggestions = placeOptions.filter((o) => o.category === suggestType);

  // Popular destinations, only those that exist in the app's destination data.
  const popular = useMemo(
    () =>
      recommendedDestinations
        .map((d) => {
          const r = resolveDestination(d.name);
          if (!r) return null;
          const item: WishlistItem = {
            key: `destination:${slugify(r.name)}`,
            title: r.name,
            category: "destination",
            destination: r.name,
            description: d.blurb,
            image: null,
            country: r.country,
          };
          return { item, blurb: d.blurb, fromPrice: d.fromPrice, country: r.country };
        })
        .filter((x): x is NonNullable<typeof x> => x !== null),
    [],
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">My Wishlist</h1>
          <p className="mt-1 text-muted-foreground">
            Your favourite travel destinations and experiences, all in one place.
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            {wishlist.favorites.length} saved item(s)
            {place !== ALL ? ` · showing ${place}` : ""}
          </p>
        </div>
        <div className="w-full sm:w-56">
          <p className="mb-2 text-sm font-medium">Destination</p>
          <Select value={place} onValueChange={setPlace}>
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={ALL}>All destinations ({wishlist.favorites.length})</SelectItem>
              {[...placeCounts.entries()].map(([name, n]) => (
                <SelectItem key={name} value={name}>
                  {name} ({n})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <Tabs value={categoryTab} onValueChange={setCategoryTab}>
        <TabsList className="flex-wrap">
          {CATEGORY_TABS.map((t) => (
            <TabsTrigger key={t.id} value={t.id}>
              {t.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      {wishlist.isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} className="h-56 w-full rounded-2xl" />
          ))}
        </div>
      ) : wishlist.error ? (
        <p className="text-destructive">Couldn't load your wishlist: {wishlist.error.message}</p>
      ) : visible.length === 0 ? (
        <Card className="shadow-card">
          <CardContent className="flex flex-col items-start gap-3 pt-6">
            <Heart className="size-6 text-primary" />
            <p className="text-muted-foreground">
              {wishlist.favorites.length === 0
                ? "Your wishlist is empty. Start exploring and save your favourite places!"
                : "Nothing saved here yet for this filter."}
            </p>
            <div className="flex flex-wrap gap-2">
              <Button asChild size="sm">
                <a href="/options">Explore travel options</a>
              </Button>
              {(place !== ALL || categoryTab !== "all") && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setPlace(ALL);
                    setCategoryTab("all");
                  }}
                >
                  Clear filters
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((f) => {
            const showImage = !!f.image_url && !f.image_url.includes("picsum.photos");
            return (
              <Card key={f.id} className="overflow-hidden pt-0 shadow-card">
                {showImage ? (
                  <img
                    src={f.image_url ?? ""}
                    alt={f.destination}
                    loading="lazy"
                    className="h-28 w-full object-cover"
                  />
                ) : (
                  <CardHeader category={f.category} />
                )}
                <CardContent className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-semibold leading-tight">{f.destination}</p>
                      <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
                        <MapPin className="size-3.5" /> {favoriteDestination(f)}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={`Remove ${f.destination} from wishlist`}
                      disabled={wishlist.removingId === f.id}
                      onClick={() => wishlist.removeById(f)}
                    >
                      {wishlist.removingId === f.id ? (
                        <Loader2 className="size-4 animate-spin" />
                      ) : (
                        <Trash2 className="size-4" />
                      )}
                    </Button>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="secondary">{categoryLabel(f.category)}</Badge>
                    <Heart className="size-4 fill-current text-primary" aria-label="Saved" />
                  </div>
                  {f.description && <p className="text-sm text-muted-foreground">{f.description}</p>}
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {place !== ALL && placeOptions.length > 0 && (
        <section>
          <h2 className="mb-1 text-xl font-semibold tracking-tight">Save more in {place}</h2>
          <p className="mb-4 text-sm text-muted-foreground">
            Attractions come from this app's destination data. Hotels, restaurants and rentals are demo
            suggestions, with no live prices or availability.
          </p>
          <Tabs
            value={suggestType}
            onValueChange={(v) => setSuggestType(v as OptionCategory)}
            className="mb-4"
          >
            <TabsList className="flex-wrap">
              {SAVEABLE_TYPES.map((t) => (
                <TabsTrigger key={t} value={t}>
                  {categoryTabLabels[t]}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {suggestions.map((o) => {
              const item = optionToWishlistItem(o, tripId);
              const saved = wishlist.isSaved(item);
              return (
                <Card key={o.id} className="overflow-hidden pt-0 shadow-card">
                  <CardHeader category={o.category} />
                  <CardContent className="space-y-2">
                    <p className="font-semibold leading-tight">{o.title}</p>
                    <p className="flex items-center gap-1 text-sm text-muted-foreground">
                      <MapPin className="size-3.5" /> {o.location}
                    </p>
                    <p className="text-sm text-muted-foreground">{o.description}</p>
                    <Badge variant="outline">{o.badge}</Badge>
                    <div>
                      <Button
                        variant={saved ? "default" : "outline"}
                        size="sm"
                        disabled={wishlist.isBusy(item)}
                        onClick={() => wishlist.toggle(item)}
                      >
                        <Heart className={saved ? "mr-2 size-4 fill-current" : "mr-2 size-4"} />
                        {saved ? "Remove from wishlist" : "Save to wishlist"}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>
      )}

      <section>
        <h2 className="mb-4 text-xl font-semibold tracking-tight">Add from popular destinations</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {popular.map(({ item, blurb, fromPrice, country }) => {
            const saved = wishlist.isSaved(item);
            return (
              <Card key={item.key} className="overflow-hidden pt-0 shadow-card">
                <CardHeader category="destination" />
                <CardContent className="space-y-2">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="font-semibold">
                      {item.title}, {country}
                    </p>
                    <span className="text-xs text-muted-foreground">
                      sample from {formatMoney(fromPrice)}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">{blurb}</p>
                  <Button
                    variant={saved ? "default" : "outline"}
                    size="sm"
                    disabled={wishlist.isBusy(item)}
                    onClick={() => wishlist.toggle(item)}
                  >
                    <Heart className={saved ? "mr-2 size-4 fill-current" : "mr-2 size-4"} />
                    {saved ? "Saved · remove" : "Save"}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>
    </div>
  );
}