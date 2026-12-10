import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { getSql } from "@/lib/db";
import { STAT_TABS } from "./stats";
import { buildLeaders, DEFAULT_LEADER_SORT, LEADER_SORTS } from "./qb-leaders";
import { POS_BOARDS, posBase } from "./player-leaders";

/** One /stats tab: rows joined to team name, conference, and color. Data file stays server-side. */
export const getStatsTab = createServerFn({ method: "GET" })
  .validator(z.object({ tab: z.enum(STAT_TABS) }))
  .handler(async ({ data }) => {
    const sql = await getSql();
    const teams = await sql.query<{ slug: string; name: string; conference: string; colorPrimary: string }>(
      `select slug, name, conference, color_primary as "colorPrimary" from teams`,
    );
    const { statRows, statsMeta } = await import("./stats.server");
    return { meta: statsMeta(), rows: statRows(data.tab, teams) };
  });

/** Team-page advanced block (CFBD metrics with FBS rank), or null when the team has no row. */
export const getTeamAdvanced = createServerFn({ method: "GET" })
  .validator(z.object({ slug: z.string().min(1) }))
  .handler(async ({ data }) => {
    const { teamAdvanced } = await import("./stats.server");
    return teamAdvanced(data.slug);
  });

/** Matchup unit-vs-unit edges from the committed stats file, or null when a team has no row. */
export const getMatchupEdges = createServerFn({ method: "GET" })
  .validator(z.object({ home: z.string().min(1), away: z.string().min(1) }))
  .handler(async ({ data }) => {
    const { matchupEdges } = await import("./stats.server");
    return matchupEdges(data.home, data.away);
  });

/** HASHMARK QB Desk for one QB (key = name + team slug); unknown keys fall back to the default QB. */
export const getQbDesk = createServerFn({ method: "GET" })
  .validator(z.object({ qb: z.string().max(120).optional() }))
  .handler(async ({ data }) => {
    const sql = await getSql();
    const teams = await sql.query<{ slug: string; name: string; shortName: string; conference: string; colorPrimary: string }>(
      `select slug, name, short_name as "shortName", conference, color_primary as "colorPrimary" from teams`,
    );
    const { qbDesk } = await import("./qb-desk.server");
    return qbDesk(data.qb, teams);
  });

/**
 * QB stat leaderboard: qualified QBs sorted by one real stat, FBS ranks on every column, plus team record and
 * HX rank as context. `limit` trims the list (the board's compact module asks for 5).
 */
export const getQbLeaders = createServerFn({ method: "GET" })
  .validator(z.object({ sort: z.enum(LEADER_SORTS).optional(), limit: z.number().int().min(1).max(250).optional() }))
  .handler(async ({ data }) => {
    const { listTeams } = await import("./queries");
    const teams = await listTeams();
    const { statRows, statsMeta } = await import("./stats.server");
    const { deskKey, qbSparks } = await import("./qb-desk.server");
    const board = buildLeaders({
      rows: statRows("qb", teams),
      sort: data.sort ?? DEFAULT_LEADER_SORT,
      keyOf: (r) => deskKey(r.name, r.slug),
      teams: teams.map((t) => ({ slug: t.slug, w: t.seasonWins, l: t.seasonLosses, hxRank: t.hxRank ?? null })),
    });
    const meta = statsMeta();
    const rows = data.limit ? board.rows.slice(0, data.limit) : board.rows;
    // Sparklines only for the full board (the homepage top 5 does not draw them).
    const sparks = data.limit ? null : qbSparks();
    return {
      asOf: meta.as_of,
      advancedThrough: meta.advanced_through,
      n: board.n,
      rows: sparks ? rows.map((r) => ({ ...r, spark: sparks.get(r.key) ?? null })) : rows,
    };
  });

/**
 * Rusher / receiver stat leaderboards: every qualified FBS player for the board (same qualifier as /stats),
 * raw season values plus team record and HX rank as context. Group, scope, sort, and ranks are computed
 * client-side by viewPos (pure), so filters do not refetch.
 */
