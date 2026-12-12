import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { AXIS_PRESETS, LANDSCAPE_METRICS, PROFILE_PAIRS, fmtMetric, inLandscapeFilter, pctFromRank, rankIn, readableTeamColor, type LandscapeTeam } from "./landscape.ts";
import { landscapeRows } from "./landscape.server.ts";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "../../..");
const stats = JSON.parse(readFileSync(join(root, "data/stats_2026.json"), "utf8")) as { teams: Array<Record<string, unknown>> };
const ff = JSON.parse(readFileSync(join(root, "data/five_factors_2026.json"), "utf8")) as { teams: Array<{ slug: string; all: { off: { ppo: number }; def: { fp: number } } }> };

const info = stats.teams.map((t, i) => ({
  slug: String(t.slug), name: String(t.slug), shortName: String(t.slug), conference: i % 2 ? "SEC" : "MAC", colorPrimary: "#000000",
  seasonWins: Number(t.w), seasonLosses: Number(t.l), hxRank: i + 1, hxRating: 10 - i * 0.1, apRank: null,
}));

test("landscape rows carry the committed stats values unchanged (no invented numbers)", () => {
  const { rows } = landscapeRows(info, new Map());
  assert.equal(rows.length, 138);
  for (const r of rows) {
    const s = stats.teams.find((t) => t.slug === r.slug)!;
    assert.equal(r.v.epa, s.epa);
    assert.equal(r.v.oepa, s.oepa);
    assert.equal(r.v.sr, s.sr);
    const f = ff.teams.find((t) => t.slug === r.slug);
    assert.equal(r.v.ppoOff, f ? f.all.off.ppo : null);
    assert.equal(r.v.fpDef, f ? f.all.def.fp : null);
  }
});

test("ranks: lower-is-better metrics rank the smallest value first; percentile 100 = best", () => {
  const { rows } = landscapeRows(info, new Map());
  const minDef = Math.min(...rows.map((r) => r.v.oepa as number));
  assert.equal(rankIn(rows, "oepa", minDef)?.rank, 1);
  const maxOff = Math.max(...rows.map((r) => r.v.epa as number));
  assert.equal(rankIn(rows, "epa", maxOff)?.rank, 1);
  assert.equal(pctFromRank(1, 138), 100);
  assert.equal(pctFromRank(138, 138), 0);
  assert.equal(rankIn(rows, "epa", null), null);
});

test("presets and profile pairs only use known metrics; defense side is lower-is-better except havoc", () => {
  for (const p of AXIS_PRESETS) {
    assert.ok(LANDSCAPE_METRICS[p.x] && LANDSCAPE_METRICS[p.y]);
    assert.equal(Object.keys(p.quadrants).length, 4);
  }
  for (const p of PROFILE_PAIRS) {
    if (p.def === "hav") assert.equal(LANDSCAPE_METRICS[p.def].hi, true);
    else assert.equal(LANDSCAPE_METRICS[p.def].hi, false);
  }
});

test("filters, formatting and readable colors", () => {
  const t = { hxRank: 30, conference: "Pac-12" } as LandscapeTeam;
  assert.equal(inLandscapeFilter(t, "G6"), true);
  assert.equal(inLandscapeFilter(t, "Top 25"), false);
  assert.equal(fmtMetric("epa", 0.1234), "+0.123");
  assert.equal(fmtMetric("oepa", -0.05), "−0.050");
  assert.equal(fmtMetric("sr", 44.31), "44.3%");
  assert.equal(readableTeamColor("#f2a900"), "#f2a900");
  assert.notEqual(readableTeamColor("#000000"), "#000000");
  assert.notEqual(readableTeamColor("#00205b"), readableTeamColor("#000000"));
});

test("new visual components never reference win_title or the retired board line", () => {
  for (const f of ["components/fbs-landscape.tsx", "components/team-profile-strip.tsx", "components/matchup-graphic.tsx", "lib/cfb/landscape.ts", "lib/cfb/landscape.server.ts"]) {
    const src = readFileSync(join(root, "src", f), "utf8");
    assert.doesNotMatch(src, /win_title|winTitle/);
    assert.doesNotMatch(src, /The board is posted/);
  }
});
