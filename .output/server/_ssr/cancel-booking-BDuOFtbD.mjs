import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { v as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Button } from "./button-Bq5vK6RO.mjs";
import { n as CardContent, t as Card } from "./card-CtX3ithx.mjs";
import { t as supabase } from "./client-BMSN-yRO.mjs";
import { a as useQueryClient, r as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { C as LoaderCircle, I as CircleCheck, K as Ban } from "../_libs/lucide-react.mjs";
import { t as Badge } from "./badge-D1Dupn2y.mjs";
import { t as Skeleton } from "./skeleton-D9W9wFsj.mjs";
import { r as formatMoney } from "./format-OPJvI5fA.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/cancel-booking-BDuOFtbD.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var bookingsTable = () => supabase.from("bookings");
var REASONS = [
	"Change in travel plans",
	"Personal or family emergency",
	"Health-related issues",
	"Financial reasons",
	"Found a better deal",
	"Change of destination",
	"Booking made by mistake",
	"Visa or documentation issues",
	"Transportation or accommodation issues",
	"Other"
];
function text(v) {
	return typeof v === "string" && v.trim() ? v : null;
}
function num(v) {
	if (typeof v === "number" && Number.isFinite(v)) return v;
	if (typeof v === "string" && v.trim() !== "" && Number.isFinite(Number(v))) return Number(v);
	return null;
}
function titleOf(b) {
	return text(b.title) ?? text(b.option_title) ?? text(b.destination) ?? text(b.destination_city) ?? "Booking";
}
function amountOf(b) {
	return num(b.total_price) ?? num(b.amount) ?? num(b.total) ?? num(b.price);
}
function travelDateOf(b) {
	return text(b.travel_date) ?? text(b.start_date) ?? text(b.check_in);
}
function bookedOn(b) {
	const raw = text(b.booked_at) ?? text(b.created_at);
	return raw ? new Date(raw).toLocaleDateString() : null;
}
function statusOf(b) {
	return (b.status ?? "pending").toString().toLowerCase();
}
function canCancel(b) {
	const s = statusOf(b);
	return s === "pending" || s === "confirmed";
}
function Detail({ label, value }) {
	if (!value) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
		className: "text-sm text-muted-foreground",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "font-medium text-foreground",
				children: [label, ":"]
			}),
			" ",
			value
		]
	});
}
function BookingSummary({ b }) {
	const amount = amountOf(b);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-1",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-semibold leading-tight",
				children: titleOf(b)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
				label: "Booking ID",
				value: text(b.booking_ref) ?? b.id
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
				label: "Destination",
				value: text(b.destination) ?? text(b.destination_city)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
				label: "Provider",
				value: text(b.provider)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
				label: "Type",
				value: text(b.booking_type) ?? text(b.type)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
				label: "Booked on",
				value: bookedOn(b)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
				label: "Travel date",
				value: travelDateOf(b)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
				label: "Total (estimate)",
				value: amount !== null ? formatMoney(amount) : null
			})
		]
	});
}
function CancelBookingPage() {
	const queryClient = useQueryClient();
	const [selectedId, setSelectedId] = (0, import_react.useState)(null);
	const [reason, setReason] = (0, import_react.useState)("");
	const [notes, setNotes] = (0, import_react.useState)("");
	const [confirming, setConfirming] = (0, import_react.useState)(false);
	const [done, setDone] = (0, import_react.useState)(null);
	const query = useQuery({
		queryKey: ["bookings-cancel"],
		queryFn: async () => {
			const { data: auth } = await supabase.auth.getUser();
			if (!auth.user) throw new Error("Please sign in first");
			const { data, error } = await bookingsTable().select("*").eq("user_id", auth.user.id).order("created_at", { ascending: false });
			if (error) throw new Error(error.message);
			return data ?? [];
		}
	});
	const eligible = (0, import_react.useMemo)(() => (query.data ?? []).filter(canCancel), [query.data]);
	const selected = eligible.find((b) => b.id === selectedId) ?? null;
	const cancel = useMutation({
		mutationFn: async (input) => {
			const { data: auth } = await supabase.auth.getUser();
			if (!auth.user) throw new Error("Please sign in first");
			const cancelledAt = (/* @__PURE__ */ new Date()).toISOString();
			const { data, error } = await bookingsTable().update({
				status: "cancelled",
				cancellation_reason: input.reason,
				cancellation_notes: input.notes.trim() || null,
				cancelled_at: cancelledAt,
				refund_status: "not_applicable",
				refund_amount: 0
			}).eq("id", input.b.id).eq("user_id", auth.user.id).in("status", ["pending", "confirmed"]).select("id");
			if (error) throw new Error(error.message);
			if (!data || data.length === 0) throw new Error("This booking was already cancelled or can no longer be cancelled.");
			return {
				id: input.b.id,
				title: titleOf(input.b),
				ref: text(input.b.booking_ref),
				reason: input.reason,
				notes: input.notes.trim(),
				cancelledAt
			};
		},
		onSuccess: async (result) => {
			setDone(result);
			setConfirming(false);
			setSelectedId(null);
			setReason("");
			setNotes("");
			await queryClient.invalidateQueries({ queryKey: ["bookings-cancel"] });
			await queryClient.invalidateQueries({ queryKey: ["bookings"] });
		},
		onError: (e) => {
			setConfirming(false);
			toast.error(e.message);
			queryClient.invalidateQueries({ queryKey: ["bookings-cancel"] });
		}
	});
	function goToConfirm() {
		if (!reason) {
			toast.error("Please select a reason for cancelling.");
			return;
		}
		if (reason === "Other" && !notes.trim()) {
			toast.error("Please explain your reason.");
			return;
		}
		setConfirming(true);
	}
	if (done) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mx-auto max-w-xl space-y-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
			className: "shadow-card",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
				className: "space-y-4 pt-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 text-primary",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-6" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-2xl font-semibold tracking-tight",
							children: "Booking cancelled"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Your booking has been successfully cancelled." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
								label: "Booking",
								value: done.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
								label: "Booking ID",
								value: done.ref ?? done.id
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
								label: "Cancelled on",
								value: new Date(done.cancelledAt).toLocaleString()
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
								label: "Reason",
								value: done.reason
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
								label: "Your note",
								value: done.notes || null
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl bg-muted/60 p-3 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-medium",
							children: "Refund status"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-muted-foreground",
							children: "No refund is due. This is a demo booking, and no payment was taken or processed. If you paid a real provider separately, contact them for refund details."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/bookings",
								children: "Go to My bookings"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							onClick: () => setDone(null),
							children: "Cancel another booking"
						})]
					})
				]
			})
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-end justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-3xl font-semibold tracking-tight",
					children: "Cancel a booking"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-muted-foreground",
					children: "Select a booking, tell us why, and confirm. Only pending or confirmed bookings are listed."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					variant: "outline",
					size: "sm",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/bookings",
						children: "Back to bookings"
					})
				})]
			}),
			query.isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-4 sm:grid-cols-2",
				children: [0, 1].map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-44 w-full rounded-2xl" }, i))
			}) : query.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-destructive",
				children: ["Couldn't load bookings: ", query.error.message]
			}) : eligible.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				className: "shadow-card",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
					className: "pt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted-foreground",
						children: "You have no bookings that can be cancelled. Already cancelled bookings are in My bookings."
					})
				})
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-6 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg font-semibold",
						children: "1. Choose a booking"
					}), eligible.map((b) => {
						const active = b.id === selectedId;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setSelectedId(b.id),
							className: `w-full rounded-2xl border p-4 text-left transition-colors ${active ? "border-primary bg-accent" : "border-border hover:bg-accent/50"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mb-2 flex justify-end",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
									variant: "secondary",
									children: statusOf(b)
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookingSummary, { b })]
						}, b.id);
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg font-semibold",
						children: "2. Reason for cancelling"
					}), !selected ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
						className: "shadow-card",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
							className: "pt-6",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-muted-foreground",
								children: "Select a booking on the left to continue."
							})
						})
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
						className: "shadow-card",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
							className: "space-y-4 pt-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-medium",
									children: "Why are you cancelling? (required)"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-2",
									children: REASONS.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "flex cursor-pointer items-center gap-2 text-sm",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "radio",
											name: "cancel-reason",
											checked: reason === r,
											onChange: () => setReason(r),
											className: "size-4 accent-current"
										}), r]
									}, r))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									value: notes,
									onChange: (e) => setNotes(e.target.value),
									maxLength: 500,
									rows: 4,
									placeholder: reason === "Other" ? "Please explain your reason (required)" : "Tell us more in your own words (optional)",
									className: "w-full rounded-lg border border-border bg-background p-2 text-sm"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "destructive",
									onClick: goToConfirm,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ban, { className: "mr-2 size-4" }), "Cancel booking"]
								})
							]
						})
					})]
				})]
			}),
			confirming && selected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4",
				role: "dialog",
				"aria-modal": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-h-[90vh] w-full max-w-lg space-y-4 overflow-y-auto rounded-2xl border border-border bg-background p-6 shadow-card",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-xl font-semibold",
							children: "Confirm cancellation"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookingSummary, { b: selected }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
								label: "Reason",
								value: reason
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
								label: "Your note",
								value: notes.trim() || null
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl bg-muted/60 p-3 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-medium",
								children: "Cancellation charges:"
							}), " none calculated. No payment was taken for this demo booking."] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-medium",
								children: "Estimated refund:"
							}), " not applicable. If you paid a real provider separately, contact them for refund details."] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "destructive",
								disabled: cancel.isPending,
								onClick: () => cancel.mutate({
									b: selected,
									reason,
									notes
								}),
								children: [cancel.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "mr-2 size-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ban, { className: "mr-2 size-4" }), "Confirm Cancellation"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								disabled: cancel.isPending,
								onClick: () => setConfirming(false),
								children: "Go Back"
							})]
						})
					]
				})
			})
		]
	});
}
//#endregion
export { CancelBookingPage as component };
