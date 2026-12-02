globalThis.__nitro_main__ = import.meta.url;
import { n as HTTPError, r as defineLazyEventHandler, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import { t as HookableCore } from "./_libs/hookable.mjs";
import { r as FastResponse } from "./_libs/h3-v2+rou3+srvx.mjs";
//#region #nitro-vite-setup
function lazyService(loader) {
	let promise, mod;
	return { fetch(req) {
		if (mod) return mod.fetch(req);
		if (!promise) promise = loader().then((_mod) => mod = _mod.default || _mod);
		return promise.then((mod) => mod.fetch(req));
	} };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs")) };
globalThis.__nitro_vite_envs__ = services;
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/favicon.ico": {
		"type": "image/vnd.microsoft.icon",
		"etag": "\"4f95-3RXc3p2mhEAs1WBwaIvE0Y0uu0Y\"",
		"mtime": "2026-11-06T11:50:15.990Z",
		"size": 20373,
		"path": "../public/favicon.ico"
	},
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"a0-CKGXSIe7TSsqDTmGm/nY1t/o5d0\"",
		"mtime": "2026-11-06T11:50:16.045Z",
		"size": 160,
		"path": "../public/robots.txt"
	},
	"/assets/alert-BtEcSSnt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"40e-cKNbaerGs/p1yRQOQwoTuV/k4d8\"",
		"mtime": "2026-12-01T08:40:53.139Z",
		"size": 1038,
		"path": "../public/assets/alert-BtEcSSnt.js"
	},
	"/assets/assistant-Cg2e7qD_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cb1-8s4qoNvFAE/NxIXlBaUgAsCpz0U\"",
		"mtime": "2026-12-01T08:40:53.142Z",
		"size": 3249,
		"path": "../public/assets/assistant-Cg2e7qD_.js"
	},
	"/assets/ai.functions-Dv5nTYR5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1287-BKwtukL8IoZuwNxUXW9RxBoTOoQ\"",
		"mtime": "2026-12-01T08:40:53.138Z",
		"size": 4743,
		"path": "../public/assets/ai.functions-Dv5nTYR5.js"
	},
	"/assets/ban-CQWhBIyu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b5-EtgLd3q5Xbfn64Y/oDNBWbRX0XA\"",
		"mtime": "2026-12-01T08:40:53.149Z",
		"size": 181,
		"path": "../public/assets/ban-CQWhBIyu.js"
	},
	"/assets/auth-C4jJN3yq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3de5-WtZsF13Vi8tSPItXUUK5N98IogU\"",
		"mtime": "2026-12-01T08:40:53.142Z",
		"size": 15845,
		"path": "../public/assets/auth-C4jJN3yq.js"
	},
	"/assets/booking-status-CtK_W_SC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"36a-9eWsfxCeN7Aow3OIr7MJycrTK/o\"",
		"mtime": "2026-12-01T08:40:53.149Z",
		"size": 874,
		"path": "../public/assets/booking-status-CtK_W_SC.js"
	},
	"/assets/button-5CGGZxlW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"543-HfqYKT6hVbVct7X4UrluRa5UXkE\"",
		"mtime": "2026-12-01T08:40:53.156Z",
		"size": 1347,
		"path": "../public/assets/button-5CGGZxlW.js"
	},
	"/assets/bookings-Cb_Hew3E.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1114-OJjfid7JOSVHPtCp2KvvQAxZ2Zw\"",
		"mtime": "2026-12-01T08:40:53.149Z",
		"size": 4372,
		"path": "../public/assets/bookings-Cb_Hew3E.js"
	},
	"/assets/calendar-range-D-klch_O.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"19f-xMCbDK/lkce0NsgfKijWvw94miQ\"",
		"mtime": "2026-12-01T08:40:53.156Z",
		"size": 415,
		"path": "../public/assets/calendar-range-D-klch_O.js"
	},
	"/assets/badge-B6zT-eOG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"326-RuhMR8qUUxK5K0PBv5NZHOI9dPc\"",
		"mtime": "2026-12-01T08:40:53.142Z",
		"size": 806,
		"path": "../public/assets/badge-B6zT-eOG.js"
	},
	"/assets/card-DXoBoIBr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"44f-faRnH3DYkEk/95FSjxSKr+vVZGU\"",
		"mtime": "2026-12-01T08:40:53.156Z",
		"size": 1103,
		"path": "../public/assets/card-DXoBoIBr.js"
	},
	"/assets/circle-alert-ihMM2ZB4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fa-b3XCKiMU0XtCLaLyIX852M+5KzE\"",
		"mtime": "2026-12-01T08:40:53.156Z",
		"size": 250,
		"path": "../public/assets/circle-alert-ihMM2ZB4.js"
	},
	"/assets/chevron-down-3_qDawru.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"80-gz3TP3mHWSfHK6xY0/0W0cPmuQc\"",
		"mtime": "2026-12-01T08:40:53.156Z",
		"size": 128,
		"path": "../public/assets/chevron-down-3_qDawru.js"
	},
	"/assets/cloud-sun-CGvqBjiR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"187-4CQXA3yaUQoJipRipX9oEsE8msA\"",
		"mtime": "2026-12-01T08:40:53.156Z",
		"size": 391,
		"path": "../public/assets/cloud-sun-CGvqBjiR.js"
	},
	"/assets/cancel-booking-Df70BheY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"255a-DYzn5hfglf4Eha5LRn8xrvW35qQ\"",
		"mtime": "2026-12-01T08:40:53.156Z",
		"size": 9562,
		"path": "../public/assets/cancel-booking-Df70BheY.js"
	},
	"/assets/circle-check-BinSjXyH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b2-E1cV+6V2d3aLLR5eYy9NpDAVphI\"",
		"mtime": "2026-12-01T08:40:53.156Z",
		"size": 178,
		"path": "../public/assets/circle-check-BinSjXyH.js"
	},
	"/assets/Combination-Z7sOcgCI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ba03-cRndk1D6TRBR8aHW4FgvniN6nkE\"",
		"mtime": "2026-12-01T08:40:53.126Z",
		"size": 47619,
		"path": "../public/assets/Combination-Z7sOcgCI.js"
	},
	"/assets/circle-BKD2WKh1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"82-9kFUr8sYW4v/IZ1aUiazQrbYJ4g\"",
		"mtime": "2026-12-01T08:40:53.156Z",
		"size": 130,
		"path": "../public/assets/circle-BKD2WKh1.js"
	},
	"/assets/confirmation-DTofgqtV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6ac5-jwRwifn5C4Erk5aQ2uyU9TP66PM\"",
		"mtime": "2026-12-01T08:40:53.171Z",
		"size": 27333,
		"path": "../public/assets/confirmation-DTofgqtV.js"
	},
	"/assets/createLucideIcon-DRS87Jr8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4d7-VDwqteTmtCnAP/twl5wAH7qhEFE\"",
		"mtime": "2026-12-01T08:40:53.171Z",
		"size": 1239,
		"path": "../public/assets/createLucideIcon-DRS87Jr8.js"
	},
	"/assets/contact-C_VO15Co.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7e1-tRLQHYch+hK7XksNzzDo00PysSI\"",
		"mtime": "2026-12-01T08:40:53.171Z",
		"size": 2017,
		"path": "../public/assets/contact-C_VO15Co.js"
	},
	"/assets/currency-converter-Ct8qlOQe.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"22dd-q5uaQXxQqOPUnRIoDFV3c2vZvyM\"",
		"mtime": "2026-12-01T08:40:53.171Z",
		"size": 8925,
		"path": "../public/assets/currency-converter-Ct8qlOQe.js"
	},
	"/assets/dashboard-COiBswI9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f5d-lwCQie/smJxbsNK1DwIxV+p7K3E\"",
		"mtime": "2026-12-01T08:40:53.171Z",
		"size": 8029,
		"path": "../public/assets/dashboard-COiBswI9.js"
	},
	"/assets/dist-1qxPTC9S.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"150-eN3MK/vjDtOCp2s0/xGreB3q8fo\"",
		"mtime": "2026-12-01T08:40:53.171Z",
		"size": 336,
		"path": "../public/assets/dist-1qxPTC9S.js"
	},
	"/assets/dist-BmNVU4-7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2cb-2AvKbI42OtwXKlB8920/PqJYdNM\"",
		"mtime": "2026-12-01T08:40:53.188Z",
		"size": 715,
		"path": "../public/assets/dist-BmNVU4-7.js"
	},
	"/assets/destination-data-C2_9Zlzj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"79fd-SGMjgShtjCqjmMHZAgG4HmTlwes\"",
		"mtime": "2026-12-01T08:40:53.171Z",
		"size": 31229,
		"path": "../public/assets/destination-data-C2_9Zlzj.js"
	},
	"/assets/dist-BkvYY-73.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2818-f/4lhYbvWx3ivbu3DnbCJAj6AKU\"",
		"mtime": "2026-12-01T08:40:53.171Z",
		"size": 10264,
		"path": "../public/assets/dist-BkvYY-73.js"
	},
	"/assets/dist-BndX8WNx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2a6-vQynHjRJ7/gfIdHEN1KAadch/n8\"",
		"mtime": "2026-12-01T08:40:53.188Z",
		"size": 678,
		"path": "../public/assets/dist-BndX8WNx.js"
	},
	"/assets/dist-BWw0JZmB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a94-fK1V4yAItj4XUWTs70JNNVfY0SA\"",
		"mtime": "2026-12-01T08:40:53.171Z",
		"size": 2708,
		"path": "../public/assets/dist-BWw0JZmB.js"
	},
	"/assets/dist-CpQORaYN.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"70d-Da1WSo2uTZxs+F6XH/M6i9g0rM0\"",
		"mtime": "2026-12-01T08:40:53.188Z",
		"size": 1805,
		"path": "../public/assets/dist-CpQORaYN.js"
	},
	"/assets/dist-DFBKiQyq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10eb-J8sIW/SLihZ/w0o6nEFGkB1ejEc\"",
		"mtime": "2026-12-01T08:40:53.188Z",
		"size": 4331,
		"path": "../public/assets/dist-DFBKiQyq.js"
	},
	"/assets/expenses-CW1xWtit.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"580d9-4aJpk+RWwOso0MxY0JlJo9Hqe+8\"",
		"mtime": "2026-12-01T08:40:53.188Z",
		"size": 360665,
		"path": "../public/assets/expenses-CW1xWtit.js"
	},
	"/assets/favorites-MMnIdpPO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"20a0-i5tmr7A6WOAmBAYnHDF3qInbOcQ\"",
		"mtime": "2026-12-01T08:40:53.196Z",
		"size": 8352,
		"path": "../public/assets/favorites-MMnIdpPO.js"
	},
	"/assets/faq-DvXPeSO2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2195-aPI3OzFaR/Ip0I/dEK0yc3caTbU\"",
		"mtime": "2026-12-01T08:40:53.196Z",
		"size": 8597,
		"path": "../public/assets/faq-DvXPeSO2.js"
	},
	"/assets/heart-TcbqGEtU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"102-ETOVQahohG6ZPvEXSErM3s3NTtQ\"",
		"mtime": "2026-12-01T08:40:53.196Z",
		"size": 258,
		"path": "../public/assets/heart-TcbqGEtU.js"
	},
	"/assets/format-CnviI8WH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2a1-i7wwAutInZ4HOmADHh2d0CEpfsg\"",
		"mtime": "2026-12-01T08:40:53.196Z",
		"size": 673,
		"path": "../public/assets/format-CnviI8WH.js"
	},
	"/assets/index.es-Bl3UVh2j.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"24f81-QXaV9iJxMpYCjWFPkhFpm73HgOs\"",
		"mtime": "2026-12-01T08:40:53.204Z",
		"size": 151425,
		"path": "../public/assets/index.es-Bl3UVh2j.js"
	},
	"/assets/html2canvas-CA7kyov8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"30b46-1bD3NUT0o78L/KUDivNJ6s7fDy4\"",
		"mtime": "2026-12-01T08:40:53.196Z",
		"size": 199494,
		"path": "../public/assets/html2canvas-CA7kyov8.js"
	},
	"/assets/input-mOsWEncg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"299-FtggQJ2Rfody1TVjfsUaEt3XSy4\"",
		"mtime": "2026-12-01T08:40:53.204Z",
		"size": 665,
		"path": "../public/assets/input-mOsWEncg.js"
	},
	"/assets/hero-travel-dn7ra4Rs.jpg": {
		"type": "image/jpeg",
		"etag": "\"49578-/VFurT9z7xq3C2xqTs9WA0AkPVU\"",
		"mtime": "2026-12-01T08:40:53.268Z",
		"size": 300408,
		"path": "../public/assets/hero-travel-dn7ra4Rs.jpg"
	},
	"/assets/itinerary-4aez7qz5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"63324-44lnULS1lYrXUvtVYSfYsSse0Sw\"",
		"mtime": "2026-12-01T08:40:53.204Z",
		"size": 406308,
		"path": "../public/assets/itinerary-4aez7qz5.js"
	},
	"/assets/invariant-DEEwAagU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3c-eVh/3DMi1s3cxf4N/OJar+ew1jA\"",
		"mtime": "2026-12-01T08:40:53.204Z",
		"size": 60,
		"path": "../public/assets/invariant-DEEwAagU.js"
	},
	"/assets/jsx-runtime-dFLQljRT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2c79-OiQocgFwv0haNvOHzhRAUTdrwGI\"",
		"mtime": "2026-12-01T08:40:53.212Z",
		"size": 11385,
		"path": "../public/assets/jsx-runtime-dFLQljRT.js"
	},
	"/assets/label-CSa3Dif0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2d9-ZR8W6bVREtQozqNhnWaX98eqrDg\"",
		"mtime": "2026-12-01T08:40:53.212Z",
		"size": 729,
		"path": "../public/assets/label-CSa3Dif0.js"
	},
	"/assets/link-Bk9KImJf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5b13-TywgeJZK0NAqIkiMS9fBasGIBiQ\"",
		"mtime": "2026-12-01T08:40:53.212Z",
		"size": 23315,
		"path": "../public/assets/link-Bk9KImJf.js"
	},
	"/assets/loader-circle-Cz3On-GJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"90-MuyEn00AEkAn2VA2BOhjZvxuLQE\"",
		"mtime": "2026-12-01T08:40:53.220Z",
		"size": 144,
		"path": "../public/assets/loader-circle-Cz3On-GJ.js"
	},
	"/assets/lib-CO4wHNkp.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1c3d7-qWVyFLZSQnYC89ZlAVK+9urC1iQ\"",
		"mtime": "2026-12-01T08:40:53.212Z",
		"size": 115671,
		"path": "../public/assets/lib-CO4wHNkp.js"
	},
	"/assets/index-CjHrsM2S.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"98812-vILHEN2TIvU0G5xZkHGZcBxVkzM\"",
		"mtime": "2026-12-01T08:40:53.126Z",
		"size": 624658,
		"path": "../public/assets/index-CjHrsM2S.js"
	},
	"/assets/map-pin-BJYhHqrs.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"103-iM06dsWrhQJWnvAPLZZxLD8cRno\"",
		"mtime": "2026-12-01T08:40:53.220Z",
		"size": 259,
		"path": "../public/assets/map-pin-BJYhHqrs.js"
	},
	"/assets/options-CXkS1CGg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3e70-vG7S+F3Ox2KgOKvZjAJd8Acy06A\"",
		"mtime": "2026-12-01T08:40:53.220Z",
		"size": 15984,
		"path": "../public/assets/options-CXkS1CGg.js"
	},
	"/assets/plan-qF02puTG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"194b-Z4/sTp9ppjGsR7M+ZCrBigaG4Bo\"",
		"mtime": "2026-12-01T08:40:53.220Z",
		"size": 6475,
		"path": "../public/assets/plan-qF02puTG.js"
	},
	"/assets/plane-DLqI7ubf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"132-ReUIAidA0uV0xQTW1No9b3dGEJ0\"",
		"mtime": "2026-12-01T08:40:53.228Z",
		"size": 306,
		"path": "../public/assets/plane-DLqI7ubf.js"
	},
	"/assets/price-estimates-D14YZ6eA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"119c-eJlvGqpnLma8ebWn1NOJIm6a2cQ\"",
		"mtime": "2026-12-01T08:40:53.228Z",
		"size": 4508,
		"path": "../public/assets/price-estimates-D14YZ6eA.js"
	},
	"/assets/payment-Dc-Eyi28.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"439b-QcHL6q1l0xDqR3MQ5EH/5HTzMOs\"",
		"mtime": "2026-12-01T08:40:53.220Z",
		"size": 17307,
		"path": "../public/assets/payment-Dc-Eyi28.js"
	},
	"/assets/profile-BG9iIhut.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c38-87V3s3e2XLQS7SLkOfrPAwGVqzU\"",
		"mtime": "2026-12-01T08:40:53.228Z",
		"size": 3128,
		"path": "../public/assets/profile-BG9iIhut.js"
	},
	"/assets/progress-CBqP77ZB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"91c-82YBvDS0Sp74AgLAaznmhM0PG/M\"",
		"mtime": "2026-12-01T08:40:53.228Z",
		"size": 2332,
		"path": "../public/assets/progress-CBqP77ZB.js"
	},
	"/assets/purify.es-BlAnjfs_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"692e-c97QBl+UlPK2/uQ0pvERTepMtxE\"",
		"mtime": "2026-12-01T08:40:53.228Z",
		"size": 26926,
		"path": "../public/assets/purify.es-BlAnjfs_.js"
	},
	"/assets/queries-InVdNp1d.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3e2-f6QLeRJl8buOKXEcC/7hRa+BhmU\"",
		"mtime": "2026-12-01T08:40:53.237Z",
		"size": 994,
		"path": "../public/assets/queries-InVdNp1d.js"
	},
	"/assets/qss-Bqk2G4CH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1bc-2N+JPG3965eWSB0QcbrDwgkqrgU\"",
		"mtime": "2026-12-01T08:40:53.228Z",
		"size": 444,
		"path": "../public/assets/qss-Bqk2G4CH.js"
	},
	"/assets/redirect-Dhm19zUi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f4-ePZWCXP5uehkmkGMkMl5xDch+/Y\"",
		"mtime": "2026-12-01T08:40:53.237Z",
		"size": 500,
		"path": "../public/assets/redirect-Dhm19zUi.js"
	},
	"/assets/rolldown-runtime-hePW80VL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2cc-fA8td6k29UVF6JoPfhOPkceTK1M\"",
		"mtime": "2026-12-01T08:40:53.237Z",
		"size": 716,
		"path": "../public/assets/rolldown-runtime-hePW80VL.js"
	},
	"/assets/route-DJeAvSpz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"99a4-IFNhnxbKowG/PBA060g51aWMbOk\"",
		"mtime": "2026-12-01T08:40:53.237Z",
		"size": 39332,
		"path": "../public/assets/route-DJeAvSpz.js"
	},
	"/assets/routes-B6e0R89e.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1871-XNkEHxyXb4/NbBvPmZZUip6Hxzg\"",
		"mtime": "2026-12-01T08:40:53.237Z",
		"size": 6257,
		"path": "../public/assets/routes-B6e0R89e.js"
	},
	"/assets/select-B_CsH_7q.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5823-s8cseWw76naSPcTRVeyF5VG5uUA\"",
		"mtime": "2026-12-01T08:40:53.237Z",
		"size": 22563,
		"path": "../public/assets/select-B_CsH_7q.js"
	},
	"/assets/settings-ca0Rimqt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1729-lzchd6OPm9IUGMCbnrthO257Wuk\"",
		"mtime": "2026-12-01T08:40:53.237Z",
		"size": 5929,
		"path": "../public/assets/settings-ca0Rimqt.js"
	},
	"/assets/separator-BQMRrwgt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"37d-sJ5cwCI1Iy23T/c6F+d/cS9vO/Y\"",
		"mtime": "2026-12-01T08:40:53.237Z",
		"size": 893,
		"path": "../public/assets/separator-BQMRrwgt.js"
	},
	"/assets/skeleton-6aWr67hL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"df-CFS5OIgMDozD7Jsi/VB9uUq1Csw\"",
		"mtime": "2026-12-01T08:40:53.237Z",
		"size": 223,
		"path": "../public/assets/skeleton-6aWr67hL.js"
	},
	"/assets/styles-D2RSetyO.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"14a4e-3FvAO9OT3DxV91ewGXj0yviKfPc\"",
		"mtime": "2026-12-01T08:40:53.268Z",
		"size": 84558,
		"path": "../public/assets/styles-D2RSetyO.css"
	},
	"/assets/sparkles-CPjBLM8H.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1ee-D/l+FtEu25k6GBbBPBa1YupHhaY\"",
		"mtime": "2026-12-01T08:40:53.237Z",
		"size": 494,
		"path": "../public/assets/sparkles-CPjBLM8H.js"
	},
	"/assets/tabs-DHobUu8-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e45-2uTFv3jbyKEoxO3dUhtfpN4pE2s\"",
		"mtime": "2026-12-01T08:40:53.252Z",
		"size": 3653,
		"path": "../public/assets/tabs-DHobUu8-.js"
	},
	"/assets/textarea-P3-853FI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"233-Bhj5Q8FMkhrTCMfaQUtUJx7UdSQ\"",
		"mtime": "2026-12-01T08:40:53.252Z",
		"size": 563,
		"path": "../public/assets/textarea-P3-853FI.js"
	},
	"/assets/theme-toggle-DOubsmj0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"469-T60E81lZ1b4G7Wny8+w1PZYI8kM\"",
		"mtime": "2026-12-01T08:40:53.252Z",
		"size": 1129,
		"path": "../public/assets/theme-toggle-DOubsmj0.js"
	},
	"/assets/trash-2-99AA3my3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"148-GK7C8muc0HLzJ8Y9pjQUQQsjd7U\"",
		"mtime": "2026-12-01T08:40:53.252Z",
		"size": 328,
		"path": "../public/assets/trash-2-99AA3my3.js"
	},
	"/assets/use-active-trip-ClJvoDnc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"202-5QTnbjAGFKP7N1Y0C5oPWPDGk5c\"",
		"mtime": "2026-12-01T08:40:53.252Z",
		"size": 514,
		"path": "../public/assets/use-active-trip-ClJvoDnc.js"
	},
	"/assets/use-wishlist-CHajmOw9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"109c-sVkgEmicXciBKodENUqwQd/2ZtE\"",
		"mtime": "2026-12-01T08:40:53.252Z",
		"size": 4252,
		"path": "../public/assets/use-wishlist-CHajmOw9.js"
	},
	"/assets/useMatch-xw9mbjoE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2f8-wz9C/5We2impgxjuE3VhQ4jMYSQ\"",
		"mtime": "2026-12-01T08:40:53.252Z",
		"size": 760,
		"path": "../public/assets/useMatch-xw9mbjoE.js"
	},
	"/assets/useMutation-CQnU_rfC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8f6-WE1CbZxED/TFiwo+9iOCxBxQsCE\"",
		"mtime": "2026-12-01T08:40:53.268Z",
		"size": 2294,
		"path": "../public/assets/useMutation-CQnU_rfC.js"
	},
	"/assets/useQuery-3-UyPWGB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2280-raPz0rA4YNb37uJTGNqumNyB0I0\"",
		"mtime": "2026-12-01T08:40:53.268Z",
		"size": 8832,
		"path": "../public/assets/useQuery-3-UyPWGB.js"
	},
	"/assets/travel-data-mfJFbsW3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4dc-qqBUwfnGYGSZs203k5ENhQ13cyE\"",
		"mtime": "2026-12-01T08:40:53.252Z",
		"size": 1244,
		"path": "../public/assets/travel-data-mfJFbsW3.js"
	},
	"/assets/utils-CeBoZRX8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7871-E+W1U1XaxdVaEffbkILYi5OVVKU\"",
		"mtime": "2026-12-01T08:40:53.268Z",
		"size": 30833,
		"path": "../public/assets/utils-CeBoZRX8.js"
	},
	"/assets/useRouter-JbO4q_9M.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c3-DrEEwb1ujkaB4QjXhTEwWzMn2v4\"",
		"mtime": "2026-12-01T08:40:53.268Z",
		"size": 195,
		"path": "../public/assets/useRouter-JbO4q_9M.js"
	},
	"/assets/wallet-CgZ7SV-E.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"11e-6octHFCRTJS98nKz/YWbgW7N424\"",
		"mtime": "2026-12-01T08:40:53.268Z",
		"size": 286,
		"path": "../public/assets/wallet-CgZ7SV-E.js"
	}
};
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy_mKpr9e = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_mKpr9e
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
[].filter(Boolean);
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new FastResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function useNitroHooks() {
	const nitroApp = useNitroApp();
	const hooks = nitroApp.hooks;
	if (hooks) return hooks;
	return nitroApp.hooks = new HookableCore();
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/_module-handler.mjs
function createHandler(hooks) {
	const nitroApp = useNitroApp();
	const nitroHooks = useNitroHooks();
	return {
		async fetch(request, env, context) {
			globalThis.__env__ = env;
			augmentReq(request, {
				env,
				context
			});
			const ctxExt = {};
			const url = new URL(request.url);
			if (hooks.fetch) {
				const res = await hooks.fetch(request, env, context, url, ctxExt);
				if (res) return res;
			}
			return await nitroApp.fetch(request);
		},
		scheduled(controller, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:scheduled", {
				controller,
				env,
				context
			}) || Promise.resolve());
		},
		email(message, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:email", {
				message,
				event: message,
				env,
				context
			}) || Promise.resolve());
		},
		queue(batch, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:queue", {
				batch,
				event: batch,
				env,
				context
			}) || Promise.resolve());
		},
		tail(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:tail", {
				traces,
				env,
				context
			}) || Promise.resolve());
		},
		trace(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:trace", {
				traces,
				env,
				context
			}) || Promise.resolve());
		}
	};
}
function augmentReq(cfReq, ctx) {
	const req = cfReq;
	req.ip = cfReq.headers.get("cf-connecting-ip") || void 0;
	req.runtime ??= { name: "cloudflare" };
	req.runtime.cloudflare = {
		...req.runtime.cloudflare,
		...ctx
	};
	req.waitUntil = ctx.context?.waitUntil.bind(ctx.context);
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/cloudflare-module.mjs
var cloudflare_module_default = createHandler({ fetch(cfRequest, env, context, url) {
	if (env.ASSETS && isPublicAssetURL(url.pathname)) return env.ASSETS.fetch(cfRequest);
} });
//#endregion
export { cloudflare_module_default as default };
