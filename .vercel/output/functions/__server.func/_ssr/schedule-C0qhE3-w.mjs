import { o as __toESM } from "../_runtime.mjs";
import { n as gameKey } from "./game-key-MogMlpsX.mjs";
import { r as predictMatchup } from "./model-BInf_rbv.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { w as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { m as ChevronLeft, p as ChevronRight } from "../_libs/lucide-react.mjs";
import { c as isVegasOnlyFcs, f as todayChicago, o as formatKickCt, s as formatKickDayTitle } from "./fcs-stubs-oKXCG3GJ.mjs";
import { C as defaultWeek, Gt as fmtPct, Ht as cn, I as TeamMark, It as ConfPills, Lt as PageHead, Mt as selectWeekScopedFeatured, Nt as vegasParts, O as DeskChip, Ot as favoriteLine, Pt as Button, Rt as Panel, S as Route$15, k as LineStat, kt as featuredBook } from "./router-BmVp9ZdI.mjs";
import { n as matchupChips, r as needsRowFinalChip, t as isWinnerFlip } from "./schedule-flags-DNL2yi8_.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/schedule-C0qhE3-w.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var rows = {
	product: "2026 FBS postseason schedule stamp (bowls + CFP first round)",
	season: 2026,
	hashmark_week: 16,
	source: "https://site.api.espn.com/apis/site/v2/sports/football/college-football/scoreboard?seasontype=3&week=1&groups=80 (47 events, re-pulled 2026-12-11 ~9 PM CT, identical to the Slice 1 pull)",
	source_secondary: "CollegeFootballData /games?year=2026&seasonType=postseason (40 games with both teams set): kick, neutral flag, home/away and bowl name match ESPN 40/40; venue matches 36/40, and the other 4 are the same stadium under another name (CFBD: FAU Stadium, FBC Mortgage Stadium, NRG Stadium, Arizona Stadium). location uses the ESPN name.",
	scope: "Kick (America/Chicago, CST UTC-6), TV, venue, neutral flag, ESPN home/away. No Vegas lines, no scores, no HX writes.",
	vegas: "blank: the two-book exact-match rule is unchanged; nothing filled or invented",
	games: [
		{
			"espn_id": "401874403",
			"name": "IS4S Salute to Veterans Bowl",
			"kickoff_utc": "2026-12-15T22:30Z",
			"kickoff_ct": "2026-12-15 16:30",
			"kickoff_date": "2026-12-15",
			"venue": "Cramton Bowl",
			"city": "Montgomery",
			"state": "AL",
			"neutral": true,
			"tv": "ESPN",
			"home_slug": "tulsa",
			"away_slug": "kennesaw-state",
			"home_seed": 99,
			"away_seed": 99,
			"cfp": false
		},
		{
			"espn_id": "401874404",
			"name": "Frisco Football Classic",
			"kickoff_utc": "2026-12-16T02:00Z",
			"kickoff_ct": "2026-12-15 20:00",
			"kickoff_date": "2026-12-15",
			"venue": "Ford Center At The Star",
			"city": "Frisco",
			"state": "TX",
			"neutral": true,
			"tv": "ESPN",
			"home_slug": "north-texas",
			"away_slug": "buffalo",
			"home_seed": 99,
			"away_seed": 99,
			"cfp": false
		},
		{
			"espn_id": "401932016",
			"name": "TransPerfect San Juan Bowl",
			"kickoff_utc": "2026-12-17T00:30Z",
			"kickoff_ct": "2026-12-16 18:30",
			"kickoff_date": "2026-12-16",
			"venue": "Hiram Bithorn Stadium",
			"city": "San Juan",
			"state": null,
			"neutral": true,
			"tv": "CBSSN",
			"home_slug": "fresno-state",
			"away_slug": "south-alabama",
			"home_seed": 99,
			"away_seed": 99,
			"cfp": false
		},
		{
			"espn_id": "401874405",
			"name": "CURE Auto Insurance Boca Raton Bowl",
			"kickoff_utc": "2026-12-18T16:00Z",
			"kickoff_ct": "2026-12-18 10:00",
			"kickoff_date": "2026-12-18",
			"venue": "Flagler Credit Union Stadium",
			"city": "Boca Raton",
			"state": "FL",
			"neutral": false,
			"tv": "ESPN",
			"home_slug": "florida-atlantic",
			"away_slug": "uconn",
			"home_seed": 99,
			"away_seed": 99,
			"venue_cfbd": "FAU Stadium",
			"cfp": false
		},
		{
			"espn_id": "401874406",
			"name": "Union Home Mortgage Gasparilla Bowl",
			"kickoff_utc": "2026-12-18T19:30Z",
			"kickoff_ct": "2026-12-18 13:30",
			"kickoff_date": "2026-12-18",
			"venue": "Raymond James Stadium",
			"city": "Tampa",
			"state": "FL",
			"neutral": true,
			"tv": "ESPN",
			"home_slug": "alabama",
			"away_slug": "cincinnati",
			"home_seed": 13,
			"away_seed": 99,
			"cfp": false
		},
		{
			"espn_id": "401874295",
			"name": "College Football Playoff First Round Game",
			"kickoff_utc": "2026-12-19T01:00Z",
			"kickoff_ct": "2026-12-18 19:00",
			"kickoff_date": "2026-12-18",
			"venue": "LaVell Edwards Stadium",
			"city": "Provo",
			"state": "UT",
			"neutral": false,
			"tv": "ESPN",
			"home_slug": "byu",
			"away_slug": "indiana",
			"home_seed": 8,
			"away_seed": 9,
			"cfp": true
		},
		{
			"espn_id": "401874296",
			"name": "College Football Playoff First Round Game",
			"kickoff_utc": "2026-12-19T17:00Z",
			"kickoff_ct": "2026-12-19 11:00",
			"kickoff_date": "2026-12-19",
			"venue": "Neyland Stadium",
			"city": "Knoxville",
			"state": "TN",
			"neutral": false,
			"tv": "ABC/ESPN",
			"home_slug": "tennessee",
			"away_slug": "iowa",
			"home_seed": 6,
			"away_seed": 11,
			"cfp": true
		},
		{
			"espn_id": "401874297",
			"name": "College Football Playoff First Round Game",
			"kickoff_utc": "2026-12-19T20:30Z",
			"kickoff_ct": "2026-12-19 14:30",
			"kickoff_date": "2026-12-19",
			"venue": "DKR-Texas Memorial Stadium",
			"city": "Austin",
			"state": "TX",
			"neutral": false,
			"tv": "TNT",
			"home_slug": "texas",
			"away_slug": "boise-state",
			"home_seed": 5,
			"away_seed": 12,
			"cfp": true
		},
		{
			"espn_id": "401874298",
			"name": "College Football Playoff First Round Game",
			"kickoff_utc": "2026-12-20T00:30Z",
			"kickoff_ct": "2026-12-19 18:30",
			"kickoff_date": "2026-12-19",
			"venue": "Hard Rock Stadium",
			"city": "Miami Gardens",
			"state": "FL",
			"neutral": false,
			"tv": "TNT",
			"home_slug": "miami",
			"away_slug": "texas-tech",
			"home_seed": 7,
			"away_seed": 10,
			"cfp": true
		},
		{
			"espn_id": "401874407",
			"name": "Myrtle Beach Bowl",
			"kickoff_utc": "2026-12-21T16:00Z",
			"kickoff_ct": "2026-12-21 10:00",
			"kickoff_date": "2026-12-21",
			"venue": "Brooks Stadium (SC)",
			"city": "Conway",
			"state": "SC",
			"neutral": true,
			"tv": "ESPN",
			"home_slug": "middle-tennessee",
			"away_slug": "app-state",
			"home_seed": 99,
			"away_seed": 99,
			"cfp": false
		},
		{
			"espn_id": "401874408",
			"name": "Famous Idaho Potato Bowl",
			"kickoff_utc": "2026-12-21T19:30Z",
			"kickoff_ct": "2026-12-21 13:30",
			"kickoff_date": "2026-12-21",
			"venue": "Albertsons Stadium",
			"city": "Boise",
			"state": "ID",
			"neutral": true,
			"tv": "ESPN",
			"home_slug": "texas-state",
			"away_slug": "western-michigan",
			"home_seed": 99,
			"away_seed": 99,
			"cfp": false
		},
		{
			"espn_id": "401874409",
			"name": "Sanders Grossman Law Puerto Rico Bowl",
			"kickoff_utc": "2026-12-22T18:30Z",
			"kickoff_ct": "2026-12-22 12:30",
			"kickoff_date": "2026-12-22",
			"venue": "Juan Ramón Loubriel Stadium",
			"city": "Bayamon",
			"state": null,
			"neutral": true,
			"tv": "ESPN",
			"home_slug": "miami-oh",
			"away_slug": "delaware",
			"home_seed": 99,
			"away_seed": 99,
			"cfp": false
		},
		{
			"espn_id": "401874410",
			"name": "StaffDNA Cure Bowl",
			"kickoff_utc": "2026-12-22T22:00Z",
			"kickoff_ct": "2026-12-22 16:00",
			"kickoff_date": "2026-12-22",
			"venue": "Acrisure Bounce House",
			"city": "Orlando",
			"state": "FL",
			"neutral": true,
			"tv": "ESPN",
			"home_slug": "georgia-southern",
			"away_slug": "toledo",
			"home_seed": 99,
			"away_seed": 99,
			"venue_cfbd": "FBC Mortgage Stadium",
			"cfp": false
		},
		{
			"espn_id": "401874411",
			"name": "Radiance Technologies Independence Bowl",
			"kickoff_utc": "2026-12-23T01:30Z",
			"kickoff_ct": "2026-12-22 19:30",
			"kickoff_date": "2026-12-22",
			"venue": "Independence Stadium",
			"city": "Shreveport",
			"state": "LA",
			"neutral": true,
			"tv": "ESPN",
			"home_slug": "washington",
			"away_slug": "arizona-state",
			"home_seed": 22,
			"away_seed": 99,
			"cfp": false
		},
		{
			"espn_id": "401874412",
			"name": "AWM New Orleans Bowl",
			"kickoff_utc": "2026-12-23T19:00Z",
			"kickoff_ct": "2026-12-23 13:00",
			"kickoff_date": "2026-12-23",
			"venue": "Caesars Superdome",
			"city": "New Orleans",
			"state": "LA",
			"neutral": true,
			"tv": "ESPN",
			"home_slug": "jacksonville-state",
			"away_slug": "louisiana",
			"home_seed": 99,
			"away_seed": 99,
			"cfp": false
		},
		{
			"espn_id": "401874413",
			"name": "Lockheed Martin Armed Forces Bowl",
			"kickoff_utc": "2026-12-23T22:30Z",
			"kickoff_ct": "2026-12-23 16:30",
			"kickoff_date": "2026-12-23",
			"venue": "Amon G. Carter Stadium",
			"city": "Fort Worth",
			"state": "TX",
			"neutral": true,
			"tv": "ESPN",
			"home_slug": "air-force",
			"away_slug": "utsa",
			"home_seed": 99,
			"away_seed": 99,
			"cfp": false
		},
		{
			"espn_id": "401915245",
			"name": "San Diego County Credit Union Poinsettia Bowl",
			"kickoff_utc": "2026-12-24T00:30Z",
			"kickoff_ct": "2026-12-23 18:30",
			"kickoff_date": "2026-12-23",
			"venue": "Snapdragon Stadium",
			"city": "San Diego",
			"state": "CA",
			"neutral": true,
			"tv": "CW",
			"home_slug": "oregon-state",
			"away_slug": "stanford",
			"home_seed": 99,
			"away_seed": 99,
			"cfp": false
		},
		{
			"espn_id": "401874414",
			"name": "Frisco Bowl",
			"kickoff_utc": "2026-12-24T02:00Z",
			"kickoff_ct": "2026-12-23 20:00",
			"kickoff_date": "2026-12-23",
			"venue": "Ford Center At The Star",
			"city": "Frisco",
			"state": "TX",
			"neutral": true,
			"tv": "ESPN",
			"home_slug": "new-mexico",
			"away_slug": "liberty",
			"home_seed": 99,
			"away_seed": 99,
			"cfp": false
		},
		{
			"espn_id": "401874415",
			"name": "Isleta New Mexico Bowl",
			"kickoff_utc": "2026-12-24T19:30Z",
			"kickoff_ct": "2026-12-24 13:30",
			"kickoff_date": "2026-12-24",
			"venue": "University Stadium (NM)",
			"city": "Albuquerque",
			"state": "NM",
			"neutral": true,
			"tv": "ESPN",
			"home_slug": "tulane",
			"away_slug": "wyoming",
			"home_seed": 99,
			"away_seed": 99,
			"cfp": false
		},
		{
			"espn_id": "401874416",
			"name": "Sheraton Hawaiʻi Bowl",
			"kickoff_utc": "2026-12-25T00:00Z",
			"kickoff_ct": "2026-12-24 18:00",
			"kickoff_date": "2026-12-24",
			"venue": "Clarence T.C. Ching Athletics Complex",
			"city": "Honolulu",
			"state": "HI",
			"neutral": true,
			"tv": "ESPN",
			"home_slug": "unlv",
			"away_slug": "san-diego-state",
			"home_seed": 99,
			"away_seed": 99,
			"cfp": false
		},
		{
			"espn_id": "401874417",
			"name": "Bad Boy Mowers Pinstripe Bowl",
			"kickoff_utc": "2026-12-26T17:00Z",
			"kickoff_ct": "2026-12-26 11:00",
			"kickoff_date": "2026-12-26",
			"venue": "Yankee Stadium",
			"city": "Bronx",
			"state": "NY",
			"neutral": true,
			"tv": "ABC",
			"home_slug": "northwestern",
			"away_slug": "virginia",
			"home_seed": 99,
			"away_seed": 99,
			"cfp": false
		},
		{
			"espn_id": "401874418",
			"name": "Wasabi Fenway Bowl",
			"kickoff_utc": "2026-12-26T19:00Z",
			"kickoff_ct": "2026-12-26 13:00",
			"kickoff_date": "2026-12-26",
			"venue": "Fenway Park",
			"city": "Boston",
			"state": "MA",
			"neutral": true,
			"tv": "ESPN",
			"home_slug": "pittsburgh",
			"away_slug": "james-madison",
			"home_seed": 99,
			"away_seed": 99,
			"cfp": false
		},
		{
			"espn_id": "401874419",
			"name": "Duke's Mayo Bowl",
			"kickoff_utc": "2026-12-26T20:30Z",
			"kickoff_ct": "2026-12-26 14:30",
			"kickoff_date": "2026-12-26",
			"venue": "Bank of America Stadium",
			"city": "Charlotte",
			"state": "NC",
			"neutral": true,
			"tv": "ABC",
			"home_slug": "north-carolina",
			"away_slug": "illinois",
			"home_seed": 99,
			"away_seed": 99,
			"cfp": false
		},
		{
			"espn_id": "401874420",
			"name": "68 Ventures Bowl",
			"kickoff_utc": "2026-12-26T22:30Z",
			"kickoff_ct": "2026-12-26 16:30",
			"kickoff_date": "2026-12-26",
			"venue": "Hancock Whitney Stadium",
			"city": "Mobile",
			"state": "AL",
			"neutral": true,
			"tv": "ESPN",
			"home_slug": "central-michigan",
			"away_slug": "marshall",
			"home_seed": 99,
			"away_seed": 99,
			"cfp": false
		},
		{
			"espn_id": "401874422",
			"name": "Cactus Bowl",
			"kickoff_utc": "2026-12-27T00:30Z",
			"kickoff_ct": "2026-12-26 18:30",
			"kickoff_date": "2026-12-26",
			"venue": "Mountain America Stadium",
			"city": "Tempe",
			"state": "AZ",
			"neutral": true,
			"tv": "ABC",
			"home_slug": "ucf",
			"away_slug": "minnesota",
			"home_seed": 99,
			"away_seed": 99,
			"cfp": false
		},
		{
			"espn_id": "401874423",
			"name": "Freedom Mortgage Military Bowl",
			"kickoff_utc": "2026-12-28T19:00Z",
			"kickoff_ct": "2026-12-28 13:00",
			"kickoff_date": "2026-12-28",
			"venue": "Navy-Marine Corps Memorial Stadium",
			"city": "Annapolis",
			"state": "MD",
			"neutral": true,
			"tv": "ESPN",
			"home_slug": "virginia-tech",
			"away_slug": "army",
			"home_seed": 99,
			"away_seed": 99,
			"cfp": false
		},
		{
			"espn_id": "401915453",
			"name": "The Onion Holiday Bowl",
			"kickoff_utc": "2026-12-28T22:00Z",
			"kickoff_ct": "2026-12-28 16:00",
			"kickoff_date": "2026-12-28",
			"venue": "Snapdragon Stadium",
			"city": "San Diego",
			"state": "CA",
			"neutral": true,
			"tv": "CW",
			"home_slug": "arizona",
			"away_slug": "duke",
			"home_seed": 16,
			"away_seed": 99,
			"cfp": false
		},
		{
			"espn_id": "401874424",
			"name": "JLab Birmingham Bowl",
			"kickoff_utc": "2026-12-29T19:00Z",
			"kickoff_ct": "2026-12-29 13:00",
			"kickoff_date": "2026-12-29",
			"venue": "Protective Stadium",
			"city": "Birmingham",
			"state": "AL",
			"neutral": true,
			"tv": "ESPN",
			"home_slug": "south-carolina",
			"away_slug": "east-carolina",
			"home_seed": 99,
			"away_seed": 99,
			"cfp": false
		},
		{
			"espn_id": "401874425",
			"name": "Pop-Tarts Bowl",
			"kickoff_utc": "2026-12-29T22:30Z",
			"kickoff_ct": "2026-12-29 16:30",
			"kickoff_date": "2026-12-29",
			"venue": "Camping World Stadium",
			"city": "Orlando",
			"state": "FL",
			"neutral": true,
			"tv": "ESPN",
			"home_slug": "clemson",
			"away_slug": "oklahoma-state",
			"home_seed": 99,
			"away_seed": 99,
			"cfp": false
		},
		{
			"espn_id": "401874426",
			"name": "Valero Alamo Bowl",
			"kickoff_utc": "2026-12-30T02:00Z",
			"kickoff_ct": "2026-12-29 20:00",
			"kickoff_date": "2026-12-29",
			"venue": "Alamodome",
			"city": "San Antonio",
			"state": "TX",
			"neutral": true,
			"tv": "ESPN",
			"home_slug": "oregon",
			"away_slug": "houston",
			"home_seed": 17,
			"away_seed": 18,
			"cfp": false
		},
		{
			"espn_id": "401874427",
			"name": "TaxSlayer Gator Bowl",
			"kickoff_utc": "2026-12-30T16:30Z",
			"kickoff_ct": "2026-12-30 10:30",
			"kickoff_date": "2026-12-30",
			"venue": "EverBank Stadium",
			"city": "Jacksonville",
			"state": "FL",
			"neutral": true,
			"tv": "ESPN",
			"home_slug": "auburn",
			"away_slug": "louisville",
			"home_seed": 23,
			"away_seed": 99,
			"cfp": false
		},
		{
			"espn_id": "401874428",
			"name": "Liberty Mutual Music City Bowl",
			"kickoff_utc": "2026-12-30T20:00Z",
			"kickoff_ct": "2026-12-30 14:00",
			"kickoff_date": "2026-12-30",
			"venue": "Nissan Stadium",
			"city": "Nashville",
			"state": "TN",
			"neutral": true,
			"tv": "ESPN",
			"home_slug": "kentucky",
			"away_slug": "penn-state",
			"home_seed": 24,
			"away_seed": 99,
			"cfp": false
		},
		{
			"espn_id": "401874429",
			"name": "ReliaQuest Bowl",
			"kickoff_utc": "2026-12-31T17:00Z",
			"kickoff_ct": "2026-12-31 11:00",
			"kickoff_date": "2026-12-31",
			"venue": "Raymond James Stadium",
			"city": "Tampa",
			"state": "FL",
			"neutral": true,
			"tv": "ESPN",
			"home_slug": "nebraska",
			"away_slug": "florida",
			"home_seed": 99,
			"away_seed": 19,
			"cfp": false
		},
		{
			"espn_id": "401874396",
			"name": "Old El Paso Sun Bowl",
			"kickoff_utc": "2026-12-31T19:00Z",
			"kickoff_ct": "2026-12-31 13:00",
			"kickoff_date": "2026-12-31",
			"venue": "Sun Bowl",
			"city": "El Paso",
			"state": "TX",
			"neutral": true,
			"tv": "CBS",
			"home_slug": "ucla",
			"away_slug": "smu",
			"home_seed": 15,
			"away_seed": 99,
			"cfp": false
		},
		{
			"espn_id": "401874430",
			"name": "Las Vegas Bowl",
			"kickoff_utc": "2026-12-31T20:45Z",
			"kickoff_ct": "2026-12-31 14:45",
			"kickoff_date": "2026-12-31",
			"venue": "Allegiant Stadium",
			"city": "Las Vegas",
			"state": "NV",
			"neutral": true,
			"tv": "ESPN",
			"home_slug": "ole-miss",
			"away_slug": "usc",
			"home_seed": 21,
			"away_seed": 12,
			"cfp": false
		},
		{
			"espn_id": "401874431",
			"name": "Kinder's Texas Bowl",
			"kickoff_utc": "2027-01-01T00:30Z",
			"kickoff_ct": "2026-12-31 18:30",
			"kickoff_date": "2026-12-31",
			"venue": "Reliant Stadium",
			"city": "Houston",
			"state": "TX",
			"neutral": true,
			"tv": "ESPN",
			"home_slug": "missouri",
			"away_slug": "baylor",
			"home_seed": 99,
			"away_seed": 99,
			"venue_cfbd": "NRG Stadium",
			"cfp": false
		},
		{
			"espn_id": "401874432",
			"name": "Ethos Citrus Bowl",
			"kickoff_utc": "2027-01-02T17:00Z",
			"kickoff_ct": "2027-01-02 11:00",
			"kickoff_date": "2027-01-02",
			"venue": "Camping World Stadium",
			"city": "Orlando",
			"state": "FL",
			"neutral": true,
			"tv": "ABC",
			"home_slug": "wisconsin",
			"away_slug": "oklahoma",
			"home_seed": 25,
			"away_seed": 14,
			"cfp": false
		},
		{
			"espn_id": "401874433",
			"name": "SERVPRO First Responder Bowl",
			"kickoff_utc": "2027-01-02T20:30Z",
			"kickoff_ct": "2027-01-02 14:30",
			"kickoff_date": "2027-01-02",
			"venue": "Gerald J. Ford Stadium",
			"city": "Dallas",
			"state": "TX",
			"neutral": true,
			"tv": "ABC",
			"home_slug": "louisiana-tech",
			"away_slug": "memphis",
			"home_seed": 99,
			"away_seed": 99,
			"cfp": false
		},
		{
			"espn_id": "401923399",
			"name": "Snoop Dogg Arizona Bowl",
			"kickoff_utc": "2027-01-02T21:30Z",
			"kickoff_ct": "2027-01-02 15:30",
			"kickoff_date": "2027-01-02",
			"venue": "Casino Del Sol Stadium",
			"city": "Tucson",
			"state": "AZ",
			"neutral": true,
			"tv": "CW",
			"home_slug": "north-dakota-state",
			"away_slug": "ohio",
			"home_seed": 99,
			"away_seed": 99,
			"venue_cfbd": "Arizona Stadium",
			"cfp": false
		},
		{
			"espn_id": "401874395",
			"name": "AutoZone Liberty Bowl",
			"kickoff_utc": "2027-01-03T00:30Z",
			"kickoff_ct": "2027-01-02 18:30",
			"kickoff_date": "2027-01-02",
			"venue": "Simmons Bank Liberty Stadium",
			"city": "Memphis",
			"state": "TN",
			"neutral": true,
			"tv": "ABC",
			"home_slug": "lsu",
			"away_slug": "iowa-state",
			"home_seed": 99,
			"away_seed": 99,
			"cfp": false
		}
	],
	not_rowed_tbd: [
		{
			"espn_id": "401874299",
			"name": "College Football Playoff Quarterfinal at the Vrbo Fiesta Bowl",
			"kickoff_utc": "2026-12-31T00:30Z",
			"kickoff_ct": "2026-12-30 18:30",
			"kickoff_date": "2026-12-30",
			"venue": "State Farm Stadium",
			"city": "Glendale",
			"state": "AZ",
			"neutral": true,
			"tv": "TNT",
			"home": "Utah",
			"away": "TBD"
		},
		{
			"espn_id": "401874320",
			"name": "College Football Playoff Quarterfinal at the Goodyear Cotton Bowl Classic",
			"kickoff_utc": "2027-01-01T17:00Z",
			"kickoff_ct": "2027-01-01 11:00",
			"kickoff_date": "2027-01-01",
			"venue": "AT&T Stadium",
			"city": "Arlington",
			"state": "TX",
			"neutral": true,
			"tv": "TNT",
			"home": "Notre Dame",
			"away": "TBD"
		},
		{
			"espn_id": "401874342",
			"name": "College Football Playoff Quarterfinal at the Chick-fil-A Peach Bowl",
			"kickoff_utc": "2027-01-01T21:00Z",
			"kickoff_ct": "2027-01-01 15:00",
			"kickoff_date": "2027-01-01",
			"venue": "Mercedes-Benz Stadium",
			"city": "Atlanta",
			"state": "GA",
			"neutral": true,
			"tv": "ABC/ESPN",
			"home": "Georgia",
			"away": "TBD"
		},
		{
			"espn_id": "401874321",
			"name": "College Football Playoff Quarterfinal at the Rose Bowl Presented by Prudential",
			"kickoff_utc": "2027-01-02T01:00Z",
			"kickoff_ct": "2027-01-01 19:00",
			"kickoff_date": "2027-01-01",
			"venue": "Rose Bowl",
			"city": "Pasadena",
			"state": "CA",
			"neutral": true,
			"tv": "ESPN",
			"home": "Wake Forest",
			"away": "TBD"
		},
		{
			"espn_id": "401874300",
			"name": "College Football Playoff Semifinal at the Capital One Orange Bowl",
			"kickoff_utc": "2027-01-15T00:30Z",
			"kickoff_ct": "2027-01-14 18:30",
			"kickoff_date": "2027-01-14",
			"venue": "Hard Rock Stadium",
			"city": "Miami Gardens",
			"state": "FL",
			"neutral": true,
			"tv": "TNT",
			"home": "TBD",
			"away": "TBD"
		},
		{
			"espn_id": "401874301",
			"name": "College Football Playoff Semifinal at the Allstate Sugar Bowl",
			"kickoff_utc": "2027-01-16T00:30Z",
			"kickoff_ct": "2027-01-15 18:30",
			"kickoff_date": "2027-01-15",
			"venue": "Caesars Superdome",
			"city": "New Orleans",
			"state": "LA",
			"neutral": true,
			"tv": "ABC/ESPN",
			"home": "TBD",
			"away": "TBD"
		},
		{
			"espn_id": "401874322",
			"name": "College Football Playoff National Championship Presented by AT&T",
			"kickoff_utc": "2027-01-26T00:30Z",
			"kickoff_ct": "2027-01-25 18:30",
			"kickoff_date": "2027-01-25",
			"venue": "Allegiant Stadium",
			"city": "Las Vegas",
			"state": "NV",
			"neutral": true,
			"tv": "ABC/ESPN",
			"home": "TBD",
			"away": "TBD"
		}
	]
}.games;
var BY_KEY = new Map(rows.map((r) => [`${r.kickoff_date}|${r.away_slug}|${r.home_slug}`, r]));
/** Short display name: drop the title sponsor where ESPN's name carries one we can strip safely. */
function bowlLabel(name) {
	if (/College Football Playoff First Round/i.test(name)) return "CFP first round";
	return name;
}
/** Bowl / CFP label for a stamped postseason game, or null. */
function postseasonGame(g) {
	const r = BY_KEY.get(`${g.kickoffDate}|${g.awaySlug}|${g.homeSlug}`);
	if (!r) return null;
	return {
		label: r.cfp ? `CFP first round · #${r.away_seed} at #${r.home_seed}` : bowlLabel(r.name),
		cfp: r.cfp,
		homeSeed: r.home_seed,
		awaySeed: r.away_seed
	};
}
rows.length;
var VIEW_OPTIONS = [
	{
		key: "all",
		label: "All FBS"
	},
	{
		key: "top25",
		label: "Top 25"
	},
	{
		key: "conf",
		label: "Conference"
	}
];
function searchForView(view, conf, week) {
	const base = { w: week === defaultWeek(todayChicago()) ? void 0 : week };
	if (view !== "all") base.view = view;
	if (view === "conf" && conf !== "All") base.conf = conf;
	return base;
}
function SchedulePage() {
	const { week, games, filtered, view, conf } = Route$15.useLoaderData();
	const prev = week > 0 ? week - 1 : null;
	const next = week < 16 ? week + 1 : null;
	const featured = selectWeekScopedFeatured(week, games);
	const emptyCopy = (0, import_react.useMemo)(() => {
		if (view === "top25") return {
			title: "No Top 25 games this week",
			body: "Nothing on the slate matches a team in the HX or last stamped AP Top 25. Try All FBS or pick another week."
		};
		if (view === "conf" && conf !== "All") return {
			title: `No ${conf} games this week`,
			body: `Week ${week} has no matchups with a ${conf} team. Try another conference or switch to All FBS.`
		};
		if (view === "conf") return {
			title: "Pick a conference",
			body: "Choose a conference below to filter the slate."
		};
		return {
			title: "No FBS games on the board",
			body: "This week has no HASHMARK matchup on the board."
		};
	}, [
		view,
		conf,
		week
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHead, {
			kicker: week === 16 ? `Week ${week} · Bowls and the CFP first round` : `Week ${week} · The slate`,
			title: week === 16 ? "Bowl season slate" : `Week ${week} slate`,
			lede: "HASHMARK spread and win% from HX. FCS opponents are unrated — Vegas line only, no invented HASHMARK spread. FINAL is locked on the tape. Sorted by kick, America/Chicago."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mb-5 flex gap-2 overflow-x-auto pb-1",
			role: "tablist",
			"aria-label": "Schedule filter",
			children: VIEW_OPTIONS.map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/schedule",
				search: searchForView(opt.key, conf, week),
				role: "tab",
				"aria-selected": view === opt.key,
				className: cn("inline-flex h-11 shrink-0 items-center rounded-full px-4 text-sm transition-colors duration-150", view === opt.key ? "bg-accent text-accent-fg" : "bg-raised text-muted hover:text-fg"),
				children: opt.label
			}, opt.key))
		}),
		view === "conf" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfPills, {
			value: conf,
			to: "/schedule",
			searchFor: (c) => ({
				view: "conf",
				...week !== defaultWeek(todayChicago()) ? { w: week } : {},
				...c === "All" ? {} : { conf: c }
			})
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mb-4 text-xs tabular text-faint",
			children: [
				filtered.length,
				" of ",
				games.length,
				" games",
				view === "top25" ? " · Top 25 · HX or last stamped AP" : null,
				view === "conf" && conf !== "All" ? ` · ${conf}` : null,
				view === "all" ? " · All FBS" : null
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-5 flex items-center justify-between gap-3",
			children: [
				prev !== null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					variant: "outline",
					size: "sm",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/schedule",
						search: searchForView(view, conf, prev),
						"aria-label": `Week ${prev}`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "size-4" }),
							"Week ",
							prev
						]
					})
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "outline",
					size: "sm",
					disabled: true,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "size-4" }), "Week 0"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-center font-mono text-[11px] uppercase tracking-[0.14em] text-faint",
					children: [
						"Week ",
						week,
						" · CT"
					]
				}),
				next !== null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					variant: "outline",
					size: "sm",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/schedule",
						search: searchForView(view, conf, next),
						"aria-label": `Week ${next}`,
						children: [
							"Week ",
							next,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-4" })
						]
					})
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {})
			]
		}),
		featured ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WeekScopedFeatured, { game: featured }) : null,
		filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "font-display text-2xl tracking-wide",
			children: emptyCopy.title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-sm leading-relaxed text-muted",
			children: emptyCopy.body
		})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
			className: "overflow-hidden p-0 sm:p-0",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "divide-y divide-line",
				children: filtered.map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScheduleRow, { game: g }, g.id))
			})
		})
	] });
}
function WeekScopedFeatured({ game: g }) {
	const pred = predictMatchup({
		hxRating: g.homeHx,
		offenseRating: g.homeOff,
		defenseRating: g.homeDef
	}, {
		hxRating: g.awayHx,
		offenseRating: g.awayOff,
		defenseRating: g.awayDef
	}, { neutral: g.neutral });
	const hxLine = favoriteLine(g.homeShort, g.awayShort, pred.spread);
	const book = featuredBook(g);
	const bookLine = book ? favoriteLine(g.homeShort, g.awayShort, book.spread) : null;
	const kick = g.kickoffAt ? formatKickCt(g.kickoffAt) : formatKickDayTitle(null, g.kickoffDate);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
		className: "mb-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "font-mono text-[11px] uppercase tracking-[0.18em] text-faint",
				children: [
					"Week ",
					g.week,
					" featured · ",
					postseasonGame(g)?.label ?? g.location
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-2 flex flex-wrap items-center gap-x-2 gap-y-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeamMark, {
							slug: g.awaySlug,
							color: g.awayColor
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-display text-2xl tracking-wide",
							children: g.awayName
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-faint",
						children: "@"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeamMark, {
							slug: g.homeSlug,
							color: g.homeColor
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-display text-2xl tracking-wide",
							children: g.homeName
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-1 text-sm text-muted",
				children: [
					formatKickDayTitle(g.kickoffAt, g.kickoffDate),
					" · ",
					kick,
					g.tv ? ` · ${g.tv}` : ""
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 grid grid-cols-2 gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LineStat, {
					label: "HASHMARK",
					value: hxLine
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LineStat, {
					label: book?.label ?? "Vegas",
					value: book && bookLine ? bookLine : null,
					sub: book && book.total !== "—" ? `O/U ${book.total}` : book ? "Total not posted" : null
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				variant: "outline",
				size: "sm",
				className: "mt-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/matchup",
					search: {
						home: g.homeSlug,
						away: g.awaySlug
					},
					children: "Open matchup"
				})
			})
		]
	});
}
function ScheduleRow({ game: g }) {
	const vegasOnly = isVegasOnlyFcs(g);
	const unrated = g.hxUnrated === true;
	const pred = vegasOnly || unrated ? null : predictMatchup({
		hxRating: g.homeHx,
		offenseRating: g.homeOff,
		defenseRating: g.homeDef
	}, {
		hxRating: g.awayHx,
		offenseRating: g.awayOff,
		defenseRating: g.awayDef
	}, { neutral: g.neutral });
	const hxLine = pred ? favoriteLine(g.homeShort, g.awayShort, pred.spread) : null;
	const hxWin = pred ? pred.spread >= 0 ? pred.homeWinPct : pred.awayWinPct : null;
	const vegasLine = g.vegasSpread == null ? null : favoriteLine(g.homeShort, g.awayShort, g.vegasSpread);
	const flip = pred ? isWinnerFlip(pred, g.vegasSpread) : false;
	const chips = pred ? matchupChips(pred, {
		neutral: g.neutral,
		vegasSpread: g.vegasSpread,
		status: g.status
	}) : [];
	const fbsSlug = g.homeSlug.startsWith("fcs-") ? g.awaySlug : g.homeSlug;
	const post = postseasonGame(g);
	const inner = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-wrap items-start justify-between gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [
						chips.map((chip) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeskChip, {
							tone: chip.tone,
							children: chip.label
						}, chip.kind)),
						vegasOnly ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeskChip, {
							tone: "muted",
							children: "Vegas-only"
						}) : null,
						unrated ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeskChip, {
							tone: "muted",
							children: "No pregame HX"
						}) : null,
						needsRowFinalChip(chips, g.status) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeskChip, {
							tone: "accent",
							children: "Final"
						}) : null,
						g.headline === "IN_PROGRESS" && g.status !== "final" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeskChip, {
							tone: "accent",
							children: "In progress"
						}) : null
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-2 flex flex-wrap items-center gap-x-2 gap-y-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeamMark, {
								slug: g.awaySlug,
								color: g.awayColor
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-medium",
								children: g.awayName
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-faint",
							children: g.neutral ? "vs" : "@"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeamMark, {
								slug: g.homeSlug,
								color: g.homeColor
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-medium",
								children: g.homeName
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 text-sm text-muted",
					children: [
						post ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-fg",
							"data-testid": "bowl-name",
							children: [post.label, " · "]
						}) : null,
						g.neutral ? "Neutral site" : null,
						g.neutral && g.location ? " · " : null,
						g.location
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-0.5 font-mono text-xs tabular text-muted sm:hidden",
					children: [
						formatKickDayTitle(g.kickoffAt, g.kickoffDate),
						g.kickoffAt ? ` · ${formatKickCt(g.kickoffAt)}` : "",
						g.tv ? ` · ${g.tv}` : ""
					]
				}),
				flip && hxLine ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 text-sm text-warn",
					children: [
						"HASHMARK takes ",
						hxLine,
						" · Vegas has ",
						vegasLine ?? "the other side"
					]
				}) : null
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "hidden shrink-0 text-right font-mono text-sm tabular text-muted sm:block",
			children: [
				formatKickDayTitle(g.kickoffAt, g.kickoffDate),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
				formatKickCt(g.kickoffAt),
				g.tv ? ` · ${g.tv}` : ""
			]
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-3 grid grid-cols-2 gap-3 sm:mt-4 sm:grid-cols-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LineStat, {
				label: "HASHMARK",
				value: hxLine && hxWin != null ? hxLine : null,
				sub: hxLine && hxWin != null ? `${fmtPct(hxWin * 100, 1)} to win` : null,
				empty: vegasOnly ? "FCS opponent · unrated" : unrated ? "No pregame HX" : "Not rated"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LineStat, {
				label: "Vegas",
				...vegasParts(vegasLine, g.vegasTotal)
			}),
			g.status === "final" && g.homeScore != null && g.awayScore != null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LineStat, {
				label: "FINAL",
				value: `${g.awayShort} ${g.awayScore}–${g.homeScore} ${g.homeShort}`,
				className: "col-span-2 sm:col-span-1"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LineStat, {
				label: "Kick",
				value: g.tv ? `${formatKickCt(g.kickoffAt)} · ${g.tv}` : formatKickCt(g.kickoffAt),
				className: "hidden sm:block"
			})
		]
	})] });
	if (vegasOnly) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: "/teams/$slug",
		params: { slug: fbsSlug },
		className: "block px-4 py-4 transition-colors duration-150 hover:bg-raised sm:px-5",
		children: inner
	}) });
	const isFinal = g.status === "final" && g.homeScore != null && g.awayScore != null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: isFinal ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: "/games/$key",
		params: { key: gameKey(g.kickoffDate, g.awaySlug, g.homeSlug) },
		className: "block px-4 py-4 transition-colors duration-150 hover:bg-raised sm:px-5",
		children: inner
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: "/matchup",
		search: {
			home: g.homeSlug,
			away: g.awaySlug,
			...g.neutral ? { neutral: true } : {}
		},
		className: "block px-4 py-4 transition-colors duration-150 hover:bg-raised sm:px-5",
		children: inner
	}) });
}
//#endregion
export { SchedulePage as component };
