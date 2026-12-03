/** Server only: reads data/player_games_2026.json, data/stats_2026.json and data/game_keys_2026.json. Imported dynamically from server functions. */
import pgRaw from "../../../data/player_games_2026.json" with { type: "json" };
import statsRaw from "../../../data/stats_2026.json" with { type: "json" };
import keysRaw from "../../../data/game_keys_2026.json" with { type: "json" };
import { gameKey } from "./game-key.ts";
import { boxCheck, buildGameLog, sparkOf, type BoxCheck, type GameLog, type PlayerGamesFile, type TeamGame } from "./player-games.ts";
import type { PosBoard } from "./player-leaders.ts";

const file = pgRaw as unknown as PlayerGamesFile;
const stats = statsRaw as unknown as Record<PosBoard, { name: string; slug: string; att?: number; rec?: number; yds: number; td: number }[]>;
const finals = new Set((keysRaw as unknown as { keys: string[] }).keys);

export const playerGamesMeta = () => file.meta;

const slugOf = (key: string) => key.slice(key.lastIndexOf("|") + 1);
const nameOf = (key: string) => key.slice(0, key.lastIndexOf("|"));

/** Official season line (cfbstats) for a board key `name|slug`. */
function officialRow(pos: PosBoard, key: string) {
  const r = stats[pos].find((x) => `${x.name}|${x.slug}` === key);
  return r ? { vol: (pos === "rush" ? r.att : r.rec) ?? 0, yds: r.yds, td: r.td } : null;
}

/** Yards-by-game plus the box-vs-official check for every matched player on a board, keyed like PosBase.key. */
export function sparks(pos: PosBoard): Map<string, { spark: (number | null)[]; check: BoxCheck }> {
  const out = new Map<string, { spark: (number | null)[]; check: BoxCheck }>();
  for (const [key, p] of Object.entries(file[pos])) {
    const official = officialRow(pos, key);
    if (!official) continue;
    const lines = Object.values(p.lines);
    const box = { vol: lines.reduce((s, l) => s + l[0], 0), yds: lines.reduce((s, l) => s + l[1], 0), td: lines.reduce((s, l) => s + l[2], 0) };
    out.set(key, { spark: sparkOf(file.schedule[slugOf(key)] ?? [], p.lines), check: boxCheck(box, official) });
  }
  return out;
}

/** /games/<key> for a team game when it is a known FINAL (either orientation, since neutral-site home sides can differ). */
const keyOf = (slug: string) => (g: TeamGame) => {
  if (!g.opp) return null;
  return [gameKey(g.date, g.opp, slug), gameKey(g.date, slug, g.opp)].find((x) => finals.has(x)) ?? null;
};

/** Full game log for one player, or null when the player has no matched game boxes. */
export function playerGameLog(pos: PosBoard, key: string, teamShort: (slug: string | null, name: string) => string): GameLog | null {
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
    keyOf: keyOf(slug),
  });
}
