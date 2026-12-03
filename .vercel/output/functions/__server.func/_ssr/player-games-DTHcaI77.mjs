//#region node_modules/.nitro/vite/services/ssr/assets/player-games-DTHcaI77.js
/**
* Yards in each of the team's games, in kickoff order. `null` = no line in that game's box (the player
* had no carry / catch recorded, or did not play). `undefined` never appears.
*/
function sparkOf(schedule, lines) {
	return schedule.map((g) => lines[String(g.gid)]?.[1] ?? null);
}
function buildGameLog(args) {
	const rows = args.schedule.map((g) => {
		const l = args.lines[String(g.gid)];
		return {
			w: g.w,
			date: g.date,
			oppSlug: g.opp,
			opp: args.oppLabel(g.opp, g.opp_name),
			ha: g.ha,
			result: `${g.pf > g.pa ? "W" : g.pf < g.pa ? "L" : "T"} ${g.pf}–${g.pa}`,
			gameKey: args.keyOf(g),
			vol: l ? l[0] : null,
			yds: l ? l[1] : null,
			td: l ? l[2] : null
		};
	});
	const sum = (k) => rows.reduce((s, r) => s + (r[k] ?? 0), 0);
	return {
		pos: args.pos,
		name: args.name,
		slug: args.slug,
		asOf: args.asOf,
		rows,
		box: {
			vol: sum("vol"),
			yds: sum("yds"),
			td: sum("td"),
			games: rows.filter((r) => r.vol != null).length
		},
		official: args.official
	};
}
/**
* How the game boxes reconcile with the official season line: exact; near (within max(10 yds, 3%), 2 carries
* or catches, same TDs: ordinary stat corrections); or off (the box scores and the official stats credit a game differently).
*/
function boxCheck(box, official) {
	const dy = Math.abs(box.yds - official.yds);
	const dv = Math.abs(box.vol - official.vol);
	if (!dy && !dv && box.td === official.td) return "exact";
	return dy <= Math.max(10, .03 * Math.abs(official.yds)) && dv <= 2 && box.td === official.td ? "near" : "off";
}
//#endregion
export { buildGameLog as n, sparkOf as r, boxCheck as t };
