import raw from "../../../data/coaching_carousel_2026.json" with { type: "json" };

/**
 * December 2026 coaching carousel overlay for /coaches, /coordinators and team pages. Only moves the ESPN
 * tracker or an official school release confirms (sources in the data file). Labels only: nothing here
 * changes a 2026 number, and nothing here is a rating. HX stays the only team rating.
 */
export type HcHow = "fired" | "resigned" | "left" | "interim";
export type HcNext = { name: string; date: string; from?: string };
export type HcMove = { slug: string; name: string; how: HcHow; date: string; to?: string; next: HcNext | null; sources: string[]; note?: string };
export type CoordMove = { name: string; team: string; unit: "off" | "def"; to: string; date: string; sources: string[]; note?: string };
export type Carousel = { asOf: string; sources: { label: string; url: string }[]; headCoaches: HcMove[]; coordinators: CoordMove[] };

export const CAROUSEL = raw as unknown as Carousel;
const HC_BY_SLUG = new Map(CAROUSEL.headCoaches.map((m) => [m.slug, m]));
const COORD_BY_KEY = new Map(CAROUSEL.coordinators.map((m) => [`${m.unit}|${m.team}|${m.name}`, m]));

const MONTHS = ["Jan.", "Feb.", "March", "April", "May", "June", "July", "Aug.", "Sept.", "Oct.", "Nov.", "Dec."];
/** "2026-12-06" → "Dec. 6" (civil date, no time zone math). */
export function shortDate(ymd: string): string {
  const [, m, d] = ymd.split("-").map(Number);
  return `${MONTHS[(m ?? 1) - 1]} ${d}`;
}

/** The head coach the 2026 file lists for this school has left the job (only when the listed name matches). */
export function hcMove(slug: string, name: string): HcMove | null {
  const m = HC_BY_SLUG.get(slug);
  return m && m.name === name ? m : null;
}

/** Short badge: "Fired Oct. 21" · "Left for Baylor Nov. 29" · "Resigned Dec. 7" · "Interim · replaced". */
export function hcBadge(m: HcMove): string {
  if (m.how === "left") return `Left for ${m.to} · ${shortDate(m.date)}`;
  if (m.how === "interim") return "Interim · successor hired";
  return `${m.how === "fired" ? "Fired" : "Resigned"} ${shortDate(m.date)}`;
}

/** "Next: Lance Taylor (hired Dec. 2)" or "Job open". */
export function hcNextLine(m: HcMove): string {
  return m.next ? `Next: ${m.next.name}${m.next.from ? ` (from ${m.next.from})` : ""}, hired ${shortDate(m.next.date)}` : "Job open";
}

export function coordMove(unit: "off" | "def", team: string, name: string): CoordMove | null {
  return COORD_BY_KEY.get(`${unit}|${team}|${name}`) ?? null;
}

export function coordBadge(m: CoordMove): string {
  return `Hired: ${m.to} · ${shortDate(m.date)}`;
}
