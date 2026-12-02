//#region node_modules/.nitro/vite/services/ssr/assets/format-OPJvI5fA.js
function formatMoney(value) {
	const n = typeof value === "string" ? Number(value) : value ?? 0;
	return new Intl.NumberFormat("en-IN", {
		style: "currency",
		currency: "INR",
		maximumFractionDigits: 0
	}).format(Number.isFinite(n) ? n : 0);
}
function formatDate(value) {
	if (!value) return "—";
	const d = typeof value === "string" ? new Date(value) : value;
	if (Number.isNaN(d.getTime())) return "—";
	return d.toLocaleDateString("en-IN", {
		day: "numeric",
		month: "short",
		year: "numeric"
	});
}
function daysBetween(start, end) {
	const a = new Date(start).getTime();
	const b = new Date(end).getTime();
	if (Number.isNaN(a) || Number.isNaN(b)) return 1;
	return Math.max(1, Math.round((b - a) / 864e5) + 1);
}
function makeBookingRef() {
	const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
	let out = "TRV-";
	for (let i = 0; i < 8; i++) out += chars[Math.floor(Math.random() * 32)];
	return out;
}
//#endregion
export { makeBookingRef as i, formatDate as n, formatMoney as r, daysBetween as t };
