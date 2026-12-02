import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import {
  buildFfRows,
  ffSearch,
  fmtFf,
  ffFactor,
  ffValue,
  parseFfSort,
  rankOf,
  viewFf,
  type FfBase,
  type FfUnit,
} from "./five-factors.ts";

const unit = (o: Partial<FfUnit>): FfUnit => ({
  sr: 40,
  xpl: 1.2,
  fp: 30,
  ppo: 4,
  opps: 50,
  plays: 700,
  drives: 130,
  ...o,
});
const team = (
  slug: string,
  conference: string,
  off: Partial<FfUnit>,
  def: Partial<FfUnit>,
  tom: number | null = 0,
  g = 12,
): FfBase => ({
  slug,
  name: slug,
  shortName: slug,
  conference,
  color: "#000",
  w: 6,
  l: 6,
  hxRank: null,
  g,
  tom,
  all: { off: unit(off), def: unit(def) },
  nogt: {
    off: unit({ ...off, sr: (off.sr ?? 40) + 1 }),
    def: unit({ ...def, sr: (def.sr ?? 40) + 1 }),
  },
});
const rows = [
  team("a", "SEC", { sr: 55 }, { sr: 30 }, 12),
  team("b", "SEC", { sr: 45 }, { sr: 40 }, -6),
  team("c", "Sun Belt", { sr: 50 }, { sr: 35 }, 0),
];

describe("five-factors", () => {
  it("ranks higher-is-better descending and lower-is-better ascending, ties share a rank", () => {
    assert.equal(rankOf(55, [55, 45, 50], true), 1);
    assert.equal(rankOf(30, [30, 40, 35], false), 1);
    assert.equal(rankOf(50, [50, 50, 40], true), 1);
    assert.equal(rankOf(40, [50, 50, 40], true), 3);
    assert.equal(rankOf(null, [1, 2], true), null);
  });

  it("defense success rate allowed ranks the lowest value first; offense the highest", () => {
    const off = buildFfRows(rows, "off", "all");
    const def = buildFfRows(rows, "def", "all");
    assert.equal(off.find((r) => r.slug === "a")!.cells.sr.fbsRank, 1);
    assert.equal(def.find((r) => r.slug === "a")!.cells.sr.fbsRank, 1);
    assert.equal(def.find((r) => r.slug === "b")!.cells.sr.fbsRank, 3);
    assert.equal(off.find((r) => r.slug === "a")!.cells.sr.pct, 100);
    assert.equal(off.find((r) => r.slug === "b")!.cells.sr.pct, 0);
  });

  it("turnover margin is per game from the box and the same number on both sides", () => {
    assert.equal(ffValue(rows[0]!, "tom", "off", "all"), 1);
    assert.equal(ffValue(rows[0]!, "tom", "def", "nogt"), 1);
    assert.equal(ffValue(team("z", "SEC", {}, {}, null), "tom", "off", "all"), null);
    assert.equal(ffValue(team("z", "SEC", {}, {}, 5, 0), "tom", "off", "all"), null);
  });

  it("garbage-time window swaps in the filtered play-level numbers only", () => {
    assert.equal(ffValue(rows[0]!, "sr", "off", "nogt"), 56);
    assert.equal(ffValue(rows[0]!, "fp", "off", "nogt"), ffValue(rows[0]!, "fp", "off", "all"));
  });

  it("scope filters the pool, re-ranks inside it, and keeps the FBS rank", () => {
    const v = viewFf(rows, { scope: "sun-belt" });
    assert.equal(v.n, 1);
    assert.equal(v.fbsN, 3);
    assert.equal(v.rows[0]!.rank, 1);
    assert.equal(v.rows[0]!.fbsRank, 2);
  });

  it("worst-first reverses the order", () => {
    assert.deepEqual(
      viewFf(rows, { sort: "sr" }).rows.map((r) => r.slug),
      ["a", "c", "b"],
    );
    assert.deepEqual(
      viewFf(rows, { sort: "sr", dir: "worst" }).rows.map((r) => r.slug),
      ["b", "c", "a"],
    );
    assert.deepEqual(
      viewFf(rows, { sort: "sr", side: "def" }).rows.map((r) => r.slug),
      ["a", "c", "b"],
    );
  });

  it("formats and parses", () => {
    assert.equal(fmtFf(ffFactor("sr"), 52.84), "52.8%");
    assert.equal(fmtFf(ffFactor("tom"), 1.5), "+1.50");
    assert.equal(fmtFf(ffFactor("tom"), -0.25), "-0.25");
    assert.equal(fmtFf(ffFactor("sr"), null), "—");
    assert.equal(parseFfSort("nope"), "sr");
    assert.deepEqual(ffSearch("off", "all", "fbs", "sr", "best"), {});
    assert.deepEqual(ffSearch("def", "nogt", "p4", "tom", "worst"), {
      side: "def",
      garbage: "out",
      scope: "p4",
      sort: "tom",
      dir: "worst",
    });
  });

  it("shipped data covers all 138 board teams with real, in-range numbers", () => {
    const ff = JSON.parse(
      readFileSync(new URL("../../../data/five_factors_2026.json", import.meta.url), "utf8"),
    ) as { teams: Array<{ slug: string } & Record<string, Record<string, FfUnit>>> };
    const board = (
      JSON.parse(
        readFileSync(new URL("../../../data/hx_refit_2026.json", import.meta.url), "utf8"),
      ) as { board: Array<{ slug: string }> }
    ).board;
    assert.deepEqual(ff.teams.map((t) => t.slug).sort(), board.map((t) => t.slug).sort());
    for (const t of ff.teams) {
      for (const w of ["all", "nogt"]) {
        for (const s of ["off", "def"]) {
          const u = t[w]![s]!;
          assert.ok(u.sr! > 20 && u.sr! < 70, `${t.slug} ${w} ${s} sr ${u.sr}`);
          assert.ok(u.xpl! > 0.6 && u.xpl! < 2.2, `${t.slug} xpl ${u.xpl}`);
          assert.ok(u.fp! > 15 && u.fp! < 50, `${t.slug} fp ${u.fp}`);
          assert.ok(u.ppo! > 0.5 && u.ppo! < 8, `${t.slug} ppo ${u.ppo}`);
        }
      }
    }
  });
});
