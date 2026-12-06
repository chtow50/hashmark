import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "node:test";
import { qbDesk, deskKey, DEFAULT_QB } from "./qb-desk.server.ts";

const root = join(import.meta.dirname, "../../..");
const text = readFileSync(join(root, "data/qb_desk_2026.json"), "utf8");
const file = JSON.parse(text);
const stats = JSON.parse(readFileSync(join(root, "data/stats_2026.json"), "utf8"));
// Minimal teams table (the real one lives in the database): SEC slugs tagged, everyone else "Other".
const SEC = ["alabama", "arkansas", "auburn", "florida", "georgia", "kentucky", "lsu", "mississippi-state", "missouri", "oklahoma", "ole-miss", "south-carolina", "tennessee", "texas", "texas-am", "vanderbilt"];
const teams = stats.teams.map((t: { slug: string }) => ({
  slug: t.slug,
  name: t.slug,
  shortName: t.slug,
  conference: SEC.includes(t.slug) ? "SEC" : "Other",
  colorPrimary: "#888888",
}));

describe("data/qb_desk_2026.json", () => {
  it("is dated, sourced, carries no credential, and covers every /stats QB", () => {
    assert.equal(file.meta.as_of, stats.meta.as_of);
    assert.match(file.meta.game_source, /CollegeFootballData/);
    assert.doesNotMatch(text, /api[_-]?key|bearer|authorization|CFBD_KEY/i);
    assert.equal(file.qbs.length, stats.qb.length);
  });
  it("game logs add up to the official attempts within 3", () => {
    // CFBD had not published the player box for Bowling Green vs UMass (Sat Nov 28, ESPN/CFBD 401866475) at the
    // Nov 29 pull, so those two teams (and San Diego State: Stone Saunders is 5 attempts short of the official 190 in the Dec 5 CFBD box)' QBs are short one game in the logs until CFBD posts it.
    const cfbdBoxPending = new Set(["bowling-green", "massachusetts", "san-diego-state"]);
    for (const q of file.qbs) {
      if (cfbdBoxPending.has(q.slug)) continue;
      const s = stats.qb.find((x: { name: string; slug: string }) => x.name === q.name && x.slug === q.slug);
      assert.ok(Math.abs(q.att_logs - s.att) <= 3, `${q.name} ${q.att_logs} vs ${s.att}`);
    }
  });
});

describe("QB Desk", () => {
  it("Marcel Reed: Week 13 vs Texas (no pass attempts), season line before matches the Nov 28 build (no Week 14 game, so no EPA-before)", () => {
    const d = qbDesk(DEFAULT_QB, teams)!;
    assert.equal(d.qb.name, "Marcel Reed");
    assert.equal(d.last?.opp, "texas");
    assert.deepEqual([d.last?.c, d.last?.a, d.last?.y, d.last?.td, d.last?.i], [0, 0, 0, 0, 0]);
    assert.deepEqual(d.line.before, { g: 11, att: 287, cmp: 160, yds: 1712, td: 8, int: 9, ruy: 206 });
    assert.equal(d.values.before?.epa, null);
    assert.equal(d.values.after.epa, 0.015);
    assert.equal(d.values.before?.tepa, null);
    assert.equal(d.values.after.tepa, 3.6);
    const sec = d.pools.find((p) => p.label === "SEC")!;
    assert.deepEqual(sec.ranks.eff.after, { rank: 17, n: 17 });
    assert.equal(d.last?.gameKey, "2026-11-27-texas-at-texas-am");
    assert.match(d.epaBeforeNote ?? "", /EPA before this game needs a stats build from just before it/);
  });
  it("opponents use the database display name (Hawaiʻi with the ʻokina)", () => {
    const named = teams.map((t: { slug: string }) => (t.slug === "hawaii" ? { ...t, name: "Hawaiʻi", shortName: "Hawaiʻi" } : t));
    const vsHawaii = file.qbs.filter((q: { games: { opp: string | null }[] }) => q.games.some((g) => g.opp === "hawaii"));
    let checked = 0;
    for (const e of vsHawaii) {
      const d = qbDesk(e.key, named);
      if (!d || d.qb.key !== e.key) continue; // not qualified: desk falls back to the default QB
      assert.equal(d.games.find((x) => x.opp === "hawaii")!.opp_name, "Hawaiʻi");
      checked++;
    }
    assert.ok(checked > 0);
  });
  it("unknown keys fall back to the default QB", () => {
    assert.equal(qbDesk("nobody-nowhere", teams)?.qb.key, DEFAULT_QB);
    assert.equal(deskKey("Marcel Reed", "texas-am"), "marcel-reed-texas-am");
  });
});
