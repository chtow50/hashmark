/**
 * Five Factors board (client-safe, pure). One row per FBS team, five real stats per side, each with its
 * FBS rank. Nothing is blended: no composite score, no second rating. HX is the only rating on HASHMARK.
 *
 * Factors: efficiency (success rate), explosiveness (IsoPPP), field position (average drive start),
 * finishing drives (points per scoring chance) and turnovers (turnover margin per game).
 * Values are raw season numbers from CollegeFootballData (turnovers from the official box), not opponent-adjusted.
 */
import { inLeaderScope, DEFAULT_LEADER_SCOPE, type LeaderScope } from "./qb-leaders.ts";

export type FfSide = "off" | "def";
export type FfWindow = "all" | "nogt";
export type FfDir = "best" | "worst";
export type FfKey = "sr" | "xpl" | "fp" | "ppo" | "tom";

export type FfUnit = {
  sr: number | null;
  xpl: number | null;
  fp: number | null;
  ppo: number | null;
  opps: number | null;
  plays: number | null;
  drives: number | null;
};
export type FfBase = {
  slug: string;
  name: string;
  shortName: string;
  conference: string;
  color: string;
  w: number;
  l: number;
  hxRank: number | null;
  /** Games in the official box. */
  g: number;
  /** Official-box turnover margin for the season (takeaways minus giveaways). */
  tom: number | null;
  all: { off: FfUnit; def: FfUnit };
  nogt: { off: FfUnit; def: FfUnit };
};

export type FfFactor = {
  key: FfKey;
  /** Factor name. */
  label: string;
  /** Short column header. */
  short: string;
  /** What the number is, per side. */
  what: Record<FfSide, string>;
  /** Higher value is better, per side. */
  hi: Record<FfSide, boolean>;
  digits: number;
  suffix: string;
  /** Garbage-time filter changes this number (play-level). */
  playLevel: boolean;
};

export const FF_FACTORS: FfFactor[] = [
  {
    key: "sr",
    label: "Efficiency",
    short: "Success rate",
    what: {
      off: "Success rate: share of plays that gain enough to keep the offense on schedule.",
      def: "Success rate allowed: share of opponent plays that were successful.",
    },
    hi: { off: true, def: false },
    digits: 1,
    suffix: "%",
    playLevel: true,
  },
  {
    key: "xpl",
    label: "Explosiveness",
    short: "Explosiveness",
    what: {
      off: "Explosiveness (IsoPPP): average points added on successful plays, so big plays count more.",
      def: "Explosiveness allowed (IsoPPP): average points the opponent added on its successful plays.",
    },
    hi: { off: true, def: false },
    digits: 3,
    suffix: "",
    playLevel: true,
  },
  {
    key: "fp",
    label: "Field position",
    short: "Avg start",
    what: {
      off: "Average drive start as an own-yard line. Higher means the offense starts closer to scoring.",
      def: "Average drive start for opponents as their own-yard line. Lower means opponents start deeper.",
    },
    hi: { off: true, def: false },
    digits: 1,
    suffix: "",
    playLevel: false,
  },
  {
    key: "ppo",
    label: "Finishing drives",
    short: "Pts / chance",
    what: {
      off: "Points per scoring chance: average points on drives that reach the opponent's 40 or closer.",
      def: "Points allowed per opponent scoring chance (drives that reach this defense's 40 or closer).",
    },
    hi: { off: true, def: false },
    digits: 2,
    suffix: "",
    playLevel: false,
  },
  {
    key: "tom",
    label: "Turnovers",
    short: "TO margin / G",
    what: {
      off: "Turnover margin per game: takeaways minus giveaways, from the official box.",
      def: "Turnover margin per game: takeaways minus giveaways, from the official box.",
    },
    hi: { off: true, def: true },
    digits: 2,
    suffix: "",
    playLevel: false,
  },
];
export const FF_KEYS = FF_FACTORS.map((f) => f.key);
export const DEFAULT_FF_SORT: FfKey = "sr";
export const DEFAULT_FF_SIDE: FfSide = "off";
export const DEFAULT_FF_WINDOW: FfWindow = "all";
export const DEFAULT_FF_DIR: FfDir = "best";

export const ffFactor = (k: FfKey): FfFactor => FF_FACTORS.find((f) => f.key === k)!;
export const parseFfSort = (v: unknown): FfKey =>
  FF_KEYS.includes(v as FfKey) ? (v as FfKey) : DEFAULT_FF_SORT;
