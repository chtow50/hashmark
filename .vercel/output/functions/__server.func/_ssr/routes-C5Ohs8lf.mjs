import { r as predictMatchup, t as MODEL } from "./model-BaPdwYWn.mjs";
import { w as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { _ as ArrowRight } from "../_libs/lucide-react.mjs";
import { c as isVegasOnlyFcs, o as formatKickCt, s as formatKickDayTitle } from "./fcs-stubs-oKXCG3GJ.mjs";
import { N as leaderMetric, k as fmtStat } from "./player-leaders-Bx0wlIff.mjs";
import { A as LineStat, F as Stat, Ft as featuredSlateWeek, Ht as PageHead, I as TeamLink, It as isNotableSpreadGap, Kt as apLabel, L as TeamMark, Mt as CFP_STAMP, N as RankNum, Nt as favoriteLine, O as DeltaChip, Pt as featuredBook, R as WinBar, Ut as Panel, Xt as fmtPct, Yt as fmtNum, en as usePinnedTeam, jt as AP_STAMP, mt as PICKEM_WEEKS, qt as cn, ut as Route$29, zt as Button } from "./router-wq5FAWK5.mjs";
import { n as formatSeasonRecord } from "./season-record-DXyXgYg5.mjs";
import { c as liveDisagreementRows, d as week15BoardFlags, f as week15SeasonTape, l as make12FreeFromSim, m as week15Top25Tape, n as CFP_FIELD_SET, o as cfpFieldLabel, p as week15Tape, r as SIM_10K_HX_STAMP, t as CFP_FIELD, u as odTermLabel } from "./cfp-field-VrKWHOBb.mjs";
import { a as fmtMetric, c as metricValue, d as rankIn, f as readableTeamColor, l as pctFromRank, r as LANDSCAPE_METRICS } from "./landscape-BMtLlF6-.mjs";
import { n as RisersFallersCard } from "./hx-results-immG5U8b.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-C5Ohs8lf.js
var import_jsx_runtime = require_jsx_runtime();
function DisagreementCard({ rows }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "font-display text-2xl tracking-wide",
			children: "Where HX disagrees"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-1 mb-4 text-sm text-muted",
			children: [
				"Largest gaps versus ",
				AP_STAMP.vsHx,
				", against the current HX board (refit weekly)."
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
			className: cn("flex items-center justify-between gap-3 py-2", row.highlight && "-mx-2 rounded-md border-l-2 border-warn bg-raised/40 px-2"),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex min-w-0 items-center gap-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeamLink, {
					slug: row.slug,
					name: row.shortName,
					color: row.colorPrimary
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "shrink-0 text-right",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: cn("text-sm tabular", row.delta > 0 ? "text-up" : row.delta < 0 ? "text-down" : "text-muted"),
					children: row.delta === 0 ? "Even" : `${Math.abs(row.delta)} ${Math.abs(row.delta) === 1 ? "spot" : "spots"} ${row.delta > 0 ? "higher" : "lower"} on HX`
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-[11px] tabular text-faint",
					children: [
						"AP ",
						row.ap,
						" · HX ",
						row.hx
					]
				})]
			})]
		}, row.name)) })
	] });
}
function AccountabilityCard({ tape, top25, season, flags, movers, weekLabel = "Week 4 tape", storySlug = "week-4-tape", scheduleWeek, closerScope = "slate", dek = "Full slate closer is a FLAG. Top 25 closer 8/18 is a FLAG. HX not retuned.", flagsKicker = "Board flags · pregame board" }) {
	const noLines = (c) => c.endsWith("/0");
	const tapeNoLines = noLines(tape.hx_closer);
	const top25NoLines = noLines(top25.hx_closer);
	const top25CloserFlag = !top25NoLines && top25.hx_closer_pct < 45;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-4 flex flex-wrap items-baseline justify-between gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl tracking-wide",
				children: weekLabel
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted",
				children: dek
			})] }), scheduleWeek != null ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/schedule",
				search: { w: scheduleWeek },
				className: "text-sm text-muted hover:text-fg",
				children: [
					"Week ",
					scheduleWeek,
					" FINALs"
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/stories/$slug",
				params: { slug: storySlug },
				className: "text-sm text-muted hover:text-fg",
				children: "Desk note"
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid grid-cols-2 gap-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-md border border-line bg-raised/40 px-4 py-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-[11px] uppercase tracking-[0.14em] text-faint",
							children: "SU · slate"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-1 font-display text-2xl tabular leading-none text-fg sm:text-3xl",
							children: tape.su
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-1.5 text-xs tabular text-muted",
							children: [fmtNum(tape.su_pct, 1), "%"]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: cn("rounded-md border bg-raised/40 px-4 py-3", tape.closer_flag ? "border-warn/40" : "border-up/40"),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: cn("text-[11px] uppercase tracking-[0.14em]", tape.closer_flag ? "text-warn" : "text-up"),
							children: tape.closer_flag ? "Closer · FLAG" : `Closer · ${closerScope}`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-1 font-display text-2xl tabular leading-none text-fg sm:text-3xl",
							children: tape.hx_closer
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-1.5 text-xs tabular text-muted",
							children: tapeNoLines ? "no Vegas-lined cards" : `${fmtNum(tape.hx_closer_pct, 1)}%`
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-md border border-line bg-raised/40 px-4 py-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-[11px] uppercase tracking-[0.14em] text-faint",
							children: "SU · Top 25"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-1 font-display text-2xl tabular leading-none text-fg sm:text-3xl",
							children: top25.su
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-1.5 text-xs tabular text-muted",
							children: top25.n === 0 ? "no HX Top 25 games" : `${fmtNum(top25.su_pct, 1)}%`
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: cn("rounded-md border bg-raised/40 px-4 py-3", top25CloserFlag ? "border-warn/40" : "border-up/40"),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: cn("text-[11px] uppercase tracking-[0.14em]", top25CloserFlag ? "text-warn" : "text-up"),
							children: top25CloserFlag ? "Closer · Top 25 · FLAG" : "Closer · Top 25"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-1 font-display text-2xl tabular leading-none text-fg sm:text-3xl",
							children: top25.hx_closer
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-1.5 text-xs tabular text-muted",
							children: top25.n === 0 ? "no HX Top 25 games" : top25NoLines ? "no Vegas-lined cards" : `${fmtNum(top25.hx_closer_pct, 1)}%`
						})
					]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-4 text-sm text-muted",
			children: [
				tape.lined ? `MAE on the ${tape.lined.n} Vegas-lined cards: HX ${fmtNum(tape.lined.mae_hx, 2)} / Vegas ${fmtNum(tape.lined.mae_vegas, 2)}. Full-slate HX MAE ${fmtNum(tape.mae_hx, 2)} (n=${tape.n}).` : tapeNoLines || tape.mae_vegas == null ? `Slate MAE HX ${fmtNum(tape.mae_hx, 2)} (n=${tape.n}); no Vegas closes stamped.` : `Slate MAE HX ${fmtNum(tape.mae_hx, 2)} / Vegas ${fmtNum(tape.mae_vegas, 2)}.`,
				" ",
				"ATS ",
				tape.hx_ats,
				". Vegas closer ",
				tape.vegas_closer,
				".",
				top25.mae_hx != null && top25.mae_vegas != null ? ` Top 25 MAE HX ${fmtNum(top25.mae_hx, 2)} / Vegas ${fmtNum(top25.mae_vegas, 2)}.` : ` Top 25 Vegas closer ${top25.vegas_closer}.`
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-2 text-sm text-muted",
			children: [
				"Season ",
				season.label,
				": SU ",
				fmtNum(season.su_pct, 1),
				"% · closer ",
				fmtNum(season.hx_closer_pct, 1),
				"%"
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-faint",
			children: flagsKicker
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-2",
			children: flags.map((flag) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex items-start justify-between gap-3 py-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-sm text-fg",
						children: flag.label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-0.5 text-xs tabular text-muted",
						children: [
							flag.hx,
							" vs ",
							flag.vegas,
							" · ",
							flag.final
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: cn("shrink-0 pt-0.5 text-[11px] uppercase tracking-[0.12em]", flag.result === "HIT" ? "text-up" : "text-down"),
					children: flag.result
				})]
			}, flag.id))
		}),
		movers && movers.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-faint",
			children: "Week 1 HX movers · term = O/D"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-2",
			children: movers.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex items-center justify-between gap-3 py-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/teams/$slug",
					params: { slug: m.slug },
					className: "min-h-11 inline-flex items-center text-sm text-fg hover:text-accent",
					children: m.name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "shrink-0 text-right text-xs tabular text-muted",
					children: [
						m.delta_hx > 0 ? "+" : "",
						fmtNum(m.delta_hx, 3),
						" · ",
						odTermLabel(m.term)
					]
				})]
			}, m.slug))
		})] }) : null
	] });
}
/**
* "Your team" card on the board. Client-only (localStorage pin), so it renders
* nothing on the server and nothing until a team is pinned. Same HX line math
* as the schedule rows; FCS stubs and unrated FINALs show no HX line.
*/
function PinnedTeamCard({ teams, slate, week }) {
	const [pinned, setPinned] = usePinnedTeam();
	const team = pinned ? teams.find((t) => t.slug === pinned) : void 0;
	if (!team) return null;
	const g = slate.find((x) => x.homeSlug === team.slug || x.awaySlug === team.slug);
	const isHome = g ? g.homeSlug === team.slug : false;
	const pred = g && !isVegasOnlyFcs(g) && g.hxUnrated !== true ? predictMatchup({
		hxRating: g.homeHx,
		offenseRating: g.homeOff,
		defenseRating: g.homeDef
	}, {
		hxRating: g.awayHx,
		offenseRating: g.awayOff,
		defenseRating: g.awayDef
	}, { neutral: g.neutral }) : null;
	const hxLine = g && pred ? favoriteLine(g.homeShort, g.awayShort, pred.spread) : null;
	const vegasLine = g && g.vegasSpread != null ? favoriteLine(g.homeShort, g.awayShort, g.vegasSpread) : null;
	const opp = g ? isHome ? g.awayName : g.homeName : null;
	const final = g?.status === "final" && g.homeScore != null && g.awayScore != null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
		className: "enter",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-3 flex items-baseline justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-mono text-[11px] uppercase tracking-[0.18em] text-faint",
					children: "Your team"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setPinned(null),
					className: "min-h-10 text-xs text-muted hover:text-fg",
					children: "Unpin"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeamMark, {
						slug: team.slug,
						color: team.colorPrimary,
						swatchClassName: "h-10 w-1.5 rounded-sm",
						logoSize: 20
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/teams/$slug",
						params: { slug: team.slug },
						className: "font-display text-3xl tracking-wide",
						children: team.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-sm text-muted",
						children: [
							team.conference,
							" · ",
							formatSeasonRecord(team.seasonWins, team.seasonLosses)
						]
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-4 sm:gap-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "HX rank",
						value: String(team.hxRank)
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "HX",
						value: fmtNum(team.hxRating, 2)
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 border-t border-line pt-4",
				children: [g && opp ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs uppercase tracking-wide text-faint",
						children: ["Week ", week]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-sm",
						children: [
							isHome ? "vs" : g.neutral ? "vs" : "at",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-fg",
								children: opp
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-muted",
								children: [" · ", final ? `FINAL ${g.awayShort} ${g.awayScore}, ${g.homeShort} ${g.homeScore}` : g.kickoffAt ? formatKickCt(g.kickoffAt) : formatKickDayTitle(null, g.kickoffDate)]
							})
						]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LineStat, {
							label: "HASHMARK",
							value: hxLine,
							empty: "No HX line"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LineStat, {
							label: "Vegas",
							value: vegasLine,
							empty: "No two-book line"
						})]
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted",
					children: [
						"No game for ",
						team.shortName,
						" in Week ",
						week,
						"."
					]
				}), g && !isVegasOnlyFcs(g) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/matchup",
					search: {
						home: g.homeSlug,
						away: g.awaySlug,
						...g.neutral ? { neutral: true } : {}
					},
					className: "mt-3 inline-block text-sm text-muted underline-offset-4 hover:text-fg hover:underline",
					children: "Open in the matchup engine"
				}) : null]
			})
		]
	});
}
/** Board module: top 5 qualified QBs by total EPA (a real stat), linking to the full leaderboard and each QB Desk. */
function QbLeadersCard({ rows, n, asOf }) {
	if (!rows.length) return null;
	const tepa = leaderMetric("tepa");
	const epa = leaderMetric("epa");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-1 flex items-baseline justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-lg",
				children: "QB stat leaders"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/stats/qb-leaders",
				className: "text-sm text-muted hover:text-fg",
				children: [
					"All ",
					n,
					" QBs"
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mb-3 text-xs text-muted",
			children: [
				"Sorted by total EPA (CFBD play-by-play, through ",
				asOf,
				"). A stat leaderboard, not a rating or a Heisman pick."
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
			className: "space-y-1",
			children: rows.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/stats",
				search: {
					tab: "qb",
					qb: r.key
				},
				className: "flex min-h-10 items-center gap-2 rounded-md text-sm hover:bg-raised",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "w-5 shrink-0 text-right tabular text-faint",
						children: r.rank
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeamMark, {
						slug: r.slug,
						color: r.color,
						logoSize: 16
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "min-w-0 flex-1 leading-tight sm:truncate",
						children: [r.name, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-xs text-muted",
							children: [" · ", r.team]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "shrink-0 text-right tabular",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-medium",
							children: fmtStat(tepa, r.stats.tepa.v)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "ml-2 text-xs text-muted",
							children: [fmtStat(epa, r.stats.epa.v), "/db"]
						})]
					})
				]
			}) }, r.key))
		})
	] });
}
var ROWS = [
	{
		k: "hx",
		label: "HX rating"
	},
	{
		k: "epa",
		label: "Off EPA/play"
	},
	{
		k: "oepa",
		label: "Def EPA/play allowed"
	},
	{
		k: "sr",
		label: "Off success rate"
	},
	{
		k: "osr",
		label: "Def success rate allowed"
	},
	{
		k: "xpl",
		label: "Off explosiveness"
	},
	{
		k: "ppoOff",
		label: "Pts per scoring chance"
	}
];
/** Game of the Week: team-colored split of the same HX win probability the card already shows. */
function WinSplit({ home, away, homePct }) {
	const h = Math.round(homePct * 1e3) / 10;
	const a = Math.round((100 - h) * 10) / 10;
	const hc = readableTeamColor(home.color);
	const ac = readableTeamColor(away.color);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-2 flex items-end justify-between gap-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "text-[11px] uppercase tracking-[0.14em] text-faint",
				children: away.shortName
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "font-display text-3xl tabular leading-none",
				children: [fmtNum(a, 1), "%"]
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "pb-0.5 text-center text-[10px] uppercase tracking-[0.16em] text-faint",
				children: "HX win odds"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "text-right",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-[11px] uppercase tracking-[0.14em] text-faint",
					children: home.shortName
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "font-display text-3xl tabular leading-none",
					children: [fmtNum(h, 1), "%"]
				})]
			})
		]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative flex h-3 overflow-hidden rounded-full bg-raised",
		role: "img",
		"aria-label": `${away.shortName} ${fmtNum(a, 1)} percent, ${home.shortName} ${fmtNum(h, 1)} percent`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "h-full transition-[width] duration-700 ease-out",
				style: {
					width: `${a}%`,
					background: ac
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "h-full w-0.5 bg-bg",
				"aria-hidden": true
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "h-full flex-1 transition-[width] duration-700 ease-out",
				style: { background: hc }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "absolute inset-y-0 left-1/2 w-px bg-bg/70",
				"aria-hidden": true
			})
		]
	})] });
}
/** Side-by-side FBS percentile bars on real unit stats for the two teams (stats, not a second rating). */
function MatchupStatBars({ home, away, rows }) {
	const hc = readableTeamColor(home.color);
	const ac = readableTeamColor(away.color);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-3 flex items-baseline justify-between gap-3 text-[11px] uppercase tracking-[0.14em]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "inline-flex items-center gap-1.5 text-muted",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "inline-block h-2.5 w-2.5 rounded-sm",
						style: { background: ac }
					}), away.shortName]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-faint",
					children: "Tale of the tape · FBS rank"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "inline-flex items-center gap-1.5 text-muted",
					children: [home.shortName, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "inline-block h-2.5 w-2.5 rounded-sm",
						style: { background: hc }
					})]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid grid-cols-[minmax(0,1fr)] gap-x-10 gap-y-2.5 lg:grid-cols-2",
			children: ROWS.map(({ k, label }) => {
				const av = metricValue(away, k);
				const hv = metricValue(home, k);
				const ar = rankIn(rows, k, av);
				const hr = rankIn(rows, k, hv);
				if (!ar || !hr) return null;
				const ap = pctFromRank(ar.rank, ar.n);
				const hp = pctFromRank(hr.rank, hr.n);
				const better = ar.rank === hr.rank ? null : ar.rank < hr.rank ? "away" : "home";
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					title: LANDSCAPE_METRICS[k].def,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-1 grid grid-cols-[1fr_auto_1fr] items-baseline gap-2 text-xs tabular",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: better === "away" ? "font-medium text-fg" : "text-muted",
								children: [
									fmtMetric(k, av),
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-faint",
										children: ["#", ar.rank]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-center text-[10px] uppercase tracking-[0.12em] text-faint",
								children: label
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: better === "home" ? "text-right font-medium text-fg" : "text-right text-muted",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-faint",
										children: ["#", hr.rank]
									}),
									" ",
									fmtMetric(k, hv)
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex h-1.5 justify-end overflow-hidden rounded-l-full bg-raised",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-full rounded-l-full transition-[width] duration-700 ease-out",
								style: {
									width: `${Math.max(3, ap)}%`,
									background: ac,
									opacity: better === "away" ? 1 : .45
								}
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex h-1.5 overflow-hidden rounded-r-full bg-raised",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-full rounded-r-full transition-[width] duration-700 ease-out",
								style: {
									width: `${Math.max(3, hp)}%`,
									background: hc,
									opacity: better === "home" ? 1 : .45
								}
							})
						})]
					})]
				}, k);
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-[11px] leading-relaxed text-faint",
			children: "Bars are FBS percentile (#1 of 138 fills the bar). Unit stats are CFBD opponent-adjusted, points per chance is raw; stats, not HX."
		})
	] });
}
/**
* Top-N by a 1-based rank (lower is better), skipping teams with no rank. FBS newcomers carry a null
* (or 0) composite class / talent rank, and a plain `a.rank - b.rank` sort puts them ahead of No. 1.
*/
function rankedLeaders(rows, rank, n) {
	return rows.filter((r) => {
		const v = rank(r);
		return typeof v === "number" && Number.isFinite(v) && v > 0;
	}).sort((a, b) => rank(a) - rank(b)).slice(0, n);
}
function Home() {
	const { teams, games, featured, slate, qbLeaders, landscape } = Route$29.useLoaderData();
	const top = teams.slice(0, 25);
	const one = teams[0];
	const featurePred = featured ? predictMatchup({
		hxRating: featured.homeHx,
		offenseRating: featured.homeOff,
		defenseRating: featured.homeDef
	}, {
		hxRating: featured.awayHx,
		offenseRating: featured.awayOff,
		defenseRating: featured.awayDef
	}, { neutral: featured.neutral }) : null;
	const disagreements = liveDisagreementRows(teams).slice(0, 8);
	const tape = week15Tape();
	const top25 = week15Top25Tape();
	const season = week15SeasonTape();
	const flags = week15BoardFlags();
	const oneMake = one ? make12FreeFromSim(one.slug, one) : null;
	const recLeaders = rankedLeaders(teams, (t) => t.recRank, 5);
	const talentLeaders = rankedLeaders(teams, (t) => t.talentRank, 5);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHead, {
				kicker: `Week 16 · HX ${MODEL.version}`,
				title: `Week 16 board`,
				lede: "One rating, HX, for all 138 FBS teams. It starts from talent and last year, then gets refit every week from real results."
			}),
			featured && featurePred ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeaturedKick, {
				featured,
				pred: featurePred,
				landscape
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PinnedTeamCard, {
				teams,
				slate,
				week: 16
			}),
			one ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				className: "enter",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-[11px] uppercase tracking-[0.18em] text-faint",
						children: "HX No. 1"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeamMark, {
							slug: one.slug,
							color: one.colorPrimary,
							swatchClassName: "h-10 w-1.5 rounded-sm",
							logoSize: 20
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/teams/$slug",
							params: { slug: one.slug },
							className: "font-display text-4xl tracking-wide sm:text-5xl",
							children: one.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-sm text-muted",
							children: [
								one.mascot,
								" · ",
								one.conference,
								" · ",
								formatSeasonRecord(one.seasonWins, one.seasonLosses)
							]
						})] })]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-3 gap-3 sm:gap-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
								label: "HX",
								value: fmtNum(one.hxRating, 2)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
								label: "AP",
								value: apLabel(one.apRank),
								hint: `Week ${AP_STAMP.week} poll`
							}),
							CFP_FIELD_SET ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
								label: "CFP field",
								value: cfpFieldLabel(one.slug) ?? "—",
								hint: `Committee seeds · ${CFP_STAMP.asOf}`
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
								label: "Make 12",
								value: oneMake?.makeField != null ? fmtPct(oneMake.makeField, 1) : fmtPct(one.playoffOdds, 0),
								hint: oneMake?.makeFieldSource === "amd-draws" ? `Playoff odds · ${SIM_10K_HX_STAMP} 10k sims` : void 0
							})
						]
					})]
				})
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[1.2fr_0.8fr]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-4 flex items-baseline justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl tracking-wide",
						children: "Top 25"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/rankings",
						className: "text-sm text-muted hover:text-fg",
						children: "Full board"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", { children: top.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "-mx-2 flex items-center gap-3 rounded-lg border-b border-line px-2 py-2.5 transition-colors duration-150 last:border-0 hover:bg-raised/60",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RankNum, {
							rank: t.hxRank,
							className: "w-8 text-lg"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeamLink, {
							slug: t.slug,
							name: t.name,
							color: t.colorPrimary,
							className: "min-h-10 flex-1"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "tabular text-sm text-muted",
							children: formatSeasonRecord(t.seasonWins, t.seasonLosses)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "hidden tabular text-sm text-muted sm:inline",
							children: fmtNum(t.hxRating, 2)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeltaChip, {
							hxRank: t.hxRank,
							apRank: t.apRank
						})
					]
				}, t.slug)) })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DisagreementCard, { rows: disagreements }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RisersFallersCard, { teams }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QbLeadersCard, {
							rows: qbLeaders.rows,
							n: qbLeaders.n,
							asOf: qbLeaders.asOf
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CfpBlock, { teams }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccountabilityCard, {
				tape,
				top25,
				season,
				flags,
				weekLabel: "Week 15 tape",
				scheduleWeek: 15,
				closerScope: "Vegas-lined",
				dek: "SU 1/1 (100.0%): Army (HX −1.2) beat Navy 27–24, so no SU FLAG. A one-game week, the only Week 15 FBS–FBS card. The Army–Navy card carries no stamped Vegas close, so closer is not graded this week. Season closer 163/388 is still under 45%, and the Soft-cal FLAG stays. Graded on the pregame HX 2026.8 locks (the board live when each game was stamped); the weekly refit runs after the tape.",
				flagsKicker: "Board flags · pregame HX 2026.8 · none this week (no Vegas-lined cards)"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-4 flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl tracking-wide",
					children: "Composite class of 2026"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [
						2023,
						2024,
						2025,
						2026
					].map((y) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/recruiting",
						search: { year: y === 2026 ? void 0 : y },
						className: "inline-flex h-9 items-center rounded-full bg-raised px-3 text-sm text-muted hover:text-fg",
						children: y
					}, y))
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-px overflow-hidden rounded-lg bg-line sm:grid-cols-5",
				children: recLeaders.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/teams/$slug",
					params: { slug: t.slug },
					className: "bg-surface p-4 hover:bg-raised",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-display text-2xl tabular text-muted",
							children: t.recRank
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-2 flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeamMark, {
								slug: t.slug,
								color: t.colorPrimary
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-medium",
								children: t.shortName
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-2 text-xs tabular text-muted",
							children: [
								t.fiveStars,
								" five-star · ",
								fmtNum(t.recAvg, 1),
								" avg"
							]
						})
					]
				}, t.slug))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-4 flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl tracking-wide",
					children: "Roster talent composite"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted",
					children: "Listed two-deep, transfers included. Not OL mass."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/talent",
					search: {},
					className: "text-sm text-muted hover:text-fg",
					children: "Full board"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-px overflow-hidden rounded-lg bg-line sm:grid-cols-5",
				children: talentLeaders.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/teams/$slug",
					params: { slug: t.slug },
					className: "bg-surface p-4 hover:bg-raised",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-display text-2xl tabular text-muted",
							children: t.talentRank
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-2 flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeamMark, {
								slug: t.slug,
								color: t.colorPrimary
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-medium",
								children: t.shortName
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-2 text-xs tabular text-muted",
							children: [
								fmtNum(t.talentScore, 1),
								" · ",
								t.transferCount,
								" TR · ",
								fmtPct(t.portalShare, 0),
								" portal"
							]
						})
					]
				}, t.slug))
			})] })
		]
	});
}
function FeaturedKick({ featured, pred, landscape }) {
	const homeL = landscape.find((t) => t.slug === featured.homeSlug);
	const awayL = landscape.find((t) => t.slug === featured.awaySlug);
	const week = featuredSlateWeek(featured);
	const hxLine = favoriteLine(featured.homeShort, featured.awayShort, pred.spread);
	const hxWin = pred.spread >= 0 ? pred.homeWinPct : pred.awayWinPct;
	const book = featuredBook(featured);
	const bookLine = book ? favoriteLine(featured.homeShort, featured.awayShort, book.spread) : null;
	const notableGap = book ? isNotableSpreadGap(pred.spread, book.spread) : false;
	const kick = featured.kickoffAt ? `${formatKickDayTitle(featured.kickoffAt, featured.kickoffDate)} · ${formatKickCt(featured.kickoffAt)}` : formatKickDayTitle(null, featured.kickoffDate);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
		className: "enter",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "font-mono text-[11px] uppercase tracking-[0.18em] text-faint",
				children: [
					"Game of the week · Week ",
					week,
					" · ",
					featured.location
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 grid gap-6 lg:grid-cols-[1.3fr_1fr] lg:items-end",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "flex flex-wrap items-center gap-x-3 gap-y-2 font-display text-4xl tracking-wide sm:text-5xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeamMark, {
									slug: featured.awaySlug,
									color: featured.awayColor,
									swatchClassName: "h-9 w-1.5 rounded-sm",
									logoSize: 22
								}), featured.awayShort]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-2xl text-faint",
								children: featured.neutral ? "vs" : "at"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeamMark, {
									slug: featured.homeSlug,
									color: featured.homeColor,
									swatchClassName: "h-9 w-1.5 rounded-sm",
									logoSize: 22
								}), featured.homeShort]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 text-sm text-muted",
						children: [
							kick,
							featured.tv ? ` · ${featured.tv}` : "",
							featured.neutral ? " · Neutral site" : ""
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-5 max-w-xl",
						children: homeL && awayL ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WinSplit, {
							home: homeL,
							away: awayL,
							homePct: pred.homeWinPct
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WinBar, {
							homePct: pred.homeWinPct,
							homeName: featured.homeShort,
							awayName: featured.awayShort,
							awayFirst: true
						})
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LineStat, {
							label: "HASHMARK",
							value: hxLine,
							sub: `${fmtPct(hxWin * 100, 1)} to win`
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LineStat, {
							label: book?.label ?? "Vegas",
							value: book && bookLine ? bookLine : null,
							sub: book && book.total !== "—" ? `O/U ${book.total}` : book ? "Total not posted" : null
						})]
					}),
					notableGap && bookLine ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 text-sm text-warn",
						children: [
							"HASHMARK ",
							hxLine,
							" vs book ",
							bookLine,
							" · same favorite"
						]
					}) : null,
					book?.note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-xs leading-relaxed text-muted",
						children: book.note
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5 flex flex-col gap-2 sm:flex-row",
						children: [PICKEM_WEEKS.includes(week) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							className: "sm:flex-1",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/pickem",
								children: ["Make your pick", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-4" })]
							})
						}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "outline",
							className: "sm:flex-1",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/matchup",
								search: {
									home: featured.homeSlug,
									away: featured.awaySlug,
									...featured.neutral ? { neutral: true } : {}
								},
								children: "Open matchup"
							})
						})]
					})
				] })]
			}),
			homeL && awayL ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 border-t border-line pt-5",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MatchupStatBars, {
					home: homeL,
					away: awayL,
					rows: landscape
				})
			}) : null
		]
	});
}
/**
* Before Selection Sunday: the committee top 12 (last stamped release) next to HX rank and Make 12.
* Once the field is set: the 12 seeds (committee bracket) with each team's final committee rank, so a
* conference champion seeded from outside the top 12 (or the top 25) shows up and a ranked team left out
* does not. The committee's numbers, not HASHMARK's; HX stays the only rating.
*/
function CfpBlock({ teams }) {
	if (CFP_FIELD_SET) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CfpFieldBlock, { teams });
	const ranked = teams.filter((t) => t.cfpRank != null && t.cfpRank <= 12).sort((a, b) => (a.cfpRank ?? 99) - (b.cfpRank ?? 99));
	if (ranked.length === 0) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl tracking-wide",
				children: "CFP committee top 12"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/rankings",
				className: "text-sm text-muted hover:text-fg",
				children: "All CFP ranks on the board"
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mb-4 text-sm text-muted",
			children: [CFP_STAMP.label, " (committee top 25; ESPN, NCAA.com cross-check). The committee’s order, shown beside HX rank and HASHMARK’s chance to make the 12-team field (Make 12). Not a projected bracket."]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "overflow-x-auto",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
				className: "w-full min-w-[420px] text-sm tabular",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
					className: "border-b border-line text-left text-[11px] uppercase tracking-[0.14em] text-faint",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "py-2 pr-3 font-normal",
							children: "CFP"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "py-2 pr-3 font-normal",
							children: "Team"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "py-2 pr-3 text-right font-normal",
							children: "Record"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "py-2 pr-3 text-right font-normal",
							children: "HX"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "py-2 text-right font-normal",
							children: "Make 12"
						})
					]
				}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: ranked.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
					className: "border-b border-line transition-colors duration-150 last:border-0 even:bg-raised/25 hover:bg-raised/60",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "py-2 pr-3 text-muted",
							children: t.cfpRank
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "py-2 pr-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeamLink, {
								slug: t.slug,
								name: t.shortName,
								color: t.colorPrimary
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "py-2 pr-3 text-right text-muted",
							children: formatSeasonRecord(t.seasonWins, t.seasonLosses)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
							className: "py-2 pr-3 text-right",
							children: ["#", t.hxRank]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "py-2 text-right",
							children: fmtPct(make12FreeFromSim(t.slug, t).makeField ?? 0, 1)
						})
					]
				}, t.slug)) })]
			})
		})
	] });
}
/** Selection Sunday is done: the 12 seeds in bracket order, each with its final committee rank. */
function CfpFieldBlock({ teams }) {
	const bySlug = new Map(teams.map((t) => [t.slug, t]));
	const out = teams.filter((t) => t.cfpRank != null && t.cfpRank <= 12 && cfpFieldLabel(t.slug) === "Out").sort((a, b) => (a.cfpRank ?? 99) - (b.cfpRank ?? 99));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl tracking-wide",
				children: "The 12-team field · final CFP"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/schedule",
				search: { w: 16 },
				className: "text-sm text-muted hover:text-fg",
				children: "First-round games"
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mb-4 text-sm text-muted",
			children: [
				CFP_STAMP.label,
				": the committee’s seeds and final top 25 (ESPN, NCAA.com cross-check). Seeds 1–4 have a first-round bye; seeds 5–8 host 12–9 on campus.",
				out.length ? " Ranked in the committee top 12 but not in the field: " + out.map((t) => "No. " + t.cfpRank + " " + t.shortName).join(", ") + "." : "",
				" ",
				"The committee’s numbers, not HASHMARK’s."
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "overflow-x-auto",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
				className: "w-full min-w-[340px] text-sm tabular",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
					className: "border-b border-line text-left text-[11px] uppercase tracking-[0.14em] text-faint",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "py-2 pr-3 font-normal",
							children: "Seed"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "py-2 pr-3 font-normal",
							children: "Team"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "py-2 pr-3 text-right font-normal",
							children: "CFP"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "py-2 pr-3 text-right font-normal",
							children: "Record"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "py-2 text-right font-normal",
							children: "HX"
						})
					]
				}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: CFP_FIELD.map((f) => {
					const t = bySlug.get(f.slug);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "border-b border-line last:border-0",
						"data-testid": "cfp-field-row",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
								className: "py-2 pr-3",
								"data-testid": "cfp-field-cell",
								children: [
									"#",
									f.seed,
									f.bye ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "ml-1.5 text-[11px] uppercase tracking-wide text-accent",
										children: "bye"
									}) : null
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-2 pr-3",
								children: t ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeamLink, {
									slug: t.slug,
									name: t.shortName,
									color: t.colorPrimary
								}) : f.school
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-2 pr-3 text-right text-muted",
								children: t?.cfpRank ?? "NR"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-2 pr-3 text-right text-muted",
								children: t ? formatSeasonRecord(t.seasonWins, t.seasonLosses) : f.record
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-2 text-right",
								children: t ? "#" + t.hxRank : "—"
							})
						]
					}, f.slug);
				}) })]
			})
		})
	] });
}
//#endregion
export { Home as component };
