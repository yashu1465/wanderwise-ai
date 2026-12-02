import { t as supabase } from "./client-BMSN-yRO.mjs";
import { n as queryOptions } from "../_libs/tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/queries-DNBNlu64.js
function unwrap({ data, error }) {
	if (error) throw new Error(error.message);
	return data ?? [];
}
var tripsQuery = () => queryOptions({
	queryKey: ["trips"],
	queryFn: async () => unwrap(await supabase.from("trips").select("*").order("created_at", { ascending: false }))
});
var itineraryQuery = (tripId) => queryOptions({
	queryKey: ["itinerary", tripId],
	enabled: !!tripId,
	queryFn: async () => unwrap(await supabase.from("itinerary_days").select("*").eq("trip_id", tripId).order("day_number", { ascending: true }))
});
var bookingsQuery = () => queryOptions({
	queryKey: ["bookings"],
	queryFn: async () => unwrap(await supabase.from("bookings").select("*").order("created_at", { ascending: false }))
});
var expensesQuery = (tripId) => queryOptions({
	queryKey: ["expenses", tripId ?? "all"],
	queryFn: async () => {
		let q = supabase.from("expenses").select("*").order("spent_on", { ascending: false });
		if (tripId) q = q.eq("trip_id", tripId);
		return unwrap(await q);
	}
});
var profileQuery = () => queryOptions({
	queryKey: ["profile"],
	queryFn: async () => {
		const { data: auth } = await supabase.auth.getUser();
		if (!auth.user) return null;
		const { data, error } = await supabase.from("profiles").select("*").eq("id", auth.user.id).maybeSingle();
		if (error) throw new Error(error.message);
		return data;
	}
});
//#endregion
export { tripsQuery as a, profileQuery as i, expensesQuery as n, itineraryQuery as r, bookingsQuery as t };
