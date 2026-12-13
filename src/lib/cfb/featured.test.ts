import assert from "node:assert/strict";
import test from "node:test";
import { MODEL, predictMatchup } from "./model.ts";
import {
  AP_STAMP,
  BOARD_WEEK,
  FEATURED_SLATE_WEEK,
  WEEK2_FEATURED,
  WEEK3_FEATURED,
  WEEK4_FEATURED,
  WEEK5_FEATURED,
  WEEK6_FEATURED,
  WEEK7_FEATURED,
  WEEK8_FEATURED,
  WEEK9_FEATURED,
  WEEK10_FEATURED,
  WEEK11_FEATURED,
  WEEK12_FEATURED,
  WEEK13_FEATURED,
  WEEK14_FEATURED,
  WEEK15_FEATURED,
  featuredBook,
  featuredSlateWeek,
  favoriteLine,
  isUpcomingKick,
  selectBoardFeaturedKick,
  selectFeaturedKick,
  selectWeekScopedFeatured,
  spreadGap,
  SPREAD_GAP_MIN_PTS,
  isNotableSpreadGap,
} from "./featured.ts";
import type { ScheduleGame } from "./types.ts";

function game(partial: Partial<ScheduleGame> & Pick<ScheduleGame, "homeSlug" | "awaySlug">): ScheduleGame {
  return {
    id: partial.id ?? 1,
    week: partial.week ?? 1,
    kickoffDate: partial.kickoffDate ?? "2026-09-04",
    homeName: partial.homeName ?? partial.homeSlug,
    awayName: partial.awayName ?? partial.awaySlug,
    homeShort: partial.homeShort ?? partial.homeSlug,
    awayShort: partial.awayShort ?? partial.awaySlug,
    homeColor: "#000",
    awayColor: "#000",
    homeHx: 0,
    awayHx: 0,
    homeRank: 1,
    awayRank: 1,
    homeOff: 0,
    awayOff: 0,
    homeDef: 0,
    awayDef: 0,
    neutral: partial.neutral ?? false,
    location: partial.location ?? null,
    headline: null,
    kickoffAt: partial.kickoffAt ?? null,
    vegasSpread: partial.vegasSpread ?? null,
    vegasTotal: partial.vegasTotal ?? null,
    homeScore: null,
    awayScore: null,
    status: partial.status ?? "scheduled",
    tv: partial.tv ?? null,
    ...partial,
  };
}

const rutgers = game({
  id: 10,
  homeSlug: "rutgers",
  awaySlug: "massachusetts",
  kickoffDate: "2026-09-03",
  kickoffAt: "2026-09-03T22:00:00.000Z",
  location: "SHI Stadium",
});

const gt = game({
  id: 20,
  homeSlug: "georgia-tech",
  awaySlug: "colorado",
  kickoffDate: "2026-09-04",
  kickoffAt: "2026-09-04T00:00:00.000Z",
  location: "Bobby Dodd Stadium",
  tv: "ESPN",
  homeShort: "Georgia Tech",
  awayShort: "Colorado",
});

const utah = game({
  id: 30,
  homeSlug: "utah",
  awaySlug: "wyoming",
  kickoffDate: "2026-09-03",
  kickoffAt: "2026-09-04T01:00:00.000Z",
  location: "Rice-Eccles Stadium",
});

const gtFinal = game({
  ...gt,
  status: "final",
  homeScore: 13,
  awayScore: 14,
});

const illinoisFinal = game({
  id: 21,
  homeSlug: "illinois",
  awaySlug: "uab",
  kickoffDate: "2026-09-03",
  kickoffAt: "2026-09-04T01:00:00.000Z",
  status: "final",
  homeScore: 42,
  awayScore: 23,
  location: "Gies Memorial Stadium",
  tv: "BTN",
});

const emuFriday = game({
  id: 40,
  homeSlug: "eastern-michigan",
  awaySlug: "san-jose-state",
  kickoffDate: "2026-09-04",
  kickoffAt: "2026-09-04T22:30:00.000Z",
  location: "Rynearson Stadium",
  tv: "ESPN+",
});

const miamiFriday = game({
  id: 41,
  homeSlug: "stanford",
  awaySlug: "miami",
  kickoffDate: "2026-09-04",
  kickoffAt: "2026-09-05T01:00:00.000Z",
  location: "Stanford Stadium",
  tv: "ESPN",
  homeShort: "Stanford",
  awayShort: "Miami",
});

const dublinFinal = game({
  id: 1,
  week: 1,
  homeSlug: "tcu",
  awaySlug: "north-carolina",
  kickoffDate: "2026-08-29",
  kickoffAt: "2026-08-29T16:00:00.000Z",
  status: "final",
  location: "Dublin",
});

const osuTexas = game({
  id: 99,
  week: 2,
  homeSlug: "texas",
  awaySlug: "ohio-state",
  homeShort: "Texas",
  awayShort: "Ohio St",
  kickoffDate: "2026-09-12",
  kickoffAt: "2026-09-12T23:30:00.000Z",
  location: "DKR-Texas Memorial Stadium",
  tv: "ABC",
  vegasSpread: 1.5,
  vegasTotal: 49.5,
});

const rutgersBc = game({
  id: 200,
  week: 2,
  homeSlug: "boston-college",
  awaySlug: "rutgers",
  homeShort: "BC",
  awayShort: "Rutgers",
  kickoffDate: "2026-09-11",
  kickoffAt: "2026-09-11T23:30:00.000Z",
  location: "Alumni Stadium (Chestnut Hill, MA)",
  tv: "ESPN2",
  vegasSpread: 3.5,
  vegasTotal: 54.5,
});

const ouMichigan = game({
  id: 201,
  week: 2,
  homeSlug: "michigan",
  awaySlug: "oklahoma",
  homeShort: "Michigan",
  awayShort: "Oklahoma",
  kickoffDate: "2026-09-12",
  kickoffAt: "2026-09-12T16:00:00.000Z",
  location: "Michigan Stadium",
  tv: "FOX",
  vegasSpread: -5.5,
  vegasTotal: 43.5,
});

