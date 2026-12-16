import { w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { o as Route$3 } from "./router-q3s1KOvw.mjs";
import { t as PosLeadersBoard } from "./player-leaders-board-2WEW1Mxm.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/stats_.receiving-leaders-BqdyT17W.js
var import_jsx_runtime = require_jsx_runtime();
function ReceivingLeadersPage() {
	const { asOf, rows } = Route$3.useLoaderData();
	const search = Route$3.useSearch();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PosLeadersBoard, {
		pos: "rec",
		asOf,
		base: rows,
		search
	});
}
//#endregion
export { ReceivingLeadersPage as component };
