/**
 * Game-by-game rushing and receiving lines for the rusher / receiver leaderboards (client-safe; no data
 * import). Built by scripts/build-player-games.mjs from CFBD /games/players box lines (ESPN box). The season
 * numbers on the boards stay the official box (cfbstats); game boxes can differ by a few yards, and the
 * game log says so whenever they do.
 */
import type { PosBoard } from "./player-leaders.ts";

/** One team game through the stats date, from the team's side. */
export type TeamGame = {
  gid: number;
  w: number;
  date: string;
  opp: string | null;
  opp_name: string;
  ha: "H" | "A" | "N";
  pf: number;
  pa: number;
};
/** Box line per game id: [carries or receptions, yards, TDs]. */
export type BoxLine = [number, number, number];
export type PlayerGamesFile = {
  meta: {
    as_of: string;
    source: string;
    season_source: string;
    matched: Record<PosBoard, string>;
    no_box: string[];
  };
  schedule: Record<string, TeamGame[]>;
  rush: Record<string, { id: string; box_name: string; lines: Record<string, BoxLine> }>;
  rec: Record<string, { id: string; box_name: string; lines: Record<string, BoxLine> }>;
};

/**
 * Yards in each of the team's games, in kickoff order. `null` = no line in that game's box (the player
 * had no carry / catch recorded, or did not play). `undefined` never appears.
 */
export function sparkOf(schedule: TeamGame[], lines: Record<string, BoxLine>): (number | null)[] {
  return schedule.map((g) => lines[String(g.gid)]?.[1] ?? null);
}

export type GameLogRow = {
  w: number;
  date: string;
  oppSlug: string | null;
  opp: string;
  ha: "H" | "A" | "N";
  result: string;
  gameKey: string | null;
  /** null = no line in this game's box. */
  vol: number | null;
  yds: number | null;
  td: number | null;
};
export type GameLog = {
  pos: PosBoard;
  name: string;
  slug: string;
  asOf: string;
  rows: GameLogRow[];
  /** Sums of the game boxes. */
  box: { vol: number; yds: number; td: number; games: number };
  /** Official season line from the board (cfbstats). */
  official: { vol: number; yds: number; td: number };
};

export function buildGameLog(args: {
  pos: PosBoard;
  name: string;
  slug: string;
  asOf: string;
  schedule: TeamGame[];
  lines: Record<string, BoxLine>;
  official: { vol: number; yds: number; td: number };
  oppLabel: (slug: string | null, name: string) => string;
  keyOf: (g: TeamGame) => string | null;
}): GameLog {
  const rows: GameLogRow[] = args.schedule.map((g) => {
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
      td: l ? l[2] : null,
    };
  });
  const sum = (k: "vol" | "yds" | "td") => rows.reduce((s, r) => s + (r[k] ?? 0), 0);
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
      games: rows.filter((r) => r.vol != null).length,
    },
    official: args.official,
  };
}

/** True when the game boxes add up to the official season line exactly. */
export const boxMatchesOfficial = (log: Pick<GameLog, "box" | "official">): boolean =>
  log.box.vol === log.official.vol && log.box.yds === log.official.yds && log.box.td === log.official.td;

export type BoxCheck = "exact" | "near" | "off";
/**
 * How the game boxes reconcile with the official season line: exact; near (within max(10 yds, 3%), 2 carries
 * or catches, same TDs: ordinary stat corrections); or off (the box scores and the official stats credit a game differently).
 */
export function boxCheck(box: { vol: number; yds: number; td: number }, official: { vol: number; yds: number; td: number }): BoxCheck {
  const dy = Math.abs(box.yds - official.yds);
  const dv = Math.abs(box.vol - official.vol);
  if (!dy && !dv && box.td === official.td) return "exact";
  return dy <= Math.max(10, 0.03 * Math.abs(official.yds)) && dv <= 2 && box.td === official.td ? "near" : "off";
}

/** Fixed sparkline scale so rows compare on the same axis; bigger games are capped and marked. */
export const SPARK_CAP = 200;
