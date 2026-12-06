import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "node:test";
import { boxCheck, boxMatchesOfficial, buildGameLog, sparkOf, type PlayerGamesFile } from "./player-games.ts";
import { posBase, type PosBoard } from "./player-leaders.ts";
import { playerGameLog, sparks } from "./player-games.server.ts";
import { statRows } from "./stats.server.ts";

const root = join(import.meta.dirname, "../../..");
const stats = JSON.parse(readFileSync(join(root, "data/stats_2026.json"), "utf8"));
const file: PlayerGamesFile = JSON.parse(readFileSync(join(root, "data/player_games_2026.json"), "utf8"));
const teams = stats.teams.map((t: { slug: string }) => ({ slug: t.slug, name: t.slug, conference: "", colorPrimary: "#888888" }));
const ctx = stats.teams.map((t: { slug: string; w: number; l: number }) => ({ slug: t.slug, w: t.w, l: t.l, hxRank: null }));
const short = (slug: string | null, name: string) => slug ?? name;
const qualified = (pos: PosBoard) => posBase(pos, statRows(pos, teams), ctx);

describe("player game logs (data/player_games_2026.json)", () => {
  it("is built for the same stats date as the boards, with every team game boxed", () => {
    assert.equal(file.meta.as_of, stats.meta.as_of);
    assert.deepEqual(file.meta.no_box, []);
  });

  it("each FBS team's schedule has exactly the games in its official season line", () => {
    for (const t of stats.teams as { slug: string; g: number }[]) assert.equal(file.schedule[t.slug]?.length, t.g, t.slug);
  });

  it("every qualified player has a game log except the few names the box spells differently", () => {
    for (const pos of ["rush", "rec"] as const) {
      const missing = qualified(pos).filter((r) => !file[pos][r.key]).map((r) => r.key);
      assert.ok(missing.length <= 3, `${pos}: ${missing.join(", ")}`);
    }
  });

  it("game lines belong to the player's own team games and stay close to the official line", () => {
    for (const pos of ["rush", "rec"] as const) {
      const rows = stats[pos] as { name: string; slug: string; att?: number; rec?: number; yds: number }[];
      let exact = 0;
      let n = 0;
      for (const [key, p] of Object.entries(file[pos])) {
        const slug = key.split("|").at(-1)!;
        const gids = new Set(file.schedule[slug].map((g) => String(g.gid)));
        for (const gid of Object.keys(p.lines)) assert.ok(gids.has(gid), `${key} game ${gid} not on ${slug}'s schedule`);
        const row = rows.find((r) => `${r.name}|${r.slug}` === key)!;
        const vol = (pos === "rush" ? row.att : row.rec) ?? 0;
        const box = Object.values(p.lines).reduce((s, l) => [s[0] + l[0], s[1] + l[1]], [0, 0]);
        // Same player: volume within 15% (the matching rule), yards within 20% or 110 yds.
        assert.ok(Math.abs(box[0] - vol) <= Math.max(0.15 * vol, 3), `${key} volume ${box[0]} vs ${vol}`);
        assert.ok(Math.abs(box[1] - row.yds) <= Math.max(0.2 * Math.abs(row.yds), 110), `${key} yards ${box[1]} vs ${row.yds}`);
        n++;
        if (box[1] === row.yds) exact++;
      }
      assert.ok(exact / n > 0.75, `${pos}: only ${exact}/${n} exact`);
    }
  });

  it("sparkline has one slot per team game, null where the box has no line", () => {
    const sched = [
      { gid: 1, w: 1, date: "2026-09-05", opp: "a", opp_name: "A", ha: "H" as const, pf: 30, pa: 10 },
      { gid: 2, w: 2, date: "2026-09-12", opp: null, opp_name: "FCS U", ha: "A" as const, pf: 7, pa: 14 },
      { gid: 3, w: 3, date: "2026-09-19", opp: "c", opp_name: "C", ha: "N" as const, pf: 21, pa: 21 },
    ];
    assert.deepEqual(sparkOf(sched, { "1": [12, 88, 1], "3": [3, -4, 0] }), [88, null, -4]);
    const log = buildGameLog({
      pos: "rush",
      name: "X",
      slug: "x",
      asOf: "2026-11-28",
      schedule: sched,
      lines: { "1": [12, 88, 1], "3": [3, -4, 0] },
      official: { vol: 15, yds: 84, td: 1 },
      oppLabel: (s, n) => n,
      keyOf: () => null,
    });
    assert.deepEqual(log.box, { vol: 15, yds: 84, td: 1, games: 2 });
    assert.equal(log.rows[1].vol, null);
    assert.deepEqual(log.rows.map((r) => r.result), ["W 30–10", "L 7–14", "T 21–21"]);
    assert.ok(boxMatchesOfficial(log));
    assert.ok(!boxMatchesOfficial({ ...log, official: { vol: 15, yds: 85, td: 1 } }));
  });

  it("box check: exact, stat-correction gap, or off (box scores and official stats credit a game differently)", () => {
    assert.equal(boxCheck({ vol: 10, yds: 100, td: 1 }, { vol: 10, yds: 100, td: 1 }), "exact");
    assert.equal(boxCheck({ vol: 225, yds: 1449, td: 16 }, { vol: 224, yds: 1453, td: 16 }), "near");
    assert.equal(boxCheck({ vol: 10, yds: 100, td: 1 }, { vol: 10, yds: 100, td: 2 }), "off");
    // Clayton Coppock: the Marshall game has no line in the ESPN box (official 38/599/8).
    const c = sparks("rec").get("Clayton Coppock|coastal-carolina")!;
    assert.equal(c.check, "off");
    const off = [...sparks("rec").values(), ...sparks("rush").values()].filter((x) => x.check === "off").length;
    assert.ok(off <= 45, `${off} players off`);
  });

  it("server log: Jahiem White's game boxes vs his official line, with FINAL links", () => {
    const log = playerGameLog("rush", "Jahiem White|north-texas", short)!;
    assert.equal(log.rows.length, file.schedule["north-texas"].length);
    assert.deepEqual(log.official, { vol: 224, yds: 1453, td: 16 });
    assert.equal(log.box.yds, 1449);
    assert.equal(boxMatchesOfficial(log), false);
    assert.ok(log.rows.filter((r) => r.oppSlug).every((r) => r.gameKey), "every FBS opponent game links to its FINAL page");
    assert.equal(sparks("rush").get("Jahiem White|north-texas")?.spark.length, log.rows.length);
    assert.equal(sparks("rush").get("Jahiem White|north-texas")?.check, "near");
    assert.equal(playerGameLog("rush", "Nobody|north-texas", short), null);
  });
});
