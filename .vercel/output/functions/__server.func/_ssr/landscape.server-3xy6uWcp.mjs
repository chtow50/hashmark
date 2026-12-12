import { t as stats_2026_default } from "./stats_2026-B9pB8eiZ.mjs";
import { t as five_factors_2026_default } from "./five_factors_2026-BIUdvL0j.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/landscape.server-3xy6uWcp.js
/** Server only: joins data/stats_2026.json and data/five_factors_2026.json with the HX board and SOR board. */
var STAT_KEYS = [
	"epa",
	"oepa",
	"sr",
	"osr",
	"xpl",
	"oxpl",
	"ly",
	"oly",
	"hav",
	"ohav",
	"ppg",
	"oppg"
];
var num = (v) => typeof v === "number" && Number.isFinite(v) ? v : null;
function landscapeRows(teams, sos) {
	const stats = stats_2026_default;
	const ff = five_factors_2026_default;
	const statBy = new Map(stats.teams.map((t) => [String(t.slug), t]));
	const ffBy = new Map(ff.teams.map((t) => [t.slug, t]));
	const rows = teams.filter((t) => statBy.has(t.slug)).map((t) => {
		const s = statBy.get(t.slug);
		const f = ffBy.get(t.slug);
		const v = {};
		for (const k of STAT_KEYS) v[k] = num(s[k]);
		v.ppoOff = num(f?.all.off.ppo);
		v.ppoDef = num(f?.all.def.ppo);
		v.fpOff = num(f?.all.off.fp);
		v.fpDef = num(f?.all.def.fp);
		return {
			slug: t.slug,
			name: t.name,
			shortName: t.shortName,
			conference: t.conference,
			color: t.colorPrimary,
			w: t.seasonWins,
			l: t.seasonLosses,
			hxRank: t.hxRank,
			hxRating: t.hxRating,
			apRank: t.apRank ?? null,
			cfpRank: t.cfpRank ?? null,
			sosPlayed: sos.get(t.slug) ?? null,
			v
		};
	});
	return {
		asOf: stats.meta.as_of,
		ffThrough: ff.meta.through,
		rows
	};
}
//#endregion
export { landscapeRows };
