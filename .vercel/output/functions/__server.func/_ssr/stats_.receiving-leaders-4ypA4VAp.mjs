import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { o as Route$3 } from "./router-Nv__6BPO.mjs";
import { t as PosLeadersBoard } from "./player-leaders-board-CjnCk_DH.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/stats_.receiving-leaders-4ypA4VAp.js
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
