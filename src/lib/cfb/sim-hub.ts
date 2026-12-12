/**
 * Simulations hub (client-safe, pure). Every probability here comes from the one HX matchup map in
 * ./model.ts (Elo = 1500 + 55·HX, home field 60 Elo on campus, P = 1/(1+10^(-d/400)), quadratic spread).
 * Nothing here is a second rating. Monte Carlo draws are Bernoulli on that P, the same engine as
 * scripts/hx-sim-10k.mjs. The free hub reports advancement through the title game only: the per-team
 * championship number stays off free surfaces, so it is never computed here.
 */
import { MODEL, predictMatchup, spreadFromDiff, toElo } from "./model.ts";

export type SimTeam = {
  slug: string;
  name: string;
  shortName: string;
  conference: string;
  color: string;
  hxRating: number;
  hxRank: number;
  offenseRating: number;
  defenseRating: number;
  w: number;
  l: number;
};

export type Venue = "a" | "n" | "b";

/** Head-to-head numbers for A vs B at a venue (A home, neutral, B home). */
export type HxMatch = {
  /** A-perspective Elo gap including home field. */
  diff: number;
  /** P(A wins). */
  pA: number;
  /** A-perspective projected margin, unrounded (positive = A favored). */
  spread: number;
  /** HX projected total (same tempo map as the board). */
  total: number;
  /** Margin spread (points) implied by HX's own spread and win probability. */
  sigma: number;
};

const LN10 = Math.log(10);
/** Limit of spread / Φ⁻¹(P) as the gap goes to zero: spreadA · 1600 / (ln 10 · √(2π)). */
export const SIGMA_AT_PICKEM = (MODEL.spreadA * 4 * MODEL.eloDenom) / (LN10 * Math.sqrt(2 * Math.PI));

export function hxMatch(a: SimTeam, b: SimTeam, venue: Venue): HxMatch {
  const neutral = venue === "n";
  const home = venue === "b" ? b : a;
  const away = venue === "b" ? a : b;
  const pred = predictMatchup(home, away, { neutral });
  const homeDiff = toElo(home.hxRating) - toElo(away.hxRating) + (neutral ? 0 : MODEL.homeFieldElo);
  const diff = venue === "b" ? -homeDiff : homeDiff;
  const pA = 1 / (1 + 10 ** (-diff / MODEL.eloDenom));
  const spread = spreadFromDiff(diff);
  return { diff, pA, spread, total: pred.total, sigma: impliedSigma(spread, pA) };
}

/** Standard normal CDF (Abramowitz–Stegun 7.1.26 erf, |err| < 1.5e-7). */
export function normCdf(x: number): number {
  const z = Math.abs(x) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * z);
  const y = 1 - (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t) * Math.exp(-z * z);
  return x >= 0 ? 0.5 * (1 + y) : 0.5 * (1 - y);
}

