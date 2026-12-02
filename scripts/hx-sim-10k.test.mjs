import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { committeeOrder, simulate } from "./hx-sim-10k.mjs";

const rec = (w, l) => ({ w, l });

describe("committee proxy (latest CFP ranking + head-to-head after it)", () => {
  const slugs = ["a", "b", "c", "d", "e"];
  const hx = { a: 5, b: 4, c: 3, d: 2, e: 1 };
  const r = rec({ a: 10, b: 10, c: 9, d: 11, e: 8 }, { a: 2, b: 2, c: 3, d: 1, e: 4 });
  const cfp = { order: ["a", "b", "c"] };

  it("keeps the committee order when nothing reorders it; unranked teams follow by wins", () => {
    assert.deepEqual(committeeOrder({ slugs, rec: r, hx, cfp, results: [] }), ["a", "b", "c", "d", "e"]);
  });
  it("moves a winner ranked behind the loser directly ahead of the loser", () => {
    assert.deepEqual(committeeOrder({ slugs, rec: r, hx, cfp, results: [{ winner: "c", loser: "a", ccg: true }] }), ["c", "a", "b", "d", "e"]);
  });
  it("an unranked title-game winner takes the spot ahead of a ranked loser; other unranked wins do not reorder", () => {
    assert.deepEqual(committeeOrder({ slugs, rec: r, hx, cfp, results: [{ winner: "e", loser: "b", ccg: true }] }), ["a", "e", "b", "c", "d"]);
    assert.deepEqual(committeeOrder({ slugs, rec: r, hx, cfp, results: [{ winner: "e", loser: "b", ccg: false }] }), ["a", "b", "c", "d", "e"]);
  });
  it("falls back to wins, then HX, then fewer losses before the first committee release", () => {
    assert.deepEqual(committeeOrder({ slugs, rec: r, hx, cfp: null, results: [] }), ["d", "a", "b", "c", "e"]);
  });
});

describe("conference title games", () => {
  const teams = [
    { slug: "x1", conference: "SEC" }, { slug: "x2", conference: "SEC" }, { slug: "x3", conference: "SEC" },
  ];
  const hx = { x1: 1, x2: 0, x3: 5 };
  it("plays the real announced matchup instead of the top two by record", () => {
    // x3 has the best record and HX but is not in the set title game.
    const locked = [
      { home: "x3", away: "x1", winner: "x3", week: 1, conference_game: true },
      { home: "x3", away: "x2", winner: "x3", week: 2, conference_game: true },
    ];
    const ccgs = { SEC: { home: "x1", away: "x2", neutral: true, winner: null } };
    const out = simulate({ hx, teams, locked, remaining: [], ccgs, cfp: null }, { nSims: 500, seed: 1 });
    assert.equal(out.x3.make_ccg, 0);
    assert.equal(out.x1.make_ccg, 100);
    assert.equal(out.x2.make_ccg, 100);
    assert.ok(Math.abs(out.x1.conf_title + out.x2.conf_title - 100) < 1e-9);
  });
  it("a FINAL title game is locked", () => {
    const ccgs = { SEC: { home: "x1", away: "x2", neutral: true, winner: "x2" } };
    const out = simulate({ hx, teams, locked: [], remaining: [], ccgs, cfp: null }, { nSims: 200, seed: 1 });
    assert.equal(out.x2.conf_title, 100);
  });
  it("conference_game = false keeps a same-conference game out of conference records", () => {
    const locked = [{ home: "x1", away: "x2", winner: "x1", week: 1, conference_game: false }];
    const out = simulate({ hx, teams, locked, remaining: [], ccgs: {}, cfp: null }, { nSims: 10, seed: 1 });
    assert.equal(out.x1.conf_w_now, 0);
    assert.equal(out.x2.conf_l_now, 0);
  });
});
