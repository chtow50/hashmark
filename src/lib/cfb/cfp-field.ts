import raw from "../../../data/cfp_rankings_2026_12_06.json" with { type: "json" };

/**
 * The 12-team CFP field, set on Selection Sunday (Dec. 6, 2026): the committee's seeds from the ESPN
 * "College Football Playoff Seedings" release, NCAA.com cross-check. The committee's bracket, not a
 * HASHMARK number; HX stays the only rating. Once the field is set the Make 12 sim is moot, so the
 * chrome shows "In · #seed" or "Out" instead of a make-field percentage.
 */
export type FieldTeam = { seed: number; school: string; slug: string; record: string; bye: boolean };
type Pack = { release: string; field: FieldTeam[] };

const pack = raw as unknown as Pack;
export const CFP_FIELD: readonly FieldTeam[] = pack.field;
/** True once the committee has released the 12 seeds. */
export const CFP_FIELD_SET = CFP_FIELD.length === 12;
export const CFP_FIELD_RELEASE = pack.release;

const SEED = new Map(CFP_FIELD.map((t) => [t.slug, t.seed]));

export function cfpSeed(slug: string): number | null {
  return SEED.get(slug) ?? null;
}

/** "In · #1 · bye" / "In · #9" / "Out"; null while the field is not set (callers fall back to Make 12). */
export function cfpFieldLabel(slug: string): string | null {
  if (!CFP_FIELD_SET) return null;
  const seed = cfpSeed(slug);
  if (seed == null) return "Out";
  return seed <= 4 ? `In · #${seed} · bye` : `In · #${seed}`;
}

/** Sort value for a "CFP field" column: in-field teams by seed (higher = better seed), everyone else 0. */
export function cfpFieldSortValue(slug: string): number {
  const seed = cfpSeed(slug);
  return seed == null ? 0 : 100 - seed;
}
