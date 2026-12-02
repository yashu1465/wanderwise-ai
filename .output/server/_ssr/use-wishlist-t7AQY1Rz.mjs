import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { t as supabase } from "./client-BMSN-yRO.mjs";
import { a as useQueryClient, r as useQuery } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { a as resolveDestination } from "./destination-data-Bl6dgf8-.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/use-wishlist-t7AQY1Rz.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var favoritesTable = () => supabase.from("favorites");
var CATEGORY_LABELS = {
	flight: "Flight route",
	hotel: "Hotel",
	car: "Rental / transport",
	attraction: "Attraction",
	restaurant: "Restaurant",
	activity: "Activity",
	destination: "Destination"
};
function categoryLabel(category) {
	if (!category) return "Saved item";
	return CATEGORY_LABELS[category] ?? category.charAt(0).toUpperCase() + category.slice(1);
}
/** The place a saved row belongs to (Bangalore and Bengaluru both give "Bengaluru"). */
function favoriteDestination(f) {
	const raw = f.place ?? f.country ?? f.destination;
	return resolveDestination(raw)?.name ?? raw;
}
function optionToWishlistItem(o, tripId) {
	return {
		key: o.id,
		title: o.title,
		category: o.category,
		destination: o.destination,
		description: o.description,
		image: null,
		country: o.country,
		tripId: tripId ?? null
	};
}
function messageOf(e) {
	const msg = e instanceof Error ? e.message : String(e);
	if (/on conflict|column|schema cache|does not exist|find the table/i.test(msg)) return `${msg} (Has the favorites SQL been run in Supabase?)`;
	return msg;
}
function useWishlist() {
	const queryClient = useQueryClient();
	const [userId, setUserId] = (0, import_react.useState)(void 0);
	const [busyKeys, setBusyKeys] = (0, import_react.useState)([]);
	const [removingId, setRemovingId] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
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
		queryFn: async () => {
			const { data, error } = await favoritesTable().select("*").eq("user_id", userId).order("created_at", { ascending: false });
			if (error) throw new Error(error.message);
			return data ?? [];
		}
	});
	const favorites = (0, import_react.useMemo)(() => query.data ?? [], [query.data]);
	const isSaved = (0, import_react.useCallback)((item) => favorites.some((f) => f.item_key === item.key), [favorites]);
	const isBusy = (0, import_react.useCallback)((item) => busyKeys.includes(item.key), [busyKeys]);
	const toggle = (0, import_react.useCallback)(async (item) => {
		if (busyKeys.includes(item.key)) return;
		setBusyKeys((k) => [...k, item.key]);
		try {
			const { data: auth } = await supabase.auth.getUser();
			if (!auth.user) throw new Error("Please sign in first");
			const matches = favorites.filter((f) => f.item_key === item.key);
			if (matches.length > 0) {
				const { error } = await favoritesTable().delete().in("id", matches.map((m) => m.id)).eq("user_id", auth.user.id);
				if (error) throw new Error(error.message);
				toast.success("Removed from your wishlist");
			} else {
				const { error } = await favoritesTable().upsert({
					user_id: auth.user.id,
					destination: item.title,
					country: item.country ?? null,
					place: item.destination,
					category: item.category,
					description: item.description ?? null,
					image_url: item.image ?? null,
					item_key: item.key,
					trip_id: item.tripId ?? null
				}, {
					onConflict: "user_id,item_key",
					ignoreDuplicates: true
				});
				if (error) throw new Error(error.message);
				toast.success("Saved to your wishlist");
			}
			await queryClient.invalidateQueries({ queryKey: ["favorites"] });
		} catch (e) {
			toast.error(messageOf(e));
		} finally {
			setBusyKeys((k) => k.filter((x) => x !== item.key));
		}
	}, [
		busyKeys,
		favorites,
		queryClient
	]);
	const removeById = (0, import_react.useCallback)(async (row) => {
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
	}, [queryClient]);
	return {
		favorites,
		isLoading: userId === void 0 || query.isLoading,
		error: query.error ?? null,
		removingId,
		removeById,
		isSaved,
		isBusy,
		toggle
	};
}
//#endregion
export { useWishlist as i, favoriteDestination as n, optionToWishlistItem as r, categoryLabel as t };
