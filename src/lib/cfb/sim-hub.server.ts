/** Server only: per-team season stats for the simulations hub from the committed CFBD/box files. */
import ffRaw from "../../../data/five_factors_2026.json" with { type: "json" };
import statsRaw from "../../../data/stats_2026.json" with { type: "json" };
import type { SimStats } from "./sim-hub-stats.ts";

type StatRow = Record<string, number | string | null | undefined> & { slug: string };
type FfRow = { slug: string; all: { off: { fp: number | null; ppo: number | null }; def: { fp: number | null; ppo: number | null } } };

const num = (v: unknown): number | null => (typeof v === "number" && Number.isFinite(v) ? v : null);

export function simStats(): { asOf: string; ffThrough: string; rows: Record<string, SimStats> } {
  const st = statsRaw as unknown as { meta: { as_of: string }; teams: StatRow[] };
  const ff = ffRaw as unknown as { meta: { through: string }; teams: FfRow[] };
  const ffBy = new Map(ff.teams.map((t) => [t.slug, t]));
  const rows: Record<string, SimStats> = {};
  for (const t of st.teams) {
    const f = ffBy.get(t.slug);
    const g = num(t.g);
    const tom = num(t.tom);
    rows[t.slug] = {
      epa: num(t.epa),
      oepa: num(t.oepa),
      sr: num(t.sr),
      osr: num(t.osr),
      xpl: num(t.xpl),
      oxpl: num(t.oxpl),
      ppg: num(t.ppg),
      oppg: num(t.oppg),
      fp: num(f?.all.off.fp),
      ofp: num(f?.all.def.fp),
      ppo: num(f?.all.off.ppo),
      oppo: num(f?.all.def.ppo),
      tomPg: g && tom != null ? tom / g : null,
    };
  }
  return { asOf: st.meta.as_of, ffThrough: ff.meta.through, rows };
}
