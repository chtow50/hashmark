import { CFP_FIELD, CFP_FIELD_SET } from "./cfp-field.ts";
import champs from "../../../data/conf_champions_2026.json" with { type: "json" };
import { postseasonBye, postseasonGame, type ByeQuarterfinal } from "./postseason.ts";
import type { TeamScheduleRow } from "./season-sim.ts";

type Champ = { conference: string; game: string; champion: string };
const CHAMPS = (champs as unknown as { champions: Champ[] }).champions;

/** Conference title this team won in its Week 14 title game (stamped FINALs), or null. */
export function confTitleFor(slug: string): string | null {
  const c = CHAMPS.find((x) => x.champion === slug);
  return c ? `${c.conference} champion` : null;
}

/** True when a schedule row is a stamped bowl / CFP first-round game. */
export function isPostseasonRow(row: TeamScheduleRow): boolean {
  const g = row.game;
  return !!g && postseasonGame({ kickoffDate: g.kickoffDate, awaySlug: g.awaySlug, homeSlug: g.homeSlug }) != null;
}

export type TeamPostseason =
  | { kind: "game"; row: TeamScheduleRow; label: string; cfp: boolean; seed: number | null; oppSeed: number | null; final: boolean }
  | { kind: "bye"; seed: number; qf: ByeQuarterfinal }
  | { kind: "none" };

/**
 * Where a team stands in the postseason: a stamped bowl / CFP first-round game (from the games rows),
 * a first-round bye with its CFP quarterfinal (opponent TBD), or nothing on the board.
 * An unplayed postseason game wins; otherwise the latest FINAL one shows as the result (Ship 28: before this,
 * a team whose bowl was stamped FINAL fell through to "Season complete · no bowl or CFP game").
 */
export function buildTeamPostseason(slug: string, schoolName: string, rows: TeamScheduleRow[]): TeamPostseason {
  let pick: Extract<TeamPostseason, { kind: "game" }> | null = null;
  for (const row of rows) {
    const g = row.game;
    if (!g) continue;
    const p = postseasonGame({ kickoffDate: g.kickoffDate, awaySlug: g.awaySlug, homeSlug: g.homeSlug });
    if (!p) continue;
    const final = row.status === "final";
    const home = g.homeSlug === slug;
    const mine = home ? p.homeSeed : p.awaySeed;
    const theirs = home ? p.awaySeed : p.homeSeed;
    const cand = { kind: "game" as const, row, label: p.label, cfp: p.cfp, seed: mine != null && mine < 99 ? mine : null, oppSeed: theirs != null && theirs < 99 ? theirs : null, final };
    if (!pick) pick = cand;
    else if (pick.final && !final) pick = cand;
    else if (pick.final === final && (final ? row.kickoffDate > pick.row.kickoffDate : row.kickoffDate < pick.row.kickoffDate)) pick = cand;
  }
  if (pick) return pick;
  if (CFP_FIELD_SET) {
    const f = CFP_FIELD.find((t) => t.slug === slug && t.bye);
    const qf = f ? postseasonBye(schoolName) : null;
    if (f && qf) return { kind: "bye", seed: f.seed, qf };
  }
  return { kind: "none" };
}
