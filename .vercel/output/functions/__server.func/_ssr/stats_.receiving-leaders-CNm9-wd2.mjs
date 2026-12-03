import { w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { o as Route$3 } from "./router-C8BtE-If.mjs";
import { t as PosLeadersBoard } from "./player-leaders-board-DEAphF16.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/stats_.receiving-leaders-CNm9-wd2.js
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
