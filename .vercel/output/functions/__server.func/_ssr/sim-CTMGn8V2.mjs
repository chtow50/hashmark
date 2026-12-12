import { o as __toESM } from "../_runtime.mjs";
import { a as toElo, i as spreadFromDiff, r as predictMatchup, t as MODEL } from "./model-BInf_rbv.mjs";
import { t as __exportAll } from "./rolldown-runtime-D7D4PA-g.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { S as useNavigate, w as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as Play, f as Dices, i as Sparkles, o as RotateCcw, u as ImageDown, v as ArrowLeftRight } from "../_libs/lucide-react.mjs";
import { Ft as Panel, I as TeamMark, Lt as TeamSelect, Pt as PageHead, x as Route$14, zt as cn } from "./router-J9ZiyuZ6.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/sim-CTMGn8V2.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* Simulations hub (client-safe, pure). Every probability here comes from the one HX matchup map in
* ./model.ts (Elo = 1500 + 55·HX, home field 60 Elo on campus, P = 1/(1+10^(-d/400)), quadratic spread).
* Nothing here is a second rating. Monte Carlo draws are Bernoulli on that P, the same engine as
* scripts/hx-sim-10k.mjs. The free hub reports advancement through the title game only: the per-team
* championship number stays off free surfaces, so it is never computed here.
*/
var LN10 = Math.log(10);
/** Limit of spread / Φ⁻¹(P) as the gap goes to zero: spreadA · 1600 / (ln 10 · √(2π)). */
var SIGMA_AT_PICKEM = MODEL.spreadA * 4 * MODEL.eloDenom / (LN10 * Math.sqrt(2 * Math.PI));
function hxMatch(a, b, venue) {
	const neutral = venue === "n";
	const home = venue === "b" ? b : a;
	const away = venue === "b" ? a : b;
	const pred = predictMatchup(home, away, { neutral });
	const homeDiff = toElo(home.hxRating) - toElo(away.hxRating) + (neutral ? 0 : MODEL.homeFieldElo);
	const diff = venue === "b" ? -homeDiff : homeDiff;
	const pA = 1 / (1 + 10 ** (-diff / MODEL.eloDenom));
	const spread = spreadFromDiff(diff);
	return {
		diff,
		pA,
		spread,
		total: pred.total,
		sigma: impliedSigma(spread, pA)
	};
}
/** Standard normal CDF (Abramowitz–Stegun 7.1.26 erf, |err| < 1.5e-7). */
function normCdf(x) {
	const z = Math.abs(x) / Math.SQRT2;
	const t = 1 / (1 + .3275911 * z);
	const y = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - .284496736) * t + .254829592) * t * Math.exp(-z * z);
	return x >= 0 ? .5 * (1 + y) : .5 * (1 - y);
}
/** Inverse standard normal CDF (Acklam). */
function normInv(p) {
	const a = [
		-39.69683028665376,
		220.9460984245205,
		-275.9285104469687,
		138.357751867269,
		-30.66479806614716,
		2.506628277459239
	];
	const b = [
		-54.47609879822406,
		161.5858368580409,
		-155.6989798598866,
		66.80131188771972,
		-13.28068155288572
	];
	const c = [
		-.007784894002430293,
		-.3223964580411365,
		-2.400758277161838,
		-2.549732539343734,
		4.374664141464968,
		2.938163982698783
	];
	const d = [
		.007784695709041462,
		.3224671290700398,
		2.445134137142996,
		3.754408661907416
	];
	const q0 = Math.min(Math.max(p, 1e-12), 1 - 1e-12);
	if (q0 < .02425) {
		const q = Math.sqrt(-2 * Math.log(q0));
		return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
	}
	if (q0 > .97575) {
		const q = Math.sqrt(-2 * Math.log(1 - q0));
		return -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
	}
	const q = q0 - .5;
	const r = q * q;
	return (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
}
/**
* Margin standard deviation that makes Normal(spread, σ) agree with HX's own win probability:
* σ = spread / Φ⁻¹(P). Not a fitted constant — it is read off the two numbers HX already publishes.
*/
function impliedSigma(spread, p) {
	const z = normInv(p);
	if (Math.abs(z) < 1e-6 || Math.abs(spread) < 1e-6) return SIGMA_AT_PICKEM;
	return spread / z;
}
function normPdf(x, mu, sigma) {
	const z = (x - mu) / sigma;
	return Math.exp(-.5 * z * z) / (sigma * Math.sqrt(2 * Math.PI));
}
function marginBands(m) {
	const P = (x) => normCdf((x - m.spread) / m.sigma);
	return {
		aBig: 1 - P(16.5),
		aTwo: P(16.5) - P(8.5),
		oneScore: P(8.5) - P(-8.5),
		bTwo: P(-8.5) - P(-16.5),
		bBig: P(-16.5),
		upset: Math.min(m.pA, 1 - m.pA)
	};
}
/** Seeded PRNG (mulberry32) so a run can be repeated. */
function rng(seed) {
	let s = seed >>> 0;
	return () => {
		s = s + 1831565813 >>> 0;
		let t = s;
		t = Math.imul(t ^ t >>> 15, t | 1);
		t ^= t + Math.imul(t ^ t >>> 7, t | 61);
		return ((t ^ t >>> 14) >>> 0) / 4294967296;
	};
}
function gauss(rand) {
	let u = 0;
	while (u === 0) u = rand();
	return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rand());
}
/**
* One simulated scoreline from HX: margin ~ Normal(spread, σ), split around the HX total.
* A tie after rounding goes to overtime (3 points to the side the raw draw favored). Illustration only.
*/
function simScore(m, rand) {
	const raw = m.spread + m.sigma * gauss(rand);
	const tot = Math.max(20, m.total + .6 * m.sigma * gauss(rand));
	let margin = Math.round(raw);
	let ot = false;
	if (margin === 0) {
		margin = raw >= 0 ? 3 : -3;
		ot = true;
	}
	let a = Math.round((tot + margin) / 2);
	let b = a - margin;
	if (b < 0) {
		a -= b;
		b = 0;
	}
	if (a < 0) {
		b -= a;
		a = 0;
	}
	return {
		a,
		b,
		margin: a - b,
		ot
	};
}
/** Final CFP ranking Dec 6, 2026 → 12-team field (collegefootballplayoff.com bracket PDF, NCAA.com, ESPN). */
var CFP_SEEDS = [
	{
		seed: 1,
		slug: "georgia"
	},
	{
		seed: 2,
		slug: "utah"
	},
	{
		seed: 3,
		slug: "notre-dame"
	},
	{
		seed: 4,
		slug: "wake-forest"
	},
	{
		seed: 5,
		slug: "texas"
	},
	{
		seed: 6,
		slug: "tennessee"
	},
	{
		seed: 7,
		slug: "miami"
	},
	{
		seed: 8,
		slug: "byu"
	},
	{
		seed: 9,
		slug: "indiana"
	},
	{
		seed: 10,
		slug: "texas-tech"
	},
	{
		seed: 11,
		slug: "iowa"
	},
	{
		seed: 12,
		slug: "boise-state"
	}
];
var CFP_SOURCES = [
	{
		label: "CFP official bracket (PDF, Dec 6)",
		url: "https://collegefootballplayoff.com/documents/download/2026/12/7/2027_StandardizedBracket_seeds_1206.pdf"
	},
	{
		label: "CFP 2026-27 schedule",
		url: "https://collegefootballplayoff.com/sports/football/schedule/2026-27"
	},
	{
		label: "NCAA.com bracket and schedule",
		url: "https://www.ncaa.com/news/football/article/2026-12-06/college-football-playoff-bracket-schedule-rankings-seeds"
	}
];
/** Order matters: games only reference earlier games. */
var CFP_GAMES = [
	{
		id: "r1-bb",
		round: "r1",
		name: "CFP First Round",
		kickCt: "Fri Dec 18 · 7:00 pm CT",
		site: "Provo, Utah",
		tv: "ESPN",
		top: { seed: 8 },
		bottom: { seed: 9 },
		campus: true
	},
	{
		id: "r1-ti",
		round: "r1",
		name: "CFP First Round",
		kickCt: "Sat Dec 19 · 11:00 am CT",
		site: "Knoxville, Tenn.",
		tv: "ABC/ESPN",
		top: { seed: 6 },
		bottom: { seed: 11 },
		campus: true
	},
	{
		id: "r1-tb",
		round: "r1",
		name: "CFP First Round",
		kickCt: "Sat Dec 19 · 2:30 pm CT",
		site: "Austin, Texas",
		tv: "TNT/truTV/HBO Max",
		top: { seed: 5 },
		bottom: { seed: 12 },
		campus: true
	},
	{
		id: "r1-mt",
		round: "r1",
		name: "CFP First Round",
		kickCt: "Sat Dec 19 · 6:30 pm CT",
		site: "Miami Gardens, Fla.",
		tv: "TNT/truTV/HBO Max",
		top: { seed: 7 },
		bottom: { seed: 10 },
		campus: true
	},
	{
		id: "qf-fiesta",
		round: "qf",
		name: "Fiesta Bowl",
		kickCt: "Wed Dec 30 · 6:30 pm CT",
		site: "Glendale, Ariz.",
		tv: "TNT/truTV/HBO Max",
		top: { seed: 2 },
		bottom: { from: "r1-mt" },
		campus: false
	},
	{
		id: "qf-cotton",
		round: "qf",
		name: "Cotton Bowl",
		kickCt: "Fri Jan 1 · 11:00 am CT",
		site: "Arlington, Texas",
		tv: "TNT/truTV/HBO Max",
		top: { seed: 3 },
		bottom: { from: "r1-ti" },
		campus: false
	},
	{
		id: "qf-peach",
		round: "qf",
		name: "Peach Bowl",
		kickCt: "Fri Jan 1 · 3:00 pm CT",
		site: "Atlanta",
		tv: "ABC/ESPN",
		top: { seed: 1 },
		bottom: { from: "r1-bb" },
		campus: false
	},
	{
		id: "qf-rose",
		round: "qf",
		name: "Rose Bowl",
		kickCt: "Fri Jan 1 · 7:00 pm CT",
		site: "Pasadena, Calif.",
		tv: "ESPN",
		top: { seed: 4 },
		bottom: { from: "r1-tb" },
		campus: false
	},
	{
		id: "sf-orange",
		round: "sf",
		name: "Orange Bowl",
		kickCt: "Thu Jan 14 · 6:30 pm CT",
		site: "Miami Gardens, Fla.",
		tv: "TNT/truTV/HBO Max",
		top: { from: "qf-peach" },
		bottom: { from: "qf-rose" },
		campus: false
	},
	{
		id: "sf-sugar",
		round: "sf",
		name: "Sugar Bowl",
		kickCt: "Fri Jan 15 · 6:30 pm CT",
		site: "New Orleans",
		tv: "ABC/ESPN",
		top: { from: "qf-cotton" },
		bottom: { from: "qf-fiesta" },
		campus: false
	},
	{
		id: "nc",
		round: "nc",
		name: "CFP National Championship",
		kickCt: "Mon Jan 25 · 6:30 pm CT",
		site: "Allegiant Stadium, Las Vegas",
		tv: "ABC",
		top: { from: "sf-orange" },
		bottom: { from: "sf-sugar" },
		campus: false
	}
];
var ROUND_LABEL = {
	r1: "First Round",
	qf: "Quarterfinals",
	sf: "Semifinals",
	nc: "Championship"
};
function seedSlug(seed) {
	const s = CFP_SEEDS.find((x) => x.seed === seed);
	if (!s) throw new Error("unknown seed " + seed);
	return s.slug;
}
/** Fill each game's two slots from seeds and picked winners. A pick that no longer fits its slots is dropped. */
function resolveBracket(picks) {
	const out = [];
	const winners = {};
	for (const g of CFP_GAMES) {
		const slot = (s) => "seed" in s ? seedSlug(s.seed) : winners[s.from] ?? null;
		const topSlug = slot(g.top);
		const bottomSlug = slot(g.bottom);
		const p = picks[g.id];
		const winner = p && (p === topSlug || p === bottomSlug) ? p : null;
		winners[g.id] = winner;
		out.push({
			...g,
			topSlug,
			bottomSlug,
			winner
		});
	}
	return out;
}
/** Picks with stale downstream entries removed (after an upstream change). */
function prunePicks(picks) {
	const next = {};
	for (const g of resolveBracket(picks)) if (g.winner) next[g.id] = g.winner;
	return next;
}
function seedOf(slug) {
	return CFP_SEEDS.find((s) => s.slug === slug)?.seed ?? null;
}
/** HX numbers for a bracket game with top as A (top hosts on campus in the first round). */
function bracketMatch(g, top, bottom) {
	return hxMatch(top, bottom, g.campus ? "a" : "n");
}
/** Fill every open game with the HX favorite. */
function chalkPicks(teams, picks = {}) {
	const next = { ...picks };
	for (const g of resolveBracket(next)) {
		const cur = resolveBracket(next).find((x) => x.id === g.id);
		if (cur.winner || !cur.topSlug || !cur.bottomSlug) continue;
		const m = bracketMatch(cur, teams.get(cur.topSlug), teams.get(cur.bottomSlug));
		next[g.id] = m.pA >= .5 ? cur.topSlug : cur.bottomSlug;
	}
	return next;
}
function emptyResult(seed) {
	const byTeam = {};
	for (const s of CFP_SEEDS) byTeam[s.slug] = {
		reachQf: 0,
		reachSf: 0,
		reachNc: 0
	};
	return {
		trials: 0,
		seed,
		byTeam,
		anyR1Upset: 0,
		lowerSeedWins: 0,
		finals: {}
	};
}
/**
* Run n more bracket trials into acc (mutates and returns it). Locked picks are honored as certain
* outcomes when respectPicks is set; everything else is a Bernoulli draw on HX P.
*/
function runTrials(acc, n, teams, rand, locked = {}) {
	const pCache = /* @__PURE__ */ new Map();
	const pTop = (g, top, bottom) => {
		const k = g.id + top + "|" + bottom;
		let p = pCache.get(k);
		if (p === void 0) {
			p = bracketMatch(g, teams.get(top), teams.get(bottom)).pA;
			pCache.set(k, p);
		}
		return p;
	};
	for (let t = 0; t < n; t++) {
		const w = {};
		let upsetR1 = false;
		for (const g of CFP_GAMES) {
			const top = "seed" in g.top ? seedSlug(g.top.seed) : w[g.top.from];
			const bottom = "seed" in g.bottom ? seedSlug(g.bottom.seed) : w[g.bottom.from];
			const lock = locked[g.id];
			const win = lock === top || lock === bottom ? lock : rand() < pTop(g, top, bottom) ? top : bottom;
			w[g.id] = win;
			const lose = win === top ? bottom : top;
			if ((seedOf(win) ?? 0) > (seedOf(lose) ?? 0)) {
				acc.lowerSeedWins++;
				if (g.round === "r1") upsetR1 = true;
			}
			const c = acc.byTeam[win];
			if (g.round === "r1") c.reachQf++;
			else if (g.round === "qf") c.reachSf++;
			else if (g.round === "sf") c.reachNc++;
		}
		for (const s of [
			1,
			2,
			3,
			4
		]) acc.byTeam[seedSlug(s)].reachQf++;
		if (upsetR1) acc.anyR1Upset++;
		const a = w["sf-orange"];
		const b = w["sf-sugar"];
		const key = (seedOf(a) ?? 0) <= (seedOf(b) ?? 0) ? a + "|" + b : b + "|" + a;
		acc.finals[key] = (acc.finals[key] ?? 0) + 1;
		acc.trials++;
	}
	return acc;
}
/** Most frequent title-game pairing. */
function topFinal(r) {
	let best = null;
	for (const e of Object.entries(r.finals)) if (!best || e[1] > best[1]) best = e;
	if (!best || !r.trials) return null;
	const [a, b] = best[0].split("|");
	return {
		a,
		b,
		share: best[1] / r.trials
	};
}
function simBatch(m, n, rand, maxM = 49) {
	const hist = /* @__PURE__ */ new Map();
	const scores = /* @__PURE__ */ new Map();
	let aWins = 0;
	let ot = 0;
	let sa = 0;
	let sb = 0;
	for (let i = 0; i < n; i++) {
		const g = simScore(m, rand);
		if (g.margin > 0) aWins++;
		if (g.ot) ot++;
		sa += g.a;
		sb += g.b;
		const k = Math.max(-maxM, Math.min(maxM, g.margin));
		hist.set(k, (hist.get(k) ?? 0) + 1);
		const sk = g.a + "-" + g.b;
		scores.set(sk, (scores.get(sk) ?? 0) + 1);
	}
	return {
		n,
		aWins,
		hist,
		scores,
		ot,
		meanA: sa / n,
		meanB: sb / n
	};
}
/** A-perspective line text, e.g. "Georgia −6.5" or "PK" (same format as the board). */
function lineText(aShort, bShort, spread) {
	const s = Math.round(spread * 10) / 10;
	if (Math.abs(s) < .05) return "PK";
	return s > 0 ? aShort + " −" + s.toFixed(1) : bShort + " −" + (-s).toFixed(1);
}
/** Display helpers for the simulations hub (client-safe). */
function lum(hex) {
	const m = /^#?([0-9a-f]{6})$/i.exec(hex);
	if (!m) return null;
	const n = parseInt(m[1], 16);
	const lin = (c) => (c /= 255) <= .03928 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4;
	return .2126 * lin(n >> 16 & 255) + .7152 * lin(n >> 8 & 255) + .0722 * lin(n & 255);
}
var FALLBACK_A = "#c5ccd4";
var FALLBACK_B = "#8a93a6";
function rgb(hex) {
	const n = parseInt(hex.replace("#", ""), 16);
	return [
		n >> 16 & 255,
		n >> 8 & 255,
		n & 255
	];
}
/** Team color readable on the dark surface, or a neutral fallback. */
function readableColor(hex, fallback = FALLBACK_A) {
	const L = lum(hex);
	return L == null || L < .06 ? fallback : hex.startsWith("#") ? hex : "#" + hex;
}
/** Two distinguishable colors for A and B (B falls back when the pair is too close). */
function colorPair(a, b) {
	const ca = readableColor(a, FALLBACK_A);
	let cb = readableColor(b, FALLBACK_B);
	const [r1, g1, b1] = rgb(ca);
	const [r2, g2, b2] = rgb(cb);
	if (Math.hypot(r1 - r2, g1 - g2, b1 - b2) < 90) cb = ca === FALLBACK_A ? FALLBACK_B : FALLBACK_A;
	return [ca, cb];
}
function pct(p, digits = 1) {
	if (p > 0 && p < .001) return "<0.1%";
	if (p < 1 && p > .999) return ">99.9%";
	return (p * 100).toFixed(digits) + "%";
}
var ORDER = {
	r1: [
		"r1-tb",
		"r1-bb",
		"r1-ti",
		"r1-mt"
	],
	qf: [
		"qf-rose",
		"qf-peach",
		"qf-cotton",
		"qf-fiesta"
	],
	sf: ["sf-orange", "sf-sugar"],
	nc: ["nc"]
};
var ROUNDS = [
	"r1",
	"qf",
	"sf",
	"nc"
];
function fromLabel(id, games, teams) {
	const g = games.find((x) => x.id === id);
	if (!g) return "TBD";
	const n = (s) => s ? teams.get(s)?.shortName ?? s : "TBD";
	if (g.round === "r1") return n(g.topSlug) + " / " + n(g.bottomSlug);
	return g.name + " winner";
}
function TeamRow({ team, seed, p, picked, lost, onPick, placeholder }) {
	if (!team) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex h-12 items-center gap-2 rounded-lg bg-inset px-2.5 text-xs text-faint",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "truncate",
			children: placeholder
		})
	});
	const color = readableColor(team.color);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: onPick,
		"aria-pressed": picked,
		title: "Advance " + team.name,
		className: cn("group relative flex h-12 w-full min-w-0 items-center gap-2 overflow-hidden rounded-lg px-2.5 text-left transition-colors duration-150", picked ? "bg-raised shadow-[var(--shadow-border-hover)]" : "bg-inset hover:bg-raised", lost && "opacity-45"),
		children: [
			p != null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				"aria-hidden": true,
				className: "absolute inset-y-0 left-0 opacity-[0.14] transition-[width] duration-300",
				style: {
					width: (p * 100).toFixed(1) + "%",
					background: color
				}
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "relative w-5 shrink-0 text-right font-mono text-[11px] text-faint",
				children: seed ?? ""
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeamMark, {
				slug: team.slug,
				color: team.color,
				logoSize: 18,
				className: "relative"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "relative flex min-w-0 flex-1 flex-col leading-tight",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: cn("truncate text-sm", picked ? "text-fg" : "text-muted group-hover:text-fg"),
					children: team.shortName
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "font-mono text-[10px] text-faint",
					children: [
						"HX ",
						team.hxRating.toFixed(2),
						" · #",
						team.hxRank
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: cn("relative w-11 shrink-0 text-right font-mono text-xs tabular-nums", picked ? "text-fg" : "text-muted"),
				children: p != null ? Math.round(p * 100) + "%" : ""
			}),
			picked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				"aria-hidden": true,
				className: "relative -mr-1 h-5 w-[3px] rounded-full",
				style: { background: color }
			}) : null
		]
	});
}
function GameCard({ g, games, teams, onPick }) {
	const top = g.topSlug ? teams.get(g.topSlug) ?? null : null;
	const bot = g.bottomSlug ? teams.get(g.bottomSlug) ?? null : null;
	const m = top && bot ? bracketMatch(g, top, bot) : null;
	const ph = (s) => "from" in s ? fromLabel(s.from, games, teams) : "TBD";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl bg-surface p-2.5 shadow-[var(--shadow-border)]",
		"data-game": g.id,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-2 flex min-w-0 items-baseline justify-between gap-2 px-0.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "truncate font-display text-[15px] tracking-wide text-fg",
					children: g.name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "shrink-0 font-mono text-[10px] uppercase tracking-wider text-faint",
					children: g.campus ? "Campus" : "Neutral"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeamRow, {
					team: top,
					seed: top ? seedOf(top.slug) : null,
					p: m ? m.pA : null,
					picked: g.winner != null && g.winner === g.topSlug,
					lost: g.winner != null && g.winner !== g.topSlug,
					onPick: () => top && onPick(g.id, top.slug),
					placeholder: ph(g.top)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeamRow, {
					team: bot,
					seed: bot ? seedOf(bot.slug) : null,
					p: m ? 1 - m.pA : null,
					picked: g.winner != null && g.winner === g.bottomSlug,
					lost: g.winner != null && g.winner !== g.bottomSlug,
					onPick: () => bot && onPick(g.id, bot.slug),
					placeholder: ph(g.bottom)
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-2 flex min-w-0 items-end justify-between gap-2 px-0.5 text-[11px] leading-snug",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "min-w-0 text-faint",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block truncate",
						children: g.kickCt
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "block truncate",
						children: [
							g.site,
							" · ",
							g.tv
						]
					})]
				}), m && top && bot ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "shrink-0 text-right font-mono text-muted",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-[9px] uppercase tracking-wider text-faint",
						children: "HX line"
					}), lineText(top.shortName, bot.shortName, m.spread)]
				}) : null]
			})
		]
	});
}
function MiniBar({ p, color }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "h-1.5 w-full overflow-hidden rounded-full bg-inset",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "h-full rounded-full transition-[width] duration-500",
			style: {
				width: (p * 100).toFixed(2) + "%",
				background: color
			}
		})
	});
}
function BracketSim({ teams }) {
	const [picks, setPicks] = (0, import_react.useState)({});
	const games = (0, import_react.useMemo)(() => resolveBracket(picks), [picks]);
	const byId = (0, import_react.useMemo)(() => new Map(games.map((g) => [g.id, g])), [games]);
	const [mc, setMc] = (0, import_react.useState)(null);
	const [running, setRunning] = (0, import_react.useState)(null);
	const [honor, setHonor] = (0, import_react.useState)(false);
	const [cardState, setCardState] = (0, import_react.useState)("idle");
	const runId = (0, import_react.useRef)(0);
	const missing = CFP_SEEDS.filter((s) => !teams.has(s.slug));
	function pick(gameId, slug) {
		setPicks((cur) => prunePicks({
			...cur,
			[gameId]: cur[gameId] === slug ? "" : slug
		}));
	}
	const pickedCount = games.filter((g) => g.winner).length;
	const champ = byId.get("nc")?.winner ? teams.get(byId.get("nc").winner) : void 0;
	const pickProb = (g) => {
		if (!g.winner || !g.topSlug || !g.bottomSlug) return null;
		const m = bracketMatch(g, teams.get(g.topSlug), teams.get(g.bottomSlug));
		return g.winner === g.topSlug ? m.pA : 1 - m.pA;
	};
	const bracketOdds = games.reduce((acc, g) => {
		const p = pickProb(g);
		return p == null ? acc : acc * p;
	}, 1);
	function run(n) {
		const id = ++runId.current;
		const seed = (crypto.getRandomValues(/* @__PURE__ */ new Uint32Array(1))[0] ?? 1) >>> 0;
		const rand = rng(seed);
		const acc = emptyResult(seed);
		const locked = honor ? picks : {};
		const chunk = 500;
		setRunning({
			done: 0,
			total: n
		});
		const step = () => {
			if (id !== runId.current) return;
			const k = Math.min(chunk, n - acc.trials);
			runTrials(acc, k, teams, rand, locked);
			setMc({
				...acc,
				byTeam: { ...acc.byTeam },
				finals: { ...acc.finals }
			});
			if (acc.trials < n) {
				setRunning({
					done: acc.trials,
					total: n
				});
				setTimeout(step, 0);
			} else setRunning(null);
		};
		setTimeout(step, 0);
	}
	async function makeCard() {
		setCardState("busy");
		try {
			const { renderBracketCard, downloadBlob } = await import("./bracket-card-BsDtj5Vk.mjs");
			const probs = {};
			for (const g of games) probs[g.id] = pickProb(g);
			downloadBlob(await renderBracketCard(games, teams, probs, seedOf), "hashmark-cfp-bracket.png");
			setCardState("idle");
		} catch {
			setCardState("error");
		}
	}
	if (missing.length) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
		className: "text-sm text-warn",
		children: [
			"Bracket unavailable: no HX row for ",
			missing.map((m) => m.slug).join(", "),
			"."
		]
	}) });
	const fin = mc ? topFinal(mc) : null;
	const rows = mc ? [...CFP_SEEDS].sort((a, b) => mc.byTeam[b.slug].reachNc - mc.byTeam[a.slug].reachNc || a.seed - b.seed) : [];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-[11px] uppercase tracking-[0.18em] text-faint",
						children: "Pick your bracket"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted",
						children: "Tap a team to send it on. Every later game re-prices with the live HX line and win probability."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setPicks((p) => chalkPicks(teams, p)),
							className: "inline-flex min-h-10 items-center gap-2 rounded-md border border-line px-3 text-sm text-muted transition-colors hover:text-fg",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {
								className: "size-4",
								"aria-hidden": true
							}), " Fill HX favorites"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setPicks({}),
							disabled: !pickedCount,
							className: "inline-flex min-h-10 items-center gap-2 rounded-md border border-line px-3 text-sm text-muted transition-colors hover:text-fg disabled:opacity-50",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, {
								className: "size-4",
								"aria-hidden": true
							}), " Reset"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: makeCard,
							disabled: !pickedCount || cardState === "busy",
							className: "inline-flex min-h-10 items-center gap-2 rounded-md bg-accent px-3 text-sm font-medium text-accent-fg transition-opacity hover:opacity-90 disabled:opacity-50",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImageDown, {
								className: "size-4",
								"aria-hidden": true
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"aria-live": "polite",
								children: cardState === "busy" ? "Drawing…" : cardState === "error" ? "Couldn't draw card" : "Bracket card"
							})]
						})
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 grid grid-cols-3 gap-2 text-center sm:max-w-md",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-lg bg-inset px-2 py-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "font-mono text-lg text-fg tabular-nums",
							children: [pickedCount, "/11"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-faint",
							children: "Games picked"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-lg bg-inset px-2 py-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-lg text-fg tabular-nums",
							children: pickedCount ? bracketOdds >= .001 ? pct(bracketOdds) : "1 in " + Math.round(1 / bracketOdds).toLocaleString() : "—"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-faint",
							children: "HX odds all picks hit"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 rounded-lg bg-inset px-2 py-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "truncate font-mono text-lg text-fg",
							style: champ ? { color: readableColor(champ.color) } : void 0,
							children: champ ? champ.shortName : "—"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-faint",
							children: "My champion"
						})]
					})
				]
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-x-4 gap-y-6 lg:grid-cols-4",
				"data-testid": "bracket",
				children: ROUNDS.map((rk) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "flex min-w-0 flex-col",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
						className: "mb-2 flex items-baseline justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-faint",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: ROUND_LABEL[rk] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "normal-case tracking-normal",
							children: rk === "r1" ? "Higher seed hosts" : rk === "nc" ? "Jan 25" : "Neutral"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-1 flex-col justify-around gap-3",
						children: ORDER[rk].map((id) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GameCard, {
							g: byId.get(id),
							games,
							teams,
							onPick: pick
						}, id))
					})]
				}, rk))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-start justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 max-w-xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-mono text-[11px] uppercase tracking-[0.18em] text-faint",
								children: "Monte Carlo"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-1 font-display text-2xl tracking-wide text-fg",
								children: "Play the bracket out thousands of times"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm text-muted",
								children: "Each trial plays all 11 games as coin flips weighted by HX win probability (campus home field in the first round, neutral after). It runs in your browser."
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-md border border-line px-3 text-sm text-muted",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "checkbox",
								checked: honor,
								onChange: (e) => setHonor(e.target.checked),
								className: "size-4 accent-[var(--color-accent)]"
							}), "Lock my picks"]
						}), [1e3, 1e4].map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => run(n),
							disabled: running != null,
							"data-testid": "run-" + n,
							className: "inline-flex min-h-10 items-center gap-2 rounded-md bg-accent px-3 text-sm font-medium text-accent-fg transition-opacity hover:opacity-90 disabled:opacity-50",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dices, {
									className: "size-4",
									"aria-hidden": true
								}),
								" Run ",
								n.toLocaleString()
							]
						}, n))]
					})]
				}),
				running ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4",
					"aria-live": "polite",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MiniBar, {
						p: running.done / running.total,
						color: "var(--color-accent)"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 font-mono text-[11px] text-faint",
						children: [
							running.done.toLocaleString(),
							" / ",
							running.total.toLocaleString(),
							" trials"
						]
					})]
				}) : null,
				mc && mc.trials > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 space-y-5",
					"data-testid": "mc-results",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-2 sm:grid-cols-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 rounded-lg bg-inset p-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] uppercase tracking-wider text-faint",
											children: "Most likely title game"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 truncate text-sm text-fg",
											children: fin ? teams.get(fin.a).shortName + " vs " + teams.get(fin.b).shortName : "—"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-mono text-xs text-muted",
											children: fin ? pct(fin.share) + " of trials" : ""
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg bg-inset p-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] uppercase tracking-wider text-faint",
										children: "At least one first-round upset"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 font-mono text-lg text-fg",
										children: pct(mc.anyR1Upset / mc.trials)
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg bg-inset p-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] uppercase tracking-wider text-faint",
										children: "Lower seed wins per bracket"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-1 font-mono text-lg text-fg",
										children: [
											(mc.lowerSeedWins / mc.trials).toFixed(2),
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs text-faint",
												children: "of 11 games"
											})
										]
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "overflow-hidden rounded-lg",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-[1.6rem_minmax(0,1fr)_repeat(3,minmax(0,4.6rem))] items-center gap-x-2 border-b border-line px-1 pb-2 font-mono text-[10px] uppercase tracking-wider text-faint sm:grid-cols-[2rem_minmax(0,1fr)_3.5rem_repeat(3,minmax(0,8rem))]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Seed" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Team" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "hidden sm:block",
										children: "HX"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Quarters" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Semis" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Title game" })
								]
							}), rows.map((s) => {
								const t = teams.get(s.slug);
								const c = mc.byTeam[s.slug];
								const color = readableColor(t.color);
								const cell = (v, bye = false) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-mono text-xs tabular-nums text-fg",
										children: bye ? "Bye" : pct(v / mc.trials)
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MiniBar, {
										p: v / mc.trials,
										color
									})]
								});
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-[1.6rem_minmax(0,1fr)_repeat(3,minmax(0,4.6rem))] items-center gap-x-2 border-b border-line/60 px-1 py-2 sm:grid-cols-[2rem_minmax(0,1fr)_3.5rem_repeat(3,minmax(0,8rem))]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-mono text-xs text-faint",
											children: s.seed
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "flex min-w-0 items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeamMark, {
												slug: t.slug,
												color: t.color,
												logoSize: 16
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "truncate text-sm text-fg",
												children: t.shortName
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "hidden font-mono text-xs text-muted sm:block",
											children: t.hxRating.toFixed(2)
										}),
										cell(c.reachQf, s.seed <= 4),
										cell(c.reachSf),
										cell(c.reachNc)
									]
								}, s.slug);
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs leading-relaxed text-faint",
							children: [
								mc.trials.toLocaleString(),
								" trials · seed ",
								mc.seed,
								" · ",
								honor && pickedCount ? "your picks locked as results" : "no picks locked",
								". Columns are the share of trials a team reached that round. Simulated from HX; title-game appearance is the last column shown here."
							]
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-sm text-faint",
					children: "Run a simulation to see each team's path through the bracket."
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-xs leading-relaxed text-faint",
				children: [
					"Field, seeds, sites and kick times (converted to Central) from the final CFP ranking of Dec 6, 2026:",
					" ",
					CFP_SOURCES.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: s.url,
						target: "_blank",
						rel: "noreferrer",
						className: "underline decoration-line underline-offset-2 hover:text-fg",
						children: s.label
					}), i < CFP_SOURCES.length - 1 ? " · " : ""] }, s.url)),
					". Semifinal pairings per the CFP schedule: Orange Bowl gets the Rose and Peach winners, Sugar Bowl the Cotton and Fiesta winners."
				]
			})
		]
	});
}
var SIM_STAT_DEFS = [
	{
		key: "epa",
		label: "EPA per play",
		side: "Offense",
		hi: true,
		digits: 3
	},
	{
		key: "sr",
		label: "Success rate",
		side: "Offense",
		hi: true,
		digits: 1,
		suffix: "%"
	},
	{
		key: "xpl",
		label: "Explosiveness",
		side: "Offense",
		hi: true,
		digits: 3
	},
	{
		key: "ppo",
		label: "Points per scoring chance",
		side: "Offense",
		hi: true,
		digits: 2
	},
	{
		key: "ppg",
		label: "Points per game",
		side: "Offense",
		hi: true,
		digits: 1
	},
	{
		key: "oepa",
		label: "EPA per play allowed",
		side: "Defense",
		hi: false,
		digits: 3
	},
	{
		key: "osr",
		label: "Success rate allowed",
		side: "Defense",
		hi: false,
		digits: 1,
		suffix: "%"
	},
	{
		key: "oxpl",
		label: "Explosiveness allowed",
		side: "Defense",
		hi: false,
		digits: 3
	},
	{
		key: "oppo",
		label: "Points per chance allowed",
		side: "Defense",
		hi: false,
		digits: 2
	},
	{
		key: "oppg",
		label: "Points allowed per game",
		side: "Defense",
		hi: false,
		digits: 1
	},
	{
		key: "fp",
		label: "Avg drive start (own yd line)",
		side: "Team",
		hi: true,
		digits: 1
	},
	{
		key: "tomPg",
		label: "Turnover margin per game",
		side: "Team",
		hi: true,
		digits: 2
	}
];
/** FBS rank (1 = best) of every team for one stat; null when the team has no value. */
function statRanks(rows, def) {
	const vals = Object.entries(rows).map(([slug, s]) => [slug, s[def.key]]).filter((e) => e[1] != null);
	vals.sort((x, y) => def.hi ? y[1] - x[1] : x[1] - y[1]);
	const out = /* @__PURE__ */ new Map();
	let prev = null;
	let rank = 0;
	vals.forEach(([slug, v], i) => {
		if (v !== prev) rank = i + 1;
		prev = v;
		out.set(slug, rank);
	});
	return out;
}
function fmtStat(v, def) {
	if (v == null) return "—";
	const s = v.toFixed(def.digits);
	return (v > 0 && def.key === "tomPg" ? "+" + s : s) + (def.suffix ?? "");
}
var XMAX = 49;
function Curve({ m, cA, cB, batch, aShort, bShort }) {
	const W = 640;
	const x = (v) => (v + XMAX) / 98 * W;
	const pts = [];
	for (let v = -49; v <= XMAX; v += .5) pts.push([v, normPdf(v, m.spread, m.sigma)]);
	let yMax = Math.max(...pts.map((p) => p[1]));
	let histMax = 0;
	if (batch) {
		for (const [, c] of batch.hist) histMax = Math.max(histMax, c / batch.n);
		yMax = Math.max(yMax, histMax);
	}
	const y = (d) => 192 - d / (yMax * 1.08) * 180;
	const area = (lo, hi) => {
		const seg = pts.filter((p) => p[0] >= lo && p[0] <= hi);
		if (!seg.length) return "";
		return "M" + x(seg[0][0]) + "," + y(0) + seg.map((p) => " L" + x(p[0]).toFixed(1) + "," + y(p[1]).toFixed(1)).join("") + " L" + x(seg[seg.length - 1][0]) + "," + y(0) + "Z";
	};
	const line = pts.map((p, i) => (i ? "L" : "M") + x(p[0]).toFixed(1) + "," + y(p[1]).toFixed(1)).join(" ");
	const ticks = [
		-42,
		-28,
		-14,
		0,
		14,
		28,
		42
	];
	const bw = W / 98 * .8;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 640 220",
		className: "block h-auto w-full",
		role: "img",
		"aria-label": "Score margin distribution: " + aShort + " wins right of zero, " + bShort + " left of zero",
		children: [
			[
				-16.5,
				-8.5,
				8.5,
				16.5
			].map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: x(v),
				x2: x(v),
				y1: 12,
				y2: y(0),
				stroke: "var(--color-line)",
				strokeDasharray: "3 4"
			}, v)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: area(0, XMAX),
				fill: cA,
				opacity: .32
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: area(-49, 0),
				fill: cB,
				opacity: .32
			}),
			batch ? [...batch.hist.entries()].map(([k, c]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: x(k) - bw / 2,
				width: bw,
				y: y(c / batch.n),
				height: Math.max(0, y(0) - y(c / batch.n)),
				fill: k > 0 ? cA : cB,
				opacity: .75
			}, k)) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: line,
				fill: "none",
				stroke: "var(--color-fg)",
				strokeWidth: 1.5,
				opacity: .85
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: x(0),
				x2: x(0),
				y1: 8,
				y2: y(0),
				stroke: "var(--color-fg)",
				strokeWidth: 1,
				opacity: .5
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: x(m.spread),
				x2: x(m.spread),
				y1: 8,
				y2: y(0),
				stroke: "var(--color-accent)",
				strokeWidth: 1.5
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: 0,
				x2: W,
				y1: y(0),
				y2: y(0),
				stroke: "var(--color-line)"
			}),
			ticks.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: x(t),
				y: 212,
				textAnchor: "middle",
				className: "fill-[var(--color-faint)] font-mono",
				fontSize: 11,
				children: t === 0 ? "0" : t > 0 ? "+" + t : String(-t)
			}, t)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: 6,
				y: 22,
				className: "fill-[var(--color-muted)]",
				fontSize: 12,
				children: "← " + bShort + " wins"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: 634,
				y: 22,
				textAnchor: "end",
				className: "fill-[var(--color-muted)]",
				fontSize: 12,
				children: aShort + " wins →"
			})
		]
	});
}
function StatBars({ a, b, stats, cA, cB }) {
	const ranks = (0, import_react.useMemo)(() => SIM_STAT_DEFS.map((d) => statRanks(stats, d)), [stats]);
	const n = Object.keys(stats).length;
	const sa = stats[a.slug];
	const sb = stats[b.slug];
	if (!sa || !sb) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
		className: "text-sm text-faint",
		children: [
			"No season stat row for ",
			!sa ? a.name : b.name,
			"."
		]
	});
	let lastSide = "";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "space-y-2.5",
		children: SIM_STAT_DEFS.map((d, i) => {
			const ra = ranks[i].get(a.slug) ?? null;
			const rb = ranks[i].get(b.slug) ?? null;
			const wa = ra ? (n + 1 - ra) / n : 0;
			const wb = rb ? (n + 1 - rb) / n : 0;
			const head = d.side !== lastSide ? d.side : null;
			lastSide = d.side;
			const aBetter = ra != null && rb != null && ra < rb;
			const bBetter = ra != null && rb != null && rb < ra;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [head ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-1.5 mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-faint first:mt-0",
				children: head
			}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-[minmax(0,1fr)_minmax(0,8.5rem)_minmax(0,1fr)] items-center gap-2 sm:grid-cols-[minmax(0,1fr)_12rem_minmax(0,1fr)]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex min-w-0 items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: cn("w-14 shrink-0 text-right font-mono text-xs tabular-nums", aBetter ? "text-fg" : "text-muted"),
							children: fmtStat(sa[d.key], d)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex h-2 flex-1 justify-end overflow-hidden rounded-full bg-inset",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-full rounded-full transition-[width] duration-500",
								style: {
									width: (wa * 100).toFixed(1) + "%",
									background: cA,
									opacity: aBetter ? 1 : .45
								}
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 text-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "truncate text-[11px] leading-tight text-muted",
							children: d.label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "font-mono text-[10px] text-faint",
							children: [
								"#",
								ra ?? "—",
								" · #",
								rb ?? "—"
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex min-w-0 items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-2 flex-1 overflow-hidden rounded-full bg-inset",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-full rounded-full transition-[width] duration-500",
								style: {
									width: (wb * 100).toFixed(1) + "%",
									background: cB,
									opacity: bBetter ? 1 : .45
								}
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: cn("w-14 shrink-0 font-mono text-xs tabular-nums", bBetter ? "text-fg" : "text-muted"),
							children: fmtStat(sb[d.key], d)
						})]
					})
				]
			})] }, d.key);
		})
	});
}
function MatchupSim({ teams, stats, statsAsOf, aSlug, bSlug, venue, onChange }) {
	const bySlug = (0, import_react.useMemo)(() => new Map(teams.map((t) => [t.slug, t])), [teams]);
	const a = bySlug.get(aSlug) ?? teams[0];
	const b = bySlug.get(bSlug) ?? teams[1];
	const m = (0, import_react.useMemo)(() => hxMatch(a, b, venue), [
		a,
		b,
		venue
	]);
	const bands = marginBands(m);
	const [cA, cB] = colorPair(a.color, b.color);
	const [batch, setBatch] = (0, import_react.useState)(null);
	const [tick, setTick] = (0, import_react.useState)(null);
	const [log, setLog] = (0, import_react.useState)([]);
	const raf = (0, import_react.useRef)(null);
	const key = a.slug + "|" + b.slug + "|" + venue;
	(0, import_react.useEffect)(() => {
		setBatch(null);
		setTick(null);
		setLog([]);
		return () => {
			if (raf.current != null) cancelAnimationFrame(raf.current);
		};
	}, [key]);
	const seedRand = () => rng((crypto.getRandomValues(/* @__PURE__ */ new Uint32Array(1))[0] ?? 7) >>> 0);
	function simOne() {
		const g = simScore(m, seedRand());
		if (raf.current != null) cancelAnimationFrame(raf.current);
		const start = performance.now();
		const dur = 900;
		const frame = (now) => {
			const t = Math.min(1, (now - start) / dur);
			const e = 1 - (1 - t) ** 3;
			setTick({
				game: g,
				shownA: Math.round(g.a * e),
				shownB: Math.round(g.b * e),
				done: t >= 1
			});
			if (t < 1) raf.current = requestAnimationFrame(frame);
			else setLog((l) => [g, ...l].slice(0, 8));
		};
		raf.current = requestAnimationFrame(frame);
	}
	function simMany() {
		setBatch(simBatch(m, 1e3, seedRand(), XMAX));
	}
	const fav = m.pA >= .5 ? a : b;
	const pFav = Math.max(m.pA, 1 - m.pA);
	const venueLabel = venue === "n" ? "Neutral site" : (venue === "a" ? a.shortName : b.shortName) + " at home";
	const topScores = batch ? [...batch.scores.entries()].sort((x, y) => y[1] - x[1]).slice(0, 5) : [];
	const projA = Math.max(6, Math.round(m.total / 2 + m.spread / 2));
	const projB = Math.max(6, Math.round(m.total / 2 - m.spread / 2));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid items-end gap-3 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeamSelect, {
					id: "sim-a",
					label: "Team A",
					value: a.slug,
					teams,
					onChange: (s) => onChange({ a: s })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => onChange({
						a: b.slug,
						b: a.slug,
						venue: venue === "a" ? "b" : venue === "b" ? "a" : "n"
					}),
					className: "inline-flex min-h-10 items-center justify-center gap-2 rounded-md border border-line px-3 text-sm text-muted transition-colors hover:text-fg",
					"aria-label": "Swap teams",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeftRight, {
							className: "size-4",
							"aria-hidden": true
						}),
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "sm:hidden",
							children: "Swap"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeamSelect, {
					id: "sim-b",
					label: "Team B",
					value: b.slug,
					teams,
					onChange: (s) => onChange({ b: s })
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-4 flex flex-wrap items-center gap-2",
			role: "radiogroup",
			"aria-label": "Venue",
			children: [
				"a",
				"n",
				"b"
			].map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				role: "radio",
				"aria-checked": venue === v,
				onClick: () => onChange({ venue: v }),
				className: cn("min-h-10 rounded-md px-3 text-sm transition-colors", venue === v ? "bg-accent text-accent-fg" : "border border-line text-muted hover:text-fg"),
				children: v === "n" ? "Neutral" : (v === "a" ? a.shortName : b.shortName) + " home"
			}, v))
		})] }), a.slug === b.slug ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted",
			children: "Pick two different teams."
		}) }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 items-center gap-3 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]",
					children: [[a, b].map((t, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: cn("min-w-0", i === 1 ? "order-2 text-right sm:order-3" : "order-1"),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: cn("flex min-w-0 items-center gap-2", i === 1 && "flex-row-reverse"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeamMark, {
									slug: t.slug,
									color: t.color,
									logoSize: 28
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "truncate font-display text-2xl tracking-wide text-fg sm:text-3xl",
									children: t.shortName
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 font-mono text-xs text-faint",
								children: [
									"HX ",
									t.hxRating.toFixed(2),
									" · #",
									t.hxRank,
									" · ",
									t.w,
									"-",
									t.l
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 font-mono text-3xl tabular-nums sm:text-4xl",
								style: { color: i === 0 ? cA : cB },
								"data-testid": i === 0 ? "p-a" : "p-b",
								children: pct(i === 0 ? m.pA : 1 - m.pA)
							})
						]
					}, t.slug)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "order-3 col-span-2 rounded-lg bg-inset py-2 text-center sm:order-2 sm:col-span-1 sm:bg-transparent sm:py-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-mono text-[10px] uppercase tracking-[0.18em] text-faint",
								children: "HX line"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 whitespace-nowrap font-mono text-sm text-fg sm:text-base",
								children: lineText(a.shortName, b.shortName, m.spread)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 font-mono text-[11px] text-faint",
								children: [
									projA,
									"–",
									projB
								]
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 flex h-2.5 overflow-hidden rounded-full bg-inset",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-full transition-[width] duration-500",
						style: {
							width: (m.pA * 100).toFixed(2) + "%",
							background: cA
						}
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-full flex-1",
						style: {
							background: cB,
							opacity: .85
						}
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 text-xs text-faint",
					children: [
						venueLabel,
						". ",
						fav.shortName,
						" wins ",
						pct(pFav),
						" of the time per HX; projected score ",
						a.shortName,
						" ",
						projA,
						", ",
						b.shortName,
						" ",
						projB,
						"."
					]
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
					className: "min-w-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-[11px] uppercase tracking-[0.18em] text-faint",
							children: "Score margin distribution"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-1 font-display text-2xl tracking-wide text-fg",
							children: "How this game could end"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Curve, {
								m,
								cA,
								cB,
								batch,
								aShort: a.shortName,
								bShort: b.shortName
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-3 grid grid-cols-5 gap-1.5 text-center",
							children: [
								{
									l: b.shortName + " 17+",
									p: bands.bBig,
									c: cB
								},
								{
									l: b.shortName + " 9–16",
									p: bands.bTwo,
									c: cB
								},
								{
									l: "One score",
									p: bands.oneScore,
									c: "var(--color-accent)"
								},
								{
									l: a.shortName + " 9–16",
									p: bands.aTwo,
									c: cA
								},
								{
									l: a.shortName + " 17+",
									p: bands.aBig,
									c: cA
								}
							].map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 rounded-lg bg-inset px-1 py-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-mono text-sm tabular-nums text-fg",
										children: pct(x.p, 0)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "truncate text-[10px] text-faint",
										title: x.l,
										children: x.l
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mx-auto mt-1 h-0.5 w-6 rounded-full",
										style: { background: x.c }
									})
								]
							}, x.l))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-3 text-xs leading-relaxed text-faint",
							children: [
								"Upset chance (HX underdog wins): ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-mono text-muted",
									children: pct(bands.upset)
								}),
								". The curve is a normal margin centered on the HX spread with a width of ",
								m.sigma.toFixed(1),
								" points, the width that matches HX's own win probability for this game. One score = 8 points or fewer."
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
					className: "min-w-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-[11px] uppercase tracking-[0.18em] text-faint",
							children: "Simulator"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-1 font-display text-2xl tracking-wide text-fg",
							children: "Play it out"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 flex flex-wrap gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: simOne,
								"data-testid": "sim-one",
								className: "inline-flex min-h-10 items-center gap-2 rounded-md bg-accent px-3 text-sm font-medium text-accent-fg transition-opacity hover:opacity-90",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {
									className: "size-4",
									"aria-hidden": true
								}), " Sim 1 game"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: simMany,
								"data-testid": "sim-many",
								className: "inline-flex min-h-10 items-center gap-2 rounded-md border border-line px-3 text-sm text-muted transition-colors hover:text-fg",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dices, {
									className: "size-4",
									"aria-hidden": true
								}), " Sim 1,000 games"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-4 rounded-xl bg-inset p-4",
							"aria-live": "polite",
							children: tick ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "truncate text-xs text-faint",
											children: a.shortName
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: cn("font-mono text-4xl tabular-nums", tick.done && tick.game.margin > 0 ? "text-fg" : "text-muted"),
											children: tick.shownA
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-mono text-[10px] uppercase tracking-wider text-faint",
										children: tick.done ? tick.game.ot ? "Final/OT" : "Final" : "Sim…"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0 text-right",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "truncate text-xs text-faint",
											children: b.shortName
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: cn("font-mono text-4xl tabular-nums", tick.done && tick.game.margin < 0 ? "text-fg" : "text-muted"),
											children: tick.shownB
										})]
									})
								]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-faint",
								children: "Press Sim 1 game for one simulated final."
							})
						}),
						log.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-3 flex flex-wrap gap-1.5",
							children: log.map((g, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "rounded-md bg-inset px-2 py-1 font-mono text-[11px] text-muted",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										style: { color: g.margin > 0 ? cA : cB },
										children: "●"
									}),
									" ",
									g.a,
									"–",
									g.b,
									g.ot ? " OT" : ""
								]
							}, i))
						}) : null,
						batch ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 space-y-3",
							"data-testid": "batch",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-lg bg-inset p-2.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-mono text-lg tabular-nums",
											style: { color: cA },
											children: batch.aWins.toLocaleString()
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "truncate text-[11px] text-faint",
											children: [a.shortName, " wins of 1,000"]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-lg bg-inset p-2.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-mono text-lg tabular-nums",
											style: { color: cB },
											children: (batch.n - batch.aWins).toLocaleString()
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "truncate text-[11px] text-faint",
											children: [b.shortName, " wins of 1,000"]
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted",
									children: [
										"Average sim score ",
										a.shortName,
										" ",
										batch.meanA.toFixed(1),
										", ",
										b.shortName,
										" ",
										batch.meanB.toFixed(1),
										" · ",
										batch.ot,
										" went to OT."
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mb-1 font-mono text-[10px] uppercase tracking-[0.18em] text-faint",
									children: "Most common sim finals"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-wrap gap-1.5",
									children: topScores.map(([s, c]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "rounded-md bg-inset px-2 py-1 font-mono text-[11px] text-muted",
										children: [
											s.replace("-", "–"),
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-faint",
												children: ["×", c]
											})
										]
									}, s))
								})] })
							]
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-xs leading-relaxed text-faint",
							children: "Simulated from HX: each final draws a margin from the curve and splits it around the HX total. These are not predicted scores. Bars on the curve show the 1,000-game run."
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-baseline justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-[11px] uppercase tracking-[0.18em] text-faint",
						children: "Head to head"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "mt-1 font-display text-2xl tracking-wide text-fg",
						children: "Five Factors and EPA"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3 text-xs text-muted",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "size-2 rounded-full",
								style: { background: cA }
							}), a.shortName]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "size-2 rounded-full",
								style: { background: cB }
							}), b.shortName]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatBars, {
						a,
						b,
						stats,
						cA,
						cB
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-4 text-xs leading-relaxed text-faint",
					children: [
						"Raw season numbers through ",
						statsAsOf,
						", not opponent-adjusted: EPA, success rate and explosiveness from CollegeFootballData; field position and points per scoring chance from the Five Factors board; turnovers from the official box. Bar length is FBS rank. These inform; HX is the only rating.",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/matchup",
							search: {
								home: venue === "b" ? b.slug : a.slug,
								away: venue === "b" ? a.slug : b.slug,
								neutral: venue === "n"
							},
							className: "text-accent hover:underline",
							children: "Open in the matchup engine"
						})
					]
				})
			] })
		] })]
	});
}
var sim_exports = /* @__PURE__ */ __exportAll({ component: () => SimPage });
var DEFAULT_A = "georgia";
var DEFAULT_B = "utah";
function SimPage() {
	const { teams, stats } = Route$14.useLoaderData();
	const search = Route$14.useSearch();
	const navigate = useNavigate({ from: "/sim" });
	const tab = search.tab ?? "bracket";
	const bySlug = (0, import_react.useMemo)(() => new Map(teams.map((t) => [t.slug, t])), [teams]);
	const a = search.a && bySlug.has(search.a) ? search.a : DEFAULT_A;
	const b = search.b && bySlug.has(search.b) ? search.b : DEFAULT_B;
	const venue = search.venue ?? "n";
	function setSearch(next) {
		const merged = {
			...search,
			...next
		};
		const clean = {};
		if (merged.tab === "matchup") clean.tab = "matchup";
		if (merged.a && merged.a !== DEFAULT_A) clean.a = merged.a;
		if (merged.b && merged.b !== DEFAULT_B) clean.b = merged.b;
		if (merged.venue && merged.venue !== "n") clean.venue = merged.venue;
		navigate({
			search: clean,
			replace: true,
			resetScroll: false
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHead, {
			kicker: "Simulations · " + MODEL.weekLabel,
			title: "Simulations",
			lede: "Every number here comes from HX, the one HASHMARK rating. Pick the playoff yourself, run it ten thousand times, or put any two FBS teams on the field."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mb-6 inline-flex rounded-lg bg-surface p-1 shadow-[var(--shadow-border)]",
			role: "tablist",
			"aria-label": "Simulator",
			children: [["bracket", "CFP bracket"], ["matchup", "Any matchup"]].map(([k, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				role: "tab",
				"aria-selected": tab === k,
				onClick: () => setSearch({ tab: k }),
				className: cn("min-h-10 rounded-md px-4 text-sm transition-colors", tab === k ? "bg-raised text-fg shadow-[var(--shadow-border-hover)]" : "text-muted hover:text-fg"),
				children: label
			}, k))
		}),
		tab === "bracket" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BracketSim, { teams: bySlug }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MatchupSim, {
			teams,
			stats: stats.rows,
			statsAsOf: stats.asOf,
			aSlug: a,
			bSlug: b,
			venue,
			onChange: (n) => setSearch(n)
		})
	] });
}
//#endregion
export { ROUND_LABEL as i, readableColor as n, CFP_GAMES as r, sim_exports as t };
