import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "node:test";
import { qbDesk, deskKey, DEFAULT_QB, qbSparks } from "./qb-desk.server.ts";
import { qbSparkOf } from "./qb-desk.ts";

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
  it("Marcel Reed: Week 13 vs Texas (no pass attempts), EPA before comes from the Nov 21 build (the season before Week 13)", () => {
    const d = qbDesk(DEFAULT_QB, teams)!;
    assert.equal(d.qb.name, "Marcel Reed");
    assert.equal(d.last?.opp, "texas");
    assert.deepEqual([d.last?.c, d.last?.a, d.last?.y, d.last?.td, d.last?.i], [0, 0, 0, 0, 0]);
    assert.deepEqual(d.line.before, { g: 11, att: 287, cmp: 160, yds: 1712, td: 8, int: 9, ruy: 206 });
    assert.equal(d.values.before?.epa, 0.015);
    assert.equal(d.values.after.epa, 0.015);
    assert.equal(d.values.before?.tepa, 4.3);
    assert.equal(d.values.after.tepa, 3.6);
    assert.equal(d.beforeAsOf, "2026-11-21");
    const sec = d.pools.find((p) => p.label === "SEC")!;
    assert.deepEqual(sec.ranks.eff.after, { rank: 17, n: 17 });
    assert.equal(d.last?.gameKey, "2026-11-27-texas-at-texas-am");
    assert.equal(d.epaBeforeNote, null);
  });
  it("before EPA is restored for QBs whose last game was before the title games, and title-game QBs keep the Nov 28 build", () => {
    const withPrev = file.qbs.filter((q: { prev: unknown }) => q.prev).length;
    // 147 after the Dec 13 refresh: cfbstats revised five QBs' season totals (Ryder Burton UAB, Mason McKenzie BC,
    // Micah Alejado Hawaii, Keelon Russell Alabama, JC Evans JMU), so "current minus earlier build = last game" no longer
    // holds for them and their before EPA is left blank rather than guessed.
    assert.equal(withPrev, 147);
    assert.deepEqual(file.meta.before_builds, ["2026-12-05", "2026-11-28", "2026-11-21", "2026-11-14", "2026-11-11"]);
    for (const q of file.qbs) if (q.prev) assert.ok(file.meta.before_builds.includes(q.prev.as_of), `${q.key} prev.as_of ${q.prev.as_of}`);
    const w14 = file.qbs.filter((q: { games: { w: number }[] }) => q.games.at(-1)?.w === 14);
    assert.equal(w14.filter((q: { prev: { as_of: string } | null }) => q.prev?.as_of === "2026-11-28").length, 19);
    assert.equal(w14.length, 20); // Stone Saunders: CFBD box is short, so his before EPA stays blank
  });
  it("every restored before EPA equals the value the desk showed on Nov 29, when its last game is the same game", () => {
    // data/qb_desk_before holds the earlier stats builds; the Nov 21 build was the desk's "before" on Nov 29.
    const nov21 = JSON.parse(readFileSync(join(root, "data/qb_desk_before/stats_2026_asof_2026-11-21.json"), "utf8"));
    const by = new Map(nov21.qb.map((q: { slug: string; name: string }) => [`${q.slug}|${q.name}`, q]));
    let checked = 0;
    for (const q of file.qbs) {
      if (q.prev?.as_of !== "2026-11-21") continue;
      const b = by.get(`${q.slug}|${q.name}`) as { epa: number; tepa: number } | undefined;
      assert.ok(b, q.key);
      assert.equal(q.prev.epa, b.epa, q.key);
      assert.equal(q.prev.tepa, b.tepa, q.key);
      checked++;
    }
    assert.equal(checked, 103);
  });
  it("a QB with no saved build from just before his last game gets a blank before EPA with the reason", () => {
    const d = qbDesk("avery-johnson-kansas-state", teams)!;
    assert.equal(d.qb.key, "avery-johnson-kansas-state");
    assert.equal(d.last?.w, 7);
    assert.equal(d.values.before?.epa, null);
    assert.match(d.epaBeforeNote ?? "", /EPA before this game is left blank: none of our earlier stats builds/);
    assert.equal(d.beforeAsOf, "2026-12-05");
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

  it("leaderboard sparklines: every QB, one slot per team game, values straight from the game logs", () => {
    const sched = JSON.parse(readFileSync(join(root, "data/player_games_2026.json"), "utf8")).schedule;
    const sp = qbSparks();
    assert.equal(sp.size, file.qbs.length);
    for (const q of file.qbs as { key: string; slug: string; games: { gid: number; a: number; car: number; ea: number | null }[] }[]) {
      const s = sp.get(q.key)!;
      assert.equal(s.v.length, sched[q.slug].length, q.key);
      assert.equal(s.n.filter((x) => x != null).length, q.games.length, q.key);
      // Played games, in order, carry the logged EPA per play and attempts + carries exactly.
      const played = s.n.flatMap((n, i) => (n == null ? [] : [{ n, v: s.v[i] }]));
      assert.deepEqual(played, q.games.map((g) => ({ n: g.a + g.car, v: g.ea })), q.key);
    }
    // Marcel Reed: 12 Texas A&M games, 11 played; his Week 13 line is 2 plays (drawn light).
    const reed = sp.get("marcel-reed-texas-am")!;
    assert.equal(reed.v.length, 12);
    assert.equal(reed.n.filter((x) => x == null).length, 1);
    assert.equal(reed.v[0], 0.397);
    assert.equal(reed.n.at(-1), 2);
    assert.equal(reed.v.at(-1), -0.317);
  });
  it("qbSparkOf leaves missed games blank and keeps logged games missing from the schedule", () => {
    const g = (gid: number, ea: number | null) => ({ gid, a: 20, car: 5, ea });
    assert.deepEqual(qbSparkOf([{ gid: 1 }, { gid: 2 }, { gid: 3 }], [g(1, 0.2), g(3, null)]), { v: [0.2, null, null], n: [25, null, 25] });
    assert.deepEqual(qbSparkOf([{ gid: 1 }], [g(1, -0.1), g(9, 0.5)]), { v: [-0.1, 0.5], n: [25, 25] });
  });
});