const beforeThursday = Date.parse("2026-09-01T22:00:00.000Z");
const afterGtKick = Date.parse("2026-09-04T00:01:00.000Z");
const fridayAfternoon = Date.parse("2026-09-04T18:00:00.000Z");

test("board chrome is Week 16 (bowls and CFP); featured slate is the Week 16 next kick", () => {
  assert.equal(BOARD_WEEK, 16);
  assert.equal(FEATURED_SLATE_WEEK, 16);
  assert.equal(MODEL.version, "2026.8");
  assert.equal(MODEL.week, 16);
  assert.equal(MODEL.weekLabel, "Week 16 board");
});

test("AP chrome is the final regular-season Week 15 poll (Dec. 6); CFP is the final Dec. 6 committee ranking", () => {
  assert.equal(AP_STAMP.week, 15);
  assert.equal(AP_STAMP.asOf, "Dec. 6");
  assert.equal(AP_STAMP.label, "Week 15 AP");
  assert.equal(AP_STAMP.columnHint, "W15 final");
  assert.equal(BOARD_WEEK, 16);
  assert.match(AP_STAMP.vsHx, /Week 15, Dec\. 6/);
  assert.doesNotMatch(AP_STAMP.lede, /HX is Week/);
  assert.match(AP_STAMP.lede, /final regular-season poll \(Week 15, Dec\. 6\)/);
  assert.match(AP_STAMP.lede, /CFP is the committee's final ranking of Dec\. 6/);
  assert.match(AP_STAMP.lede, /12-team field is set/);
  assert.doesNotMatch(AP_STAMP.lede, /Nov\. 29|Dec\. 1\b/);
  assert.doesNotMatch(AP_STAMP.lede, /Oct\. 25/);
  assert.doesNotMatch(AP_STAMP.lede, /Oct\. 18/);
  assert.doesNotMatch(AP_STAMP.lede, /Oct\. 11/);
  assert.doesNotMatch(AP_STAMP.lede, /Oct\. 4/);
  assert.doesNotMatch(AP_STAMP.lede, /Sept\. 27/);
});

test("Colorado at GT is HASHMARK GT −10.3 / 73.3% at home, Neutral off", () => {
  const pred = predictMatchup(
    { hxRating: 1.672, offenseRating: 32.5, defenseRating: 15.1 },
    { hxRating: -0.432, offenseRating: 22.6, defenseRating: 10.5 },
    { neutral: false },
  );
  assert.equal(pred.spread, 10.3);
  assert.equal(Math.round(pred.homeWinPct * 1000) / 10, 73.3);
});

test("featured kick is the next upcoming non-final by kick time", () => {
  const featured = selectFeaturedKick([rutgers, gt, utah], beforeThursday);
  assert.equal(featured?.homeSlug, "rutgers");
  assert.equal(featured?.awaySlug, "massachusetts");
});

test("after an earlier kick, featured walks to the next future kick", () => {
  const featured = selectFeaturedKick([rutgers, gt, utah], afterGtKick);
  assert.equal(featured?.homeSlug, "utah");
});

test("after Thursday FINALs, first remaining Friday kick features", () => {
  const featured = selectFeaturedKick(
    [gtFinal, illinoisFinal, emuFriday, miamiFriday],
    fridayAfternoon,
  );
  assert.equal(featured?.homeSlug, "eastern-michigan");
});

test("never features a FINAL or an in-progress kick", () => {
  assert.equal(selectFeaturedKick([dublinFinal], beforeThursday), null);
  assert.equal(isUpcomingKick(gt, afterGtKick), false);
  assert.equal(selectFeaturedKick([dublinFinal, gt], afterGtKick), null);
});

test("next-kick helper is not Ohio St–Texas while an earlier kick is still upcoming", () => {
  const featured = selectFeaturedKick([rutgersBc, osuTexas], Date.parse("2026-09-11T16:00:00.000Z"));
  assert.equal(featured?.homeSlug, "boston-college");
});

test("Week 2 Research pin helpers stay historical (Ohio State @ Texas)", () => {
  assert.equal(WEEK2_FEATURED.homeSlug, "texas");
  assert.equal(WEEK2_FEATURED.awaySlug, "ohio-state");
  const book = featuredBook(osuTexas);
  assert.equal(book?.kind, "close");
  assert.equal(book?.spread, 1.5);
  assert.equal(book?.total, "49.5");
  assert.equal(favoriteLine("Texas", "Ohio St", 1.5), "Texas −1.5");
});

test("Week 3 board featured is Syracuse @ Pittsburgh with stamped kick/TV/Vegas", () => {
  const pitt = game({
    id: WEEK3_FEATURED.id,
    week: 3,
    homeSlug: WEEK3_FEATURED.homeSlug,
    awaySlug: WEEK3_FEATURED.awaySlug,
    homeShort: "Pitt",
    awayShort: "Syracuse",
    kickoffDate: "2026-09-17",
    kickoffAt: "2026-09-17T23:30:00.000Z",
    location: "Acrisure Stadium",
    tv: "ESPN",
    vegasSpread: 10.5,
    vegasTotal: 51.5,
  });
  const wake = game({
    id: 98,
    week: 3,
    homeSlug: "wake-forest",
    awaySlug: "miami",
    homeShort: "Wake",
    awayShort: "Miami",
    kickoffDate: "2026-09-18",
    kickoffAt: "2026-09-18T23:30:00.000Z",
    location: "Allegacy Federal Credit Union Stadium",
    tv: "ESPN",
    vegasSpread: -20.5,
    vegasTotal: 55.5,
  });
  const now = Date.parse("2026-09-14T16:00:00.000Z");
  const featured = selectBoardFeaturedKick([pitt, wake], now);
  assert.equal(featured?.id, 97);
  assert.equal(featured?.homeSlug, "pittsburgh");
  assert.equal(featured?.awaySlug, "syracuse");
  assert.equal(featured?.tv, "ESPN");
  assert.equal(featuredSlateWeek(pitt), 3);
  const book = featuredBook(featured!);
  assert.equal(book?.kind, "close");
  assert.equal(book?.spread, 10.5);
  assert.equal(book?.total, "51.5");
  assert.equal(favoriteLine("Pitt", "Syracuse", book?.spread ?? 0), "Pitt −10.5");
});

test("Week 3 board featured does not invent a pin when the slate is empty", () => {
  const featured = selectBoardFeaturedKick([], Date.parse("2026-09-13T16:00:00.000Z"));
  assert.equal(featured, null);
});

test("after Pitt FINAL, earliest Friday kick is Miami @ Wake Forest, not Houston @ Tech", () => {
  const pittFinal = game({
    id: WEEK3_FEATURED.id,
    week: 3,
    homeSlug: WEEK3_FEATURED.homeSlug,
    awaySlug: WEEK3_FEATURED.awaySlug,
    homeShort: "Pitt",
    awayShort: "Syracuse",
    kickoffDate: "2026-09-17",
    kickoffAt: "2026-09-17T23:30:00.000Z",
    status: "final",
    homeScore: 27,
    awayScore: 13,
    location: "Acrisure Stadium",
    tv: "ESPN",
    vegasSpread: 10.5,
    vegasTotal: 51.5,
  });
  const wake = game({
    id: 98,
    week: 3,
    homeSlug: "wake-forest",
    awaySlug: "miami",
    homeShort: "Wake",
    awayShort: "Miami",
    kickoffDate: "2026-09-18",
    kickoffAt: "2026-09-18T23:30:00.000Z",
    location: "Allegacy Federal Credit Union Stadium",
    tv: "ESPN",
    vegasSpread: -20.5,
    vegasTotal: 55.5,
  });
  const tech = game({
    id: 99,
    week: 3,
    homeSlug: "texas-tech",
    awaySlug: "houston",
    homeShort: "Texas Tech",
    awayShort: "Houston",
    kickoffDate: "2026-09-18",
    kickoffAt: "2026-09-19T00:00:00.000Z",
    location: "Jones AT&T Stadium",
    tv: "FOX",
    vegasSpread: 7.5,
    vegasTotal: null,
  });
  const fridayAfternoon = Date.parse("2026-09-18T16:00:00.000Z");
  const featured = selectBoardFeaturedKick([pittFinal, wake, tech], fridayAfternoon);
  assert.equal(featured?.homeSlug, "wake-forest");
  assert.equal(featured?.awaySlug, "miami");
  assert.equal(isUpcomingKick(pittFinal, fridayAfternoon), false);
  const book = featuredBook(featured!);
  assert.equal(book?.kind, "close");
  assert.equal(book?.spread, -20.5);
  assert.equal(favoriteLine("Wake", "Miami", book?.spread ?? 0), "Miami −20.5");
});

test("Week 4 board featured is Liberty @ Coastal Carolina with kick/TV and LIB −2.5", () => {
  const coastal = game({
    id: 200,
    week: 4,
    homeSlug: WEEK4_FEATURED.homeSlug,
    awaySlug: WEEK4_FEATURED.awaySlug,
    homeShort: "Coastal",
    awayShort: "Liberty",
    kickoffDate: "2026-09-24",
    kickoffAt: "2026-09-24T23:30:00.000Z",
    location: "Brooks Stadium (SC)",
    tv: "ESPN",
    vegasSpread: -2.5,
    vegasTotal: 50.5,
  });
  const lsu = game({
    id: 201,
    week: 4,
    homeSlug: "lsu",
    awaySlug: "texas-am",
    homeShort: "LSU",
    awayShort: "Texas A&M",
    kickoffDate: "2026-09-26",
    kickoffAt: "2026-09-26T23:30:00.000Z",
    location: "Tiger Stadium (LA)",
    tv: "ABC",
    vegasSpread: 8.5,
    vegasTotal: 51.5,
  });
  const now = Date.parse("2026-09-18T16:00:00.000Z");
  const featured = selectBoardFeaturedKick([coastal, lsu], now);
  assert.equal(featured?.homeSlug, "coastal-carolina");
  assert.equal(featured?.awaySlug, "liberty");
  assert.equal(featured?.tv, "ESPN");
  assert.equal(featured?.kickoffAt, "2026-09-24T23:30:00.000Z");
  assert.equal(featuredSlateWeek(coastal), 4);
  const book = featuredBook(featured!);
  assert.equal(book?.kind, "close");
  assert.equal(book?.spread, -2.5);
  assert.equal(book?.total, "50.5");
  assert.equal(favoriteLine("Coastal", "Liberty", book?.spread ?? 0), "Liberty −2.5");
  assert.equal(featuredBook(lsu)?.spread, 8.5);
  assert.equal(favoriteLine("LSU", "Texas A&M", featuredBook(lsu)?.spread ?? 0), "LSU −8.5");
});

test("FINAL Liberty is not featured; earliest Friday kick is Army @ Temple", () => {
  const libertyFinal = game({
    id: 200,
    week: 4,
    status: "final",
    homeSlug: WEEK4_FEATURED.homeSlug,
    awaySlug: WEEK4_FEATURED.awaySlug,
    homeShort: "Coastal",
    awayShort: "Liberty",
    kickoffDate: "2026-09-24",
    kickoffAt: "2026-09-24T23:30:00.000Z",
    tv: "ESPN",
    vegasSpread: -2.5,
    vegasTotal: 50.5,
  });
  const army = game({
    id: 210,
    week: 4,
    homeSlug: "temple",
    awaySlug: "army",
    homeShort: "Temple",
    awayShort: "Army",
    kickoffDate: "2026-09-25",
    kickoffAt: "2026-09-25T20:00:00.000Z",
    tv: "ESPN",
    vegasSpread: -3,
    vegasTotal: 47.5,
  });
  const clemson = game({
    id: 211,
    week: 4,
    homeSlug: "california",
    awaySlug: "clemson",
    kickoffDate: "2026-09-25",
    kickoffAt: "2026-09-26T02:30:00.000Z",
    tv: "ESPN",
  });
  const stampTime = Date.parse("2026-09-25T14:23:00.000Z");
  const featured = selectBoardFeaturedKick([libertyFinal, clemson, army], stampTime);
  assert.equal(isUpcomingKick(libertyFinal, stampTime), false);
  assert.equal(featured?.homeSlug, "temple");
  assert.equal(featured?.awaySlug, "army");
  assert.equal(favoriteLine("Temple", "Army", featuredBook(featured!)?.spread ?? 0), "Army −3.0");
});

test("Week 4 board featured does not invent a pin when the slate is empty", () => {
  const featured = selectBoardFeaturedKick([], Date.parse("2026-09-18T16:00:00.000Z"));
  assert.equal(featured, null);
});

test("board featured never pins a FINAL Ohio State @ Texas", () => {
  const osuTexasFinal = game({
    ...osuTexas,
    status: "final",
    homeScore: 24,
    awayScore: 23,
  });
  const ouMichiganFinal = game({
    ...ouMichigan,
    status: "final",
    homeScore: 17,
    awayScore: 10,
  });
  const afterKick = Date.parse("2026-09-13T14:00:00.000Z");
  const featured = selectBoardFeaturedKick(
    [osuTexasFinal, ouMichiganFinal],
    afterKick,
  );
  assert.equal(featured, null);
  assert.equal(isUpcomingKick(osuTexasFinal, afterKick), false);
});

test("stamped Rutgers–BC book is BC −3.5 / 54.5", () => {
  const book = featuredBook(rutgersBc);
  assert.ok(book);
  assert.equal(book.kind, "close");
  assert.equal(book.spread, 3.5);
  assert.equal(book.total, "54.5");
  assert.equal(favoriteLine("BC", "Rutgers", 3.5), "BC −3.5");
});

test("Week 2 slate without kick times features the first non-final, no invented book", () => {
  const bc = game({
    id: 200,
    week: 2,
    homeSlug: "boston-college",
    awaySlug: "rutgers",
    kickoffDate: "2026-09-11",
    kickoffAt: null,
    location: "Alumni Stadium (Chestnut Hill, MA)",
    vegasSpread: null,
    vegasTotal: null,
  });
  const uga = game({
    id: 201,
    week: 2,
    homeSlug: "georgia",
    awaySlug: "austin-peay",
    kickoffDate: "2026-09-12",
    kickoffAt: null,
    location: "Sanford Stadium",
    vegasSpread: null,
    vegasTotal: null,
  });
  const featured = selectFeaturedKick([bc, uga], Date.parse("2026-09-08T16:00:00.000Z"));
  assert.equal(featured?.homeSlug, "boston-college");
  assert.equal(featured?.awaySlug, "rutgers");
  assert.equal(featuredSlateWeek(bc), 2);
  assert.equal(featuredBook(bc), null);
});

test("GT featured week is HASHMARK Week 1, not Week 0", () => {
  assert.equal(featuredSlateWeek(gt), 1);
  assert.equal(featuredSlateWeek({ kickoffDate: "2026-08-29", week: 1 }), 0);
});

test("unstamped GT book is the current Thursday book, not a close, and does not invent a total", () => {
  const book = featuredBook(gt);
  assert.ok(book);
  assert.equal(book.kind, "current");
  assert.equal(book.label, "Current book");
  assert.equal(book.spread, 6.5);
  assert.equal(book.total, "50.5–51");
  assert.match(book.note ?? "", /Not a close until kick/);
  assert.equal(gt.vegasSpread, null);
  assert.equal(gt.vegasTotal, null);
});

test("stamped GT close is Vegas −6.5 / 50.5, not the current-book range", () => {
  const stamped = game({
    homeSlug: "georgia-tech",
    awaySlug: "colorado",
    homeShort: "Georgia Tech",
    awayShort: "Colorado",
    vegasSpread: 6.5,
    vegasTotal: 50.5,
    status: "final",
  });
  const book = featuredBook(stamped);
  assert.ok(book);
  assert.equal(book.kind, "close");
  assert.equal(book.label, "Vegas");
  assert.equal(book.spread, 6.5);
  assert.equal(book.total, "50.5");
  assert.equal(book.note, null);
  assert.equal(favoriteLine("Georgia Tech", "Colorado", stamped.vegasSpread ?? 0), "Georgia Tech −6.5");
});

test("same-favorite spread gap vs −6.5 is the flag", () => {
  assert.equal(spreadGap(10.3, 6.5), 3.8);
  assert.equal(favoriteLine("Georgia Tech", "Colorado", 10.3), "Georgia Tech −10.3");
  assert.equal(favoriteLine("Georgia Tech", "Colorado", 6.5), "Georgia Tech −6.5");
  assert.equal(spreadGap(10.3, -6.5), null);
});

test("isNotableSpreadGap: same favorite and |gap| >= 4; spreadGap keeps the number", () => {
  assert.equal(SPREAD_GAP_MIN_PTS, 4);
  assert.equal(spreadGap(7.0, 7), 0);
  assert.equal(isNotableSpreadGap(7.0, 7), false);
  assert.equal(spreadGap(10.3, 9.1), 1.2);
  assert.equal(isNotableSpreadGap(10.3, 9.1), false);
  assert.equal(isNotableSpreadGap(10.3, 6.5), false);
  assert.equal(spreadGap(10.3, 6.0), 4.3);
  assert.equal(isNotableSpreadGap(10.3, 6.0), true);
  assert.equal(isNotableSpreadGap(11.0, 7), true);
  assert.equal(isNotableSpreadGap(-15.0, -10.5), true);
  assert.equal(isNotableSpreadGap(15.0, 10.5), true);
  assert.equal(isNotableSpreadGap(3.0, 7), true);
  assert.equal(isNotableSpreadGap(10.3, -6.5), false);
  assert.equal(isNotableSpreadGap(0, 7), false);
});

test("FCS Vegas-only rows are never featured (no invented HX)", () => {
  const famu = game({
    id: -401858213,
    week: 2,
    homeSlug: "miami",
    awaySlug: "fcs-famu",
    kickoffDate: "2026-09-10",
    kickoffAt: "2026-09-11T00:00:00.000Z",
    isFcs: true,
    hxSpreadPolicy: "vegas_only_fcs_unrated",
    vegasSpread: 59.5,
    tv: "ACCN",
  });
  const featured = selectFeaturedKick([famu, osuTexas], Date.parse("2026-09-09T16:00:00.000Z"));
  assert.equal(featured?.homeSlug, "texas");
  assert.equal(isUpcomingKick(famu, Date.parse("2026-09-09T16:00:00.000Z")), false);
});

test("Week 5 schedule pin is Pittsburgh @ Virginia Tech; home slate week is 6", () => {
  assert.equal(BOARD_WEEK, 16);
  assert.equal(FEATURED_SLATE_WEEK, 16);
  assert.equal(WEEK5_FEATURED.homeSlug, "virginia-tech");
  assert.equal(WEEK5_FEATURED.awaySlug, "pittsburgh");
  const wku = game({
    id: 301,
    week: 5,
    homeSlug: "new-mexico-state",
    awaySlug: "western-kentucky",
    kickoffDate: "2026-10-01",
    kickoffAt: "2026-10-02T00:00:00.000Z",
    tv: "CBSSN",
  });
  const pitt = game({
    id: 302,
    week: 5,
    homeSlug: WEEK5_FEATURED.homeSlug,
    awaySlug: WEEK5_FEATURED.awaySlug,
    homeShort: "Virginia Tech",
    awayShort: "Pitt",
    kickoffDate: "2026-10-02",
    kickoffAt: "2026-10-02T23:00:00.000Z",
    tv: "ESPN",
    vegasSpread: 3.5,
    vegasTotal: 52.5,
    location: "Lane Stadium",
  });
  const featured = selectWeekScopedFeatured(5, [wku, pitt]);
  assert.equal(featured?.id, 302);
  assert.equal(featured?.homeSlug, "virginia-tech");
  assert.equal(featured?.awaySlug, "pittsburgh");
  const book = featuredBook(featured!);
  assert.equal(book?.spread, 3.5);
  assert.equal(book?.total, "52.5");
  assert.equal(favoriteLine("Virginia Tech", "Pitt", book?.spread ?? 0), "Virginia Tech −3.5");
  assert.equal(selectWeekScopedFeatured(4, [wku, pitt]), null);
  assert.equal(selectWeekScopedFeatured(5, []), null);
  const board = selectBoardFeaturedKick([wku, pitt], Date.parse("2026-09-24T16:00:00.000Z"));
  assert.equal(board?.awaySlug, "western-kentucky");
});

test("Week 6 schedule pin is Iowa State @ BYU; featured slate week is 6", () => {
  assert.equal(BOARD_WEEK, 16);
  assert.equal(FEATURED_SLATE_WEEK, 16);
  assert.equal(WEEK6_FEATURED.homeSlug, "byu");
  assert.equal(WEEK6_FEATURED.awaySlug, "iowa-state");
  const usm = game({
    id: 401,
    week: 6,
    homeSlug: "troy",
    awaySlug: "southern-miss",
    kickoffDate: "2026-10-06",
    kickoffAt: "2026-10-07T00:00:00.000Z",
    tv: "ESPN2",
    vegasSpread: 10.5,
    vegasTotal: 49.5,
  });
  const byu = game({
    id: 402,
    week: 6,
    homeSlug: WEEK6_FEATURED.homeSlug,
    awaySlug: WEEK6_FEATURED.awaySlug,
    homeShort: "BYU",
    awayShort: "Iowa St",
    kickoffDate: "2026-10-09",
    kickoffAt: "2026-10-10T02:15:00.000Z",
    tv: "ESPN",
    vegasSpread: 10.5,
    vegasTotal: 48.5,
    location: "LaVell Edwards Stadium",
  });
  const featured = selectWeekScopedFeatured(6, [usm, byu]);
  assert.equal(featured?.id, 402);
  assert.equal(featured?.homeSlug, "byu");
  assert.equal(featured?.awaySlug, "iowa-state");
  const book = featuredBook(featured!);
  assert.equal(book?.spread, 10.5);
  assert.equal(book?.total, "48.5");
  assert.equal(favoriteLine("BYU", "Iowa St", book?.spread ?? 0), "BYU −10.5");
  assert.equal(selectWeekScopedFeatured(6, []), null);
  assert.equal(selectWeekScopedFeatured(7, [byu]), null);
  // Week 5 pin still works; Week 6 slate does not steal the Week 5 desk
  assert.equal(WEEK5_FEATURED.homeSlug, "virginia-tech");
});

test("home board featured for Week 6 prefers Iowa State @ BYU over Southern Miss @ Troy", () => {
  const usm = game({
    id: 401,
    week: 6,
    homeSlug: "troy",
    awaySlug: "southern-miss",
    kickoffDate: "2026-10-06",
    kickoffAt: "2026-10-07T00:00:00.000Z",
    tv: "ESPN2",
    vegasSpread: 10.5,
    vegasTotal: 49.5,
  });
  const byu = game({
    id: 402,
    week: 6,
    homeSlug: WEEK6_FEATURED.homeSlug,
    awaySlug: WEEK6_FEATURED.awaySlug,
    homeShort: "BYU",
    awayShort: "Iowa St",
    kickoffDate: "2026-10-09",
    kickoffAt: "2026-10-10T02:15:00.000Z",
    tv: "ESPN",
    vegasSpread: 10.5,
    vegasTotal: 48.5,
    location: "LaVell Edwards Stadium",
  });
  const now = Date.parse("2026-10-05T14:00:00.000Z");
  const earliest = selectFeaturedKick([usm, byu], now);
  assert.equal(earliest?.homeSlug, "troy");
  assert.equal(earliest?.awaySlug, "southern-miss");
  // Historical Week 6 pin (the home desk is Week 8 now).
  const pinned = selectWeekScopedFeatured(6, [usm, byu]);
  assert.equal(pinned?.homeSlug, "byu");
  assert.equal(pinned?.awaySlug, "iowa-state");
  assert.equal(pinned?.tv, "ESPN");
  // A Week 6 slate has no Week 8 pin, so the board falls back to the earliest upcoming kick.
  const fallback = selectBoardFeaturedKick([usm, byu], now);
  assert.equal(fallback?.homeSlug, "troy");
  assert.equal(fallback?.awaySlug, "southern-miss");
});

test("home board featured for Week 7 prefers Alabama @ Tennessee over the Tuesday opener", () => {
  const del = game({
    id: 501,
    week: 7,
    homeSlug: "middle-tennessee",
    awaySlug: "delaware",
    kickoffDate: "2026-10-13",
    kickoffAt: "2026-10-13T23:00:00.000Z",
    tv: "CBSSN",
    vegasSpread: null,
    vegasTotal: null,
  });
  const tenn = game({
    id: 502,
    week: 7,
    homeSlug: WEEK7_FEATURED.homeSlug,
    awaySlug: WEEK7_FEATURED.awaySlug,
    homeShort: "Tennessee",
    awayShort: "Alabama",
    kickoffDate: "2026-10-17",
    kickoffAt: "2026-10-17T19:30:00.000Z",
    tv: "ABC",
    vegasSpread: -6.5,
    vegasTotal: 55.5,
    location: "Neyland Stadium",
  });
  const now = Date.parse("2026-10-11T16:00:00.000Z");
  assert.equal(selectFeaturedKick([del, tenn], now)?.homeSlug, "middle-tennessee");
  // Historical Week 7 pin (the home desk is Week 9 now).
  const pinned = selectWeekScopedFeatured(7, [del, tenn]);
  assert.equal(pinned?.homeSlug, "tennessee");
  assert.equal(pinned?.awaySlug, "alabama");
  assert.equal(pinned?.tv, "ABC");
  assert.equal(favoriteLine("Tennessee", "Alabama", pinned?.vegasSpread ?? 0), "Alabama −6.5");
  // A Week 7 slate has no Week 9 pin, so the board falls back to the earliest upcoming kick.
  assert.equal(selectBoardFeaturedKick([del, tenn], now)?.homeSlug, "middle-tennessee");
  const tennFinal = game({ ...tenn, status: "final", homeScore: 1, awayScore: 0 });
  assert.equal(selectWeekScopedFeatured(7, [del, tennFinal]), null);
});

test("home board featured for Week 8 prefers Ole Miss @ Texas over the Tuesday opener", () => {
  const fiu = game({
    id: 601,
    week: 8,
    homeSlug: "fiu",
    awaySlug: "middle-tennessee",
    kickoffDate: "2026-10-20",
    kickoffAt: "2026-10-20T23:00:00.000Z",
    tv: "CBSSN",
    vegasSpread: null,
    vegasTotal: null,
  });
  const tex = game({
    id: 602,
    week: 8,
    homeSlug: WEEK8_FEATURED.homeSlug,
    awaySlug: WEEK8_FEATURED.awaySlug,
    homeShort: "Texas",
    awayShort: "Ole Miss",
    kickoffDate: "2026-10-24",
    kickoffAt: "2026-10-24T23:30:00.000Z",
    tv: "ABC",
    vegasSpread: null,
    vegasTotal: null,
    location: "Darrell K Royal-Texas Memorial Stadium",
  });
  const now = Date.parse("2026-10-18T16:00:00.000Z");
  assert.equal(selectFeaturedKick([fiu, tex], now)?.homeSlug, "fiu");
  // Historical Week 8 pin (the home desk is Week 9 now).
  const pinned = selectWeekScopedFeatured(8, [fiu, tex]);
  assert.equal(pinned?.homeSlug, "texas");
  assert.equal(pinned?.awaySlug, "ole-miss");
  assert.equal(pinned?.tv, "ABC");
  // Vegas stays blank: ESPN DraftKings and CBS Sports did not match exactly.
  assert.equal(pinned?.vegasSpread, null);
  assert.equal(pinned?.vegasTotal, null);
  // A Week 8 slate has no Week 9 pin, so the board falls back to the earliest upcoming kick.
  assert.equal(selectBoardFeaturedKick([fiu, tex], now)?.homeSlug, "fiu");
  const texFinal = game({ ...tex, status: "final", homeScore: 1, awayScore: 0 });
  assert.equal(selectWeekScopedFeatured(8, [fiu, texFinal]), null);
});

test("home board featured for Week 9 prefers Ohio State @ USC over the Tuesday opener", () => {
  const wku = game({
    id: 701,
    week: 9,
    homeSlug: "western-kentucky",
    awaySlug: "delaware",
    kickoffDate: "2026-10-27",
    kickoffAt: "2026-10-27T23:00:00.000Z",
    tv: "CBSSN",
    vegasSpread: null,
    vegasTotal: null,
  });
  const usc = game({
    id: 702,
    week: 9,
    homeSlug: WEEK9_FEATURED.homeSlug,
    awaySlug: WEEK9_FEATURED.awaySlug,
    homeShort: "USC",
    awayShort: "Ohio State",
    kickoffDate: "2026-10-31",
    kickoffAt: "2026-10-31T23:30:00.000Z",
    tv: "NBC",
    vegasSpread: null,
    vegasTotal: null,
    location: "Los Angeles Memorial Coliseum",
  });
  const now = Date.parse("2026-10-25T16:00:00.000Z");
  assert.equal(selectFeaturedKick([wku, usc], now)?.homeSlug, "western-kentucky");
  // Historical Week 9 pin (the home desk is Week 10 now).
  const pinned = selectWeekScopedFeatured(9, [wku, usc]);
  assert.equal(pinned?.homeSlug, "usc");
  assert.equal(pinned?.awaySlug, "ohio-state");
  assert.equal(pinned?.tv, "NBC");
  // Vegas stays blank: ESPN DraftKings and CBS Sports did not match exactly.
  assert.equal(pinned?.vegasSpread, null);
  assert.equal(pinned?.vegasTotal, null);
  // A Week 9 slate has no Week 11 pin, so the board falls back to the earliest upcoming kick.
  assert.equal(selectBoardFeaturedKick([wku, usc], now)?.homeSlug, "western-kentucky");
  const uscFinal = game({ ...usc, status: "final", homeScore: 1, awayScore: 0 });
  assert.equal(selectWeekScopedFeatured(9, [wku, uscFinal]), null);
});

test("home board featured for Week 10 prefers Oregon @ Ohio State over the Tuesday opener", () => {
  const akr = game({
    id: 801,
    week: 10,
    homeSlug: "akron",
    awaySlug: "ohio",
    kickoffDate: "2026-11-03",
    kickoffAt: "2026-11-04T00:00:00.000Z",
    tv: "ESPN2",
    vegasSpread: null,
    vegasTotal: null,
  });
  const osu = game({
    id: 802,
    week: 10,
    homeSlug: WEEK10_FEATURED.homeSlug,
    awaySlug: WEEK10_FEATURED.awaySlug,
    homeShort: "Ohio State",
    awayShort: "Oregon",
    kickoffDate: "2026-11-07",
    kickoffAt: "2026-11-07T20:30:00.000Z",
    tv: "CBS",
    vegasSpread: null,
    vegasTotal: null,
    location: "Ohio Stadium",
  });
  const now = Date.parse("2026-11-01T16:00:00.000Z");
  assert.equal(selectFeaturedKick([akr, osu], now)?.homeSlug, "akron");
  // Historical Week 10 pin (the home desk is Week 11 now).
  const pinned = selectWeekScopedFeatured(10, [akr, osu]);
  assert.equal(pinned?.homeSlug, "ohio-state");
  assert.equal(pinned?.awaySlug, "oregon");
  assert.equal(pinned?.tv, "CBS");
  // Vegas stays blank: ESPN DraftKings and CBS Sports did not match exactly.
  assert.equal(pinned?.vegasSpread, null);
  assert.equal(pinned?.vegasTotal, null);
  // A Week 10 slate has no Week 11 pin, so the board falls back to the earliest upcoming kick.
  assert.equal(selectBoardFeaturedKick([akr, osu], now)?.homeSlug, "akron");
  const osuFinal = game({ ...osu, status: "final", homeScore: 1, awayScore: 0 });
  assert.equal(selectWeekScopedFeatured(10, [akr, osuFinal]), null);
});

test("Week 11 schedule pin stays Michigan @ Oregon (historical); the home desk moved to Week 12", () => {
  const akr = game({
    id: 901,
    week: 11,
    homeSlug: "akron",
    awaySlug: "western-michigan",
    kickoffDate: "2026-11-10",
    kickoffAt: "2026-11-11T00:00:00.000Z",
    tv: "CBSSN",
    vegasSpread: null,
    vegasTotal: null,
  });
  const ore = game({
    id: 902,
    week: 11,
    homeSlug: WEEK11_FEATURED.homeSlug,
    awaySlug: WEEK11_FEATURED.awaySlug,
    homeShort: "Oregon",
    awayShort: "Michigan",
    kickoffDate: "2026-11-14",
    kickoffAt: "2026-11-14T20:30:00.000Z",
    tv: "FS1",
    vegasSpread: null,
    vegasTotal: null,
    location: "Autzen Stadium",
  });
  assert.equal(selectWeekScopedFeatured(11, [akr, ore])?.homeSlug, "oregon");
  assert.equal(selectWeekScopedFeatured(11, [akr, ore])?.awaySlug, "michigan");
  const oreFinal = game({ ...ore, status: "final", homeScore: 1, awayScore: 0 });
  assert.equal(selectWeekScopedFeatured(11, [akr, oreFinal]), null);
});

test("Week 12 schedule pin is LSU @ Tennessee (historical; the home desk is on Week 13)", () => {
  const wmu = game({
    id: 1201,
    week: 12,
    homeSlug: "western-michigan",
    awaySlug: "eastern-michigan",
    kickoffDate: "2026-11-17",
    kickoffAt: "2026-11-17T23:00:00.000Z",
    tv: "ESPN2",
    vegasSpread: null,
    vegasTotal: null,
  });
  const tenn = game({
    id: 1202,
    week: 12,
    homeSlug: WEEK12_FEATURED.homeSlug,
    awaySlug: WEEK12_FEATURED.awaySlug,
    homeShort: "Tennessee",
    awayShort: "LSU",
    kickoffDate: "2026-11-21",
    kickoffAt: "2026-11-21T20:30:00.000Z",
    tv: "ABC",
    vegasSpread: null,
    vegasTotal: null,
    location: "Neyland Stadium",
  });
  const now = Date.parse("2026-11-15T18:00:00.000Z");
  assert.equal(selectFeaturedKick([wmu, tenn], now)?.homeSlug, "western-michigan");
  const pinned = selectWeekScopedFeatured(12, [wmu, tenn]);
  assert.equal(pinned?.awaySlug, "lsu");
  assert.equal(pinned?.tv, "ABC");
  assert.equal(pinned?.vegasSpread, null);
  assert.equal(pinned?.vegasTotal, null);
  assert.equal(selectWeekScopedFeatured(12, [wmu, tenn])?.homeSlug, "tennessee");
  const tennFinal = game({ ...tenn, status: "final", homeScore: 1, awayScore: 0 });
  assert.equal(selectWeekScopedFeatured(12, [wmu, tennFinal]), null);
});

test("Week 13 schedule pin stays Auburn @ Alabama (historical helper); FINAL drops the pin", () => {
  const wmu = game({
    id: 1301,
    week: 13,
    homeSlug: "western-michigan",
    awaySlug: "eastern-michigan",
    kickoffDate: "2026-11-24",
    kickoffAt: "2026-11-25T00:00:00.000Z",
    tv: "ESPN2",
    vegasSpread: null,
    vegasTotal: null,
  });
  const ala = game({
    id: 1302,
    week: 13,
    homeSlug: WEEK13_FEATURED.homeSlug,
    awaySlug: WEEK13_FEATURED.awaySlug,
    homeShort: "Alabama",
    awayShort: "Auburn",
    kickoffDate: "2026-11-28",
    kickoffAt: "2026-11-29T00:30:00.000Z",
    tv: "ABC",
    vegasSpread: null,
    vegasTotal: null,
    location: "Bryant-Denny Stadium",
  });
  assert.equal(selectWeekScopedFeatured(13, [wmu, ala])?.homeSlug, "alabama");
  const alaFinal = game({ ...ala, status: "final", homeScore: 1, awayScore: 0 });
  assert.equal(selectWeekScopedFeatured(13, [wmu, alaFinal]), null);
});

test("Week 14 pin is Texas @ Georgia (SEC Championship) over the earliest title game (historical; home desk is Week 15)", () => {
  const lib = game({
    id: 1401,
    week: 14,
    homeSlug: "liberty",
    awaySlug: "jacksonville-state",
    kickoffDate: "2026-12-04",
    kickoffAt: "2026-12-04T23:00:00.000Z",
    tv: "CBSSN",
    vegasSpread: null,
    vegasTotal: null,
  });
  const uga = game({
    id: 1402,
    week: 14,
    homeSlug: WEEK14_FEATURED.homeSlug,
    awaySlug: WEEK14_FEATURED.awaySlug,
    homeShort: "Georgia",
    awayShort: "Texas",
    kickoffDate: "2026-12-05",
    kickoffAt: "2026-12-05T21:00:00.000Z",
    tv: "ABC",
    vegasSpread: null,
    vegasTotal: null,
    neutral: true,
    location: "Mercedes-Benz Stadium",
  });
  const now = Date.parse("2026-11-29T16:00:00.000Z");
  assert.equal(selectFeaturedKick([lib, uga], now)?.homeSlug, "liberty");
  const pin = selectWeekScopedFeatured(14, [lib, uga]);
  assert.equal(pin?.homeSlug, "georgia");
  assert.equal(pin?.awaySlug, "texas");
  assert.equal(pin?.tv, "ABC");
  // Vegas stays blank: no two-book exact match for Week 14.
  assert.equal(pin?.vegasSpread, null);
  assert.equal(pin?.vegasTotal, null);
  const ugaFinal = game({ ...uga, status: "final", homeScore: 1, awayScore: 0 });
  assert.equal(selectWeekScopedFeatured(14, [lib, ugaFinal]), null);
});

test("Week 15 pin is Navy @ Army (Army–Navy, CBS), historical once FINAL; home desk is Week 16", () => {
  const army = game({
    id: 1501,
    week: 15,
    homeSlug: WEEK15_FEATURED.homeSlug,
    awaySlug: WEEK15_FEATURED.awaySlug,
    homeShort: "Army",
    awayShort: "Navy",
    kickoffDate: "2026-12-12",
    kickoffAt: "2026-12-12T20:00:00.000Z",
    tv: "CBS",
    vegasSpread: null,
    vegasTotal: null,
    neutral: true,
    location: "MetLife Stadium",
  });
  const now = Date.parse("2026-12-06T16:00:00.000Z");
  const pin = selectWeekScopedFeatured(15, [army]);
  assert.equal(pin?.homeSlug, "army");
  assert.equal(pin?.awaySlug, "navy");
  assert.equal(pin?.tv, "CBS");
  assert.equal(pin?.vegasSpread, null);
  assert.equal(selectWeekScopedFeatured(15, [{ ...army, status: "final" as const }]), null);
  assert.ok(now > 0);
});

test("home board featured for Week 16 is the next bowl or CFP kick (no pin), never a FINAL", () => {
  const tulsa = game({
    id: 1601,
    week: 16,
    homeSlug: "tulsa",
    awaySlug: "kennesaw-state",
    kickoffDate: "2026-12-15",
    kickoffAt: "2026-12-15T22:30:00.000Z",
    tv: "ESPN",
    neutral: true,
  });
  const unt = game({
    id: 1602,
    week: 16,
    homeSlug: "north-texas",
    awaySlug: "buffalo",
    kickoffDate: "2026-12-15",
    kickoffAt: "2026-12-16T02:00:00.000Z",
    tv: "ESPN",
    neutral: true,
  });
  const byu = game({
    id: 1603,
    week: 16,
    homeSlug: "byu",
    awaySlug: "indiana",
    kickoffDate: "2026-12-18",
    kickoffAt: "2026-12-19T01:00:00.000Z",
    tv: "ESPN",
  });
  const now = Date.parse("2026-12-13T16:00:00.000Z");
  assert.equal(selectWeekScopedFeatured(16, [byu, unt, tulsa]), null);
  assert.equal(selectBoardFeaturedKick([byu, unt, tulsa], now)?.homeSlug, "tulsa");
  assert.equal(selectBoardFeaturedKick([byu, unt, { ...tulsa, status: "final" as const }], now)?.homeSlug, "north-texas");
  assert.equal(selectBoardFeaturedKick([byu, unt, tulsa], now)?.vegasSpread, null);
});