/** Inverse standard normal CDF (Acklam). */
export function normInv(p: number): number {
  const a = [-39.69683028665376, 220.9460984245205, -275.9285104469687, 138.357751867269, -30.66479806614716, 2.506628277459239];
  const b = [-54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972, -13.28068155288572];
  const c = [-0.007784894002430293, -0.3223964580411365, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783];
  const d = [0.007784695709041462, 0.3224671290700398, 2.445134137142996, 3.754408661907416];
  const q0 = Math.min(Math.max(p, 1e-12), 1 - 1e-12);
  if (q0 < 0.02425) {
    const q = Math.sqrt(-2 * Math.log(q0));
    return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
  }
  if (q0 > 1 - 0.02425) {
    const q = Math.sqrt(-2 * Math.log(1 - q0));
    return -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
  }
  const q = q0 - 0.5;
  const r = q * q;
  return ((((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q) / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
}

/**
 * Margin standard deviation that makes Normal(spread, σ) agree with HX's own win probability:
 * σ = spread / Φ⁻¹(P). Not a fitted constant — it is read off the two numbers HX already publishes.
 */
export function impliedSigma(spread: number, p: number): number {
  const z = normInv(p);
  if (Math.abs(z) < 1e-6 || Math.abs(spread) < 1e-6) return SIGMA_AT_PICKEM;
  return spread / z;
}

export function normPdf(x: number, mu: number, sigma: number): number {
  const z = (x - mu) / sigma;
  return Math.exp(-0.5 * z * z) / (sigma * Math.sqrt(2 * Math.PI));
}

/** Margin bands from A's side (A-perspective margin m). One score = 8 points or fewer. */
export type MarginBands = {
  aBig: number; // A by 17+
  aTwo: number; // A by 9–16
  oneScore: number; // |m| ≤ 8
  bTwo: number;
  bBig: number;
  upset: number; // the HX underdog wins
};

export function marginBands(m: HxMatch): MarginBands {
  const P = (x: number) => normCdf((x - m.spread) / m.sigma); // P(margin < x)
  const aBig = 1 - P(16.5);
  const aTwo = P(16.5) - P(8.5);
  const oneScore = P(8.5) - P(-8.5);
  const bTwo = P(-8.5) - P(-16.5);
  const bBig = P(-16.5);
  return { aBig, aTwo, oneScore, bTwo, bBig, upset: Math.min(m.pA, 1 - m.pA) };
}

/** Seeded PRNG (mulberry32) so a run can be repeated. */
export function rng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function gauss(rand: () => number): number {
  let u = 0;
  while (u === 0) u = rand();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rand());
}

export type SimGame = { a: number; b: number; margin: number; ot: boolean };

/**
 * One simulated scoreline from HX: margin ~ Normal(spread, σ), split around the HX total.
 * A tie after rounding goes to overtime (3 points to the side the raw draw favored). Illustration only.
 */
export function simScore(m: HxMatch, rand: () => number): SimGame {
  const raw = m.spread + m.sigma * gauss(rand);
  const tot = Math.max(20, m.total + 0.6 * m.sigma * gauss(rand));
  let margin = Math.round(raw);
  let ot = false;
  if (margin === 0) {
    margin = raw >= 0 ? 3 : -3;
    ot = true;
  }
  let a = Math.round((tot + margin) / 2);
  let b = a - margin;
  if (b < 0) {
    a -= b;
    b = 0;
  }
  if (a < 0) {
    b -= a;
    a = 0;
  }
  return { a, b, margin: a - b, ot };
}

/* ---------------------------- CFP bracket ---------------------------- */

export type CfpSeed = { seed: number; slug: string };
export type RoundKey = "r1" | "qf" | "sf" | "nc";
export type CfpGame = {
  id: string;
  round: RoundKey;
  /** Bowl or "CFP First Round". */
  name: string;
  /** Kick in America/Chicago, from the CFP schedule (ET) converted. */
  kickCt: string;
  site: string;
  tv: string;
  /** Top slot: a seed or the winner of a game. */
  top: { seed: number } | { from: string };
  bottom: { seed: number } | { from: string };
  /** Higher seed hosts on campus in the first round; everything after is neutral. */
  campus: boolean;
};

/** Final CFP ranking Dec 6, 2026 → 12-team field (collegefootballplayoff.com bracket PDF, NCAA.com, ESPN). */
export const CFP_SEEDS: CfpSeed[] = [
  { seed: 1, slug: "georgia" },
  { seed: 2, slug: "utah" },
  { seed: 3, slug: "notre-dame" },
  { seed: 4, slug: "wake-forest" },
  { seed: 5, slug: "texas" },
  { seed: 6, slug: "tennessee" },
  { seed: 7, slug: "miami" },
  { seed: 8, slug: "byu" },
  { seed: 9, slug: "indiana" },
  { seed: 10, slug: "texas-tech" },
  { seed: 11, slug: "iowa" },
  { seed: 12, slug: "boise-state" },
];

export const CFP_SOURCES = [
  { label: "CFP official bracket (PDF, Dec 6)", url: "https://collegefootballplayoff.com/documents/download/2026/12/7/2027_StandardizedBracket_seeds_1206.pdf" },
  { label: "CFP 2026-27 schedule", url: "https://collegefootballplayoff.com/sports/football/schedule/2026-27" },
  { label: "NCAA.com bracket and schedule", url: "https://www.ncaa.com/news/football/article/2026-12-06/college-football-playoff-bracket-schedule-rankings-seeds" },
] as const;

/** Order matters: games only reference earlier games. */
export const CFP_GAMES: CfpGame[] = [
  { id: "r1-bb", round: "r1", name: "CFP First Round", kickCt: "Fri Dec 18 · 7:00 pm CT", site: "Provo, Utah", tv: "ESPN", top: { seed: 8 }, bottom: { seed: 9 }, campus: true },
  { id: "r1-ti", round: "r1", name: "CFP First Round", kickCt: "Sat Dec 19 · 11:00 am CT", site: "Knoxville, Tenn.", tv: "ABC/ESPN", top: { seed: 6 }, bottom: { seed: 11 }, campus: true },
  { id: "r1-tb", round: "r1", name: "CFP First Round", kickCt: "Sat Dec 19 · 2:30 pm CT", site: "Austin, Texas", tv: "TNT/truTV/HBO Max", top: { seed: 5 }, bottom: { seed: 12 }, campus: true },
  { id: "r1-mt", round: "r1", name: "CFP First Round", kickCt: "Sat Dec 19 · 6:30 pm CT", site: "Miami Gardens, Fla.", tv: "TNT/truTV/HBO Max", top: { seed: 7 }, bottom: { seed: 10 }, campus: true },
  { id: "qf-fiesta", round: "qf", name: "Fiesta Bowl", kickCt: "Wed Dec 30 · 6:30 pm CT", site: "Glendale, Ariz.", tv: "TNT/truTV/HBO Max", top: { seed: 2 }, bottom: { from: "r1-mt" }, campus: false },
  { id: "qf-cotton", round: "qf", name: "Cotton Bowl", kickCt: "Fri Jan 1 · 11:00 am CT", site: "Arlington, Texas", tv: "TNT/truTV/HBO Max", top: { seed: 3 }, bottom: { from: "r1-ti" }, campus: false },
  { id: "qf-peach", round: "qf", name: "Peach Bowl", kickCt: "Fri Jan 1 · 3:00 pm CT", site: "Atlanta", tv: "ABC/ESPN", top: { seed: 1 }, bottom: { from: "r1-bb" }, campus: false },
  { id: "qf-rose", round: "qf", name: "Rose Bowl", kickCt: "Fri Jan 1 · 7:00 pm CT", site: "Pasadena, Calif.", tv: "ESPN", top: { seed: 4 }, bottom: { from: "r1-tb" }, campus: false },
  { id: "sf-orange", round: "sf", name: "Orange Bowl", kickCt: "Thu Jan 14 · 6:30 pm CT", site: "Miami Gardens, Fla.", tv: "TNT/truTV/HBO Max", top: { from: "qf-peach" }, bottom: { from: "qf-rose" }, campus: false },
  { id: "sf-sugar", round: "sf", name: "Sugar Bowl", kickCt: "Fri Jan 15 · 6:30 pm CT", site: "New Orleans", tv: "ABC/ESPN", top: { from: "qf-cotton" }, bottom: { from: "qf-fiesta" }, campus: false },
  { id: "nc", round: "nc", name: "CFP National Championship", kickCt: "Mon Jan 25 · 6:30 pm CT", site: "Allegiant Stadium, Las Vegas", tv: "ABC", top: { from: "sf-orange" }, bottom: { from: "sf-sugar" }, campus: false },
];

export const ROUND_LABEL: Record<RoundKey, string> = {
  r1: "First Round",
  qf: "Quarterfinals",
  sf: "Semifinals",
  nc: "Championship",
};

export function seedSlug(seed: number): string {
  const s = CFP_SEEDS.find((x) => x.seed === seed);
  if (!s) throw new Error("unknown seed " + seed);
  return s.slug;
}

export type Picks = Record<string, string>;
export type ResolvedGame = CfpGame & { topSlug: string | null; bottomSlug: string | null; winner: string | null };

/** Fill each game's two slots from seeds and picked winners. A pick that no longer fits its slots is dropped. */
export function resolveBracket(picks: Picks): ResolvedGame[] {
  const out: ResolvedGame[] = [];
  const winners: Record<string, string | null> = {};
  for (const g of CFP_GAMES) {
    const slot = (s: CfpGame["top"]) => ("seed" in s ? seedSlug(s.seed) : (winners[s.from] ?? null));
    const topSlug = slot(g.top);
    const bottomSlug = slot(g.bottom);
    const p = picks[g.id];
    const winner = p && (p === topSlug || p === bottomSlug) ? p : null;
    winners[g.id] = winner;
    out.push({ ...g, topSlug, bottomSlug, winner });
  }
  return out;
}

/** Picks with stale downstream entries removed (after an upstream change). */
export function prunePicks(picks: Picks): Picks {
  const next: Picks = {};
  for (const g of resolveBracket(picks)) if (g.winner) next[g.id] = g.winner;
  return next;
}

export function seedOf(slug: string): number | null {
  return CFP_SEEDS.find((s) => s.slug === slug)?.seed ?? null;
}

/** HX numbers for a bracket game with top as A (top hosts on campus in the first round). */
export function bracketMatch(g: CfpGame, top: SimTeam, bottom: SimTeam): HxMatch {
  return hxMatch(top, bottom, g.campus ? "a" : "n");
}

/** Fill every open game with the HX favorite. */
export function chalkPicks(teams: Map<string, SimTeam>, picks: Picks = {}): Picks {
  const next: Picks = { ...picks };
  for (const g of resolveBracket(next)) {
    const cur = resolveBracket(next).find((x) => x.id === g.id)!;
    if (cur.winner || !cur.topSlug || !cur.bottomSlug) continue;
    const m = bracketMatch(cur, teams.get(cur.topSlug)!, teams.get(cur.bottomSlug)!);
    next[g.id] = m.pA >= 0.5 ? cur.topSlug : cur.bottomSlug;
  }
  return next;
}

/** Per-team advancement counts. reachQf = won (or skipped) the first round; reachNc = in the title game. */
export type AdvanceCounts = { reachQf: number; reachSf: number; reachNc: number };
export type MonteCarloResult = {
  trials: number;
  seed: number;
  byTeam: Record<string, AdvanceCounts>;
  /** Trials with at least one first-round road team winning. */
  anyR1Upset: number;
  /** Sum of lower-seed wins across all 11 games (mean = this / trials). */
  lowerSeedWins: number;
  /** Title-game pairings, key "slugA|slugB" sorted by seed. */
  finals: Record<string, number>;
};

export function emptyResult(seed: number): MonteCarloResult {
  const byTeam: Record<string, AdvanceCounts> = {};
  for (const s of CFP_SEEDS) byTeam[s.slug] = { reachQf: 0, reachSf: 0, reachNc: 0 };
  return { trials: 0, seed, byTeam, anyR1Upset: 0, lowerSeedWins: 0, finals: {} };
}

/**
 * Run n more bracket trials into acc (mutates and returns it). Locked picks are honored as certain
 * outcomes when respectPicks is set; everything else is a Bernoulli draw on HX P.
 */
export function runTrials(
  acc: MonteCarloResult,
  n: number,
  teams: Map<string, SimTeam>,
  rand: () => number,
  locked: Picks = {},
): MonteCarloResult {
  // Precompute every pairwise probability we can need (12 teams, top slot first).
  const pCache = new Map<string, number>();
  const pTop = (g: CfpGame, top: string, bottom: string) => {
    const k = g.id + top + "|" + bottom;
    let p = pCache.get(k);
    if (p === undefined) {
      p = bracketMatch(g, teams.get(top)!, teams.get(bottom)!).pA;
      pCache.set(k, p);
    }
    return p;
  };
  for (let t = 0; t < n; t++) {
    const w: Record<string, string> = {};
    let upsetR1 = false;
    for (const g of CFP_GAMES) {
      const top = "seed" in g.top ? seedSlug(g.top.seed) : w[g.top.from];
      const bottom = "seed" in g.bottom ? seedSlug(g.bottom.seed) : w[g.bottom.from];
      const lock = locked[g.id];
      const win = lock === top || lock === bottom ? lock : rand() < pTop(g, top, bottom) ? top : bottom;
      w[g.id] = win;
      const lose = win === top ? bottom : top;
      if ((seedOf(win) ?? 0) > (seedOf(lose) ?? 0)) {
        acc.lowerSeedWins++;
        if (g.round === "r1") upsetR1 = true;
      }
      const c = acc.byTeam[win];
      if (g.round === "r1") c.reachQf++;
      else if (g.round === "qf") c.reachSf++;
      else if (g.round === "sf") c.reachNc++;
    }
    for (const s of [1, 2, 3, 4]) acc.byTeam[seedSlug(s)].reachQf++;
    if (upsetR1) acc.anyR1Upset++;
    const a = w["sf-orange"];
    const b = w["sf-sugar"];
    const key = (seedOf(a) ?? 0) <= (seedOf(b) ?? 0) ? a + "|" + b : b + "|" + a;
    acc.finals[key] = (acc.finals[key] ?? 0) + 1;
    acc.trials++;
  }
  return acc;
}

/** Most frequent title-game pairing. */
export function topFinal(r: MonteCarloResult): { a: string; b: string; share: number } | null {
  let best: [string, number] | null = null;
  for (const e of Object.entries(r.finals)) if (!best || e[1] > best[1]) best = e;
  if (!best || !r.trials) return null;
  const [a, b] = best[0].split("|");
  return { a, b, share: best[1] / r.trials };
}

/* --------------------------- matchup sims --------------------------- */

export type BatchResult = {
  n: number;
  aWins: number;
  /** Histogram of A-perspective margins, clamped to ±maxM. */
  hist: Map<number, number>;
  /** Most common scorelines "a-b". */
  scores: Map<string, number>;
  ot: number;
  meanA: number;
  meanB: number;
};

export function simBatch(m: HxMatch, n: number, rand: () => number, maxM = 49): BatchResult {
  const hist = new Map<number, number>();
  const scores = new Map<string, number>();
  let aWins = 0;
  let ot = 0;
  let sa = 0;
  let sb = 0;
  for (let i = 0; i < n; i++) {
    const g = simScore(m, rand);
    if (g.margin > 0) aWins++;
    if (g.ot) ot++;
    sa += g.a;
    sb += g.b;
    const k = Math.max(-maxM, Math.min(maxM, g.margin));
    hist.set(k, (hist.get(k) ?? 0) + 1);
    const sk = g.a + "-" + g.b;
    scores.set(sk, (scores.get(sk) ?? 0) + 1);
  }
  return { n, aWins, hist, scores, ot, meanA: sa / n, meanB: sb / n };
}

/** A-perspective line text, e.g. "Georgia −6.5" or "PK" (same format as the board). */
export function lineText(aShort: string, bShort: string, spread: number): string {
  const s = Math.round(spread * 10) / 10;
  if (Math.abs(s) < 0.05) return "PK";
  return s > 0 ? aShort + " −" + s.toFixed(1) : bShort + " −" + (-s).toFixed(1);
}
