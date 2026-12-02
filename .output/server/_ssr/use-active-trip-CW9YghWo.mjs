import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { r as useQuery } from "../_libs/tanstack__react-query.mjs";
import { a as tripsQuery } from "./queries-DNBNlu64.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/use-active-trip-CW9YghWo.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var KEY = "voyagr:active-trip";
function useActiveTrip() {
	const { data: trips = [], isLoading } = useQuery(tripsQuery());
	const [id, setId] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		setId(window.localStorage.getItem(KEY));
	}, []);
	const select = (0, import_react.useCallback)((next) => {
		window.localStorage.setItem(KEY, next);
		setId(next);
	}, []);
	return {
		trip: trips.find((t) => t.id === id) ?? trips[0] ?? null,
		trips,
		isLoading,
		select
	};
}
//#endregion
export { useActiveTrip as t };
