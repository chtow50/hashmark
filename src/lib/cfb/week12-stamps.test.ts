import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, it } from "node:test";
import { fcsStubsForWeek } from "./fcs-stubs.ts";
import { AP_STAMP, BOARD_WEEK, CFP_STAMP, FEATURED_SLATE_WEEK, WEEK12_FEATURED, WEEK13_FEATURED } from "./featured.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "../../..");

const pack = JSON.parse(
  readFileSync(join(root, "data/week12_fbs_fbs_kick_tv_vegas_2026.json"), "utf8"),
) as {
  week: number;
  n_games: number;
  n_with_vegas: number;
  n_blank_vegas: number;
  n_blank_tv: number;
  n_tbd_kick: number;
  excluded_fcs: string[];
  games: Array<{
    espn_event_id: string;
    home_slug: string;
    away_slug: string;
    kick_ct: string | null;
    tv: string | null;
    espn_details: string | null;
  }>;
};
const sql = readFileSync(join(root, "migrations/0101_week12_kick_tv.sql"), "utf8");
const blockFor = (home: string, away: string) =>
  sql.split("\n\n").find((b) => b.includes(`h.slug = '${home}' and a.slug = '${away}'`));

describe("Week 12 FBS–FBS kick / TV (0101)", () => {
  it("covers 66 games, 0 Vegas (no two-book match), 4 held kicks, CST offsets", () => {
    assert.equal(pack.week, 12);
    assert.equal(pack.n_games, 66);
    assert.equal(pack.games.length, 66);
    assert.equal(pack.n_with_vegas, 0);
    assert.equal(pack.n_blank_vegas, 66);
    assert.equal(pack.n_tbd_kick, 4);
    assert.equal(pack.n_blank_tv, 7);
    assert.equal(pack.excluded_fcs.length, 4);
    assert.equal((sql.match(/update games/g) ?? []).length, 66);
    assert.equal((sql.match(/g\.week = 12;/g) ?? []).length, 66);
    assert.equal((sql.match(/kickoff_at = /g) ?? []).length, 62);
    // DST ended Nov 1: every Week 12 kick is CST (UTC−6).
    assert.equal((sql.match(/:00-06'/g) ?? []).length, 62);
    assert.doesNotMatch(sql, /:00-05'/);
    // Vegas is only ever cleared here, never filled.
    assert.equal((sql.match(/vegas_spread = null/g) ?? []).length, 66);
    assert.doesNotMatch(sql, /vegas_spread = -?\d/);
    assert.doesNotMatch(sql, /home_score|away_score|status\s*=|hx_rating|win_title|make_field/);
  });

  it("leaves the ESPN timeValid=false kicks blank (no invented kick or TV)", () => {
    for (const [home, away] of [
      ["miami", "virginia-tech"],
      ["louisville", "pittsburgh"],
      ["georgia-tech", "wake-forest"],
      ["tulane", "north-texas"],
    ] as const) {
      const g = pack.games.find((r) => r.home_slug === home && r.away_slug === away);
      assert.ok(g, `${away} @ ${home}`);
      assert.equal(g.kick_ct, null);
      assert.equal(g.tv, null);
      const block = blockFor(home, away);
      assert.ok(block, `${away} @ ${home} block`);
      assert.doesNotMatch(block, /kickoff_at|tv =/);
    }
  });

  it("keeps midweek and Friday cards on their CT day (Oregon @ Michigan State Fri 19:00 CT FOX)", () => {
    const g = pack.games.find((r) => r.home_slug === "michigan-state" && r.away_slug === "oregon");
    assert.equal(g?.kick_ct, "2026-11-20 19:00");
    assert.equal(g?.tv, "FOX");
    const block = blockFor("michigan-state", "oregon");
    assert.ok(block);
    assert.match(block, /Fri 2026-11-20 19:00 CT/);
    assert.match(block, /kickoff_at = timestamptz '2026-11-20 19:00:00-06'/);
    assert.match(block, /kickoff_date = date '2026-11-20'/);
    assert.doesNotMatch(block, /Saturday|Sat /);
    const tue = blockFor("western-michigan", "eastern-michigan");
    assert.ok(tue);
    assert.match(tue, /kickoff_at = timestamptz '2026-11-17 17:00:00-06'/);
  });

  it("pins the Week 12 featured LSU @ Tennessee card: Sat 14:30 CT · ABC · Vegas blank", () => {
    assert.equal(BOARD_WEEK, 15);
    assert.equal(FEATURED_SLATE_WEEK, 15);
    assert.equal(WEEK12_FEATURED.homeSlug, "tennessee");
    assert.equal(WEEK12_FEATURED.awaySlug, "lsu");
    const g = pack.games.find((r) => r.home_slug === "tennessee" && r.away_slug === "lsu");
    assert.equal(g?.espn_event_id, "401856754");
    assert.equal(g?.kick_ct, "2026-11-21 14:30");
    assert.equal(g?.tv, "ABC");
    const block = blockFor("tennessee", "lsu");
    assert.ok(block);
    assert.match(block, /kickoff_at = timestamptz '2026-11-21 14:30:00-06'/);
    assert.match(block, /tv = 'ABC'/);
    assert.match(block, /vegas_spread = null/);
  });
});

describe("Week 11 Sunday sweep (0100)", () => {
  const sun = readFileSync(join(root, "migrations/0100_week11_sun_finals.sql"), "utf8");

  it("stamps North Dakota State 21, Hawaiʻi 13 (ESPN 401864537) in exact orientation", () => {
    assert.match(sun, /North Dakota State 21, Hawaii 13/);
    assert.match(sun, /home_score = 13,\n\s+away_score = 21/);
    assert.match(sun, /h\.slug = 'hawaii' and a\.slug = 'north-dakota-state'/);
    assert.match(sun, /401864537/);
  });

  it("moves Ole Miss @ Oklahoma to its ESPN CT date (Sun Nov 15, 12:00 CT, SEC Network) with the two-book line", () => {
    const block = sun.split("\n\n").find((b) => b.includes("h.slug = 'oklahoma' and a.slug = 'ole-miss'") && b.includes("kickoff_at"));
    assert.ok(block);
    assert.match(block, /ESPN 401856887/);
    assert.match(block, /kickoff_at = timestamptz '2026-11-15 12:00:00-06'/);
    assert.match(block, /kickoff_date = date '2026-11-15'/);
    assert.match(block, /tv = 'SEC Network'/);
    assert.match(block, /vegas_spread = 2\.5/);
    assert.match(block, /vegas_total = 48\.5/);
  });
});

describe("Week 12 Tuesday FINALs (0104)", () => {
  const tueSql = readFileSync(join(root, "migrations/0104_week12_tue_finals.sql"), "utf8");
  const expected = [
    ["401866465", "western-michigan", "eastern-michigan", 34, 27, "Eastern Michigan @ Western Michigan — Western Michigan 34, Eastern Michigan 27"],
    ["401866464", "ohio", "ball-state", 35, 28, "Ball State @ Ohio — Ohio 35, Ball State 28"],
    ["401866466", "kent-state", "miami-oh", 3, 20, "Miami (OH) @ Kent State — Kent State 3, Miami (OH) 20"],
  ] as const;

  it("stamps scores+status only, with the exact home/away orientation", () => {
    assert.equal((tueSql.match(/update games/g) ?? []).length, 3);
    assert.equal((tueSql.match(/g\.week = 12/g) ?? []).length, 3);
    for (const [espn, hSlug, aSlug, hs, as, label] of expected) {
      assert.ok(tueSql.includes(`-- ${label}`), label);
      assert.ok(tueSql.includes(`home_score = ${hs},\n    away_score = ${as}\n`), `${espn} scores`);
      assert.ok(tueSql.includes(`and h.slug = '${hSlug}' and a.slug = '${aSlug}';`), `${espn} orientation`);
      assert.match(tueSql, new RegExp(`Source event ${espn}`));
    }
    assert.doesNotMatch(tueSql, /kickoff_at|vegas_spread|vegas_total|\btv\s*=|hx_rating|win_title|make_field/);
    const header = tueSql.split(/update games/i)[0] ?? "";
    assert.doesNotMatch(header, /\b401\d{6,}\b/);
  });
});

describe("Week 12 Wednesday FINALs (0105)", () => {
  const wedSql = readFileSync(join(root, "migrations/0105_week12_wed_finals.sql"), "utf8");
  const expected = [
    ["401866467", "massachusetts", "akron", 33, 34, "Akron @ Massachusetts — Massachusetts 33, Akron 34"],
    ["401866469", "buffalo", "central-michigan", 40, 21, "Central Michigan @ Buffalo — Buffalo 40, Central Michigan 21"],
  ] as const;

  it("stamps scores+status only, with the exact home/away orientation", () => {
    assert.equal((wedSql.match(/update games/g) ?? []).length, 2);
    assert.equal((wedSql.match(/g\.week = 12/g) ?? []).length, 2);
    for (const [espn, hSlug, aSlug, hs, as, label] of expected) {
      assert.ok(wedSql.includes(`-- ${label}`), label);
      assert.ok(wedSql.includes(`home_score = ${hs},\n    away_score = ${as}\n`), `${espn} scores`);
      assert.ok(wedSql.includes(`and h.slug = '${hSlug}' and a.slug = '${aSlug}';`), `${espn} orientation`);
      assert.match(wedSql, new RegExp(`Source event ${espn}`));
    }
    assert.doesNotMatch(wedSql, /kickoff_at|vegas_spread|vegas_total|\btv\s*=|hx_rating|win_title|make_field/);
    const header = wedSql.split(/update games/i)[0] ?? "";
    assert.doesNotMatch(header, /\b401\d{6,}\b/);
  });
});

describe("Week 12 Thursday FINAL (0106)", () => {
  const thuSql = readFileSync(join(root, "migrations/0106_week12_thu_finals.sql"), "utf8");
  it("stamps scores+status only, with the exact home/away orientation", () => {
    assert.equal((thuSql.match(/update games/g) ?? []).length, 1);
    assert.equal((thuSql.match(/g\.week = 12/g) ?? []).length, 1);
    assert.ok(thuSql.includes("-- Rice @ Temple — Temple 27, Rice 31"));
    assert.ok(thuSql.includes("home_score = 27,\n    away_score = 31\n"));
    assert.ok(thuSql.includes("and h.slug = 'temple' and a.slug = 'rice';"));
    assert.match(thuSql, /Source event 401862830/);
    assert.doesNotMatch(thuSql, /kickoff_at|vegas_spread|vegas_total|\btv\s*=|hx_rating|win_title|make_field/);
    const header = thuSql.split(/update games/i)[0] ?? "";
    assert.doesNotMatch(header, /\b401\d{6,}\b/);
  });
});

describe("Week 12 Friday FINALs (0107)", () => {
  const friSql = readFileSync(join(root, "migrations/0107_week12_fri_finals.sql"), "utf8");
  const expected = [
    ["ucf", "iowa-state", 48, 17],
    ["duke", "clemson", 10, 20],
    ["toledo", "bowling-green", 19, 0],
    ["michigan-state", "oregon", 7, 45],
    ["air-force", "utep", 52, 3],
    ["wyoming", "new-mexico", 17, 24],
  ] as const;
  it("stamps scores+status only, with the exact home/away orientation", () => {
    assert.equal((friSql.match(/update games/g) ?? []).length, 6);
    assert.equal((friSql.match(/g\.week = 12/g) ?? []).length, 6);
    for (const [home, away, hs, as] of expected) {
      assert.ok(friSql.includes(`home_score = ${hs},\n    away_score = ${as}\n`));
      assert.ok(friSql.includes(`and h.slug = '${home}' and a.slug = '${away}';`));
    }
    assert.doesNotMatch(friSql, /kickoff_at|vegas_spread|vegas_total|\btv\s*=|hx_rating|win_title|make_field/);
    const header = friSql.split(/update games/i)[0] ?? "";
    assert.doesNotMatch(header, /\b401\d{6,}\b/);
  });
});

describe("Week 12 Saturday FINALs (0108)", () => {
  const satSql = readFileSync(join(root, "migrations/0108_week12_sat_finals.sql"), "utf8");
  const expected = [
    ["south-carolina", "georgia", 6, 34],
    ["tcu", "utah", 17, 38],
    ["michigan", "ucla", 18, 16],
    ["texas", "arkansas", 45, 3],
    ["notre-dame", "smu", 24, 3],
    ["miami", "virginia-tech", 28, 20],
    ["washington", "indiana", 27, 24],
    ["tennessee", "lsu", 27, 13],
    ["kansas", "byu", 29, 31],
    ["georgia-tech", "wake-forest", 29, 50],
    ["baylor", "texas-tech", 10, 20],
    ["nebraska", "ohio-state", 31, 28],
    ["illinois", "iowa", 17, 34],
    ["missouri", "kentucky", 28, 14],
    ["boise-state", "san-diego-state", 20, 22],
    ["usc", "maryland", 35, 21],
    ["kansas-state", "arizona", 28, 35],
    ["west-virginia", "houston", 31, 34],
    ["oklahoma", "texas-am", 28, 7],
    ["louisville", "pittsburgh", 42, 10],
    ["florida", "vanderbilt", 34, 27],
    ["cincinnati", "colorado", 35, 28],
    ["boston-college", "syracuse", 27, 15],
    ["minnesota", "northwestern", 20, 17],
    ["purdue", "wisconsin", 10, 42],
    ["army", "east-carolina", 6, 10],
    ["navy", "memphis", 38, 34],
    ["tulane", "north-texas", 28, 24],
    ["virginia", "north-carolina", 41, 24],
    ["liberty", "western-kentucky", 45, 14],
    ["tulsa", "charlotte", 42, 14],
    ["jacksonville-state", "missouri-state", 25, 20],
    ["sam-houston", "middle-tennessee", 28, 31],
    ["florida-atlantic", "usf", 35, 14],
    ["app-state", "ul-monroe", 17, 16],
    ["louisiana", "coastal-carolina", 38, 24],
    ["new-mexico-state", "delaware", 30, 42],
    ["kennesaw-state", "fiu", 35, 24],
    ["florida-state", "nc-state", 10, 28],
    ["penn-state", "rutgers", 24, 25],
    ["uconn", "old-dominion", 29, 21],
    ["north-dakota-state", "northern-illinois", 31, 25],
    ["troy", "georgia-southern", 7, 45],
    ["marshall", "georgia-state", 28, 27],
    ["southern-miss", "south-alabama", 35, 40],
    ["texas-state", "washington-state", 42, 14],
    ["san-jose-state", "unlv", 22, 24],
    ["louisiana-tech", "arkansas-state", 48, 3],
    ["california", "stanford", 28, 44],
    ["fresno-state", "colorado-state", 49, 42],
    ["uab", "utsa", 17, 19],
    ["oregon-state", "utah-state", 31, 24],
    ["nevada", "hawaii", 16, 8],
  ] as const;
  it("stamps scores+status only, with the exact home/away orientation", () => {
    assert.equal((satSql.match(/update games/g) ?? []).length, 53);
    assert.equal((satSql.match(/g\.week = 12/g) ?? []).length, 53);
    for (const [home, away, hs, as] of expected) {
      assert.ok(satSql.includes(`home_score = ${hs},\n    away_score = ${as}\n`));
      assert.ok(satSql.includes(`and h.slug = '${home}' and a.slug = '${away}';`));
    }
    assert.doesNotMatch(satSql, /kickoff_at|vegas_spread|vegas_total|\btv\s*=|hx_rating|win_title|make_field/);
    assert.doesNotMatch(satSql, /oklahoma-state/);
    const header = satSql.split(/update games/i)[0] ?? "";
    assert.doesNotMatch(header, /\b401\d{6,}\b/);
  });

  it("adds the four Week 12 FBS-vs-FCS FINAL stubs", () => {
    const got = fcsStubsForWeek(12).map((g) => [g.teamSlug, g.home, g.opponentLabel, g.homeScore, g.awayScore, g.status]);
    assert.deepEqual(got, [
      ["alabama", true, "Chattanooga", 47, 0, "final"],
      ["ole-miss", true, "Wofford", 59, 17, "final"],
      ["mississippi-state", true, "Tennessee Tech", 34, 16, "final"],
      ["auburn", true, "Samford", 59, 17, "final"],
    ]);
  });
});

describe("Week 12 Sunday-night straggler (0109)", () => {
  const sql109 = readFileSync(join(root, "migrations/0109_week12_sun_finals.sql"), "utf8");

  it("stamps Oklahoma State 30 @ Arizona State 27 (ESPN STATUS_FINAL) in exact orientation", () => {
    assert.match(sql109, /Arizona State 27, Oklahoma State 30/);
    assert.match(sql109, /home_score = 27,\n\s+away_score = 30/);
    assert.match(sql109, /g\.week = 12/);
    assert.match(sql109, /h\.slug = 'arizona-state' and a\.slug = 'oklahoma-state'/);
    assert.equal((sql109.match(/update games/g) ?? []).length, 1);
  });
});

describe("Week 13 FBS–FBS kick / TV / Vegas (0111)", () => {
  const pack13 = JSON.parse(readFileSync(join(root, "data/week13_fbs_fbs_kick_tv_vegas_2026.json"), "utf8")) as {
    week: number;
    n_games: number;
    n_with_vegas: number;
    n_blank_vegas: number;
    n_blank_tv: number;
    n_tbd_kick: number;
    games: Array<{ espn_event_id: string; home_slug: string; away_slug: string; kick_ct: string | null; tv: string | null }>;
  };
  const sql111 = readFileSync(join(root, "migrations/0111_week13_kick_tv.sql"), "utf8");
  const block13 = (home: string, away: string) =>
    sql111.split("\n\n").find((b) => b.includes(`h.slug = '${home}' and a.slug = '${away}'`));

  it("covers 65 games with a CT kick and TV on every card, 0 Vegas (no two-book match), CST offsets", () => {
    assert.equal(pack13.week, 13);
    assert.equal(pack13.n_games, 65);
    assert.equal(pack13.games.length, 65);
    assert.equal(pack13.n_with_vegas, 0);
    assert.equal(pack13.n_blank_vegas, 65);
    assert.equal(pack13.n_tbd_kick, 0);
    assert.equal(pack13.n_blank_tv, 0);
    assert.equal((sql111.match(/update games/g) ?? []).length, 65);
    assert.equal((sql111.match(/g\.week = 13;/g) ?? []).length, 65);
    assert.equal((sql111.match(/kickoff_at = /g) ?? []).length, 65);
    assert.equal((sql111.match(/:00-06'/g) ?? []).length, 65);
    assert.doesNotMatch(sql111, /:00-05'/);
    assert.equal((sql111.match(/vegas_spread = null/g) ?? []).length, 65);
    assert.doesNotMatch(sql111, /vegas_spread = -?\d/);
    assert.doesNotMatch(sql111, /home_score|away_score|status\s*=|hx_rating|win_title|make_field/);
  });

  it("pins the Week 13 featured Auburn @ Alabama card: Sat 18:30 CT · ABC · Vegas blank", () => {
    assert.equal(BOARD_WEEK, 15);
    assert.equal(FEATURED_SLATE_WEEK, 15);
    assert.equal(WEEK13_FEATURED.homeSlug, "alabama");
    assert.equal(WEEK13_FEATURED.awaySlug, "auburn");
    const g = pack13.games.find((r) => r.home_slug === "alabama" && r.away_slug === "auburn");
    assert.equal(g?.kick_ct, "2026-11-28 18:30");
    assert.equal(g?.tv, "ABC");
    const block = block13("alabama", "auburn");
    assert.ok(block);
    assert.match(block, /kickoff_at = timestamptz '2026-11-28 18:30:00-06'/);
    assert.match(block, /tv = 'ABC'/);
    assert.match(block, /vegas_spread = null/);
  });

  it("keeps Thanksgiving-week cards on their CT day (Texas @ Texas A&M Fri 18:30 CT ABC)", () => {
    const block = block13("texas-am", "texas");
    assert.ok(block);
    assert.match(block, /Fri 2026-11-27 18:30 CT/);
    assert.match(block, /kickoff_date = date '2026-11-27'/);
    assert.doesNotMatch(block, /Saturday|Sat /);
  });
});

describe("Week 12 AP (Nov. 16) + CFP committee (Nov. 17) stamp (0112)", () => {
  const sql112 = readFileSync(join(root, "migrations/0112_week12_ap_cfp_rankings.sql"), "utf8");
  const ap = JSON.parse(readFileSync(join(root, "data/week12_ap_top25_2026.json"), "utf8"));
  const cfp = JSON.parse(readFileSync(join(root, "data/cfp_rankings_2026_11_17.json"), "utf8"));

  it("stamps 25/25 AP and CFP ranks that match the committed packs", () => {
    assert.equal(ap.teams.length, 25);
    assert.equal(cfp.teams.length, 25);
    for (const t of ap.teams) assert.match(sql112, new RegExp(`\\('${t.slug}', ${t.rank}\\)`));
    for (const t of cfp.teams) assert.match(sql112, new RegExp(`\\('${t.slug}', ${t.rank}\\)`));
    assert.equal(ap.teams[0].slug, "georgia");
    assert.equal(cfp.teams[0].slug, "georgia");
    const body = sql112.split("\n").filter((l) => !l.startsWith("--")).join("\n");
    assert.doesNotMatch(body, /hx_|make_field|win_title|truncate|games/i);
  });

  it("was superseded on the chrome by the Week 13 AP + Nov. 24 CFP stamp (0120)", () => {
    assert.equal(AP_STAMP.week, 14);
    assert.equal(AP_STAMP.asOf, "Nov. 29");
    assert.equal(CFP_STAMP.release, "2026-12-01");
  });
});

describe("Week 13 Tuesday FINALs (0113)", () => {
  const sql13 = readFileSync(join(root, "migrations/0113_week13_tue_finals.sql"), "utf8");
  const expected = [
    ["401866470", "eastern-michigan", "kent-state", 17, 12, "Kent State @ Eastern Michigan — Eastern Michigan 17, Kent State 12"],
    ["401866471", "western-michigan", "miami-oh", 24, 28, "Miami (OH) @ Western Michigan — Western Michigan 24, Miami (OH) 28"],
  ] as const;

  it("stamps scores+status only, with the exact home/away orientation", () => {
    assert.equal((sql13.match(/update games/g) ?? []).length, 2);
    assert.equal((sql13.match(/g\.week = 13/g) ?? []).length, 2);
    for (const [espn, hSlug, aSlug, hs, as, label] of expected) {
      assert.ok(sql13.includes(`-- ${label}`), label);
      assert.ok(sql13.includes(`home_score = ${hs},\n    away_score = ${as}\n`), `${espn} scores`);
      assert.ok(sql13.includes(`and h.slug = '${hSlug}' and a.slug = '${aSlug}';`), `${espn} orientation`);
      assert.match(sql13, new RegExp(`Source event ${espn}`));
    }
    assert.doesNotMatch(sql13, /kickoff_at|vegas_spread|vegas_total|\btv\s*=|hx_rating|win_title|make_field/);
    const header = sql13.split(/update games/i)[0] ?? "";
    assert.doesNotMatch(header, /\b401\d{6,}\b/);
  });
});

describe("Week 13 Thursday FINALs (0114)", () => {
  const sql14 = readFileSync(join(root, "migrations/0114_week13_thu_finals.sql"), "utf8");

  it("stamps scores+status only, with the exact home/away orientation", () => {
    assert.equal((sql14.match(/update games/g) ?? []).length, 1);
    assert.equal((sql14.match(/g\.week = 13/g) ?? []).length, 1);
    assert.ok(sql14.includes("-- TCU @ Texas Tech — Texas Tech 48, TCU 27"));
    assert.ok(sql14.includes("home_score = 48,\n    away_score = 27\n"));
    assert.ok(sql14.includes("and h.slug = 'texas-tech' and a.slug = 'tcu';"));
    assert.match(sql14, /Source event 401856879/);
    assert.doesNotMatch(sql14, /kickoff_at|vegas_spread|vegas_total|\btv\s*=|hx_rating|win_title|make_field/);
    const header = sql14.split(/update games/i)[0] ?? "";
    assert.doesNotMatch(header, /\b401\d{6,}\b/);
  });
});
describe("Week 13 Friday FINALs (0115)", () => {
  const sql15 = readFileSync(join(root, "migrations/0115_week13_fri_finals.sql"), "utf8");
  const games: [string, string, number, number, string][] = [["iowa","nebraska",31,7,"Nebraska @ Iowa — Iowa 31, Nebraska 7"],["ole-miss","mississippi-state",41,17,"Mississippi State @ Ole Miss — Ole Miss 41, Mississippi State 17"],["utsa","tulsa",28,22,"Tulsa @ UTSA — UTSA 28, Tulsa 22"],["akron","buffalo",9,17,"Buffalo @ Akron — Buffalo 17, Akron 9"],["ohio","toledo",31,34,"Toledo @ Ohio — Toledo 34, Ohio 31"],["south-alabama","app-state",20,13,"App State @ South Alabama — South Alabama 20, App State 13"],["florida-state","florida",10,26,"Florida @ Florida State — Florida 26, Florida State 10"],["memphis","temple",31,35,"Temple @ Memphis — Temple 35, Memphis 31"],["san-jose-state","north-dakota-state",31,38,"North Dakota State @ San José State — North Dakota State 38, San José State 31"],["new-mexico","air-force",42,19,"Air Force @ New Mexico — New Mexico 42, Air Force 19"],["texas-am","texas",6,16,"Texas @ Texas A&M — Texas 16, Texas A&M 6"],["wisconsin","minnesota",28,5,"Minnesota @ Wisconsin — Wisconsin 28, Minnesota 5"],["utah","west-virginia",52,28,"West Virginia @ Utah — Utah 52, West Virginia 28"]];

  it("stamps scores+status only, with the exact home/away orientation", () => {
    assert.equal((sql15.match(/update games/g) ?? []).length, 13);
    assert.equal((sql15.match(/g\.week = 13/g) ?? []).length, 13);
    for (const [h, a, hs, as, label] of games) {
      assert.ok(sql15.includes("-- " + label));
      assert.ok(sql15.includes(`home_score = ${hs},\n    away_score = ${as}\n`));
      assert.ok(sql15.includes(`and h.slug = '${h}' and a.slug = '${a}';`));
    }
    assert.doesNotMatch(sql15, /kickoff_at|vegas_spread|vegas_total|\btv\s*=|hx_rating|win_title|make_field/);
    const header = sql15.split(/update games/i)[0] ?? "";
    assert.doesNotMatch(header, /\b401\d{6,}\b/);
  });
});

describe("Week 13 Saturday FINALs (0116)", () => {
  const sql16 = readFileSync(join(root, "migrations/0116_week13_sat_finals.sql"), "utf8");
  const games: [string, string, number, number, string][] = [["kentucky", "louisville", 24, 21, "Louisville Cardinals @ Kentucky Wildcats — Kentucky Wildcats 24, Louisville Cardinals 21"],["miami", "boston-college", 45, 11, "Boston College Eagles @ Miami Hurricanes — Miami Hurricanes 45, Boston College Eagles 11"],["north-carolina", "nc-state", 35, 6, "NC State Wolfpack @ North Carolina Tar Heels — North Carolina Tar Heels 35, NC State Wolfpack 6"],["syracuse", "notre-dame", 17, 52, "Notre Dame Fighting Irish @ Syracuse Orange — Notre Dame Fighting Irish 52, Syracuse Orange 17"],["ohio-state", "michigan", 45, 0, "Michigan Wolverines @ Ohio State Buckeyes — Ohio State Buckeyes 45, Michigan Wolverines 0"],["wyoming", "uconn", 10, 17, "UConn Huskies @ Wyoming Cowboys — UConn Huskies 17, Wyoming Cowboys 10"],["charlotte", "navy", 26, 28, "Navy Midshipmen @ Charlotte 49ers — Navy Midshipmen 28, Charlotte 49ers 26"],["ball-state", "central-michigan", 10, 17, "Central Michigan Chippewas @ Ball State Cardinals — Central Michigan Chippewas 17, Ball State Cardinals 10"],["georgia-southern", "louisiana-tech", 41, 3, "Louisiana Tech Bulldogs @ Georgia Southern Eagles — Georgia Southern Eagles 41, Louisiana Tech Bulldogs 3"],["northwestern", "illinois", 31, 17, "Illinois Fighting Illini @ Northwestern Wildcats — Northwestern Wildcats 31, Illinois Fighting Illini 17"],["arkansas", "lsu", 10, 25, "LSU Tigers @ Arkansas Razorbacks — LSU Tigers 25, Arkansas Razorbacks 10"],["east-carolina", "florida-atlantic", 16, 42, "Florida Atlantic Owls @ East Carolina Pirates — Florida Atlantic Owls 42, East Carolina Pirates 16"],["western-kentucky", "kennesaw-state", 31, 35, "Kennesaw State Owls @ Western Kentucky Hilltoppers — Kennesaw State Owls 35, Western Kentucky Hilltoppers 31"],["ul-monroe", "marshall", 17, 27, "Marshall Thundering Herd @ UL Monroe Warhawks — Marshall Thundering Herd 27, UL Monroe Warhawks 17"],["old-dominion", "southern-miss", 10, 27, "Southern Miss Golden Eagles @ Old Dominion Monarchs — Southern Miss Golden Eagles 27, Old Dominion Monarchs 10"],["colorado", "ucf", 47, 28, "UCF Knights @ Colorado Buffaloes — Colorado Buffaloes 47, UCF Knights 28"],["iowa-state", "kansas-state", 38, 20, "Kansas State Wildcats @ Iowa State Cyclones — Iowa State Cyclones 38, Kansas State Wildcats 20"],["rice", "army", 17, 35, "Army Black Knights @ Rice Owls — Army Black Knights 35, Rice Owls 17"],["james-madison", "coastal-carolina", 66, 10, "Coastal Carolina Chanticleers @ James Madison Dukes — James Madison Dukes 66, Coastal Carolina Chanticleers 10"],["georgia-state", "louisiana", 38, 40, "Louisiana Ragin' Cajuns @ Georgia State Panthers — Louisiana Ragin' Cajuns 40, Georgia State Panthers 38"],["missouri-state", "liberty", 29, 52, "Liberty Flames @ Missouri State Bears — Liberty Flames 52, Missouri State Bears 29"],["fiu", "sam-houston", 28, 16, "Sam Houston Bearkats @ Florida International Panthers — Florida International Panthers 28, Sam Houston Bearkats 16"],["middle-tennessee", "new-mexico-state", 49, 35, "New Mexico State Aggies @ Middle Tennessee Blue Raiders — Middle Tennessee Blue Raiders 49, New Mexico State Aggies 35"],["clemson", "south-carolina", 21, 17, "South Carolina Gamecocks @ Clemson Tigers — Clemson Tigers 21, South Carolina Gamecocks 17"],["virginia-tech", "virginia", 13, 37, "Virginia Cavaliers @ Virginia Tech Hokies — Virginia Cavaliers 37, Virginia Tech Hokies 13"],["arkansas-state", "troy", 21, 7, "Troy Trojans @ Arkansas State Red Wolves — Arkansas State Red Wolves 21, Troy Trojans 7"],["georgia", "georgia-tech", 63, 0, "Georgia Tech Yellow Jackets @ Georgia Bulldogs — Georgia Bulldogs 63, Georgia Tech Yellow Jackets 0"],["byu", "cincinnati", 42, 10, "Cincinnati Bearcats @ BYU Cougars — BYU Cougars 42, Cincinnati Bearcats 10"],["wake-forest", "duke", 31, 7, "Duke Blue Devils @ Wake Forest Demon Deacons — Wake Forest Demon Deacons 31, Duke Blue Devils 7"],["stanford", "smu", 35, 34, "SMU Mustangs @ Stanford Cardinal — Stanford Cardinal 35, SMU Mustangs 34"],["maryland", "penn-state", 26, 27, "Penn State Nittany Lions @ Maryland Terrapins — Penn State Nittany Lions 27, Maryland Terrapins 26"],["ucla", "usc", 10, 45, "USC Trojans @ UCLA Bruins — USC Trojans 45, UCLA Bruins 10"],["usf", "tulane", 34, 24, "Tulane Green Wave @ South Florida Bulls — South Florida Bulls 34, Tulane Green Wave 24"],["northern-illinois", "utep", 31, 24, "UTEP Miners @ Northern Illinois Huskies — Northern Illinois Huskies 31, UTEP Miners 24"],["bowling-green", "massachusetts", 13, 16, "Massachusetts Minutemen @ Bowling Green Falcons — Massachusetts Minutemen 16, Bowling Green Falcons 13"],["delaware", "jacksonville-state", 14, 28, "Jacksonville State Gamecocks @ Delaware Blue Hens — Jacksonville State Gamecocks 28, Delaware Blue Hens 14"],["north-texas", "uab", 23, 8, "UAB Blazers @ North Texas Mean Green — North Texas Mean Green 23, UAB Blazers 8"],["missouri", "oklahoma", 31, 34, "Oklahoma Sooners @ Missouri Tigers — Oklahoma Sooners 34, Missouri Tigers 31"],["rutgers", "michigan-state", 21, 25, "Michigan State Spartans @ Rutgers Scarlet Knights — Michigan State Spartans 25, Rutgers Scarlet Knights 21"],["oklahoma-state", "kansas", 49, 47, "Kansas Jayhawks @ Oklahoma State Cowboys — Oklahoma State Cowboys 49, Kansas Jayhawks 47"],["vanderbilt", "tennessee", 12, 26, "Tennessee Volunteers @ Vanderbilt Commodores — Tennessee Volunteers 26, Vanderbilt Commodores 12"],["indiana", "purdue", 41, 14, "Purdue Boilermakers @ Indiana Hoosiers — Indiana Hoosiers 41, Purdue Boilermakers 14"],["alabama", "auburn", 23, 30, "Auburn Tigers @ Alabama Crimson Tide — Auburn Tigers 30, Alabama Crimson Tide 23"],["california", "pittsburgh", 41, 17, "Pittsburgh Panthers @ California Golden Bears — California Golden Bears 41, Pittsburgh Panthers 17"],["oregon", "washington", 27, 33, "Washington Huskies @ Oregon Ducks — Washington Huskies 33, Oregon Ducks 27"],["arizona", "arizona-state", 42, 21, "Arizona State Sun Devils @ Arizona Wildcats — Arizona Wildcats 42, Arizona State Sun Devils 21"],["unlv", "nevada", 34, 14, "Nevada Wolf Pack @ UNLV Rebels — UNLV Rebels 34, Nevada Wolf Pack 14"],["houston", "baylor", 30, 27, "Baylor Bears @ Houston Cougars — Houston Cougars 30, Baylor Bears 27"]];

  it("stamps scores+status only, with the exact home/away orientation", () => {
    assert.equal((sql16.match(/update games/g) ?? []).length, 48);
    assert.equal((sql16.match(/g\.week = 13/g) ?? []).length, 48);
    for (const [h, a, hs, as, label] of games) {
      assert.ok(sql16.includes("-- " + label));
      assert.ok(sql16.includes(`home_score = ${hs},\n    away_score = ${as}\n`));
      assert.ok(sql16.includes(`and h.slug = '${h}' and a.slug = '${a}';`));
    }
    assert.doesNotMatch(sql16, /kickoff_at|vegas_spread|vegas_total|\btv\s*=|hx_rating|win_title|make_field/);
    const header = sql16.split(/update games/i)[0] ?? "";
    assert.doesNotMatch(header, /\b401\d{6,}\b/);
  });
});
