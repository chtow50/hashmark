//#region node_modules/.nitro/vite/services/ssr/assets/landscape-BMtLlF6-.js
var ADJ = "CFBD, opponent-adjusted";
var RAW = "CFBD play-by-play, raw";
var FF = "CFBD season advanced, raw";
var BOX = "cfbstats box";
var LANDSCAPE_METRICS = {
	epa: {
		key: "epa",
		label: "Offensive adjusted EPA per play",
		short: "Off EPA/play",
		hi: true,
		digits: 3,
		suffix: "",
		signed: true,
		def: "Expected points added per offensive play, adjusted for opposing defenses.",
		src: ADJ
	},
	oepa: {
		key: "oepa",
		label: "Defensive adjusted EPA per play allowed",
		short: "Def EPA/play",
		hi: false,
		digits: 3,
		suffix: "",
		signed: true,
		def: "Expected points allowed per play, adjusted for opposing offenses. Lower is better.",
		src: ADJ
	},
	sr: {
		key: "sr",
		label: "Offensive success rate",
		short: "Success rate",
		hi: true,
		digits: 1,
		suffix: "%",
		def: "Share of plays that keep the offense on schedule. Opponent-adjusted.",
		src: ADJ
	},
	osr: {
		key: "osr",
		label: "Success rate allowed",
		short: "Success rate",
		hi: false,
		digits: 1,
		suffix: "%",
		def: "Opponent success rate, adjusted for opposing offenses. Lower is better.",
		src: ADJ
	},
	xpl: {
		key: "xpl",
		label: "Offensive explosiveness",
		short: "Explosiveness",
		hi: true,
		digits: 3,
		suffix: "",
		def: "Average EPA on successful plays: how big the good plays are. Opponent-adjusted.",
		src: ADJ
	},
	oxpl: {
		key: "oxpl",
		label: "Explosiveness allowed",
		short: "Explosiveness",
		hi: false,
		digits: 3,
		suffix: "",
		def: "Average EPA on opponents' successful plays. Lower is better.",
		src: ADJ
	},
	ly: {
		key: "ly",
		label: "Offensive line yards",
		short: "Line yards",
		hi: true,
		digits: 2,
		suffix: "",
		def: "Rushing yards credited to the line per carry. Opponent-adjusted.",
		src: ADJ
	},
	oly: {
		key: "oly",
		label: "Line yards allowed",
		short: "Line yards",
		hi: false,
		digits: 2,
		suffix: "",
		def: "Opponent line yards per carry. Lower is better.",
		src: ADJ
	},
	hav: {
		key: "hav",
		label: "Defensive havoc rate",
		short: "Havoc",
		hi: true,
		digits: 1,
		suffix: "%",
		def: "Share of defensive plays with a TFL, forced fumble, interception, or pass breakup.",
		src: RAW
	},
	ohav: {
		key: "ohav",
		label: "Havoc allowed",
		short: "Havoc",
		hi: false,
		digits: 1,
		suffix: "%",
		def: "Share of offensive plays with a havoc event against. Lower is better.",
		src: RAW
	},
	ppg: {
		key: "ppg",
		label: "Points per game",
		short: "Pts/G",
		hi: true,
		digits: 1,
		suffix: "",
		def: "Points scored divided by games.",
		src: BOX
	},
	oppg: {
		key: "oppg",
		label: "Points allowed per game",
		short: "Opp Pts/G",
		hi: false,
		digits: 1,
		suffix: "",
		def: "Opponent points divided by games.",
		src: BOX
	},
	ppoOff: {
		key: "ppoOff",
		label: "Points per scoring chance",
		short: "Pts/chance",
		hi: true,
		digits: 2,
		suffix: "",
		def: "Average points on drives that reach the opponent's 40 or closer.",
		src: FF
	},
	ppoDef: {
		key: "ppoDef",
		label: "Points allowed per scoring chance",
		short: "Pts/chance",
		hi: false,
		digits: 2,
		suffix: "",
		def: "Points allowed per opponent drive that reaches this defense's 40 or closer. Lower is better.",
		src: FF
	},
	fpOff: {
		key: "fpOff",
		label: "Average drive start",
		short: "Drive start",
		hi: true,
		digits: 1,
		suffix: "",
		def: "Average offensive drive start as an own-yard line.",
		src: FF
	},
	fpDef: {
		key: "fpDef",
		label: "Opponent average drive start",
		short: "Drive start",
		hi: false,
		digits: 1,
		suffix: "",
		def: "Opponents' average drive start as their own-yard line. Lower is better.",
		src: FF
	},
	hx: {
		key: "hx",
		label: "HX rating",
		short: "HX",
		hi: true,
		digits: 2,
		suffix: "",
		def: "HASHMARK's one team rating, refit weekly from results.",
		src: "HX board"
	},
	sos: {
		key: "sos",
		label: "Schedule played (avg opponent HX)",
		short: "Schedule played",
		hi: true,
		digits: 2,
		suffix: "",
		def: "Average HX of FBS opponents already played. Higher means a tougher schedule.",
		src: "HASHMARK SOR board"
	}
};
/** Off / def pairs for the team-page percentile bars (offense left, defense right). */
var PROFILE_PAIRS = [
	{
		label: "EPA per play",
		off: "epa",
		def: "oepa"
	},
	{
		label: "Success rate",
		off: "sr",
		def: "osr"
	},
	{
		label: "Explosiveness",
		off: "xpl",
		def: "oxpl"
	},
	{
		label: "Points per chance",
		off: "ppoOff",
		def: "ppoDef"
	},
	{
		label: "Drive start",
		off: "fpOff",
		def: "fpDef"
	},
	{
		label: "Line yards",
		off: "ly",
		def: "oly"
	},
	{
		label: "Havoc",
		off: "ohav",
		def: "hav"
	}
];
var AXIS_PRESETS = [
	{
		key: "epa",
		label: "Offense vs defense (EPA)",
		x: "epa",
		y: "oepa",
		xCaption: "Offense: adjusted EPA/play →",
		yCaption: "Defense: adjusted EPA/play allowed (better ↑)",
		quadrants: {
			tr: "Elite both sides",
			br: "Explosive offense",
			tl: "Lockdown defense",
			bl: "Rebuilding"
		}
	},
	{
		key: "sr",
		label: "Success rate",
		x: "sr",
		y: "osr",
		xCaption: "Offense: success rate →",
		yCaption: "Defense: success rate allowed (better ↑)",
		quadrants: {
			tr: "On schedule both ways",
			br: "Offense stays ahead",
			tl: "Defense gets off the field",
			bl: "Behind the sticks"
		}
	},
	{
		key: "xpl",
		label: "Explosiveness",
		x: "xpl",
		y: "oxpl",
		xCaption: "Offense: explosiveness →",
		yCaption: "Defense: explosiveness allowed (better ↑)",
		quadrants: {
			tr: "Hits big, allows few",
			br: "Big-play offense",
			tl: "Nothing over the top",
			bl: "Gives up chunks"
		}
	},
	{
		key: "hx",
		label: "HX vs schedule",
		x: "hx",
		y: "sos",
		xCaption: "HX rating →",
		yCaption: "Schedule played: avg opponent HX (tougher ↑)",
		quadrants: {
			tr: "Strong vs a tough slate",
			br: "Strong, softer slate",
			tl: "Tested, came up short",
			bl: "Soft slate, struggling"
		}
	}
];
var presetOf = (k) => AXIS_PRESETS.find((p) => p.key === k) ?? AXIS_PRESETS[0];
function metricValue(t, key) {
	if (key === "hx") return t.hxRating;
	if (key === "sos") return t.sosPlayed;
	const v = t.v[key];
	return v == null || !Number.isFinite(v) ? null : v;
}
function mean(values) {
	const xs = values.filter((v) => v != null && Number.isFinite(v));
	if (!xs.length) return null;
	return xs.reduce((s, v) => s + v, 0) / xs.length;
}
/** 1-based competition rank among all teams with a value (best = 1), plus the pool size. */
function rankIn(teams, key, value) {
	if (value == null) return null;
	const hi = LANDSCAPE_METRICS[key].hi;
	let better = 0;
	let n = 0;
	for (const t of teams) {
		const v = metricValue(t, key);
		if (v == null) continue;
		n += 1;
		if (hi ? v > value : v < value) better += 1;
	}
	return {
		rank: better + 1,
		n
	};
}
/** 0–100 percentile from a rank (100 = best in FBS). */
function pctFromRank(rank, n) {
	return n < 2 ? 50 : Math.round((n - rank) / (n - 1) * 100);
}
function fmtMetric(key, v) {
	if (v == null) return "—";
	const m = LANDSCAPE_METRICS[key];
	const s = Math.abs(v).toFixed(m.digits);
	return (v < 0 ? "−" : m.signed && v > 0 ? "+" : "") + s + m.suffix;
}
var LANDSCAPE_FILTERS = [
	"All",
	"Top 25",
	"SEC",
	"Big Ten",
	"Big 12",
	"ACC",
	"Pac-12",
	"G6",
	"Independent"
];
var G6 = /* @__PURE__ */ new Set([
	"Mountain West",
	"American",
	"Sun Belt",
	"CUSA",
	"MAC",
	"Pac-12"
]);
function inLandscapeFilter(t, f) {
	if (f === "All") return true;
	if (f === "Top 25") return t.hxRank <= 25;
	if (f === "G6") return G6.has(t.conference);
	return t.conference === f;
}
/** Percentile tier color (CSS var) for a 0–100 percentile. */
function tierColor(p) {
	if (p >= 80) return "var(--color-up)";
	if (p >= 60) return "color-mix(in srgb, var(--color-up) 55%, var(--color-accent))";
	if (p >= 40) return "var(--color-accent)";
	if (p >= 20) return "var(--color-warn)";
	return "var(--color-down)";
}
/** Team colors are often near-black on HASHMARK's dark surface; lift dark ones (keeping hue) so dots and bars stay visible. */
function readableTeamColor(hex) {
	const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
	if (!m) return "#a3a29b";
	const n = parseInt(m[1], 16);
	const r = (n >> 16 & 255) / 255;
	const g = (n >> 8 & 255) / 255;
	const b = (n & 255) / 255;
	const max = Math.max(r, g, b);
	const min = Math.min(r, g, b);
	let l = (max + min) / 2;
	const d = max - min;
	let s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
	let h = 0;
	if (d !== 0) {
		if (max === r) h = (g - b) / d % 6;
		else if (max === g) h = (b - r) / d + 2;
		else h = (r - g) / d + 4;
		h *= 60;
		if (h < 0) h += 360;
	}
	if (l >= .45) return "#" + m[1].toLowerCase();
	l = s < .12 ? .62 : .58;
	s = Math.min(1, s < .12 ? s : Math.max(s, .55));
	const c = (1 - Math.abs(2 * l - 1)) * s;
	const x = c * (1 - Math.abs(h / 60 % 2 - 1));
	const mm = l - c / 2;
	const [r1, g1, b1] = h < 60 ? [
		c,
		x,
		0
	] : h < 120 ? [
		x,
		c,
		0
	] : h < 180 ? [
		0,
		c,
		x
	] : h < 240 ? [
		0,
		x,
		c
	] : h < 300 ? [
		x,
		0,
		c
	] : [
		c,
		0,
		x
	];
	const to = (v) => Math.round((v + mm) * 255);
	return "#" + (1 << 24 | to(r1) << 16 | to(g1) << 8 | to(b1)).toString(16).slice(1);
}
//#endregion
export { fmtMetric as a, metricValue as c, rankIn as d, readableTeamColor as f, PROFILE_PAIRS as i, pctFromRank as l, LANDSCAPE_FILTERS as n, inLandscapeFilter as o, tierColor as p, LANDSCAPE_METRICS as r, mean as s, AXIS_PRESETS as t, presetOf as u };
