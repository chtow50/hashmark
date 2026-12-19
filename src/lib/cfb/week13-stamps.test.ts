import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, it } from "node:test";
import { AP_STAMP, BOARD_WEEK, CFP_STAMP, FEATURED_SLATE_WEEK, WEEK14_FEATURED } from "./featured.ts";
import { SCHEDULE_MAX_WEEK } from "./schedule-filter.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "../../..");

describe("Week 13 Saturday-night straggler (0117)", () => {
  const sql117 = readFileSync(join(root, "migrations/0117_week13_sun_finals.sql"), "utf8");

  it("stamps Hawai'i 16, Sacramento State 13 (ESPN 401864547 STATUS_FINAL) in exact orientation", () => {
    assert.match(sql117, /Hawai'i 16, Sacramento State 13/);
    assert.match(sql117, /home_score = 16,\n\s+away_score = 13/);
    assert.match(sql117, /g\.week = 13/);
    assert.match(sql117, /h\.slug = 'hawaii' and a\.slug = 'sacramento-state'/);
    assert.equal((sql117.match(/update games/g) ?? []).length, 1);
  });
});

describe("Week 14 conference championships + Week 15 Army–Navy (0119)", () => {
  const pack = JSON.parse(readFileSync(join(root, "data/week14_fbs_fbs_kick_tv_vegas_2026.json"), "utf8")) as {
    week: number;
    n_games: number;
    n_week14: number;
    n_week15: number;
    n_with_vegas: number;
    n_blank_vegas: number;
    n_blank_tv: number;
    n_tbd_kick: number;
    games: Array<{ espn_event_id: string; week: number; home_slug: string; away_slug: string; kick_ct: string | null; tv: string | null; neutral: boolean }>;
  };
  const sql = readFileSync(join(root, "migrations/0119_week14_championship_games.sql"), "utf8");
  const block = (home: string, away: string) =>
    sql.split("\n\n").find((b) => b.includes(`h.slug = '${home}' and a.slug = '${away}'`));

  it("inserts 10 Week 14 title games and Army–Navy (Week 15), a CT kick and TV on every card, 0 Vegas, CST offsets", () => {
    assert.equal(pack.week, 14);
    assert.equal(pack.n_games, 11);
    assert.equal(pack.n_week14, 10);
    assert.equal(pack.n_week15, 1);
    assert.equal(pack.games.length, 11);
    assert.equal(pack.n_with_vegas, 0);
    assert.equal(pack.n_blank_vegas, 11);
    assert.equal(pack.n_tbd_kick, 0);
    assert.equal(pack.n_blank_tv, 0);
    assert.ok(pack.games.every((g) => g.kick_ct && g.tv));
    assert.equal((sql.match(/insert into games/g) ?? []).length, 11);
    assert.equal((sql.match(/:00-06'/g) ?? []).length, 11);
    assert.doesNotMatch(sql, /:00-05'/);
    assert.equal((sql.match(/null, null, 'scheduled', null, null/g) ?? []).length, 11);
    assert.doesNotMatch(sql, /hx_rating|win_title|make_field|lock_/);
    assert.equal((sql.match(/and not exists/g) ?? []).length, 11);
  });

  it("only real, set matchups: every title game is FBS–FBS and matches ESPN + the conference announcement", () => {
    const keys = pack.games.map((g) => `${g.away_slug}@${g.home_slug}`).sort();
    assert.deepEqual(keys, [
      "indiana@ucla",
      "jacksonville-state@liberty",
      "louisiana-tech@georgia-southern",
      "navy@army",
      "north-dakota-state@new-mexico",
      "north-texas@utsa",
      "san-diego-state@boise-state",
      "texas-tech@utah",
      "texas@georgia",
      "toledo@buffalo",
      "wake-forest@miami",
    ]);
    assert.equal(pack.games.filter((g) => g.week === 15).map((g) => g.home_slug)[0], "army");
  });

  it("pins the Week 14 featured Texas @ Georgia (SEC Championship): Sat 15:00 CT · ABC · neutral · Vegas blank", () => {
    assert.equal(BOARD_WEEK, 16);
    assert.equal(FEATURED_SLATE_WEEK, 16);
    assert.equal(WEEK14_FEATURED.homeSlug, "georgia");
    assert.equal(WEEK14_FEATURED.awaySlug, "texas");
    const g = pack.games.find((r) => r.home_slug === "georgia" && r.away_slug === "texas");
    assert.equal(g?.kick_ct, "2026-12-05 15:00");
    assert.equal(g?.tv, "ABC");
    assert.equal(g?.neutral, true);
    const b = block("georgia", "texas");
    assert.ok(b);
    assert.match(b, /timestamptz '2026-12-05 15:00:00-06'/);
    assert.match(b, /'ABC'/);
    assert.match(b, /Mercedes-Benz Stadium/);
  });

  it("keeps the Mountain West title game on the MW's own announcement: North Dakota State at New Mexico, Fri 20:00 CT FOX", () => {
    const g = pack.games.find((r) => r.home_slug === "new-mexico" && r.away_slug === "north-dakota-state");
    assert.equal(g?.kick_ct, "2026-12-04 20:00");
    assert.equal(g?.tv, "FOX");
    const b = block("new-mexico", "north-dakota-state");
    assert.ok(b);
    assert.match(b, /date '2026-12-04'/);
  });

  it("schedule served through Week 15; superseded by Week 16 bowls + CFP first round (0129)", () => {
    assert.equal(SCHEDULE_MAX_WEEK, 16);
    assert.match(readFileSync(join(root, "src/lib/cfb/queries.ts"), "utf8"), /HASHMARK_MAX_WEEK = 16;/);
  });
});

describe("Week 13 AP (Nov. 22) + CFP committee (Nov. 24) stamp (0120)", () => {
  const sql120 = readFileSync(join(root, "migrations/0120_week13_ap_cfp_rankings.sql"), "utf8");
  const ap = JSON.parse(readFileSync(join(root, "data/week13_ap_top25_2026.json"), "utf8"));
  const cfp = JSON.parse(readFileSync(join(root, "data/cfp_rankings_2026_11_24.json"), "utf8"));

  it("stamps 25/25 AP and CFP ranks that match the committed packs", () => {
    assert.equal(ap.teams.length, 25);
    assert.equal(cfp.teams.length, 25);
    for (const t of ap.teams) assert.match(sql120, new RegExp(`\\('${t.slug}', ${t.rank}\\)`));
    for (const t of cfp.teams) assert.match(sql120, new RegExp(`\\('${t.slug}', ${t.rank}\\)`));
    assert.equal(ap.teams[0].slug, "georgia");
    assert.equal(cfp.teams[0].slug, "georgia");
    const body = sql120.split("\n").filter((l) => !l.startsWith("--")).join("\n");
    assert.doesNotMatch(body, /hx_|make_field|win_title|truncate|games/i);
  });

  it("was superseded on the chrome by later stamps (now the final Week 15 AP + Dec. 6 CFP, 0128)", () => {
    assert.equal(AP_STAMP.week, 15);
    assert.equal(AP_STAMP.asOf, "Dec. 6");
    assert.equal(CFP_STAMP.release, "2026-12-06");
  });
});

describe("Week 14 AP (Nov. 29) + CFP committee (Dec. 1) stamp (0124)", () => {
  const sql124 = readFileSync(join(root, "migrations/0124_week14_ap_cfp_rankings.sql"), "utf8");
  const ap = JSON.parse(readFileSync(join(root, "data/week14_ap_top25_2026.json"), "utf8"));
  const cfp = JSON.parse(readFileSync(join(root, "data/cfp_rankings_2026_12_01.json"), "utf8"));

  it("stamps 25/25 AP and CFP ranks that match the committed packs", () => {
    assert.equal(ap.teams.length, 25);
    assert.equal(cfp.teams.length, 25);
    for (const t of ap.teams) assert.match(sql124, new RegExp(`\\('${t.slug}', ${t.rank}\\)`));
    for (const t of cfp.teams) assert.match(sql124, new RegExp(`\\('${t.slug}', ${t.rank}\\)`));
    assert.equal(cfp.teams[0].slug, "georgia");
    assert.equal(cfp.teams[12].slug, "alabama");
    const body = sql124.split("\n").filter((l) => !l.startsWith("--")).join("\n");
    assert.doesNotMatch(body, /hx_|make_field|win_title|truncate|games/i);
  });

  it("was superseded on the chrome by the final Week 15 AP + Dec. 6 CFP stamp (0128)", () => {
    assert.equal(AP_STAMP.week, 15);
    assert.equal(AP_STAMP.asOf, "Dec. 6");
    assert.equal(CFP_STAMP.release, "2026-12-06");
  });
});

describe("Week 14 Friday FINALs (0125)", () => {
  const sql25 = readFileSync(join(root, "migrations/0125_week14_fri_finals.sql"), "utf8");
  const games: [string, string, number, number, string][] = [["liberty","jacksonville-state",17,20,"Jacksonville State Gamecocks @ Liberty Flames — Jacksonville State Gamecocks 20, Liberty Flames 17"],["georgia-southern","louisiana-tech",41,17,"Louisiana Tech Bulldogs @ Georgia Southern Eagles — Georgia Southern Eagles 41, Louisiana Tech Bulldogs 17"],["utah","texas-tech",34,33,"Texas Tech Red Raiders @ Utah Utes — Utah Utes 34, Texas Tech Red Raiders 33"],["boise-state","san-diego-state",28,17,"San Diego State Aztecs @ Boise State Broncos — Boise State Broncos 28, San Diego State Aztecs 17"],["new-mexico","north-dakota-state",30,27,"North Dakota State Bison @ New Mexico Lobos — New Mexico Lobos 30, North Dakota State Bison 27"]];

  it("stamps scores+status only, with the exact home/away orientation", () => {
    assert.equal((sql25.match(/update games/g) ?? []).length, 5);
    assert.equal((sql25.match(/g\.week = 14/g) ?? []).length, 5);
    for (const [h, a, hs, as, label] of games) {
      assert.ok(sql25.includes(`home_score = ${hs},\n    away_score = ${as}\n`));
      assert.ok(sql25.includes(`and h.slug = '${h}' and a.slug = '${a}';`));
      assert.ok(label.length > 0);
    }
    assert.doesNotMatch(sql25, /kickoff_at|vegas_spread|vegas_total|\btv\s*=|hx_rating|win_title|make_field/);
    const header = sql25.split(/update games/i)[0] ?? "";
    assert.doesNotMatch(header, /\b401\d{6,}\b/);
  });
});

describe("Week 14 Saturday FINALs (0126)", () => {
  const sql26 = readFileSync(join(root, "migrations/0126_week14_sat_finals.sql"), "utf8");
  const games: [string, string, number, number][] = [["miami","wake-forest",31,34],["buffalo","toledo",16,17],["georgia","texas",34,17],["utsa","north-texas",39,38],["ucla","indiana",21,31]];

  it("stamps scores+status only, with the exact home/away orientation", () => {
    assert.equal((sql26.match(/update games/g) ?? []).length, 5);
    assert.equal((sql26.match(/g\.week = 14/g) ?? []).length, 5);
    for (const [h, a, hs, as] of games) {
      assert.ok(sql26.includes(`home_score = ${hs},\n    away_score = ${as}\n`));
      assert.ok(sql26.includes(`and h.slug = '${h}' and a.slug = '${a}';`));
    }
    assert.doesNotMatch(sql26, /kickoff_at|vegas_spread|vegas_total|\btv\s*=|hx_rating|win_title|make_field/);
    const header = sql26.split(/update games/i)[0] ?? "";
    assert.doesNotMatch(header, /\b401\d{6,}\b/);
  });
});

describe("Week 15 Army–Navy FINAL (0130)", () => {
  const sql30 = readFileSync(join(root, "migrations/0130_week15_army_navy_final.sql"), "utf8");

  it("stamps scores+status only, with the exact home/away orientation", () => {
    assert.equal((sql30.match(/update games/g) ?? []).length, 1);
    assert.equal((sql30.match(/g\.week = 15/g) ?? []).length, 1);
    assert.ok(sql30.includes("home_score = 27,\n    away_score = 24\n"));
    assert.ok(sql30.includes("and h.slug = 'army' and a.slug = 'navy';"));
    assert.doesNotMatch(sql30, /kickoff_at|vegas_spread|vegas_total|\btv\s*=|hx_rating|win_title|make_field/);
    const header = sql30.split(/update games/i)[0] ?? "";
    assert.doesNotMatch(header, /\b401\d{6,}\b/);
  });
});


describe("Week 16 bowl FINALs (0132)", () => {
  const sql32 = readFileSync(join(root, "migrations/0132_week16_bowl_finals.sql"), "utf8");
  const games32: [string, string, number, number][] = [["tulsa","kennesaw-state",29,23],["north-texas","buffalo",44,35]];

  it("stamps scores+status only, with the exact home/away orientation", () => {
    assert.equal((sql32.match(/update games/g) ?? []).length, 2);
    assert.equal((sql32.match(/g\.week = 16/g) ?? []).length, 2);
    for (const [h, a, hs, as] of games32) {
      assert.ok(sql32.includes(`home_score = ${hs},\n    away_score = ${as}\n`));
      assert.ok(sql32.includes(`and h.slug = '${h}' and a.slug = '${a}';`));
    }
    assert.doesNotMatch(sql32, /kickoff_at|vegas_spread|vegas_total|\btv\s*=|hx_rating|win_title|make_field|lock_/);
    const header = sql32.split(/update games/i)[0] ?? "";
    assert.doesNotMatch(header, /\b401\d{6,}\b/);
  });
});

describe("Week 16 San Juan Bowl FINAL (0133)", () => {
  const sql33 = readFileSync(join(root, "migrations/0133_week16_san_juan_bowl_final.sql"), "utf8");
  const games33: [string, string, number, number][] = [["fresno-state","south-alabama",38,7]];

  it("stamps scores+status only, with the exact home/away orientation", () => {
    assert.equal((sql33.match(/update games/g) ?? []).length, 1);
    assert.equal((sql33.match(/g\.week = 16/g) ?? []).length, 1);
    for (const [h, a, hs, as] of games33) {
      assert.ok(sql33.includes(`home_score = ${hs},\n    away_score = ${as}\n`));
      assert.ok(sql33.includes(`and h.slug = '${h}' and a.slug = '${a}';`));
    }
    assert.doesNotMatch(sql33, /kickoff_at|vegas_spread|vegas_total|\btv\s*=|hx_rating|win_title|make_field|lock_/);
    const header = sql33.split(/update games/i)[0] ?? "";
    assert.doesNotMatch(header, /\b401\d{6,}\b/);
  });
});

describe("Week 16 Friday bowl + CFP first-round FINALs (0134)", () => {
  const sql34 = readFileSync(join(root, "migrations/0134_week16_friday_bowl_cfp_finals.sql"), "utf8");
  const games34: [string, string, number, number][] = [["florida-atlantic","uconn",17,42],["alabama","cincinnati",37,27],["byu","indiana",31,21]];

  it("stamps scores+status only, with the exact home/away orientation", () => {
    assert.equal((sql34.match(/update games/g) ?? []).length, 3);
    assert.equal((sql34.match(/g\.week = 16/g) ?? []).length, 3);
    for (const [h, a, hs, as] of games34) {
      assert.ok(sql34.includes(`home_score = ${hs},\n    away_score = ${as}\n`));
      assert.ok(sql34.includes(`and h.slug = '${h}' and a.slug = '${a}';`));
    }
    assert.doesNotMatch(sql34, /kickoff_at|vegas_spread|vegas_total|\btv\s*=|hx_rating|win_title|make_field|lock_/);
    const header = sql34.split(/update games/i)[0] ?? "";
    assert.doesNotMatch(header, /\b401\d{6,}\b/);
  });
});
