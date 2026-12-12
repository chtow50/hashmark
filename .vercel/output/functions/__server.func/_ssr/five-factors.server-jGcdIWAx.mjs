import { t as stats_2026_default } from "./stats_2026-B9pB8eiZ.mjs";
import { t as five_factors_2026_default } from "./five_factors_2026-BIUdvL0j.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/five-factors.server-jGcdIWAx.js
/** Server only: joins data/five_factors_2026.json (CFBD) with team info and the official-box turnover margin. */
function fiveFactorsBoard(teams) {
	const ff = five_factors_2026_default;
	const info = new Map(teams.map((t) => [t.slug, t]));
	const box = new Map(stats_2026_default.teams.map((t) => [t.slug, t]));
	const rows = ff.teams.map((t) => {
		const i = info.get(t.slug);
		const b = box.get(t.slug);
		return {
			slug: t.slug,
			name: i?.name ?? t.slug,
			shortName: i?.shortName ?? t.slug,
			conference: i?.conference ?? "",
			color: i?.colorPrimary ?? "#888888",
			w: i?.seasonWins ?? 0,
			l: i?.seasonLosses ?? 0,
			hxRank: i?.hxRank ?? null,
			g: Number(b?.g ?? 0),
			tom: b?.tom == null ? null : Number(b.tom),
			all: t.all,
			nogt: t.nogt
		};
	});
	return {
		source: ff.meta.source,
		through: ff.meta.through,
		rows
	};
}
//#endregion
export { fiveFactorsBoard };
