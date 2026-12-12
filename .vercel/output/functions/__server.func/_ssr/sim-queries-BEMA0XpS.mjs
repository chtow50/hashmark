import { t as createServerFn } from "./ssr.mjs";
import { t as createServerRpc } from "./createServerRpc-A6pJPYTF.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/sim-queries-BEMA0XpS.js
var getSimHub_createServerFn_handler = createServerRpc({
	id: "01ea1b10c9de247fcf77c9b5bd92cc4654c86d9778d74e2b1e2188e3eaba6b05",
	name: "getSimHub",
	filename: "src/lib/cfb/sim-queries.ts"
}, (opts) => getSimHub.__executeServer(opts));
var getSimHub = createServerFn({ method: "GET" }).handler(getSimHub_createServerFn_handler, async () => {
	const { listTeams } = await import("./queries-ChGqa3hy.mjs").then((n) => n.u);
	const teams = (await listTeams()).map((t) => ({
		slug: t.slug,
		name: t.name,
		shortName: t.shortName,
		conference: t.conference,
		color: t.colorPrimary,
		hxRating: t.hxRating,
		hxRank: t.hxRank,
		offenseRating: t.offenseRating,
		defenseRating: t.defenseRating,
		w: t.seasonWins,
		l: t.seasonLosses
	}));
	const { simStats } = await import("./sim-hub.server-ChQsrO5A.mjs");
	return {
		teams,
		stats: simStats()
	};
});
//#endregion
export { getSimHub_createServerFn_handler };
