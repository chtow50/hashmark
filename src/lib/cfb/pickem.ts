import { predictMatchup } from "./model.ts";
import { isVegasOnlyFcs } from "./fcs-stubs.ts";
import { gameKey } from "./game-key.ts";
import type { ScheduleGame } from "./types.ts";

/**
 * Beat the Model pick'em. Pure logic only: the page reads picks from this device's
 * localStorage (no accounts, nothing sent anywhere) and grades them against FINALs
 * already stamped on the tape. HX is the only rating; the pick is HX's side of the
 * pregame line. Nothing here invents a score or a line.
 */
export type Side = "home" | "away";
export type PickMap = Record<string, { side: Side; at: string }>;

export const PICKEM_STORAGE_KEY = "hashmark:pickem:v1";
/**
 * Weeks the pick'em covers, open weeks first: Week 15 (Army–Navy), Week 16 (bowls and the CFP first
 * round), then finished Week 14 last so picks already graded on this device still count.
 */
export const PICKEM_WEEKS = [15, 16, 14] as const;

export type PickemGame = {
  key: string;
  game: ScheduleGame;
  hxSide: Side;
  /** HX win probability of its own pick, 0–1. */
  hxWinPct: number;
  /** HX margin of its own pick, points. */
  hxMargin: number;
  /** Side that won, or null until FINAL. */
  winner: Side | null;
};

/** FBS–FBS games that carry a pregame HX line. FCS opponents and unrated rows are skipped. */
export function toPickemGames(games: ScheduleGame[]): PickemGame[] {
  const out: PickemGame[] = [];
  for (const g of games) {
    if (isVegasOnlyFcs(g) || g.hxUnrated === true) continue;
    const pred = predictMatchup(
      { hxRating: g.homeHx, offenseRating: g.homeOff, defenseRating: g.homeDef },
      { hxRating: g.awayHx, offenseRating: g.awayOff, defenseRating: g.awayDef },
      { neutral: g.neutral },
    );
    const hxSide: Side = pred.spread >= 0 ? "home" : "away";
    const final = g.status === "final" && g.homeScore != null && g.awayScore != null && g.homeScore !== g.awayScore;
    out.push({
      key: gameKey(g.kickoffDate, g.awaySlug, g.homeSlug),
      game: g,
      hxSide,
      hxWinPct: hxSide === "home" ? pred.homeWinPct : pred.awayWinPct,
      hxMargin: Math.abs(pred.spread),
      winner: final ? (g.homeScore! > g.awayScore! ? "home" : "away") : null,
    });
  }
  return out;
}

/** A pick can change until the game kicks off or is FINAL. Missing kick time stays open until FINAL. */
export function isLocked(g: PickemGame, nowMs: number): boolean {
  if (g.winner) return true;
  if (g.game.status === "final") return true;
  const kick = g.game.kickoffAt ? Date.parse(g.game.kickoffAt) : NaN;
  return Number.isFinite(kick) && nowMs >= kick;
}

export type Score = {
  /** FINAL games you picked. */
  graded: number;
  youWins: number;
  hxWins: number;
  /** Graded games where your side differed from HX's. */
  disagreements: number;
  youWinsOnDisagreements: number;
  /** Picked games not FINAL yet. */
  pending: number;
  /** Games on the slate you have not picked. */
  open: number;
};

export function scorePicks(games: PickemGame[], picks: PickMap): Score {
  const s: Score = { graded: 0, youWins: 0, hxWins: 0, disagreements: 0, youWinsOnDisagreements: 0, pending: 0, open: 0 };
  for (const g of games) {
    const p = picks[g.key];
    if (!p) {
      if (!g.winner) s.open += 1;
      continue;
    }
    if (!g.winner) {
      s.pending += 1;
      continue;
    }
    s.graded += 1;
    if (p.side === g.winner) s.youWins += 1;
    if (g.hxSide === g.winner) s.hxWins += 1;
    if (p.side !== g.hxSide) {
      s.disagreements += 1;
      if (p.side === g.winner) s.youWinsOnDisagreements += 1;
    }
  }
  return s;
}

/** Parse stored picks defensively; anything malformed is dropped. */
export function parsePicks(raw: string | null): PickMap {
  if (!raw) return {};
  try {
    const v = JSON.parse(raw) as unknown;
    if (!v || typeof v !== "object" || Array.isArray(v)) return {};
    const out: PickMap = {};
    for (const [k, val] of Object.entries(v as Record<string, unknown>)) {
      const o = val as { side?: unknown; at?: unknown } | null;
      if (o && (o.side === "home" || o.side === "away") && typeof o.at === "string") out[k] = { side: o.side, at: o.at };
    }
    return out;
  } catch {
    return {};
  }
}

/** Plain-text share line for the picks the user made. */
export function shareText(games: PickemGame[], picks: PickMap): string {
  const lines = games
    .filter((g) => picks[g.key])
    .map((g) => {
      const side = picks[g.key]!.side;
      const pick = side === "home" ? g.game.homeShort : g.game.awayShort;
      const opp = side === "home" ? g.game.awayShort : g.game.homeShort;
      return `${pick} over ${opp}${side !== g.hxSide ? " (against HX)" : ""}`;
    });
  return lines.length ? `My HASHMARK pick'em:\n${lines.join("\n")}\nBeat the model: https://hashmarkcfb.com/pickem` : "";
}

export type CardStats = { picks: number; slate: number; againstHx: number; score: Score };

/** Numbers for the share image: only what the page already shows. */
export function cardStats(games: PickemGame[], picks: PickMap): CardStats {
  let picked = 0;
  let againstHx = 0;
  for (const g of games) {
    const p = picks[g.key];
    if (!p) continue;
    picked += 1;
    if (p.side !== g.hxSide) againstHx += 1;
  }
  return { picks: picked, slate: games.length, againstHx, score: scorePicks(games, picks) };
}