export const parseFfSide = (v: unknown): FfSide => (v === "def" ? "def" : DEFAULT_FF_SIDE);
export const parseFfWindow = (v: unknown): FfWindow =>
  v === "out" || v === "nogt" ? "nogt" : DEFAULT_FF_WINDOW;
export const parseFfDir = (v: unknown): FfDir => (v === "worst" ? "worst" : DEFAULT_FF_DIR);

/** Raw value of one factor for one team, or null. */
export function ffValue(row: FfBase, key: FfKey, side: FfSide, win: FfWindow): number | null {
  if (key === "tom") return row.tom == null || !row.g ? null : row.tom / row.g;
  return row[win][side][key];
}

/** 1-based competition rank (ties share the better rank), best = 1. Null value has no rank. */
export function rankOf(
  value: number | null,
  all: Array<number | null>,
  hi: boolean,
): number | null {
  if (value == null) return null;
  let better = 0;
  for (const v of all) if (v != null && (hi ? v > value : v < value)) better += 1;
  return better + 1;
}

export type FfCell = {
  v: number | null;
  fbsRank: number | null;
  /** 0–100, 100 = best in FBS. */ pct: number | null;
};
export type FfRow = FfBase & {
  rank: number | null;
  fbsRank: number | null;
  cells: Record<FfKey, FfCell>;
};

export function buildFfRows(rows: FfBase[], side: FfSide, win: FfWindow): FfRow[] {
  const n = rows.length;
  const col = {} as Record<FfKey, Array<number | null>>;
  for (const f of FF_FACTORS) col[f.key] = rows.map((r) => ffValue(r, f.key, side, win));
  return rows.map((r, i) => {
    const cells = {} as Record<FfKey, FfCell>;
    for (const f of FF_FACTORS) {
      const v = col[f.key][i];
      const fbsRank = rankOf(v, col[f.key], f.hi[side]);
      cells[f.key] = {
        v,
        fbsRank,
        pct: fbsRank == null || n < 2 ? null : Math.round(((n - fbsRank) / (n - 1)) * 100),
      };
    }
    return { ...r, rank: null, fbsRank: null, cells };
  });
}

export function viewFf(
  rows: FfBase[],
  opts: { side?: FfSide; win?: FfWindow; scope?: LeaderScope; sort?: FfKey; dir?: FfDir } = {},
): { n: number; fbsN: number; rows: FfRow[] } {
  const side = opts.side ?? DEFAULT_FF_SIDE;
  const win = opts.win ?? DEFAULT_FF_WINDOW;
  const scope = opts.scope ?? DEFAULT_LEADER_SCOPE;
  const sort = opts.sort ?? DEFAULT_FF_SORT;
  const dir = opts.dir ?? DEFAULT_FF_DIR;
  const f = ffFactor(sort);
  const built = buildFfRows(rows, side, win);
  const pool = built.filter((r) => inLeaderScope(r.conference, scope));
  const vals = pool.map((r) => r.cells[sort].v);
  const ranked = pool.map((r) => ({
    ...r,
    rank: rankOf(r.cells[sort].v, vals, f.hi[side]),
    fbsRank: r.cells[sort].fbsRank,
  }));
  const sign = (f.hi[side] ? -1 : 1) * (dir === "best" ? 1 : -1);
  ranked.sort((a, b) => {
    const x = a.cells[sort].v;
    const y = b.cells[sort].v;
    if (x == null && y == null) return a.name.localeCompare(b.name);
    if (x == null) return 1;
    if (y == null) return -1;
    return sign * (x - y) || a.name.localeCompare(b.name);
  });
  return { n: pool.length, fbsN: rows.length, rows: ranked };
}

export function fmtFf(f: FfFactor, v: number | null): string {
  if (v == null) return "—";
  const s = v.toFixed(f.digits);
  return f.key === "tom" && v > 0 ? `+${s}` : `${s}${f.suffix}`;
}

export type FfSearch = {
  side?: FfSide;
  garbage?: "out";
  scope?: LeaderScope;
  sort?: FfKey;
  dir?: FfDir;
};
/** Search object with defaults dropped, so the bare board URL stays canonical. */
export function ffSearch(
  side: FfSide,
  win: FfWindow,
  scope: LeaderScope,
  sort: FfKey,
  dir: FfDir,
): FfSearch {
  const s: FfSearch = {};
  if (side !== DEFAULT_FF_SIDE) s.side = side;
  if (win === "nogt") s.garbage = "out";
  if (scope !== DEFAULT_LEADER_SCOPE) s.scope = scope;
  if (sort !== DEFAULT_FF_SORT) s.sort = sort;
  if (dir !== DEFAULT_FF_DIR) s.dir = dir;
  return s;
}
