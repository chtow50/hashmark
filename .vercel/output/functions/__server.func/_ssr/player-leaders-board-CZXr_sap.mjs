import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { S as useNavigate, w as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { A as isConfScope, G as posSearch, I as parseLeaderScope, O as fmtStat, U as posGroup, W as posMetric, Z as viewPos, _ as SOURCE_LABEL, c as LEADER_POOLS, f as POS_COLS, g as SCOPE_LABEL, i as DEFAULT_POS_SORT, m as QUALIFY, p as POS_GROUPS, r as DEFAULT_POS_GROUP, s as LEADER_CONFS, x as blankEpa, z as parsePosSort } from "./player-leaders-nneLxhEw.mjs";
import { F as TeamMark, Nt as cn, Ot as PageHead, gt as getPlayerGameLog, kt as Panel } from "./router-D3DWBSl1.mjs";
import { t as boxCheck } from "./player-games-DTHcaI77.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/player-leaders-board-CZXr_sap.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* Yards-by-game sparkline and expandable game log for the rusher / receiver leaderboards.
* Game lines are CFBD box scores (ESPN box); the board's season numbers stay the official box (cfbstats),
* and the log shows both whenever they differ. Nothing is estimated.
*/
var fmtInt = (x) => x.toLocaleString("en-US");
var VOL = {
	rush: {
		short: "Car",
		word: "carries",
		one: "carry"
	},
	rec: {
		short: "Rec",
		word: "catches",
		one: "catch"
	}
};
var YDS = {
	rush: "rushing",
	rec: "receiving"
};
/** Bars of yards per team game on a fixed 0–200 scale; 200+ games are drawn full height in green. */
function Sparkline({ values, pos, name }) {
	const H = 28;
	const BW = 5;
	const W = Math.max(values.length * 7 - 2, BW);
	const base = 25;
	const label = `${name}, ${YDS[pos]} yards by game: ${values.map((v) => v == null ? "no line" : String(v)).join(", ")}`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		width: W,
		height: H,
		viewBox: `0 0 ${W} ${H}`,
		role: "img",
		"aria-label": label,
		className: "block shrink-0 overflow-visible",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
			x1: 0,
			x2: W,
			y1: 25.5,
			y2: 25.5,
			stroke: "currentColor",
			strokeOpacity: .2
		}), values.map((v, i) => {
			const x = i * 7;
			if (v == null) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: x + 1.5,
				y: 24,
				width: 2,
				height: 2,
				rx: 1,
				fill: "currentColor",
				fillOpacity: .3
			}, i);
			if (v <= 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x,
				y: 26,
				width: BW,
				height: 2,
				fill: "var(--color-down)"
			}, i);
			const capped = v >= 200;
			const h = Math.max(2, Math.round(Math.min(v, 200) / 200 * 24));
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x,
				y: base - h,
				width: BW,
				height: h,
				rx: 1,
				fill: capped ? "var(--color-up)" : "currentColor",
				fillOpacity: capped ? 1 : .75
			}, i);
		})]
	});
}
/** The sparkline as a toggle for the game log; "—" when the player has no matched game boxes. */
function GameLogToggle({ values, check, pos, name, open, onToggle, controls }) {
	if (!values || !values.length) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "text-xs text-faint",
		title: "No game log: the name could not be matched in the game box scores",
		children: "—"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: onToggle,
		"aria-expanded": open,
		"aria-controls": controls,
		className: "inline-flex min-h-10 items-center gap-2 rounded-lg px-1.5 text-fg/80 hover:bg-raised hover:text-fg lg:gap-1 lg:px-1",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkline, {
				values,
				pos,
				name
			}),
			check === "off" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "text-[11px] text-fg",
				title: "These game boxes do not add up to the official season line; open the log for details",
				children: ["≠", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "sr-only",
					children: " game boxes differ from the official season line"
				})]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "whitespace-nowrap text-[11px] text-muted",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "lg:sr-only",
					children: open ? "Hide " : "Log "
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					"aria-hidden": true,
					children: open ? "▴" : "▾"
				})]
			})
		]
	});
}
var where = (ha) => ha === "A" ? "at" : ha === "N" ? "vs (N)" : "vs";
/** Loads and shows one player's game log (fetched on open; nothing ships until asked). */
function GameLogPanel({ pos, playerKey, id }) {
	const [state, setState] = (0, import_react.useState)({
		log: null,
		err: false,
		loading: true
	});
	(0, import_react.useEffect)(() => {
		let live = true;
		setState({
			log: null,
			err: false,
			loading: true
		});
		getPlayerGameLog({ data: {
			pos,
			key: playerKey
		} }).then((log) => live && setState({
			log,
			err: false,
			loading: false
		})).catch(() => live && setState({
			log: null,
			err: true,
			loading: false
		}));
		return () => {
			live = false;
		};
	}, [pos, playerKey]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		id,
		className: "rounded-xl bg-inset",
		"aria-live": "polite",
		children: state.loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "px-3 py-4 text-sm text-muted",
			children: "Loading game log…"
		}) : state.err || !state.log ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "px-3 py-4 text-sm text-muted",
			children: "Game log unavailable right now."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogTable, { log: state.log })
	});
}
function LogTable({ log }) {
	const v = VOL[log.pos];
	const check = boxCheck(log.box, log.official);
	const dy = log.box.yds - log.official.yds;
	const dv = log.box.vol - log.official.vol;
	const dt = log.box.td - log.official.td;
	const gap = [
		dy ? `${Math.abs(dy)} yds ${dy < 0 ? "short" : "over"}` : null,
		dv ? `${Math.abs(dv)} ${Math.abs(dv) === 1 ? v.one : v.word} ${dv < 0 ? "short" : "over"}` : null,
		dt ? `${Math.abs(dt)} TD ${dt < 0 ? "short" : "over"}` : null
	].filter(Boolean);
	const th = "px-1.5 py-2 font-medium sm:px-3";
	const td = "px-1.5 py-1.5 sm:px-3";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "overflow-x-auto",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
				className: "w-full text-[13px] sm:text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "text-[11px] uppercase tracking-wide text-muted",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: cn(th, "text-left"),
								children: "Wk"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: cn(th, "text-left"),
								children: "Opponent"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: cn(th, "text-left"),
								children: "Result"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: cn(th, "text-right"),
								children: v.short
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: cn(th, "text-right"),
								children: "Yds"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: cn(th, "text-right"),
								children: "TD"
							})
						]
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: log.rows.map((g, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: cn("border-t border-border/60", g.vol == null && "text-faint"),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: cn(td, "tabular text-muted"),
								children: g.w
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
								className: cn(td, "sm:whitespace-nowrap"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-muted",
									children: [where(g.ha), " "]
								}), g.gameKey ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/games/$key",
									params: { key: g.gameKey },
									className: "underline decoration-faint underline-offset-4 hover:text-fg",
									children: g.opp
								}) : g.opp]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
								className: cn(td, "whitespace-nowrap tabular"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									style: { color: g.result.startsWith("W") ? "var(--color-up)" : g.result.startsWith("L") ? "var(--color-down)" : void 0 },
									children: g.result.slice(0, 1)
								}), g.result.slice(1)]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: cn(td, "text-right tabular"),
								children: g.vol ?? "—"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: cn(td, "text-right tabular font-medium"),
								children: g.yds == null ? "—" : fmtInt(g.yds)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: cn(td, "text-right tabular"),
								children: g.td ?? "—"
							})
						]
					}, `${g.date}-${i}`)) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tfoot", {
						className: "text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "border-t border-border",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
									colSpan: 3,
									className: cn(td, "text-muted"),
									children: [
										"Game boxes (",
										log.box.games,
										" G)"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: cn(td, "text-right tabular"),
									children: log.box.vol
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: cn(td, "text-right tabular"),
									children: fmtInt(log.box.yds)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: cn(td, "text-right tabular"),
									children: log.box.td
								})
							]
						}), check !== "exact" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								colSpan: 3,
								className: cn(td, "text-muted"),
								children: "Official season line"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: cn(td, "text-right tabular"),
								children: log.official.vol
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: cn(td, "text-right tabular"),
								children: fmtInt(log.official.yds)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: cn(td, "text-right tabular"),
								children: log.official.td
							})
						] }) : null]
					})
				]
			})
		}),
		check === "off" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "border-t border-border px-3 py-2 text-xs leading-relaxed text-fg",
			children: [
				"Heads up: these game boxes are off the official season line (",
				gap.join(", "),
				"), so the box scores and the official stats credit at least one game differently. The board and its ranks use the official line."
			]
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "border-t border-border px-3 py-2 text-xs leading-relaxed text-muted",
			children: [
				"Regular season through ",
				log.asOf,
				". — = no ",
				v.one,
				" in that game's box score. Game lines: CollegeFootballData box scores (ESPN box).",
				" ",
				check === "exact" ? "They add up exactly to the official season line on the board." : check === "near" ? "They are within a few yards of the official season line (cfbstats), the usual stat-correction gap. The board and its ranks use the official line." : "Official season line: cfbstats."
			]
		})
	] });
}
/**
* Shared page body for the rusher and receiver stat leaderboards (/stats/rushing-leaders,
* /stats/receiving-leaders), plus the position switch used on those pages and the QB leaderboard.
* Real season stats only, each column with its FBS rank inside the chosen position group.
*/
var PAGE = 25;
var POS_PATH = {
	rush: "/stats/rushing-leaders",
	rec: "/stats/receiving-leaders"
};
var SORT_LABEL = {
	rush: {
		yds: "Rushing yards",
		ypg: "Rush yards per game",
		att: "Carries",
		ypc: "Yards per carry",
		td: "Rushing TDs",
		tepa: "Total rushing EPA",
		epa: "EPA per rush",
		use: "Rush usage"
	},
	rec: {
		yds: "Receiving yards",
		ypg: "Receiving yards per game",
		rec: "Receptions",
		ypr: "Yards per reception",
		td: "Receiving TDs",
		tepa: "Total receiving EPA",
		epa: "EPA per target",
		use: "Target usage"
	}
};
/** Lowercase a label's first letter for mid-sentence use, leaving acronyms (EPA) alone. */
var lc = (x) => x.length > 1 && x[1] === x[1].toLowerCase() ? x[0].toLowerCase() + x.slice(1) : x;
var pill = (on) => cn("inline-flex h-10 flex-1 items-center justify-center whitespace-nowrap rounded-lg px-3 text-[13px] font-medium transition-colors sm:flex-none sm:px-4 sm:text-sm", on ? "bg-fg text-bg" : "text-muted hover:text-fg");
/** QBs · Rushers · Receivers switch shown at the top of each leaderboard. */
function PositionSwitch({ active }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
		className: "mb-4 flex max-w-full overflow-x-auto rounded-xl bg-raised p-1 sm:inline-flex",
		"aria-label": "Leaderboard position",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/stats/qb-leaders",
				"aria-current": active === "qb" ? "page" : void 0,
				className: pill(active === "qb"),
				children: "QBs"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/stats/rushing-leaders",
				"aria-current": active === "rush" ? "page" : void 0,
				className: pill(active === "rush"),
				children: "Rushers"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/stats/receiving-leaders",
				"aria-current": active === "rec" ? "page" : void 0,
				className: pill(active === "rec"),
				children: "Receivers"
			})
		]
	});
}
/** Stats-window, end-of-season, and portal framing. Postseason items drop off once the stats date passes them. */
function SeasonFraming({ asOf }) {
	const pendingText = [...[{
		d: "2026-12-05",
		t: "conference championship games (Sat Dec 5)"
	}, {
		d: "2026-12-12",
		t: "Army–Navy (Sat Dec 12)"
	}].filter((x) => asOf < x.d).map((x) => x.t), "bowls and the College Football Playoff"];
	const list = pendingText.length > 1 ? `${pendingText.slice(0, -1).join(", ")} and ${pendingText.at(-1)}` : pendingText[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
		className: "mb-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "font-display text-lg",
			children: "Season to date, end of season, and the portal"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
			className: "mt-2 space-y-1.5 text-sm leading-relaxed text-muted",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-fg",
					children: [
						"Season to date through ",
						asOf,
						"."
					]
				}),
				" These are regular-season numbers. Not in yet: ",
				list,
				". The boards update with each stats refresh, so the last regular-season refresh is the end-of-regular-season comparison."
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-fg",
				children: "Transfer-portal comparisons are not here yet."
			}), " The portal window opens in January. Once real entries and commitments are public, movers can be compared on these same stats. Nothing is projected before then."] })]
		})]
	});
}
function PosLeadersBoard({ pos, asOf, base, search }) {
	const path = POS_PATH[pos];
	const navigate = useNavigate();
	const group = search.group ?? DEFAULT_POS_GROUP[pos];
	const scope = search.scope ?? "fbs";
	const sort = search.sort ?? DEFAULT_POS_SORT[pos];
	const dir = search.dir ?? "best";
	const g = posGroup(pos, group);
	const sm = posMetric(pos, sort);
	const cols = POS_COLS[pos];
	const { n, groupN, rows } = (0, import_react.useMemo)(() => viewPos(pos, base, {
		group,
		scope,
		sort,
		dir
	}), [
		pos,
		base,
		group,
		scope,
		sort,
		dir
	]);
	const blank = (0, import_react.useMemo)(() => blankEpa(pos, base, group), [
		pos,
		base,
		group
	]);
	const [showAll, setShowAll] = (0, import_react.useState)(false);
	const [openLogs, setOpenLogs] = (0, import_react.useState)(() => /* @__PURE__ */ new Set());
	const toggleLog = (key) => setOpenLogs((s) => {
		const next = new Set(s);
		if (next.has(key)) next.delete(key);
		else next.add(key);
		return next;
	});
	const logId = (key, at) => `log-${at}-${key.replace(/[^a-zA-Z0-9]+/g, "-")}`;
	(0, import_react.useEffect)(() => {
		setShowAll(false);
	}, [
		group,
		scope,
		sort,
		dir
	]);
	const shown = showAll ? rows : rows.slice(0, PAGE);
	const q = QUALIFY[pos];
	const scopeName = SCOPE_LABEL[scope];
	const go = (s) => void navigate({
		to: path,
		search: s,
		resetScroll: false
	});
	const href = (s) => ({
		to: path,
		search: s,
		resetScroll: false
	});
	const title = pos === "rush" ? "Rushing stat leaderboard" : "Receiving stat leaderboard";
	const volUnit = pos === "rush" ? "car" : "rec";
	const poolPhrase = scope === "fbs" ? `${n} qualified FBS ${g.plural}` : `${n} qualified ${scopeName} ${g.plural}`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHead, {
			kicker: `2026 season · stats through ${asOf}`,
			title,
			lede: `${poolPhrase}, sorted by ${lc(SORT_LABEL[pos][sort])}, ${dir === "best" ? "best first" : "worst first"}. Every other number shows its FBS rank among the ${groupN} qualified ${g.plural}. Real season stats only: no player score, no second rating.`
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PositionSwitch, { active: pos }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
			className: "mb-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-lg",
				children: "How to read it"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "mt-2 space-y-1.5 text-sm leading-relaxed text-muted",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-fg",
							children: "The # column is the rank in this view"
						}),
						" (best to worst on the sort stat",
						scope === "fbs" ? "" : `, among ${scopeName} ${g.plural}`,
						"). When you filter by conference, the FBS rank sits under it."
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-fg",
							children: "Small numbers next to each stat are FBS ranks"
						}),
						" among the ",
						groupN,
						" qualified ",
						g.plural,
						" (",
						q.perGame,
						"+",
						" ",
						q.unit,
						" per team game). Positions are as listed in the official box (cfbstats).",
						" ",
						pos === "rush" ? "Running backs include fullbacks and slotbacks. QB carries follow NCAA rules, so sacks count as carries and sack yards come off rushing yards." : "Backs include fullbacks and slotbacks."
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-fg",
							children: "Sorted by one stat; nothing is blended."
						}),
						" Default is ",
						lc(SORT_LABEL[pos][DEFAULT_POS_SORT[pos]]),
						" from the official box. EPA (expected points added) is from CollegeFootballData play-by-play, raw (not opponent-adjusted), so schedule matters.",
						" ",
						pos === "rush" ? "Rushing EPA covers the player's carries only." : "Receiving EPA counts every pass thrown to the player (targets), caught or not."
					] }),
					blank > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-fg",
						children: [
							"EPA is blank for ",
							blank,
							" of the ",
							groupN,
							" qualified ",
							g.plural
						]
					}), ": CFBD play-by-play covered less than 70% of their box volume, or the name could not be matched. They sort last on EPA columns."] }) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-fg",
							children: "Yds by game"
						}),
						" has one bar per team game, oldest to newest, on a 0–200 yard scale. Green bars are 200+ yard games, red ticks are zero or negative, and dots are games with no ",
						pos === "rush" ? "carry" : "catch",
						" in the box. Tap it for the game-by-game log. Game lines come from CollegeFootballData box scores; the log shows the official season line next to them whenever the two differ, and ≠ marks the few players whose game boxes are more than a stat correction off."
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Team record and HX rank are current and shown as context only. HX is the only rating on HASHMARK." })
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-3 flex flex-col gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex max-w-full overflow-x-auto rounded-xl bg-raised p-1 sm:self-start",
				role: "tablist",
				"aria-label": "Position group",
				children: POS_GROUPS[pos].map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					...href(posSearch(pos, x.key, scope, sort, dir)),
					role: "tab",
					"aria-selected": group === x.key,
					className: pill(group === x.key),
					children: x.label
				}, x.key))
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-3 lg:flex-row lg:items-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex max-w-full shrink-0 overflow-x-auto rounded-xl bg-raised p-1",
					role: "tablist",
					"aria-label": "Pool",
					children: LEADER_POOLS.map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						...href(posSearch(pos, group, k, sort, dir)),
						role: "tab",
						"aria-selected": scope === k,
						className: pill(scope === k),
						children: SCOPE_LABEL[k]
					}, k))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-1 flex-col gap-2 sm:flex-row",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "relative flex-1 sm:max-w-56",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "sr-only",
								children: "Conference"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: isConfScope(scope) ? scope : "",
								onChange: (e) => go(posSearch(pos, group, e.target.value ? parseLeaderScope(e.target.value) : "fbs", sort, dir)),
								className: "h-12 w-full rounded-xl bg-raised px-3 text-sm text-fg",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "",
									children: isConfScope(scope) ? "All FBS" : "Conference"
								}), LEADER_CONFS.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: c,
									children: SCOPE_LABEL[c]
								}, c))]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "relative flex-1 sm:max-w-64 lg:hidden",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "sr-only",
								children: "Sort by"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								value: sort,
								onChange: (e) => go(posSearch(pos, group, scope, parsePosSort(pos, e.target.value), "best")),
								className: "h-12 w-full rounded-xl bg-raised px-3 text-sm text-fg",
								children: cols.map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
									value: k,
									children: ["Sort by ", SORT_LABEL[pos][k]]
								}, k))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex shrink-0 overflow-x-auto rounded-xl bg-raised p-1 sm:flex-none",
							role: "group",
							"aria-label": "Sort direction",
							children: ["best", "worst"].map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								...href(posSearch(pos, group, scope, sort, d)),
								"aria-pressed": dir === d,
								className: pill(dir === d),
								children: d === "best" ? "Best to worst" : "Worst to best"
							}, d))
						})
					]
				})]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-3 rounded-xl bg-inset px-4 py-3 text-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-muted",
					children: "Sorted by "
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-medium",
					children: sm.l
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-muted",
					children: [
						" ",
						"· ",
						dir === "best" ? "best first" : "worst first",
						" · ",
						n,
						" ",
						g.plural,
						scope === "fbs" ? "" : ` in ${scopeName}`
					]
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-1 text-xs leading-relaxed text-muted",
				children: [
					sm.def,
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-faint",
						children: [
							"(",
							SOURCE_LABEL[sm.src],
							")"
						]
					})
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
			className: "p-0 sm:p-0",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
					className: "divide-y divide-border lg:hidden",
					children: [shown.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PosCard, {
						pos,
						r,
						sort,
						showFbs: scope !== "fbs",
						volUnit,
						logOpen: openLogs.has(r.key),
						onToggleLog: () => toggleLog(r.key),
						logId: logId(r.key, "m")
					}, r.key)), rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "px-4 py-10 text-center text-muted",
						children: [
							"No qualified ",
							g.plural,
							" in ",
							scopeName,
							"."
						]
					}) : null]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "hidden overflow-x-auto lg:block",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "border-b border-border text-left text-[11px] uppercase tracking-wide text-muted",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "w-14 px-3 py-2 text-right font-medium",
									children: "#"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-3 py-2 font-medium",
									children: "Player"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-3 py-2 font-medium",
									children: "Team now"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-2 py-2 font-medium",
									title: "Yards in each team game, 0–200 scale",
									children: "Yds by game"
								}),
								cols.map((k, i) => {
									const m = posMetric(pos, k);
									const active = sort === k;
									const nextDir = active && dir === "best" ? "worst" : "best";
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("th", {
										className: "group/th relative px-2 py-2 text-right font-medium",
										"aria-sort": active ? (m.hi ? dir === "best" : dir === "worst") ? "descending" : "ascending" : void 0,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
											...href(posSearch(pos, group, scope, k, nextDir)),
											title: m.l,
											className: cn("inline-flex min-h-8 items-center justify-end gap-1 whitespace-nowrap underline decoration-dotted decoration-faint underline-offset-4 hover:text-fg", active ? "text-fg decoration-fg" : "text-muted"),
											children: [m.s, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												"aria-hidden": true,
												className: cn("text-[10px]", active ? "opacity-100" : "opacity-0 group-hover/th:opacity-40"),
												children: active && dir === "worst" ? "▲" : "▼"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											role: "tooltip",
											className: cn("pointer-events-none absolute top-full z-40 mt-1 hidden w-56 rounded-lg border border-border bg-raised p-3 text-left text-xs font-normal normal-case leading-relaxed tracking-normal text-fg shadow-xl group-hover/th:block group-focus-within/th:block", i >= cols.length - 3 ? "right-0" : "left-0"),
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "block font-medium",
													children: m.l
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "mt-1 block text-muted",
													children: m.def
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "mt-1 block text-faint",
													children: [
														SOURCE_LABEL[m.src],
														" · ",
														m.hi ? "higher is better" : "lower is better"
													]
												})
											]
										})]
									}, k);
								})
							]
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [shown.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "border-b border-border/60 last:border-0 hover:bg-raised/60",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-3 py-2 text-right tabular text-faint",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RankCell, {
										r,
										sort,
										showFbs: scope !== "fbs"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-3 py-2",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlayerName, {
										r,
										volUnit
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "whitespace-nowrap px-3 py-2 text-xs text-muted",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeamContext, { r })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-0.5 py-1",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GameLogToggle, {
										values: r.spark,
										check: r.sparkCheck,
										pos,
										name: r.name,
										open: openLogs.has(r.key),
										onToggle: () => toggleLog(r.key),
										controls: logId(r.key, "d")
									})
								}),
								cols.map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
									className: cn("whitespace-nowrap px-2 py-2 text-right tabular", k === sort ? "font-semibold text-fg" : "text-fg/90"),
									children: [fmtStat(posMetric(pos, k), r.stats[k].v), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "ml-1 text-[10px] text-faint",
										title: r.stats[k].rank != null ? `FBS #${r.stats[k].rank}` : void 0,
										children: r.stats[k].rank ?? ""
									})]
								}, k))
							]
						}), openLogs.has(r.key) && r.spark ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "border-b border-border/60",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								colSpan: cols.length + 3,
								className: "px-3 pb-3 pt-1",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "max-w-2xl",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GameLogPanel, {
										pos,
										playerKey: r.key,
										id: logId(r.key, "d")
									})
								})
							})]
						}) : null] }, r.key)), rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
							colSpan: cols.length + 4,
							className: "px-4 py-10 text-center text-muted",
							children: [
								"No qualified ",
								g.plural,
								" in ",
								scopeName,
								"."
							]
						}) }) : null] })]
					})
				}),
				rows.length > PAGE ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "border-t border-border p-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setShowAll(!showAll),
						className: "inline-flex h-10 items-center rounded-lg bg-raised px-4 text-sm text-fg hover:bg-border",
						children: showAll ? `Show top ${PAGE}` : `Show all ${rows.length} ${g.plural}`
					})
				}) : null
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SeasonFraming, { asOf })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "font-display text-lg",
			children: "Positions not ranked here"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
			className: "mt-2 space-y-1.5 text-sm leading-relaxed text-muted",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-fg",
					children: "Defenders."
				}),
				" Our defensive numbers are box counts (tackles, sacks, TFL, PBU) for a fixed pool, with no snap counts and no play-level EPA, and linemen, linebackers and DBs do different jobs. One board would not compare like with like, so there isn't one. They are listed on the",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/stats",
					search: { tab: "def" },
					className: "text-accent underline-offset-2 hover:underline",
					children: "Defenders tab"
				}),
				"."
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-fg",
				children: "Offensive linemen and specialists."
			}), " No player stats for them are in our data, so they are left out."] })]
		})] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-4 text-xs leading-relaxed text-muted",
			children: [
				"Sources: ",
				pos === "rush" ? "carries, rushing yards and TDs" : "receptions, receiving yards and TDs",
				" and positions from the official box via cfbstats.com; total EPA, EPA per ",
				pos === "rush" ? "rush" : "target",
				" and usage from CollegeFootballData (CFBD) play-by-play, through ",
				asOf,
				". Definitions for every column are in the",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/stats",
					search: { tab: pos },
					className: "text-accent underline-offset-2 hover:underline",
					children: "stats explorer glossary"
				}),
				". ",
				sm.l,
				" is the sort; HX is the only rating on HASHMARK."
			]
		})
	] });
}
function RankCell({ r, sort, showFbs }) {
	if (r.stats[sort].v == null) return "—";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "block",
		children: r.rank
	}), showFbs && r.fbsRank != null ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "block text-[10px] font-normal normal-case tracking-normal text-faint",
		title: `FBS #${r.fbsRank}`,
		children: ["FBS #", r.fbsRank]
	}) : null] });
}
function PlayerName({ r, volUnit }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to: "/teams/$slug",
		params: { slug: r.slug },
		className: "flex min-h-10 min-w-0 items-center gap-2 hover:text-accent",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeamMark, {
			slug: r.slug,
			color: r.color
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "min-w-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "block truncate font-medium",
				children: r.name
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "block truncate text-xs text-muted",
				children: [
					r.pos,
					" · ",
					r.team,
					" · ",
					r.g,
					" G · ",
					r.vol,
					" ",
					volUnit
				]
			})]
		})]
	});
}
function TeamContext({ r }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [r.record ?? "—", r.hxRank ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "text-faint",
		children: [" · HX #", r.hxRank]
	}) : null] });
}
function PosCard({ pos, r, sort, showFbs, volUnit, logOpen, onToggleLog, logId }) {
	const sm = posMetric(pos, sort);
	const rest = POS_COLS[pos].filter((k) => k !== sort);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
		className: "px-4 py-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "w-14 shrink-0 text-right tabular text-sm text-faint",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RankCell, {
							r,
							sort,
							showFbs
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "min-w-0 flex-1",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlayerName, {
							r,
							volUnit
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "shrink-0 rounded-md bg-raised px-2 py-1 text-right",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-display text-xl leading-none tabular",
							children: fmtStat(sm, r.stats[sort].v)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-0.5 text-[10px] uppercase tracking-wide text-fg/80",
							children: sm.s
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-1 pl-16 text-xs text-muted",
				children: ["Team now: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeamContext, { r })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
				className: "mt-2 grid grid-cols-4 gap-1 pl-16 text-xs",
				children: rest.map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 rounded bg-raised/60 px-1.5 py-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "truncate text-[10px] uppercase tracking-wide text-fg/80",
						children: posMetric(pos, k).s
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
						className: "tabular text-fg/90",
						children: [fmtStat(posMetric(pos, k), r.stats[k].v), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "ml-1 text-[10px] text-faint",
							title: r.stats[k].rank != null ? `FBS #${r.stats[k].rank}` : void 0,
							children: r.stats[k].rank ? `#${r.stats[k].rank}` : ""
						})]
					})]
				}, k))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-1 flex items-center gap-2 pl-16 text-xs text-muted",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "shrink-0",
					children: "Yds by game"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GameLogToggle, {
					values: r.spark,
					check: r.sparkCheck,
					pos,
					name: r.name,
					open: logOpen,
					onToggle: onToggleLog,
					controls: logId
				})]
			}),
			logOpen && r.spark ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "-mx-2 mt-2 sm:mx-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GameLogPanel, {
					pos,
					playerKey: r.key,
					id: logId
				})
			}) : null
		]
	});
}
//#endregion
export { PositionSwitch as n, PosLeadersBoard as t };
