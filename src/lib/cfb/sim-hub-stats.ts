/**
 * Head-to-head stat rows for the matchup simulator (client-safe). Raw season numbers, not a rating:
 * EPA/play and success rate from CFBD, Five Factors field position and points per scoring chance,
 * turnover margin per game from the official box. Ranks are among FBS teams with a value.
 */
export type SimStats = {
  epa: number | null;
  oepa: number | null;
  sr: number | null;
  osr: number | null;
  xpl: number | null;
  oxpl: number | null;
  ppg: number | null;
  oppg: number | null;
  fp: number | null;
  ofp: number | null;
  ppo: number | null;
  oppo: number | null;
  tomPg: number | null;
};

export type StatKey = keyof SimStats;
export type StatDef = { key: StatKey; label: string; side: "Offense" | "Defense" | "Team"; hi: boolean; digits: number; suffix?: string };

export const SIM_STAT_DEFS: StatDef[] = [
  { key: "epa", label: "EPA per play", side: "Offense", hi: true, digits: 3 },
  { key: "sr", label: "Success rate", side: "Offense", hi: true, digits: 1, suffix: "%" },
  { key: "xpl", label: "Explosiveness", side: "Offense", hi: true, digits: 3 },
  { key: "ppo", label: "Points per scoring chance", side: "Offense", hi: true, digits: 2 },
  { key: "ppg", label: "Points per game", side: "Offense", hi: true, digits: 1 },
  { key: "oepa", label: "EPA per play allowed", side: "Defense", hi: false, digits: 3 },
  { key: "osr", label: "Success rate allowed", side: "Defense", hi: false, digits: 1, suffix: "%" },
  { key: "oxpl", label: "Explosiveness allowed", side: "Defense", hi: false, digits: 3 },
  { key: "oppo", label: "Points per chance allowed", side: "Defense", hi: false, digits: 2 },
  { key: "oppg", label: "Points allowed per game", side: "Defense", hi: false, digits: 1 },
  { key: "fp", label: "Avg drive start (own yd line)", side: "Team", hi: true, digits: 1 },
  { key: "tomPg", label: "Turnover margin per game", side: "Team", hi: true, digits: 2 },
];

/** FBS rank (1 = best) of every team for one stat; null when the team has no value. */
export function statRanks(rows: Record<string, SimStats>, def: StatDef): Map<string, number> {
  const vals = Object.entries(rows)
    .map(([slug, s]) => [slug, s[def.key]] as const)
    .filter((e): e is readonly [string, number] => e[1] != null);
  vals.sort((x, y) => (def.hi ? y[1] - x[1] : x[1] - y[1]));
  const out = new Map<string, number>();
  let prev: number | null = null;
  let rank = 0;
  vals.forEach(([slug, v], i) => {
    if (v !== prev) rank = i + 1;
    prev = v;
    out.set(slug, rank);
  });
  return out;
}

export function fmtStat(v: number | null, def: StatDef): string {
  if (v == null) return "—";
  const s = v.toFixed(def.digits);
  return (v > 0 && (def.key === "tomPg") ? "+" + s : s) + (def.suffix ?? "");
}
