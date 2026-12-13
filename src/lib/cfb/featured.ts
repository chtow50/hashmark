import type { ScheduleGame } from "./types";

/**
 * Board chrome week (Rankings / home PageHead). Ranking *rows* stay
 * `season = 2026 AND week = 0` — that is what queries read.
 */
export const BOARD_WEEK = 16;

/**
 * Last stamped AP ballot on the live board: the final regular-season AP poll (Week 15, Dec. 6), ESPN
 * rankings API with an NCAA.com cross-check (25/25 ranks and points; no ties; through games Dec. 5).
 * Source: data/week15_ap_top25_2026.json (migration 0128).
 */
export const AP_STAMP = {
  week: 15,
  asOf: "Dec. 6",
  label: "Week 15 AP",
  columnHint: "W15 final",
  vsHx: "the final regular-season AP poll (Week 15, Dec. 6)",
  lede: "AP is the final regular-season poll (Week 15, Dec. 6). CFP is the committee's final ranking of Dec. 6 (Selection Sunday); the 12-team field is set.",
} as const;

/**
 * Last stamped CFP committee ranking (top 25): the final ranking of Selection Sunday, Dec. 6, ESPN
 * rankings API with an NCAA.com cross-check (25/25 ranks and records). The 12 seeds come from the
 * same release (data/cfp_rankings_2026_12_06.json, migration 0128; see cfp-field.ts).
 * The committee's number, not HASHMARK's — HX stays the only rating. The Dec. 1 file
 * (cfp_rankings_2026_12_01.json) is what the HX 2026.8 10k sim started from.
 */
export const CFP_STAMP = {
  release: "2026-12-06",
  asOf: "Dec. 6",
  label: "Final CFP rankings · Dec. 6",
  columnHint: "Final · Dec. 6",
} as const;

/**
 * Featured kick reads the HASHMARK Week 16 slate (`/schedule?w=16`: bowls and the CFP first round).
 * Board chrome is Week 16. Live ratings are HX 2026.8 (weekly refit). The Week 15 tape
 * grades the pregame HX 2026.8 locks. Make the 12 is the HX 2026.8
 * 10k table (make-field only on free chrome). Home desk aligns to the
 * next-kick rule (no Week 16 pin: the earliest upcoming bowl or CFP kick), matching `/schedule?w=16` featured.
 * Not a finished game. FCS rows are never featured. Never invent Vegas.
 */
export const FEATURED_SLATE_WEEK = 16;

/** Thursday night flag: Colorado at Georgia Tech, Bobby Dodd. */
export const WEEK1_FLAG = {
  homeSlug: "georgia-tech",
  awaySlug: "colorado",
} as const;

/** Saturday night ABC: Ohio State at Texas. Historical Research featured pick. FINAL 23–24. */
export const WEEK2_FEATURED = {
  homeSlug: "texas",
  awaySlug: "ohio-state",
} as const;

/** Alt card: Oklahoma at Michigan, noon FOX. */
export const WEEK2_FEATURED_ALT = {
  homeSlug: "michigan",
  awaySlug: "oklahoma",
} as const;

/** Thursday night ESPN: Syracuse at Pittsburgh. Research Week 3 card. FINAL 27–13. */
export const WEEK3_FEATURED = {
  id: 97,
  homeSlug: "pittsburgh",
  awaySlug: "syracuse",
} as const;

/**
 * Thursday night ESPN: Liberty at Coastal Carolina. Historical opener identity
 * for stamp tests. FINAL Liberty 34–Coastal 17 — not the live featured card.
 * Vegas close stays LIB −2.5 / 50.5 from the Sep 23 CLEAR pack.
 */
export const WEEK4_FEATURED = {
  homeSlug: "coastal-carolina",
  awaySlug: "liberty",
} as const;

/**
 * Friday ESPN: Pittsburgh at Virginia Tech. Schedule-page pin for
 * `/schedule?w=5`. Fri 2026-10-02 18:00 CT · ESPN · VT −3.5 / 52.5.
 * Historical Week 5 pin — home desk now uses WEEK6_FEATURED.
 * BOARD_WEEK is 6.
 */