export const getPosLeaders = createServerFn({ method: "GET" })
  .validator(z.object({ pos: z.enum(POS_BOARDS) }))
  .handler(async ({ data }) => {
    const { listTeams } = await import("./queries");
    const teams = await listTeams();
    const { statRows, statsMeta } = await import("./stats.server");
    const rows = posBase(
      data.pos,
      statRows(data.pos, teams),
      teams.map((t) => ({ slug: t.slug, w: t.seasonWins, l: t.seasonLosses, hxRank: t.hxRank ?? null })),
    );
    const { sparks } = await import("./player-games.server");
    const sp = sparks(data.pos);
    const meta = statsMeta();
    return { asOf: meta.as_of, rows: rows.map((r) => ({ ...r, spark: sp.get(r.key)?.spark ?? null, sparkCheck: sp.get(r.key)?.check })) };
  });

/** Game-by-game box lines for one player on the rusher / receiver boards (key = `name|slug`), or null. */
export const getPlayerGameLog = createServerFn({ method: "GET" })
  .validator(z.object({ pos: z.enum(POS_BOARDS), key: z.string().min(3).max(200) }))
  .handler(async ({ data }) => {
    const sql = await getSql();
    const teams = await sql.query<{ slug: string; name: string; shortName: string | null }>(
      `select slug, name, short_name as "shortName" from teams`,
    );
    const short = new Map(teams.map((t) => [t.slug, t.shortName ?? t.name]));
    const { playerGameLog } = await import("./player-games.server");
    return playerGameLog(data.pos, data.key, (slug, name) => (slug ? (short.get(slug) ?? name) : name));
  });

/** /coordinators: every FBS unit's 2026 production with its listed coordinator, plus 2024–26 coordinator records. */
/** Team page: each side's 2026 unit numbers next to its listed coordinator's track record (from /coordinators data). */
export const getTeamCoordinators = createServerFn({ method: "GET" })
  .validator(z.object({ slug: z.string().min(1) }))
  .handler(async ({ data }) => {
    const { teamCoordinatorBlock } = await import("./coordinators.server");
    const block = teamCoordinatorBlock(data.slug);
    if (!block.cards.some((c) => c.u)) return null;
    const sql = await getSql();
    const teams = await sql.query<{ slug: string; name: string }>(`select slug, name from teams`);
    const used = new Set(block.teamsUsed);
    const names = Object.fromEntries(teams.filter((t) => used.has(t.slug)).map((t) => [t.slug, t.name]));
    return { cards: block.cards, names, built: block.built, asOf: block.asOf };
  });

export const getCoordinators = createServerFn({ method: "GET" }).handler(async () => {
  const sql = await getSql();
  const teams = await sql.query<{ slug: string; name: string; colorPrimary: string }>(`select slug, name, color_primary as "colorPrimary" from teams`);
  const { coordinatorsFile, live2026, talent2026, stats2026AsOf, withLive2026 } = await import("./coordinators.server");
  const file = coordinatorsFile();
  const live = live2026();
  const coaches = withLive2026(file, live);
  const used = new Set([...file.units2026.map((u) => u.team), ...coaches.flatMap((c) => c.history.map((h) => h.team))]);
  const teamInfo = Object.fromEntries(teams.filter((t) => used.has(t.slug)).map((t) => [t.slug, { name: t.name, color: t.colorPrimary }]));
  return { built: file.built, source: file.source, units2026: file.units2026, prior2025: file.prior2025, coaches, live, talent: talent2026(), asOf2026: stats2026AsOf(), teams: teamInfo };
});

/** /coaches: every current FBS head coach with matched before/after windows, plus team names and the live HX rank. */
export const getCoaches = createServerFn({ method: "GET" }).handler(async () => {
  const { listTeams } = await import("./queries");
  const teams = await listTeams();
  const { coachesFile } = await import("./coaches.server");
  const file = coachesFile();
  const info = Object.fromEntries(teams.map((t) => [t.slug, { name: t.name, color: t.colorPrimary, conference: t.conference, hxRank: t.hxRank ?? null }]));
  return { file, teams: info };
});

/** Five Factors board: every FBS team's raw efficiency, explosiveness, field position, finishing and turnover numbers. Views are computed client-side. */
export const getFiveFactors = createServerFn({ method: "GET" }).handler(async () => {
  const { listTeams } = await import("./queries");
  const teams = await listTeams();
  const { fiveFactorsBoard } = await import("./five-factors.server");
  return fiveFactorsBoard(teams);
});
