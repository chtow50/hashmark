import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { S as useNavigate, w as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { G as PLAY_CATEGORIES, H as Route$18, Ht as cn, K as PLAY_CATEGORY, Lt as PageHead, Rt as Panel, U as DEFAULT_PLAY, W as PLAYS } from "./router-BmVp9ZdI.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/playbook-D1aizwBb.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var ROSTER = [
	[
		"X",
		"X",
		"O"
	],
	[
		"LT",
		"LT",
		"O"
	],
	[
		"LG",
		"LG",
		"O"
	],
	[
		"C",
		"C",
		"O"
	],
	[
		"RG",
		"RG",
		"O"
	],
	[
		"RT",
		"RT",
		"O"
	],
	[
		"H",
		"H",
		"O"
	],
	[
		"Y",
		"Y",
		"O"
	],
	[
		"Z",
		"Z",
		"O"
	],
	[
		"QB",
		"QB",
		"O"
	],
	[
		"RB",
		"RB",
		"O"
	],
	[
		"DEb",
		"DE",
		"D"
	],
	[
		"DTl",
		"DT",
		"D"
	],
	[
		"DTr",
		"DT",
		"D"
	],
	[
		"DEf",
		"DE",
		"D"
	],
	[
		"W",
		"W",
		"D"
	],
	[
		"M",
		"M",
		"D"
	],
	[
		"NB",
		"NB",
		"D"
	],
	[
		"CBb",
		"CB",
		"D"
	],
	[
		"CBf",
		"CB",
		"D"
	],
	[
		"FS",
		"FS",
		"D"
	],
	[
		"SS",
		"SS",
		"D"
	]
];
function mergeTracks(p, si) {
	return {
		...p.base,
		...p.scns[si].over
	};
}
function resolveKF(tr, k, t, d) {
	if (typeof k[1] === "string") {
		const q = posAt(tr, k[1], t, d + 1);
		return {
			x: q.x + k[2],
			y: q.y + k[3]
		};
	}
	return {
		x: k[1],
		y: k[2]
	};
}
function posAt(tr, id, t, d = 0) {
	const ks = tr[id];
	if (!ks || d > 4) return {
		x: 0,
		y: 0
	};
	if (t <= ks[0][0]) return resolveKF(tr, ks[0], t, d);
	for (let i = 0; i < ks.length - 1; i++) {
		const t0 = ks[i][0], t1 = ks[i + 1][0];
		if (t >= t0 && t < t1) {
			const a = resolveKF(tr, ks[i], t, d), b = resolveKF(tr, ks[i + 1], t, d);
			const u = (t - t0) / (t1 - t0);
			return {
				x: a.x + (b.x - a.x) * u,
				y: a.y + (b.y - a.y) * u
			};
		}
	}
	return resolveKF(tr, ks[ks.length - 1], t, d);
}
function activeKF(tr, id, t) {
	const ks = tr[id];
	for (let i = 0; i < ks.length; i++) if (ks[i][0] > t) return ks[i];
	return ks[ks.length - 1];
}
function engagedWith(tr, id, t) {
	const k = activeKF(tr, id, t);
	return typeof k[1] === "string" ? k[1] : null;
}
function ballAt(tr, segs, t) {
	let s = segs[0];
	for (const g of segs) if (t >= (g[0] === "h" ? g[2] : g[3])) s = g;
	if (s[0] === "h") {
		const p = posAt(tr, s[1], t);
		return {
			x: p.x + .35,
			y: p.y + .15,
			h: 0,
			carrier: s[1],
			air: null
		};
	}
	const t0 = s[3], t1 = s[4];
	const f = posAt(tr, s[1], t0), to = posAt(tr, s[2], t1);
	const u = Math.min(1, Math.max(0, (t - t0) / (t1 - t0)));
	const dist = Math.hypot(to.x - f.x, to.y - f.y);
	if (u >= 1) {
		const p = posAt(tr, s[2], t);
		return {
			x: p.x + .35,
			y: p.y + .15,
			h: 0,
			carrier: s[2],
			air: null
		};
	}
	return {
		x: f.x + (to.x - f.x) * u,
		y: f.y + (to.y - f.y) * u,
		h: 4 * u * (1 - u) * Math.min(1, dist / 20),
		carrier: null,
		air: {
			fx: f.x,
			fy: f.y,
			tx: to.x,
			ty: to.y
		}
	};
}
/**
* Playbook Lab: 22-player animated plays drawn in SVG from keyframed tracks (src/lib/playbook).
* No animation library: one requestAnimationFrame loop drives the clock; everything else is derived.
*/
var COL = {
	off: "var(--color-fg)",
	offInk: "#0b0b0d",
	def: "var(--color-warn)",
	defInk: "#0b0b0d",
	read: "var(--color-up)",
	los: "var(--color-accent)",
	line: "rgba(255,255,255,0.16)",
	lineStrong: "rgba(255,255,255,0.32)",
	stripe: "rgba(255,255,255,0.022)",
	num: "var(--color-faint)",
	field: "var(--color-inset)",
	ball: "#8a4b1f"
};
var SPEEDS = [
	.25,
	.5,
	1
];
var FIELD_W = 53.33;
function viewRange(play) {
	let lo = 0;
	let hi = 0;
	play.scns.forEach((_, i) => {
		const tr = mergeTracks(play, i);
		for (let s = 0; s <= play.dur; s += .1) for (const [id] of ROSTER) {
			const p = posAt(tr, id, s);
			lo = Math.min(lo, p.y);
			hi = Math.max(hi, p.y);
		}
	});
	return [Math.floor(lo - 1.5), Math.ceil(hi + 2)];
}
function trackPaths(tr, dur, flip) {
	return ROSTER.map(([id, , side]) => {
		const pts = [];
		for (let s = 0; s <= dur + .001; s += .05) {
			const p = posAt(tr, id, s);
			pts.push(p.x.toFixed(2) + "," + flip(p.y).toFixed(2));
		}
		return {
			id,
			side,
			d: pts.join(" ")
		};
	});
}
/** Static turf: stripes, yard lines, hashes, numbers, end zone and red-zone tint. */
var Turf = (0, import_react.memo)(function Turf({ los, y0, y1 }) {
	const H = y1 - y0;
	const sy = (y) => y1 - y;
	const rows = [];
	for (let y = y0; y < y1; y++) rows.push(y);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: 0,
			y: 0,
			width: FIELD_W,
			height: H,
			fill: COL.field
		}),
		rows.map((y) => {
			const A = los + y;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [
				A >= 0 && A < 100 && Math.floor(A / 5) % 2 === 0 && A % 5 === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: 0,
					y: sy(y + 5),
					width: FIELD_W,
					height: 5,
					fill: COL.stripe
				}) : null,
				A >= 80 && A < 100 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: 0,
					y: sy(y + 1),
					width: FIELD_W,
					height: 1,
					fill: "rgba(201,137,137,0.035)"
				}) : null,
				A >= 100 && A < 110 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: 0,
					y: sy(y + 1),
					width: FIELD_W,
					height: 1,
					fill: "rgba(197,204,212,0.07)"
				}) : null,
				A % 5 === 0 && A >= 0 && A <= 110 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
					x1: 0,
					x2: FIELD_W,
					y1: sy(y),
					y2: sy(y),
					stroke: A === 100 || A === 110 ? COL.lineStrong : COL.line,
					strokeWidth: A === 100 ? .24 : .1
				}) : null,
				A > 0 && A < 100 && A % 5 !== 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
					stroke: COL.line,
					strokeWidth: .08,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
							x1: .1,
							x2: .7,
							y1: sy(y),
							y2: sy(y)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
							x1: 52.6,
							x2: 53.2,
							y1: sy(y),
							y2: sy(y)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
							x1: 19.7,
							x2: 20.3,
							y1: sy(y),
							y2: sy(y)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
							x1: 33.03,
							x2: 33.63,
							y1: sy(y),
							y2: sy(y)
						})
					]
				}) : null,
				A % 10 === 0 && A > 0 && A < 100 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
					fill: COL.num,
					fontSize: 1.6,
					textAnchor: "middle",
					opacity: .55,
					style: { fontFamily: "var(--font-display)" },
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
						x: 9,
						y: sy(y) + .58,
						children: A <= 50 ? A : 100 - A
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
						x: 44.33,
						y: sy(y) + .58,
						children: A <= 50 ? A : 100 - A
					})]
				}) : null,
				A === 80 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
					x: 52.73,
					y: sy(y) - .35,
					fill: COL.num,
					fontSize: .62,
					textAnchor: "end",
					letterSpacing: .12,
					opacity: .7,
					children: "RED ZONE"
				}) : null,
				A === 105 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
					x: 26.67,
					y: sy(y) + .55,
					fill: COL.num,
					fontSize: 1.5,
					textAnchor: "middle",
					opacity: .6,
					letterSpacing: .5,
					style: { fontFamily: "var(--font-display)" },
					children: "END ZONE"
				}) : null
			] }, y);
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
			x1: 0,
			x2: 0,
			y1: 0,
			y2: H,
			stroke: COL.lineStrong,
			strokeWidth: .16
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
			x1: FIELD_W,
			x2: FIELD_W,
			y1: 0,
			y2: H,
			stroke: COL.lineStrong,
			strokeWidth: .16
		})
	] });
});
function PlayField({ play, si, t, cam, showPaths }) {
	const tr = (0, import_react.useMemo)(() => mergeTracks(play, si), [play, si]);
	const [y0, y1] = (0, import_react.useMemo)(() => viewRange(play), [play]);
	const sy = (0, import_react.useCallback)((y) => y1 - y, [y1]);
	const scn = play.scns[si];
	const paths = (0, import_react.useMemo)(() => trackPaths(tr, play.dur, sy), [
		tr,
		play.dur,
		sy
	]);
	const ball = ballAt(tr, scn.ball, t);
	const pos = ROSTER.map(([id, label, side]) => ({
		id,
		label,
		side,
		p: posAt(tr, id, t)
	}));
	const W = cam === "follow" ? 30 : 55.33;
	const x0 = cam === "follow" ? Math.max(-1, Math.min(54.33 - W, ball.x - W / 2)) : -1;
	const H = y1 - y0;
	const reads = new Set(scn.read);
	const carrier = ball.carrier && ball.carrier !== "C" ? posAt(tr, ball.carrier, t) : null;
	const trail = carrier && ball.carrier ? Array.from({ length: 13 }, (_, i) => posAt(tr, ball.carrier, Math.max(0, t - .6 + i * .05))).map((p) => p.x.toFixed(2) + "," + sy(p.y).toFixed(2)).join(" ") : null;
	let arc = null;
	if (ball.air) {
		const { fx, fy, tx, ty } = ball.air;
		const k = Math.min(1, Math.hypot(tx - fx, ty - fy) / 20);
		const mx = (fx + tx) / 2;
		const my = (sy(fy) + sy(ty)) / 2 - 3.2 * k;
		arc = "M" + fx + " " + sy(fy) + " Q" + mx + " " + my + " " + tx + " " + sy(ty);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: x0 + " 0 " + W + " " + H,
		width: "100%",
		className: "block select-none rounded-lg",
		style: {
			fontFamily: "var(--font-sans)",
			touchAction: "pan-y",
			aspectRatio: W + " / " + H
		},
		role: "img",
		"aria-label": play.name + ": " + scn.label + ", " + t.toFixed(1) + " seconds",
		"data-testid": "play-field",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Turf, {
				los: play.los,
				y0,
				y1
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: 0,
				x2: FIELD_W,
				y1: sy(0),
				y2: sy(0),
				stroke: COL.los,
				strokeWidth: .13,
				strokeDasharray: "0.5 0.35",
				opacity: .85
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: x0 + .7,
				y: sy(0) - .35,
				fill: "var(--color-muted)",
				fontSize: .72,
				letterSpacing: .08,
				children: "LOS"
			}),
			showPaths ? paths.map((q) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polyline", {
				points: q.d,
				fill: "none",
				stroke: q.side === "O" ? COL.off : COL.def,
				strokeWidth: .12,
				strokeDasharray: q.side === "D" ? "0.35 0.3" : void 0,
				opacity: .28
			}, q.id)) : null,
			arc ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: arc,
				fill: "none",
				stroke: "var(--color-muted)",
				strokeWidth: .11,
				strokeDasharray: "0.4 0.3"
			}) : null,
			trail ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polyline", {
				points: trail,
				fill: "none",
				stroke: COL.off,
				strokeWidth: .5,
				strokeLinecap: "round",
				opacity: .12
			}) : null,
			pos.filter((o) => o.side === "O").map((o) => {
				const e = engagedWith(tr, o.id, t);
				if (!e) return null;
				const q = posAt(tr, e, t);
				if (Math.hypot(q.x - o.p.x, q.y - o.p.y) > 1.7) return null;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
					x1: o.p.x,
					y1: sy(o.p.y),
					x2: q.x,
					y2: sy(q.y),
					stroke: "var(--color-muted)",
					strokeWidth: .42,
					strokeLinecap: "round",
					opacity: .4
				}, "b" + o.id);
			}),
			pos.map((o) => reads.has(o.id) ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: o.p.x,
					cy: sy(o.p.y),
					r: 1.15,
					fill: "none",
					stroke: COL.read,
					strokeWidth: .2
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: o.p.x,
					cy: sy(o.p.y),
					r: 1.15,
					fill: "none",
					stroke: COL.read,
					strokeWidth: .1,
					className: "pb-pulse"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
					x: o.p.x,
					y: sy(o.p.y) - 1.45,
					fill: COL.read,
					fontSize: .66,
					fontWeight: 700,
					textAnchor: "middle",
					letterSpacing: .08,
					children: "READ"
				})
			] }, "r" + o.id) : null),
			carrier ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: carrier.x,
				cy: sy(carrier.y),
				r: .95,
				fill: "none",
				stroke: COL.off,
				strokeWidth: .12
			}) : null,
			pos.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
				transform: "translate(" + o.p.x.toFixed(3) + " " + sy(o.p.y).toFixed(3) + ")",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					r: .62,
					fill: o.side === "O" ? COL.off : COL.def,
					stroke: "var(--color-bg)",
					strokeWidth: .07
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
					y: .21,
					fill: o.side === "O" ? COL.offInk : COL.defInk,
					fontSize: o.label.length > 1 ? .5 : .62,
					fontWeight: 700,
					textAnchor: "middle",
					children: o.label
				})]
			}, o.id)),
			ball.air ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
				cx: ball.x,
				cy: sy(ball.y),
				rx: .3,
				ry: .17,
				fill: "#000",
				opacity: .35
			}) : null,
			(() => {
				const by = sy(ball.y) - ball.h * 1.6 + (ball.carrier === "C" ? -.45 : 0);
				const s = 1 + ball.h * .5;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
					"data-testid": "ball",
					cx: ball.x,
					cy: by,
					rx: .34 * s,
					ry: .21 * s,
					fill: COL.ball,
					stroke: "#fff",
					strokeWidth: .06
				});
			})()
		]
	});
}
/** Small static diagram for the library cards: every player's full path from the base branch. */
var PlayThumb = (0, import_react.memo)(function PlayThumb({ play }) {
	const [y0, y1] = (0, import_react.useMemo)(() => viewRange(play), [play]);
	const paths = (0, import_react.useMemo)(() => trackPaths(mergeTracks(play, 0), play.dur, (y) => y1 - y), [play, y1]);
	const tr = (0, import_react.useMemo)(() => mergeTracks(play, 0), [play]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "4 0 45 " + (y1 - y0),
		preserveAspectRatio: "xMidYMid slice",
		className: "block h-16 w-full bg-inset",
		"aria-hidden": true,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: 4,
				y: 0,
				width: 45,
				height: y1 - y0,
				fill: COL.field
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: 0,
				x2: FIELD_W,
				y1,
				y2: y1,
				stroke: COL.los,
				strokeWidth: .2,
				strokeDasharray: "0.6 0.4",
				opacity: .6
			}),
			paths.map((q) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polyline", {
				points: q.d,
				fill: "none",
				stroke: q.side === "O" ? COL.off : COL.def,
				strokeWidth: q.side === "O" ? .32 : .2,
				opacity: q.side === "O" ? .7 : .35
			}, q.id)),
			ROSTER.map(([id, , side]) => {
				const p = posAt(tr, id, 0);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: p.x,
					cy: y1 - p.y,
					r: .55,
					fill: side === "O" ? COL.off : COL.def
				}, id);
			})
		]
	});
});
var HowItWorks = (0, import_react.memo)(function HowItWorks({ play }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "font-display text-2xl tracking-wide text-fg",
			children: "How it works"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
			className: "mt-4 grid gap-3 text-sm sm:grid-cols-2",
			children: [
				["Formation", play.formation],
				["Defense shown", play.defense],
				["The read", play.readKey],
				["Where it comes from", play.attribution]
			].map(([k, v]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-lg bg-raised p-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
					className: "font-mono text-[11px] uppercase tracking-[0.14em] text-faint",
					children: k
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
					className: "mt-1 leading-relaxed text-muted",
					children: v
				})]
			}, k))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
			className: "mt-6 font-mono text-[11px] uppercase tracking-[0.14em] text-faint",
			children: "Assignments"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-2 divide-y divide-line text-sm",
			children: play.assign.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "grid gap-1 py-2.5 sm:grid-cols-[130px_1fr] sm:gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-medium text-fg",
					children: a.title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "leading-relaxed text-muted",
					children: a.detail
				})]
			}, a.title))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
			className: "mt-6 font-mono text-[11px] uppercase tracking-[0.14em] text-faint",
			children: "Coaching points"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
			className: "mt-2 space-y-2 text-sm",
			children: play.points.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex gap-3 leading-relaxed text-muted",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mt-0.5 font-mono text-xs text-faint",
					children: String(i + 1).padStart(2, "0")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: p })]
			}, i))
		})
	] });
});
var WhyPanel = (0, import_react.memo)(function WhyPanel({ play }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "font-display text-2xl tracking-wide text-fg",
			children: "Why Norvell runs it"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-sm leading-relaxed text-muted",
			children: play.why
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
			className: "mt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-faint",
			children: "The numbers behind it"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-2 space-y-2 text-sm",
			children: play.whyStats.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex gap-2.5 leading-relaxed text-muted",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mt-2 size-1.5 shrink-0 rounded-full bg-accent",
					"aria-hidden": true
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: s })]
			}, i))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
			className: "mt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-faint",
			children: "Sources"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-2 space-y-1.5 text-sm",
			children: play.srcs.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: s.href,
				target: "_blank",
				rel: "noopener noreferrer",
				className: "text-fg underline decoration-line underline-offset-4 hover:decoration-accent",
				children: s.title
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "text-faint",
				children: [
					" ",
					"· ",
					s.site,
					", ",
					s.date
				]
			})] }, s.href))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-5 rounded-lg bg-raised p-3 text-xs leading-relaxed text-faint",
			children: "Rankings marked \"our data\" are FBS ranks from HASHMARK's CFBD play-by-play pulls (opponent-adjusted where it says adj). The animation is rebuilt from the written film breakdowns above, not player-tracking data, so spacing is approximate and every gain shown is illustrative."
		})
	] });
});
function PlaybookLab({ playKey, readKey, onSelect }) {
	const play = PLAYS.find((p) => p.key === playKey) ?? PLAYS[0];
	const si = Math.max(0, play.scns.findIndex((s) => s.key === readKey));
	const scn = play.scns[si];
	const [cat, setCat] = (0, import_react.useState)("all");
	const [t, setT] = (0, import_react.useState)(0);
	const [playing, setPlaying] = (0, import_react.useState)(false);
	const [speed, setSpeed] = (0, import_react.useState)(.5);
	const [cam, setCam] = (0, import_react.useState)("full");
	const [showPaths, setShowPaths] = (0, import_react.useState)(true);
	const tRef = (0, import_react.useRef)(0);
	const seek = (0, import_react.useCallback)((v) => {
		const n = Math.max(0, Math.min(play.dur, v));
		tRef.current = n;
		setT(n);
	}, [play.dur]);
	(0, import_react.useEffect)(() => {
		if (window.innerWidth < 640) setCam("follow");
	}, []);
	(0, import_react.useEffect)(() => {
		seek(0);
		const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
		setPlaying(!reduce);
	}, [
		play.key,
		si,
		seek
	]);
	(0, import_react.useEffect)(() => {
		if (!playing) return;
		let raf = 0;
		let last = performance.now();
		const tick = (now) => {
			const dt = Math.min(.05, (now - last) / 1e3);
			last = now;
			const n = Math.min(play.dur, tRef.current + dt * speed);
			tRef.current = n;
			setT(n);
			if (n >= play.dur) {
				setPlaying(false);
				return;
			}
			raf = requestAnimationFrame(tick);
		};
		raf = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(raf);
	}, [
		playing,
		speed,
		play.dur
	]);
	const done = t >= play.dur - .001;
	const toggle = () => {
		if (playing) return setPlaying(false);
		if (tRef.current >= play.dur - .001) seek(0);
		setPlaying(true);
	};
	const step = (d) => {
		setPlaying(false);
		seek(tRef.current + d);
	};
	const jump = (at) => {
		setPlaying(false);
		seek(at);
	};
	const onKey = (e) => {
		const tag = e.target.tagName;
		if (tag === "INPUT" || tag === "BUTTON" || tag === "A") return;
		if (e.key === " ") {
			e.preventDefault();
			toggle();
		} else if (e.key === "ArrowLeft") {
			e.preventDefault();
			step(-.1);
		} else if (e.key === "ArrowRight") {
			e.preventDefault();
			step(.1);
		}
	};
	let ni = 0;
	scn.notes.forEach((n, i) => {
		if (t >= n[0] - .001) ni = i;
	});
	const shown = cat === "all" ? PLAYS : PLAYS.filter((p) => PLAY_CATEGORY[p.key] === cat);
	const btn = "inline-flex h-10 items-center justify-center rounded-lg px-3 text-sm transition-colors duration-150";
	const seg = (on) => cn("inline-flex h-9 items-center justify-center whitespace-nowrap rounded-md px-3 text-[13px] transition-colors", on ? "bg-fg text-bg" : "text-muted hover:text-fg");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "-mx-4 mb-3 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0",
			role: "tablist",
			"aria-label": "Play type",
			children: [{
				key: "all",
				label: "All plays"
			}, ...PLAY_CATEGORIES].map((c) => {
				const n = c.key === "all" ? PLAYS.length : PLAYS.filter((p) => PLAY_CATEGORY[p.key] === c.key).length;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					role: "tab",
					"aria-selected": cat === c.key,
					onClick: () => setCat(c.key),
					className: cn("inline-flex h-10 shrink-0 items-center gap-2 rounded-full px-4 text-sm transition-colors sm:h-9", cat === c.key ? "bg-accent text-accent-fg" : "bg-raised text-muted hover:text-fg"),
					children: [c.label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-mono text-[11px] opacity-70",
						children: n
					})]
				}, c.key);
			})
		}),
		cat !== "all" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mb-3 text-sm text-faint",
			children: PLAY_CATEGORIES.find((c) => c.key === cat)?.blurb
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mb-6 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6",
			children: shown.map((p) => {
				const on = p.key === play.key;
				const n = PLAYS.indexOf(p) + 1;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					"aria-pressed": on,
					onClick: () => onSelect(p.key, void 0),
					className: cn("group min-w-0 overflow-hidden rounded-xl bg-surface text-left transition-shadow", on ? "shadow-[0_0_0_1px_var(--color-accent)]" : "shadow-[var(--shadow-border)] hover:shadow-[var(--shadow-border-hover)]"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlayThumb, { play: p }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "block px-3 py-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "block font-mono text-[10px] uppercase tracking-[0.14em] text-faint",
							children: [
								String(n).padStart(2, "0"),
								" · ",
								p.family
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: cn("mt-0.5 block truncate text-sm font-medium", on ? "text-fg" : "text-muted group-hover:text-fg"),
							children: p.short
						})]
					})]
				}, p.key);
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 lg:grid-cols-[minmax(0,1fr)_340px]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				className: "min-w-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					tabIndex: 0,
					onKeyDown: onKey,
					className: "outline-none",
					"aria-label": "Play viewer. Space plays or pauses, arrow keys step 0.1 seconds.",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl tracking-wide text-fg sm:text-3xl",
								children: play.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono text-[11px] uppercase tracking-[0.14em] text-faint",
								children: play.family
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mb-2 font-mono text-[11px] uppercase tracking-[0.14em] text-faint",
							children: "QB read: what the defender does"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mb-4 grid gap-2 sm:grid-cols-3",
							role: "radiogroup",
							"aria-label": "QB read branch",
							children: play.scns.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								role: "radio",
								"aria-checked": i === si,
								onClick: () => onSelect(play.key, i === 0 ? void 0 : s.key),
								className: cn("min-h-11 rounded-lg px-3 py-2 text-left text-sm leading-snug transition-colors", i === si ? "bg-fg text-bg" : "bg-raised text-muted hover:text-fg"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: cn("mr-1.5 font-mono text-[11px]", i === si ? "text-bg/70" : "text-faint"),
									children: String.fromCharCode(65 + i)
								}), s.label]
							}, s.key))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "overflow-hidden rounded-lg shadow-[var(--shadow-border)]",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlayField, {
								play,
								si,
								t,
								cam,
								showPaths
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-faint",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "size-2.5 rounded-full",
										style: { background: COL.off }
									}), "Offense"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "size-2.5 rounded-full",
										style: { background: COL.def }
									}), "Defense (4-2-5)"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "size-2.5 rounded-full border-2",
										style: { borderColor: COL.read }
									}), "QB's read key"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-1 w-3 rounded-full bg-muted/60" }), "Block"]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 flex items-end gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative min-w-0 flex-1 pt-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "absolute inset-x-2 top-0 h-4",
									children: scn.notes.map((n, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										title: n[1],
										"aria-label": "Jump to " + n[0].toFixed(1) + "s: " + n[1],
										onClick: () => jump(n[0]),
										className: "absolute top-0 flex h-4 w-4 -translate-x-1/2 items-center justify-center",
										style: { left: (n[0] / play.dur * 100).toFixed(2) + "%" },
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("size-2 rounded-full transition-colors", i === ni && t > 0 ? "bg-accent" : "bg-faint/60") })
									}, i))
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "range",
									min: 0,
									max: play.dur,
									step: .01,
									value: t,
									"aria-label": "Timeline",
									"data-testid": "timeline",
									onChange: (e) => {
										setPlaying(false);
										seek(Number(e.target.value));
									},
									className: "block h-7 w-full cursor-pointer accent-[var(--color-accent)]"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "mb-1.5 w-[86px] shrink-0 text-right font-mono text-xs tabular-nums text-muted",
								"data-testid": "clock",
								children: [
									t.toFixed(2),
									"s / ",
									play.dur.toFixed(1),
									"s"
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 flex flex-wrap items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: toggle,
									className: cn(btn, "min-w-[84px] bg-fg font-medium text-bg hover:opacity-90"),
									"data-testid": "play-toggle",
									children: playing ? "Pause" : done ? "Replay" : "Play"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										seek(0);
										setPlaying(true);
									},
									className: cn(btn, "bg-raised text-muted hover:text-fg"),
									children: "Restart"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => step(-.1),
									"aria-label": "Back 0.1 seconds",
									className: cn(btn, "bg-raised font-mono text-xs text-muted hover:text-fg"),
									children: "−0.1s"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => step(.1),
									"aria-label": "Forward 0.1 seconds",
									className: cn(btn, "bg-raised font-mono text-xs text-muted hover:text-fg"),
									children: "+0.1s"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "inline-flex rounded-lg bg-raised p-0.5",
									role: "group",
									"aria-label": "Speed",
									children: SPEEDS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										"aria-pressed": speed === s,
										onClick: () => setSpeed(s),
										className: seg(speed === s),
										children: [s, "x"]
									}, s))
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-2 flex flex-wrap items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "inline-flex rounded-lg bg-raised p-0.5",
								role: "group",
								"aria-label": "Camera",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-pressed": cam === "full",
									onClick: () => setCam("full"),
									className: seg(cam === "full"),
									children: "Full field"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-pressed": cam === "follow",
									onClick: () => setCam("follow"),
									className: seg(cam === "follow"),
									children: "Follow the ball"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg bg-raised px-3 text-[13px] text-muted",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "checkbox",
									checked: showPaths,
									onChange: (e) => setShowPaths(e.target.checked),
									className: "accent-[var(--color-accent)]"
								}), "Paths"]
							})]
						})
					]
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex min-w-0 flex-col gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-[11px] uppercase tracking-[0.14em] text-faint",
						children: "Now"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1.5 min-h-[3.5rem] text-sm leading-relaxed text-fg",
						"aria-live": "polite",
						"data-testid": "now-note",
						children: scn.notes[ni]?.[1]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: cn("mt-3 rounded-lg p-3 text-sm transition-colors", done ? "bg-raised text-fg" : "bg-inset text-faint"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono text-[11px] uppercase tracking-[0.14em] text-faint",
							children: "Result · "
						}), scn.result]
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-2 font-mono text-[11px] uppercase tracking-[0.14em] text-faint",
					children: "Coaching notes · tap to jump"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "space-y-1",
					children: scn.notes.map((n, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => jump(n[0]),
						className: cn("grid w-full grid-cols-[44px_1fr] gap-2 rounded-lg px-2 py-2 text-left text-[13px] leading-snug transition-colors", i === ni ? "bg-raised text-fg" : "text-muted hover:bg-raised/60 hover:text-fg"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-mono text-xs tabular-nums text-faint",
							children: [n[0].toFixed(2), "s"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: n[1] })]
					}) }, i))
				})] })]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 grid gap-4 lg:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HowItWorks, { play }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhyPanel, { play })]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-6 text-xs leading-relaxed text-faint",
			children: [
				"Norvell's full play-calling record, season by season, is on",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/coordinators",
					className: "text-muted underline decoration-line underline-offset-4 hover:text-fg",
					children: "Best coordinators"
				}),
				". Keyboard: Space plays or pauses, ← → step 0.1s."
			]
		})
	] });
}
function PlaybookPage() {
	const search = Route$18.useSearch();
	const navigate = useNavigate();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHead, {
		kicker: "Playbook Lab",
		title: "Mike Norvell's offense, animated",
		lede: "Texas A&M's new offensive coordinator, six plays deep. Every play shows all 22 players and circles the defender the quarterback reads. Pick what that defender does and watch the answer. Slow it down, scrub the timeline, or tap a coaching note to jump to that moment."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlaybookLab, {
		playKey: search.play ?? DEFAULT_PLAY,
		readKey: search.read,
		onSelect: (play, read) => navigate({
			to: "/playbook",
			search: {
				play: play === DEFAULT_PLAY ? void 0 : play,
				read
			},
			replace: true,
			resetScroll: false
		})
	})] });
}
//#endregion
export { PlaybookPage as component };