export const WEEK5_FEATURED = {
  homeSlug: "virginia-tech",
  awaySlug: "pittsburgh",
} as const;

/**
 * Friday ESPN: Iowa State at BYU. Schedule-page pin for
 * `/schedule?w=6` and the home desk featured card.
 * Fri 2026-10-09 21:15 CT · ESPN · BYU −10.5 / 48.5
 * (Oct 5 CLEAR restamp; was −14.5 / 50.5).
 * Day-risk: HM labels Saturday, Oct 10; ESPN CT is Friday.
 * Home desk FEATURED_SLATE_WEEK is 6 and prefers this pin over the
 * earliest Week 6 kick. BOARD_WEEK is 6.
 */
export const WEEK6_FEATURED = {
  homeSlug: "byu",
  awaySlug: "iowa-state",
} as const;

/**
 * Saturday ABC: Alabama at Tennessee, Neyland Stadium. Schedule-page pin for
 * `/schedule?w=7` and the home desk featured card.
 * Sat 2026-10-17 14:30 CT · ABC · ALA −6.5 / 55.5 (ESPN DraftKings = CBS
 * Sports, 2026-10-11; migration 0057). Historical pin (FINAL).
 */
export const WEEK7_FEATURED = {
  homeSlug: "tennessee",
  awaySlug: "alabama",
} as const;

/**
 * Saturday ABC: Ole Miss at Texas, DKR. Schedule-page pin for `/schedule?w=8`
 * and the home desk featured card (best combined HX 2026.7 rank on the Week 8
 * slate with a CLEAR kick + TV: HX #8 @ #5; AP #9 @ #7).
 * Sat 2026-10-24 18:30 CT · ABC (ESPN = CBS Sports ET; migration 0064).
 * Vegas blank: ESPN DraftKings and CBS Sports did not match exactly.
 * Historical pin (FINAL).
 */
export const WEEK8_FEATURED = {
  homeSlug: "texas",
  awaySlug: "ole-miss",
} as const;

/**
 * Saturday NBC: Ohio State at USC, LA Memorial Coliseum. Schedule-page pin for
 * `/schedule?w=9` and the home desk featured card (best combined HX 2026.7 rank
 * on the Week 9 slate with a CLEAR kick + TV: HX #2 @ #21; AP #3 @ #16).
 * Sat 2026-10-31 18:30 CT · NBC (ESPN = CBS Sports ET; migration 0072).
 * Vegas blank: no exact ESPN DraftKings = CBS Sports match.
 * Historical pin (FINAL).
 */
export const WEEK9_FEATURED = {
  homeSlug: "usc",
  awaySlug: "ohio-state",
} as const;

/**
 * Saturday CBS: Oregon at Ohio State, Ohio Stadium. Schedule-page pin for
 * `/schedule?w=10` and the home desk featured card (best combined HX 2026.7 rank
 * on the Week 10 slate with a CLEAR kick + TV: HX #4 @ #2; AP NR @ #2).
 * Sat 2026-11-07 14:30 CT · CBS (ESPN = CBS Sports ET; migration 0080).
 * Vegas blank: ESPN DraftKings (OSU −10.5, 45.5) and CBS Sports (−9.5, 46.5/47.5)
 * did not match exactly.
 * Historical pin (FINAL). Home desk FEATURED_SLATE_WEEK is 11.
 */
export const WEEK10_FEATURED = {
  homeSlug: "ohio-state",
  awaySlug: "oregon",
} as const;

/**
 * Saturday FS1: Michigan at Oregon, Autzen Stadium. Schedule-page pin for
 * `/schedule?w=11` and the home desk featured card (best combined HX 2026.7 rank
 * on the Week 11 slate with a CLEAR kick + TV: HX #12 @ #4; AP NR @ NR).
 * Sat 2026-11-14 14:30 CT · FS1 (ESPN = CBS Sports ET; migration 0087).
 * Vegas blank: ESPN DraftKings (ORE −10.5, 41.5) and CBS Sports (o40.5 / u41.5)
 * did not match exactly on the total.
 * Historical pin (FINAL). Home desk FEATURED_SLATE_WEEK is 12.
 */
