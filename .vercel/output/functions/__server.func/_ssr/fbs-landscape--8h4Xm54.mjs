import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { S as useNavigate, w as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Ht as cn } from "./router-BmVp9ZdI.mjs";
import { n as formatSeasonRecord } from "./season-record-DXyXgYg5.mjs";
import { a as fmtMetric, c as metricValue, d as rankIn, f as readableTeamColor, n as LANDSCAPE_FILTERS, o as inLandscapeFilter, r as LANDSCAPE_METRICS, s as mean, t as AXIS_PRESETS, u as presetOf } from "./landscape-BMtLlF6-.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/fbs-landscape--8h4Xm54.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function useWidth(initial) {
	const ref = (0, import_react.useRef)(null);
	const [w, setW] = (0, import_react.useState)(initial);
	(0, import_react.useEffect)(() => {
		const el = ref.current;
		if (!el) return;
		const set = () => setW(Math.max(260, Math.round(el.clientWidth)));
		set();
		if (typeof ResizeObserver === "undefined") return;
		const ro = new ResizeObserver(set);
		ro.observe(el);
		return () => ro.disconnect();
	}, []);
	return [ref, w];
}
function domain(rows, key) {
	const xs = rows.map((r) => metricValue(r, key)).filter((v) => v != null);
	if (!xs.length) return [0, 1];
	let lo = Math.min(...xs);
	let hi = Math.max(...xs);
	if (lo === hi) {
		lo -= 1;
		hi += 1;
	}
	const pad = (hi - lo) * .06;
	return [lo - pad, hi + pad];
}
function tickFmt(key, v) {
	const m = LANDSCAPE_METRICS[key];
	const d = m.digits >= 3 ? 2 : Math.max(0, m.digits - 1);
	const s = Math.abs(v).toFixed(d);
	return (v < 0 ? "−" : "") + s + m.suffix;
}
/**
* Interactive FBS Landscape: every FBS team as a dot on two real unit stats, oriented so right and up are better.
* Crosshairs sit at the FBS average. Full mode adds axis presets, conference pills, team search and labels;
* mini mode (team pages) spotlights one team with its conference peers tinted.
*/
function FbsLandscape({ rows, mode = "full", highlight, asOf }) {
	const mini = mode === "mini";
	const navigate = useNavigate();
	const [ref, w] = useWidth(mini ? 340 : 720);
	const [presetKey, setPresetKey] = (0, import_react.useState)("epa");
	const [filter, setFilter] = (0, import_react.useState)("All");
	const [q, setQ] = (0, import_react.useState)("");
	const [hover, setHover] = (0, import_react.useState)(null);
	const [picked, setPicked] = (0, import_react.useState)(null);
	const preset = presetOf(presetKey);
	const xM = LANDSCAPE_METRICS[preset.x];
	const yM = LANDSCAPE_METRICS[preset.y];
	const hiTeam = highlight ? rows.find((r) => r.slug === highlight) : void 0;
	const h = mini ? Math.round(Math.min(340, Math.max(230, w * .72))) : Math.round(Math.min(560, Math.max(340, w * .66)));
	const m = mini ? {
		l: 12,
		r: 12,
		t: 12,
		b: 12
	} : {
		l: w < 480 ? 40 : 48,
		r: 14,
		t: 16,
		b: 40
	};
	const pw = w - m.l - m.r;
	const ph = h - m.t - m.b;
	const query = q.trim().toLowerCase();
	const matches = (0, import_react.useMemo)(() => query.length >= 2 ? rows.filter((r) => r.name.toLowerCase().includes(query) || r.shortName.toLowerCase().includes(query)).map((r) => r.slug) : [], [rows, query]);
	const matchSet = new Set(matches);
	const { pts, sx, sy, xd, yd, mx, my } = (0, import_react.useMemo)(() => {
		const xd = domain(rows, preset.x);
		const yd = domain(rows, preset.y);
		const sx = (v) => xM.hi ? m.l + (v - xd[0]) / (xd[1] - xd[0]) * pw : m.l + (xd[1] - v) / (xd[1] - xd[0]) * pw;
		const sy = (v) => yM.hi ? m.t + (yd[1] - v) / (yd[1] - yd[0]) * ph : m.t + (v - yd[0]) / (yd[1] - yd[0]) * ph;
		const pts = [];
		for (const t of rows) {
			const xv = metricValue(t, preset.x);
			const yv = metricValue(t, preset.y);
			if (xv == null || yv == null) continue;
			const active = mini ? t.slug === highlight || !!hiTeam && t.conference === hiTeam.conference : inLandscapeFilter(t, filter);
			pts.push({
				t,
				x: sx(xv),
				y: sy(yv),
				active
			});
		}
		return {
			pts,
			sx,
			sy,
			xd,
			yd,
			mx: mean(rows.map((r) => metricValue(r, preset.x))),
			my: mean(rows.map((r) => metricValue(r, preset.y)))
		};
	}, [
		rows,
		preset,
		filter,
		mini,
		highlight,
		hiTeam,
		xM.hi,
		yM.hi,
		m.l,
		m.t,
		pw,
		ph
	]);
	const focus = hover ?? picked ?? (matches.length === 1 ? matches[0] : null);
	const focusPt = focus ? pts.find((p) => p.t.slug === focus) : void 0;
	const activeN = pts.filter((p) => p.active).length;
	function nearest(e) {
		const box = e.currentTarget.getBoundingClientRect();
		const px = (e.clientX - box.left) / box.width * w;
		const py = (e.clientY - box.top) / box.height * h;
		let best = null;
		let bd = (mini ? 18 : 22) ** 2;
		for (const p of pts) {
			if (!mini && !p.active) continue;
			const d = (p.x - px) ** 2 + (p.y - py) ** 2;
			if (d < bd) {
				bd = d;
				best = p;
			}
		}
		return best;
	}
	const labelSlugs = /* @__PURE__ */ new Set();
	if (!mini && w >= 520) {
		const act = pts.filter((p) => p.active).sort((a, b) => a.t.hxRank - b.t.hxRank);
		for (const p of act.length <= 16 ? act : act.slice(0, 10)) labelSlugs.add(p.t.slug);
	}
	for (const s of matches.slice(0, 6)) labelSlugs.add(s);
	if (highlight) labelSlugs.add(highlight);
	const xTicks = [
		0,
		.25,
		.5,
		.75,
		1
	].map((f) => xd[0] + (xd[1] - xd[0]) * (.04 + f * .92));
	const yTicks = [
		0,
		.25,
		.5,
		.75,
		1
	].map((f) => yd[0] + (yd[1] - yd[0]) * (.04 + f * .92));
	const qFont = mini ? 9 : w < 480 ? 9.5 : 11;
	const sorted = [...pts].sort((a, b) => Number(a.active) - Number(b.active) || (a.t.slug === highlight ? 1 : 0) - (b.t.slug === highlight ? 1 : 0));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		!mini ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-4 space-y-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1",
				role: "tablist",
				"aria-label": "Landscape axes",
				children: AXIS_PRESETS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					role: "tab",
					"aria-selected": presetKey === p.key,
					onClick: () => {
						setPresetKey(p.key);
						setPicked(null);
					},
					className: cn("inline-flex h-10 shrink-0 items-center rounded-lg px-3 text-sm transition-colors duration-150 sm:h-9", presetKey === p.key ? "bg-accent text-accent-fg" : "bg-raised text-muted hover:text-fg"),
					children: p.label
				}, p.key))
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1 lg:flex-wrap lg:overflow-visible",
					role: "group",
					"aria-label": "Filter teams",
					children: LANDSCAPE_FILTERS.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-pressed": filter === f,
						onClick: () => {
							setFilter(f);
							setPicked(null);
						},
						className: cn("inline-flex h-9 shrink-0 items-center rounded-full px-3 text-xs transition-colors duration-150", filter === f ? "bg-fg text-bg" : "bg-raised text-muted hover:text-fg"),
						children: f
					}, f))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "relative block lg:w-60",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "sr-only",
							children: "Find a team"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: q,
							onChange: (e) => {
								setQ(e.target.value);
								setPicked(null);
							},
							placeholder: "Find a team…",
							className: "h-10 w-full rounded-lg border border-line bg-inset px-3 text-base text-fg placeholder:text-faint sm:h-9 sm:text-sm"
						}),
						query.length >= 2 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[11px] tabular text-faint",
							children: [
								matches.length,
								" ",
								matches.length === 1 ? "match" : "matches"
							]
						}) : null
					]
				})]
			})]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mb-2 flex gap-1",
			role: "tablist",
			"aria-label": "Map axes",
			children: AXIS_PRESETS.filter((p) => p.key !== "hx").map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				role: "tab",
				"aria-selected": presetKey === p.key,
				onClick: () => setPresetKey(p.key),
				className: cn("inline-flex h-8 items-center rounded-md px-2.5 text-xs transition-colors", presetKey === p.key ? "bg-raised text-fg" : "text-faint hover:text-muted"),
				children: p.key === "epa" ? "EPA" : p.label
			}, p.key))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			ref,
			className: "relative w-full select-none",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
				width: "100%",
				height: h,
				viewBox: `0 0 ${w} ${h}`,
				role: "img",
				"aria-label": `${preset.label}: ${xM.label} against ${yM.label} for every FBS team`,
				className: "block touch-manipulation",
				onPointerMove: (e) => {
					if (e.pointerType !== "mouse") return;
					setHover(nearest(e)?.t.slug ?? null);
				},
				onPointerLeave: (e) => {
					if (e.pointerType === "mouse") setHover(null);
				},
				onPointerUp: (e) => {
					const p = nearest(e);
					if (e.pointerType === "mouse") {
						if (p) navigate({
							to: "/teams/$slug",
							params: { slug: p.t.slug }
						});
					} else setPicked(p && p.t.slug !== picked ? p.t.slug : null);
				},
				style: { cursor: hover ? "pointer" : "crosshair" },
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("radialGradient", {
						id: `lsq-${mode}`,
						cx: "100%",
						cy: "0%",
						r: "80%",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "0%",
							stopColor: "var(--color-up)",
							stopOpacity: "0.10"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "100%",
							stopColor: "var(--color-up)",
							stopOpacity: "0"
						})]
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
						x: m.l,
						y: m.t,
						width: pw,
						height: ph,
						rx: mini ? 8 : 10,
						fill: "var(--color-inset)"
					}),
					mx != null && my != null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
						x: sx(mx),
						y: m.t,
						width: Math.max(0, m.l + pw - sx(mx)),
						height: Math.max(0, sy(my) - m.t),
						fill: `url(#lsq-${mode})`
					}) : null,
					!mini ? xTicks.map((v, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
						x1: sx(v),
						x2: sx(v),
						y1: m.t,
						y2: m.t + ph,
						stroke: "var(--color-line)",
						strokeDasharray: "2 4"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
						x: sx(v),
						y: m.t + ph + 15,
						textAnchor: "middle",
						fontSize: 10,
						fill: "var(--color-faint)",
						className: "tabular",
						children: tickFmt(preset.x, v)
					})] }, `x${i}`)) : null,
					!mini ? yTicks.map((v, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
						x1: m.l,
						x2: m.l + pw,
						y1: sy(v),
						y2: sy(v),
						stroke: "var(--color-line)",
						strokeDasharray: "2 4"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
						x: m.l - 6,
						y: sy(v) + 3,
						textAnchor: "end",
						fontSize: 10,
						fill: "var(--color-faint)",
						className: "tabular",
						children: tickFmt(preset.y, v)
					})] }, `y${i}`)) : null,
					mx != null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
						x1: sx(mx),
						x2: sx(mx),
						y1: m.t,
						y2: m.t + ph,
						stroke: "var(--color-muted)",
						strokeOpacity: .55,
						strokeWidth: 1
					}) : null,
					my != null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
						x1: m.l,
						x2: m.l + pw,
						y1: sy(my),
						y2: sy(my),
						stroke: "var(--color-muted)",
						strokeOpacity: .55,
						strokeWidth: 1
					}) : null,
					[
						[
							"tr",
							m.l + pw - 8,
							m.t + qFont + 6,
							"end"
						],
						[
							"tl",
							m.l + 8,
							m.t + qFont + 6,
							"start"
						],
						[
							"br",
							m.l + pw - 8,
							m.t + ph - 8,
							"end"
						],
						[
							"bl",
							m.l + 8,
							m.t + ph - 8,
							"start"
						]
					].map(([k, x, y, anchor]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
						x,
						y,
						textAnchor: anchor,
						fontSize: qFont,
						letterSpacing: "0.12em",
						fill: k === "tr" ? "var(--color-up)" : k === "bl" ? "var(--color-down)" : "var(--color-faint)",
						fillOpacity: .85,
						style: { textTransform: "uppercase" },
						children: preset.quadrants[k]
					}, k)),
					sorted.map((p) => {
						const isHi = p.t.slug === highlight;
						const isFocus = p.t.slug === focus;
						const isMatch = matchSet.has(p.t.slug);
						const col = readableTeamColor(p.t.color);
						const r = isHi ? 7 : isFocus ? 7 : p.active ? mini ? 3.6 : w < 480 ? 4.2 : 5 : mini ? 2.6 : 3.2;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
							cx: p.x,
							cy: p.y,
							r,
							fill: p.active || isFocus ? col : "var(--color-faint)",
							fillOpacity: isHi || isFocus ? 1 : p.active ? mini ? .7 : .88 : .22,
							stroke: isHi || isFocus || isMatch ? "var(--color-fg)" : p.active ? "var(--color-bg)" : "none",
							strokeWidth: isHi || isFocus || isMatch ? 2 : .8,
							style: { transition: "cx 450ms cubic-bezier(0.22,1,0.36,1), cy 450ms cubic-bezier(0.22,1,0.36,1), r 150ms" }
						}, p.t.slug);
					}),
					placeLabels(pts.filter((p) => labelSlugs.has(p.t.slug)), highlight, matchSet).map((p) => {
						const right = p.x < m.l + pw - 70;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
							x: p.x + (right ? 8 : -8),
							y: p.y + 3.5,
							textAnchor: right ? "start" : "end",
							fontSize: p.t.slug === highlight ? 12 : 10.5,
							fontWeight: p.t.slug === highlight ? 600 : 500,
							fill: "var(--color-fg)",
							stroke: "var(--color-inset)",
							strokeWidth: 3,
							paintOrder: "stroke",
							pointerEvents: "none",
							children: p.t.shortName
						}, `l-${p.t.slug}`);
					}),
					!mini ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
						x: m.l + pw,
						y: h - 4,
						textAnchor: "end",
						fontSize: 10.5,
						fill: "var(--color-muted)",
						children: preset.xCaption
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
						x: m.l + 2,
						y: m.t - 5,
						fontSize: 10.5,
						fill: "var(--color-muted)",
						children: preset.yCaption
					})] }) : null
				]
			}), focusPt ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tip, {
				p: focusPt,
				preset,
				rows,
				w,
				h,
				mini
			}) : null]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-xs leading-relaxed text-faint",
			children: mini ? `Each dot is one FBS team; ${hiTeam?.conference ?? "conference"} peers in color. Crosshairs are the FBS average; right and up are better.` : `${activeN} of ${pts.length} FBS teams highlighted. Crosshairs mark the FBS average; right and up are better on both axes (defensive “allowed” stats are flipped). ${preset.key === "hx" ? "HX is HASHMARK's only rating; schedule played is the average HX of FBS opponents faced." : "Stats are CFBD opponent-adjusted; they are stats, not HX."} ${asOf ? `Through ${asOf}.` : ""} Hover or tap a dot for the numbers; click to open the team.`
		})
	] });
}
/** Greedy label placement: highlight and search hits first, then HX order; drop labels that would collide. */
function placeLabels(cands, highlight, must) {
	const pri = (p) => p.t.slug === highlight ? -2 : must.has(p.t.slug) ? -1 : 0;
	const order = [...cands].sort((a, b) => pri(a) - pri(b) || a.t.hxRank - b.t.hxRank);
	const placed = [];
	for (const p of order) {
		const w = p.t.shortName.length * 6.2 + 10;
		if (!placed.some((q) => Math.abs(q.y - p.y) < 12 && Math.abs(q.x - p.x) < w) || pri(p) < 0) placed.push(p);
	}
	return placed;
}
function Tip({ p, preset, rows, w, h, mini }) {
	const t = p.t;
	const tw = mini ? 200 : 228;
	const left = p.x > w / 2 ? Math.max(4, p.x - tw - 14) : Math.min(w - tw - 4, p.x + 14);
	const top = Math.min(Math.max(4, p.y - 46), h - (mini ? 112 : 132));
	const xv = metricValue(t, preset.x);
	const yv = metricValue(t, preset.y);
	const xr = rankIn(rows, preset.x, xv);
	const yr = rankIn(rows, preset.y, yv);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pointer-events-auto absolute z-10 rounded-xl border border-line bg-surface/95 p-3 text-xs shadow-[0_8px_30px_rgba(0,0,0,0.45)] backdrop-blur",
		style: {
			left,
			top,
			width: tw
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "inline-block h-3 w-1.5 rounded-sm",
					style: { background: readableTeamColor(t.color) }
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "truncate font-medium text-fg",
					children: t.name
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-1 text-faint",
				children: [
					t.conference,
					" · ",
					formatSeasonRecord(t.w, t.l),
					" · HX No. ",
					t.hxRank,
					t.apRank ? ` · AP ${t.apRank}` : ""
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
				className: "mt-2 space-y-1 tabular",
				children: [[
					preset.x,
					xv,
					xr
				], [
					preset.y,
					yv,
					yr
				]].map(([k, v, r]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-baseline justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "truncate text-muted",
						children: LANDSCAPE_METRICS[k].short
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
						className: "shrink-0 text-fg",
						children: [fmtMetric(k, v), r ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "ml-1.5 text-faint",
							children: ["#", r.rank]
						}) : null]
					})]
				}, k))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/teams/$slug",
				params: { slug: t.slug },
				className: "mt-2 inline-flex min-h-8 items-center text-accent hover:underline",
				children: "Open team page →"
			})
		]
	});
}
//#endregion
export { FbsLandscape as t };
