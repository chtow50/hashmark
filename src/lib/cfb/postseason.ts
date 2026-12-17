import raw from "../../../data/postseason_2026_schedule.json" with { type: "json" };

/**
 * 2026 postseason (HASHMARK Week 16 = bowls and the CFP first round), stamped from the ESPN postseason
 * scoreboard with a CFBD cross-check (data/postseason_2026_schedule.json, migration 0129). Names only:
 * kicks, TV and sites live on the games rows. No Vegas, no scores, nothing invented.
 */
export const POSTSEASON_WEEK = 16;

type Row = { name: string; kickoff_date: string; home_slug: string; away_slug: string; home_seed: number | null; away_seed: number | null; cfp: boolean };
const rows = (raw as unknown as { games: Row[] }).games;
const BY_KEY = new Map(rows.map((r) => [`${r.kickoff_date}|${r.away_slug}|${r.home_slug}`, r]));

/** Short display name: drop the title sponsor where ESPN's name carries one we can strip safely. */
export function bowlLabel(name: string): string {
  if (/College Football Playoff First Round/i.test(name)) return "CFP first round";
  return name;
}

/** Bowl / CFP label for a stamped postseason game, or null. */
export function postseasonGame(g: { kickoffDate: string; awaySlug: string; homeSlug: string }): { label: string; cfp: boolean; homeSeed: number | null; awaySeed: number | null } | null {
  const r = BY_KEY.get(`${g.kickoffDate}|${g.awaySlug}|${g.homeSlug}`);
  if (!r) return null;
  const label = r.cfp ? `CFP first round · #${r.away_seed} at #${r.home_seed}` : bowlLabel(r.name);
  return { label, cfp: r.cfp, homeSeed: r.home_seed, awaySeed: r.away_seed };
}

/**
 * Same lookup for a page whose home/away may be flipped from ESPN's (the matchup engine lets you swap sides).
 * The label always describes the real game, e.g. "CFP first round · #9 at #8", whichever way the page is oriented.
 */
export function postseasonGameEither(kickoffDate: string, slugA: string, slugB: string): ReturnType<typeof postseasonGame> {
  return (
    postseasonGame({ kickoffDate, awaySlug: slugA, homeSlug: slugB }) ??
    postseasonGame({ kickoffDate, awaySlug: slugB, homeSlug: slugA })
  );
}

export const POSTSEASON_GAME_COUNT = rows.length;

type TbdRow = { name: string; kickoff_date: string; kickoff_ct: string; venue: string; city: string; state: string | null; tv: string | null; home: string; away: string };
const tbd = ((raw as unknown as { not_rowed_tbd?: TbdRow[] }).not_rowed_tbd ?? []) as TbdRow[];

/** CFP quarterfinal for a first-round bye team (seeds 1-4). The opponent is the first-round winner, so it stays TBD. */
export type ByeQuarterfinal = { name: string; date: string; kickCt: string; site: string; tv: string | null };

/** ESPN lists the bye seed as the QF "home" team by school name; match it by name. */
export function postseasonBye(schoolName: string): ByeQuarterfinal | null {
  const r = tbd.find((t) => t.home === schoolName && /Quarterfinal/i.test(t.name) && t.away === "TBD");
  if (!r) return null;
  const site = [r.venue, [r.city, r.state].filter(Boolean).join(", ")].filter(Boolean).join(" · ");
  return {
    name: r.name.replace(/^College Football Playoff /i, "CFP ").replace(/ at the /i, " · ").replace(/ Presented by .*/i, ""),
    date: r.kickoff_date,
    kickCt: r.kickoff_ct,
    site,
    tv: r.tv,
  };
}
