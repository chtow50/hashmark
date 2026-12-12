import { t as stats_2026_default } from "./stats_2026-B9pB8eiZ.mjs";
import { t as five_factors_2026_default } from "./five_factors_2026-BIUdvL0j.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/sim-hub.server-ChQsrO5A.js
/** Server only: per-team season stats for the simulations hub from the committed CFBD/box files. */
var num = (v) => typeof v === "number" && Number.isFinite(v) ? v : null;
function simStats() {
	const st = stats_2026_default;
	const ff = five_factors_2026_default;
	const ffBy = new Map(ff.teams.map((t) => [t.slug, t]));
	const rows = {};
	for (const t of st.teams) {
		const f = ffBy.get(t.slug);
		const g = num(t.g);
		const tom = num(t.tom);
		rows[t.slug] = {
			epa: num(t.epa),
			oepa: num(t.oepa),
			sr: num(t.sr),
			osr: num(t.osr),
			xpl: num(t.xpl),
			oxpl: num(t.oxpl),
			ppg: num(t.ppg),
			oppg: num(t.oppg),
			fp: num(f?.all.off.fp),
			ofp: num(f?.all.def.fp),
			ppo: num(f?.all.off.ppo),
			oppo: num(f?.all.def.ppo),
			tomPg: g && tom != null ? tom / g : null
		};
	}
	return {
		asOf: st.meta.as_of,
		ffThrough: ff.meta.through,
		rows
	};
}
//#endregion
export { simStats };
