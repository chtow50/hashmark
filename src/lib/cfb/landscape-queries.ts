import { createServerFn } from "@tanstack/react-start";

/** FBS Landscape payload: every FBS team's real unit stats, HX rank/rating and schedule played. Data files stay server-side. */
export const getLandscape = createServerFn({ method: "GET" }).handler(async () => {
  const { listTeams } = await import("./queries");
  const { getSorBoard } = await import("./sor-queries");
  const [teams, sor] = await Promise.all([listTeams(), getSorBoard()]);
  const { landscapeRows } = await import("./landscape.server");
  const sos = new Map(sor.rows.map((r) => [r.slug, r.sosPlayed]));
  return landscapeRows(teams, sos);
});