export const WEEK11_FEATURED = {
  homeSlug: "oregon",
  awaySlug: "michigan",
} as const;

/**
 * Saturday ABC: LSU at Tennessee, Neyland Stadium. Schedule-page pin for
 * `/schedule?w=12` and the home desk featured card (best combined HX 2026.8 rank
 * on the Week 12 slate with a CLEAR kick + TV, on the 2026-11-15 refit board).
 * Sat 2026-11-21 14:30 CT · ABC (ESPN scoreboard; migration 0101).
 * Vegas blank: ESPN DraftKings (TENN −1.5, 46.5) is the only book posted; Bovada
 * had no Week 12 line at the stamp, so no two-book exact match.
 * Historical pin (FINAL). Home desk FEATURED_SLATE_WEEK is 13.
 */
export const WEEK12_FEATURED = {
  homeSlug: "tennessee",
  awaySlug: "lsu",
} as const;

/**
 * Saturday ABC: Auburn at Alabama, Bryant-Denny Stadium (Iron Bowl). Schedule-page pin for
 * `/schedule?w=13` and the home desk featured card (best combined HX 2026.8 rank on the
 * Week 13 slate with a CLEAR kick + TV, on the 2026-11-22 refit board).
 * Sat 2026-11-28 18:30 CT · ABC (ESPN scoreboard; migration 0111).
 * Vegas blank: CFBD lists DraftKings only for Week 13 (no Bovada), so no two-book exact match.
 * Historical pin (FINAL). Home desk FEATURED_SLATE_WEEK is 14.
 */
export const WEEK13_FEATURED = {
  homeSlug: "alabama",
  awaySlug: "auburn",
} as const;

/**
 * Saturday ABC: Texas vs. Georgia, the SEC Championship at Mercedes-Benz Stadium (Atlanta, neutral).
 * Schedule-page pin for `/schedule?w=14` and the home desk featured card (best combined HX 2026.8
 * rank on the Week 14 title-game slate, with a CLEAR kick + TV, on the 2026-11-29 refit board).
 * Sat 2026-12-05 15:00 CT (4 p.m. ET) · ABC (ESPN scoreboard; NCAA.com cross-check; migration 0119).
 * Georgia is the listed home team (ESPN). Vegas blank: CFBD lists no line for this card and
 * ESPN's only book is DraftKings, so no two-book exact match.
 * Historical pin (FINAL). Home desk FEATURED_SLATE_WEEK is 15.
 */
export const WEEK14_FEATURED = {
  homeSlug: "georgia",
  awaySlug: "texas",
} as const;

/**
 * Saturday CBS: Navy at Army, Army–Navy at MetLife Stadium (neutral). The only Week 15 FBS–FBS card.
 * Sat 2026-12-12 14:00 CT (3 p.m. ET) · CBS (ESPN scoreboard; migration 0119). Army is the listed home team.
 * Vegas blank (no two-book exact match). FINAL Army 27, Navy 24 (0130). Historical pin; home desk FEATURED_SLATE_WEEK is 16.
 */
export const WEEK15_FEATURED = {
  homeSlug: "army",
  awaySlug: "navy",
} as const;

/**
 * Pre-kick Thursday books for Colorado at GT. Used only when the row has no
 * stamped close. After kick the close is Georgia Tech −6.5 / 50.5 on games.vegas_*.
 * Not a Week 2 featured path — do not invent a Week 2 book.
 */
export const GT_THURSDAY_BOOK = {
  homeSlug: WEEK1_FLAG.homeSlug,
  awaySlug: WEEK1_FLAG.awaySlug,
  /** Home-perspective spread. Positive = Georgia Tech favored. */
  spread: 6.5,
  totalLow: 50.5,
  totalHigh: 51,
  opened: 7.5,
  label: "Current book",
  sources: "USA Today −6.5 / 51 · FanDuel and Action −6.5 / 50.5 · opened −7.5",
} as const;

