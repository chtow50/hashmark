import { createServerFn } from "@tanstack/react-start";
import type { SimTeam } from "./sim-hub";

/** Simulations hub payload: every FBS team's live HX plus raw season stats. Data files stay server-side. */
export const getSimHub = createServerFn({ method: "GET" }).handler(async () => {
  const { listTeams } = await import("./queries");
  const all = await listTeams();
  const teams: SimTeam[] = all.map((t) => ({
    slug: t.slug,
    name: t.name,
    shortName: t.shortName,
    conference: t.conference,
    color: t.colorPrimary,
    hxRating: t.hxRating,
    hxRank: t.hxRank,
    offenseRating: t.offenseRating,
    defenseRating: t.defenseRating,
    w: t.seasonWins,
    l: t.seasonLosses,
  }));
  const { simStats } = await import("./sim-hub.server");
  return { teams, stats: simStats() };
});
