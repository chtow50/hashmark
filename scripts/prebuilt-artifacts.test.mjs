import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "node:test";
import { scanClientOutput } from "./check-client-bundle.mjs";
import { SIM_FREE_PATH, SIM_FULL_PATH } from "./generate-sim-free.mjs";

const ROOT = join(import.meta.dirname, "..");
const OUT = join(ROOT, ".vercel/output");
/** Current 10k sim (regenerated weekly by scripts/hx-sim-10k.mjs) — numbers are read, not pinned. */
const SIM_FULL = JSON.parse(readFileSync(join(ROOT, SIM_FULL_PATH), "utf8"));
const SIM_FULL_BASENAME = SIM_FULL_PATH.replace(/^data\//, "");
const SIM_FREE_BASENAME = SIM_FREE_PATH.replace(/^data\//, "").replace(/\.json$/, "");
const GA = SIM_FULL.teams.find((t) => t.slug === "georgia");
const esc = (x) => String(x).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function walk(dir) {
  const files = [];
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    const st = statSync(path);
    if (st.isDirectory()) files.push(...walk(path));
    else files.push(path);
  }
  return files;
}

function corpus() {
  const files = walk(OUT).filter((p) => /\.(js|mjs)$/.test(p));
  return files.map((p) => readFileSync(p, "utf8")).join("\n");
}

/** Server-only, Stripe-gated Edge Pack chunk (data/edge-packs/current via import.meta.glob). */
const GATED_PACK_CHUNK_RE = /functions\/__server\.func\/_ssr\/edge-pack-files\.server-[^/]+\.mjs$/;

function corpusExcludingGatedPack() {
  const files = walk(OUT).filter((p) => /\.(js|mjs)$/.test(p) && !GATED_PACK_CHUNK_RE.test(p));
  return files.map((p) => readFileSync(p, "utf8")).join("\n");
}

describe("prebuilt deploy artifacts", () => {
  it("public static output carries no win_title (Edge Pack / paid only)", () => {
    const hits = scanClientOutput(join(OUT, "static"));
    assert.deepEqual(hits, [], `win_title leaked into public static: ${JSON.stringify(hits)}`);
    const assets = walk(join(OUT, "static/assets")).filter((p) => p.endsWith(".js"));
    assert.ok(assets.length > 5, "static/assets has client chunks");
    const client = assets.map((p) => readFileSync(p, "utf8")).join("\n");
    // Free Make 12 still ships Georgia's make-field from the current sim; the title number never does.
    assert.match(client, new RegExp(esc(GA.make_field)));
    assert.ok(client.includes(SIM_FREE_BASENAME) || client.includes(SIM_FULL_BASENAME));
    assert.doesNotMatch(client, /\/workspace\/cfb\/week5_od_hx_ship_2026/);
  });

  it("includes PR #19 schedule filters in committed output", () => {
    const text = corpus();
    assert.match(text, /Top 25/);
    assert.match(text, /Schedule filter/);
    assert.match(text, /All FBS/);
  });

  it("includes matchup TeamMark logos in committed output", () => {
    const text = corpus();
    assert.match(text, /TeamMark/);
    assert.match(text, /logoSize/);
  });

  it("includes all six size-board groups in committed output", () => {
    const text = corpus();
    for (const label of ["QB", "Skill", "OL", "DL", "LB", "DB"]) {
      assert.match(text, new RegExp(label));
    }
    assert.match(text, /qbAvgWeightLbs/);
    assert.match(text, /dlAvgWeightLbs/);
    assert.match(text, /lbAvgWeightLbs/);
  });

  it("includes Week 1 tape, gaps, and the current-HX Make the 12 in committed output", () => {
    const text = corpus();
    assert.match(text, /36\/43/);
    assert.match(text, /make_field/);
    assert.match(text, new RegExp(esc(GA.make_field)));
    assert.match(text, new RegExp(esc(SIM_FULL.meta.seed)));
    assert.match(text, new RegExp(esc(SIM_FULL.meta.as_of)));
    assert.ok(text.includes(SIM_FREE_BASENAME));
    assert.match(text, new RegExp(esc(SIM_FULL.meta.hx_stamp)));
    assert.match(text, /10k draws/);
    assert.match(text, /make12FromSim|amd-draws|make-field, not title/);
    assert.doesNotMatch(text, /HX 2026\.4 · 10k draws/);
    assert.doesNotMatch(text, /make-field · HX 2026\.4 10k/);
    assert.doesNotMatch(text, /pre-Δ 10k draws/);
    assert.doesNotMatch(text, /not a post-2026\.3 re-sim/);
  });

  it("includes Week 2 FBS–FCS Vegas-only stamps in committed output", () => {
    const text = corpus();
    assert.match(text, /Vegas-only/);
    assert.match(text, /vegas_only_fcs_unrated/);
    assert.match(text, /401858213/);
    assert.match(text, /Florida A&M/);
    assert.match(text, /STATUS_FINAL/);
    assert.match(text, /home_score":77|"home_score": 77|homeScore:77/);
    assert.match(text, /6604311/);
    assert.match(text, /Hard Rock Stadium/);
  });

  it("includes Week 2 FBS–FBS Research kick/TV/Vegas stamps in committed output", () => {
    // Companion unit gate: src/lib/cfb/fcs-fbs-stamp-gate.test.ts (wrong stamp is worse than late).
    const text = corpus();
    assert.match(text, /401856682/);
    assert.match(text, /0024_week2_kick_tv_vegas/);
    assert.match(text, /selectBoardFeaturedKick/);
    assert.match(text, /timestamptz '2026-09-12 18:30:00-05'/);
    assert.match(text, /h\.slug = 'texas' then 1\.5 else -1\.5/);
    assert.match(text, /h\.slug = 'boston-college' then 3\.5 else -3\.5/);
    assert.match(text, /h\.slug = 'michigan' then -5\.5 else 5\.5/);
  });

  it("includes Week 2 Oklahoma @ Michigan FINAL in committed output", () => {
    const text = corpus();
    assert.match(text, /0025_week2_oklahoma_michigan_final/);
    assert.match(text, /Oklahoma @ Michigan — Michigan 17, Oklahoma 10/);
    assert.match(text, /home_score = 17/);
    assert.match(text, /away_score = 10/);
    assert.match(text, /h\.slug = 'michigan' and a\.slug = 'oklahoma'/);
  });

  it("includes Week 2 early-window CLEAR FINALs in committed output", () => {
    const text = corpus();
    assert.match(text, /0026_week2_early_window_finals/);
    assert.match(text, /Arizona State @ Texas A&M — Texas A&M 48, Arizona State 20/);
    assert.match(text, /Missouri @ Kansas — Missouri 38, Kansas 21/);
    assert.match(text, /h\.slug = 'texas-am' and a\.slug = 'arizona-state'/);
    assert.match(text, /home_score = 48/);
    assert.match(text, /401858215/);
    assert.match(text, /home_score":59|"home_score": 59|homeScore:59/);
  });

  it("includes Week 2 remaining CLEAR FINALs in committed output", () => {
    const text = corpus();
    assert.match(text, /0027_week2_remaining_finals/);
    assert.match(text, /Ohio State @ Texas — Texas 24, Ohio State 23/);
    assert.match(text, /Oregon @ Oklahoma State — Oklahoma State 39, Oregon 31/);
    assert.match(text, /h\.slug = 'texas' and a\.slug = 'ohio-state'/);
    assert.match(text, /home_score = 24/);
    assert.match(text, /away_score = 23/);
    assert.match(text, /401856682/);
    assert.match(text, /home_score":24|"home_score": 24|homeScore:24/);
  });

  it("includes Week 2 Top 25 closer cut in committed output", () => {
    const text = corpus();
    assert.match(text, /12\/19/);
    assert.match(text, /63\.2/);
    assert.match(text, /10\.81/);
    assert.match(text, /week2_tape_top25_closer_2026/);
    assert.match(text, /Top 25 closer 12\/19/);
  });

  it("includes Week 3 FBS–FBS Research kick/TV/Vegas stamps in committed output", () => {
    const text = corpus();
    assert.match(text, /0029_week3_kick_tv_vegas/);
    assert.match(text, /week3_stamp_compact_2026/);
    assert.match(text, /timestamptz '2026-09-17 18:30:00-05'/);
    assert.match(text, /h\.slug = 'pittsburgh' then 10\.5 else -10\.5/);
    assert.match(text, /h\.slug = 'wake-forest' then -20\.5 else 20\.5/);
    assert.match(text, /Syracuse @ Pittsburgh/);
  });

  it("includes Week 4 FBS–FBS Research kick/TV/Vegas stamps in committed output", () => {
    const text = corpus();
    assert.match(text, /0031_week4_kick_tv_vegas/);
    assert.match(text, /week4_fbs_fbs_kick_tv_vegas_2026/);
    assert.match(text, /timestamptz '2026-09-24 18:30:00-05'/);
    assert.match(text, /h\.slug = 'coastal-carolina' and a\.slug = 'liberty'/);
    assert.match(text, /h\.slug = 'lsu' then 5\.5 else -5\.5/);
    assert.match(text, /h\.slug = 'tennessee' then -4\.5 else 4\.5/);
    assert.match(text, /Liberty @ Coastal Carolina/);
    assert.match(text, /WEEK4_FEATURED|coastal-carolina/);
  });

  it("includes the Sep 23 Week 4 Vegas CLEAR refresh in committed output", () => {
    const text = corpus();
    assert.match(text, /0035_week4_vegas_clear_2026_09_23/);
    assert.match(text, /week4_vegas_clear_pack_2026-09-23/);
    assert.match(text, /h\.slug = 'coastal-carolina' then -2\.5 else 2\.5/);
    assert.match(text, /vegas_total = 50\.5/);
    assert.match(text, /h\.slug = 'lsu' then 8\.5 else -8\.5/);
    assert.match(text, /h\.slug = 'west-virginia' then 1\.5 else -1\.5/);
    assert.match(text, /h\.slug = 'usc' then -3 else 3/);
    assert.match(text, /timestamptz '2026-09-26 14:30:00-05'/);
    assert.match(text, /tv = 'ESPN2'/);
    assert.match(text, /timestamptz '2026-09-26 15:00:00-05'/);
    assert.match(text, /tv = 'ESPNU'/);
    assert.match(text, /401869941/);
    assert.match(text, /401860897/);
    assert.match(text, /401856806/);
  });

  it("includes Week 5 FBS–FBS Research kick/TV/Vegas stamps in committed output", () => {
    const text = corpus();
    assert.match(text, /0036_week5_kick_tv_vegas/);
    assert.match(text, /week5_fbs_fbs_kick_tv_vegas_2026/);
    assert.match(text, /timestamptz '2026-10-02 18:00:00-05'/);
    assert.match(text, /h\.slug = 'virginia-tech' then 5\.5 else -5\.5/);
    assert.match(text, /vegas_total = 56\.5/);
    assert.match(text, /h\.slug = 'northwestern' then -7 else 7/);
    assert.match(text, /h\.slug = 'minnesota' then -8\.5 else 8\.5/);
    assert.match(text, /h\.slug = 'iowa' then -14 else 14/);
    assert.match(text, /h\.slug = 'south-carolina' then 7 else -7/);
    assert.match(text, /h\.slug = 'usc' then 10 else -10/);
    assert.match(text, /timestamptz '2026-10-01 19:00:00-05'/);
    assert.match(text, /timestamptz '2026-10-01 20:00:00-05'/);
    assert.match(text, /timestamptz '2026-10-03 19:00:00-05'/);
    assert.match(text, /timestamptz '2026-10-03 20:30:00-05'/);
    assert.match(text, /timestamptz '2026-10-03 21:30:00-05'/);
    assert.match(text, /WEEK5_FEATURED/);
    assert.match(text, /selectWeekScopedFeatured/);
    assert.match(text, /Week 5 board/);
    assert.match(text, /401858245/);
  });

  it("includes the Sep 28 Week 5 Vegas CLEAR refresh in committed output", () => {
    const text = corpus();
    assert.match(text, /0041_week5_vegas_refresh_2026_09_28/);
    assert.match(text, /week5_vegas_clear_pack_2026-09-28/);
    assert.match(text, /VT −3\.5 \/ 52\.5/);
    assert.match(text, /h\.slug = 'new-mexico-state' then 2\.5 else -2\.5/);
    assert.match(text, /vegas_total = 54\.5/);
    assert.match(text, /h\.slug = 'tulsa' then 1\.5 else -1\.5/);
    assert.match(text, /vegas_total = 57\.5/);
    assert.match(text, /h\.slug = 'delaware' then -7 else 7/);
    assert.match(text, /vegas_total = 49\.5/);
    assert.match(text, /h\.slug = 'virginia-tech' then 3\.5 else -3\.5/);
    assert.match(text, /vegas_total = 52\.5/);
    assert.match(text, /h\.slug = 'northwestern' then -2\.5 else 2\.5/);
    assert.match(text, /vegas_total = 46\.5/);
    assert.match(text, /h\.slug = 'tennessee' then 7 else -7/);
    assert.match(text, /HOLD \(TV\) Auburn @ Tennessee/);
    assert.match(text, /leave tv null/);
  });

  it("includes the Sep 30 Auburn @ Tennessee TV ESPN stamp in committed output", () => {
    const text = corpus();
    assert.match(text, /0042_week5_auburn_tennessee_tv_espn/);
    assert.match(text, /week5_auburn_tennessee_tv_clear_2026-09-30/);
    assert.match(text, /TV field only/);
    assert.match(text, /set tv = 'ESPN'/);
    assert.match(text, /h\.slug = 'tennessee' and a\.slug = 'auburn'/);
    assert.match(text, /Source event 401856710/);
    assert.match(text, /Do not put ESPN event digits in this header/);
  });

  it("includes Week 6 FBS–FBS Research kick/TV/Vegas stamps in committed output", () => {
    const text = corpus();
    assert.match(text, /0043_week6_kick_tv_vegas/);
    assert.match(text, /week6_fbs_fbs_kick_tv_vegas_2026/);
    assert.match(text, /timestamptz '2026-10-09 21:15:00-05'/);
    assert.match(text, /h\.slug = 'byu' then 14\.5 else -14\.5/);
    assert.match(text, /vegas_total = 50\.5/);
    assert.match(text, /h\.slug = 'troy' then 8\.5 else -8\.5/);
    assert.match(text, /h\.slug = 'kennesaw-state' then -2\.5 else 2\.5/);
    assert.match(text, /h\.slug = 'oklahoma' then -9\.5 else 9\.5/);
    assert.match(text, /h\.slug = 'oregon' then 12\.5 else -12\.5/);
    assert.match(text, /h\.slug = 'alabama' then -3 else 3/);
    assert.match(text, /h\.slug = 'penn-state' then 1\.5 else -1\.5/);
    assert.match(text, /h\.slug = 'nebraska' then -9\.5 else 9\.5/);
    assert.match(text, /h\.slug = 'kentucky' then -10\.5 else 10\.5/);
    assert.match(text, /timestamptz '2026-10-06 19:00:00-05'/);
    assert.match(text, /WEEK6_FEATURED/);
    assert.match(text, /401856826/);
    assert.match(text, /FEATURED_SLATE_WEEK = 5/);
  });

  it("includes the Oct 5 Week 6 Vegas CLEAR refresh in committed output", () => {
    const text = corpus();
    assert.match(text, /0048_week6_vegas_clear_2026_10_05/);
    assert.match(text, /week6_vegas_clear_pack_2026-10-05/);
    assert.match(text, /timestamptz '2026-10-09 21:15:00-05'/);
    assert.match(text, /h\.slug = 'byu' then 10\.5 else -10\.5/);
    assert.match(text, /vegas_total = 48\.5/);
    assert.match(text, /h\.slug = 'troy' then 10\.5 else -10\.5/);
    assert.match(text, /h\.slug = 'florida' then 13\.5 else -13\.5/);
    assert.match(text, /vegas_total = 62\.5/);
    assert.match(text, /h\.slug = 'missouri' then 3\.5 else -3\.5/);
    assert.match(text, /h\.slug = 'alabama' then 1\.5 else -1\.5/);
    assert.match(text, /vegas_total = 55\.5/);
    assert.match(text, /h\.slug = 'washington' then 2\.5 else -2\.5/);
    assert.match(text, /tv = null/);
    assert.match(text, /HOLD \(TV\) Iowa @ Washington/);
    assert.match(text, /HOLD \(Vegas\) Kansas @ Utah/);
    assert.match(text, /WEEK6_FEATURED/);
    assert.match(text, /BOARD_WEEK is 6|BOARD_WEEK = 6/);
  });


  it("includes Week 2 O/D + HX 2026.4 stamp and Week 3 chrome in committed output", () => {
    const text = corpus();
    assert.match(text, /0028_week2_od_hx_ship/);
    assert.match(text, /HX 2026\.4/);
    // Chrome string used to ride along via the Week 3 SAMPLE pack embed; after
    // the Week 5 unlock bake that pack is gone — assert the 0028 migration note.
    assert.match(text, /chrome markets Week 3/);
    assert.match(text, /7\.9055/);
    assert.match(text, /7\.8131/);
    assert.match(text, /6\.4443/);
    assert.match(text, /0\.0717/);
    assert.match(text, /week2_od_hx_ship_2026/);
    assert.doesNotMatch(text, /The board is posted/);
  });

  it("includes Week 3 O/D + HX 2026.5 stamp (live chrome is Week 11)", () => {
    const text = corpus();
    assert.match(text, /0034_week3_od_hx_ship/);
    assert.match(text, /HX 2026\.5/);
    assert.match(text, /HX is Week 11/);
    assert.match(text, /last stamped poll \(Week 10, Nov\. 1\)/);
    assert.match(text, /Week 6 AP/);
    assert.match(text, /W10 stamp/);
    assert.match(text, /7\.8978/);
    assert.match(text, /0\.0711/);
    assert.match(text, /week3_od_hx_ship_2026/);
    assert.match(text, /sunday_od_delta_2026_w3/);
    assert.ok(text.includes(SIM_FREE_BASENAME));
    assert.match(text, new RegExp(esc(SIM_FULL.meta.hx_stamp)));
    assert.match(text, /10k draws/);
  });

  it("includes Week 3 remaining CLEAR FINALs and Week 3 tape in committed output", () => {
    const text = corpus();
    assert.match(text, /0033_week3_remaining_finals/);
    assert.match(text, /Miami @ Wake Forest — Wake Forest 20, Miami 33/);
    assert.match(text, /h\.slug = 'wake-forest' and a\.slug = 'miami'/);
    assert.match(text, /h\.slug = 'texas-am' and a\.slug = 'kentucky'/);
    assert.match(text, /week-3-tape/);
    assert.match(text, /49\/56/);
    assert.match(text, /23\/56/);
    assert.match(text, /week3_tape_2026/);
    assert.match(text, /week3_tape_top25_closer_2026/);
    assert.match(text, /5\/21/);
    assert.match(text, /20\/21/);
  });

  it("includes Week 4 O/D + HX 2026.6 stamp (live chrome is Week 6)", () => {
    const text = corpus();
    assert.match(text, /0040_week4_od_hx_ship/);
    assert.match(text, /HX 2026\.6/);
    assert.match(text, /7\.8964/);
    assert.match(text, /UCLA \+0\.071/);
    assert.match(text, /week4_od_hx_ship_2026/);
    assert.match(text, /sunday_od_delta_2026_w4/);
    assert.match(text, /Soft-cal FLAG/);
    assert.match(text, /sim_10k_2026_hx2026_\d/);
    assert.match(text, /HX 2026\.7/);
    assert.match(text, /10k draws/);
    assert.doesNotMatch(text, /unit O\/D pulse is live|pulse chrome/i);
  });

  it("includes Week 4 remaining FINALs and the Week 4 tape in committed output", () => {
    const text = corpus();
    assert.match(text, /0039_week4_remaining_finals/);
    assert.match(text, /Army @ Temple — Temple 17, Army 21/);
    assert.match(text, /h\.slug = 'temple' and a\.slug = 'army'/);
    assert.match(text, /h\.slug = 'lsu' and a\.slug = 'texas-am'/);
    assert.match(text, /h\.slug = 'wyoming' and a\.slug = 'hawaii'/);
    assert.match(text, /week-4-tape/);
    assert.match(text, /42\/57/);
    assert.match(text, /20\/57/);
    assert.match(text, /week4_tape_2026/);
    assert.match(text, /week4_tape_top25_closer_2026/);
    assert.match(text, /8\/18/);
    assert.match(text, /Soft-cal FLAG/);
    assert.match(text, /homepage desk uses FEATURED_SLATE_WEEK/);
    assert.match(text, /HX is Week 11/);
  });

  it("includes Week 4 Friday stories, Liberty FINAL, Iowa FCS, and Week 4 AP in committed output", () => {
    const text = corpus();
    assert.match(text, /0037_week4_liberty_coastal_final/);
    assert.match(text, /Liberty @ Coastal Carolina — Coastal Carolina 17, Liberty 34/);
    assert.match(text, /home_score = 17/);
    assert.match(text, /away_score = 34/);
    assert.match(text, /h\.slug = 'coastal-carolina' and a\.slug = 'liberty'/);
    assert.match(text, /0038_week4_ap_top25/);
    assert.match(text, /week4_ap_top25_2026/);
    assert.match(text, /\('ole-miss', 4\)/);
    assert.match(text, /\('texas-am', 23\)/);
    assert.match(text, /\('houston', 25\)/);
    assert.match(text, /week10_hx_vs_ap_gaps_2026/);
    assert.match(text, /week-4-texas-am-lsu/);
    assert.match(text, /week-4-ole-miss-florida/);
    assert.match(text, /week-4-clemson-cal/);
    assert.match(text, /week-4-missouri-mississippi-state/);
    assert.match(text, /Northern Iowa/);
    assert.match(text, /W10 stamp/);
    assert.match(text, /last stamped poll \(Week 10, Nov\. 1\)/);
    assert.doesNotMatch(text, /Virginia AP 25/);
  });

  it("includes Week 5 Friday stories, Thu FINALs, Oregon FCS, AP Week 5, and Week 5 chrome in committed output", () => {
    const text = corpus();
    assert.match(text, /0045_week5_thu_finals/);
    assert.match(text, /Western Kentucky @ New Mexico State — New Mexico State 34, Western Kentucky 13/);
    assert.match(text, /home_score = 34/);
    assert.match(text, /away_score = 13/);
    assert.match(text, /h\.slug = 'new-mexico-state' and a\.slug = 'western-kentucky'/);
    assert.match(text, /North Texas @ Tulsa — Tulsa 44, North Texas 45/);
    assert.match(text, /home_score = 44/);
    assert.match(text, /away_score = 45/);
    assert.match(text, /h\.slug = 'tulsa' and a\.slug = 'north-texas'/);
    assert.match(text, /0044_week5_ap_top25/);
    assert.match(text, /week5_ap_top25_2026/);
    assert.match(text, /\('florida', 8\)/);
    assert.match(text, /\('mississippi-state', 16\)/);
    assert.match(text, /\('missouri', 25\)/);
    assert.match(text, /week10_hx_vs_ap_gaps_2026/);
    assert.match(text, /week-5-florida-missouri/);
    assert.match(text, /week-5-miami-clemson/);
    assert.match(text, /week-5-alabama-mississippi-state/);
    assert.match(text, /week-5-ohio-state-iowa/);
    assert.match(text, /week-5-louisville-nc-state/);
    assert.match(text, /week-5-wku-nmsu-final/);
    assert.match(text, /Portland State/);
    assert.match(text, /W10 stamp/);
    assert.match(text, /HX is Week 11/);
    assert.match(text, /last stamped poll \(Week 10, Nov\. 1\)/);
    assert.doesNotMatch(text, /Texas A&M AP 23/);
  });


  it("includes Week 6 Friday stories, AP Week 6 (Oct. 4), and KU @ Utah Vegas in committed output", () => {
    const text = corpus();
    assert.match(text, /0052_week6_ap_top25/);
    assert.match(text, /week6_ap_top25_2026/);
    assert.match(text, /\('florida', 16\)/);
    assert.match(text, /\('missouri', 14\)/);
    assert.match(text, /\('iowa', 20\)/);
    assert.match(text, /\('byu', 8\)/);
    assert.match(text, /\('pittsburgh', 25\)/);
    assert.match(text, /week10_hx_vs_ap_gaps_2026/);
    assert.match(text, /Week 6 AP/);
    assert.match(text, /W10 stamp/);
    assert.match(text, /last stamped poll \(Week 10, Nov\. 1\)/);
    assert.match(text, /0053_week6_ku_utah_vegas/);
    assert.match(text, /then 15\.5 else -15\.5 end/);
    assert.match(text, /vegas_total = 51\.5/);
    for (const slug of [
      "week-6-georgia-alabama",
      "week-6-ucla-oregon",
      "week-6-texas-am-missouri",
      "week-6-iowa-washington",
      "week-6-ranked-chill-gaps",
      "week-6-midweek-tape",
    ]) {
      assert.match(text, new RegExp(slug));
    }
    assert.match(text, /HX and Vegas have Washington by about two\. FPI has Iowa by 3\.5\./);
    assert.match(text, /Week 6 Friday desk/);
  });

  it("includes Week 3 Pitt FINAL and Week 5 HX-vs-AP gaps in committed output", () => {
    const text = corpus();
    assert.match(text, /0032_week3_pitt_syracuse_final/);
    assert.match(text, /Syracuse @ Pittsburgh — Pittsburgh 27, Syracuse 13/);
    assert.match(text, /home_score = 27/);
    assert.match(text, /away_score = 13/);
    assert.match(text, /h\.slug = 'pittsburgh' and a\.slug = 'syracuse'/);
    assert.match(text, /week10_hx_vs_ap_gaps_2026/);
    assert.match(text, /week-4-texas-am-lsu/);
    assert.match(text, /week-3-houston-texas-tech/);
    assert.match(text, /week-3-lsu-ole-miss/);
    assert.match(text, /Vegas has Texas Tech/);
    assert.match(text, /Week 5 board/);
  });

  it("Edge is deleted: no Stripe, no pack download, no Edge pages on server or client", () => {
    const all = walk(OUT)
      .filter((p) => /\.(m?js|json)$/.test(p))
      .map((p) => readFileSync(p, "utf8"))
      .join("\n");
    assert.doesNotMatch(all, /STRIPE_SECRET_KEY|buy\.stripe\.com|VITE_EDGE_CHECKOUT/);
    assert.doesNotMatch(all, /\/api\/edge\/pack/);
    assert.doesNotMatch(all, /hx_edge_pack_week6_sample_2026|hx_edge_confidence_schema_2026/);
    assert.doesNotMatch(all, /Edge is paused\./);
    assert.equal(walk(join(OUT, "functions")).filter((p) => GATED_PACK_CHUNK_RE.test(p)).length, 0);
  });

  it("does not dump the current Edge Pack onto public client assets", () => {
    const client = walk(join(OUT, "static"))
      .filter((p) => /\.js$/.test(p))
      .map((p) => readFileSync(p, "utf8"))
      .join("\n");
    assert.doesNotMatch(client, /SAMPLE_5/);
    assert.doesNotMatch(client, /pack_body_paste/);
    assert.doesNotMatch(client, /hx_edge_pack_week6_sample_2026/);
    assert.doesNotMatch(client, /hx_edge_pack_week5_sample_2026/);
    assert.doesNotMatch(client, /hx_edge_pack_week3_sample_thickened_2026/);
    // Edge is paused: /edge/unlock, /edge/board, /edge/sim redirect to /edge; no paid copy ships.
    assert.doesNotMatch(client, /Post-purchase HX Edge Pack unlock|Paid checkout required|Paid is ranked cards/);
  });

  it("Edge leftovers are gone: no Edge Pack nav, no paid Edge pages, no locked Win title cell", () => {
    const text = corpus();
    assert.doesNotMatch(text, /Scenario Sim \(preview \/ offline\)/);
    assert.doesNotMatch(text, /Not this week’s paid pack/);
    assert.doesNotMatch(text, /Paid is ranked cards/);
    assert.doesNotMatch(text, /Win title · Edge Pack only|Edge Pack only · make-field stays free/);
    assert.doesNotMatch(text, />Edge Pack<\/|label: "Edge Pack"/);
    assert.doesNotMatch(text, /live interactive sim/i);
    assert.doesNotMatch(text, /waitlist/i);
  });

  it("includes mobile ranking cards so Re-Publish does not ship the swipe table", () => {
    const text = corpus();
    assert.match(text, /RankingCard/);
    assert.match(text, /AP · /);
    assert.match(text, /space-y-3 sm:hidden/);
    assert.doesNotMatch(text, /Swipe → AP stays/);
  });

  it("includes Week 6 Southern Miss @ Troy FINAL in committed output", () => {
    const text = corpus();
    assert.match(text, /0049_week6_usm_troy_final/);
    assert.match(text, /Southern Miss @ Troy — Troy 55, Southern Miss 34/);
    assert.match(text, /home_score = 55/);
    assert.match(text, /away_score = 34/);
    assert.match(text, /h\.slug = 'troy' and a\.slug = 'southern-miss'/);
    assert.match(text, /week6_finals_clear_2026-10-07/);
    assert.match(text, /Soft-cal FLAG stays/);
  });

  it("includes Week 6 Wednesday JXST @ KENN and NMSU @ FIU FINALs in committed output", () => {
    const text = corpus();
    assert.match(text, /0050_week6_jxst_kenn_nmsu_fiu_final/);
    assert.match(text, /Jacksonville State @ Kennesaw State — Jacksonville State 27, Kennesaw State 26/);
    assert.match(text, /New Mexico State @ FIU — FIU 22, New Mexico State 3/);
    assert.match(text, /home_score = 26,\\n    away_score = 27/);
    assert.match(text, /home_score = 22,\\n    away_score = 3\b/);
    assert.match(text, /h\.slug = 'kennesaw-state' and a\.slug = 'jacksonville-state'/);
    assert.match(text, /h\.slug = 'fiu' and a\.slug = 'new-mexico-state'/);
    assert.match(text, /week6_finals_clear_2026-10-08/);
    // USM @ Troy (0049) stays in the bundle untouched.
    assert.match(text, /Southern Miss @ Troy — Troy 55, Southern Miss 34/);
  });

  it("includes Week 6 Thursday FINALs (0051) with exact home/away orientation in committed output", () => {
    const text = corpus();
    assert.match(text, /0051_week6_thu_finals/);
    assert.match(text, /week6_finals_clear_2026-10-09/);
    assert.match(text, /Sam Houston @ Liberty — Liberty 35, Sam Houston 3/);
    assert.match(text, /Missouri State @ Western Kentucky — Western Kentucky 34, Missouri State 13/);
    assert.match(text, /South Florida @ UTSA — UTSA 31, South Florida 24/);
    assert.match(text, /South Alabama @ Arkansas State — South Alabama 56, Arkansas State 49/);
    assert.match(text, /home_score = 35,\\n    away_score = 3\\n/);
    assert.match(text, /home_score = 34,\\n    away_score = 13\\n/);
    assert.match(text, /home_score = 31,\\n    away_score = 24\\n/);
    assert.match(text, /home_score = 49,\\n    away_score = 56\\n/);
    assert.match(text, /and h\.slug = 'liberty' and a\.slug = 'sam-houston';/);
    assert.match(text, /and h\.slug = 'western-kentucky' and a\.slug = 'missouri-state';/);
    assert.match(text, /and h\.slug = 'utsa' and a\.slug = 'usf';/);
    assert.match(text, /and h\.slug = 'arkansas-state' and a\.slug = 'south-alabama';/);
    // Prior FINALs (0049/0050) stay in the bundle untouched.
    assert.match(text, /Jacksonville State @ Kennesaw State — Jacksonville State 27, Kennesaw State 26/);
    assert.match(text, /New Mexico State @ FIU — FIU 22, New Mexico State 3/);
  });

  it("includes the 32 Week 1 FCS stub finals (fcs-stubs backfill) in committed output", () => {
    const text = corpus();
    const pack = JSON.parse(
      readFileSync(join(ROOT, "data/fcs_backfill_week1_all_finals_clear_2026-10-09.json"), "utf8"),
    );
    assert.equal(pack.replacement_calls.length, 32);
    for (const call of pack.replacement_calls) {
      assert.ok(text.includes(call), `missing ${call}`);
    }
    for (const g of pack.games) {
      assert.ok(!text.includes(g.scheduled_call), `stale ${g.scheduled_call}`);
    }
    assert.match(text, /finalHome\("charlotte", 1, "2026-09-05", "The Citadel", 41, 43\)/);
  });

  it("includes the records-audit FCS finals (W0/3/4/5 + finalAway + TTU fix) in committed output", () => {
    const text = corpus();
    const spec = JSON.parse(
      readFileSync(join(ROOT, "data/records_audit_vs_espn_2026-10-09.json"), "utf8"),
    );
    const groups = spec.change_spec.groups;
    const calls = [
      ...groups.WEEK0_new_array.calls,
      ...groups.WEEK3_append.calls,
      ...groups.WEEK4_new_array.calls,
      ...groups.WEEK5_new_array.calls,
    ].map((c) => c.call);
    assert.equal(calls.length, 36);
    for (const call of calls) {
      // Newcomer opponents (NDSU, Sacramento State) are FBS games since 0093, not stubs.
      if (/"(North Dakota State|Sacramento State)"/.test(call)) assert.ok(!text.includes(call), `stale ${call}`);
      else assert.ok(text.includes(call), `missing ${call}`);
    }
    const ttu = groups.WEEK1_ttu_fix.calls[0];
    assert.ok(text.includes(ttu.with), `missing ${ttu.with}`);
    assert.ok(!text.includes(ttu.replace), `stale ${ttu.replace}`);
    assert.match(text, /finalHome\("kansas-state", 1, "2026-09-05", "Nicholls", 71, 3\)/);
    // finalAway has no callers since 0093 (every road FCS host was a 2026 newcomer), so rollup drops it.
    assert.doesNotMatch(text, /finalAway\("jacksonville-state", 0, "2026-08-29", "North Dakota State", 7, 33\)/); // moved to games with the 2026 newcomers (0093)
  });

  it("includes Week 6 Friday FINALs (0054) with exact home/away orientation in committed output", () => {
    const text = corpus();
    assert.match(text, /0054_week6_fri_finals/);
    assert.match(text, /Florida State @ Louisville — Louisville 44, Florida State 20/);
    assert.match(text, /Washington State @ Utah State — Utah State 17, Washington State 16/);
    assert.match(text, /Wyoming @ San José State — Wyoming 16, San José State 13/);
    assert.match(text, /Iowa @ Washington — Iowa 41, Washington 24/);
    assert.match(text, /Iowa State @ BYU — BYU 24, Iowa State 10/);
    assert.match(text, /and h\.slug = 'louisville' and a\.slug = 'florida-state';/);
    assert.match(text, /and h\.slug = 'utah-state' and a\.slug = 'washington-state';/);
    assert.match(text, /and h\.slug = 'san-jose-state' and a\.slug = 'wyoming';/);
    assert.match(text, /and h\.slug = 'washington' and a\.slug = 'iowa';/);
    assert.match(text, /and h\.slug = 'byu' and a\.slug = 'iowa-state';/);
    // Thursday FINALs (0051) stay in the bundle untouched.
    assert.match(text, /Sam Houston @ Liberty — Liberty 35, Sam Houston 3/);
  });

  it("includes Week 6 Saturday FINALs (0055) with exact home/away orientation in committed output", () => {
    const text = corpus();
    assert.match(text, /0055_week6_sat_finals/);
    assert.match(text, /Georgia @ Alabama — Georgia 20, Alabama 17/);
    assert.match(text, /Texas vs Oklahoma — Oklahoma 27, Texas 24/);
    assert.match(text, /LSU @ Kentucky — Kentucky 35, LSU 34/);
    assert.match(text, /and h\.slug = 'alabama' and a\.slug = 'georgia';/);
    assert.match(text, /and h\.slug = 'oklahoma' and a\.slug = 'texas';/);
    assert.match(text, /and h\.slug = 'kentucky' and a\.slug = 'lsu';/);
    assert.doesNotMatch(text, /finalHome\("bowling-green", 6, "2026-10-10", "Sacramento State", 38, 10\)/); // moved to games with the 2026 newcomers (0093)
    assert.doesNotMatch(text, /finalHome\("unlv", 6, "2026-10-10", "North Dakota State", 13, 7\)/); // moved to games with the 2026 newcomers (0093)
    // Friday FINALs (0054) stay in the bundle untouched.
    assert.match(text, /Iowa State @ BYU — BYU 24, Iowa State 10/);
  });

  it("includes Week 6 late FINALs (0056) so Week 6 is 56/56 in committed output", () => {
    const text = corpus();
    assert.match(text, /0056_week6_late_finals/);
    assert.match(text, /Boise State @ Fresno State — Boise State 38, Fresno State 31/);
    assert.match(text, /Hawaiʻi @ Arizona State — Arizona State 30, Hawaiʻi 12/);
    assert.match(text, /and h\.slug = 'fresno-state' and a\.slug = 'boise-state';/);
    assert.match(text, /and h\.slug = 'arizona-state' and a\.slug = 'hawaii';/);
  });

  it("includes Week 7 Tuesday FINALs (0058) with exact home/away orientation in committed output", () => {
    const text = corpus();
    assert.match(text, /0058_week7_tue_finals/);
    assert.match(text, /Delaware @ Middle Tennessee — Middle Tennessee 33, Delaware 30/);
    assert.match(text, /Florida International @ Jacksonville State — Jacksonville State 27, FIU 24/);
    assert.match(text, /and h\.slug = 'middle-tennessee' and a\.slug = 'delaware';/);
    assert.match(text, /and h\.slug = 'jacksonville-state' and a\.slug = 'fiu';/);
  });

  it("includes Week 7 Wednesday FINALs (0059) with exact home/away orientation in committed output", () => {
    const text = corpus();
    assert.match(text, /0059_week7_wed_finals/);
    assert.match(text, /Kennesaw State @ Missouri State — Missouri State 24, Kennesaw State 21/);
    assert.match(text, /Western Kentucky @ Sam Houston — Western Kentucky 16, Sam Houston 3/);
    assert.match(text, /and h\.slug = 'missouri-state' and a\.slug = 'kennesaw-state';/);
    assert.match(text, /and h\.slug = 'sam-houston' and a\.slug = 'western-kentucky';/);
  });

  it("includes Week 7 Thursday FINALs (0060) with exact home/away orientation in committed output", () => {
    const text = corpus();
    assert.match(text, /0060_week7_thu_finals/);
    assert.match(text, /East Carolina @ UAB — UAB 30, East Carolina 17 \(OT\)/);
    assert.match(text, /Georgia Southern @ Old Dominion — Georgia Southern 23, Old Dominion 15 \(road win\)/);
    assert.match(text, /Colorado State @ Texas State — Texas State 66, Colorado State 27/);
    assert.match(text, /and h\.slug = 'uab' and a\.slug = 'east-carolina';/);
    assert.match(text, /and h\.slug = 'old-dominion' and a\.slug = 'georgia-southern';/);
    assert.match(text, /and h\.slug = 'texas-state' and a\.slug = 'colorado-state';/);
  });

  it("includes Week 7 Friday FINALs (0061) with exact home/away orientation in committed output", () => {
    const text = corpus();
    assert.match(text, /0061_week7_fri_finals/);
    assert.match(text, /Memphis @ Tulane — Tulane 31, Memphis 17/);
    assert.match(text, /Washington @ Purdue — Washington 38, Purdue 26 \(road win\)/);
    assert.match(text, /App State @ Coastal Carolina — App State 35, Coastal Carolina 32 \(road win\)/);
    assert.match(text, /and h\.slug = 'tulane' and a\.slug = 'memphis';/);
    assert.match(text, /and h\.slug = 'purdue' and a\.slug = 'washington';/);
    assert.match(text, /and h\.slug = 'coastal-carolina' and a\.slug = 'app-state';/);
  });

  it("includes Week 7 Saturday FINALs (0062) and Week 7 FCS stubs in committed output", () => {
    const text = corpus();
    assert.match(text, /0062_week7_sat_finals/);
    assert.match(text, /Alabama @ Tennessee — Tennessee 26, Alabama 10/);
    assert.match(text, /Ohio State @ Indiana — Ohio State 19, Indiana 15 \(road win\)/);
    assert.match(text, /Florida State @ Miami — Miami 43, Florida State 35 \(2OT\)/);
    assert.match(text, /and h\.slug = 'tennessee' and a\.slug = 'alabama';/);
    assert.match(text, /and h\.slug = 'indiana' and a\.slug = 'ohio-state';/);
    assert.match(text, /and h\.slug = 'miami' and a\.slug = 'florida-state';/);
    assert.match(text, /finalHome\("clemson", 7, "2026-10-17", "Charleston Southern", 37, 0\)/);
    assert.doesNotMatch(text, /finalAway\("ohio", 7, "2026-10-17", "Sacramento State", 48, 7\)/); // moved to games with the 2026 newcomers (0093)
    // Friday FINALs (0061) stay in the bundle untouched.
    assert.match(text, /Memphis @ Tulane — Tulane 31, Memphis 17/);
  });

  it("includes the Week 8 board, Week 7 tape, 0063 NEB@ORE FINAL, 0064 Week 8 kicks, and 0065 Week 7 AP in committed output", () => {
    const text = corpus();
    assert.match(text, /0063_week7_late_finals/);
    assert.match(text, /Nebraska @ Oregon — Oregon 17, Nebraska 14/);
    assert.match(text, /and h\.slug = 'oregon' and a\.slug = 'nebraska';/);
    assert.match(text, /0064_week8_kick_tv_vegas/);
    assert.match(text, /kickoff_at = timestamptz '2026-10-24 18:30:00-05'/);
    assert.match(text, /0065_week7_ap_top25/);
    assert.match(text, /\('kentucky', 15\)/);
    assert.match(text, /\('northwestern', 25\)/);
    assert.match(text, /week7_tape_2026/);
    assert.match(text, /Soft-cal FLAG/);
    assert.doesNotMatch(text, /The board is posted/);
  });

  it("includes Week 8 Tuesday FINALs (0066) with exact home/away orientation in committed output", () => {
    const text = corpus();
    assert.match(text, /0066_week8_tue_finals/);
    assert.match(text, /Middle Tennessee @ FIU — Middle Tennessee 26, FIU 23/);
    assert.match(text, /Missouri State @ Delaware — Delaware 61, Missouri State 38/);
    assert.match(text, /South Alabama @ Marshall — Marshall 20, South Alabama 13/);
    assert.match(text, /and h\.slug = 'fiu' and a\.slug = 'middle-tennessee';/);
    assert.match(text, /and h\.slug = 'delaware' and a\.slug = 'missouri-state';/);
    assert.match(text, /and h\.slug = 'marshall' and a\.slug = 'south-alabama';/);
  });

  it("includes Week 8 Wednesday FINAL (0067) with exact home/away orientation in committed output", () => {
    const text = corpus();
    assert.match(text, /0067_week8_wed_finals/);
    assert.match(text, /New Mexico State @ Sam Houston — New Mexico State 30, Sam Houston 24/);
    assert.match(text, /and h\.slug = 'sam-houston' and a\.slug = 'new-mexico-state';/);
  });

  it("includes Week 8 Thursday FINALs (0068) with exact home/away orientation in committed output", () => {
    const text = corpus();
    assert.match(text, /0068_week8_thu_finals/);
    assert.match(text, /James Madison @ App State — James Madison 31, App State 34/);
    assert.match(text, /and h\.slug = 'app-state' and a\.slug = 'james-madison';/);
    assert.match(text, /and h\.slug = 'kennesaw-state' and a\.slug = 'liberty';/);
    assert.match(text, /and h\.slug = 'memphis' and a\.slug = 'east-carolina';/);
  });

  it("includes Week 8 Friday FINALs (0069) with exact home/away orientation in committed output", () => {
    const text = corpus();
    assert.match(text, /0069_week8_fri_finals/);
    assert.match(text, /Duke @ Virginia — Duke 19, Virginia 16/);
    assert.match(text, /and h\.slug = 'virginia' and a\.slug = 'duke';/);
    assert.match(text, /and h\.slug = 'uconn' and a\.slug = 'massachusetts';/);
    assert.match(text, /and h\.slug = 'tulsa' and a\.slug = 'army';/);
    assert.match(text, /and h\.slug = 'wyoming' and a\.slug = 'air-force';/);
    assert.match(text, /and h\.slug = 'stanford' and a\.slug = 'nc-state';/);
  });

  it("includes Week 8 Saturday FINALs (0070) and Week 8 FCS stubs with exact home/away orientation in committed output", () => {
    const text = corpus();
    assert.match(text, /0070_week8_sat_finals/);
    assert.match(text, /and h\.slug = 'miami' and a\.slug = 'pittsburgh';/);
    assert.match(text, /and h\.slug = 'smu' and a\.slug = 'california';/);
    assert.match(text, /and h\.slug = 'northwestern' and a\.slug = 'rutgers';/);
    assert.match(text, /and h\.slug = 'kansas' and a\.slug = 'baylor';/);
    assert.match(text, /and h\.slug = 'oklahoma-state' and a\.slug = 'colorado';/);
    assert.doesNotMatch(text, /finalHome\("ball-state", 8, "2026-10-24", "Sacramento State", 34, 17\)/); // moved to games with the 2026 newcomers (0093)
    assert.doesNotMatch(text, /finalHome\("new-mexico", 8, "2026-10-24", "North Dakota State", 21, 16\)/); // moved to games with the 2026 newcomers (0093)
  });

  it("pins serverless function runtime to nodejs22.x (Vercel blocked new nodejs20.x after 2026-10-01)", () => {
    const cfgPath = join(OUT, "functions/__server.func/.vc-config.json");
    assert.ok(existsSync(cfgPath), "missing .vc-config.json");
    const cfg = JSON.parse(readFileSync(cfgPath, "utf8"));
    assert.equal(cfg.runtime, "nodejs22.x");
    const nitro = JSON.parse(readFileSync(join(OUT, "nitro.json"), "utf8"));
    assert.equal(nitro?.config?.vercel?.functions?.runtime, "nodejs22.x");
    const nitroText = readFileSync(join(OUT, "nitro.json"), "utf8");
    assert.doesNotMatch(nitroText, /nodejs20\.x/);
  });

  it("includes Week 9 Tuesday FINALs (0074) with exact home/away orientation in committed output", () => {
    const text = corpus();
    assert.match(text, /0074_week9_tue_finals/);
    assert.match(text, /Delaware @ Western Kentucky — Delaware 35, Western Kentucky 21/);
    assert.match(text, /Sam Houston @ Missouri State — Missouri State 24, Sam Houston 3/);
    assert.match(text, /and h\.slug = 'western-kentucky' and a\.slug = 'delaware';/);
    assert.match(text, /and h\.slug = 'missouri-state' and a\.slug = 'sam-houston';/);
  });

  it("includes Week 9 Wednesday FINALs (0075) with exact home/away orientation in committed output", () => {
    const text = corpus();
    assert.match(text, /0075_week9_wed_finals/);
    assert.match(text, /Kennesaw State @ Middle Tennessee — Kennesaw State 44, Middle Tennessee 28/);
    assert.match(text, /Jacksonville State @ New Mexico State — Jacksonville State 24, New Mexico State 0/);
    assert.match(text, /and h\.slug = 'middle-tennessee' and a\.slug = 'kennesaw-state';/);
    assert.match(text, /and h\.slug = 'new-mexico-state' and a\.slug = 'jacksonville-state';/);
  });

  it("includes Week 9 Thursday FINALs (0076) with exact home/away orientation in committed output", () => {
    const text = corpus();
    assert.match(text, /0076_week9_thu_finals/);
    assert.match(text, /Florida Atlantic @ North Texas — North Texas 48, Florida Atlantic 41/);
    assert.match(text, /Troy @ James Madison — Troy 24, James Madison 21/);
    assert.match(text, /and h\.slug = 'north-texas' and a\.slug = 'florida-atlantic';/);
    assert.match(text, /and h\.slug = 'james-madison' and a\.slug = 'troy';/);
  });

  it("includes Week 9 Friday FINALs (0077) with exact home/away orientation in committed output", () => {
    const text = corpus();
    assert.match(text, /0077_week9_fri_finals/);
    assert.match(text, /Tulane @ Charlotte — Tulane 38, Charlotte 31/);
    assert.match(text, /Baylor @ UCF — Baylor 41, UCF 9/);
    assert.match(text, /and h\.slug = 'charlotte' and a\.slug = 'tulane';/);
    assert.match(text, /and h\.slug = 'ucf' and a\.slug = 'baylor';/);
  });

  it("includes Week 9 Saturday FINALs (0078) and the UTEP FCS stub with exact home/away orientation in committed output", () => {
    const text = corpus();
    assert.match(text, /0078_week9_sat_finals/);
    assert.match(text, /and h\.slug = 'texas-tech' and a\.slug = 'arizona';/);
    assert.match(text, /and h\.slug = 'nc-state' and a\.slug = 'california';/);
    assert.match(text, /and h\.slug = 'syracuse' and a\.slug = 'smu';/);
    assert.match(text, /and h\.slug = 'nebraska' and a\.slug = 'washington';/);
    assert.match(text, /and h\.slug = 'memphis' and a\.slug = 'army';/);
    assert.doesNotMatch(text, /finalAway\("utep", 9, "2026-10-31", "North Dakota State", 7, 31\)/); // moved to games with the 2026 newcomers (0093)
  });

  it("includes Week 9 Saturday late FINALs (0079) with exact home/away orientation in committed output", () => {
    const text = corpus();
    assert.match(text, /0079_week9_sat_late_finals/);
    assert.match(text, /and h\.slug = 'boise-state' and a\.slug = 'texas-state';/);
    assert.match(text, /and h\.slug = 'unlv' and a\.slug = 'northern-illinois';/);
    assert.match(text, /and h\.slug = 'fresno-state' and a\.slug = 'oregon-state';/);
  });

  it("includes Week 10 Tuesday FINALs (0082) with exact home/away orientation in committed output", () => {
    const text = corpus();
    assert.match(text, /0082_week10_tue_finals/);
    assert.match(text, /Ohio @ Akron — Ohio 28, Akron 20/);
    assert.match(text, /Buffalo @ Miami \(OH\) — Buffalo 34, Miami \(OH\) 31/);
    assert.match(text, /and h\.slug = 'akron' and a\.slug = 'ohio';/);
    assert.match(text, /and h\.slug = 'miami-oh' and a\.slug = 'buffalo';/);
  });


  it("includes Week 10 Wednesday FINALs (0083) with exact home/away orientation in committed output", () => {
    const text = corpus();
    assert.match(text, /0083_week10_wed_finals/);
    assert.match(text, /Ball State @ Massachusetts — Massachusetts 31, Ball State 30/);
    assert.match(text, /Central Michigan vs Eastern Michigan \(neutral, Ford Field\) — Central Michigan 35, Eastern Michigan 7/);
    assert.match(text, /and h\.slug = 'massachusetts' and a\.slug = 'ball-state';/);
    assert.match(text, /and h\.slug = 'eastern-michigan' and a\.slug = 'central-michigan';/);
  });

  it("includes Week 11 Tuesday FINALs (0089) with exact home/away orientation in committed output", () => {
    const text = corpus();
    assert.match(text, /0089_week11_tue_finals/);
    assert.match(text, /Western Michigan @ Akron — Western Michigan 42, Akron 14/);
    assert.match(text, /and h\.slug = 'akron' and a\.slug = 'western-michigan';/);
    assert.match(text, /and h\.slug = 'bowling-green' and a\.slug = 'kent-state';/);
    assert.match(text, /and h\.slug = 'miami-oh' and a\.slug = 'ohio';/);
  });

  it("includes Week 11 Wednesday FINALs (0090) with exact home/away orientation in committed output", () => {
    const text = corpus();
    assert.match(text, /0090_week11_wed_finals/);
    assert.match(text, /Buffalo @ Ball State — Buffalo 28, Ball State 7/);
    assert.match(text, /and h\.slug = 'ball-state' and a\.slug = 'buffalo';/);
    assert.match(text, /and h\.slug = 'toledo' and a\.slug = 'massachusetts';/);
  });

  it("keeps PGLite wasm sidecars next to the server bundle", () => {
    const libs = join(OUT, "functions/__server.func/_libs");
    for (const name of ["pglite.wasm", "initdb.wasm", "pglite.data"]) {
      assert.ok(existsSync(join(libs, name)), `missing ${name}`);
    }
  });

  it("includes the Week 9 board, Week 8 tape, 0071 HOU@UTAH FINAL, 0072 Week 9 kicks, and 0073 Week 8 AP in committed output", () => {
    const text = corpus();
    assert.match(text, /0071_week8_late_finals/);
    assert.match(text, /Houston @ Utah — Houston 13, Utah 21/);
    assert.match(text, /and h\.slug = 'utah' and a\.slug = 'houston';/);
    assert.match(text, /0072_week9_kick_tv_vegas/);
    assert.match(text, /kickoff_at = timestamptz '2026-10-31 18:30:00-05'/);
    assert.match(text, /0073_week8_ap_top25/);
    assert.match(text, /\('miami', 1\)/);
    assert.match(text, /\('arizona', 25\)/);
    assert.match(text, /week8_tape_2026/);
    assert.match(text, /week10_hx_vs_ap_gaps_2026/);
    assert.match(text, /Soft-cal FLAG/);
    assert.doesNotMatch(text, /The board is posted/);
  });

  it("includes the Week 10 board, Week 9 tape, 0080 Week 10 kicks, and 0081 Week 9 AP in committed output", () => {
    const text = corpus();
    assert.match(text, /0080_week10_kick_tv_vegas/);
    assert.match(text, /kickoff_at = timestamptz '2026-11-07 14:30:00-06'/);
    assert.match(text, /0081_week9_ap_top25/);
    assert.match(text, /\('boise-state', 20\)/);
    assert.match(text, /\('northwestern', 20\)/);
    assert.match(text, /\('wisconsin', 25\)/);
    assert.match(text, /week9_tape_2026/);
    assert.match(text, /Week 9 AP/);
    assert.match(text, /W10 stamp/);
    assert.match(text, /week10_hx_vs_ap_gaps_2026/);
    assert.match(text, /Soft-cal FLAG/);
    assert.doesNotMatch(text, /The board is posted/);
  });

  it("includes the Week 11 board, Week 10 tape, 0087 Week 11 kicks, and 0088 Week 10 AP in committed output", () => {
    const text = corpus();
    assert.match(text, /0087_week11_kick_tv_vegas/);
    assert.match(text, /kickoff_at = timestamptz '2026-11-14 14:30:00-06'/);
    assert.match(text, /0088_week10_ap_top25/);
    assert.match(text, /\('miami', 1\)/);
    assert.match(text, /\('georgia', 2\)/);
    assert.match(text, /\('utah', 3\)/);
    assert.match(text, /\('florida', 25\)/);
    assert.match(text, /week10_tape_2026/);
    assert.match(text, /week10_hx_vs_ap_gaps_2026/);
    assert.match(text, /Soft-cal FLAG/);
    assert.doesNotMatch(text, /The board is posted/);
  });
  it("includes the Week 12 board migrations (0100 Sunday sweep, 0101 Week 12 kicks) in committed output", () => {
    const text = corpus();
    assert.match(text, /0100_week11_sun_finals/);
    assert.match(text, /0101_week12_kick_tv/);
    assert.match(text, /kickoff_at = timestamptz '2026-11-21 14:30:00-06'/);
    assert.match(text, /kickoff_at = timestamptz '2026-11-15 12:00:00-06'/);
    assert.match(text, /week11_tape_2026/);
    assert.match(text, /Soft-cal FLAG/);
    assert.doesNotMatch(text, /The board is posted/);
  });
  it("includes the Week 13 board migrations (0109 Sunday sweep, 0111 Week 13 kicks, 0112 Week 12 AP/CFP) in committed output", () => {
    const text = corpus();
    assert.match(text, /0109_week12_sun_finals/);
    assert.match(text, /0111_week13_kick_tv/);
    assert.match(text, /0112_week12_ap_cfp_rankings/);
    assert.match(text, /kickoff_at = timestamptz '2026-11-28 18:30:00-06'/);
    assert.match(text, /week12_tape_2026/);
    assert.match(text, /Soft-cal FLAG/);
    assert.doesNotMatch(text, /The board is posted/);
  });
  // BEGIN week14-board-test
  it("includes the Week 14 board, Week 13 tape, 0119 Week 14 title games, 0117 Sunday sweep, 0118 refit, and 0120 Week 13 AP/CFP in committed output", () => {
    const text = corpus();
    assert.match(text, /0117_week13_sun_finals/);
    assert.match(text, /0118_hx_refit_2026_11_29/);
    assert.match(text, /0119_week14_championship_games/);
    assert.match(text, /0120_week13_ap_cfp_rankings/);
    assert.match(text, /timestamptz '2026-12-05 15:00:00-06'/);
    assert.match(text, /week13_tape_2026/);
    assert.match(text, /week14_tape_2026/);
    assert.match(text, /0127_hx_refit_2026_12_06/);
    assert.match(text, /8\/10/);
    assert.match(text, /Week 14 tape/);
    assert.match(text, /Week 15 board/);
    assert.match(text, /Soft-cal FLAG/);
    assert.doesNotMatch(text, /The board is posted/);
  });
  // END week14-board-test

  it("includes the 2026 conference alignment (0121), Week 13 Pac-12 crossover FINALs (0122), 0123 refit, and 0124 Week 14 AP / Dec. 1 CFP migrations in committed output", () => {
    const text = corpus();
    assert.match(text, /0121_conference_alignment_2026/);
    assert.match(text, /0122_week13_pac12_crossover_finals/);
    assert.match(text, /0123_hx_refit_2026_12_01/);
    assert.match(text, /0124_week14_ap_cfp_rankings/);
    assert.match(text, /Soft-cal FLAG/);
    assert.doesNotMatch(text, /The board is posted/);
  });

  it("includes the final Week 15 AP / Dec. 6 CFP + seeds (0128) and the Week 16 bowls + CFP first round (0129) in committed output", () => {
    const text = corpus();
    assert.match(text, /0128_week15_final_ap_cfp_rankings/);
    assert.match(text, /0129_postseason_bowls_cfp_first_round/);
    assert.match(text, /Week 15 AP/);
    assert.match(text, /W15 final/);
    assert.match(text, /Final CFP rankings · Dec\. 6/);
    assert.match(text, /IS4S Salute to Veterans Bowl/);
    assert.match(text, /Soft-cal FLAG/);
    assert.doesNotMatch(text, /W14 stamp/);
    assert.doesNotMatch(text, /The board is posted/);
  });

  it("includes Week 12 Tuesday FINALs (0104) with exact home/away orientation in committed output", () => {
    const text = corpus();
    assert.match(text, /0104_week12_tue_finals/);
    assert.match(text, /Eastern Michigan @ Western Michigan — Western Michigan 34, Eastern Michigan 27/);
    assert.match(text, /and h\.slug = 'western-michigan' and a\.slug = 'eastern-michigan';/);
    assert.match(text, /and h\.slug = 'ohio' and a\.slug = 'ball-state';/);
    assert.match(text, /and h\.slug = 'kent-state' and a\.slug = 'miami-oh';/);
  });

  it("includes Week 12 Wednesday FINALs (0105) with exact home/away orientation in committed output", () => {
    const text = corpus();
    assert.match(text, /0105_week12_wed_finals/);
    assert.match(text, /Akron @ Massachusetts — Massachusetts 33, Akron 34/);
    assert.match(text, /and h\.slug = 'massachusetts' and a\.slug = 'akron';/);
    assert.match(text, /and h\.slug = 'buffalo' and a\.slug = 'central-michigan';/);
  });

  it("includes Week 12 Thursday FINAL (0106) with exact home/away orientation in committed output", () => {
    const text = corpus();
    assert.match(text, /0106_week12_thu_finals/);
    assert.match(text, /Rice @ Temple — Temple 27, Rice 31/);
    assert.match(text, /and h\.slug = 'temple' and a\.slug = 'rice';/);
  });

  it("includes Week 12 Friday FINALs (0107) with exact home/away orientation in committed output", () => {
    const text = corpus();
    assert.match(text, /0107_week12_fri_finals/);
    assert.match(text, /Iowa State @ UCF — UCF 48, Iowa State 17/);
    assert.match(text, /and h\.slug = 'ucf' and a\.slug = 'iowa-state';/);
    assert.match(text, /and h\.slug = 'michigan-state' and a\.slug = 'oregon';/);
  });

  it("includes Week 12 Saturday FINALs (0108) with exact home/away orientation in committed output", () => {
    const text = corpus();
    assert.match(text, /0108_week12_sat_finals/);
    assert.match(text, /Georgia @ South Carolina — South Carolina 6, Georgia 34/);
    assert.match(text, /and h\.slug = 'south-carolina' and a\.slug = 'georgia';/);
    assert.match(text, /and h\.slug = 'north-dakota-state' and a\.slug = 'northern-illinois';/);
  });
  it("includes Week 13 Tuesday FINALs (0113) with exact home/away orientation in committed output", () => {
    const text = corpus();
    assert.match(text, /0113_week13_tue_finals/);
    assert.match(text, /Kent State @ Eastern Michigan — Eastern Michigan 17, Kent State 12/);
    assert.match(text, /and h\.slug = 'eastern-michigan' and a\.slug = 'kent-state';/);
    assert.match(text, /and h\.slug = 'western-michigan' and a\.slug = 'miami-oh';/);
  });
  it("includes Week 13 Thursday FINALs (0114) with exact home/away orientation in committed output", () => {
    const text = corpus();
    assert.match(text, /0114_week13_thu_finals/);
    assert.match(text, /TCU @ Texas Tech — Texas Tech 48, TCU 27/);
    assert.match(text, /and h\.slug = 'texas-tech' and a\.slug = 'tcu';/);
  });
  it("includes Week 13 Friday FINALs (0115) with exact home/away orientation in committed output", () => {
    const text = corpus();
    assert.match(text, /0115_week13_fri_finals/);
    assert.match(text, /Texas @ Texas A&M — Texas 16, Texas A&M 6/);
    assert.match(text, /and h\.slug = 'texas-am' and a\.slug = 'texas';/);
  });
  it("includes Week 13 Saturday FINALs (0116) with exact home/away orientation in committed output", () => {
    const text = corpus();
    assert.match(text, /0116_week13_sat_finals/);
    assert.match(text, /Ohio State Buckeyes — Ohio State Buckeyes 45, Michigan Wolverines 0|Michigan Wolverines @ Ohio State Buckeyes — Ohio State Buckeyes 45, Michigan Wolverines 0/);
    assert.match(text, /and h\.slug = 'ohio-state' and a\.slug = 'michigan';/);
  });
  it("includes Week 14 Friday FINALs (0125) with exact home/away orientation in committed output", () => {
    const text = corpus();
    assert.match(text, /0125_week14_fri_finals/);
    assert.match(text, /and h\.slug = 'utah' and a\.slug = 'texas-tech';/);
  });
});
