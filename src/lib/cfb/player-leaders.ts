/**
 * Rusher and receiver stat leaderboards (client-safe; no data import). Same pattern as the QB
 * leaderboard: qualified FBS players from the /stats boards, sorted by one real stat, each column with
 * its FBS rank among the same position group. Nothing is blended: no player score, no second rating.
 * Team record and HX rank are context only.
 */
import { inLeaderScope, DEFAULT_LEADER_SCOPE, DEFAULT_LEADER_DIR, type LeaderDir, type LeaderScope } from "./qb-leaders.ts";
import { isQualified, metricOf, standing, type Metric, type StatRow } from "./stats.ts";

export const POS_BOARDS = ["rush", "rec"] as const;
export type PosBoard = (typeof POS_BOARDS)[number];

/** Columns per board, in display order. Any column can be the sort. */
export const POS_COLS = {
  rush: ["yds", "ypg", "att", "ypc", "td", "tepa", "epa", "use"],
  rec: ["yds", "ypg", "rec", "ypr", "td", "tepa", "epa", "use"],
} as const satisfies Record<PosBoard, readonly string[]>;
export type PosCol = (typeof POS_COLS)[PosBoard][number];

/** Default sort: official-box yards, which every qualified player has (EPA is blank for a few; see `posNotes`). */
export const DEFAULT_POS_SORT: Record<PosBoard, PosCol> = { rush: "yds", rec: "yds" };

/**
 * Position groups, from the position each player is listed at in the cfbstats box. Ranks are
 * computed inside the chosen group, so "FBS #3" on the TE view means third among qualified FBS TEs.
 */
export type PosGroup = { key: string; label: string; plural: string; test: (pos: string) => boolean };
const RB_LIKE = new Set(["RB", "FB", "SB"]);
export const POS_GROUPS: Record<PosBoard, PosGroup[]> = {
  rush: [
    { key: "rb", label: "Running backs", plural: "running backs", test: (p) => RB_LIKE.has(p) },
    { key: "qb", label: "QBs", plural: "QB rushers", test: (p) => p === "QB" },
    { key: "all", label: "All rushers", plural: "rushers", test: () => true },
  ],
  rec: [
    { key: "all", label: "All receivers", plural: "receivers", test: () => true },
    { key: "wr", label: "Wide receivers", plural: "wide receivers", test: (p) => p === "WR" },
    { key: "te", label: "Tight ends", plural: "tight ends", test: (p) => p === "TE" },
    { key: "rb", label: "Backs", plural: "backs", test: (p) => RB_LIKE.has(p) },
  ],
};
export const DEFAULT_POS_GROUP: Record<PosBoard, string> = { rush: "rb", rec: "all" };

export const posMetric = (pos: PosBoard, k: string): Metric => metricOf(pos, k)!;

export const parsePosSort = (pos: PosBoard, v: unknown): PosCol =>
  (POS_COLS[pos] as readonly string[]).includes(v as string) ? (v as PosCol) : DEFAULT_POS_SORT[pos];
export const parsePosGroup = (pos: PosBoard, v: unknown): string =>
  typeof v === "string" && POS_GROUPS[pos].some((g) => g.key === v.toLowerCase()) ? v.toLowerCase() : DEFAULT_POS_GROUP[pos];
export const posGroup = (pos: PosBoard, key: string): PosGroup => POS_GROUPS[pos].find((g) => g.key === key) ?? POS_GROUPS[pos][0];

export type PosSearch = { group?: string; scope?: LeaderScope; sort?: PosCol; dir?: LeaderDir };
/** Search object with defaults dropped, so each bare board URL stays canonical. */
export function posSearch(pos: PosBoard, group: string, scope: LeaderScope, sort: PosCol, dir: LeaderDir): PosSearch {
  const s: PosSearch = {};
  if (group !== DEFAULT_POS_GROUP[pos]) s.group = group;
  if (scope !== DEFAULT_LEADER_SCOPE) s.scope = scope;
  if (sort !== DEFAULT_POS_SORT[pos]) s.sort = sort;
  if (dir !== DEFAULT_LEADER_DIR) s.dir = dir;
  return s;
}

