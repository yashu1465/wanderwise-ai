import { v as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Button } from "./button-Bq5vK6RO.mjs";
import { c as Sun, m as Moon } from "../_libs/lucide-react.mjs";
import { a as useTheme } from "./router-DUd2ZXH1.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/theme-toggle-BlUdLw4F.js
var import_jsx_runtime = require_jsx_runtime();
function ThemeToggle() {
	const { theme, toggle } = useTheme();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
		variant: "ghost",
		size: "icon",
		onClick: toggle,
		"aria-label": "Toggle dark mode",
		children: theme === "dark" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "size-4" })
	});
}
//#endregion
export { ThemeToggle as t };
