import assert from "node:assert/strict";
import { test } from "node:test";
import { rankedLeaders } from "./leaders.ts";

test("unranked FBS newcomers (null / 0 rank) never sort ahead of No. 1", () => {
  const rows = [
    { slug: "north-dakota-state", recRank: null as number | null },
    { slug: "sacramento-state", recRank: 0 },
    { slug: "c", recRank: 3 },
    { slug: "a", recRank: 1 },
    { slug: "b", recRank: 2 },
    { slug: "nan", recRank: Number.NaN },
  ];
  const top = rankedLeaders(rows, (r) => r.recRank, 5);
  assert.deepEqual(top.map((r) => r.slug), ["a", "b", "c"]);
  assert.equal(rankedLeaders(rows, (r) => r.recRank, 2).length, 2);
});
