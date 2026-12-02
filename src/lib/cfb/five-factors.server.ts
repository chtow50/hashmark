/** Server only: joins data/five_factors_2026.json (CFBD) with team info and the official-box turnover margin. */
import ffRaw from "../../../data/five_factors_2026.json" with { type: "json" };
import statsRaw from "../../../data/stats_2026.json" with { type: "json" };
import type { FfBase, FfUnit } from "./five-factors.ts";

type Raw = {
  meta: { source: string; through: string; note: string };
  teams: Array<{
    slug: string;
    all: { off: FfUnit; def: FfUnit };
    nogt: { off: FfUnit; def: FfUnit };
  }>;
};
type TeamInfo = {
  slug: string;
  name: string;
  shortName: string;
  conference: string;
  colorPrimary: string;
  seasonWins: number;
  seasonLosses: number;
  hxRank: number | null;
};

export function fiveFactorsBoard(teams: TeamInfo[]): {
  source: string;
  through: string;
  rows: FfBase[];
} {
  const ff = ffRaw as unknown as Raw;
  const info = new Map(teams.map((t) => [t.slug, t]));
  const box = new Map(
    (
      statsRaw as unknown as { teams: Array<{ slug: string; g: number; tom: number | null }> }
    ).teams.map((t) => [t.slug, t]),
  );
  const rows = ff.teams.map((t): FfBase => {
    const i = info.get(t.slug);
    const b = box.get(t.slug);
    return {
      slug: t.slug,
      name: i?.name ?? t.slug,
      shortName: i?.shortName ?? t.slug,
      conference: i?.conference ?? "",
      color: i?.colorPrimary ?? "#888888",
      w: i?.seasonWins ?? 0,
      l: i?.seasonLosses ?? 0,
      hxRank: i?.hxRank ?? null,
      g: Number(b?.g ?? 0),
      tom: b?.tom == null ? null : Number(b.tom),
      all: t.all,
      nogt: t.nogt,
    };
  });
  return { source: ff.meta.source, through: ff.meta.through, rows };
}
