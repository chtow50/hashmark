/** Display helpers for the simulations hub (client-safe). */

function lum(hex: string): number | null {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex);
  if (!m) return null;
  const n = parseInt(m[1], 16);
  const lin = (c: number) => ((c /= 255) <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * lin((n >> 16) & 255) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);
}

const FALLBACK_A = "#c5ccd4";
const FALLBACK_B = "#8a93a6";

function rgb(hex: string): [number, number, number] {
  const n = parseInt(hex.replace("#", ""), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

/** Team color readable on the dark surface, or a neutral fallback. */
export function readableColor(hex: string, fallback = FALLBACK_A): string {
  const L = lum(hex);
  return L == null || L < 0.06 ? fallback : hex.startsWith("#") ? hex : "#" + hex;
}

/** Two distinguishable colors for A and B (B falls back when the pair is too close). */
export function colorPair(a: string, b: string): [string, string] {
  const ca = readableColor(a, FALLBACK_A);
  let cb = readableColor(b, FALLBACK_B);
  const [r1, g1, b1] = rgb(ca);
  const [r2, g2, b2] = rgb(cb);
  if (Math.hypot(r1 - r2, g1 - g2, b1 - b2) < 90) cb = ca === FALLBACK_A ? FALLBACK_B : FALLBACK_A;
  return [ca, cb];
}

export function pct(p: number, digits = 1): string {
  if (p > 0 && p < 0.001) return "<0.1%";
  if (p < 1 && p > 0.999) return ">99.9%";
  return (p * 100).toFixed(digits) + "%";
}
