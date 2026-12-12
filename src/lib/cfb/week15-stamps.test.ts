import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import { AP_STAMP, CFP_STAMP } from "./featured.ts";
import { CFP_FIELD, CFP_FIELD_SET, cfpFieldLabel, cfpFieldSortValue } from "./cfp-field.ts";
import { CAROUSEL, coordBadge, coordMove, hcBadge, hcMove, hcNextLine, shortDate } from "./coaching-moves.ts";
import { ALL_RACES_DECIDED, RACE_CONFS, confChampion, confRace, decidedOrder } from "./conf-races.ts";
import { POSTSEASON_GAME_COUNT, POSTSEASON_WEEK, postseasonGame } from "./postseason.ts";
import { PICKEM_WEEKS } from "./pickem.ts";
import { SCHEDULE_MAX_WEEK } from "./default-week.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "../../..");
const read = (p: string) => readFileSync(join(root, p), "utf8");
const json = (p: string) => JSON.parse(read(p));
const sqlBody = (sql: string) => sql.split("\n").filter((l) => !l.startsWith("--")).join("\n");

describe("Final Week 15 AP (Dec. 6) + final CFP committee ranking and seeds (Dec. 6) stamp (0128)", () => {
  const sql = read("migrations/0128_week15_final_ap_cfp_rankings.sql");
  const ap = json("data/week15_ap_top25_2026.json");
  const cfp = json("data/cfp_rankings_2026_12_06.json");

  it("stamps 25/25 AP and CFP ranks that match the committed packs, and nothing else", () => {
    assert.equal(ap.teams.length, 25);
    assert.equal(cfp.teams.length, 25);
    for (const t of ap.teams) assert.match(sql, new RegExp(`\\('${t.slug}', ${t.rank}\\)`));
    for (const t of cfp.teams) assert.match(sql, new RegExp(`\\('${t.slug}', ${t.rank}\\)`));
    assert.deepEqual(ap.teams.slice(0, 5).map((t: { slug: string }) => t.slug), ["georgia", "utah", "notre-dame", "wake-forest", "texas"]);
    assert.equal(ap.teams[24].slug, "new-mexico");
    assert.equal(cfp.teams[11].slug, "usc");
    assert.equal(cfp.teams[24].slug, "wisconsin");
    assert.doesNotMatch(sqlBody(sql), /hx_|make_field|win_title|truncate|games/i);
  });

  it("is the live chrome", () => {
    assert.equal(AP_STAMP.week, 15);
    assert.equal(AP_STAMP.asOf, "Dec. 6");
    assert.equal(CFP_STAMP.release, "2026-12-06");
    assert.equal(CFP_STAMP.asOf, "Dec. 6");
    assert.match(CFP_STAMP.label, /Final CFP rankings · Dec\. 6/);
  });

  it("locks the 12-team field from the committee's seeds (rank and seed can differ)", () => {
    assert.equal(CFP_FIELD_SET, true);
    assert.deepEqual(
      CFP_FIELD.map((t) => t.slug),
      ["georgia", "utah", "notre-dame", "wake-forest", "texas", "tennessee", "miami", "byu", "indiana", "texas-tech", "iowa", "boise-state"],
    );
    assert.deepEqual(CFP_FIELD.filter((t) => t.bye).map((t) => t.seed), [1, 2, 3, 4]);
    assert.equal(cfpFieldLabel("georgia"), "In · #1 · bye");
    assert.equal(cfpFieldLabel("boise-state"), "In · #12");
    // No. 12 in the committee top 25, not in the field.
    assert.equal(cfpFieldLabel("usc"), "Out");
    assert.equal(cfpFieldLabel("alabama"), "Out");
    assert.ok(cfpFieldSortValue("georgia") > cfpFieldSortValue("boise-state"));
    assert.equal(cfpFieldSortValue("usc"), 0);
    assert.doesNotMatch(JSON.stringify(cfp), /win_title/);
  });

  it("home CFP block and rankings show the locked field instead of sim percentages", () => {
    const home = read("src/routes/index.tsx");
    assert.match(home, /function CfpFieldBlock/);
    assert.match(home, /if \(CFP_FIELD_SET\) return <CfpFieldBlock/);
    assert.match(home, /CFP_FIELD\.map\(/);
    const rankings = read("src/routes/rankings.tsx");
    assert.match(rankings, /cfpFieldLabel\(t\.slug\) \?\? fmtPct\(make12FreeFromSim\(t\.slug, t\)\.makeField/);
  });
});

describe("Week 16 postseason: 36 bowls + 4 CFP first-round games (0129)", () => {
  const sql = read("migrations/0129_postseason_bowls_cfp_first_round.sql");
  const pack = json("data/postseason_2026_schedule.json");
  type G = { home_slug: string; away_slug: string; kickoff_ct: string; kickoff_date: string; neutral: boolean; venue: string; tv: string; cfp: boolean; home_seed: number | null; away_seed: number | null };
  const games: G[] = pack.games;

  it("inserts exactly the 40 games with both teams set, Week 16, no Vegas, no scores, CST kicks", () => {
    assert.equal(games.length, 40);
    assert.equal(POSTSEASON_GAME_COUNT, 40);
    assert.equal((sql.match(/insert into games/g) ?? []).length, 40);
    assert.equal((sql.match(/select 16, date '/g) ?? []).length, 40);
    assert.equal((sql.match(/null, null, 'scheduled', null, null/g) ?? []).length, 40);
    for (const g of games) {
      const [d, hm] = g.kickoff_ct.split(" ");
      assert.ok(sql.includes(`select 16, date '${d}', timestamptz '${d} ${hm}:00-06', h.id, a.id, ${g.neutral}, '${g.venue.replace(/'/g, "''")}', '${g.tv}'`), g.venue);
      assert.ok(sql.includes(`where h.slug = '${g.home_slug}' and a.slug = '${g.away_slug}'`), `${g.away_slug} @ ${g.home_slug}`);
    }
    assert.doesNotMatch(sqlBody(sql), /vegas_spread = |vegas_total = |hx_rating|win_title|make_field|lock_home_hx/);
    assert.equal(pack.not_rowed_tbd.length, 7);
    assert.equal(POSTSEASON_WEEK, 16);
    assert.equal(SCHEDULE_MAX_WEEK, 16);
  });

  it("CFP first round is four campus games at the higher seed, matching the bracket", () => {
    const fr = games.filter((g) => g.cfp).map((g) => [g.away_seed, g.away_slug, g.home_seed, g.home_slug, g.neutral, g.kickoff_ct]);
    assert.deepEqual(fr, [
      [9, "indiana", 8, "byu", false, "2026-12-18 19:00"],
      [11, "iowa", 6, "tennessee", false, "2026-12-19 11:00"],
      [12, "boise-state", 5, "texas", false, "2026-12-19 14:30"],
      [10, "texas-tech", 7, "miami", false, "2026-12-19 18:30"],
    ]);
    assert.equal(postseasonGame({ kickoffDate: "2026-12-19", awaySlug: "boise-state", homeSlug: "texas" })?.label, "CFP first round · #12 at #5");
    assert.equal(postseasonGame({ kickoffDate: "2026-12-15", awaySlug: "kennesaw-state", homeSlug: "tulsa" })?.label, "IS4S Salute to Veterans Bowl");
    assert.equal(postseasonGame({ kickoffDate: "2026-12-12", awaySlug: "army", homeSlug: "navy" }), null);
  });

  it("pick'em opens on Army–Navy, then bowls, with finished Week 14 last", () => {
    assert.deepEqual([...PICKEM_WEEKS], [15, 16, 14]);
  });
});

describe("December coaching carousel overlay (ESPN tracker + school releases)", () => {
  const coaches = json("data/coaches_2026.json").coaches as { slug: string; name: string }[];
  const coord = json("data/coordinators_2026.json");

  it("flags only head coaches the 2026 file lists, each with a date and an https source", () => {
    assert.equal(CAROUSEL.headCoaches.length, 23);
    const bySlug = new Map(coaches.map((c) => [c.slug, c.name]));
    for (const m of CAROUSEL.headCoaches) {
      assert.equal(bySlug.get(m.slug), m.name, m.slug);
      assert.match(m.date, /^2026-(10|11|12)-\d\d$/);
      assert.ok(m.sources.length && m.sources.every((u) => u.startsWith("https://")), m.slug);
      if (m.how === "left") assert.ok(m.to, m.slug);
      if (m.next) assert.match(m.next.date, /^2026-1[12]-\d\d$/);
      assert.ok(hcMove(m.slug, m.name));
    }
    // Name must match: a different coach at a flagged school is not flagged.
    assert.equal(hcMove("florida-state", "Glenn Schumann"), null);
    assert.equal(hcBadge(hcMove("michigan", "Kyle Whittingham")!), "Fired Dec. 6");
    assert.equal(hcBadge(hcMove("wake-forest", "Jake Dickert")!), "Left for Michigan · Dec. 10");
    assert.equal(hcNextLine(hcMove("wake-forest", "Jake Dickert")!), "Job open");
    assert.equal(hcNextLine(hcMove("maryland", "Mike Locksley")!), "Next: Lance Taylor (from Western Michigan), hired Dec. 2");
    assert.equal(shortDate("2026-11-01"), "Nov. 1");
  });

  it("flags coordinators hired away as head coaches without touching their 2026 unit credit", () => {
    assert.equal(CAROUSEL.coordinators.length, 5);
    for (const m of CAROUSEL.coordinators) {
      assert.ok(coord.units2026.some((u: { team: string; unit: string; coaches: { name: string }[] }) => u.team === m.team && u.unit === m.unit && u.coaches.some((p) => p.name === m.name)), m.name);
      assert.ok(coordMove(m.unit, m.team, m.name));
    }
    assert.equal(coordBadge(coordMove("def", "georgia", "Glenn Schumann")!), "Hired: Florida State head coach · Nov. 23");
    const am = coord.units2026.find((u: { team: string; unit: string }) => u.team === "texas-am" && u.unit === "off");
    assert.deepEqual(am.incoming.map((i: { name: string }) => i.name), ["Mike Norvell"]);
    assert.match(am.incoming[0].sourceUrl, /^https:\/\/12thman\.com\/news\/2026\/11\/30\//);
  });

  it("/coaches no longer claims departed coaches are current", () => {
    const src = read("src/routes/coaches.tsx");
    assert.doesNotMatch(src, /Every current FBS head coach/);
    assert.doesNotMatch(src, /Each current FBS head coach/);
    assert.match(src, /2026 season head coaches · Dec\. coaching changes flagged/);
  });
});

describe("Conference races are decided: all 10 title games are FINAL", () => {
  it("names the champion and score for every league, matching the stamped FINALs (0125, 0126)", () => {
    const fin = read("migrations/0125_week14_fri_finals.sql") + read("migrations/0126_week14_sat_finals.sql");
    assert.equal(ALL_RACES_DECIDED, true);
    const want: Record<string, [string, number, number, string]> = {
      SEC: ["georgia", 34, 17, "texas"],
      "Big Ten": ["indiana", 31, 21, "ucla"],
      ACC: ["wake-forest", 34, 31, "miami"],
      "Big 12": ["utah", 34, 33, "texas-tech"],
      American: ["utsa", 39, 38, "north-texas"],
      "Sun Belt": ["georgia-southern", 41, 17, "louisiana-tech"],
      MAC: ["toledo", 17, 16, "buffalo"],
      CUSA: ["jacksonville-state", 20, 17, "liberty"],
      "Mountain West": ["new-mexico", 30, 27, "north-dakota-state"],
      "Pac-12": ["boise-state", 28, 17, "san-diego-state"],
    };
    for (const conf of RACE_CONFS) {
      const c = confChampion(conf)!;
      assert.deepEqual([c.champion, c.championScore, c.runnerUpScore, c.runnerUp], want[conf], conf);
      const pair = [c.champion, c.runnerUp];
      const stamped = [`and h.slug = '${pair[0]}' and a.slug = '${pair[1]}';`, `and h.slug = '${pair[1]}' and a.slug = '${pair[0]}';`];
      assert.ok(stamped.some((s) => fin.includes(s)), conf);
      const order = decidedOrder(confRace(conf), c);
      assert.equal(order[0]!.slug, c.champion);
      assert.equal(order[1]!.slug, c.runnerUp);
    }
  });
});