export function isColoradoAtGt(g: Pick<ScheduleGame, "homeSlug" | "awaySlug">): boolean {
  return g.homeSlug === WEEK1_FLAG.homeSlug && g.awaySlug === WEEK1_FLAG.awaySlug;
}

export function isOhioStateAtTexas(g: Pick<ScheduleGame, "homeSlug" | "awaySlug">): boolean {
  return g.homeSlug === WEEK2_FEATURED.homeSlug && g.awaySlug === WEEK2_FEATURED.awaySlug;
}

export function isOklahomaAtMichigan(g: Pick<ScheduleGame, "homeSlug" | "awaySlug">): boolean {
  return g.homeSlug === WEEK2_FEATURED_ALT.homeSlug && g.awaySlug === WEEK2_FEATURED_ALT.awaySlug;
}

export function isUpcomingKick(
  g: Pick<ScheduleGame, "status" | "kickoffAt"> & { isFcs?: boolean },
  nowMs: number,
): boolean {
  if (g.status === "final") return false;
  if (g.isFcs) return false;
  if (g.kickoffAt != null) return Date.parse(g.kickoffAt) > nowMs;
  return true;
}

/**
 * Next upcoming non-final on a kick-sorted HASHMARK week slate.
 * Prefers the earliest future `kickoffAt`; if the slate has dates but no
 * times, takes the first non-final in slate order.
 * Never a FINAL. Never an FCS stub (no invented HX). Does not invent Vegas or scores.
 */
export function selectFeaturedKick<
  T extends Pick<ScheduleGame, "status" | "kickoffAt"> & { isFcs?: boolean },
>(slate: T[], nowMs: number): T | null {
  const upcoming = slate.filter((g) => isUpcomingKick(g, nowMs));
  const timed = upcoming.filter((g) => g.kickoffAt != null);
  if (timed.length) {
    return timed.reduce((a, b) =>
      Date.parse(a.kickoffAt as string) <= Date.parse(b.kickoffAt as string) ? a : b,
    );
  }
  return upcoming[0] ?? null;
}

/**
 * Board featured for the live featured slate (Week 16: bowls and the CFP first round).
 * There is no Week 16 pin, so `selectWeekScopedFeatured(FEATURED_SLATE_WEEK, …)` is null and the
 * card is the earliest upcoming kick (the next kick).
 * Week 2–5 Research pins stay historical helpers. Never a FINAL. Never
 * FCS. Never invent a book or matchup. Blank Vegas stays blank.
 */
export function selectBoardFeaturedKick<
  T extends Pick<ScheduleGame, "status" | "kickoffAt" | "homeSlug" | "awaySlug"> & { isFcs?: boolean },
>(slate: T[], nowMs: number): T | null {
  const pinned = selectWeekScopedFeatured(FEATURED_SLATE_WEEK, slate);
  if (pinned && isUpcomingKick(pinned, nowMs)) return pinned;
  return selectFeaturedKick(slate, nowMs);
}

export function isPittsburghAtVirginiaTech(
  g: Pick<ScheduleGame, "homeSlug" | "awaySlug">,
): boolean {
  return g.homeSlug === WEEK5_FEATURED.homeSlug && g.awaySlug === WEEK5_FEATURED.awaySlug;
}

export function isIowaStateAtByu(
  g: Pick<ScheduleGame, "homeSlug" | "awaySlug">,
): boolean {
  return g.homeSlug === WEEK6_FEATURED.homeSlug && g.awaySlug === WEEK6_FEATURED.awaySlug;
}

export function isAlabamaAtTennessee(
  g: Pick<ScheduleGame, "homeSlug" | "awaySlug">,
): boolean {
  return g.homeSlug === WEEK7_FEATURED.homeSlug && g.awaySlug === WEEK7_FEATURED.awaySlug;
}

export function isOleMissAtTexas(
  g: Pick<ScheduleGame, "homeSlug" | "awaySlug">,
): boolean {
  return g.homeSlug === WEEK8_FEATURED.homeSlug && g.awaySlug === WEEK8_FEATURED.awaySlug;
}

