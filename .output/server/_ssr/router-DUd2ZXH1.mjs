import { a as __toESM } from "../_runtime.mjs";
import { t as __exportAll } from "./rolldown-runtime-D7D4PA-g.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as HeadContent, d as createRouter, f as Outlet, g as Link, h as createRootRouteWithContext, j as redirect, m as createFileRoute, p as lazyRouteComponent, s as Scripts, v as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { v as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { i as objectType, n as enumType, o as stringType } from "../_libs/zod.mjs";
import { t as supabase } from "./client-BMSN-yRO.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { i as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { t as Toaster } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-DUd2ZXH1.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-D2RSetyO.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const message = error instanceof Response ? `Response ${error.status}${error.url ? ` at ${error.url}` : ""}` : error instanceof Error ? error.message : String(error);
	const stack = error instanceof Error ? error.stack : void 0;
	window.__lovableReportRuntimeError?.({
		message,
		...stack !== void 0 && { stack },
		filename: window.location.pathname
	});
}
var ThemeContext = (0, import_react.createContext)({
	theme: "light",
	toggle: () => {}
});
function ThemeProvider({ children }) {
	const [theme, setTheme] = (0, import_react.useState)("light");
	(0, import_react.useEffect)(() => {
		const stored = window.localStorage.getItem("theme");
		const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
		const next = stored ?? (prefersDark ? "dark" : "light");
		setTheme(next);
		document.documentElement.classList.toggle("dark", next === "dark");
	}, []);
	const toggle = (0, import_react.useCallback)(() => {
		setTheme((prev) => {
			const next = prev === "dark" ? "light" : "dark";
			window.localStorage.setItem("theme", next);
			document.documentElement.classList.toggle("dark", next === "dark");
			return next;
		});
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeContext.Provider, {
		value: {
			theme,
			toggle
		},
		children
	});
}
var useTheme = () => (0, import_react.useContext)(ThemeContext);
var Toaster$1 = ({ ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
		className: "toaster group",
		toastOptions: { classNames: {
			toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
			description: "group-[.toast]:text-muted-foreground",
			actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
			cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
		} },
		...props
	});
};
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$19 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "Voyagr — AI Travel Planner & Booking" },
			{
				name: "description",
				content: "Plan trips with AI, compare flights and hotels, build day-wise itineraries, book and track every rupee."
			},
			{
				property: "og:title",
				content: "Voyagr — AI Travel Planner & Booking"
			},
			{
				property: "og:description",
				content: "AI trip planning, live weather, maps, itineraries, bookings and expense tracking."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "twitter:site",
				content: "@Lovable"
			}
		],
		links: [{
			rel: "stylesheet",
			href: styles_default
		}, {
			rel: "icon",
			href: "/favicon.ico",
			type: "image/x-icon"
		}]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$19.useRouteContext();
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		const { data: sub } = supabase.auth.onAuthStateChange((event) => {
			if (event !== "SIGNED_IN" && event !== "SIGNED_OUT" && event !== "USER_UPDATED") return;
			router.invalidate();
			if (event !== "SIGNED_OUT") queryClient.invalidateQueries();
		});
		return () => sub.subscription.unsubscribe();
	}, [router, queryClient]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ThemeProvider, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$1, {
			richColors: true,
			position: "top-center"
		})] })
	});
}
var $$splitComponentImporter$18 = () => import("./routes-DqKzA1c4.mjs");
var Route$18 = createFileRoute("/")({
	head: () => ({ meta: [
		{ title: "Voyagr — AI Travel Planner, Itineraries & Booking" },
		{
			name: "description",
			content: "Tell Voyagr where you want to go. Get AI suggestions, day-wise itineraries, flight and hotel options, bookings and live expense tracking."
		},
		{
			property: "og:title",
			content: "Voyagr — AI Travel Planner, Itineraries & Booking"
		},
		{
			property: "og:description",
			content: "Plan, book and budget your next trip with an AI travel companion."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$18, "component")
});
var $$splitComponentImporter$17 = () => import("./route-Dy309LBH.mjs");
var Route$17 = createFileRoute("/_authenticated")({
	ssr: false,
	beforeLoad: async () => {
		const { data: sessionData } = await supabase.auth.getSession();
		if (!sessionData.session) throw redirect({ to: "/auth" });
		let user = null;
		try {
			const { data: userData, error } = await supabase.auth.getUser();
			if (!error) user = userData.user;
		} catch (err) {
			console.error("[auth] Could not verify the session:", err);
		}
		if (!user) throw redirect({ to: "/auth" });
		return { user };
	},
	component: lazyRouteComponent($$splitComponentImporter$17, "component")
});
var $$splitComponentImporter$16 = () => import("./auth-DComJFyo.mjs");
var searchSchema = objectType({ mode: enumType(["login", "signup"]).default("login").catch("login") });
var Route$16 = createFileRoute("/auth")({
	validateSearch: searchSchema,
	head: () => ({ meta: [
		{ title: "Log in or sign up — Voyagr" },
		{
			name: "description",
			content: "Access your Voyagr trips, itineraries, bookings and expenses."
		},
		{
			property: "og:title",
			content: "Log in or sign up — Voyagr"
		},
		{
			property: "og:description",
			content: "Access your Voyagr trips, itineraries and bookings."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$16, "component")
});
var $$splitComponentImporter$15 = () => import("./contact-BVe7QNeJ.mjs");
var Route$15 = createFileRoute("/contact")({
	head: () => ({ meta: [
		{ title: "Contact — Voyagr AI Travel Planner" },
		{
			name: "description",
			content: "Questions or feedback about Voyagr? Send the team a message."
		},
		{
			property: "og:title",
			content: "Contact — Voyagr AI Travel Planner"
		},
		{
			property: "og:description",
			content: "Get in touch with the Voyagr team."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$15, "component")
});
var $$splitComponentImporter$14 = () => import("./faq-DFO8QBsC.mjs");
var Route$14 = createFileRoute("/faq")({
	head: () => ({ meta: [
		{ title: "FAQ — Voyagr AI Travel Planner" },
		{
			name: "description",
			content: "How Voyagr's AI planning, bookings, payments and expense tracking work."
		},
		{
			property: "og:title",
			content: "FAQ — Voyagr AI Travel Planner"
		},
		{
			property: "og:description",
			content: "Answers about planning, booking and payments on Voyagr."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$14, "component")
});
var $$splitComponentImporter$13 = () => import("./assistant-BGUg-0Rm.mjs");
var Route$13 = createFileRoute("/_authenticated/assistant")({
	head: () => ({ meta: [
		{ title: "AI travel assistant — Voyagr" },
		{
			name: "description",
			content: "Ask anything about your trip: visas, food, budgets, hidden gems."
		},
		{
			property: "og:title",
			content: "AI travel assistant — Voyagr"
		},
		{
			property: "og:description",
			content: "Chat with an AI that knows your trip context."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$13, "component")
});
var $$splitComponentImporter$12 = () => import("./bookings-DqwkU-l8.mjs");
var Route$12 = createFileRoute("/_authenticated/bookings")({
	head: () => ({ meta: [
		{ title: "My bookings — Voyagr" },
		{
			name: "description",
			content: "All your flight, hotel and activity bookings with references and status."
		},
		{
			property: "og:title",
			content: "My bookings — Voyagr"
		},
		{
			property: "og:description",
			content: "Manage every booking in one list."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$12, "component")
});
var $$splitComponentImporter$11 = () => import("./cancel-booking-BDuOFtbD.mjs");
var Route$11 = createFileRoute("/_authenticated/cancel-booking")({
	head: () => ({ meta: [{ title: "Cancel a booking — Voyagr" }, {
		name: "description",
		content: "Cancel your saved bookings."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$11, "component")
});
var $$splitComponentImporter$10 = () => import("./confirmation-RZbhWrdL.mjs");
var Route$10 = createFileRoute("/_authenticated/confirmation")({
	validateSearch: objectType({ ref: stringType().max(40).default("") }),
	head: () => ({ meta: [
		{ title: "Booking details — Voyagr" },
		{
			name: "description",
			content: "Your demo booking reference, QR code and details."
		},
		{
			property: "og:title",
			content: "Booking details — Voyagr"
		},
		{
			property: "og:description",
			content: "Demo booking reference and details."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$10, "component")
});
var $$splitComponentImporter$9 = () => import("./currency-converter-DCIMEQTd.mjs");
var Route$9 = createFileRoute("/_authenticated/currency-converter")({
	head: () => ({ meta: [
		{ title: "Currency Converter — Voyagr" },
		{
			name: "description",
			content: "Convert between currencies using up-to-date exchange rates for your trip budget."
		},
		{
			property: "og:title",
			content: "Currency Converter — Voyagr"
		},
		{
			property: "og:description",
			content: "Quickly convert travel money between currencies."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
var $$splitComponentImporter$8 = () => import("./dashboard-BbFobYJX.mjs");
var Route$8 = createFileRoute("/_authenticated/dashboard")({
	head: () => ({ meta: [
		{ title: "Dashboard — Voyagr" },
		{
			name: "description",
			content: "Your upcoming trip, budget health, bookings and AI tips at a glance."
		},
		{
			property: "og:title",
			content: "Dashboard — Voyagr"
		},
		{
			property: "og:description",
			content: "Trip overview, budget and bookings in one place."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
var $$splitComponentImporter$7 = () => import("./expenses-B20EZXGX.mjs");
var Route$7 = createFileRoute("/_authenticated/expenses")({
	head: () => ({ meta: [
		{ title: "Expenses — Voyagr" },
		{
			name: "description",
			content: "Track trip spending by category and stay inside your budget."
		},
		{
			property: "og:title",
			content: "Expenses — Voyagr"
		},
		{
			property: "og:description",
			content: "Category-wise expense tracking for your trip."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./favorites-BgRrkbGe.mjs");
var Route$6 = createFileRoute("/_authenticated/favorites")({
	head: () => ({ meta: [{ title: "My Wishlist — Voyagr" }, {
		name: "description",
		content: "Your favourite travel destinations and experiences."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./itinerary-Bow2kxSM.mjs");
var Route$5 = createFileRoute("/_authenticated/itinerary")({
	head: () => ({ meta: [
		{ title: "Itinerary — Voyagr" },
		{
			name: "description",
			content: "Your AI-generated day-by-day travel plan with costs and hotels."
		},
		{
			property: "og:title",
			content: "Itinerary — Voyagr"
		},
		{
			property: "og:description",
			content: "Day-by-day plan you can print or export as PDF."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./options-COkFWrFT.mjs");
var Route$4 = createFileRoute("/_authenticated/options")({
	head: () => ({ meta: [
		{ title: "Travel options — Voyagr" },
		{
			name: "description",
			content: "Flights, hotels, rental cars, attractions and restaurants for your destination."
		},
		{
			property: "og:title",
			content: "Travel options — Voyagr"
		},
		{
			property: "og:description",
			content: "Options that follow your selected trip."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./payment-8UOjLws1.mjs");
var Route$3 = createFileRoute("/_authenticated/payment")({
	validateSearch: objectType({ option: stringType().max(300).default("") }),
	head: () => ({ meta: [
		{ title: "Checkout — Voyagr" },
		{
			name: "description",
			content: "Review your selection and complete a demo checkout."
		},
		{
			property: "og:title",
			content: "Checkout — Voyagr"
		},
		{
			property: "og:description",
			content: "Demo checkout for your travel booking."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./plan-DT4ttzx1.mjs");
var Route$2 = createFileRoute("/_authenticated/plan")({
	head: () => ({ meta: [
		{ title: "Plan a trip — Voyagr" },
		{
			name: "description",
			content: "Enter your destination, dates, budget and preferences to build a trip."
		},
		{
			property: "og:title",
			content: "Plan a trip — Voyagr"
		},
		{
			property: "og:description",
			content: "Start a new AI-assisted travel plan."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./profile-oixWdW4C.mjs");
var Route$1 = createFileRoute("/_authenticated/profile")({
	head: () => ({ meta: [
		{ title: "Profile — Voyagr" },
		{
			name: "description",
			content: "Manage your traveller profile and switch between saved trips."
		},
		{
			property: "og:title",
			content: "Profile — Voyagr"
		},
		{
			property: "og:description",
			content: "Your traveller profile and saved trips."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./settings-CVra4059.mjs");
var Route = createFileRoute("/_authenticated/settings")({
	head: () => ({ meta: [
		{ title: "Settings — Voyagr" },
		{
			name: "description",
			content: "Appearance, currency and notification preferences for your account."
		},
		{
			property: "og:title",
			content: "Settings — Voyagr"
		},
		{
			property: "og:description",
			content: "Manage your Voyagr preferences."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var IndexRoute = Route$18.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$19
});
var AuthenticatedRouteRoute = Route$17.update({
	id: "/_authenticated",
	getParentRoute: () => Route$19
});
var AuthRoute = Route$16.update({
	id: "/auth",
	path: "/auth",
	getParentRoute: () => Route$19
});
var ContactRoute = Route$15.update({
	id: "/contact",
	path: "/contact",
	getParentRoute: () => Route$19
});
var FaqRoute = Route$14.update({
	id: "/faq",
	path: "/faq",
	getParentRoute: () => Route$19
});
var AuthenticatedRouteRouteChildren = {
	AuthenticatedAssistantRoute: Route$13.update({
		id: "/assistant",
		path: "/assistant",
		getParentRoute: () => AuthenticatedRouteRoute
	}),
	AuthenticatedBookingsRoute: Route$12.update({
		id: "/bookings",
		path: "/bookings",
		getParentRoute: () => AuthenticatedRouteRoute
	}),
	AuthenticatedCancelBookingRoute: Route$11.update({
		id: "/cancel-booking",
		path: "/cancel-booking",
		getParentRoute: () => AuthenticatedRouteRoute
	}),
	AuthenticatedConfirmationRoute: Route$10.update({
		id: "/confirmation",
		path: "/confirmation",
		getParentRoute: () => AuthenticatedRouteRoute
	}),
	AuthenticatedCurrencyConverterRoute: Route$9.update({
		id: "/currency-converter",
		path: "/currency-converter",
		getParentRoute: () => AuthenticatedRouteRoute
	}),
	AuthenticatedDashboardRoute: Route$8.update({
		id: "/dashboard",
		path: "/dashboard",
		getParentRoute: () => AuthenticatedRouteRoute
	}),
	AuthenticatedExpensesRoute: Route$7.update({
		id: "/expenses",
		path: "/expenses",
		getParentRoute: () => AuthenticatedRouteRoute
	}),
	AuthenticatedFavoritesRoute: Route$6.update({
		id: "/favorites",
		path: "/favorites",
		getParentRoute: () => AuthenticatedRouteRoute
	}),
	AuthenticatedItineraryRoute: Route$5.update({
		id: "/itinerary",
		path: "/itinerary",
		getParentRoute: () => AuthenticatedRouteRoute
	}),
	AuthenticatedOptionsRoute: Route$4.update({
		id: "/options",
		path: "/options",
		getParentRoute: () => AuthenticatedRouteRoute
	}),
	AuthenticatedPaymentRoute: Route$3.update({
		id: "/payment",
		path: "/payment",
		getParentRoute: () => AuthenticatedRouteRoute
	}),
	AuthenticatedPlanRoute: Route$2.update({
		id: "/plan",
		path: "/plan",
		getParentRoute: () => AuthenticatedRouteRoute
	}),
	AuthenticatedProfileRoute: Route$1.update({
		id: "/profile",
		path: "/profile",
		getParentRoute: () => AuthenticatedRouteRoute
	}),
	AuthenticatedSettingsRoute: Route.update({
		id: "/settings",
		path: "/settings",
		getParentRoute: () => AuthenticatedRouteRoute
	})
};
var rootRouteChildren = {
	IndexRoute,
	AuthenticatedRouteRoute: AuthenticatedRouteRoute._addFileChildren(AuthenticatedRouteRouteChildren),
	AuthRoute,
	ContactRoute,
	FaqRoute
};
var routeTree = Route$19._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
var getRouter = () => {
	const queryClient = new QueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { useTheme as a, Route$16 as i, Route$3 as n, Route$10 as r, router_exports as t };
