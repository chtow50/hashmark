/**
 * Playbook Lab engine: keyframed 22-player tracks, engagement (blocks) and ball flight.
 * A keyframe is [t, x, y] in field yards (x across 0..53.3 from the left sideline, y downfield
 * from the line of scrimmage) or [t, otherId, dx, dy] to stay attached to another player (a block).
 */
export type KF = (number | string)[];
export type Tracks = Record<string, KF[]>;
export type BallSeg = (number | string)[];
export interface Scn { key: string; label: string; read: string[]; result: string; over: Tracks; ball: BallSeg[]; notes: [number, string][] }
export interface Src { title: string; site: string; date: string; href: string }
export interface PlayDef {
  key: string; name: string; short: string; family: string; los: number; dur: number;
  formation: string; defense: string; readKey: string; attribution: string;
  assign: { title: string; detail: string }[]; points: string[]; why: string; whyStats: string[]; srcs: Src[];
  base: Tracks; scns: Scn[];
}
export const ROSTER: [string, string, "O" | "D"][] = [
  ["X", "X", "O"], ["LT", "LT", "O"], ["LG", "LG", "O"], ["C", "C", "O"], ["RG", "RG", "O"], ["RT", "RT", "O"],
  ["H", "H", "O"], ["Y", "Y", "O"], ["Z", "Z", "O"], ["QB", "QB", "O"], ["RB", "RB", "O"],
  ["DEb", "DE", "D"], ["DTl", "DT", "D"], ["DTr", "DT", "D"], ["DEf", "DE", "D"], ["W", "W", "D"], ["M", "M", "D"],
  ["NB", "NB", "D"], ["CBb", "CB", "D"], ["CBf", "CB", "D"], ["FS", "FS", "D"], ["SS", "SS", "D"],
];
// ---- engine ----
export interface V { x: number; y: number }
export function mergeTracks(p: PlayDef, si: number): Tracks { return { ...p.base, ...p.scns[si].over }; }
export function resolveKF(tr: Tracks, k: KF, t: number, d: number): V {
  if (typeof k[1] === "string") { const q = posAt(tr, k[1], t, d + 1); return { x: q.x + (k[2] as number), y: q.y + (k[3] as number) }; }
  return { x: k[1] as number, y: k[2] as number };
}
export function posAt(tr: Tracks, id: string, t: number, d = 0): V {
  const ks = tr[id];
  if (!ks || d > 4) return { x: 0, y: 0 };
  if (t <= (ks[0][0] as number)) return resolveKF(tr, ks[0], t, d);
  for (let i = 0; i < ks.length - 1; i++) {
    const t0 = ks[i][0] as number, t1 = ks[i + 1][0] as number;
    if (t >= t0 && t < t1) {
      const a = resolveKF(tr, ks[i], t, d), b = resolveKF(tr, ks[i + 1], t, d);
      const u = (t - t0) / (t1 - t0);
      return { x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * u };
    }
  }
  return resolveKF(tr, ks[ks.length - 1], t, d);
}
// the keyframe a player is moving toward (or holding) at time t
export function activeKF(tr: Tracks, id: string, t: number): KF {
  const ks = tr[id];
  for (let i = 0; i < ks.length; i++) if ((ks[i][0] as number) > t) return ks[i];
  return ks[ks.length - 1];
}
export function engagedWith(tr: Tracks, id: string, t: number): string | null {
  const k = activeKF(tr, id, t);
  return typeof k[1] === "string" ? (k[1] as string) : null;
}
export interface BallState { x: number; y: number; h: number; carrier: string | null; air: { fx: number; fy: number; tx: number; ty: number } | null }
export function ballAt(tr: Tracks, segs: BallSeg[], t: number): BallState {
  let s = segs[0];
  for (const g of segs) { const t0 = (g[0] === "h" ? g[2] : g[3]) as number; if (t >= t0) s = g; }
  if (s[0] === "h") { const p = posAt(tr, s[1] as string, t); return { x: p.x + 0.35, y: p.y + 0.15, h: 0, carrier: s[1] as string, air: null }; }
  const t0 = s[3] as number, t1 = s[4] as number;
  const f = posAt(tr, s[1] as string, t0), to = posAt(tr, s[2] as string, t1);
  const u = Math.min(1, Math.max(0, (t - t0) / (t1 - t0)));
  const dist = Math.hypot(to.x - f.x, to.y - f.y);
  if (u >= 1) { const p = posAt(tr, s[2] as string, t); return { x: p.x + 0.35, y: p.y + 0.15, h: 0, carrier: s[2] as string, air: null }; }
  return { x: f.x + (to.x - f.x) * u, y: f.y + (to.y - f.y) * u, h: 4 * u * (1 - u) * Math.min(1, dist / 20), carrier: null, air: { fx: f.x, fy: f.y, tx: to.x, ty: to.y } };
}
