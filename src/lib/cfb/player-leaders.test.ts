import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "node:test";
import {
  blankEpa,
  DEFAULT_POS_GROUP,
  DEFAULT_POS_SORT,
  parsePosGroup,
  parsePosSort,
  POS_COLS,
  POS_GROUPS,
  posBase,
  posSearch,
  viewPos,
  type PosBoard,
} from "./player-leaders.ts";
import { inLeaderScope } from "./qb-leaders.ts";
import { statRows } from "./stats.server.ts";

const root = join(import.meta.dirname, "../../..");
const stats = JSON.parse(readFileSync(join(root, "data/stats_2026.json"), "utf8"));
const confBySlug = Object.fromEntries(
  JSON.parse(readFileSync(join(root, "data/conf_races_2026.json"), "utf8")).teams.map((t: { slug: string; conference: string }) => [t.slug, t.conference]),
);
const teams = stats.teams.map((t: { slug: string }) => ({ slug: t.slug, name: t.slug, conference: confBySlug[t.slug] ?? "Independent", colorPrimary: "#888888" }));
const ctx = stats.teams.map((t: { slug: string; w: number; l: number }, i: number) => ({ slug: t.slug, w: t.w, l: t.l, hxRank: i + 1 }));
const tg = new Map<string, number>(stats.teams.map((t: { slug: string; g: number }) => [t.slug, t.g]));
const VOL = { rush: { k: "att", per: 6 }, rec: { k: "rec", per: 2.5 } } as const;
type Raw = Record<string, number | string | null>;
const qualifiedRaw = (pos: PosBoard): Raw[] => stats[pos].filter((r: Raw) => (r[VOL[pos].k] as number) >= VOL[pos].per * (tg.get(r.slug as string) as number));
const base = { rush: posBase("rush", statRows("rush", teams), ctx), rec: posBase("rec", statRows("rec", teams), ctx) };

