import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { v as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Button } from "./button-Bq5vK6RO.mjs";
import { n as CardContent, t as Card } from "./card-CtX3ithx.mjs";
import { t as useActiveTrip } from "./use-active-trip-CW9YghWo.mjs";
import { C as LoaderCircle, E as Heart, G as BedDouble, H as Car, T as Landmark, j as Compass, p as Plane, r as Utensils, s as Trash2, y as MapPin } from "../_libs/lucide-react.mjs";
import { n as TabsList, r as TabsTrigger, t as Tabs } from "./tabs-Cc1SNP8P.mjs";
import { t as Badge } from "./badge-D1Dupn2y.mjs";
import { t as Skeleton } from "./skeleton-D9W9wFsj.mjs";
import { r as formatMoney } from "./format-OPJvI5fA.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-Dg1urBTx.mjs";
import { r as recommendedDestinations } from "./travel-data-D6_OLI2P.mjs";
import { a as resolveDestination, n as categoryTabLabels, o as slugify, r as getOptionsFor } from "./destination-data-Bl6dgf8-.mjs";
import { i as useWishlist, n as favoriteDestination, r as optionToWishlistItem, t as categoryLabel } from "./use-wishlist-t7AQY1Rz.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/favorites-BgRrkbGe.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var ALL = "all";
var SAVEABLE_TYPES = [
	"attraction",
	"hotel",
	"restaurant",
	"activity",
	"car"
];
var ICONS = {
	flight: Plane,
	hotel: BedDouble,
	car: Car,
	attraction: Landmark,
	restaurant: Utensils,
	activity: Compass,
	destination: MapPin
};
var CATEGORY_TABS = [
	{
		id: "all",
		label: "All",
		match: []
	},
	{
		id: "destination",
		label: "Destinations",
		match: ["destination"]
	},
	{
		id: "hotel",
		label: "Hotels",
		match: ["hotel"]
	},
	{
		id: "restaurant",
		label: "Restaurants",
		match: ["restaurant"]
	},
	{
		id: "activity",
		label: "Activities",
		match: ["activity"]
	},
	{
		id: "attraction",
		label: "Attractions",
		match: ["attraction"]
	},
	{
		id: "transport",
		label: "Transport",
		match: ["car", "flight"]
	}
];
function CardHeader({ category }) {
	const Icon = (category ? ICONS[category] : void 0) ?? MapPin;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex h-28 w-full items-center justify-center bg-muted",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
			className: "size-10 text-primary",
			"aria-hidden": "true"
		})
	});
}
function FavoritesPage() {
	const { trip } = useActiveTrip();
	const wishlist = useWishlist();
	const [place, setPlace] = (0, import_react.useState)(ALL);
	const [categoryTab, setCategoryTab] = (0, import_react.useState)("all");
	const [suggestType, setSuggestType] = (0, import_react.useState)("attraction");
	const tripId = trip?.id ? String(trip.id) : null;
	const placeCounts = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const f of wishlist.favorites) {
			const d = favoriteDestination(f);
			map.set(d, (map.get(d) ?? 0) + 1);
		}
		return map;
	}, [wishlist.favorites]);
	const visible = (0, import_react.useMemo)(() => {
		const tab = CATEGORY_TABS.find((t) => t.id === categoryTab);
		return wishlist.favorites.filter((f) => {
			if (place !== ALL && favoriteDestination(f) !== place) return false;
			if (tab && tab.match.length > 0 && !tab.match.includes(f.category ?? "")) return false;
			return true;
		});
	}, [
		wishlist.favorites,
		place,
		categoryTab
	]);
	const placeOptions = (0, import_react.useMemo)(() => place === ALL ? [] : getOptionsFor(place).options, [place]);
	const suggestions = placeOptions.filter((o) => o.category === suggestType);
	const popular = (0, import_react.useMemo)(() => recommendedDestinations.map((d) => {
		const r = resolveDestination(d.name);
		if (!r) return null;
		return {
			item: {
				key: `destination:${slugify(r.name)}`,
				title: r.name,
				category: "destination",
				destination: r.name,
				description: d.blurb,
				image: null,
				country: r.country
			},
			blurb: d.blurb,
			fromPrice: d.fromPrice,
			country: r.country
		};
	}).filter((x) => x !== null), []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-end justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-3xl font-semibold tracking-tight",
						children: "My Wishlist"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-muted-foreground",
						children: "Your favourite travel destinations and experiences, all in one place."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-sm text-muted-foreground",
						children: [
							wishlist.favorites.length,
							" saved item(s)",
							place !== ALL ? ` · showing ${place}` : ""
						]
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full sm:w-56",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mb-2 text-sm font-medium",
						children: "Destination"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: place,
						onValueChange: setPlace,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
							className: "w-full",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem, {
							value: ALL,
							children: [
								"All destinations (",
								wishlist.favorites.length,
								")"
							]
						}), [...placeCounts.entries()].map(([name, n]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem, {
							value: name,
							children: [
								name,
								" (",
								n,
								")"
							]
						}, name))] })]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tabs, {
				value: categoryTab,
				onValueChange: setCategoryTab,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsList, {
					className: "flex-wrap",
					children: CATEGORY_TABS.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
						value: t.id,
						children: t.label
					}, t.id))
				})
			}),
			wishlist.isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
				children: [
					0,
					1,
					2
				].map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-56 w-full rounded-2xl" }, i))
			}) : wishlist.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-destructive",
				children: ["Couldn't load your wishlist: ", wishlist.error.message]
			}) : visible.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				className: "shadow-card",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
					className: "flex flex-col items-start gap-3 pt-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "size-6 text-primary" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-muted-foreground",
							children: wishlist.favorites.length === 0 ? "Your wishlist is empty. Start exploring and save your favourite places!" : "Nothing saved here yet for this filter."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								size: "sm",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "/options",
									children: "Explore travel options"
								})
							}), (place !== ALL || categoryTab !== "all") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								size: "sm",
								onClick: () => {
									setPlace(ALL);
									setCategoryTab("all");
								},
								children: "Clear filters"
							})]
						})
					]
				})
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
				children: visible.map((f) => {
					const showImage = !!f.image_url && !f.image_url.includes("picsum.photos");
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "overflow-hidden pt-0 shadow-card",
						children: [showImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: f.image_url ?? "",
							alt: f.destination,
							loading: "lazy",
							className: "h-28 w-full object-cover"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { category: f.category }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
							className: "space-y-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-semibold leading-tight",
										children: f.destination
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-1 flex items-center gap-1 text-sm text-muted-foreground",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "size-3.5" }),
											" ",
											favoriteDestination(f)
										]
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "ghost",
										size: "icon",
										"aria-label": `Remove ${f.destination} from wishlist`,
										disabled: wishlist.removingId === f.id,
										onClick: () => wishlist.removeById(f),
										children: wishlist.removingId === f.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										variant: "secondary",
										children: categoryLabel(f.category)
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, {
										className: "size-4 fill-current text-primary",
										"aria-label": "Saved"
									})]
								}),
								f.description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted-foreground",
									children: f.description
								})
							]
						})]
					}, f.id);
				})
			}),
			place !== ALL && placeOptions.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "mb-1 text-xl font-semibold tracking-tight",
					children: ["Save more in ", place]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-4 text-sm text-muted-foreground",
					children: "Attractions come from this app's destination data. Hotels, restaurants and rentals are demo suggestions, with no live prices or availability."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tabs, {
					value: suggestType,
					onValueChange: (v) => setSuggestType(v),
					className: "mb-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsList, {
						className: "flex-wrap",
						children: SAVEABLE_TYPES.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: t,
							children: categoryTabLabels[t]
						}, t))
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
					children: suggestions.map((o) => {
						const item = optionToWishlistItem(o, tripId);
						const saved = wishlist.isSaved(item);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
							className: "overflow-hidden pt-0 shadow-card",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { category: o.category }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
								className: "space-y-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-semibold leading-tight",
										children: o.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "flex items-center gap-1 text-sm text-muted-foreground",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "size-3.5" }),
											" ",
											o.location
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted-foreground",
										children: o.description
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										variant: "outline",
										children: o.badge
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										variant: saved ? "default" : "outline",
										size: "sm",
										disabled: wishlist.isBusy(item),
										onClick: () => wishlist.toggle(item),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: saved ? "mr-2 size-4 fill-current" : "mr-2 size-4" }), saved ? "Remove from wishlist" : "Save to wishlist"]
									}) })
								]
							})]
						}, o.id);
					})
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mb-4 text-xl font-semibold tracking-tight",
				children: "Add from popular destinations"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
				children: popular.map(({ item, blurb, fromPrice, country }) => {
					const saved = wishlist.isSaved(item);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "overflow-hidden pt-0 shadow-card",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { category: "destination" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
							className: "space-y-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-baseline justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "font-semibold",
										children: [
											item.title,
											", ",
											country
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs text-muted-foreground",
										children: ["sample from ", formatMoney(fromPrice)]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted-foreground",
									children: blurb
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: saved ? "default" : "outline",
									size: "sm",
									disabled: wishlist.isBusy(item),
									onClick: () => wishlist.toggle(item),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: saved ? "mr-2 size-4 fill-current" : "mr-2 size-4" }), saved ? "Saved · remove" : "Save"]
								})
							]
						})]
					}, item.key);
				})
			})] })
		]
	});
}
//#endregion
export { FavoritesPage as component };
