#!/usr/bin/env node
/**
 * Builds data/five_factors_2026.json for /stats/five-factors.
 *
 *   node scripts/build-five-factors.mjs --all <advanced.json> --nogt <advanced-excl-garbage.json> \
 *        --teams <cfbd out/2026/teams.json> --through <YYYY-MM-DD>
 *
 * Inputs are already-pulled CollegeFootballData /stats/season/advanced responses (FBS, year 2026), one over all
 * plays and one with excludeGarbageTime=true. No API key is read or written here. Deterministic; re-run after
 * each weekly pull.
 *
 * Factors (after Bill Connelly's Five Factors), RAW season values, not opponent-adjusted:
 *   sr   success rate                      offense: made; defense: allowed
 *   xpl  explosiveness (CFBD IsoPPP)       offense: made; defense: allowed
 *   fp   average drive start, own-yard line (100 − CFBD averageStart, which is yards to the attacked end zone)
 *   ppo  points per scoring opportunity (drive reaching the opponent 40 or closer)
 * The fifth factor, turnover margin, comes from the official box in data/stats_2026.json at read time.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

export const FIVE_FACTORS_PATH = "data/five_factors_2026.json";
const ROOT = join(import.meta.dirname, "..");
const r = (x, d) => (x == null || !Number.isFinite(x) ? null : Math.round(x * 10 ** d) / 10 ** d);

function side(u) {
  return {
    sr: r(u.successRate * 100, 1),
    xpl: r(u.explosiveness, 3),
    fp: r(100 - u.fieldPosition.averageStart, 1),
    ppo: r(u.pointsPerOpportunity, 2),
    opps: u.totalOpportunies ?? null,
    plays: u.plays ?? null,
    drives: u.drives ?? null,
  };
}

export function buildFiveFactors({ all, nogt, teams, through }) {
  const slugBy = new Map(teams.map((t) => [t.school, t.slug]));
  const gt = new Map(nogt.map((t) => [t.team, t]));
  const out = [];
  for (const t of all) {
    const slug = slugBy.get(t.team);
    if (!slug) throw new Error(`no slug for CFBD team ${t.team}`);
    const g = gt.get(t.team);
    if (!g) throw new Error(`no garbage-time-excluded row for ${t.team}`);
    out.push({
      slug,
      all: { off: side(t.offense), def: side(t.defense) },
      nogt: { off: side(g.offense), def: side(g.defense) },
    });
  }
  out.sort((a, b) => a.slug.localeCompare(b.slug));
  return {
    meta: {
      source: "CollegeFootballData (CFBD) /stats/season/advanced, FBS, 2026",
      through,
      note: "Raw season values, not opponent-adjusted. fp = average drive start as an own-yard line. ppo = points per drive that reaches the opponent 40 or closer.",
    },
    teams: out,
  };
}

function arg(name) {
  const i = process.argv.indexOf(`--${name}`);
  return i > 0 ? process.argv[i + 1] : null;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const read = (p) => JSON.parse(readFileSync(p, "utf8"));
  const [all, nogt, teams, through] = [arg("all"), arg("nogt"), arg("teams"), arg("through")];
  if (!all || !nogt || !teams || !through) {
    console.error("usage: build-five-factors.mjs --all F --nogt F --teams F --through YYYY-MM-DD");
    process.exit(1);
  }
  const file = buildFiveFactors({ all: read(all), nogt: read(nogt), teams: read(teams), through });
  writeFileSync(join(ROOT, FIVE_FACTORS_PATH), JSON.stringify(file) + "\n");
  console.log(`[five-factors] ${file.teams.length} teams through ${through}`);
}