describe("Rusher and receiver leaderboards", () => {
  for (const pos of ["rush", "rec"] as const) {
    it(`${pos}: qualified players only, real file numbers, no composite score`, () => {
      const q = qualifiedRaw(pos);
      assert.equal(base[pos].length, q.length);
      assert.ok(base[pos].length > 250);
      for (const r of base[pos]) {
        const src = stats[pos].find((x: Raw) => x.name === r.name && x.slug === r.slug && x.pos === r.pos);
        assert.ok(src, `${r.name} in file`);
        for (const k of ["yds", "td", "epa", "tepa", "use"]) assert.equal(r.v[k], src[k] ?? null, `${r.name} ${k}`);
        assert.equal(r.vol, src[VOL[pos].k]);
        assert.match(r.record ?? "", /^\d+–\d+$/);
      }
      const view = viewPos(pos, base[pos], { group: "all" });
      for (const k of Object.keys(view.rows[0])) assert.doesNotMatch(k, /score|rating|grade|win_title/i);
      for (const k of Object.keys(view.rows[0].stats)) assert.ok((POS_COLS[pos] as readonly string[]).includes(k));
    });

    it(`${pos}: default view sorts by yards with ranks inside the default group`, () => {
      const v = viewPos(pos, base[pos]);
      const g = POS_GROUPS[pos].find((x) => x.key === DEFAULT_POS_GROUP[pos])!;
      const pool = base[pos].filter((r) => g.test(r.pos));
      assert.equal(v.groupN, pool.length);
      assert.equal(v.n, pool.length);
      const yds = v.rows.map((r) => r.stats.yds.v as number);
      for (let i = 1; i < yds.length; i++) assert.ok(yds[i - 1] >= yds[i]);
      assert.equal(v.rows[0].rank, 1);
      assert.equal(v.rows[0].stats.yds.v, Math.max(...pool.map((r) => r.v.yds as number)));
      // Rank = 1 + number strictly better in the group pool (ties share).
      for (const r of v.rows.slice(0, 40)) {
        const better = pool.filter((x) => (x.v.yds as number) > (r.stats.yds.v as number)).length;
        assert.equal(r.stats.yds.rank, better + 1);
      }
    });

    it(`${pos}: every column sorts best-first, nulls last without a rank`, () => {
      for (const k of POS_COLS[pos]) {
        const v = viewPos(pos, base[pos], { group: "all", sort: k });
        assert.equal(v.rows[0].stats[k].rank, 1, k);
        const firstNull = v.rows.findIndex((r) => r.stats[k].v == null);
        if (firstNull >= 0) {
          assert.ok(v.rows.slice(firstNull).every((r) => r.stats[k].v == null && r.stats[k].rank == null), k);
        }
      }
      assert.equal(blankEpa(pos, base[pos], "all"), base[pos].filter((r) => r.v.epa == null).length);
    });
  }

  it("rush groups: running backs (RB/FB/SB) and QBs split the qualified rushers", () => {
    const rb = viewPos("rush", base.rush, { group: "rb" });
    const qb = viewPos("rush", base.rush, { group: "qb" });
    const all = viewPos("rush", base.rush, { group: "all" });
    assert.ok(rb.rows.every((r) => ["RB", "FB", "SB"].includes(r.pos)));
    assert.ok(qb.rows.every((r) => r.pos === "QB"));
    assert.equal(rb.n + qb.n, all.n);
    // A QB's rank on the RB view does not exist; on the all view it is among everyone.
    const topQb = qb.rows[0];
    const inAll = all.rows.find((r) => r.key === topQb.key)!;
    assert.ok(inAll.stats.yds.rank! >= topQb.stats.yds.rank!);
  });

  it("rec groups: WR, TE and backs are subsets ranked among themselves", () => {
    const te = viewPos("rec", base.rec, { group: "te", sort: "yds" });
    assert.ok(te.n > 20);
    assert.ok(te.rows.every((r) => r.pos === "TE"));
    assert.equal(te.rows[0].stats.yds.rank, 1);
    const all = viewPos("rec", base.rec, { group: "all", sort: "yds" });
    const topTeAll = all.rows.find((r) => r.key === te.rows[0].key)!;
    assert.ok(topTeAll.stats.yds.rank! >= 1);
    const wr = viewPos("rec", base.rec, { group: "wr" });
    const backs = viewPos("rec", base.rec, { group: "rb" });
    assert.ok(wr.rows.every((r) => r.pos === "WR"));
    assert.ok(wr.n + te.n + backs.n <= all.n);
  });

  it("conference scope: view rank within the scope, FBS rank kept from the group pool; worst-first keeps ranks", () => {
    const sec = viewPos("rush", base.rush, { group: "rb", scope: "sec", sort: "yds" });
    assert.ok(sec.n > 5);
    assert.ok(sec.rows.every((r) => inLeaderScope(r.conference, "sec")));
    assert.equal(sec.groupN, viewPos("rush", base.rush, { group: "rb" }).n);
    assert.equal(sec.rows[0].rank, 1);
    assert.ok(sec.rows[0].fbsRank! >= 1);
    const fbs = viewPos("rush", base.rush, { group: "rb", sort: "yds" });
    assert.equal(sec.rows[0].fbsRank, fbs.rows.find((r) => r.key === sec.rows[0].key)!.rank);
    const worst = viewPos("rush", base.rush, { group: "rb", scope: "sec", sort: "yds", dir: "worst" });
    assert.equal(worst.rows[0].key, sec.rows.at(-1)!.key);
    assert.equal(worst.rows.at(-1)!.rank, 1);
    const p4 = viewPos("rec", base.rec, { scope: "p4" });
    const g5 = viewPos("rec", base.rec, { scope: "g5" });
    const ind = viewPos("rec", base.rec, { scope: "independent" });
    assert.equal(p4.n + g5.n + ind.n, base.rec.length);
    const empty = viewPos("rec", base.rec.map((r) => ({ ...r, conference: "Other" })), { scope: "sec" });
    assert.equal(empty.n, 0);
  });

  it("parses URL params and drops defaults", () => {
    assert.equal(parsePosSort("rush", "ypc"), "ypc");
    assert.equal(parsePosSort("rush", "ypr"), DEFAULT_POS_SORT.rush);
    assert.equal(parsePosSort("rec", "ypr"), "ypr");
    assert.equal(parsePosSort("rec", "bogus"), "yds");
    assert.equal(parsePosGroup("rush", "QB"), "qb");
    assert.equal(parsePosGroup("rush", "te"), "rb");
    assert.equal(parsePosGroup("rec", "te"), "te");
    assert.equal(parsePosGroup("rec", 5), "all");
    assert.deepEqual(posSearch("rush", "rb", "fbs", "yds", "best"), {});
    assert.deepEqual(posSearch("rec", "all", "fbs", "yds", "best"), {});
    assert.deepEqual(posSearch("rec", "te", "sec", "epa", "worst"), { group: "te", scope: "sec", sort: "epa", dir: "worst" });
  });
});
