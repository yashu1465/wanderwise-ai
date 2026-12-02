import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { _ as useNavigate, g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { v as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { i as objectType, o as stringType } from "../_libs/zod.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { t as Button } from "./button-Bq5vK6RO.mjs";
import { a as CardTitle, i as CardHeader, n as CardContent, r as CardDescription, t as Card } from "./card-CtX3ithx.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { t as supabase } from "./client-BMSN-yRO.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { C as LoaderCircle, D as Eye, O as EyeOff, a as TriangleAlert, l as Sparkles } from "../_libs/lucide-react.mjs";
import { i as Route$16 } from "./router-DUd2ZXH1.mjs";
import { n as AlertDescription, t as Alert } from "./alert-CX7GK8Td.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { n as TabsList, r as TabsTrigger, t as Tabs } from "./tabs-Cc1SNP8P.mjs";
import { t as createLovableAuth } from "../_libs/lovable.dev__cloud-auth-js.mjs";
import processModule from "node:process";
//#region node_modules/.nitro/vite/services/ssr/assets/auth-DComJFyo.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var lovableAuth = createLovableAuth();
var lovable = { auth: { signInWithOAuth: async (provider, opts) => {
	const result = await lovableAuth.signInWithOAuth(provider, {
		redirect_uri: opts?.redirect_uri ?? (typeof window !== "undefined" ? window.location.origin : ""),
		extraParams: { ...opts?.extraParams }
	});
	if (result.redirected) return result;
	if (result.error) return result;
	try {
		await supabase.auth.setSession(result.tokens);
	} catch (e) {
		return { error: e instanceof Error ? e : new Error(String(e)) };
	}
	return result;
} } };
var loginSchema = objectType({
	email: stringType().trim().min(1, "Email is required").email("Enter a valid email address"),
	password: stringType().min(1, "Password is required")
});
var signupSchema = objectType({
	fullName: stringType().trim().min(2, "Full name must be at least 2 characters").max(80, "Full name is too long"),
	email: stringType().trim().min(1, "Email is required").email("Enter a valid email address").max(255),
	password: stringType().min(6, "Password must be at least 6 characters").max(72, "Password is too long"),
	confirmPassword: stringType().min(1, "Please confirm your password")
}).refine((data) => data.password === data.confirmPassword, {
	message: "Passwords do not match",
	path: ["confirmPassword"]
});
function isNetworkError(message) {
	const lower = message.toLowerCase();
	return lower.includes("failed to fetch") || lower.includes("fetch failed") || lower.includes("load failed") || lower.includes("network request failed") || lower.includes("networkerror") || lower.includes("net::err") || lower.includes("err_internet") || lower.includes("unable to connect");
}
function getSupabaseUrl() {
	const clientUrl = {
		"BASE_URL": "/",
		"DEV": false,
		"MODE": "production",
		"PROD": true,
		"SSR": true,
		"TSS_DEV_SERVER": "false",
		"TSS_DEV_SSR_STYLES_BASEPATH": "/",
		"TSS_DEV_SSR_STYLES_ENABLED": "true",
		"TSS_DISABLE_CSRF_MIDDLEWARE_WARNING": "false",
		"TSS_INLINE_CSS_ENABLED": "false",
		"TSS_ROUTER_BASEPATH": "",
		"TSS_SERVER_FN_BASE": "/_serverFn/",
		"VITE_SUPABASE_PROJECT_ID": "vhwwpynhubxukjnjhy",
		"VITE_SUPABASE_PUBLISHABLE_KEY": "sb_publishable_NhdO1y4pJ2h0HSPr0Yss6A_8Uhys7zX",
		"VITE_SUPABASE_URL": "https://vhvwvpynhubxukjnjnhy.supabase.co"
	}["VITE_SUPABASE_URL"];
	const serverUrl = typeof processModule !== "undefined" ? processModule.env["SUPABASE_URL"] : void 0;
	return clientUrl || serverUrl || "";
}
function friendlyAuthError(message, mode) {
	const lower = message.toLowerCase();
	if (mode === "login" && lower.includes("invalid login credentials")) return "The email or password you entered is incorrect. Please try again.";
	if (lower.includes("email not confirmed")) return "Please confirm your email before logging in — check your inbox for the confirmation link.";
	if (mode === "signup" && (lower.includes("already registered") || lower.includes("already exists"))) return "An account with this email already exists. Try logging in instead.";
	if (isNetworkError(message)) return "We couldn't reach the server. Check your internet connection and try again — and make sure your Supabase project URL is configured correctly.";
	if (lower.includes("rate limit")) return "Too many attempts. Please wait a moment and try again.";
	return message;
}
function AuthPage() {
	const { mode } = Route$16.useSearch();
	const navigate = useNavigate();
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [confirmPassword, setConfirmPassword] = (0, import_react.useState)("");
	const [fullName, setFullName] = (0, import_react.useState)("");
	const [showPassword, setShowPassword] = (0, import_react.useState)(false);
	const [showConfirmPassword, setShowConfirmPassword] = (0, import_react.useState)(false);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [fieldErrors, setFieldErrors] = (0, import_react.useState)({});
	const [formError, setFormError] = (0, import_react.useState)(null);
	const [serverReachable, setServerReachable] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		supabase.auth.getSession().then(({ data }) => {
			if (data.session) navigate({
				to: "/dashboard",
				replace: true
			});
		});
	}, [navigate]);
	(0, import_react.useEffect)(() => {
		const base = getSupabaseUrl();
		if (!base) return;
		let cancelled = false;
		fetch(`${base}/auth/v1/health`, {
			method: "GET",
			cache: "no-store"
		}).then(() => {
			if (!cancelled) setServerReachable(true);
		}).catch(() => {
			if (!cancelled) setServerReachable(false);
		});
		return () => {
			cancelled = true;
		};
	}, []);
	(0, import_react.useEffect)(() => {
		setFieldErrors({});
		setFormError(null);
		setPassword("");
		setConfirmPassword("");
		setShowPassword(false);
		setShowConfirmPassword(false);
	}, [mode]);
	async function submit(e) {
		e.preventDefault();
		setFormError(null);
		if (mode === "signup") {
			const parsed = signupSchema.safeParse({
				fullName,
				email,
				password,
				confirmPassword
			});
			if (!parsed.success) {
				const errors = {};
				for (const issue of parsed.error.issues) {
					const key = issue.path[0];
					if (!errors[key]) errors[key] = issue.message;
				}
				setFieldErrors(errors);
				return;
			}
			setFieldErrors({});
			setBusy(true);
			try {
				const { data, error } = await supabase.auth.signUp({
					email: parsed.data.email,
					password: parsed.data.password,
					options: {
						emailRedirectTo: window.location.origin,
						data: { full_name: parsed.data.fullName }
					}
				});
				if (error) throw error;
				if (data.session) {
					await supabase.auth.signOut();
					toast.success("Account created! Please log in with your new password.");
				} else if (data.user) toast.success("Account created! We've sent a confirmation link to your email — check your inbox, then log in.");
				else toast.success("Account created! Please log in with your new password.");
				setPassword("");
				setConfirmPassword("");
				navigate({
					to: "/auth",
					search: { mode: "login" }
				});
			} catch (err) {
				const message = err instanceof Error ? err.message : "Could not create your account.";
				setFormError(friendlyAuthError(message, "signup"));
			} finally {
				setBusy(false);
			}
			return;
		}
		const parsed = loginSchema.safeParse({
			email,
			password
		});
		if (!parsed.success) {
			const errors = {};
			for (const issue of parsed.error.issues) {
				const key = issue.path[0];
				if (!errors[key]) errors[key] = issue.message;
			}
			setFieldErrors(errors);
			return;
		}
		setFieldErrors({});
		setBusy(true);
		try {
			const { error } = await supabase.auth.signInWithPassword({
				email: parsed.data.email,
				password: parsed.data.password
			});
			if (error) throw error;
			toast.success("Welcome back!");
			navigate({
				to: "/dashboard",
				replace: true
			});
		} catch (err) {
			const message = err instanceof Error ? err.message : "Authentication failed";
			setFormError(friendlyAuthError(message, "login"));
		} finally {
			setBusy(false);
		}
	}
	async function google() {
		setBusy(true);
		setFormError(null);
		const result = await lovable.auth.signInWithOAuth("google", { redirect_uri: window.location.origin });
		if (result.error) {
			setBusy(false);
			toast.error("Google sign-in failed. Please try again.");
			return;
		}
		if (result.redirected) return;
		navigate({
			to: "/dashboard",
			replace: true
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid min-h-screen lg:grid-cols-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "gradient-hero hidden flex-col justify-between p-12 text-primary-foreground lg:flex",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/",
					className: "flex items-center gap-2 text-lg font-semibold",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "flex size-9 items-center justify-center rounded-xl bg-primary-foreground/15",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-4" })
					}), "Voyagr"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "max-w-md text-4xl font-semibold tracking-tight",
					children: "Your next trip, planned before your coffee goes cold."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 max-w-md text-primary-foreground/85",
					children: "AI itineraries, live options, bookings and budgets — all in a single dashboard."
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-primary-foreground/70",
					children: "Trusted by travellers across 40+ cities."
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex items-center justify-center p-6",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "w-full max-w-md shadow-card",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
					className: "text-2xl",
					children: mode === "signup" ? "Create your account" : "Welcome back"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: mode === "signup" ? "Start planning smarter trips in under a minute." : "Log in to pick up where you left off." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
					className: "space-y-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tabs, {
							value: mode,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, {
								className: "w-full",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
									value: "login",
									asChild: true,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/auth",
										search: { mode: "login" },
										children: "Log in"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
									value: "signup",
									asChild: true,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/auth",
										search: { mode: "signup" },
										children: "Sign up"
									})
								})]
							})
						}),
						serverReachable === false && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Alert, {
							variant: "destructive",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDescription, { children: [
								"Can't reach your Supabase server at",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "break-all font-mono",
									children: getSupabaseUrl() || "unknown"
								}),
								". Check the SUPABASE_URL / VITE_SUPABASE_URL values in your .env file, then refresh."
							] })]
						}),
						formError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Alert, {
							variant: "destructive",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDescription, { children: formError })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: submit,
							noValidate: true,
							className: "space-y-4",
							children: [
								mode === "signup" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "name",
											children: "Full name"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "name",
											value: fullName,
											maxLength: 80,
											"aria-invalid": !!fieldErrors.fullName,
											className: cn(fieldErrors.fullName && "border-destructive focus-visible:ring-destructive"),
											onChange: (e) => {
												setFullName(e.target.value);
												if (fieldErrors.fullName) setFieldErrors((prev) => {
													const next = { ...prev };
													delete next.fullName;
													return next;
												});
											},
											placeholder: "Ananya Rao"
										}),
										fieldErrors.fullName && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-destructive",
											children: fieldErrors.fullName
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "email",
											children: "Email"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "email",
											type: "email",
											autoComplete: "email",
											value: email,
											maxLength: 255,
											"aria-invalid": !!fieldErrors.email,
											className: cn(fieldErrors.email && "border-destructive focus-visible:ring-destructive"),
											onChange: (e) => {
												setEmail(e.target.value);
												if (fieldErrors.email) setFieldErrors((prev) => {
													const next = { ...prev };
													delete next.email;
													return next;
												});
											},
											placeholder: "you@example.com"
										}),
										fieldErrors.email && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-destructive",
											children: fieldErrors.email
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "password",
											children: "Password"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: "password",
												type: showPassword ? "text" : "password",
												autoComplete: mode === "signup" ? "new-password" : "current-password",
												value: password,
												maxLength: 72,
												"aria-invalid": !!fieldErrors.password,
												className: cn("pr-10", fieldErrors.password && "border-destructive focus-visible:ring-destructive"),
												onChange: (e) => {
													setPassword(e.target.value);
													if (fieldErrors.password) setFieldErrors((prev) => {
														const next = { ...prev };
														delete next.password;
														return next;
													});
												},
												placeholder: "••••••••"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												tabIndex: -1,
												onClick: () => setShowPassword((v) => !v),
												className: "absolute inset-y-0 right-0 flex items-center px-3 text-muted-foreground hover:text-foreground",
												"aria-label": showPassword ? "Hide password" : "Show password",
												children: showPassword ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "size-4" })
											})]
										}),
										fieldErrors.password && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-destructive",
											children: fieldErrors.password
										})
									]
								}),
								mode === "signup" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "confirm-password",
											children: "Confirm password"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: "confirm-password",
												type: showConfirmPassword ? "text" : "password",
												autoComplete: "new-password",
												value: confirmPassword,
												maxLength: 72,
												"aria-invalid": !!fieldErrors.confirmPassword,
												className: cn("pr-10", fieldErrors.confirmPassword && "border-destructive focus-visible:ring-destructive"),
												onChange: (e) => {
													setConfirmPassword(e.target.value);
													if (fieldErrors.confirmPassword) setFieldErrors((prev) => {
														const next = { ...prev };
														delete next.confirmPassword;
														return next;
													});
												},
												placeholder: "••••••••"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												tabIndex: -1,
												onClick: () => setShowConfirmPassword((v) => !v),
												className: "absolute inset-y-0 right-0 flex items-center px-3 text-muted-foreground hover:text-foreground",
												"aria-label": showConfirmPassword ? "Hide password" : "Show password",
												children: showConfirmPassword ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "size-4" })
											})]
										}),
										fieldErrors.confirmPassword && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-destructive",
											children: fieldErrors.confirmPassword
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									type: "submit",
									className: "w-full",
									disabled: busy,
									children: [busy && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "mr-2 size-4 animate-spin" }), mode === "signup" ? "Create account" : "Log in"]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 text-xs text-muted-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-px flex-1 bg-border" }),
								" or",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-px flex-1 bg-border" })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							className: "w-full",
							onClick: () => void google(),
							disabled: busy,
							children: "Continue with Google"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-center text-xs text-muted-foreground",
							children: mode === "signup" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								"Already have an account?",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/auth",
									search: { mode: "login" },
									className: "font-medium hover:text-foreground",
									children: "Log in"
								})
							] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								"Don't have an account?",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/auth",
									search: { mode: "signup" },
									className: "font-medium hover:text-foreground",
									children: "Create one"
								})
							] })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-center text-xs text-muted-foreground",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/",
								className: "hover:text-foreground",
								children: "Back to home"
							})
						})
					]
				})]
			})
		})]
	});
}
//#endregion
export { AuthPage as component };
