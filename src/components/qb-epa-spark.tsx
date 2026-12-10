/**
 * EPA-per-play-by-game sparkline for the QB leaderboard. One bar per team game on a fixed +/-0.6 scale:
 * green above zero (an average play), red below. Light bars: fewer than 10 attempts + carries.
 * Dots: no game line (did not play) or no play-by-play EPA. Data: QB Desk game logs (CFBD). Nothing is estimated.
 */
import { QB_SPARK_CAP, QB_SPARK_LIGHT, type QbSpark } from "@/lib/cfb/qb-desk";

const fmt = (x: number) => (x > 0 ? "+" : x < 0 ? "−" : "") + Math.abs(x).toFixed(2);

export function QbEpaSpark({ spark, name }: { spark: QbSpark | null | undefined; name: string }) {
  if (!spark || !spark.v.length) {
    return (
      <span className="text-xs text-faint" title="No game logs for this QB">
        —
      </span>
    );
  }
  const H = 32;
  const BW = 4;
  const GAP = 2;
  const W = Math.max(spark.v.length * (BW + GAP) - GAP, BW);
  const mid = H / 2;
  const half = mid - 1;
  const label =
    `${name}, EPA per play by game: ` +
    spark.v
      .map((v, i) => (spark.n[i] == null ? "did not play" : v == null ? "no EPA" : `${fmt(v)}${(spark.n[i] ?? 0) < QB_SPARK_LIGHT ? ` (${spark.n[i]} plays)` : ""}`))
      .join(", ");
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} className="block shrink-0 overflow-visible">
      <title>{label}</title>
      <line x1={0} x2={W} y1={mid} y2={mid} stroke="currentColor" strokeOpacity={0.25} />
      {spark.v.map((v, i) => {
        const x = i * (BW + GAP);
        if (v == null) return <rect key={i} x={x + 1.5} y={mid - 1} width={2} height={2} rx={1} fill="currentColor" fillOpacity={0.35} />;
        const h = Math.max(1.5, (Math.min(Math.abs(v), QB_SPARK_CAP) / QB_SPARK_CAP) * half);
        const light = (spark.n[i] ?? 0) < QB_SPARK_LIGHT;
        return (
          <rect
            key={i}
            x={x}
            y={v >= 0 ? mid - h : mid}
            width={BW}
            height={h}
            fill={v >= 0 ? "var(--color-up)" : "var(--color-down)"}
            fillOpacity={light ? 0.35 : 0.95}
          />
        );
      })}
    </svg>
  );
}
