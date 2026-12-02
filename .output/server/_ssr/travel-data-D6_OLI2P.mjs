//#region node_modules/.nitro/vite/services/ssr/assets/travel-data-D6_OLI2P.js
var img = (seed) => `https://picsum.photos/seed/${seed}/640/420`;
img("flight-a"), img("flight-b"), img("flight-c"), img("hotel-a"), img("hotel-b"), img("hotel-c"), img("car-a"), img("car-b"), img("attr-a"), img("attr-b"), img("attr-c"), img("rest-a"), img("rest-b");
var recommendedDestinations = [
	{
		name: "Goa",
		country: "India",
		blurb: "Beaches, Portuguese lanes and the best sunsets on the west coast.",
		fromPrice: 12500,
		image: img("dest-goa")
	},
	{
		name: "Jaipur",
		country: "India",
		blurb: "Forts, pink sandstone bazaars and rooftop dinners.",
		fromPrice: 9800,
		image: img("dest-jaipur")
	},
	{
		name: "Bali",
		country: "Indonesia",
		blurb: "Rice terraces, surf towns and temple mornings.",
		fromPrice: 46e3,
		image: img("dest-bali")
	},
	{
		name: "Manali",
		country: "India",
		blurb: "Pine valleys, river cafés and high mountain passes.",
		fromPrice: 8600,
		image: img("dest-manali")
	},
	{
		name: "Dubai",
		country: "UAE",
		blurb: "Desert safaris, skyline views and duty-free shopping.",
		fromPrice: 39500,
		image: img("dest-dubai")
	},
	{
		name: "Kyoto",
		country: "Japan",
		blurb: "Shrines, bamboo groves and slow autumn walks.",
		fromPrice: 72e3,
		image: img("dest-kyoto")
	}
];
var expenseCategories = [
	"transport",
	"stay",
	"food",
	"activities",
	"shopping",
	"other"
];
var categoryColors = {
	transport: "var(--chart-1)",
	stay: "var(--chart-2)",
	food: "var(--chart-3)",
	activities: "var(--chart-4)",
	shopping: "var(--chart-5)",
	other: "var(--muted-foreground)"
};
//#endregion
export { expenseCategories as n, recommendedDestinations as r, categoryColors as t };
