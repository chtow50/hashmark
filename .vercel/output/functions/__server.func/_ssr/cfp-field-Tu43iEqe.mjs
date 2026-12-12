import { a as fcsStubsForTeam, i as fcsStubIsFinal } from "./fcs-stubs-oKXCG3GJ.mjs";
import { t as sim_free_hx2026_8_default } from "./sim_free_hx2026_8-C-J5MeZK.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/cfp-field-Tu43iEqe.js
var week14_tape_2026_default = {
	meta: {
		"as_of": "2026-12-06 CT",
		"week": 14,
		"season": 2026,
		"scope": "FBS–FBS only",
		"n_games": 10,
		"su": "8/10",
		"su_pct": 80,
		"closer_n": 0,
		"hx_closer": "0/0",
		"hx_closer_pct": null,
		"vegas_closer": "0/0",
		"closer_ties": 0,
		"hx_closer_of_slate": "0/10",
		"closer_note": "Closer is HX vs the stamped Vegas close, graded only where a close is stamped: 0 of 10 cards. All 10 Week 14 title-game cards stayed blank (CFBD listed DraftKings only, no Bovada, so no exact two-book match; migration 0119). Same definition as Weeks 8–13.",
		"ats_hx": "0/0",
		"ats_hx_pct": null,
		"ats_note": "Re-derived: HX side vs stamped Vegas close; HX = Vegas and pushes excluded (n=0).",
		"mae_hx": 7.6,
		"mae_vegas": null,
		"mae_note": "MAE HX over all 10 cards; no Vegas closes stamped.",
		"brier": .202,
		"season_note": "Arithmetic: Week 13 tape W1–W13 rollup (524/737 SU, 163/388 closer) plus this week (SU 8/10, closer 0/0). Not a fresh W1–W13 audit.",
		"sources": {
			"finals": "ESPN scoreboard STATUS_FINAL (migrations 0125–0126); 10/10 scores match ESPN",
			"grade": "HX 2026.8 pregame board: lock_home_hx / lock_away_hx stamped when each FINAL landed (0127), through the HX spread map (quadratic, HFA 60 Elo, 0 neutral); Vegas blank (0119)",
			"hx_ranks": "Board ranks entering the week (HX 2026.8 refit 0123; not retuned by this tape)",
			"method_check": "Same grader as the published Week 13 tape"
		},
		"coverage_notes": [
			"All 10 FBS–FBS Week 14 conference championship games are ESPN STATUS_FINAL (0125–0126). Army–Navy (Week 15) is not yet played. SWAC Championship (FCS) and Celebration Bowl are not rowed.",
			"Vegas: 0 Week 14 cards carry a stamped close. This tape does not add or rewrite lines.",
			"HX lines are the pregame HX 2026.8 locks; the tape is not a retune.",
			"Closer 0/0. SU 80.0%. Soft-cal FLAG remains.",
			"Season 532/747 is arithmetic, not a fresh audit."
		],
		"headline_flags": {
			"closer_below_45": false,
			"su_below_70": false,
			"n_su_misses": 2,
			"n_winner_flip_hits": 0,
			"n_winner_flip_misses": 0
		},
		"season_w1_w14_su": "71.2%",
		"season_w1_w14_closer": "42.0%",
		"season_w1_w14_su_frac": "532/747",
		"season_w1_w14_closer_frac": "163/388"
	},
	su_misses: [{
		"matchup": "Jacksonville State@Liberty",
		"hx_fav": "Liberty",
		"hx_spread_display": "Liberty -13.3",
		"vegas_details": null,
		"final": "Jacksonville State 20–Liberty 17",
		"closer": null,
		"winner_flip": false,
		"espn_event_id": "401869535"
	}, {
		"matchup": "Wake Forest@Miami",
		"hx_fav": "Miami",
		"hx_spread_display": "Miami -2.8",
		"vegas_details": null,
		"final": "Wake Forest 34–Miami 31",
		"closer": null,
		"winner_flip": false,
		"espn_event_id": "401858318"
	}],
	winner_flip_hits: [],
	winner_flip_misses: [],
	games: [
		{
			"espn_event_id": "401869535",
			"kick_ct": "2026-12-04 17:00",
			"tv": "CBSSN",
			"away": "Jacksonville State",
			"home": "Liberty",
			"away_slug": "jacksonville-state",
			"home_slug": "liberty",
			"score_away": 20,
			"score_home": 17,
			"ot": false,
			"closer": null,
			"su_hit": false,
			"hx_fav": "Liberty",
			"hx_spread_display": "Liberty -13.3",
			"vegas_details": null,
			"home_hx_rank": 38,
			"away_hx_rank": 89,
			"flags": []
		},
		{
			"espn_event_id": "401869546",
			"kick_ct": "2026-12-04 18:00",
			"tv": "ESPN",
			"away": "Louisiana Tech",
			"home": "Georgia Southern",
			"away_slug": "louisiana-tech",
			"home_slug": "georgia-southern",
			"score_away": 17,
			"score_home": 41,
			"ot": false,
			"closer": null,
			"su_hit": true,
			"hx_fav": "Georgia Southern",
			"hx_spread_display": "Georgia Southern -4.9",
			"vegas_details": null,
			"home_hx_rank": 53,
			"away_hx_rank": 60,
			"flags": []
		},
		{
			"espn_event_id": "401869533",
			"kick_ct": "2026-12-04 19:00",
			"tv": "ABC",
			"away": "Texas Tech",
			"home": "Utah",
			"away_slug": "texas-tech",
			"home_slug": "utah",
			"score_away": 33,
			"score_home": 34,
			"ot": false,
			"closer": null,
			"su_hit": true,
			"hx_fav": "Utah",
			"hx_spread_display": "Utah -2.5",
			"vegas_details": null,
			"home_hx_rank": 6,
			"away_hx_rank": 12,
			"flags": []
		},
		{
			"espn_event_id": "401869542",
			"kick_ct": "2026-12-04 19:00",
			"tv": "CBS",
			"away": "San Diego State",
			"home": "Boise State",
			"away_slug": "san-diego-state",
			"home_slug": "boise-state",
			"score_away": 17,
			"score_home": 28,
			"ot": false,
			"closer": null,
			"su_hit": true,
			"hx_fav": "Boise State",
			"hx_spread_display": "Boise State -17.5",
			"vegas_details": null,
			"home_hx_rank": 25,
			"away_hx_rank": 86,
			"flags": []
		},
		{
			"espn_event_id": "401874049",
			"kick_ct": "2026-12-04 20:00",
			"tv": "FOX",
			"away": "North Dakota State",
			"home": "New Mexico",
			"away_slug": "north-dakota-state",
			"home_slug": "new-mexico",
			"score_away": 27,
			"score_home": 30,
			"ot": false,
			"closer": null,
			"su_hit": true,
			"hx_fav": "New Mexico",
			"hx_spread_display": "New Mexico -6.5",
			"vegas_details": null,
			"home_hx_rank": 50,
			"away_hx_rank": 64,
			"flags": []
		},
		{
			"espn_event_id": "401858318",
			"kick_ct": "2026-12-05 11:00",
			"tv": "ABC",
			"away": "Wake Forest",
			"home": "Miami",
			"away_slug": "wake-forest",
			"home_slug": "miami",
			"score_away": 34,
			"score_home": 31,
			"ot": false,
			"closer": null,
			"su_hit": false,
			"hx_fav": "Miami",
			"hx_spread_display": "Miami -2.8",
			"vegas_details": null,
			"home_hx_rank": 7,
			"away_hx_rank": 14,
			"flags": []
		},
		{
			"espn_event_id": "401869536",
			"kick_ct": "2026-12-05 11:00",
			"tv": "ESPN",
			"away": "Toledo",
			"home": "Buffalo",
			"away_slug": "toledo",
			"home_slug": "buffalo",
			"score_away": 17,
			"score_home": 16,
			"ot": false,
			"closer": null,
			"su_hit": true,
			"hx_fav": "Toledo",
			"hx_spread_display": "Toledo -3.2",
			"vegas_details": null,
			"home_hx_rank": 91,
			"away_hx_rank": 70,
			"flags": []
		},
		{
			"espn_event_id": "401869545",
			"kick_ct": "2026-12-05 15:00",
			"tv": "ABC",
			"away": "Texas",
			"home": "Georgia",
			"away_slug": "texas",
			"home_slug": "georgia",
			"score_away": 17,
			"score_home": 34,
			"ot": false,
			"closer": null,
			"su_hit": true,
			"hx_fav": "Georgia",
			"hx_spread_display": "Georgia -5.3",
			"vegas_details": null,
			"home_hx_rank": 1,
			"away_hx_rank": 2,
			"flags": []
		},
		{
			"espn_event_id": "401869532",
			"kick_ct": "2026-12-05 19:00",
			"tv": "ABC",
			"away": "North Texas",
			"home": "UTSA",
			"away_slug": "north-texas",
			"home_slug": "utsa",
			"score_away": 38,
			"score_home": 39,
			"ot": false,
			"closer": null,
			"su_hit": true,
			"hx_fav": "UTSA",
			"hx_spread_display": "UTSA -4.7",
			"vegas_details": null,
			"home_hx_rank": 56,
			"away_hx_rank": 62,
			"flags": []
		},
		{
			"espn_event_id": "401869534",
			"kick_ct": "2026-12-05 19:00",
			"tv": "FOX",
			"away": "Indiana",
			"home": "UCLA",
			"away_slug": "indiana",
			"home_slug": "ucla",
			"score_away": 31,
			"score_home": 21,
			"ot": false,
			"closer": null,
			"su_hit": true,
			"hx_fav": "Indiana",
			"hx_spread_display": "Indiana -3.9",
			"vegas_details": null,
			"home_hx_rank": 24,
			"away_hx_rank": 13,
			"flags": []
		}
	]
};
var week14_tape_top25_closer_2026_default = {
	meta: {
		"as_of": "2026-12-06 CT",
		"week": 14,
		"season": 2026,
		"universe": "FBS–FBS with at least one team in the HX Top 25 entering the week (HX 2026.8 hx_rank <= 25)",
		"n_games": 5,
		"closer_n": 0,
		"hx_closer": "0/0",
		"hx_closer_pct": null,
		"su": "4/5",
		"su_pct": 80,
		"vegas_closer_n": 0,
		"closer_ties": 0,
		"full_slate_closer": "0/0 (0%) on Vegas-lined cards",
		"source_tape": "data/week14_tape_2026.json",
		"rank_source": "HX 2026.8 board ranks entering Week 14 (not retuned)",
		"peer_note": "Week 4 Top 25 rule applied to the 10 ESPN FINALs and HX 2026.8 ranks. Closer graded only on cards with a stamped Vegas close (0 of 5). Public headline is the full slate."
	},
	games: [
		{
			"espn_event_id": "401869533",
			"kick_ct": "2026-12-04 19:00",
			"matchup": "Texas Tech @ Utah",
			"away": "Texas Tech",
			"home": "Utah",
			"home_hx_rank": 6,
			"away_hx_rank": 12,
			"hx_spread_display": "Utah -2.5",
			"vegas_details": null,
			"final": "33–34",
			"score_away": 33,
			"score_home": 34,
			"closer": null,
			"su_hit": true
		},
		{
			"espn_event_id": "401869542",
			"kick_ct": "2026-12-04 19:00",
			"matchup": "San Diego State @ Boise State",
			"away": "San Diego State",
			"home": "Boise State",
			"home_hx_rank": 25,
			"away_hx_rank": 86,
			"hx_spread_display": "Boise State -17.5",
			"vegas_details": null,
			"final": "17–28",
			"score_away": 17,
			"score_home": 28,
			"closer": null,
			"su_hit": true
		},
		{
			"espn_event_id": "401858318",
			"kick_ct": "2026-12-05 11:00",
			"matchup": "Wake Forest @ Miami",
			"away": "Wake Forest",
			"home": "Miami",
			"home_hx_rank": 7,
			"away_hx_rank": 14,
			"hx_spread_display": "Miami -2.8",
			"vegas_details": null,
			"final": "34–31",
			"score_away": 34,
			"score_home": 31,
			"closer": null,
			"su_hit": false
		},
		{
			"espn_event_id": "401869545",
			"kick_ct": "2026-12-05 15:00",
			"matchup": "Texas @ Georgia",
			"away": "Texas",
			"home": "Georgia",
			"home_hx_rank": 1,
			"away_hx_rank": 2,
			"hx_spread_display": "Georgia -5.3",
			"vegas_details": null,
			"final": "17–34",
			"score_away": 17,
			"score_home": 34,
			"closer": null,
			"su_hit": true
		},
		{
			"espn_event_id": "401869534",
			"kick_ct": "2026-12-05 19:00",
			"matchup": "Indiana @ UCLA",
			"away": "Indiana",
			"home": "UCLA",
			"home_hx_rank": 24,
			"away_hx_rank": 13,
			"hx_spread_display": "Indiana -3.9",
			"vegas_details": null,
			"final": "31–21",
			"score_away": 31,
			"score_home": 21,
			"closer": null,
			"su_hit": true
		}
	]
};
var week10_ap_top25_2026_default = {
	product: "AP Top 25 stamp pack",
	poll: "AP",
	season: 2026,
	poll_week: 10,
	as_of: "2026-11-01",
	as_of_label: "Week 10 AP · Nov. 1",
	source: "https://site.api.espn.com/apis/site/v2/sports/football/college-football/rankings (AP Top 25 Week 10, 2026-11-01)",
	source_secondary: "https://www.ncaa.com/rankings/football/fbs/associated-press (Week 10, through games Oct. 31) — 25/25 ranks, records and points match ESPN",
	ties: [],
	chrome: {
		"replace": "Week 9 AP (Oct. 25) / AP_STAMP week:9",
		"set": {
			"week": 10,
			"asOf": "Nov. 1",
			"label": "Week 10 AP",
			"columnHint": "W10 stamp",
			"lede": "HX is Week 11. AP is the last stamped poll (Week 10, Nov. 1)."
		}
	},
	scope: "AP ranks + chrome only — no HX retune",
	dropped: [
		{
			"school": "SMU",
			"slug": "smu",
			"previous_rank": 19
		},
		{
			"school": "Northwestern",
			"slug": "northwestern",
			"previous_rank": 20
		},
		{
			"school": "Oklahoma State",
			"slug": "oklahoma-state",
			"previous_rank": 24
		},
		{
			"school": "Wisconsin",
			"slug": "wisconsin",
			"previous_rank": 25
		}
	],
	teams: [
		{
			"rank": 1,
			"school": "Miami (FL)",
			"slug": "miami",
			"record": "8-0",
			"previous_rank": 1,
			"first_place_votes": 62,
			"points": 1740
		},
		{
			"rank": 2,
			"school": "Georgia",
			"slug": "georgia",
			"record": "7-1",
			"previous_rank": 3,
			"first_place_votes": 7,
			"points": 1648
		},
		{
			"rank": 3,
			"school": "Utah",
			"slug": "utah",
			"record": "8-0",
			"previous_rank": 6,
			"first_place_votes": 1,
			"points": 1540
		},
		{
			"rank": 4,
			"school": "Notre Dame",
			"slug": "notre-dame",
			"record": "7-1",
			"previous_rank": 5,
			"first_place_votes": 0,
			"points": 1476
		},
		{
			"rank": 5,
			"school": "UCLA",
			"slug": "ucla",
			"record": "8-0",
			"previous_rank": 7,
			"first_place_votes": 0,
			"points": 1473
		},
		{
			"rank": 6,
			"school": "Indiana",
			"slug": "indiana",
			"record": "8-1",
			"previous_rank": 4,
			"first_place_votes": 0,
			"points": 1446
		},
		{
			"rank": 7,
			"school": "BYU",
			"slug": "byu",
			"record": "7-1",
			"previous_rank": 8,
			"first_place_votes": 0,
			"points": 1358
		},
		{
			"rank": 8,
			"school": "Kentucky",
			"slug": "kentucky",
			"record": "7-1",
			"previous_rank": 9,
			"first_place_votes": 0,
			"points": 1253
		},
		{
			"rank": 9,
			"school": "Alabama",
			"slug": "alabama",
			"record": "6-2",
			"previous_rank": 10,
			"first_place_votes": 0,
			"points": 1107
		},
		{
			"rank": 10,
			"school": "Texas",
			"slug": "texas",
			"record": "6-2",
			"previous_rank": 11,
			"first_place_votes": 0,
			"points": 1057
		},
		{
			"rank": 11,
			"school": "Ohio State",
			"slug": "ohio-state",
			"record": "6-2",
			"previous_rank": 2,
			"first_place_votes": 0,
			"points": 1049
		},
		{
			"rank": 12,
			"school": "Ole Miss",
			"slug": "ole-miss",
			"record": "6-2",
			"previous_rank": 12,
			"first_place_votes": 0,
			"points": 953
		},
		{
			"rank": 13,
			"school": "Texas Tech",
			"slug": "texas-tech",
			"record": "7-1",
			"previous_rank": 13,
			"first_place_votes": 0,
			"points": 931
		},
		{
			"rank": 14,
			"school": "Wake Forest",
			"slug": "wake-forest",
			"record": "7-1",
			"previous_rank": 14,
			"first_place_votes": 0,
			"points": 898
		},
		{
			"rank": 15,
			"school": "LSU",
			"slug": "lsu",
			"record": "6-2",
			"previous_rank": 15,
			"first_place_votes": 0,
			"points": 814
		},
		{
			"rank": 16,
			"school": "Tennessee",
			"slug": "tennessee",
			"record": "6-2",
			"previous_rank": 16,
			"first_place_votes": 0,
			"points": 719
		},
		{
			"rank": 17,
			"school": "Houston",
			"slug": "houston",
			"record": "6-2",
			"previous_rank": 18,
			"first_place_votes": 0,
			"points": 590
		},
		{
			"rank": 18,
			"school": "USC",
			"slug": "usc",
			"record": "7-2",
			"previous_rank": 0,
			"first_place_votes": 0,
			"points": 539
		},
		{
			"rank": 19,
			"school": "Missouri",
			"slug": "missouri",
			"record": "6-2",
			"previous_rank": 23,
			"first_place_votes": 0,
			"points": 475
		},
		{
			"rank": 20,
			"school": "Boise State",
			"slug": "boise-state",
			"record": "7-1",
			"previous_rank": 20,
			"first_place_votes": 0,
			"points": 451
		},
		{
			"rank": 21,
			"school": "Iowa",
			"slug": "iowa",
			"record": "6-2",
			"previous_rank": 0,
			"first_place_votes": 0,
			"points": 401
		},
		{
			"rank": 22,
			"school": "New Mexico",
			"slug": "new-mexico",
			"record": "7-1",
			"previous_rank": 0,
			"first_place_votes": 0,
			"points": 179
		},
		{
			"rank": 23,
			"school": "South Carolina",
			"slug": "south-carolina",
			"record": "5-3",
			"previous_rank": 0,
			"first_place_votes": 0,
			"points": 163
		},
		{
			"rank": 24,
			"school": "Arizona",
			"slug": "arizona",
			"record": "6-2",
			"previous_rank": 22,
			"first_place_votes": 0,
			"points": 154
		},
		{
			"rank": 25,
			"school": "Florida",
			"slug": "florida",
			"record": "5-3",
			"previous_rank": 17,
			"first_place_votes": 0,
			"points": 94
		}
	]
};
/**
* Truth-pack loaders. Numbers come from the AMD / Research JSON payloads —
* do not invent deltas, tape rates, or make/title splits.
*
*   data/week10_hx_vs_ap_gaps_2026.json
*   data/week1_accountability_pack_2026.json
*   data/week2_tape_2026.json
*   data/week2_tape_top25_closer_2026.json
*   data/week3_tape_2026.json
*   data/week3_tape_top25_closer_2026.json
*   data/week4_tape_2026.json
*   data/week4_tape_top25_closer_2026.json
*   data/week5_tape_2026.json
*   data/week5_tape_top25_closer_2026.json
*   data/week6_tape_2026.json
*   data/week6_tape_top25_closer_2026.json
*   data/week7_tape_2026.json
*   data/week7_tape_top25_closer_2026.json
*   data/week8_tape_2026.json
*   data/week8_tape_top25_closer_2026.json
*   data/week9_tape_2026.json
*   data/week9_tape_top25_closer_2026.json
*   data/week10_tape_2026.json
*   data/week10_tape_top25_closer_2026.json
*   data/week11_tape_2026.json
*   data/week11_tape_top25_closer_2026.json
*   data/week12_tape_2026.json
*   data/week12_tape_top25_closer_2026.json
*   data/week13_tape_2026.json
*   data/week13_tape_top25_closer_2026.json
*   data/week14_tape_2026.json
*   data/week14_tape_top25_closer_2026.json
*   data/sim_free_hx2026_8.json — free export of sim_10k_2026_hx2026_8.json
*     (make_field, proj_wins, conf_title; no win_title). Generated by scripts/generate-sim-free.mjs. The full sim
*     (with win_title) is server/test only: ./sim-full.server.ts. Never import the
*     full file here — this module is bundled into the public client JS.
*
* (Header sits on the first retained statement so it survives tree-shaking in the SSR bundle.)
*/
var sim10k = sim_free_hx2026_8_default;
/**
* Desk flags on the Week 10 ballot (Nov. 1). Rule: the Week 9 flags still on
* the ballot carry (Kentucky, Wake Forest, Houston, BYU). Northwestern and
* Oklahoma State dropped out, so those slots go to the AP debuts with the
* largest |delta|: New Mexico (AP 22 vs HX 98, −76) and South Carolina
* (AP 23 vs HX 27, −4). UCLA (−40) / Boise State (−27) lead the |delta|
* sort after these.
*/
var DISAGREE_HIGHLIGHT_NAMES = [
	"Kentucky",
	"Wake Forest",
	"New Mexico",
	"Houston",
	"South Carolina",
	"BYU"
];
/** "Iowa -2.3" → home-perspective HX margin (positive = home favored). Null if unparsable. */
function hxHomeMarginFromDisplay(g) {
	const m = g.hx_spread_display?.match(/^(.*\S)\s+-(\d+(?:\.\d+)?)$/);
	if (!m) return null;
	const pts = Number(m[2]);
	if (m[1] === g.home) return pts;
	if (m[1] === g.away) return -pts;
	return null;
}
/** HX MAE over the cards that carry a Vegas close (closer graded), from published lines. */
function hxMaeOnLinedCards(games) {
	let n = 0;
	let ae = 0;
	for (const g of games) {
		if (g.closer == null || g.score_home == null || g.score_away == null) continue;
		const hx = hxHomeMarginFromDisplay(g);
		if (hx == null) return null;
		n++;
		ae += Math.abs(hx - (g.score_home - g.score_away));
	}
	return n ? {
		n,
		mae_hx: Math.round(ae / n * 100) / 100
	} : null;
}
var week14TapePack = week14_tape_2026_default;
var week14Top25Pack = week14_tape_top25_closer_2026_default;
new Map(week10_ap_top25_2026_default.teams.flatMap((t) => {
	const names = [t.school];
	if (t.slug === "usc") names.push("USC");
	if (t.slug === "miami") names.push("Miami");
	if (t.slug === "ole-miss") names.push("Ole Miss");
	return names.map((n) => [n, t.slug]);
}));
/** Current HX 10k draws (scripts/hx-sim-10k.mjs). Stamp from meta.hx_stamp when present. */
var SIM_10K_AS_OF = sim10k.meta.as_of;
var SIM_10K_HX_STAMP = sim10k.meta.hx_stamp ?? "HX 2026.8";
`${SIM_10K_HX_STAMP}${SIM_10K_AS_OF}`;
new Set(DISAGREE_HIGHLIGHT_NAMES);
function isOdTerm(term) {
	return /^O\/D\b/.test(term);
}
/** Display term for movers — pack stores "O/D EPA"; chrome is O/D. */
function odTermLabel(term) {
	return isOdTerm(term) ? "O/D" : term;
}
function asciiLineToDisplay(line) {
	return line.replace(/ -/g, " −").replace(/^-/g, "−");
}
function pctFromLabeled(raw) {
	return Number.parseFloat(raw.replace("%", ""));
}
function flagId(matchup, result) {
	return `${matchup.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}-winner-flip-${result.toLowerCase()}`;
}
/** Week 14 tape (HX 2026.8 pregame vs ESPN FINALs). Closer is on the Vegas-lined cards only. Headline numbers only from the file. */
function week14Tape() {
	const m = week14TapePack.meta;
	return {
		n: m.n_games,
		su: m.su,
		su_pct: m.su_pct,
		hx_closer: m.hx_closer,
		hx_closer_pct: m.hx_closer_pct,
		closer_flag: m.headline_flags.closer_below_45,
		closer_flag_rule: "<45%",
		vegas_closer: m.vegas_closer,
		hx_ats: m.ats_hx,
		hx_ats_pct: m.ats_hx_pct,
		mae_hx: m.mae_hx,
		mae_vegas: m.mae_vegas,
		brier: m.brier,
		lined: (() => {
			const l = hxMaeOnLinedCards(week14TapePack.games);
			return l && l.n === m.closer_n ? {
				...l,
				mae_vegas: m.mae_vegas
			} : void 0;
		})(),
		source: `week14_tape_2026 · FBS–FBS n=${m.n_games} · closer on ${m.closer_n} Vegas-lined cards · HX 2026.8 pregame · ESPN FINALs`
	};
}
function week14SeasonTape() {
	const m = week14TapePack.meta;
	return {
		label: "W1–W14",
		weeks: [
			1,
			2,
			3,
			4,
			5,
			6,
			7,
			8,
			9,
			10,
			11,
			12,
			13,
			14
		],
		su: m.season_w1_w14_su_frac,
		su_pct: pctFromLabeled(m.season_w1_w14_su),
		hx_closer: m.season_w1_w14_closer_frac,
		hx_closer_pct: pctFromLabeled(m.season_w1_w14_closer),
		note: "Week 1–13 arithmetic: Week 13 rollup plus week14_tape_2026 (closer on Vegas-lined cards). Not a fresh W1–W13 audit."
	};
}
function week14BoardFlags() {
	const byEspn = new Map(week14TapePack.games.map((g) => [g.espn_event_id, g]));
	return [...week14TapePack.winner_flip_hits.map((row) => ({
		result: "HIT",
		row
	})), ...week14TapePack.winner_flip_misses.map((row) => ({
		result: "MISS",
		row
	}))].map(({ result, row }) => {
		const game = byEspn.get(row.espn_event_id);
		return {
			id: flagId(row.matchup, result),
			label: `${row.matchup} winner-flip`,
			result,
			matchup: row.matchup,
			espn_event_id: row.espn_event_id,
			hx: asciiLineToDisplay(row.hx),
			vegas: asciiLineToDisplay(row.vegas),
			final: row.final,
			away_score: game?.score_away ?? 0,
			home_score: game?.score_home ?? 0
		};
	});
}
function week14Top25Tape() {
	const m = week14Top25Pack.meta;
	const vegasN = week14Top25Pack.games.filter((g) => g.closer === "vegas").length;
	return {
		n: m.n_games,
		su: m.su,
		su_pct: m.su_pct,
		hx_closer: m.hx_closer,
		hx_closer_pct: m.hx_closer_pct,
		vegas_closer: `${vegasN}/${m.closer_n}`,
		source: `week14_tape_top25_closer_2026 · HX Top 25 involvement n=${m.n_games} · closer on ${m.closer_n} Vegas-lined cards · HX 2026.8 pregame ranks · ESPN FINALs`
	};
}
function simTeamBySlug(slug) {
	return sim10k.teams.find((t) => t.slug === slug);
}
/**
* Live "Where HX disagrees" rows: last stamped AP rank vs the current HX rank,
* straight off the board rows (HX refits weekly, so the static gaps file goes stale).
* delta = ap − hx (negative = HX colder than the ballot). Largest |delta| first.
*/
function liveDisagreementRows(teams) {
	return teams.filter((t) => t.apRank != null).map((t) => ({
		name: t.name,
		ap: t.apRank,
		hx: t.hxRank,
		hx_rating: t.hxRating,
		delta: t.apRank - t.hxRank,
		slug: t.slug,
		shortName: t.shortName,
		colorPrimary: t.colorPrimary,
		highlight: false
	})).sort((a, b) => Math.abs(b.delta) - Math.abs(a.delta) || a.ap - b.ap);
}
function toScheduleRow(teamSlug, g) {
	const homeIs = g.homeSlug === teamSlug;
	const oppSlug = homeIs ? g.awaySlug : g.homeSlug;
	const oppName = homeIs ? g.awayName : g.homeName;
	const oppColor = homeIs ? g.awayColor : g.homeColor;
	return {
		key: `fbs-${g.id}`,
		week: g.week,
		kickoffDate: g.kickoffDate,
		opponentLabel: oppName,
		opponentSlug: oppSlug,
		opponentColor: oppColor,
		home: homeIs,
		neutral: g.neutral,
		location: g.location,
		status: g.status,
		homeScore: g.homeScore,
		awayScore: g.awayScore,
		isFcs: false,
		game: g
	};
}
/** Map preseason playoff_odds (logistic make-field curve) until AMD draws land. */
function make12FromTeam(team) {
	const hasLegacy = Number.isFinite(team.playoffOdds);
	return {
		makeField: hasLegacy ? team.playoffOdds : null,
		winTitle: null,
		makeFieldSource: hasLegacy ? "legacy-playoff-odds" : "pending",
		winTitleSource: "pending"
	};
}
/**
* Map one HX 2026.7 10k-draw row to Make 12 odds. Falls back to the legacy
* logistic make-field if the row is missing. Never treat make_field as a title.
*
* Client code never passes `winTitle` — this module is bundled into the public
* JS, so it must not read any title field off a row. Only the server-only full
* loader (./sim-full.server.ts) supplies it. No title → "pack-only".
*/
function make12FromSimRow(row, team, winTitle = null) {
	if (row) {
		const hasTitle = winTitle != null && Number.isFinite(winTitle);
		return {
			makeField: row.make_field,
			winTitle: hasTitle ? winTitle : null,
			makeFieldSource: "amd-draws",
			winTitleSource: hasTitle ? "amd-draws" : "pack-only"
		};
	}
	return team ? make12FromTeam(team) : {
		makeField: null,
		winTitle: null,
		makeFieldSource: "pending",
		winTitleSource: "pending"
	};
}
/**
* Free-surface projection of Make 12: make-field stays public, win_title is
* Edge Pack / paid only (AMD + Research rule). The number is dropped, not hidden.
*/
function make12FreeView(odds) {
	return {
		makeField: odds.makeField,
		makeFieldSource: odds.makeFieldSource,
		winTitle: null,
		winTitleSource: odds.winTitleSource === "amd-draws" ? "pack-only" : odds.winTitleSource
	};
}
/**
* Free board / rankings / free team page Make 12 — reads the free sim export
* (data/sim_free_hx2026_8.json), which has no win_title at all, so nothing
* title-shaped can reach the client bundle. The full sim with win_title is
* server/test only: ./sim-full.server.ts (make12FromSimFull).
*/
function make12FreeFromSim(slug, team) {
	return make12FreeView(make12FromSimRow(simTeamBySlug(slug), team));
}
function toFcsStubRow(stub, i) {
	return {
		key: `fcs-${stub.teamSlug}-${stub.kickoffDate}-${i}`,
		week: stub.week,
		kickoffDate: stub.kickoffDate,
		opponentLabel: stub.opponentLabel,
		opponentSlug: null,
		opponentColor: null,
		home: stub.home,
		neutral: false,
		location: null,
		status: stub.status,
		homeScore: stub.homeScore,
		awayScore: stub.awayScore,
		isFcs: true,
		game: null,
		kickoffAt: stub.kickoffAt ?? null,
		tv: stub.tv ?? null,
		vegasSpread: stub.vegasSpread ?? null,
		homeShort: stub.homeShort ?? null,
		awayShort: stub.awayShort ?? null,
		hxSpreadPolicy: stub.hxSpreadPolicy,
		live: stub.live
	};
}
function buildRemainingSchedule(teamSlug, games, stubs = fcsStubsForTeam(teamSlug)) {
	const fbsRows = games.filter((g) => g.status !== "final").map((g) => toScheduleRow(teamSlug, g));
	const fcsRows = stubs.filter((stub) => !fcsStubIsFinal(stub)).map((stub, i) => toFcsStubRow(stub, i));
	return [...fbsRows, ...fcsRows].sort((a, b) => {
		if (a.kickoffDate !== b.kickoffDate) return a.kickoffDate < b.kickoffDate ? -1 : 1;
		if (a.week !== b.week) return a.week - b.week;
		return a.opponentLabel.localeCompare(b.opponentLabel);
	});
}
/** Full FBS season slate for a team hub — played and unplayed. */
function buildSeasonSchedule(teamSlug, games) {
	return games.map((g) => toScheduleRow(teamSlug, g));
}
var pack = {
	product: "CFP committee rankings stamp (final, Selection Sunday)",
	poll: "CFP",
	season: 2026,
	release: "2026-12-06",
	as_of_label: "Final CFP rankings · Dec. 6",
	source: "https://site.api.espn.com/apis/site/v2/sports/football/college-football/rankings (Playoff Committee Rankings + College Football Playoff Seedings, 2026-12-06)",
	source_secondary: "NCAA.com /rankings/football/fbs/college-football-playoff cross-check (25/25 ranks and records; through games Dec. 5)",
	scope: "Committee top 25 and the 12-team field. Not a HASHMARK number; HX is the only rating.",
	teams: [
		{
			"rank": 1,
			"school": "Georgia",
			"slug": "georgia",
			"record": "12-1"
		},
		{
			"rank": 2,
			"school": "Utah",
			"slug": "utah",
			"record": "13-0"
		},
		{
			"rank": 3,
			"school": "Notre Dame",
			"slug": "notre-dame",
			"record": "11-1"
		},
		{
			"rank": 4,
			"school": "Wake Forest",
			"slug": "wake-forest",
			"record": "12-1"
		},
		{
			"rank": 5,
			"school": "Texas",
			"slug": "texas",
			"record": "10-3"
		},
		{
			"rank": 6,
			"school": "Tennessee",
			"slug": "tennessee",
			"record": "10-2"
		},
		{
			"rank": 7,
			"school": "Miami",
			"slug": "miami",
			"record": "11-2"
		},
		{
			"rank": 8,
			"school": "BYU",
			"slug": "byu",
			"record": "10-2"
		},
		{
			"rank": 9,
			"school": "Indiana",
			"slug": "indiana",
			"record": "11-2"
		},
		{
			"rank": 10,
			"school": "Texas Tech",
			"slug": "texas-tech",
			"record": "11-2"
		},
		{
			"rank": 11,
			"school": "Iowa",
			"slug": "iowa",
			"record": "10-2"
		},
		{
			"rank": 12,
			"school": "USC",
			"slug": "usc",
			"record": "9-3"
		},
		{
			"rank": 13,
			"school": "Alabama",
			"slug": "alabama",
			"record": "9-3"
		},
		{
			"rank": 14,
			"school": "Oklahoma",
			"slug": "oklahoma",
			"record": "8-4"
		},
		{
			"rank": 15,
			"school": "UCLA",
			"slug": "ucla",
			"record": "10-3"
		},
		{
			"rank": 16,
			"school": "Arizona",
			"slug": "arizona",
			"record": "9-3"
		},
		{
			"rank": 17,
			"school": "Oregon",
			"slug": "oregon",
			"record": "8-4"
		},
		{
			"rank": 18,
			"school": "Houston",
			"slug": "houston",
			"record": "9-3"
		},
		{
			"rank": 19,
			"school": "Florida",
			"slug": "florida",
			"record": "8-4"
		},
		{
			"rank": 20,
			"school": "Ohio State",
			"slug": "ohio-state",
			"record": "8-4"
		},
		{
			"rank": 21,
			"school": "Ole Miss",
			"slug": "ole-miss",
			"record": "8-4"
		},
		{
			"rank": 22,
			"school": "Washington",
			"slug": "washington",
			"record": "8-4"
		},
		{
			"rank": 23,
			"school": "Auburn",
			"slug": "auburn",
			"record": "8-4"
		},
		{
			"rank": 24,
			"school": "Kentucky",
			"slug": "kentucky",
			"record": "8-4"
		},
		{
			"rank": 25,
			"school": "Wisconsin",
			"slug": "wisconsin",
			"record": "8-4"
		}
	],
	field: [
		{
			"seed": 1,
			"school": "Georgia",
			"slug": "georgia",
			"record": "12-1",
			"bye": true
		},
		{
			"seed": 2,
			"school": "Utah",
			"slug": "utah",
			"record": "13-0",
			"bye": true
		},
		{
			"seed": 3,
			"school": "Notre Dame",
			"slug": "notre-dame",
			"record": "11-1",
			"bye": true
		},
		{
			"seed": 4,
			"school": "Wake Forest",
			"slug": "wake-forest",
			"record": "12-1",
			"bye": true
		},
		{
			"seed": 5,
			"school": "Texas",
			"slug": "texas",
			"record": "10-3",
			"bye": false
		},
		{
			"seed": 6,
			"school": "Tennessee",
			"slug": "tennessee",
			"record": "10-2",
			"bye": false
		},
		{
			"seed": 7,
			"school": "Miami",
			"slug": "miami",
			"record": "11-2",
			"bye": false
		},
		{
			"seed": 8,
			"school": "BYU",
			"slug": "byu",
			"record": "10-2",
			"bye": false
		},
		{
			"seed": 9,
			"school": "Indiana",
			"slug": "indiana",
			"record": "11-2",
			"bye": false
		},
		{
			"seed": 10,
			"school": "Texas Tech",
			"slug": "texas-tech",
			"record": "11-2",
			"bye": false
		},
		{
			"seed": 11,
			"school": "Iowa",
			"slug": "iowa",
			"record": "10-2",
			"bye": false
		},
		{
			"seed": 12,
			"school": "Boise State",
			"slug": "boise-state",
			"record": "11-2",
			"bye": false
		}
	],
	first_round: [
		{
			"espn_id": "401874295",
			"kickoff_ct": "2026-12-18 19:00",
			"tv": "ESPN",
			"venue": "LaVell Edwards Stadium",
			"home_slug": "byu",
			"home_seed": 8,
			"away_slug": "indiana",
			"away_seed": 9
		},
		{
			"espn_id": "401874296",
			"kickoff_ct": "2026-12-19 11:00",
			"tv": "ABC/ESPN",
			"venue": "Neyland Stadium",
			"home_slug": "tennessee",
			"home_seed": 6,
			"away_slug": "iowa",
			"away_seed": 11
		},
		{
			"espn_id": "401874297",
			"kickoff_ct": "2026-12-19 14:30",
			"tv": "TNT",
			"venue": "DKR-Texas Memorial Stadium",
			"home_slug": "texas",
			"home_seed": 5,
			"away_slug": "boise-state",
			"away_seed": 12
		},
		{
			"espn_id": "401874298",
			"kickoff_ct": "2026-12-19 18:30",
			"tv": "TNT",
			"venue": "Hard Rock Stadium",
			"home_slug": "miami",
			"home_seed": 7,
			"away_slug": "texas-tech",
			"away_seed": 10
		}
	],
	later_rounds: [
		{
			"espn_id": "401874299",
			"name": "College Football Playoff Quarterfinal at the Vrbo Fiesta Bowl",
			"kickoff_ct": "2026-12-30 18:30",
			"tv": "TNT",
			"venue": "State Farm Stadium",
			"known_team": "Utah"
		},
		{
			"espn_id": "401874320",
			"name": "College Football Playoff Quarterfinal at the Goodyear Cotton Bowl Classic",
			"kickoff_ct": "2027-01-01 11:00",
			"tv": "TNT",
			"venue": "AT&T Stadium",
			"known_team": "Notre Dame"
		},
		{
			"espn_id": "401874342",
			"name": "College Football Playoff Quarterfinal at the Chick-fil-A Peach Bowl",
			"kickoff_ct": "2027-01-01 15:00",
			"tv": "ABC/ESPN",
			"venue": "Mercedes-Benz Stadium",
			"known_team": "Georgia"
		},
		{
			"espn_id": "401874321",
			"name": "College Football Playoff Quarterfinal at the Rose Bowl Presented by Prudential",
			"kickoff_ct": "2027-01-01 19:00",
			"tv": "ESPN",
			"venue": "Rose Bowl",
			"known_team": "Wake Forest"
		},
		{
			"espn_id": "401874300",
			"name": "College Football Playoff Semifinal at the Capital One Orange Bowl",
			"kickoff_ct": "2027-01-14 18:30",
			"tv": "TNT",
			"venue": "Hard Rock Stadium",
			"known_team": null
		},
		{
			"espn_id": "401874301",
			"name": "College Football Playoff Semifinal at the Allstate Sugar Bowl",
			"kickoff_ct": "2027-01-15 18:30",
			"tv": "ABC/ESPN",
			"venue": "Caesars Superdome",
			"known_team": null
		},
		{
			"espn_id": "401874322",
			"name": "College Football Playoff National Championship Presented by AT&T",
			"kickoff_ct": "2027-01-25 18:30",
			"tv": "ABC/ESPN",
			"venue": "Allegiant Stadium",
			"known_team": null
		}
	]
};
var CFP_FIELD = pack.field;
/** True once the committee has released the 12 seeds. */
var CFP_FIELD_SET = CFP_FIELD.length === 12;
pack.release;
var SEED = new Map(CFP_FIELD.map((t) => [t.slug, t.seed]));
function cfpSeed(slug) {
	return SEED.get(slug) ?? null;
}
/** "In · #1 · bye" / "In · #9" / "Out"; null while the field is not set (callers fall back to Make 12). */
function cfpFieldLabel(slug) {
	if (!CFP_FIELD_SET) return null;
	const seed = cfpSeed(slug);
	if (seed == null) return "Out";
	return seed <= 4 ? `In · #${seed} · bye` : `In · #${seed}`;
}
/** Sort value for a "CFP field" column: in-field teams by seed (higher = better seed), everyone else 0. */
function cfpFieldSortValue(slug) {
	const seed = cfpSeed(slug);
	return seed == null ? 0 : 100 - seed;
}
//#endregion
export { buildSeasonSchedule as a, liveDisagreementRows as c, week14BoardFlags as d, week14SeasonTape as f, buildRemainingSchedule as i, make12FreeFromSim as l, week14Top25Tape as m, CFP_FIELD_SET as n, cfpFieldLabel as o, week14Tape as p, SIM_10K_HX_STAMP as r, cfpFieldSortValue as s, CFP_FIELD as t, odTermLabel as u };