export function isOhioStateAtUsc(
  g: Pick<ScheduleGame, "homeSlug" | "awaySlug">,
): boolean {
  return g.homeSlug === WEEK9_FEATURED.homeSlug && g.awaySlug === WEEK9_FEATURED.awaySlug;
}

export function isOregonAtOhioState(
  g: Pick<ScheduleGame, "homeSlug" | "awaySlug">,
): boolean {
  return g.homeSlug === WEEK10_FEATURED.homeSlug && g.awaySlug === WEEK10_FEATURED.awaySlug;
}

export function isMichiganAtOregon(
  g: Pick<ScheduleGame, "homeSlug" | "awaySlug">,
): boolean {
  return g.homeSlug === WEEK11_FEATURED.homeSlug && g.awaySlug === WEEK11_FEATURED.awaySlug;
}

export function isAuburnAtAlabama(
  g: Pick<ScheduleGame, "homeSlug" | "awaySlug">,
): boolean {
  return g.homeSlug === WEEK13_FEATURED.homeSlug && g.awaySlug === WEEK13_FEATURED.awaySlug;
}

export function isTexasAtGeorgia(
  g: Pick<ScheduleGame, "homeSlug" | "awaySlug">,
): boolean {
  return g.homeSlug === WEEK14_FEATURED.homeSlug && g.awaySlug === WEEK14_FEATURED.awaySlug;
}

export function isNavyAtArmy(
  g: Pick<ScheduleGame, "homeSlug" | "awaySlug">,
): boolean {
  return g.homeSlug === WEEK15_FEATURED.homeSlug && g.awaySlug === WEEK15_FEATURED.awaySlug;
}

export function isLsuAtTennessee(
  g: Pick<ScheduleGame, "homeSlug" | "awaySlug">,
): boolean {
  return g.homeSlug === WEEK12_FEATURED.homeSlug && g.awaySlug === WEEK12_FEATURED.awaySlug;
}

/**
 * Featured card scoped to the schedule week being viewed.
 * Week 5 pins Pittsburgh @ Virginia Tech (CLEAR), even though WKU @ NMSU
 * kicks earlier. Week 6 pins Iowa State @ BYU (CLEAR), even though midweek
 * cards kick earlier. Week 7 pins Alabama @ Tennessee. Week 8 pins Ole Miss @ Texas.
 * Week 9 pins Ohio State @ USC. Week 10 pins Oregon @ Ohio State.
 * Week 11 pins Michigan @ Oregon. Week 12 pins LSU @ Tennessee. Week 13 pins Auburn @ Alabama. Week 14 pins Texas @ Georgia (SEC Championship). Week 15 pins Navy @ Army.
 * Week 16 (bowls and CFP) has no pin: the homepage desk uses FEATURED_SLATE_WEEK (16) and the next-kick
 * fallback in `selectBoardFeaturedKick`. Never invents a matchup.
 */
export function selectWeekScopedFeatured<
  T extends Pick<ScheduleGame, "status" | "homeSlug" | "awaySlug"> & { isFcs?: boolean },
>(week: number, slate: T[]): T | null {
  if (week === 5) {
    return (
      slate.find((g) => !g.isFcs && g.status !== "final" && isPittsburghAtVirginiaTech(g)) ?? null
    );
  }
  if (week === 6) {
    return slate.find((g) => !g.isFcs && g.status !== "final" && isIowaStateAtByu(g)) ?? null;
  }
  if (week === 7) {
    return slate.find((g) => !g.isFcs && g.status !== "final" && isAlabamaAtTennessee(g)) ?? null;
  }
  if (week === 8) {
    return slate.find((g) => !g.isFcs && g.status !== "final" && isOleMissAtTexas(g)) ?? null;
  }
  if (week === 9) {
    return slate.find((g) => !g.isFcs && g.status !== "final" && isOhioStateAtUsc(g)) ?? null;
  }
  if (week === 10) {
    return slate.find((g) => !g.isFcs && g.status !== "final" && isOregonAtOhioState(g)) ?? null;
  }
  if (week === 11) {
    return slate.find((g) => !g.isFcs && g.status !== "final" && isMichiganAtOregon(g)) ?? null;
  }
  if (week === 12) {
    return slate.find((g) => !g.isFcs && g.status !== "final" && isLsuAtTennessee(g)) ?? null;
  }
  if (week === 13) {
    return slate.find((g) => !g.isFcs && g.status !== "final" && isAuburnAtAlabama(g)) ?? null;
  }
  if (week === 14) {
    return slate.find((g) => !g.isFcs && g.status !== "final" && isTexasAtGeorgia(g)) ?? null;
  }
  if (week === 15) {
    return slate.find((g) => !g.isFcs && g.status !== "final" && isNavyAtArmy(g)) ?? null;
  }
  return null;
}

