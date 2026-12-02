import { i as fcsStubsForTeam, r as fcsStubIsFinal } from "./fcs-stubs-EhAXIu6R.mjs";
import { r as sim_free_hx2026_8_default } from "./sim_free_hx2026_8-DuD_G439.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/season-sim-BP0g-jbJ.js
var week13_tape_2026_default = {
	meta: {
		"as_of": "2026-11-29 9:57 AM CT",
		"week": 13,
		"season": 2026,
		"scope": "FBS–FBS only",
		"n_games": 65,
		"su": "50/65",
		"su_pct": 76.9,
		"closer_n": 0,
		"hx_closer": "0/0",
		"hx_closer_pct": null,
		"vegas_closer": "0/0",
		"closer_ties": 0,
		"hx_closer_of_slate": "0/65",
		"closer_note": "Closer is HX vs the stamped Vegas close (smaller |line − home margin|), so it is graded only where a Vegas close is stamped: 0 of 65 cards. 65 Week 13 cards stayed blank (CFBD listed DraftKings only, no Bovada, so no exact two-book match; migration 0111). Same definition as Weeks 8–12 (closer on Vegas-lined cards only). Raw grader count over the full slate is 0/65.",
		"ats_hx": "0/0",
		"ats_hx_pct": null,
		"ats_note": "Re-derived: HX side vs stamped Vegas close; HX = Vegas and pushes excluded (n=0).",
		"mae_hx": 11.3,
		"mae_vegas": null,
		"mae_note": "MAE HX over all 65 cards; MAE Vegas over the 0 cards with a stamped close.",
		"brier": .183,
		"season_w1_w13_su": "71.1%",
		"season_w1_w13_closer": "42.0%",
		"season_w1_w13_su_frac": "524/737",
		"season_w1_w13_closer_frac": "163/388",
		"season_note": "Arithmetic: Week 12 tape W1–W12 rollup (474/672 SU, 163/388 closer) plus this week (SU 50/65, closer 0/0 on Vegas-lined cards). Not a fresh W1–W12 audit.",
		"sources": {
			"finals": "ESPN scoreboard/game pages STATUS_FINAL (migrations 0113–0117); 65/65 scores match ESPN",
			"grade": "HX 2026.8 pregame board: lock_home_hx / lock_away_hx stamped when each FINAL landed, through the HX spread map (quadratic, HFA 60 Elo, 0 neutral); Vegas = stamped closes on games.vegas_* (0111: all Week 13 lines blank)",
			"hx_ranks": "Board ranks entering the week (HX 2026.8 refit 0110; not retuned by this tape)",
			"method_check": "Same grader as the published Week 12 tape; ratings are the pregame locks, not the post-refit board"
		},
		"coverage_notes": [
			"All 65 FBS–FBS Week 13 games are ESPN STATUS_FINAL. Finals stamped in 0113–0117. There were no FBS–FCS cards in Week 13. Four ESPN Week 13 cards between teams that had already met this season (Boise State @ Colorado State, San Diego State @ Washington State, Texas State @ Utah State, Oregon State @ Fresno State) have no row in the games table and are not graded.",
			"Vegas: 0 Week 13 cards carry a stamped close (CFBD DraftKings-only; no two-book match). This tape does not add or rewrite lines.",
			"HX lines on the ledger are the pregame HX 2026.8 locks. The tape is not a retune; the weekly refit runs after it.",
			"Closer 0/0 on the Vegas-lined cards. SU 76.9% is at or above 70%. Soft-cal FLAG remains.",
			"Season 524/737 is arithmetic, not a fresh audit of Weeks 1-12."
		],
		"headline_flags": {
			"closer_below_45": false,
			"su_below_70": false,
			"n_su_misses": 15,
			"n_winner_flip_hits": 0,
			"n_winner_flip_misses": 0
		}
	},
	su_misses: [
		{
			"matchup": "Oklahoma@Missouri",
			"hx_fav": "Missouri",
			"hx_spread_display": "Missouri -5.3",
			"vegas_details": null,
			"final": "Oklahoma 34–Missouri 31",
			"closer": null,
			"winner_flip": false,
			"espn_event_id": "401856763"
		},
		{
			"matchup": "SMU@Stanford",
			"hx_fav": "SMU",
			"hx_spread_display": "SMU -3.0",
			"vegas_details": null,
			"final": "SMU 34–Stanford 35",
			"closer": null,
			"winner_flip": false,
			"espn_event_id": "401858316"
		},
		{
			"matchup": "USC@UCLA",
			"hx_fav": "UCLA",
			"hx_spread_display": "UCLA -6.2",
			"vegas_details": null,
			"final": "USC 45–UCLA 10",
			"closer": null,
			"winner_flip": false,
			"espn_event_id": "401858543"
		},
		{
			"matchup": "Washington@Oregon",
			"hx_fav": "Oregon",
			"hx_spread_display": "Oregon -14.0",
			"vegas_details": null,
			"final": "Washington 33–Oregon 27 OT",
			"closer": null,
			"winner_flip": false,
			"espn_event_id": "401858541"
		},
		{
			"matchup": "Louisville@Kentucky",
			"hx_fav": "Louisville",
			"hx_spread_display": "Louisville -1.6",
			"vegas_details": null,
			"final": "Louisville 21–Kentucky 24",
			"closer": null,
			"winner_flip": false,
			"espn_event_id": "401856761"
		},
		{
			"matchup": "Auburn@Alabama",
			"hx_fav": "Alabama",
			"hx_spread_display": "Alabama -17.1",
			"vegas_details": null,
			"final": "Auburn 30–Alabama 23",
			"closer": null,
			"winner_flip": false,
			"espn_event_id": "401856757"
		},
		{
			"matchup": "Virginia@Virginia Tech",
			"hx_fav": "Virginia Tech",
			"hx_spread_display": "Virginia Tech -1.7",
			"vegas_details": null,
			"final": "Virginia 37–Virginia Tech 13",
			"closer": null,
			"winner_flip": false,
			"espn_event_id": "401858317"
		},
		{
			"matchup": "Pittsburgh@California",
			"hx_fav": "Pittsburgh",
			"hx_spread_display": "Pittsburgh -6.5",
			"vegas_details": null,
			"final": "Pittsburgh 17–California 41",
			"closer": null,
			"winner_flip": false,
			"espn_event_id": "401858315"
		},
		{
			"matchup": "Southern Miss@Old Dominion",
			"hx_fav": "Old Dominion",
			"hx_spread_display": "Old Dominion -5.0",
			"vegas_details": null,
			"final": "Southern Miss 27–Old Dominion 10",
			"closer": null,
			"winner_flip": false,
			"espn_event_id": "401871103"
		},
		{
			"matchup": "Jacksonville State@Delaware",
			"hx_fav": "Delaware",
			"hx_spread_display": "Delaware -2.8",
			"vegas_details": null,
			"final": "Jacksonville State 28–Delaware 14",
			"closer": null,
			"winner_flip": false,
			"espn_event_id": "401871062"
		},
		{
			"matchup": "Miami (OH)@Western Michigan",
			"hx_fav": "Western Michigan",
			"hx_spread_display": "Western Michigan -8.7",
			"vegas_details": null,
			"final": "Miami (OH) 28–Western Michigan 24",
			"closer": null,
			"winner_flip": false,
			"espn_event_id": "401866471"
		},
		{
			"matchup": "Florida Atlantic@East Carolina",
			"hx_fav": "East Carolina",
			"hx_spread_display": "East Carolina -2.4",
			"vegas_details": null,
			"final": "Florida Atlantic 42–East Carolina 16",
			"closer": null,
			"winner_flip": false,
			"espn_event_id": "401862837"
		},
		{
			"matchup": "Temple@Memphis",
			"hx_fav": "Memphis",
			"hx_spread_display": "Memphis -22.6",
			"vegas_details": null,
			"final": "Temple 35–Memphis 31",
			"closer": null,
			"winner_flip": false,
			"espn_event_id": "401862838"
		},
		{
			"matchup": "Kennesaw State@Western Kentucky",
			"hx_fav": "Western Kentucky",
			"hx_spread_display": "Western Kentucky -2.8",
			"vegas_details": null,
			"final": "Kennesaw State 35–Western Kentucky 31",
			"closer": null,
			"winner_flip": false,
			"espn_event_id": "401870804"
		},
		{
			"matchup": "Massachusetts@Bowling Green",
			"hx_fav": "Bowling Green",
			"hx_spread_display": "Bowling Green -7.5",
			"vegas_details": null,
			"final": "Massachusetts 16–Bowling Green 13",
			"closer": null,
			"winner_flip": false,
			"espn_event_id": "401866475"
		}
	],
	winner_flip_hits: [],
	winner_flip_misses: [],
	games: [
		{
			"espn_event_id": "401866470",
			"kick_ct": "2026-11-24 18:00",
			"tv": "ESPN+",
			"away": "Kent State",
			"home": "Eastern Michigan",
			"away_slug": "kent-state",
			"home_slug": "eastern-michigan",
			"score_away": 12,
			"score_home": 17,
			"ot": false,
			"closer": null,
			"su_hit": true,
			"hx_fav": "Eastern Michigan",
			"hx_spread_display": "Eastern Michigan -7.1",
			"vegas_details": null,
			"home_hx_rank": 125,
			"away_hx_rank": 133,
			"flags": []
		},
		{
			"espn_event_id": "401866471",
			"kick_ct": "2026-11-24 18:00",
			"tv": "ESPN2",
			"away": "Miami (OH)",
			"home": "Western Michigan",
			"away_slug": "miami-oh",
			"home_slug": "western-michigan",
			"score_away": 28,
			"score_home": 24,
			"ot": false,
			"closer": null,
			"su_hit": false,
			"hx_fav": "Western Michigan",
			"hx_spread_display": "Western Michigan -8.7",
			"vegas_details": null,
			"home_hx_rank": 69,
			"away_hx_rank": 96,
			"flags": []
		},
		{
			"espn_event_id": "401856879",
			"kick_ct": "2026-11-26 19:00",
			"tv": "ESPN",
			"away": "TCU",
			"home": "Texas Tech",
			"away_slug": "tcu",
			"home_slug": "texas-tech",
			"score_away": 27,
			"score_home": 48,
			"ot": false,
			"closer": null,
			"su_hit": true,
			"hx_fav": "Texas Tech",
			"hx_spread_display": "Texas Tech -13.7",
			"vegas_details": null,
			"home_hx_rank": 12,
			"away_hx_rank": 45,
			"flags": []
		},
		{
			"espn_event_id": "401856762",
			"kick_ct": "2026-11-27 11:00",
			"tv": "ABC",
			"away": "Mississippi State",
			"home": "Ole Miss",
			"away_slug": "mississippi-state",
			"home_slug": "ole-miss",
			"score_away": 17,
			"score_home": 41,
			"ot": false,
			"closer": null,
			"su_hit": true,
			"hx_fav": "Ole Miss",
			"hx_spread_display": "Ole Miss -17.3",
			"vegas_details": null,
			"home_hx_rank": 11,
			"away_hx_rank": 53,
			"flags": []
		},
		{
			"espn_event_id": "401862840",
			"kick_ct": "2026-11-27 11:00",
			"tv": "ESPN",
			"away": "Tulsa",
			"home": "UTSA",
			"away_slug": "tulsa",
			"home_slug": "utsa",
			"score_away": 22,
			"score_home": 28,
			"ot": false,
			"closer": null,
			"su_hit": true,
			"hx_fav": "UTSA",
			"hx_spread_display": "UTSA -5.7",
			"vegas_details": null,
			"home_hx_rank": 61,
			"away_hx_rank": 73,
			"flags": []
		},
		{
			"espn_event_id": "401866472",
			"kick_ct": "2026-11-27 11:00",
			"tv": "CBSSN",
			"away": "Buffalo",
			"home": "Akron",
			"away_slug": "buffalo",
			"home_slug": "akron",
			"score_away": 17,
			"score_home": 9,
			"ot": false,
			"closer": null,
			"su_hit": true,
			"hx_fav": "Buffalo",
			"hx_spread_display": "Buffalo -10.8",
			"vegas_details": null,
			"home_hx_rank": 136,
			"away_hx_rank": 90,
			"flags": []
		},
		{
			"espn_event_id": "401866473",
			"kick_ct": "2026-11-27 11:00",
			"tv": "ESPNU",
			"away": "Toledo",
			"home": "Ohio",
			"away_slug": "toledo",
			"home_slug": "ohio",
			"score_away": 34,
			"score_home": 31,
			"ot": false,
			"closer": null,
			"su_hit": true,
			"hx_fav": "Toledo",
			"hx_spread_display": "Toledo -0.9",
			"vegas_details": null,
			"home_hx_rank": 95,
			"away_hx_rank": 74,
			"flags": []
		},
		{
			"espn_event_id": "401858536",
			"kick_ct": "2026-11-27 11:08",
			"tv": "CBS",
			"away": "Nebraska",
			"home": "Iowa",
			"away_slug": "nebraska",
			"home_slug": "iowa",
			"score_away": 7,
			"score_home": 31,
			"ot": false,
			"closer": null,
			"su_hit": true,
			"hx_fav": "Iowa",
			"hx_spread_display": "Iowa -5.6",
			"vegas_details": null,
			"home_hx_rank": 16,
			"away_hx_rank": 21,
			"flags": []
		},
		{
			"espn_event_id": "401869930",
			"kick_ct": "2026-11-27 14:00",
			"tv": "ESPN+",
			"away": "App State",
			"home": "South Alabama",
			"away_slug": "app-state",
			"home_slug": "south-alabama",
			"score_away": 13,
			"score_home": 20,
			"ot": false,
			"closer": null,
			"su_hit": true,
			"hx_fav": "South Alabama",
			"hx_spread_display": "South Alabama -6.0",
			"vegas_details": null,
			"home_hx_rank": 99,
			"away_hx_rank": 114,
			"flags": []
		},
		{
			"espn_event_id": "401856759",
			"kick_ct": "2026-11-27 14:30",
			"tv": "ABC",
			"away": "Florida",
			"home": "Florida State",
			"away_slug": "florida",
			"home_slug": "florida-state",
			"score_away": 26,
			"score_home": 10,
			"ot": false,
			"closer": null,
			"su_hit": true,
			"hx_fav": "Florida",
			"hx_spread_display": "Florida -3.5",
			"vegas_details": null,
			"home_hx_rank": 52,
			"away_hx_rank": 23,
			"flags": []
		},
		{
			"espn_event_id": "401862838",
			"kick_ct": "2026-11-27 14:30",
			"tv": "ESPN",
			"away": "Temple",
			"home": "Memphis",
			"away_slug": "temple",
			"home_slug": "memphis",
			"score_away": 35,
			"score_home": 31,
			"ot": false,
			"closer": null,
			"su_hit": false,
			"hx_fav": "Memphis",
			"hx_spread_display": "Memphis -22.6",
			"vegas_details": null,
			"home_hx_rank": 48,
			"away_hx_rank": 127,
			"flags": []
		},
		{
			"espn_event_id": "401864549",
			"kick_ct": "2026-11-27 14:30",
			"tv": "CBSSN",
			"away": "North Dakota State",
			"home": "San José State",
			"away_slug": "north-dakota-state",
			"home_slug": "san-jose-state",
			"score_away": 38,
			"score_home": 31,
			"ot": false,
			"closer": null,
			"su_hit": true,
			"hx_fav": "North Dakota State",
			"hx_spread_display": "North Dakota State -6.3",
			"vegas_details": null,
			"home_hx_rank": 118,
			"away_hx_rank": 67,
			"flags": []
		},
		{
			"espn_event_id": "401864546",
			"kick_ct": "2026-11-27 15:30",
			"tv": "CW",
			"away": "Air Force",
			"home": "New Mexico",
			"away_slug": "air-force",
			"home_slug": "new-mexico",
			"score_away": 19,
			"score_home": 42,
			"ot": false,
			"closer": null,
			"su_hit": true,
			"hx_fav": "New Mexico",
			"hx_spread_display": "New Mexico -11.2",
			"vegas_details": null,
			"home_hx_rank": 51,
			"away_hx_rank": 92,
			"flags": []
		},
		{
			"espn_event_id": "401856756",
			"kick_ct": "2026-11-27 18:30",
			"tv": "ABC",
			"away": "Texas",
			"home": "Texas A&M",
			"away_slug": "texas",
			"home_slug": "texas-am",
			"score_away": 16,
			"score_home": 6,
			"ot": false,
			"closer": null,
			"su_hit": true,
			"hx_fav": "Texas",
			"hx_spread_display": "Texas -7.6",
			"vegas_details": null,
			"home_hx_rank": 30,
			"away_hx_rank": 3,
			"flags": []
		},
		{
			"espn_event_id": "401858544",
			"kick_ct": "2026-11-27 18:30",
			"tv": "NBC",
			"away": "Minnesota",
			"home": "Wisconsin",
			"away_slug": "minnesota",
			"home_slug": "wisconsin",
			"score_away": 5,
			"score_home": 28,
			"ot": false,
			"closer": null,
			"su_hit": true,
			"hx_fav": "Wisconsin",
			"hx_spread_display": "Wisconsin -11.4",
			"vegas_details": null,
			"home_hx_rank": 29,
			"away_hx_rank": 65,
			"flags": []
		},
		{
			"espn_event_id": "401856880",
			"kick_ct": "2026-11-27 20:00",
			"tv": "Fox",
			"away": "West Virginia",
			"home": "Utah",
			"away_slug": "west-virginia",
			"home_slug": "utah",
			"score_away": 28,
			"score_home": 52,
			"ot": false,
			"closer": null,
			"su_hit": true,
			"hx_fav": "Utah",
			"hx_spread_display": "Utah -25.6",
			"vegas_details": null,
			"home_hx_rank": 7,
			"away_hx_rank": 77,
			"flags": []
		},
		{
			"espn_event_id": "401856761",
			"kick_ct": "2026-11-28 11:00",
			"tv": "ESPN2",
			"away": "Louisville",
			"home": "Kentucky",
			"away_slug": "louisville",
			"home_slug": "kentucky",
			"score_away": 21,
			"score_home": 24,
			"ot": false,
			"closer": null,
			"su_hit": false,
			"hx_fav": "Louisville",
			"hx_spread_display": "Louisville -1.6",
			"vegas_details": null,
			"home_hx_rank": 34,
			"away_hx_rank": 15,
			"flags": []
		},
		{
			"espn_event_id": "401858311",
			"kick_ct": "2026-11-28 11:00",
			"tv": "ESPN",
			"away": "Boston College",
			"home": "Miami",
			"away_slug": "boston-college",
			"home_slug": "miami",
			"score_away": 11,
			"score_home": 45,
			"ot": false,
			"closer": null,
			"su_hit": true,
			"hx_fav": "Miami",
			"hx_spread_display": "Miami -28.1",
			"vegas_details": null,
			"home_hx_rank": 6,
			"away_hx_rank": 83,
			"flags": []
		},
		{
			"espn_event_id": "401858313",
			"kick_ct": "2026-11-28 11:00",
			"tv": "ACC Network",
			"away": "NC State",
			"home": "North Carolina",
			"away_slug": "nc-state",
			"home_slug": "north-carolina",
			"score_away": 6,
			"score_home": 35,
			"ot": false,
			"closer": null,
			"su_hit": true,
			"hx_fav": "North Carolina",
			"hx_spread_display": "North Carolina -7.6",
			"vegas_details": null,
			"home_hx_rank": 46,
			"away_hx_rank": 66,
			"flags": []
		},
		{
			"espn_event_id": "401858314",
			"kick_ct": "2026-11-28 11:00",
			"tv": "ABC",
			"away": "Notre Dame",
			"home": "Syracuse",
			"away_slug": "notre-dame",
			"home_slug": "syracuse",
			"score_away": 52,
			"score_home": 17,
			"ot": false,
			"closer": null,
			"su_hit": true,
			"hx_fav": "Notre Dame",
			"hx_spread_display": "Notre Dame -18.7",
			"vegas_details": null,
			"home_hx_rank": 80,
			"away_hx_rank": 4,
			"flags": []
		},
		{
			"espn_event_id": "401858540",
			"kick_ct": "2026-11-28 11:00",
			"tv": "Fox",
			"away": "Michigan",
			"home": "Ohio State",
			"away_slug": "michigan",
			"home_slug": "ohio-state",
			"score_away": 0,
			"score_home": 45,
			"ot": false,
			"closer": null,
			"su_hit": true,
			"hx_fav": "Ohio State",
			"hx_spread_display": "Ohio State -15.3",
			"vegas_details": null,
			"home_hx_rank": 10,
			"away_hx_rank": 43,
			"flags": []
		},
		{
			"espn_event_id": "401861969",
			"kick_ct": "2026-11-28 11:00",
			"tv": "FS1",
			"away": "UConn",
			"home": "Wyoming",
			"away_slug": "uconn",
			"home_slug": "wyoming",
			"score_away": 17,
			"score_home": 10,
			"ot": false,
			"closer": null,
			"su_hit": true,
			"hx_fav": "UConn",
			"hx_spread_display": "UConn -0.6",
			"vegas_details": null,
			"home_hx_rank": 107,
			"away_hx_rank": 87,
			"flags": []
		},
		{
			"espn_event_id": "401862842",
			"kick_ct": "2026-11-28 11:00",
			"tv": "ESPN+",
			"away": "Navy",
			"home": "Charlotte",
			"away_slug": "navy",
			"home_slug": "charlotte",
			"score_away": 28,
			"score_home": 26,
			"ot": false,
			"closer": null,
			"su_hit": true,
			"hx_fav": "Navy",
			"hx_spread_display": "Navy -5.6",
			"vegas_details": null,
			"home_hx_rank": 131,
			"away_hx_rank": 102,
			"flags": []
		},
		{
			"espn_event_id": "401866474",
			"kick_ct": "2026-11-28 11:00",
			"tv": "CBSSN",
			"away": "Central Michigan",
			"home": "Ball State",
			"away_slug": "central-michigan",
			"home_slug": "ball-state",
			"score_away": 17,
			"score_home": 10,
			"ot": false,
			"closer": null,
			"su_hit": true,
			"hx_fav": "Central Michigan",
			"hx_spread_display": "Central Michigan -3.0",
			"vegas_details": null,
			"home_hx_rank": 128,
			"away_hx_rank": 106,
			"flags": []
		},
		{
			"espn_event_id": "401869954",
			"kick_ct": "2026-11-28 11:00",
			"tv": "ESPNU",
			"away": "Louisiana Tech",
			"home": "Georgia Southern",
			"away_slug": "louisiana-tech",
			"home_slug": "georgia-southern",
			"score_away": 3,
			"score_home": 41,
			"ot": false,
			"closer": null,
			"su_hit": true,
			"hx_fav": "Georgia Southern",
			"hx_spread_display": "Georgia Southern -2.0",
			"vegas_details": null,
			"home_hx_rank": 64,
			"away_hx_rank": 55,
			"flags": []
		},
		{
			"espn_event_id": "401858537",
			"kick_ct": "2026-11-28 11:30",
			"tv": "BTN",
			"away": "Illinois",
			"home": "Northwestern",
			"away_slug": "illinois",
			"home_slug": "northwestern",
			"score_away": 17,
			"score_home": 31,
			"ot": false,
			"closer": null,
			"su_hit": true,
			"hx_fav": "Northwestern",
			"hx_spread_display": "Northwestern -7.5",
			"vegas_details": null,
			"home_hx_rank": 26,
			"away_hx_rank": 42,
			"flags": []
		},
		{
			"espn_event_id": "401856758",
			"kick_ct": "2026-11-28 11:45",
			"tv": "SEC Network",
			"away": "LSU",
			"home": "Arkansas",
			"away_slug": "lsu",
			"home_slug": "arkansas",
			"score_away": 25,
			"score_home": 10,
			"ot": false,
			"closer": null,
			"su_hit": true,
			"hx_fav": "LSU",
			"hx_spread_display": "LSU -8.5",
			"vegas_details": null,
			"home_hx_rank": 44,
			"away_hx_rank": 8,
			"flags": []
		},
		{
			"espn_event_id": "401862837",
			"kick_ct": "2026-11-28 12:00",
			"tv": "ESPN+",
			"away": "Florida Atlantic",
			"home": "East Carolina",
			"away_slug": "florida-atlantic",
			"home_slug": "east-carolina",
			"score_away": 42,
			"score_home": 16,
			"ot": false,
			"closer": null,
			"su_hit": false,
			"hx_fav": "East Carolina",
			"hx_spread_display": "East Carolina -2.4",
			"vegas_details": null,
			"home_hx_rank": 93,
			"away_hx_rank": 89,
			"flags": []
		},
		{
			"espn_event_id": "401870804",
			"kick_ct": "2026-11-28 12:00",
			"tv": "ESPN+",
			"away": "Kennesaw State",
			"home": "Western Kentucky",
			"away_slug": "kennesaw-state",
			"home_slug": "western-kentucky",
			"score_away": 35,
			"score_home": 31,
			"ot": false,
			"closer": null,
			"su_hit": false,
			"hx_fav": "Western Kentucky",
			"hx_spread_display": "Western Kentucky -2.8",
			"vegas_details": null,
			"home_hx_rank": 112,
			"away_hx_rank": 109,
			"flags": []
		},
		{
			"espn_event_id": "401871102",
			"kick_ct": "2026-11-28 12:00",
			"tv": "ESPN+",
			"away": "Marshall",
			"home": "UL Monroe",
			"away_slug": "marshall",
			"home_slug": "ul-monroe",
			"score_away": 27,
			"score_home": 17,
			"ot": false,
			"closer": null,
			"su_hit": true,
			"hx_fav": "Marshall",
			"hx_spread_display": "Marshall -3.9",
			"vegas_details": null,
			"home_hx_rank": 132,
			"away_hx_rank": 110,
			"flags": []
		},
		{
			"espn_event_id": "401871103",
			"kick_ct": "2026-11-28 12:00",
			"tv": "ESPN+",
			"away": "Southern Miss",
			"home": "Old Dominion",
			"away_slug": "southern-miss",
			"home_slug": "old-dominion",
			"score_away": 27,
			"score_home": 10,
			"ot": false,
			"closer": null,
			"su_hit": false,
			"hx_fav": "Old Dominion",
			"hx_spread_display": "Old Dominion -5.0",
			"vegas_details": null,
			"home_hx_rank": 124,
			"away_hx_rank": 126,
			"flags": []
		},
		{
			"espn_event_id": "401856875",
			"kick_ct": "2026-11-28 13:00",
			"tv": "TNT",
			"away": "UCF",
			"home": "Colorado",
			"away_slug": "ucf",
			"home_slug": "colorado",
			"score_away": 28,
			"score_home": 47,
			"ot": false,
			"closer": null,
			"su_hit": true,
			"hx_fav": "Colorado",
			"hx_spread_display": "Colorado -0.4",
			"vegas_details": null,
			"home_hx_rank": 79,
			"away_hx_rank": 60,
			"flags": []
		},
		{
			"espn_event_id": "401856878",
			"kick_ct": "2026-11-28 13:00",
			"tv": "ESPN+",
			"away": "Kansas State",
			"home": "Iowa State",
			"away_slug": "kansas-state",
			"home_slug": "iowa-state",
			"score_away": 20,
			"score_home": 38,
			"ot": false,
			"closer": null,
			"su_hit": true,
			"hx_fav": "Iowa State",
			"hx_spread_display": "Iowa State -5.7",
			"vegas_details": null,
			"home_hx_rank": 54,
			"away_hx_rank": 71,
			"flags": []
		},
		{
			"espn_event_id": "401862841",
			"kick_ct": "2026-11-28 13:00",
			"tv": "ESPN+",
			"away": "Army",
			"home": "Rice",
			"away_slug": "army",
			"home_slug": "rice",
			"score_away": 35,
			"score_home": 17,
			"ot": false,
			"closer": null,
			"su_hit": true,
			"hx_fav": "Army",
			"hx_spread_display": "Army -1.0",
			"vegas_details": null,
			"home_hx_rank": 121,
			"away_hx_rank": 97,
			"flags": []
		},
		{
			"espn_event_id": "401869947",
			"kick_ct": "2026-11-28 13:00",
			"tv": "ESPN+",
			"away": "Coastal Carolina",
			"home": "James Madison",
			"away_slug": "coastal-carolina",
			"home_slug": "james-madison",
			"score_away": 10,
			"score_home": 66,
			"ot": false,
			"closer": null,
			"su_hit": true,
			"hx_fav": "James Madison",
			"hx_spread_display": "James Madison -17.2",
			"vegas_details": null,
			"home_hx_rank": 47,
			"away_hx_rank": 111,
			"flags": []
		},
		{
			"espn_event_id": "401869959",
			"kick_ct": "2026-11-28 13:00",
			"tv": "ESPN+",
			"away": "Louisiana",
			"home": "Georgia State",
			"away_slug": "louisiana",
			"home_slug": "georgia-state",
			"score_away": 40,
			"score_home": 38,
			"ot": false,
			"closer": null,
			"su_hit": true,
			"hx_fav": "Louisiana",
			"hx_spread_display": "Louisiana -2.4",
			"vegas_details": null,
			"home_hx_rank": 104,
			"away_hx_rank": 75,
			"flags": []
		},
		{
			"espn_event_id": "401871063",
			"kick_ct": "2026-11-28 13:00",
			"tv": "ESPN+",
			"away": "Liberty",
			"home": "Missouri State",
			"away_slug": "liberty",
			"home_slug": "missouri-state",
			"score_away": 52,
			"score_home": 29,
			"ot": false,
			"closer": null,
			"su_hit": true,
			"hx_fav": "Liberty",
			"hx_spread_display": "Liberty -13.6",
			"vegas_details": null,
			"home_hx_rank": 122,
			"away_hx_rank": 39,
			"flags": []
		},
		{
			"espn_event_id": "401871082",
			"kick_ct": "2026-11-28 13:00",
			"tv": "ESPN+",
			"away": "Sam Houston",
			"home": "Florida International",
			"away_slug": "sam-houston",
			"home_slug": "fiu",
			"score_away": 16,
			"score_home": 28,
			"ot": false,
			"closer": null,
			"su_hit": true,
			"hx_fav": "Florida International",
			"hx_spread_display": "Florida International -13.2",
			"vegas_details": null,
			"home_hx_rank": 113,
			"away_hx_rank": 135,
			"flags": []
		},
		{
			"espn_event_id": "401871083",
			"kick_ct": "2026-11-28 13:00",
			"tv": "ESPN+",
			"away": "New Mexico State",
			"home": "Middle Tennessee",
			"away_slug": "new-mexico-state",
			"home_slug": "middle-tennessee",
			"score_away": 35,
			"score_home": 49,
			"ot": false,
			"closer": null,
			"su_hit": true,
			"hx_fav": "Middle Tennessee",
			"hx_spread_display": "Middle Tennessee -8.7",
			"vegas_details": null,
			"home_hx_rank": 115,
			"away_hx_rank": 129,
			"flags": []
		},
		{
			"espn_event_id": "401858317",
			"kick_ct": "2026-11-28 14:00",
			"tv": "CW",
			"away": "Virginia",
			"home": "Virginia Tech",
			"away_slug": "virginia",
			"home_slug": "virginia-tech",
			"score_away": 37,
			"score_home": 13,
			"ot": false,
			"closer": null,
			"su_hit": false,
			"hx_fav": "Virginia Tech",
			"hx_spread_display": "Virginia Tech -1.7",
			"vegas_details": null,
			"home_hx_rank": 63,
			"away_hx_rank": 50,
			"flags": []
		},
		{
			"espn_event_id": "401869939",
			"kick_ct": "2026-11-28 14:00",
			"tv": "ESPN+",
			"away": "Troy",
			"home": "Arkansas State",
			"away_slug": "troy",
			"home_slug": "arkansas-state",
			"score_away": 7,
			"score_home": 21,
			"ot": false,
			"closer": null,
			"su_hit": true,
			"hx_fav": "Arkansas State",
			"hx_spread_display": "Arkansas State -4.2",
			"vegas_details": null,
			"home_hx_rank": 116,
			"away_hx_rank": 119,
			"flags": []
		},
		{
			"espn_event_id": "401856764",
			"kick_ct": "2026-11-28 14:10",
			"tv": "ESPN2",
			"away": "South Carolina",
			"home": "Clemson",
			"away_slug": "south-carolina",
			"home_slug": "clemson",
			"score_away": 17,
			"score_home": 21,
			"ot": false,
			"closer": null,
			"su_hit": true,
			"hx_fav": "Clemson",
			"hx_spread_display": "Clemson -0.8",
			"vegas_details": null,
			"home_hx_rank": 41,
			"away_hx_rank": 33,
			"flags": []
		},
		{
			"espn_event_id": "401856760",
			"kick_ct": "2026-11-28 14:30",
			"tv": "ABC",
			"away": "Georgia Tech",
			"home": "Georgia",
			"away_slug": "georgia-tech",
			"home_slug": "georgia",
			"score_away": 0,
			"score_home": 63,
			"ot": false,
			"closer": null,
			"su_hit": true,
			"hx_fav": "Georgia",
			"hx_spread_display": "Georgia -43.0",
			"vegas_details": null,
			"home_hx_rank": 1,
			"away_hx_rank": 86,
			"flags": []
		},
		{
			"espn_event_id": "401856876",
			"kick_ct": "2026-11-28 14:30",
			"tv": "Fox",
			"away": "Cincinnati",
			"home": "BYU",
			"away_slug": "cincinnati",
			"home_slug": "byu",
			"score_away": 10,
			"score_home": 42,
			"ot": false,
			"closer": null,
			"su_hit": true,
			"hx_fav": "BYU",
			"hx_spread_display": "BYU -17.4",
			"vegas_details": null,
			"home_hx_rank": 18,
			"away_hx_rank": 68,
			"flags": []
		},
		{
			"espn_event_id": "401858312",
			"kick_ct": "2026-11-28 14:30",
			"tv": "ESPN",
			"away": "Duke",
			"home": "Wake Forest",
			"away_slug": "duke",
			"home_slug": "wake-forest",
			"score_away": 7,
			"score_home": 31,
			"ot": false,
			"closer": null,
			"su_hit": true,
			"hx_fav": "Wake Forest",
			"hx_spread_display": "Wake Forest -8.8",
			"vegas_details": null,
			"home_hx_rank": 14,
			"away_hx_rank": 32,
			"flags": []
		},
		{
			"espn_event_id": "401858316",
			"kick_ct": "2026-11-28 14:30",
			"tv": "ACC Network",
			"away": "SMU",
			"home": "Stanford",
			"away_slug": "smu",
			"home_slug": "stanford",
			"score_away": 34,
			"score_home": 35,
			"ot": false,
			"closer": null,
			"su_hit": false,
			"hx_fav": "SMU",
			"hx_spread_display": "SMU -3.0",
			"vegas_details": null,
			"home_hx_rank": 76,
			"away_hx_rank": 38,
			"flags": []
		},
		{
			"espn_event_id": "401858539",
			"kick_ct": "2026-11-28 14:30",
			"tv": "FS1",
			"away": "Penn State",
			"home": "Maryland",
			"away_slug": "penn-state",
			"home_slug": "maryland",
			"score_away": 27,
			"score_home": 26,
			"ot": false,
			"closer": null,
			"su_hit": true,
			"hx_fav": "Penn State",
			"hx_spread_display": "Penn State -5.1",
			"vegas_details": null,
			"home_hx_rank": 82,
			"away_hx_rank": 36,
			"flags": []
		},
		{
			"espn_event_id": "401858543",
			"kick_ct": "2026-11-28 14:30",
			"tv": "CBS",
			"away": "USC",
			"home": "UCLA",
			"away_slug": "usc",
			"home_slug": "ucla",
			"score_away": 45,
			"score_home": 10,
			"ot": false,
			"closer": null,
			"su_hit": false,
			"hx_fav": "UCLA",
			"hx_spread_display": "UCLA -6.2",
			"vegas_details": null,
			"home_hx_rank": 19,
			"away_hx_rank": 25,
			"flags": []
		},
		{
			"espn_event_id": "401862839",
			"kick_ct": "2026-11-28 14:30",
			"tv": "ESPN+",
			"away": "Tulane",
			"home": "South Florida",
			"away_slug": "tulane",
			"home_slug": "usf",
			"score_away": 24,
			"score_home": 34,
			"ot": false,
			"closer": null,
			"su_hit": true,
			"hx_fav": "South Florida",
			"hx_spread_display": "South Florida -6.1",
			"vegas_details": null,
			"home_hx_rank": 88,
			"away_hx_rank": 103,
			"flags": []
		},
		{
			"espn_event_id": "401864550",
			"kick_ct": "2026-11-28 14:30",
			"tv": "MW+",
			"away": "UTEP",
			"home": "Northern Illinois",
			"away_slug": "utep",
			"home_slug": "northern-illinois",
			"score_away": 24,
			"score_home": 31,
			"ot": false,
			"closer": null,
			"su_hit": true,
			"hx_fav": "Northern Illinois",
			"hx_spread_display": "Northern Illinois -5.5",
			"vegas_details": null,
			"home_hx_rank": 134,
			"away_hx_rank": 137,
			"flags": []
		},
		{
			"espn_event_id": "401866475",
			"kick_ct": "2026-11-28 14:30",
			"tv": "ESPN+",
			"away": "Massachusetts",
			"home": "Bowling Green",
			"away_slug": "massachusetts",
			"home_slug": "bowling-green",
			"score_away": 16,
			"score_home": 13,
			"ot": false,
			"closer": null,
			"su_hit": false,
			"hx_fav": "Bowling Green",
			"hx_spread_display": "Bowling Green -7.5",
			"vegas_details": null,
			"home_hx_rank": 123,
			"away_hx_rank": 130,
			"flags": []
		},
		{
			"espn_event_id": "401871062",
			"kick_ct": "2026-11-28 14:30",
			"tv": "CBSSN",
			"away": "Jacksonville State",
			"home": "Delaware",
			"away_slug": "jacksonville-state",
			"home_slug": "delaware",
			"score_away": 28,
			"score_home": 14,
			"ot": false,
			"closer": null,
			"su_hit": false,
			"hx_fav": "Delaware",
			"hx_spread_display": "Delaware -2.8",
			"vegas_details": null,
			"home_hx_rank": 94,
			"away_hx_rank": 91,
			"flags": []
		},
		{
			"espn_event_id": "401862843",
			"kick_ct": "2026-11-28 15:00",
			"tv": "ESPNU",
			"away": "UAB",
			"home": "North Texas",
			"away_slug": "uab",
			"home_slug": "north-texas",
			"score_away": 8,
			"score_home": 23,
			"ot": false,
			"closer": null,
			"su_hit": true,
			"hx_fav": "North Texas",
			"hx_spread_display": "North Texas -9.5",
			"vegas_details": null,
			"home_hx_rank": 70,
			"away_hx_rank": 100,
			"flags": []
		},
		{
			"espn_event_id": "401856763",
			"kick_ct": "2026-11-28 15:15",
			"tv": "SEC Network",
			"away": "Oklahoma",
			"home": "Missouri",
			"away_slug": "oklahoma",
			"home_slug": "missouri",
			"score_away": 34,
			"score_home": 31,
			"ot": false,
			"closer": null,
			"su_hit": false,
			"hx_fav": "Missouri",
			"hx_spread_display": "Missouri -5.3",
			"vegas_details": null,
			"home_hx_rank": 17,
			"away_hx_rank": 22,
			"flags": []
		},
		{
			"espn_event_id": "401858542",
			"kick_ct": "2026-11-28 15:15",
			"tv": "BTN",
			"away": "Michigan State",
			"home": "Rutgers",
			"away_slug": "michigan-state",
			"home_slug": "rutgers",
			"score_away": 25,
			"score_home": 21,
			"ot": false,
			"closer": null,
			"su_hit": true,
			"hx_fav": "Michigan State",
			"hx_spread_display": "Michigan State -1.8",
			"vegas_details": null,
			"home_hx_rank": 101,
			"away_hx_rank": 72,
			"flags": []
		},
		{
			"espn_event_id": "401856877",
			"kick_ct": "2026-11-28 17:15",
			"tv": "ESPN2",
			"away": "Kansas",
			"home": "Oklahoma State",
			"away_slug": "kansas",
			"home_slug": "oklahoma-state",
			"score_away": 47,
			"score_home": 49,
			"ot": true,
			"closer": null,
			"su_hit": true,
			"hx_fav": "Oklahoma State",
			"hx_spread_display": "Oklahoma State -7.8",
			"vegas_details": null,
			"home_hx_rank": 35,
			"away_hx_rank": 49,
			"flags": []
		},
		{
			"espn_event_id": "401856765",
			"kick_ct": "2026-11-28 18:00",
			"tv": "ESPN",
			"away": "Tennessee",
			"home": "Vanderbilt",
			"away_slug": "tennessee",
			"home_slug": "vanderbilt",
			"score_away": 26,
			"score_home": 12,
			"ot": false,
			"closer": null,
			"su_hit": true,
			"hx_fav": "Tennessee",
			"hx_spread_display": "Tennessee -13.4",
			"vegas_details": null,
			"home_hx_rank": 58,
			"away_hx_rank": 5,
			"flags": []
		},
		{
			"espn_event_id": "401858538",
			"kick_ct": "2026-11-28 18:00",
			"tv": "FS1",
			"away": "Purdue",
			"home": "Indiana",
			"away_slug": "purdue",
			"home_slug": "indiana",
			"score_away": 14,
			"score_home": 41,
			"ot": false,
			"closer": null,
			"su_hit": true,
			"hx_fav": "Indiana",
			"hx_spread_display": "Indiana -20.9",
			"vegas_details": null,
			"home_hx_rank": 13,
			"away_hx_rank": 78,
			"flags": []
		},
		{
			"espn_event_id": "401856757",
			"kick_ct": "2026-11-28 18:30",
			"tv": "ABC",
			"away": "Auburn",
			"home": "Alabama",
			"away_slug": "auburn",
			"home_slug": "alabama",
			"score_away": 30,
			"score_home": 23,
			"ot": false,
			"closer": null,
			"su_hit": false,
			"hx_fav": "Alabama",
			"hx_spread_display": "Alabama -17.1",
			"vegas_details": null,
			"home_hx_rank": 2,
			"away_hx_rank": 27,
			"flags": []
		},
		{
			"espn_event_id": "401858315",
			"kick_ct": "2026-11-28 18:30",
			"tv": "ACC Network",
			"away": "Pittsburgh",
			"home": "California",
			"away_slug": "pittsburgh",
			"home_slug": "california",
			"score_away": 17,
			"score_home": 41,
			"ot": false,
			"closer": null,
			"su_hit": false,
			"hx_fav": "Pittsburgh",
			"hx_spread_display": "Pittsburgh -6.5",
			"vegas_details": null,
			"home_hx_rank": 108,
			"away_hx_rank": 56,
			"flags": []
		},
		{
			"espn_event_id": "401858541",
			"kick_ct": "2026-11-28 18:30",
			"tv": "NBC",
			"away": "Washington",
			"home": "Oregon",
			"away_slug": "washington",
			"home_slug": "oregon",
			"score_away": 33,
			"score_home": 27,
			"ot": true,
			"closer": null,
			"su_hit": false,
			"hx_fav": "Oregon",
			"hx_spread_display": "Oregon -14.0",
			"vegas_details": null,
			"home_hx_rank": 9,
			"away_hx_rank": 37,
			"flags": []
		},
		{
			"espn_event_id": "401856873",
			"kick_ct": "2026-11-28 20:00",
			"tv": "Fox",
			"away": "Arizona State",
			"home": "Arizona",
			"away_slug": "arizona-state",
			"home_slug": "arizona",
			"score_away": 21,
			"score_home": 42,
			"ot": false,
			"closer": null,
			"su_hit": true,
			"hx_fav": "Arizona",
			"hx_spread_display": "Arizona -12.2",
			"vegas_details": null,
			"home_hx_rank": 20,
			"away_hx_rank": 57,
			"flags": []
		},
		{
			"espn_event_id": "401864548",
			"kick_ct": "2026-11-28 20:00",
			"tv": "CBSSN",
			"away": "Nevada",
			"home": "UNLV",
			"away_slug": "nevada",
			"home_slug": "unlv",
			"score_away": 14,
			"score_home": 34,
			"ot": false,
			"closer": null,
			"su_hit": true,
			"hx_fav": "UNLV",
			"hx_spread_display": "UNLV -8.0",
			"vegas_details": null,
			"home_hx_rank": 85,
			"away_hx_rank": 105,
			"flags": []
		},
		{
			"espn_event_id": "401856874",
			"kick_ct": "2026-11-28 20:30",
			"tv": "ESPN2",
			"away": "Baylor",
			"home": "Houston",
			"away_slug": "baylor",
			"home_slug": "houston",
			"score_away": 27,
			"score_home": 30,
			"ot": false,
			"closer": null,
			"su_hit": true,
			"hx_fav": "Houston",
			"hx_spread_display": "Houston -4.0",
			"vegas_details": null,
			"home_hx_rank": 28,
			"away_hx_rank": 31,
			"flags": []
		},
		{
			"espn_event_id": "401864547",
			"kick_ct": "2026-11-28 22:00",
			"tv": "MW+",
			"away": "Sacramento State",
			"home": "Hawaiʻi",
			"away_slug": "sacramento-state",
			"home_slug": "hawaii",
			"score_away": 13,
			"score_home": 16,
			"ot": false,
			"closer": null,
			"su_hit": true,
			"hx_fav": "Hawaiʻi",
			"hx_spread_display": "Hawaiʻi -14.5",
			"vegas_details": null,
			"home_hx_rank": 117,
			"away_hx_rank": 138,
			"flags": []
		}
	]
};
var week13_tape_top25_closer_2026_default = {
	meta: {
		"as_of": "2026-11-29 9:57 AM CT",
		"week": 13,
		"season": 2026,
		"universe": "FBS–FBS with at least one team in the HX Top 25 entering the week (HX 2026.8 hx_rank <= 25)",
		"n_games": 21,
		"closer_n": 0,
		"hx_closer": "0/0",
		"hx_closer_pct": null,
		"su": "16/21",
		"su_pct": 76.2,
		"vegas_closer_n": 0,
		"closer_ties": 0,
		"full_slate_closer": "0/0 (0%) on Vegas-lined cards",
		"source_tape": "data/week13_tape_2026.json",
		"rank_source": "HX 2026.8 board ranks entering Week 13 (not retuned)",
		"peer_note": "Week 4 Top 25 rule applied to the 65 ESPN FINALs and HX 2026.8 ranks. Closer graded only on cards with a stamped Vegas close (0 of 21). Public headline is the full slate."
	},
	games: [
		{
			"espn_event_id": "401856879",
			"kick_ct": "2026-11-26 19:00",
			"matchup": "TCU @ Texas Tech",
			"away": "TCU",
			"home": "Texas Tech",
			"home_hx_rank": 12,
			"away_hx_rank": 45,
			"hx_spread_display": "Texas Tech -13.7",
			"vegas_details": null,
			"final": "27–48",
			"score_away": 27,
			"score_home": 48,
			"closer": null,
			"su_hit": true
		},
		{
			"espn_event_id": "401856762",
			"kick_ct": "2026-11-27 11:00",
			"matchup": "Mississippi State @ Ole Miss",
			"away": "Mississippi State",
			"home": "Ole Miss",
			"home_hx_rank": 11,
			"away_hx_rank": 53,
			"hx_spread_display": "Ole Miss -17.3",
			"vegas_details": null,
			"final": "17–41",
			"score_away": 17,
			"score_home": 41,
			"closer": null,
			"su_hit": true
		},
		{
			"espn_event_id": "401858536",
			"kick_ct": "2026-11-27 11:08",
			"matchup": "Nebraska @ Iowa",
			"away": "Nebraska",
			"home": "Iowa",
			"home_hx_rank": 16,
			"away_hx_rank": 21,
			"hx_spread_display": "Iowa -5.6",
			"vegas_details": null,
			"final": "7–31",
			"score_away": 7,
			"score_home": 31,
			"closer": null,
			"su_hit": true
		},
		{
			"espn_event_id": "401856759",
			"kick_ct": "2026-11-27 14:30",
			"matchup": "Florida @ Florida State",
			"away": "Florida",
			"home": "Florida State",
			"home_hx_rank": 52,
			"away_hx_rank": 23,
			"hx_spread_display": "Florida -3.5",
			"vegas_details": null,
			"final": "26–10",
			"score_away": 26,
			"score_home": 10,
			"closer": null,
			"su_hit": true
		},
		{
			"espn_event_id": "401856756",
			"kick_ct": "2026-11-27 18:30",
			"matchup": "Texas @ Texas A&M",
			"away": "Texas",
			"home": "Texas A&M",
			"home_hx_rank": 30,
			"away_hx_rank": 3,
			"hx_spread_display": "Texas -7.6",
			"vegas_details": null,
			"final": "16–6",
			"score_away": 16,
			"score_home": 6,
			"closer": null,
			"su_hit": true
		},
		{
			"espn_event_id": "401856880",
			"kick_ct": "2026-11-27 20:00",
			"matchup": "West Virginia @ Utah",
			"away": "West Virginia",
			"home": "Utah",
			"home_hx_rank": 7,
			"away_hx_rank": 77,
			"hx_spread_display": "Utah -25.6",
			"vegas_details": null,
			"final": "28–52",
			"score_away": 28,
			"score_home": 52,
			"closer": null,
			"su_hit": true
		},
		{
			"espn_event_id": "401856761",
			"kick_ct": "2026-11-28 11:00",
			"matchup": "Louisville @ Kentucky",
			"away": "Louisville",
			"home": "Kentucky",
			"home_hx_rank": 34,
			"away_hx_rank": 15,
			"hx_spread_display": "Louisville -1.6",
			"vegas_details": null,
			"final": "21–24",
			"score_away": 21,
			"score_home": 24,
			"closer": null,
			"su_hit": false
		},
		{
			"espn_event_id": "401858311",
			"kick_ct": "2026-11-28 11:00",
			"matchup": "Boston College @ Miami",
			"away": "Boston College",
			"home": "Miami",
			"home_hx_rank": 6,
			"away_hx_rank": 83,
			"hx_spread_display": "Miami -28.1",
			"vegas_details": null,
			"final": "11–45",
			"score_away": 11,
			"score_home": 45,
			"closer": null,
			"su_hit": true
		},
		{
			"espn_event_id": "401858314",
			"kick_ct": "2026-11-28 11:00",
			"matchup": "Notre Dame @ Syracuse",
			"away": "Notre Dame",
			"home": "Syracuse",
			"home_hx_rank": 80,
			"away_hx_rank": 4,
			"hx_spread_display": "Notre Dame -18.7",
			"vegas_details": null,
			"final": "52–17",
			"score_away": 52,
			"score_home": 17,
			"closer": null,
			"su_hit": true
		},
		{
			"espn_event_id": "401858540",
			"kick_ct": "2026-11-28 11:00",
			"matchup": "Michigan @ Ohio State",
			"away": "Michigan",
			"home": "Ohio State",
			"home_hx_rank": 10,
			"away_hx_rank": 43,
			"hx_spread_display": "Ohio State -15.3",
			"vegas_details": null,
			"final": "0–45",
			"score_away": 0,
			"score_home": 45,
			"closer": null,
			"su_hit": true
		},
		{
			"espn_event_id": "401856758",
			"kick_ct": "2026-11-28 11:45",
			"matchup": "LSU @ Arkansas",
			"away": "LSU",
			"home": "Arkansas",
			"home_hx_rank": 44,
			"away_hx_rank": 8,
			"hx_spread_display": "LSU -8.5",
			"vegas_details": null,
			"final": "25–10",
			"score_away": 25,
			"score_home": 10,
			"closer": null,
			"su_hit": true
		},
		{
			"espn_event_id": "401856760",
			"kick_ct": "2026-11-28 14:30",
			"matchup": "Georgia Tech @ Georgia",
			"away": "Georgia Tech",
			"home": "Georgia",
			"home_hx_rank": 1,
			"away_hx_rank": 86,
			"hx_spread_display": "Georgia -43.0",
			"vegas_details": null,
			"final": "0–63",
			"score_away": 0,
			"score_home": 63,
			"closer": null,
			"su_hit": true
		},
		{
			"espn_event_id": "401856876",
			"kick_ct": "2026-11-28 14:30",
			"matchup": "Cincinnati @ BYU",
			"away": "Cincinnati",
			"home": "BYU",
			"home_hx_rank": 18,
			"away_hx_rank": 68,
			"hx_spread_display": "BYU -17.4",
			"vegas_details": null,
			"final": "10–42",
			"score_away": 10,
			"score_home": 42,
			"closer": null,
			"su_hit": true
		},
		{
			"espn_event_id": "401858312",
			"kick_ct": "2026-11-28 14:30",
			"matchup": "Duke @ Wake Forest",
			"away": "Duke",
			"home": "Wake Forest",
			"home_hx_rank": 14,
			"away_hx_rank": 32,
			"hx_spread_display": "Wake Forest -8.8",
			"vegas_details": null,
			"final": "7–31",
			"score_away": 7,
			"score_home": 31,
			"closer": null,
			"su_hit": true
		},
		{
			"espn_event_id": "401858543",
			"kick_ct": "2026-11-28 14:30",
			"matchup": "USC @ UCLA",
			"away": "USC",
			"home": "UCLA",
			"home_hx_rank": 19,
			"away_hx_rank": 25,
			"hx_spread_display": "UCLA -6.2",
			"vegas_details": null,
			"final": "45–10",
			"score_away": 45,
			"score_home": 10,
			"closer": null,
			"su_hit": false
		},
		{
			"espn_event_id": "401856763",
			"kick_ct": "2026-11-28 15:15",
			"matchup": "Oklahoma @ Missouri",
			"away": "Oklahoma",
			"home": "Missouri",
			"home_hx_rank": 17,
			"away_hx_rank": 22,
			"hx_spread_display": "Missouri -5.3",
			"vegas_details": null,
			"final": "34–31",
			"score_away": 34,
			"score_home": 31,
			"closer": null,
			"su_hit": false
		},
		{
			"espn_event_id": "401856765",
			"kick_ct": "2026-11-28 18:00",
			"matchup": "Tennessee @ Vanderbilt",
			"away": "Tennessee",
			"home": "Vanderbilt",
			"home_hx_rank": 58,
			"away_hx_rank": 5,
			"hx_spread_display": "Tennessee -13.4",
			"vegas_details": null,
			"final": "26–12",
			"score_away": 26,
			"score_home": 12,
			"closer": null,
			"su_hit": true
		},
		{
			"espn_event_id": "401858538",
			"kick_ct": "2026-11-28 18:00",
			"matchup": "Purdue @ Indiana",
			"away": "Purdue",
			"home": "Indiana",
			"home_hx_rank": 13,
			"away_hx_rank": 78,
			"hx_spread_display": "Indiana -20.9",
			"vegas_details": null,
			"final": "14–41",
			"score_away": 14,
			"score_home": 41,
			"closer": null,
			"su_hit": true
		},
		{
			"espn_event_id": "401856757",
			"kick_ct": "2026-11-28 18:30",
			"matchup": "Auburn @ Alabama",
			"away": "Auburn",
			"home": "Alabama",
			"home_hx_rank": 2,
			"away_hx_rank": 27,
			"hx_spread_display": "Alabama -17.1",
			"vegas_details": null,
			"final": "30–23",
			"score_away": 30,
			"score_home": 23,
			"closer": null,
			"su_hit": false
		},
		{
			"espn_event_id": "401858541",
			"kick_ct": "2026-11-28 18:30",
			"matchup": "Washington @ Oregon",
			"away": "Washington",
			"home": "Oregon",
			"home_hx_rank": 9,
			"away_hx_rank": 37,
			"hx_spread_display": "Oregon -14.0",
			"vegas_details": null,
			"final": "33–27",
			"score_away": 33,
			"score_home": 27,
			"closer": null,
			"su_hit": false
		},
		{
			"espn_event_id": "401856873",
			"kick_ct": "2026-11-28 20:00",
			"matchup": "Arizona State @ Arizona",
			"away": "Arizona State",
			"home": "Arizona",
			"home_hx_rank": 20,
			"away_hx_rank": 57,
			"hx_spread_display": "Arizona -12.2",
			"vegas_details": null,
			"final": "21–42",
			"score_away": 21,
			"score_home": 42,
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
var week13TapePack = week13_tape_2026_default;
var week13Top25Pack = week13_tape_top25_closer_2026_default;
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
/** Week 13 tape (HX 2026.8 pregame vs ESPN FINALs). Closer is on the Vegas-lined cards only. Headline numbers only from the file. */
function week13Tape() {
	const m = week13TapePack.meta;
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
			const l = hxMaeOnLinedCards(week13TapePack.games);
			return l && l.n === m.closer_n ? {
				...l,
				mae_vegas: m.mae_vegas
			} : void 0;
		})(),
		source: `week13_tape_2026 · FBS–FBS n=${m.n_games} · closer on ${m.closer_n} Vegas-lined cards · HX 2026.8 pregame · ESPN FINALs`
	};
}
function week13SeasonTape() {
	const m = week13TapePack.meta;
	return {
		label: "W1–W13",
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
			13
		],
		su: m.season_w1_w13_su_frac,
		su_pct: pctFromLabeled(m.season_w1_w13_su),
		hx_closer: m.season_w1_w13_closer_frac,
		hx_closer_pct: pctFromLabeled(m.season_w1_w13_closer),
		note: "Week 1–12 arithmetic: Week 12 rollup plus week13_tape_2026 (closer on Vegas-lined cards). Not a fresh W1–W12 audit."
	};
}
function week13BoardFlags() {
	const byEspn = new Map(week13TapePack.games.map((g) => [g.espn_event_id, g]));
	return [...week13TapePack.winner_flip_hits.map((row) => ({
		result: "HIT",
		row
	})), ...week13TapePack.winner_flip_misses.map((row) => ({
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
function week13Top25Tape() {
	const m = week13Top25Pack.meta;
	const vegasN = week13Top25Pack.games.filter((g) => g.closer === "vegas").length;
	return {
		n: m.n_games,
		su: m.su,
		su_pct: m.su_pct,
		hx_closer: m.hx_closer,
		hx_closer_pct: m.hx_closer_pct,
		vegas_closer: `${vegasN}/${m.closer_n}`,
		source: `week13_tape_top25_closer_2026 · HX Top 25 involvement n=${m.n_games} · closer on ${m.closer_n} Vegas-lined cards · HX 2026.8 pregame ranks · ESPN FINALs`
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
//#endregion
export { make12FreeFromSim as a, week13SeasonTape as c, liveDisagreementRows as i, week13Tape as l, buildRemainingSchedule as n, odTermLabel as o, buildSeasonSchedule as r, week13BoardFlags as s, SIM_10K_HX_STAMP as t, week13Top25Tape as u };
