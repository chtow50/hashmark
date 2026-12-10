import { n as gameKey } from "./game-key-MogMlpsX.mjs";
import { t as stats_2026_default } from "./stats_2026-B9pB8eiZ.mjs";
import { n as player_games_2026_default, t as game_keys_2026_default } from "./game_keys_2026-CaHZYH58.mjs";
import { n as buildGameLog, r as sparkOf, t as boxCheck } from "./player-games-DTHcaI77.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/player-games.server-oJfUihh8.js
/** Server only: reads data/player_games_2026.json, data/stats_2026.json and data/game_keys_2026.json. Imported dynamically from server functions. */
var file = player_games_2026_default;
var stats = stats_2026_default;
var finals = new Set(game_keys_2026_default.keys);
var slugOf = (key) => key.slice(key.lastIndexOf("|") + 1);
var nameOf = (key) => key.slice(0, key.lastIndexOf("|"));
/** Official season line (cfbstats) for a board key `name|slug`. */
function officialRow(pos, key) {
	const r = stats[pos].find((x) => `${x.name}|${x.slug}` === key);
	return r ? {
		vol: (pos === "rush" ? r.att : r.rec) ?? 0,
		yds: r.yds,
		td: r.td
	} : null;
}
/** Yards-by-game plus the box-vs-official check for every matched player on a board, keyed like PosBase.key. */
function sparks(pos) {
	const out = /* @__PURE__ */ new Map();
	for (const [key, p] of Object.entries(file[pos])) {
		const official = officialRow(pos, key);
		if (!official) continue;
		const lines = Object.values(p.lines);
		const box = {
			vol: lines.reduce((s, l) => s + l[0], 0),
			yds: lines.reduce((s, l) => s + l[1], 0),
			td: lines.reduce((s, l) => s + l[2], 0)
		};
		out.set(key, {
			spark: sparkOf(file.schedule[slugOf(key)] ?? [], p.lines),
			check: boxCheck(box, official)
		});
	}
	return out;
}
/** /games/<key> for a team game when it is a known FINAL (either orientation, since neutral-site home sides can differ). */
var keyOf = (slug) => (g) => {
	if (!g.opp) return null;
	return [gameKey(g.date, g.opp, slug), gameKey(g.date, slug, g.opp)].find((x) => finals.has(x)) ?? null;
};
/** Full game log for one player, or null when the player has no matched game boxes. */
function playerGameLog(pos, key, teamShort) {
	const p = file[pos][key];
	const official = officialRow(pos, key);
	if (!p || !official) return null;
	const slug = slugOf(key);
	return buildGameLog({
		pos,
		name: nameOf(key),
		slug,
		asOf: file.meta.as_of,
		schedule: file.schedule[slug] ?? [],
		lines: p.lines,
		official,
		oppLabel: teamShort,
		keyOf: keyOf(slug)
	});
}
//#endregion
export { playerGameLog, sparks };
