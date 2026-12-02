import { useCallback, useEffect, useMemo, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { resolveDestination, type PlannerOption } from "@/lib/destination-data";

/** What the UI saves. `key` is unique per item and prevents duplicates. */
export type WishlistItem = {
  key: string;
  title: string;
  category: string;
  destination: string;
  description?: string | null;
  image?: string | null;
  country?: string | null;
  tripId?: string | null;
};

/** One row of the `favorites` table. `destination` holds the item's title. */
export type FavoriteRow = {
  id: string;
  user_id: string;
  destination: string;
  country: string | null;
  category: string | null;
  description: string | null;
  image_url: string | null;
  item_key: string | null;
  place: string | null;
  trip_id: string | null;
  created_at?: string;
};

// Generated Supabase types may not know every column, so use an untyped handle.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const favoritesTable = () => (supabase as any).from("favorites");

const CATEGORY_LABELS: Record<string, string> = {
  flight: "Flight route",
  hotel: "Hotel",
  car: "Rental / transport",
  attraction: "Attraction",
  restaurant: "Restaurant",
  activity: "Activity",
  destination: "Destination",
};

export function categoryLabel(category: string | null | undefined): string {
  if (!category) return "Saved item";
  return CATEGORY_LABELS[category] ?? category.charAt(0).toUpperCase() + category.slice(1);
}

/** The place a saved row belongs to (Bangalore and Bengaluru both give "Bengaluru"). */
export function favoriteDestination(f: FavoriteRow): string {
  const raw = f.place ?? f.country ?? f.destination;
  return resolveDestination(raw)?.name ?? raw;
}

export function optionToWishlistItem(o: PlannerOption, tripId?: string | null): WishlistItem {
  return {
    key: o.id,
    title: o.title,
    category: o.category,
    destination: o.destination,
    description: o.description,
    image: null,
    country: o.country,
    tripId: tripId ?? null,
  };
}

function messageOf(e: unknown): string {
  const msg = e instanceof Error ? e.message : String(e);
  if (/on conflict|column|schema cache|does not exist|find the table/i.test(msg)) {
    return `${msg} (Has the favorites SQL been run in Supabase?)`;
  }
  return msg;
}

export function useWishlist() {
  const queryClient = useQueryClient();
  const [userId, setUserId] = useState<string | null | undefined>(undefined);
  const [busyKeys, setBusyKeys] = useState<string[]>([]);
  const [removingId, setRemovingId] = useState<string | null>(null);

  // Track the signed-in user so one user's cached wishlist never shows for another.
  useEffect(() => {
    let active = true;
    supabase.auth.getSession().then(({ data }) => {
      if (active) setUserId(data.session?.user.id ?? null);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      setUserId(session?.user.id ?? null);
    });
    return () => {
      active = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  const query = useQuery({
    queryKey: ["favorites", userId],
    enabled: !!userId,
    queryFn: async (): Promise<FavoriteRow[]> => {
      const { data, error } = await favoritesTable()
        .select("*")
        .eq("user_id", userId)
        .order("created_at", { ascending: false });
      if (error) throw new Error(error.message);
      return (data ?? []) as FavoriteRow[];
    },
  });

  const favorites = useMemo(() => query.data ?? [], [query.data]);

  const isSaved = useCallback(
    (item: WishlistItem) => favorites.some((f) => f.item_key === item.key),
    [favorites],
  );

  const isBusy = useCallback((item: WishlistItem) => busyKeys.includes(item.key), [busyKeys]);

  const toggle = useCallback(
    async (item: WishlistItem) => {
      if (busyKeys.includes(item.key)) return;
      setBusyKeys((k) => [...k, item.key]);
      try {
        const { data: auth } = await supabase.auth.getUser();
        if (!auth.user) throw new Error("Please sign in first");

        const matches = favorites.filter((f) => f.item_key === item.key);
        if (matches.length > 0) {
          const { error } = await favoritesTable()
            .delete()
            .in(
              "id",
              matches.map((m) => m.id),
            )
            .eq("user_id", auth.user.id);
          if (error) throw new Error(error.message);
          toast.success("Removed from your wishlist");
        } else {
          const { error } = await favoritesTable().upsert(
            {
              user_id: auth.user.id,
              destination: item.title,
              country: item.country ?? null,
              place: item.destination,
              category: item.category,
              description: item.description ?? null,
              image_url: item.image ?? null,
              item_key: item.key,
              trip_id: item.tripId ?? null,
            },
            { onConflict: "user_id,item_key", ignoreDuplicates: true },
          );
          if (error) throw new Error(error.message);
          toast.success("Saved to your wishlist");
        }
        await queryClient.invalidateQueries({ queryKey: ["favorites"] });
      } catch (e) {
        toast.error(messageOf(e));
      } finally {
        setBusyKeys((k) => k.filter((x) => x !== item.key));
      }
    },
    [busyKeys, favorites, queryClient],
  );

  const removeById = useCallback(
    async (row: FavoriteRow) => {
      setRemovingId(row.id);
      try {
        const { error } = await favoritesTable().delete().eq("id", row.id);
        if (error) throw new Error(error.message);
        await queryClient.invalidateQueries({ queryKey: ["favorites"] });
        toast.success("Removed from your wishlist");
      } catch (e) {
        toast.error(messageOf(e));
      } finally {
        setRemovingId(null);
      }
    },
    [queryClient],
  );

  return {
    favorites,
    isLoading: userId === undefined || query.isLoading,
    error: (query.error as Error | null) ?? null,
    removingId,
    removeById,
    isSaved,
    isBusy,
    toggle,
  };
}