/** One qualified player as the server sends it: identity, volume, raw values, team context. */
export type PosBase = {
  key: string;
  name: string;
  pos: string;
  slug: string;
  team: string;
  conference: string;
  color: string;
  g: number;
  /** Qualifying volume: carries (rush) or receptions (rec). */
  vol: number;
  record: string | null;
  hxRank: number | null;
  v: Record<string, number | null>;
  /** Yards in each team game (kickoff order) from the game boxes; null = no line that game. Absent = no game log. */
  spark?: (number | null)[] | null;
  /** How those game boxes reconcile with the official season line (boxCheck in player-games.ts). */
  sparkCheck?: "exact" | "near" | "off";
};
export type PosRow = PosBase & {
  /** Rank by the sort stat in the current view (ties share). Always best-to-worst. */
  rank: number;
  /** Same stat's rank among every qualified FBS player in the group. */
  fbsRank: number | null;
  stats: Record<string, { v: number | null; rank: number | null }>;
};

export type LeaderTeamCtx = { slug: string; w: number; l: number; hxRank: number | null };

/** Server side: qualified players only (same per-team-game qualifier as /stats), with team context. */
export function posBase(pos: PosBoard, rows: StatRow[], teams: LeaderTeamCtx[]): PosBase[] {
  const bySlug = new Map(teams.map((t) => [t.slug, t]));
  return rows
    .filter((r) => isQualified(pos, r))
    .map((r) => {
      const t = bySlug.get(r.slug);
      return {
        key: `${r.name}|${r.slug}`,
        name: r.name,
        pos: r.pos,
        slug: r.slug,
        team: r.team,
        conference: r.conference,
        color: r.color,
        g: r.g,
        vol: r.vol ?? 0,
        record: t ? `${t.w}–${t.l}` : null,
        hxRank: t?.hxRank ?? null,
        v: Object.fromEntries(POS_COLS[pos].map((k) => [k, r.v[k] ?? null])),
      };
    });
}

/**
 * Group pool → FBS ranks on every column → scope filter → rank in the view → order by `dir`.
 * `rank` is always best-to-worst within the view; nulls sort last and get no rank.
 */
export function viewPos(
  pos: PosBoard,
  base: PosBase[],
  opts: { group?: string; scope?: LeaderScope; sort?: PosCol; dir?: LeaderDir } = {},
): { groupN: number; n: number; rows: PosRow[] } {
  const g = posGroup(pos, opts.group ?? DEFAULT_POS_GROUP[pos]);
  const scope = opts.scope ?? DEFAULT_LEADER_SCOPE;
  const sort = opts.sort ?? DEFAULT_POS_SORT[pos];
  const dir = opts.dir ?? DEFAULT_LEADER_DIR;
  const cols = POS_COLS[pos];
  const pool = base.filter((r) => g.test(r.pos));
  const colVals = new Map(cols.map((k) => [k, pool.map((r) => r.v[k] ?? null)]));
  const withRanks = pool.map((r) => ({
    ...r,
    stats: Object.fromEntries(
      cols.map((k) => {
        const v = r.v[k] ?? null;
        return [k, { v, rank: standing(posMetric(pos, k), v, colVals.get(k)!)?.rank ?? null }];
      }),
    ),
  }));
  const inView = withRanks.filter((r) => inLeaderScope(r.conference, scope));
  const sm = posMetric(pos, sort);
  const sortVals = inView.map((r) => r.stats[sort].v);
  const ranked: PosRow[] = inView.map((r) => ({
    ...r,
    rank: standing(sm, r.stats[sort].v, sortVals)?.rank ?? 0,
    fbsRank: r.stats[sort].rank,
  }));
  const sign = (sm.hi ? -1 : 1) * (dir === "best" ? 1 : -1);
  ranked.sort((a, b) => {
    const x = a.stats[sort].v,
      y = b.stats[sort].v;
    if (x == null && y == null) return a.name.localeCompare(b.name);
    if (x == null) return 1;
    if (y == null) return -1;
    return sign * (x - y) || a.name.localeCompare(b.name);
  });
  return { groupN: pool.length, n: ranked.length, rows: ranked };
}

/** Qualified players in a group whose EPA cells are blank (CFBD play-by-play did not cover their box volume). */
export const blankEpa = (pos: PosBoard, base: PosBase[], group: string): number =>
  base.filter((r) => posGroup(pos, group).test(r.pos) && r.v.epa == null).length;
