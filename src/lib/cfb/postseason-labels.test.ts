/**
 * Ship 28: bowl / CFP labels on /games and /matchup, kick + TV on team-hub postseason rows,
 * and the matchup engine picking the right meeting on a rematch.
 */
import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { PGlite } from "@electric-sql/pglite";
import { postseasonGame, postseasonGameEither } from "./postseason.ts";
import { buildRemainingSchedule, buildSeasonSchedule } from "./season-sim.ts";
import { MATCHUP_GAME_ORDER } from "./matchup-game.ts";
import { buildTeamPostseason } from "./team-postseason.ts";
import type { ScheduleGame } from "./types.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "../../..");
type Slate = { games: { name: string; kickoff_date: string; kickoff_utc: string; tv: string; home_slug: string; away_slug: string; cfp: boolean; home_seed: number; away_seed: number }[] };
const slate = JSON.parse(readFileSync(join(root, "data/postseason_2026_schedule.json"), "utf8")) as Slate;

test("every stamped postseason game gets the same label whichever side is home", () => {
  assert.equal(slate.games.length, 40);
  for (const g of slate.games) {
    const a = postseasonGameEither(g.kickoff_date, g.away_slug, g.home_slug);
    const b = postseasonGameEither(g.kickoff_date, g.home_slug, g.away_slug);
    assert.ok(a, g.name);
    assert.deepEqual(a, b, g.name);
    assert.equal(a!.label, g.cfp ? `CFP first round · #${g.away_seed} at #${g.home_seed}` : g.name);
  }
  // Named checks.
  assert.equal(postseasonGameEither("2026-12-18", "alabama", "cincinnati")!.label, "Union Home Mortgage Gasparilla Bowl");
  assert.equal(postseasonGameEither("2026-12-18", "byu", "indiana")!.label, "CFP first round · #9 at #8");
});

test("regular-season and title games get no postseason label", () => {
  assert.equal(postseasonGameEither("2026-12-05", "wake-forest", "miami"), null); // ACC title game
  assert.equal(postseasonGameEither("2026-09-18", "miami", "wake-forest"), null);
  // Right teams, wrong date: no label (a rematch on another date is a different game).
  assert.equal(postseasonGame({ kickoffDate: "2026-11-01", awaySlug: "cincinnati", homeSlug: "alabama" }), null);
});

function sg(over: Partial<ScheduleGame>): ScheduleGame {
  return {
    id: 1, week: 16, kickoffDate: "2026-12-18", kickoffAt: "2026-12-18T19:30:00.000Z", tv: "ESPN",
    homeSlug: "alabama", awaySlug: "cincinnati", homeName: "Alabama", awayName: "Cincinnati", homeShort: "Alabama", awayShort: "Cincinnati",
    homeColor: "#9e1b32", awayColor: "#e00122", homeHx: 5.87, awayHx: -0.19, homeRank: 3, awayRank: 68, homeOff: 0, awayOff: 0, homeDef: 0, awayDef: 0,
    neutral: true, location: "Raymond James Stadium", headline: null, vegasSpread: null, vegasTotal: null, homeScore: null, awayScore: null, status: "scheduled",
    ...over,
  } as ScheduleGame;
}

test("team-hub schedule rows carry the games-row kick and TV (bowl rows showed a date only)", () => {
  const [r] = buildRemainingSchedule("alabama", [sg({})], []);
  assert.equal(r.kickoffAt, "2026-12-18T19:30:00.000Z");
  assert.equal(r.tv, "ESPN");
  const [s] = buildSeasonSchedule("cincinnati", [sg({ kickoffAt: null, tv: null })]);
  assert.equal(s.kickoffAt, null);
  assert.equal(s.tv, null);
});

async function migratedDb(): Promise<PGlite> {
  const db = new PGlite();
  const migDir = join(root, "migrations");
  for (const f of readdirSync(migDir).filter((n) => n.endsWith(".sql")).sort()) await db.exec(readFileSync(join(migDir, f), "utf8"));
  return db;
}

test("migrated DB: all 40 postseason rows already have the slate's kick and TV; matchup picks the title-game rematch", async () => {
  const db = await migratedDb();
  const { rows } = await db.query<{ home: string; away: string; kickoff_at: Date | null; tv: string | null }>(
    `select ht.slug as home, at.slug as away, g.kickoff_at, g.tv
       from games g join teams ht on ht.id = g.home_team_id join teams at on at.id = g.away_team_id
      where g.week = 16`,
  );
  for (const g of slate.games) {
    const r = rows.find((x) => x.home === g.home_slug && x.away === g.away_slug);
    assert.ok(r, `${g.name} row`);
    assert.equal(new Date(r!.kickoff_at!).toISOString(), new Date(g.kickoff_utc.replace("Z", ":00Z")).toISOString(), `${g.name} kick`);
    assert.equal(r!.tv, g.tv, `${g.name} TV`);
  }
  // Every bowl already stamped FINAL (Tulsa, North Texas, Fresno State as of Dec 17) shows as a result on both team pages.
  const finals = await db.query<{ home: string; away: string; d: string; hs: number; as: number }>(
    `select ht.slug as home, at.slug as away, g.kickoff_date::text as d, g.home_score as hs, g.away_score as "as"
       from games g join teams ht on ht.id = g.home_team_id join teams at on at.id = g.away_team_id
      where g.week = 16 and g.status = 'final'`,
  );
  assert.ok(finals.rows.length >= 3);
  for (const f of finals.rows) {
    const sgf = sg({ kickoffDate: f.d, homeSlug: f.home, awaySlug: f.away, status: "final", homeScore: f.hs, awayScore: f.as });
    for (const slug of [f.home, f.away]) {
      const p = buildTeamPostseason(slug, "X", buildSeasonSchedule(slug, [sgf]));
      assert.ok(p.kind === "game" && p.final, `${slug} ${f.d}`);
    }
  }
  const pick = async (a: string, b: string) =>
    (
      await db.query<{ d: string }>(
        `select g.kickoff_date::text as d from games g join teams ht on ht.id = g.home_team_id join teams at on at.id = g.away_team_id
          where (ht.slug = $1 and at.slug = $2) or (ht.slug = $2 and at.slug = $1) ${MATCHUP_GAME_ORDER} limit 1`,
        [a, b],
      )
    ).rows[0]?.d;
  assert.equal(await pick("miami", "wake-forest"), "2026-12-05");
  assert.equal(await pick("alabama", "cincinnati"), "2026-12-18");
  await db.close();
});

test("matchup order: next unplayed meeting first, else the latest FINAL", async () => {
  const db = new PGlite();
  await db.exec(`create table games (id int, kickoff_date date, status text);
    insert into games values (1, '2026-09-18', 'final'), (2, '2026-12-05', 'final'), (3, '2027-01-01', 'scheduled'), (4, '2027-01-19', 'scheduled');`);
  const first = async () => (await db.query<{ id: number }>(`select g.id from games g ${MATCHUP_GAME_ORDER} limit 1`)).rows[0].id;
  assert.equal(await first(), 3);
  await db.exec(`update games set status = 'final' where id in (3, 4)`);
  assert.equal(await first(), 4);
  await db.close();
});
