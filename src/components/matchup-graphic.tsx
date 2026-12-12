import {
  LANDSCAPE_METRICS,
  fmtMetric,
  metricValue,
  pctFromRank,
  rankIn,
  readableTeamColor,
  type LandscapeMetricKey,
  type LandscapeTeam,
} from "@/lib/cfb/landscape";
import { fmtNum } from "@/lib/utils";

const ROWS: { k: LandscapeMetricKey; label: string }[] = [
  { k: "hx", label: "HX rating" },
  { k: "epa", label: "Off EPA/play" },
  { k: "oepa", label: "Def EPA/play allowed" },
  { k: "sr", label: "Off success rate" },
  { k: "osr", label: "Def success rate allowed" },
  { k: "xpl", label: "Off explosiveness" },
  { k: "ppoOff", label: "Pts per scoring chance" },
];

/** Game of the Week: team-colored split of the same HX win probability the card already shows. */
export function WinSplit({ home, away, homePct }: { home: LandscapeTeam; away: LandscapeTeam; /** HX home win probability, 0–1. */ homePct: number }) {
  const h = Math.round(homePct * 1000) / 10;
  const a = Math.round((100 - h) * 10) / 10;
  const hc = readableTeamColor(home.color);
  const ac = readableTeamColor(away.color);
  return (
    <div>
      <div className="mb-2 flex items-end justify-between gap-4">
        <div>
          <div className="text-[11px] uppercase tracking-[0.14em] text-faint">{away.shortName}</div>
          <div className="font-display text-3xl tabular leading-none">{fmtNum(a, 1)}%</div>
        </div>
        <div className="pb-0.5 text-center text-[10px] uppercase tracking-[0.16em] text-faint">HX win odds</div>
        <div className="text-right">
          <div className="text-[11px] uppercase tracking-[0.14em] text-faint">{home.shortName}</div>
          <div className="font-display text-3xl tabular leading-none">{fmtNum(h, 1)}%</div>
        </div>
      </div>
      <div className="relative flex h-3 overflow-hidden rounded-full bg-raised" role="img" aria-label={`${away.shortName} ${fmtNum(a, 1)} percent, ${home.shortName} ${fmtNum(h, 1)} percent`}>
        <div className="h-full transition-[width] duration-700 ease-out" style={{ width: `${a}%`, background: ac }} />
        <div className="h-full w-0.5 bg-bg" aria-hidden />
        <div className="h-full flex-1 transition-[width] duration-700 ease-out" style={{ background: hc }} />
        <span className="absolute inset-y-0 left-1/2 w-px bg-bg/70" aria-hidden />
      </div>
    </div>
  );
}

/** Side-by-side FBS percentile bars on real unit stats for the two teams (stats, not a second rating). */
export function MatchupStatBars({ home, away, rows }: { home: LandscapeTeam; away: LandscapeTeam; rows: LandscapeTeam[] }) {
  const hc = readableTeamColor(home.color);
  const ac = readableTeamColor(away.color);
  return (
    <div>
      <div className="mb-3 flex items-baseline justify-between gap-3 text-[11px] uppercase tracking-[0.14em]">
        <span className="inline-flex items-center gap-1.5 text-muted">
          <span className="inline-block h-2.5 w-2.5 rounded-sm" style={{ background: ac }} />
          {away.shortName}
        </span>
        <span className="text-faint">Tale of the tape · FBS rank</span>
        <span className="inline-flex items-center gap-1.5 text-muted">
          {home.shortName}
          <span className="inline-block h-2.5 w-2.5 rounded-sm" style={{ background: hc }} />
        </span>
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-x-10 gap-y-2.5 lg:grid-cols-2">
        {ROWS.map(({ k, label }) => {
          const av = metricValue(away, k);
          const hv = metricValue(home, k);
          const ar = rankIn(rows, k, av);
          const hr = rankIn(rows, k, hv);
          if (!ar || !hr) return null;
          const ap = pctFromRank(ar.rank, ar.n);
          const hp = pctFromRank(hr.rank, hr.n);
          const better = ar.rank === hr.rank ? null : ar.rank < hr.rank ? "away" : "home";
          return (
            <div key={k} title={LANDSCAPE_METRICS[k].def}>
              <div className="mb-1 grid grid-cols-[1fr_auto_1fr] items-baseline gap-2 text-xs tabular">
                <span className={better === "away" ? "font-medium text-fg" : "text-muted"}>
                  {fmtMetric(k, av)} <span className="text-faint">#{ar.rank}</span>
                </span>
                <span className="text-center text-[10px] uppercase tracking-[0.12em] text-faint">{label}</span>
                <span className={better === "home" ? "text-right font-medium text-fg" : "text-right text-muted"}>
                  <span className="text-faint">#{hr.rank}</span> {fmtMetric(k, hv)}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-1">
                <div className="flex h-1.5 justify-end overflow-hidden rounded-l-full bg-raised">
                  <div className="h-full rounded-l-full transition-[width] duration-700 ease-out" style={{ width: `${Math.max(3, ap)}%`, background: ac, opacity: better === "away" ? 1 : 0.45 }} />
                </div>
                <div className="flex h-1.5 overflow-hidden rounded-r-full bg-raised">
                  <div className="h-full rounded-r-full transition-[width] duration-700 ease-out" style={{ width: `${Math.max(3, hp)}%`, background: hc, opacity: better === "home" ? 1 : 0.45 }} />
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <p className="mt-3 text-[11px] leading-relaxed text-faint">
        Bars are FBS percentile (#1 of 138 fills the bar). Unit stats are CFBD opponent-adjusted, points per chance is raw; stats, not HX.
      </p>
    </div>
  );
}