/** Same rule as hashmarkWeekFromRow: Aug 29–30 2026 is Week 0. */
export function featuredSlateWeek(g: Pick<ScheduleGame, "kickoffDate" | "week">): number {
  return g.kickoffDate <= "2026-08-30" ? 0 : g.week;
}

export type FeaturedBook = {
  kind: "current" | "close";
  label: string;
  /** Home-perspective spread. */
  spread: number;
  total: string;
  note: string | null;
};

/** Stamped close when present. Unstamped GT still shows the pre-kick current book. Never invent. */
export function featuredBook(g: Pick<ScheduleGame, "homeSlug" | "awaySlug" | "vegasSpread" | "vegasTotal">): FeaturedBook | null {
  if (g.vegasSpread != null || g.vegasTotal != null) {
    const total = g.vegasTotal == null ? "—" : String(g.vegasTotal);
    return {
      kind: "close",
      label: "Vegas",
      spread: g.vegasSpread ?? 0,
      total,
      note: null,
    };
  }
  if (isColoradoAtGt(g)) {
    return {
      kind: "current",
      label: GT_THURSDAY_BOOK.label,
      spread: GT_THURSDAY_BOOK.spread,
      total: `${GT_THURSDAY_BOOK.totalLow}–${GT_THURSDAY_BOOK.totalHigh}`,
      note: `${GT_THURSDAY_BOOK.sources}. Not a close until kick.`,
    };
  }
  return null;
}

export function favoriteLine(homeShort: string, awayShort: string, spread: number): string {
  if (Math.abs(spread) < 0.05) return "PK";
  return spread > 0 ? `${homeShort} −${spread.toFixed(1)}` : `${awayShort} −${(-spread).toFixed(1)}`;
}

export function formatVegas(line: string | null, total: number | null): string {
  if (line == null && total == null) return "—";
  if (line == null) return `O/U ${total!.toFixed(1)}`;
  if (total == null) return line;
  return `${line} · O/U ${total.toFixed(1)}`;
}

/** Vegas cell parts: favorite line as the value, total underneath; null when nothing is stamped. */
export function vegasParts(line: string | null, total: number | null): { value: string | null; sub: string | null } {
  if (line) return { value: line, sub: total != null ? `O/U ${total.toFixed(1)}` : null };
  if (total != null) return { value: `O/U ${total.toFixed(1)}`, sub: null };
  return { value: null, sub: null };
}

/** Same-favorite gap vs the current book. Null when sides disagree or no book. */
export function spreadGap(hxSpread: number, bookSpread: number): number | null {
  if (Math.abs(hxSpread) < 0.05 || Math.abs(bookSpread) < 0.05) return null;
  if (hxSpread > 0 !== bookSpread > 0) return null;
  return Math.round((hxSpread - bookSpread) * 10) / 10;
}

/**
 * Minimum same-favorite |HX − Vegas| (points) for the "Spread gap" chip.
 * Matches the Edge schema `bands.notable_gap.min_abs_gap_pts` (4).
 */
export const SPREAD_GAP_MIN_PTS = 4;

/** Same-favorite gap of at least SPREAD_GAP_MIN_PTS. A 0.0 gap (HX = Vegas) is not a flag. */
export function isNotableSpreadGap(hxSpread: number, bookSpread: number): boolean {
  const gap = spreadGap(hxSpread, bookSpread);
  return gap != null && Math.abs(gap) >= SPREAD_GAP_MIN_PTS;
}
