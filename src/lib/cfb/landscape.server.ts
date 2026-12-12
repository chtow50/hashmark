/** Server only: joins data/stats_2026.json and data/five_factors_2026.json with the HX board and SOR board. */
import statsRaw from "../../../data/stats_2026.json" with { type: "json" };
import ffRaw from "../../../data/five_factors_2026.json" with { type: "json" };
import type { LandscapeMetricKey, LandscapeTeam } from "./landscape.ts";

type TeamInfo = {
  slug: string;
  name: string;
  shortName: string;
  conference: string;
  colorPrimary: string;
  seasonWins: number;
  seasonLosses: number;
  hxRank: number;
  hxRating: number;
  apRank: number | null;
  cfpRank?: number | null;
};

const STAT_KEYS = ["epa", "oepa", "sr", "osr", "xpl", "oxpl", "ly", "oly", "hav", "ohav", "ppg", "oppg"] as const;

const num = (v: unknown): number | null => (typeof v === "number" && Number.isFinite(v) ? v : null);

export function landscapeRows(teams: TeamInfo[], sos: Map<string, number | null>): { asOf: string; ffThrough: string; rows: LandscapeTeam[] } {
  const stats = statsRaw as unknown as { meta: { as_of: string }; teams: Array<Record<string, unknown>> };
  const ff = ffRaw as unknown as {
    meta: { through: string };
    teams: Array<{ slug: string; all: { off: { ppo: number | null; fp: number | null }; def: { ppo: number | null; fp: number | null } } }>;
  };
  const statBy = new Map(stats.teams.map((t) => [String(t.slug), t]));
  const ffBy = new Map(ff.teams.map((t) => [t.slug, t]));
  const rows: LandscapeTeam[] = teams
    .filter((t) => statBy.has(t.slug))
    .map((t) => {
      const s = statBy.get(t.slug)!;
      const f = ffBy.get(t.slug);
      const v: Partial<Record<LandscapeMetricKey, number | null>> = {};
      for (const k of STAT_KEYS) v[k] = num(s[k]);
      v.ppoOff = num(f?.all.off.ppo);
      v.ppoDef = num(f?.all.def.ppo);
      v.fpOff = num(f?.all.off.fp);
      v.fpDef = num(f?.all.def.fp);
      return {
        slug: t.slug,
        name: t.name,
        shortName: t.shortName,
        conference: t.conference,
        color: t.colorPrimary,
        w: t.seasonWins,
        l: t.seasonLosses,
        hxRank: t.hxRank,
        hxRating: t.hxRating,
        apRank: t.apRank ?? null,
        cfpRank: t.cfpRank ?? null,
        sosPlayed: sos.get(t.slug) ?? null,
        v,
      };
    });
  return { asOf: stats.meta.as_of, ffThrough: ff.meta.through, rows };
}
