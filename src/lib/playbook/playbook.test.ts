import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { ballAt, engagedWith, mergeTracks, posAt, ROSTER } from "./engine.ts";
import { findPlay, PLAY_CATEGORIES, PLAY_CATEGORY, PLAYS, scenarioIndex } from "./plays.ts";

describe("playbook lab", () => {
  it("every play has all 22 players in every read branch", () => {
    for (const p of PLAYS) for (let si = 0; si < p.scns.length; si++) {
      const tr = mergeTracks(p, si);
      for (const [id] of ROSTER) assert.ok(tr[id], `${p.key}/${p.scns[si]!.key} missing ${id}`);
    }
    assert.equal(ROSTER.filter((r) => r[2] === "O").length, 11);
    assert.equal(ROSTER.filter((r) => r[2] === "D").length, 11);
  });

  it("no two players overlap (circles may touch; centers stay 0.75 yd apart) unless engaged in a block or at the QB-RB mesh, and nobody leaves the field", () => {
    const issues: string[] = [];
    for (const p of PLAYS) for (let si = 0; si < p.scns.length; si++) {
      const tr = mergeTracks(p, si);
      for (let t = 0; t <= p.dur; t += 0.02) {
        const P = ROSTER.map(([id]) => [id, posAt(tr, id, t)] as const);
        for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) {
          const [a, pa] = P[i]!, [b, pb] = P[j]!;
          const d = Math.hypot(pa.x - pb.x, pa.y - pb.y);
          const eng = engagedWith(tr, a, t) === b || engagedWith(tr, b, t) === a;
          const mesh = (a === "QB" && b === "RB") || (a === "RB" && b === "QB");
          if (d < (mesh ? 0.45 : eng ? 0.7 : 0.75)) issues.push(`${p.key}/${p.scns[si]!.key} t=${t.toFixed(2)} ${a}-${b}`);
        }
        for (const [id, q] of P) if (q.x < 0.5 || q.x > 52.8) issues.push(`oob ${p.key} ${id}`);
      }
    }
    assert.deepEqual([...new Set(issues)].slice(0, 5), []);
  });

  it("no player moves faster than a sprinter (11 yd/s, elite top speed)", () => {
    for (const p of PLAYS) for (let si = 0; si < p.scns.length; si++) {
      const tr = mergeTracks(p, si);
      for (const [id] of ROSTER) for (let t = 0; t < p.dur; t += 0.05) {
        const a = posAt(tr, id, t), b = posAt(tr, id, t + 0.05);
        assert.ok(Math.hypot(b.x - a.x, b.y - a.y) / 0.05 <= 11, `${p.key} ${id} too fast at ${t.toFixed(2)}`);
      }
    }
  });

  it("the ball always has a carrier or a flight path", () => {
    for (const p of PLAYS) for (let si = 0; si < p.scns.length; si++) {
      const tr = mergeTracks(p, si);
      for (let t = 0; t <= p.dur; t += 0.05) {
        const b = ballAt(tr, p.scns[si]!.ball, t);
        assert.ok(b.carrier || b.air, `${p.key} ball lost at ${t}`);
        assert.ok(Number.isFinite(b.x) && Number.isFinite(b.y));
      }
    }
  });

  it("every play cites real sources, reads a highlighted defender, and labels yardage illustrative", () => {
    for (const p of PLAYS) {
      assert.ok(p.srcs.length >= 2, `${p.key} needs 2+ sources`);
      for (const s of p.srcs) assert.match(s.href, /^https:\/\//);
      assert.ok(p.scns.length >= 2 && p.scns.length <= 3, `${p.key} read branches`);
      assert.ok(p.whyStats.length >= 2 && p.attribution.length > 20);
      for (const s of p.scns) {
        assert.ok(s.read.length >= 1);
        for (const r of s.read) assert.ok(ROSTER.some(([id]) => id === r));
        assert.match(s.result, /illustrative/);
        let last = -1;
        for (const [nt] of s.notes) { assert.ok(nt >= last && nt <= p.dur); last = nt; }
      }
    }
  });

  it("every play is in exactly one filter tab; lookups fall back safely", () => {
    for (const p of PLAYS) assert.ok(PLAY_CATEGORIES.some((c) => c.key === PLAY_CATEGORY[p.key]), p.key);
    assert.equal(findPlay("nope").key, PLAYS[0]!.key);
    assert.equal(scenarioIndex(findPlay("indy"), "bubble"), 1);
    assert.equal(scenarioIndex(findPlay("indy"), "bogus"), 0);
  });

  it("nothing on the page mentions a second rating or win_title", () => {
    const text = JSON.stringify(PLAYS);
    assert.doesNotMatch(text, /win_title|The board is posted/);
  });
});
