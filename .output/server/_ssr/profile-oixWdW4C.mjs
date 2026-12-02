import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { v as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { i as objectType, o as stringType } from "../_libs/zod.mjs";
import { t as Button } from "./button-Bq5vK6RO.mjs";
import { a as CardTitle, i as CardHeader, n as CardContent, r as CardDescription, t as Card } from "./card-CtX3ithx.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { t as supabase } from "./client-BMSN-yRO.mjs";
import { a as useQueryClient, r as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { a as tripsQuery, i as profileQuery } from "./queries-DNBNlu64.mjs";
import { t as useActiveTrip } from "./use-active-trip-CW9YghWo.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { n as formatDate, r as formatMoney } from "./format-OPJvI5fA.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/profile-oixWdW4C.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var schema = objectType({
	full_name: stringType().trim().min(2, "Enter your name").max(80),
	home_city: stringType().trim().max(80)
});
function ProfilePage() {
	const queryClient = useQueryClient();
	const { data: profile } = useQuery(profileQuery());
	const { data: trips = [] } = useQuery(tripsQuery());
	const { trip, select } = useActiveTrip();
	const [form, setForm] = (0, import_react.useState)({
		full_name: "",
		home_city: ""
	});
	(0, import_react.useEffect)(() => {
		if (profile) setForm({
			full_name: profile.full_name ?? "",
			home_city: profile.home_city ?? ""
		});
	}, [profile]);
	const save = useMutation({
		mutationFn: async () => {
			const parsed = schema.safeParse(form);
			if (!parsed.success) throw new Error(parsed.error.issues[0]?.message ?? "Check the form");
			const { data: auth } = await supabase.auth.getUser();
			if (!auth.user) throw new Error("Sign in first");
			const { error } = await supabase.from("profiles").upsert({
				id: auth.user.id,
				...parsed.data
			});
			if (error) throw new Error(error.message);
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["profile"] });
			toast.success("Profile updated");
		},
		onError: (e) => toast.error(e.message)
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-3xl space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-3xl font-semibold tracking-tight",
				children: "Profile"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "shadow-card",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Traveller details" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: "Used to personalise AI suggestions and bookings." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "full_name",
								children: "Full name"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "full_name",
								maxLength: 80,
								value: form.full_name,
								onChange: (e) => setForm({
									...form,
									full_name: e.target.value
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "home_city",
								children: "Home city"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "home_city",
								maxLength: 80,
								value: form.home_city,
								onChange: (e) => setForm({
									...form,
									home_city: e.target.value
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							onClick: () => save.mutate(),
							disabled: save.isPending,
							children: "Save changes"
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "shadow-card",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Your trips" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: "Pick the trip the app should focus on." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
					className: "divide-y divide-border",
					children: trips.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "py-3 text-sm text-muted-foreground",
						children: "No trips saved yet."
					}) : trips.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3 py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "font-medium",
							children: [
								t.source,
								" → ",
								t.destination
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-muted-foreground",
							children: [
								formatDate(t.start_date),
								" – ",
								formatDate(t.end_date),
								" · ",
								formatMoney(Number(t.budget))
							]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: trip?.id === t.id ? "default" : "outline",
							size: "sm",
							onClick: () => select(t.id),
							children: trip?.id === t.id ? "Active" : "Make active"
						})]
					}, t.id))
				})]
			})
		]
	});
}
//#endregion
export { ProfilePage as component };
