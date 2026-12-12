import { w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as POS, i as Route$2 } from "./router-BhXHINCL.mjs";
import { t as PosLeadersBoard } from "./player-leaders-board-CDDLOCzm.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/stats_.rushing-leaders-Dc-_nV4y.js
var import_jsx_runtime = require_jsx_runtime();
function RushingLeadersPage() {
	const { asOf, rows } = Route$2.useLoaderData();
	const search = Route$2.useSearch();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PosLeadersBoard, {
		pos: POS,
		asOf,
		base: rows,
		search
	});
}
//#endregion
export { RushingLeadersPage as component };
