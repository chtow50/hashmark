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

test("a played (FINAL) bowl shows as the result, not \"no game on the board\"", () => {
  const g = slate.games[0];
  const r = { ...row(g, g.home_slug), status: "final" as const, homeScore: 29, awayScore: 23 };
  const p = buildTeamPostseason(g.home_slug, "X", [r]);
  assert.equal(p.kind, "game");
  assert.ok(p.kind === "game" && p.final && p.label === g.name);
  // Away side too.
  const a = buildTeamPostseason(g.away_slug, "X", [{ ...row(g, g.away_slug), status: "final" as const }]);
  assert.ok(a.kind === "game" && a.final);
});

test("an unplayed postseason game wins over a played one; among played, the latest", () => {
  const cfp = slate.games.find((x: { cfp: boolean }) => x.cfp);
  const bowl = slate.games.find((x: { cfp: boolean; kickoff_date: string }) => !x.cfp && x.kickoff_date > cfp.kickoff_date);
  const slug = cfp.home_slug;
  const played = { ...row(cfp, slug), status: "final" as const };
  // Synthetic later game on the same team's schedule (a later round), re-keyed to a real slate row so it resolves.
  const later = { ...row(bowl, bowl.home_slug) };
  const p1 = buildTeamPostseason(slug, "X", [played, later]);
  assert.ok(p1.kind === "game" && !p1.final && p1.row === later);
  const p2 = buildTeamPostseason(slug, "X", [played, { ...later, status: "final" as const }]);
  assert.ok(p2.kind === "game" && p2.final && p2.row.kickoffDate === bowl.kickoff_date);
});
