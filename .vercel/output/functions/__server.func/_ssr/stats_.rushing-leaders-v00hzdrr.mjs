import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { a as POS, i as Route$2 } from "./router-Nv__6BPO.mjs";
import { t as PosLeadersBoard } from "./player-leaders-board-CjnCk_DH.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/stats_.rushing-leaders-v00hzdrr.js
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
