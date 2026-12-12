import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { predictMatchup } from "./model.ts";
import {
  CFP_GAMES,
  CFP_SEEDS,
  chalkPicks,
  emptyResult,
  hxMatch,
  impliedSigma,
  marginBands,
  normCdf,
  prunePicks,
  resolveBracket,
  rng,
  runTrials,
  SIGMA_AT_PICKEM,
  simBatch,
  type SimTeam,
} from "./sim-hub.ts";

const board = JSON.parse(readFileSync(new URL("../../../data/hx_refit_2026.json", import.meta.url), "utf8")).board as Array<{ slug: string; hx: number; rank: number }>;
const team = (slug: string): SimTeam => {
  const r = board.find((x) => x.slug === slug);
  if (!r) throw new Error(slug);
  return { slug, name: slug, shortName: slug, conference: "", color: "#888888", hxRating: r.hx, hxRank: r.rank, offenseRating: 50, defenseRating: 50, w: 0, l: 0 };
};
const teams = new Map(CFP_SEEDS.map((s) => [s.slug, team(s.slug)]));

describe("sim hub", () => {
  it("matchup math is the board's predictMatchup (home, neutral, away)", () => {
    const a = team("texas-am");
    const b = team("texas");
    const home = predictMatchup(a, b);
    const m = hxMatch(a, b, "a");
    assert.ok(Math.abs(m.pA - home.homeWinPct) < 1e-12);
    assert.equal(Math.round(m.spread * 10) / 10, home.spread);
    const away = predictMatchup(b, a);
    const mb = hxMatch(a, b, "b");
    assert.ok(Math.abs(mb.pA - away.awayWinPct) < 1e-12);
    assert.equal(Math.round(-mb.spread * 10) / 10, away.spread);
    const n = predictMatchup(a, b, { neutral: true });
    assert.ok(Math.abs(hxMatch(a, b, "n").pA - n.homeWinPct) < 1e-12);
  });

  it("implied margin width reproduces HX win probability", () => {
    for (const [x, y, v] of [["georgia", "boise-state", "n"], ["utah", "miami", "a"], ["iowa", "tennessee", "b"]] as const) {
      const m = hxMatch(team(x), team(y), v);
      assert.ok(Math.abs(normCdf(m.spread / m.sigma) - m.pA) < 1e-4, x + y);
    }
    assert.ok(Math.abs(impliedSigma(0, 0.5) - SIGMA_AT_PICKEM) < 1e-9);
    assert.ok(SIGMA_AT_PICKEM > 13 && SIGMA_AT_PICKEM < 15);
    const b = marginBands(hxMatch(team("georgia"), team("utah"), "n"));
    assert.ok(Math.abs(b.aBig + b.aTwo + b.oneScore + b.bTwo + b.bBig - 1) < 1e-9);
  });

  it("bracket is the Dec 6 field: byes 1-4, campus hosts 5-8, CFP semifinal pairings", () => {
    assert.deepEqual(CFP_SEEDS.map((s) => s.slug), ["georgia", "utah", "notre-dame", "wake-forest", "texas", "tennessee", "miami", "byu", "indiana", "texas-tech", "iowa", "boise-state"]);
    const r1 = CFP_GAMES.filter((g) => g.round === "r1").map((g) => ("seed" in g.top ? g.top.seed : 0) + (("seed" in g.bottom ? g.bottom.seed : 0)));
    assert.deepEqual(r1, [17, 17, 17, 17]);
    const g = new Map(CFP_GAMES.map((x) => [x.id, x]));
    assert.deepEqual([g.get("sf-orange")!.top, g.get("sf-orange")!.bottom], [{ from: "qf-peach" }, { from: "qf-rose" }]);
    assert.deepEqual([g.get("sf-sugar")!.top, g.get("sf-sugar")!.bottom], [{ from: "qf-cotton" }, { from: "qf-fiesta" }]);
    assert.ok(CFP_GAMES.filter((x) => x.campus).every((x) => x.round === "r1"));
  });

  it("picks advance and stale downstream picks drop", () => {
    let p = chalkPicks(teams);
    assert.equal(Object.keys(p).length, 11);
    const champ = p["nc"];
    assert.ok(champ);
    // Flip the champion's first live game: everything it fed is cleared.
    const first = resolveBracket(p).find((x) => x.winner === champ)!;
    const other = first.topSlug === champ ? first.bottomSlug! : first.topSlug!;
    p = prunePicks({ ...p, [first.id]: other });
    assert.ok(!Object.values(p).includes(champ) || resolveBracket(p).every((x) => x.winner !== champ || x.id === first.id));
    assert.notEqual(p["nc"], champ);
  });

  it("Monte Carlo conserves teams per round and honors locked picks", () => {
    const r = runTrials(emptyResult(1), 4000, teams, rng(1));
    const sum = (k: "reachQf" | "reachSf" | "reachNc") => Object.values(r.byTeam).reduce((s, c) => s + c[k], 0);
    assert.equal(sum("reachQf"), 8 * 4000);
    assert.equal(sum("reachSf"), 4 * 4000);
    assert.equal(sum("reachNc"), 2 * 4000);
    assert.equal(Object.values(r.finals).reduce((s, x) => s + x, 0), 4000);
    // First-round share tracks the HX probability.
    const g = CFP_GAMES[0];
    const p = hxMatch(team("byu"), team("indiana"), "a").pA;
    assert.ok(Math.abs(r.byTeam["byu"].reachQf / 4000 - p) < 0.03, g.id);
    const locked = runTrials(emptyResult(2), 500, teams, rng(2), { "r1-tb": "boise-state" });
    assert.equal(locked.byTeam["boise-state"].reachQf, 500);
    assert.equal(locked.byTeam["texas"].reachQf, 0);
  });

  it("score sims follow HX: win share near P, no ties", () => {
    const m = hxMatch(team("georgia"), team("utah"), "n");
    const b = simBatch(m, 20000, rng(9));
    assert.ok(Math.abs(b.aWins / b.n - m.pA) < 0.02);
    assert.equal(b.hist.get(0) ?? 0, 0);
  });

  it("free hub never carries the paid title field", () => {
    for (const f of ["sim-hub.ts", "sim-hub-stats.ts", "sim-queries.ts", "bracket-card.ts", "../../components/sim-bracket.tsx", "../../components/sim-matchup.tsx", "../../routes/sim.tsx"]) {
      const src = readFileSync(new URL(f, import.meta.url), "utf8");
      assert.doesNotMatch(src, new RegExp("win" + "_title|win" + "Title"), f);
    }
  });
});
