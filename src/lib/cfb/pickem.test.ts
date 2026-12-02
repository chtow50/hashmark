import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { cardStats, isLocked, parsePicks, scorePicks, shareText, toPickemGames, type PickemGame, type PickMap } from "./pickem.ts";
import type { ScheduleGame } from "./types.ts";

const base = {
  id: 1, week: 14, kickoffDate: "2026-12-05", homeSlug: "georgia", awaySlug: "texas", homeName: "Georgia", awayName: "Texas",
  homeShort: "Georgia", awayShort: "Texas", homeColor: "#000", awayColor: "#000", homeHx: 7, awayHx: 6, hxUnrated: false,
  homeRank: 1, awayRank: 5, homeOff: 1, awayOff: 1, homeDef: 1, awayDef: 1, neutral: true, location: "Atlanta", headline: null,
  kickoffAt: "2026-12-05T21:00:00Z", vegasSpread: null, vegasTotal: null, homeScore: null, awayScore: null, status: "scheduled", tv: null,
} as unknown as ScheduleGame;
const mk = (o: Partial<ScheduleGame>) => ({ ...base, ...o }) as ScheduleGame;

describe("pickem", () => {
  it("takes HX's side from the pregame line and marks the winner only on FINAL", () => {
    const [open, done] = toPickemGames([mk({}), mk({ id: 2, status: "final", homeScore: 10, awayScore: 20, awaySlug: "alabama" })]);
    assert.equal(open!.hxSide, "home");
    assert.equal(open!.winner, null);
    assert.ok(open!.hxWinPct > 0.5 && open!.hxWinPct < 1);
    assert.equal(done!.winner, "away");
  });

  it("skips unrated rows", () => {
    assert.equal(toPickemGames([mk({ hxUnrated: true })]).length, 0);
  });

  it("locks at kickoff and on FINAL, not before", () => {
    const [g] = toPickemGames([mk({})]);
    const kick = Date.parse("2026-12-05T21:00:00Z");
    assert.equal(isLocked(g!, kick - 1), false);
    assert.equal(isLocked(g!, kick), true);
    const [f] = toPickemGames([mk({ status: "final", homeScore: 3, awayScore: 0 })]);
    assert.equal(isLocked(f!, 0), true);
  });

  it("scores you against HX only on the games you picked", () => {
    const games: PickemGame[] = toPickemGames([
      mk({ id: 1, status: "final", homeScore: 20, awayScore: 10 }), // HX home, home wins
      mk({ id: 2, awaySlug: "a", status: "final", homeScore: 10, awayScore: 30 }), // HX home, away wins
      mk({ id: 3, awaySlug: "b" }), // pending
      mk({ id: 4, awaySlug: "c" }), // open
    ]);
    const picks: PickMap = {
      [games[0]!.key]: { side: "away", at: "x" }, // against HX, wrong
      [games[1]!.key]: { side: "away", at: "x" }, // against HX, right
      [games[2]!.key]: { side: "home", at: "x" },
    };
    const s = scorePicks(games, picks);
    assert.deepEqual(s, { graded: 2, youWins: 1, hxWins: 1, disagreements: 2, youWinsOnDisagreements: 1, pending: 1, open: 1 });
  });

  it("drops malformed stored picks", () => {
    assert.deepEqual(parsePicks("not json"), {});
    assert.deepEqual(parsePicks(JSON.stringify({ a: { side: "home", at: "t" }, b: { side: "x" }, c: 4 })), { a: { side: "home", at: "t" } });
    assert.deepEqual(parsePicks(null), {});
  });

  it("builds share text only for picked games", () => {
    const games = toPickemGames([mk({})]);
    assert.equal(shareText(games, {}), "");
    assert.match(shareText(games, { [games[0]!.key]: { side: "away", at: "x" } }), /Texas over Georgia \(against HX\)/);
  });

  it("counts picks against HX for the share image, FINAL or not", () => {
    const games = toPickemGames([mk({ id: 1 }), mk({ id: 2, awaySlug: "a" }), mk({ id: 3, awaySlug: "b" })]);
    const c = cardStats(games, {
      [games[0]!.key]: { side: "away", at: "x" },
      [games[1]!.key]: { side: "home", at: "x" },
    });
    assert.equal(c.picks, 2);
    assert.equal(c.slate, 3);
    assert.equal(c.againstHx, 1);
    assert.equal(c.score.graded, 0);
  });
});
