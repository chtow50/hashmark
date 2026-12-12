/**
 * Top-N by a 1-based rank (lower is better), skipping teams with no rank. FBS newcomers carry a null
 * (or 0) composite class / talent rank, and a plain `a.rank - b.rank` sort puts them ahead of No. 1.
 */
export function rankedLeaders<T>(rows: readonly T[], rank: (row: T) => number | null | undefined, n: number): T[] {
  return rows
    .filter((r) => {
      const v = rank(r);
      return typeof v === "number" && Number.isFinite(v) && v > 0;
    })
    .sort((a, b) => (rank(a) as number) - (rank(b) as number))
    .slice(0, n);
}
