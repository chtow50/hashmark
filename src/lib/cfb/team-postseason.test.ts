import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { buildTeamPostseason, confTitleFor, isPostseasonRow } from "./team-postseason.ts";
import { postseasonBye } from "./postseason.ts";
import { CFP_FIELD } from "./cfp-field.ts";
import type { TeamScheduleRow } from "./season-sim.ts";

const slate = JSON.parse(readFileSync(new URL("../../../data/postseason_2026_schedule.json", import.meta.url), "utf8"));

function row(g: { kickoff_date: string; away_slug: string; home_slug: string }, slug: string): TeamScheduleRow {
  const home = g.home_slug === slug;
  return {
    key: "x", week: 16, kickoffDate: g.kickoff_date, opponentLabel: "Opp", opponentSlug: home ? g.away_slug : g.home_slug, opponentColor: null,
    home, neutral: true, location: null, status: "scheduled", homeScore: null, awayScore: null, isFcs: false,
    game: { kickoffDate: g.kickoff_date, awaySlug: g.away_slug, homeSlug: g.home_slug } as never,
  };
}

test("every stamped bowl / CFP game gives both teams a postseason game", () => {
  for (const g of slate.games) {
    for (const slug of [g.home_slug, g.away_slug]) {
      const p = buildTeamPostseason(slug, "X", [row(g, slug)]);
      assert.equal(p.kind, "game", `${slug} ${g.name}`);
      assert.ok(isPostseasonRow(row(g, slug)));
    }
  }
});

test("each CFP seed 1-4 has a quarterfinal bye with opponent TBD", () => {
  const byes = CFP_FIELD.filter((t) => t.bye);
  assert.equal(byes.length, 4);
  for (const t of byes) {
    const p = buildTeamPostseason(t.slug, t.school, []);
    assert.equal(p.kind, "bye", t.school);
    assert.ok(postseasonBye(t.school)!.name.startsWith("CFP Quarterfinal"));
  }
});

test("a team without a game gets none; conference champions resolve", () => {
  assert.equal(buildTeamPostseason("kansas", "Kansas", []).kind, "none");
  assert.equal(confTitleFor("georgia"), "SEC champion");
  assert.equal(confTitleFor("kansas"), null);
});

test("final (played) rows never count as the postseason game", () => {
  const g = slate.games[0];
  const r = { ...row(g, g.home_slug), status: "final" as const };
  assert.equal(buildTeamPostseason(g.home_slug, "X", [r]).kind, "none");
});
