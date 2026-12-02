import { i as getServerFnById, r as createServerFn, t as TSS_SERVER_FUNCTION } from "./server-C1msILB12.mjs";
import { i as objectType, n as enumType, o as stringType, r as numberType, t as arrayType } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ai.functions-Dv2SBkzY.js
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var TripContext = objectType({
	source: stringType().max(120).default(""),
	destination: stringType().min(1).max(120),
	startDate: stringType().max(40).default(""),
	endDate: stringType().max(40).default(""),
	budget: numberType().nonnegative().max(1e8).default(0),
	travelers: numberType().int().min(1).max(50).default(1),
	travelType: stringType().max(40).default("solo"),
	transport: stringType().max(40).default("flight"),
	hotelPreference: stringType().max(40).default("standard"),
	notes: stringType().max(1e3).default("")
});
var SuggestInput = objectType({ trip: TripContext });
var ChatInput = objectType({
	message: stringType().trim().min(1).max(2e3),
	history: arrayType(objectType({
		role: enumType(["user", "assistant"]),
		content: stringType().max(4e3)
	})).max(20).default([]),
	trip: TripContext.nullable().default(null)
});
var ItineraryInput = objectType({
	trip: TripContext,
	days: numberType().int().min(1).max(21)
});
var getAiSuggestions = createServerFn({ method: "POST" }).inputValidator((input) => SuggestInput.parse(input)).handler(createSsrRpc("72ff9b69cb3e929e8004e27d7fe04322b7eb28a5c1124512fbbf8b8c831d272e"));
var chatWithAssistant = createServerFn({ method: "POST" }).inputValidator((input) => ChatInput.parse(input)).handler(createSsrRpc("bcdee306dc21b5ba28a0566471f76de3fe258d06de3e9683a2fb5059df9316e0"));
var generateItinerary = createServerFn({ method: "POST" }).inputValidator((input) => ItineraryInput.parse(input)).handler(createSsrRpc("ecdfd5978854e8a2a178fd09ff0174348c17437153e69aac7e901711b558165a"));
//#endregion
export { generateItinerary as n, getAiSuggestions as r, chatWithAssistant as t };
