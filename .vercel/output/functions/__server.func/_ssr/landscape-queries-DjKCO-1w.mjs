import { t as createServerFn } from "./ssr.mjs";
import { t as createServerRpc } from "./createServerRpc-A6pJPYTF.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/landscape-queries-DjKCO-1w.js
/** FBS Landscape payload: every FBS team's real unit stats, HX rank/rating and schedule played. Data files stay server-side. */
var getLandscape_createServerFn_handler = createServerRpc({
	id: "60e35b2ffd644ddb2e83807be9a0fb1d04e3409a5ee71a6e5f49ce16c53bbcd1",
	name: "getLandscape",
	filename: "src/lib/cfb/landscape-queries.ts"
}, (opts) => getLandscape.__executeServer(opts));
var getLandscape = createServerFn({ method: "GET" }).handler(getLandscape_createServerFn_handler, async () => {
	const { listTeams } = await import("./queries-ChGqa3hy.mjs").then((n) => n.u);
	const { getSorBoard } = await import("./sor-queries-DKpR5S31.mjs").then((n) => n.n);
	const [teams, sor] = await Promise.all([listTeams(), getSorBoard()]);
	const { landscapeRows } = await import("./landscape.server-3xy6uWcp.mjs");
	return landscapeRows(teams, new Map(sor.rows.map((r) => [r.slug, r.sosPlayed])));
});
//#endregion
export { getLandscape_createServerFn_handler };
