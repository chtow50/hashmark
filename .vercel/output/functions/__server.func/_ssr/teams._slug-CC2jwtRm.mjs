import { o as __toESM } from "../_runtime.mjs";
import { n as gameKey } from "./game-key-MogMlpsX.mjs";
import { n as modelShare, r as predictMatchup, t as MODEL } from "./model-BaPdwYWn.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { w as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as fcsStubsForTeam, i as fcsStubIsFinal, o as formatKickCt } from "./fcs-stubs-oKXCG3GJ.mjs";
import { b as whoLine, d as fmtCol, f as higherIsBetter, i as UNIT_SHORT, n as LABEL_TEXT } from "./coordinators-rOHwFHgg.mjs";
import { k as fmtStat, u as METRICS, v as SOURCE_LABEL } from "./player-leaders-Bx0wlIff.mjs";
import { A as LineStat, B as postseasonGame, Et as conf_champions_2026_default, F as Stat, Ht as PageHead, Jt as fmtHeight, Kt as apLabel, L as TeamMark, M as RankMove, Nt as favoriteLine, Ot as fmtOdds, Rt as vegasParts, Ut as Panel, Wt as PinButton, Xt as fmtPct, Yt as fmtNum, j as MixBar, k as DeskChip, kt as parseRaceConf, l as postseasonBye, n as Route, qt as cn, wt as confRaceFor } from "./router-wq5FAWK5.mjs";
import { t as ShareImageButton } from "./share-button-CmQIZdLC.mjs";
import { n as coordBadge, r as coordMove } from "./coaching-moves-YQzMMWjq.mjs";
import { c as TALENT_UNITS } from "./positions-C0zZnrTX.mjs";
import { n as RosterList } from "./roster-duel-CQiZ5wZW.mjs";
import { n as matchupChips, t as isWinnerFlip } from "./schedule-flags-BGpoCd_5.mjs";
import { a as ratedStarCount, o as visibleClassAvg, t as COMPOSITE_SOURCE } from "./recruiting-B2tK2ji6.mjs";
import { n as formatSeasonRecord } from "./season-record-DXyXgYg5.mjs";
import { a as buildSeasonSchedule, i as buildRemainingSchedule, l as make12FreeFromSim, n as CFP_FIELD_SET, o as cfpFieldLabel, t as CFP_FIELD } from "./cfp-field-VrKWHOBb.mjs";
import { a as fmtMetric, c as metricValue, d as rankIn, f as readableTeamColor, i as PROFILE_PAIRS, l as pctFromRank, p as tierColor, r as LANDSCAPE_METRICS } from "./landscape-BMtLlF6-.mjs";
import { t as FbsLandscape } from "./fbs-landscape-DcULusm8.mjs";
import { r as hxVsResults, t as HxResultsPanel } from "./hx-results-immG5U8b.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/teams._slug-CC2jwtRm.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function TeamHubScheduleRow({ row, heading }) {
	const g = row.game;
	const vegasOnly = row.isFcs;
	const pred = g && !vegasOnly && !g.hxUnrated ? predictMatchup({
		hxRating: g.homeHx,
		offenseRating: g.homeOff,
		defenseRating: g.homeDef
	}, {
		hxRating: g.awayHx,
		offenseRating: g.awayOff,
		defenseRating: g.awayDef
	}, { neutral: g.neutral }) : null;
	const hxLine = g && pred ? favoriteLine(g.homeShort, g.awayShort, pred.spread) : null;
	const hxWin = pred ? pred.spread >= 0 ? pred.homeWinPct : pred.awayWinPct : null;
	const vegasHomeShort = g?.homeShort ?? row.homeShort ?? null;
	const vegasAwayShort = g?.awayShort ?? row.awayShort ?? null;
	const vegasSpread = g?.vegasSpread ?? row.vegasSpread ?? null;
	const vegasLine = vegasSpread == null || vegasHomeShort == null || vegasAwayShort == null ? null : favoriteLine(vegasHomeShort, vegasAwayShort, vegasSpread);
	const flip = g && pred ? isWinnerFlip(pred, g.vegasSpread) : false;
	const chips = g && pred ? matchupChips(pred, {
		neutral: g.neutral,
		vegasSpread: g.vegasSpread,
		status: g.status
	}) : [];
	const isFinal = row.status === "final" && row.homeScore != null && row.awayScore != null && g != null;
	const finalScore = isFinal ? `${g.awayShort} ${g.awayScore}–${g.homeScore} ${g.homeShort}` : null;
	const inner = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex flex-wrap items-start justify-between gap-3",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-[11px] uppercase tracking-[0.14em] text-faint",
							children: [
								heading ?? `Week ${row.week}`,
								" · ",
								row.kickoffDate,
								row.neutral ? " · Neutral" : null,
								row.location ? ` · ${row.location}` : null
							]
						}),
						chips.map((chip) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeskChip, {
							tone: chip.tone,
							children: chip.label
						}, chip.kind)),
						row.isFcs ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "rounded bg-raised px-1.5 py-0.5 text-[10px] uppercase tracking-[0.1em] text-faint",
							children: row.hxSpreadPolicy === "vegas_only_fcs_unrated" ? "Vegas-only" : "FCS stub"
						}) : null,
						row.live ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeskChip, {
							tone: "accent",
							children: "In progress"
						}) : null
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-2 flex flex-wrap items-center gap-2",
					children: [row.opponentSlug && row.opponentColor ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeamMark, {
						slug: row.opponentSlug,
						color: row.opponentColor,
						logoSize: 20
					}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-medium",
						children: [
							row.home ? "vs" : "@",
							" ",
							row.opponentLabel
						]
					})]
				}),
				row.kickoffAt || row.tv ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 text-sm text-muted",
					children: [
						row.kickoffAt ? formatKickCt(row.kickoffAt) : null,
						row.kickoffAt && row.tv ? " · " : null,
						row.tv
					]
				}) : null,
				isFinal && finalScore ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted",
					children: finalScore
				}) : null,
				flip && hxLine && g ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 text-sm text-warn",
					children: [
						"HASHMARK takes ",
						hxLine,
						" · Vegas has ",
						vegasLine ?? "the other side"
					]
				}) : null
			]
		})
	}), g && pred && hxLine && hxWin != null ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LineStat, {
				label: "HASHMARK",
				value: hxLine,
				sub: `${fmtPct(hxWin * 100, 1)} to win`
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LineStat, {
				label: "Vegas",
				...vegasParts(vegasLine, g.vegasTotal)
			}),
			isFinal && finalScore ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LineStat, {
				label: "FINAL",
				value: finalScore,
				className: "col-span-2 sm:col-span-1"
			}) : null
		]
	}) : vegasOnly || g?.hxUnrated ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LineStat, {
				label: "HASHMARK",
				value: null,
				empty: g?.hxUnrated ? "No pregame HX" : "FCS opponent · unrated"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LineStat, {
				label: "Vegas",
				...vegasParts(vegasLine, null)
			}),
			g?.hxUnrated && isFinal && finalScore ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LineStat, {
				label: "FINAL",
				value: finalScore,
				className: "col-span-2 sm:col-span-1"
			}) : null
		]
	}) : null] });
	if (g) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
		className: "py-3.5",
		children: [isFinal ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/games/$key",
			params: { key: gameKey(row.kickoffDate, g.awaySlug, g.homeSlug) },
			className: "-mx-1 block rounded-md px-1 transition-colors duration-150 hover:bg-raised",
			children: inner
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/matchup",
			search: {
				home: g.homeSlug,
				away: g.awaySlug,
				...g.neutral ? { neutral: true } : {}
			},
			className: "-mx-1 block rounded-md px-1 transition-colors duration-150 hover:bg-raised",
			children: inner
		}), row.opponentSlug ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/teams/$slug",
			params: { slug: row.opponentSlug },
			className: "mt-1 inline-block text-xs text-muted hover:text-accent",
			children: "Opponent page"
		}) : null]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
		className: "py-3.5",
		children: inner
	});
}
function RemainingScheduleSection({ rows }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
		className: "mb-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-4 flex flex-wrap items-baseline justify-between gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl tracking-wide",
				children: "Remaining schedule"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted",
				children: "Unplayed FBS slate plus FCS stubs. HASHMARK spread and win% from HX; FCS is Vegas-only (no invented HASHMARK spread)."
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-xs tabular text-faint",
				children: rows.length === 0 ? "Season complete" : `${rows.length} left`
			})]
		}), rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted",
			children: "No remaining games on the board."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "divide-y divide-line",
			children: rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeamHubScheduleRow, { row }, row.key))
		})]
	});
}
function SeasonScheduleSection({ rows }) {
	if (rows.length === 0) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
		className: "mb-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl tracking-wide",
				children: "Season schedule"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted",
				children: "Full FBS slate — HASHMARK line and the Vegas line when stamped; FINAL when locked."
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "divide-y divide-line",
			children: rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeamHubScheduleRow, { row }, row.key))
		})]
	});
}
var CHAMPS = conf_champions_2026_default.champions;
/** Conference title this team won in its Week 14 title game (stamped FINALs), or null. */
function confTitleFor(slug) {
	const c = CHAMPS.find((x) => x.champion === slug);
	return c ? `${c.conference} champion` : null;
}
/** True when a schedule row is a stamped bowl / CFP first-round game. */
function isPostseasonRow(row) {
	const g = row.game;
	return !!g && postseasonGame({
		kickoffDate: g.kickoffDate,
		awaySlug: g.awaySlug,
		homeSlug: g.homeSlug
	}) != null;
}
/**
* Where a team stands in the postseason: a stamped bowl / CFP first-round game (from the games rows),
* a first-round bye with its CFP quarterfinal (opponent TBD), or nothing on the board.
* An unplayed postseason game wins; otherwise the latest FINAL one shows as the result (Ship 28: before this,
* a team whose bowl was stamped FINAL fell through to "Season complete · no bowl or CFP game").
*/
function buildTeamPostseason(slug, schoolName, rows) {
	let pick = null;
	for (const row of rows) {
		const g = row.game;
		if (!g) continue;
		const p = postseasonGame({
			kickoffDate: g.kickoffDate,
			awaySlug: g.awaySlug,
			homeSlug: g.homeSlug
		});
		if (!p) continue;
		const final = row.status === "final";
		const home = g.homeSlug === slug;
		const mine = home ? p.homeSeed : p.awaySeed;
		const theirs = home ? p.awaySeed : p.homeSeed;
		const cand = {
			kind: "game",
			row,
			label: p.label,
			cfp: p.cfp,
			seed: mine != null && mine < 99 ? mine : null,
			oppSeed: theirs != null && theirs < 99 ? theirs : null,
			final
		};
		if (!pick) pick = cand;
		else if (pick.final && !final) pick = cand;
		else if (pick.final === final && (final ? row.kickoffDate > pick.row.kickoffDate : row.kickoffDate < pick.row.kickoffDate)) pick = cand;
	}
	if (pick) return pick;
	if (CFP_FIELD_SET) {
		const f = CFP_FIELD.find((t) => t.slug === slug && t.bye);
		const qf = f ? postseasonBye(schoolName) : null;
		if (f && qf) return {
			kind: "bye",
			seed: f.seed,
			qf
		};
	}
	return { kind: "none" };
}
function rankLabel(r) {
	return r == null ? "NR" : `No. ${r}`;
}
function CtxLine({ t, who }) {
	const title = confTitleFor(t.slug);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
				label: `${who} record`,
				value: formatSeasonRecord(t.seasonWins, t.seasonLosses),
				hint: title ?? void 0
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
				label: "Final CFP",
				value: rankLabel(t.cfpRank),
				hint: "Committee · Dec. 6"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
				label: "Final AP",
				value: t.apRank == null ? "NR" : `No. ${apLabel(t.apRank)}`,
				hint: "Poll · Dec. 6"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
				label: "HX rank",
				value: `No. ${t.hxRank}`,
				hint: "of 138"
			})
		]
	});
}
function fmtDay(d) {
	const [y, m, day] = d.split("-").map(Number);
	return new Date(Date.UTC(y, m - 1, day)).toLocaleDateString("en-US", {
		timeZone: "UTC",
		weekday: "short",
		month: "short",
		day: "numeric"
	});
}
function fmtCt(ct) {
	const m = /(\d{2}):(\d{2})$/.exec(ct);
	if (!m) return "";
	const h = Number(m[1]);
	return `${h % 12 || 12}:${m[2]} ${h >= 12 ? "PM" : "AM"} CT`;
}
/**
* Team-hub Postseason panel. Bowl / CFP rows come from the stamped games (ESPN slate, CFBD cross-check) and the
* HASHMARK line is the existing HX matchup math. Teams without a game get a season-complete summary.
*/
function TeamPostseasonSection({ post, team, opp }) {
	const field = cfpFieldLabel(team.slug);
	const title = confTitleFor(team.slug);
	if (post.kind === "none") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
		className: "mb-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-4 flex flex-wrap items-baseline justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl tracking-wide",
					children: "Season complete"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs tabular text-faint",
					children: "No bowl or CFP game on the board"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CtxLine, {
				t: team,
				who: "Final"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-4 text-sm text-muted",
				children: [
					`${team.name} finished ${formatSeasonRecord(team.seasonWins, team.seasonLosses)}${title ? ` as ${title}` : ""}.`,
					" The 2026 bowl and CFP slate has no game for this team.",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/schedule",
						className: "underline underline-offset-4 hover:text-fg",
						children: "Bowl slate"
					}),
					" ",
					"·",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/rankings",
						className: "underline underline-offset-4 hover:text-fg",
						children: "Final rankings"
					})
				]
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
		className: "mb-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-4 flex flex-wrap items-baseline justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl tracking-wide",
					children: "Postseason"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted",
					children: post.kind === "bye" ? "First-round bye. The quarterfinal opponent is the winner of a first-round game." : post.final ? "Final score and the pregame HASHMARK line from HX. Tap the game for its game page." : "Bowl or CFP game with the HASHMARK line from HX. Tap the game for the full matchup."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs tabular text-faint",
					children: field && field !== "Out" ? `CFP ${field.replace("In · ", "")}` : "Bowl game"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CtxLine, {
				t: team,
				who: "Final"
			}),
			post.kind === "bye" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 rounded-md border border-line bg-raised/40 px-4 py-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-[11px] uppercase tracking-[0.14em] text-faint",
						children: [
							post.qf.name,
							" · ",
							fmtDay(post.qf.date)
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-1 font-medium",
						children: "vs first-round winner · opponent TBD"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-sm text-muted",
						children: [
							fmtCt(post.qf.kickCt),
							post.qf.tv ? ` · ${post.qf.tv}` : "",
							" · ",
							post.qf.site
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs text-faint",
						children: "No HASHMARK line until the opponent is set. Source: ESPN CFP schedule."
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-2",
				children: [opp ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 text-sm text-muted",
					children: [
						"Opponent: ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-medium text-fg",
							children: opp.name
						}),
						" ",
						formatSeasonRecord(opp.seasonWins, opp.seasonLosses),
						" · CFP ",
						rankLabel(opp.cfpRank),
						" · AP ",
						opp.apRank == null ? "NR" : `No. ${opp.apRank}`,
						" · HX No. ",
						opp.hxRank
					]
				}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeamHubScheduleRow, {
					row: post.row,
					heading: post.label
				}) })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-xs text-faint",
				children: "Slate: ESPN postseason scoreboard (Dec. 11), cross-checked against CollegeFootballData. Ranks: committee and AP finals, Dec. 6. HX is the only rating."
			})
		]
	});
}
var SIDE = {
	off: "Offense",
	def: "Defense"
};
var pct = (v) => v == null ? "—" : `${(v > 1 ? v : v * 100).toFixed(1)}%`;
/**
* Team page: each side's 2026 unit numbers next to the track record (2024–26, official staff pages) of the
* coordinator the school lists. Same data as /coordinators. Context, not a forecast or a coach rating.
*/
function TeamCoordinatorsPanel({ data, teamSlug, teamName }) {
	const tn = (slug) => data.names[slug] ?? slug;
	const incoming = data.cards.flatMap((c) => (c.u?.incoming ?? []).map((i) => ({
		...i,
		unit: c.unit
	})));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
		className: "mb-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-1 flex flex-wrap items-baseline justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl tracking-wide",
					children: "Coordinators"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "flex flex-wrap gap-x-4 gap-y-1 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/coaches",
						search: { team: teamSlug },
						className: "text-accent hover:underline",
						children: "Head coach before and after →"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/coordinators",
						className: "text-accent hover:underline",
						children: "All FBS coordinators →"
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mb-4 text-sm text-muted",
				children: [
					"Who runs each side of the ball for ",
					teamName,
					", this season's unit numbers, and the units each coordinator ran in 2024–26. Track record of the units, not a coach rating or a forecast."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-4 md:grid-cols-2",
				children: data.cards.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UnitCard, {
					c,
					tn,
					teamSlug,
					asOf: data.asOf
				}, c.unit))
			}),
			incoming.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 rounded-lg border border-border/70 px-3 py-2 text-sm",
				"data-testid": "coord-incoming",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-medium",
					children: "Announced for next season"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-1 space-y-1 text-muted",
					children: incoming.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-fg",
							children: i.name
						}),
						" · ",
						i.title,
						" (announced ",
						i.announced,
						")",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: i.sourceUrl,
							target: "_blank",
							rel: "noreferrer",
							className: "underline underline-offset-2 hover:text-fg",
							children: "source"
						})
					] }, `${i.unit}${i.name}`))
				})]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
				className: "mt-4 text-xs text-muted",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
					className: "cursor-pointer text-faint",
					children: "How to read this"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "mt-2 space-y-1.5 leading-relaxed",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Unit numbers are opponent-adjusted from the HASHMARK ridge model on CollegeFootballData play-by-play (FBS-vs-FBS games), the same values as /stats and /coordinators. FBS rank is on adj EPA/play; #1 is best (fewest allowed for a defense). Points per game are raw, all games." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
							"The coordinator is whoever the school's official 2026 staff page lists. A past season is ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-fg",
								children: "credited"
							}),
							" when that year's official staff page lists him with the full coordinator title on that side, the school had one head coach, and the head coach is not documented calling that side. Other seasons are shown greyed with the reason."
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "The 3-year rank is his place on the /coordinators 2024–26 board (2 credited seasons needed). A staff page is a snapshot: a mid-season change can hide behind it, and a title says who holds the job, not always who calls every play." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
							"Incoming coordinators are added here only once the school announces the hire, with the announcement linked.",
							incoming.length ? "" : " None is on file yet.",
							" Coordinator data built ",
							data.built,
							"; 2026 numbers through ",
							data.asOf,
							". These are stats, not HX: HX stays the only team rating."
						] })
					]
				})]
			})
		]
	});
}
function UnitCard({ c, tn, teamSlug, asOf }) {
	const u = c.u;
	const l = c.live;
	const tracked = new Set(c.coaches.map((k) => k.coach.name));
	const untracked = (u?.coaches ?? []).map((p) => p.name).filter((n) => !tracked.has(n));
	const better = c.delta == null ? null : higherIsBetter(c.unit, "epa") ? c.delta > 0 : c.delta < 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-w-0 rounded-lg border border-border/70 p-3",
		"data-testid": `coord-card-${c.unit}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-xs uppercase tracking-wide text-faint",
				children: [
					SIDE[c.unit],
					" · ",
					UNIT_SHORT[c.unit]
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-0.5 font-medium leading-snug",
				children: [u && u.coaches.length ? whoLine(u) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-muted",
					children: u?.label === "hc-calls" ? LABEL_TEXT["hc-calls"] : "No coordinator listed"
				}), u?.since === 2026 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "ml-1.5 align-middle text-[10px] uppercase tracking-wide text-accent",
					children: "1st year"
				}) : null]
			}),
			u ? u.coaches.map((p) => {
				const m = coordMove(c.unit, u.team, p.name);
				return m ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-0.5 text-xs uppercase tracking-wide text-warn",
					"data-testid": "coord-moved",
					children: [
						p.name.split(" ").slice(-1)[0],
						" · ",
						coordBadge(m)
					]
				}, p.name) : null;
			}) : null,
			u ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-0.5 text-xs leading-relaxed text-muted",
				children: [
					u.coaches.length === 1 ? u.coaches[0].title : u.coaches.map((p) => `${p.name}: ${p.title}`).join(" · "),
					u.coaches.length ? ". " : "",
					u.note ? `${u.note} ` : u.label !== "sole" ? `${LABEL_TEXT[u.label]}. ` : "",
					u.since != null && u.since !== 2026 ? u.since <= 2024 ? "In the role here since 2024 or earlier. " : `In the role here since ${u.since}. ` : "",
					u.hcSource ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						"“",
						u.hcSource.quote,
						"”",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: u.hcSource.url,
							target: "_blank",
							rel: "noreferrer",
							className: "underline underline-offset-2 hover:text-fg",
							children: "source"
						}),
						" "
					] }) : null,
					u.staffUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: u.staffUrl,
						target: "_blank",
						rel: "noreferrer",
						className: "underline underline-offset-2 hover:text-fg",
						children: "2026 staff page"
					}) : null
				]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 border-t border-line pt-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs text-muted",
					children: ["2026 unit, through ", asOf]
				}), l && l.epa != null ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-0.5 flex flex-wrap items-baseline gap-x-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-display text-3xl tabular",
							children: fmtCol("epa", l.epa)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-xs text-muted",
							children: ["adj EPA/play ", c.unit === "def" ? "allowed" : ""]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: cn("text-xs tabular", l.rank != null && l.rank <= Math.ceil(l.n / 4) ? "text-accent" : "text-faint"),
							children: [
								"FBS #",
								l.rank ?? "—",
								" of ",
								l.n
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
					className: "mt-2 grid grid-cols-2 gap-x-4 gap-y-2 text-sm sm:grid-cols-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KV$1, {
							k: "Success %",
							v: pct(l.sr)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KV$1, {
							k: "Explosiveness",
							v: fmtCol("xpl", l.xpl)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KV$1, {
							k: c.unit === "off" ? "Pts/game" : "Pts allowed",
							v: fmtCol("ppg", l.ppg)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KV$1, {
							k: "vs 2025",
							v: fmtCol("delta", c.delta),
							hint: better == null ? void 0 : better ? "better" : "worse"
						})
					]
				})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted",
					children: "No adjusted numbers yet."
				})]
			}),
			c.coaches.length || untracked.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 space-y-3 border-t border-line pt-3",
				children: [c.coaches.map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoachTrack, {
					k,
					unit: c.unit,
					tn,
					teamSlug
				}, k.coach.name)), untracked.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs text-muted",
					"data-testid": "coord-untracked",
					children: [
						"No coordinator track record on file for ",
						untracked.join(" & "),
						u?.label === "hc-title" ? " (the head coach holds the title; /coordinators tracks coordinators only)." : "."
					]
				}) : null]
			}) : null
		]
	});
}
function CoachTrack({ k, unit, tn, teamSlug }) {
	const rows = [...k.coach.history].sort((a, b) => b.season - a.season);
	const credited = rows.filter((h) => h.status === "credited" && h.stats?.epa != null && h.season >= 2024).length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-testid": "coord-track",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-medium",
						children: k.coach.name
					}),
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-muted",
						children: "· track record 2024–26"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-0.5 text-xs leading-relaxed text-muted",
				children: k.board3y ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					"3-year board: ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "tabular text-fg",
						children: ["No. ", k.board3y.rank]
					}),
					" of ",
					k.board3y.n,
					" ",
					UNIT_SHORT[unit],
					"s · ",
					fmtCol("epa", k.board3y.v.epa),
					" adj EPA/play · avg FBS rank",
					" ",
					fmtCol("rank", k.board3y.v.rank),
					" · ",
					k.board3y.v.n,
					" credited seasons.",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/coordinators",
						search: {
							view: "3y",
							unit: unit === "off" ? void 0 : unit
						},
						className: "underline underline-offset-2 hover:text-fg",
						children: "Board"
					})
				] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					"Not on the 3-year board: ",
					credited,
					" credited season",
					credited === 1 ? "" : "s",
					" with numbers (2 needed)."
				] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "mt-1.5 divide-y divide-border/50 rounded-lg border border-border/70",
				children: rows.map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SeasonLine, {
					h,
					tn,
					teamSlug
				}, `${h.team}${h.season}`))
			})
		]
	});
}
function SeasonLine({ h, tn, teamSlug }) {
	const ok = h.status === "credited";
	const s = h.stats;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
		className: cn("px-2.5 py-1.5 text-xs", ok ? "" : "text-faint"),
		"data-status": h.status,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-baseline gap-x-2 gap-y-0.5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: cn("w-9 tabular font-medium", ok ? "text-fg" : ""),
					children: h.season
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: cn("min-w-0", ok ? "text-fg" : ""),
					children: h.team === teamSlug ? tn(h.team) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/teams/$slug",
						params: { slug: h.team },
						hash: "coordinators",
						className: "underline underline-offset-2 hover:text-fg",
						children: tn(h.team)
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "tabular",
					children: s && s.epa != null ? `${fmtCol("epa", s.epa)} · FBS #${s.rank ?? "—"} of ${s.nFbs}` : "no FBS unit numbers"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: cn("ml-auto rounded px-1.5 py-px text-[10px] uppercase tracking-wide", ok ? "bg-raised text-fg/80" : "bg-raised/50"),
					children: ok ? "credited" : "not credited"
				})
			]
		}), !ok && h.reasons?.length || h.staffUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-0.5 leading-relaxed sm:pl-11",
			children: [!ok && h.reasons?.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [h.reasons.join("; "), ". "] }) : null, h.staffUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
				href: h.staffUrl,
				target: "_blank",
				rel: "noreferrer",
				className: "underline underline-offset-2 hover:text-fg",
				children: [h.season, " staff page"]
			}) : null]
		}) : null]
	});
}
function KV$1({ k, v, hint }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
		className: "text-xs text-muted",
		children: k
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
		className: "tabular",
		children: [v, hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "ml-1 text-xs text-faint",
			children: hint
		}) : null]
	})] });
}
/** Team hub graphic strip: unit percentile bars, FBS mini-map, and the game-by-game margin chart. Real stats only. */
function TeamProfileStrip({ team, rows, games, asOf }) {
	const me = rows.find((r) => r.slug === team.slug);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
		className: "mb-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-5 flex flex-wrap items-baseline justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl tracking-wide",
					children: "Team profile"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-xs text-faint",
					children: ["FBS percentile · 138 teams · stats through ", asOf]
				})]
			}),
			me ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProfileBars, {
					me,
					rows
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
					className: "mb-2 text-[11px] uppercase tracking-[0.16em] text-faint",
					children: [
						"Where ",
						team.shortName,
						" sits in FBS"
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FbsLandscape, {
					rows,
					mode: "mini",
					highlight: team.slug
				})] })]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "No unit stats on file for this team yet."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 border-t border-line pt-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarginChart, {
					teamSlug: team.slug,
					games,
					color: team.colorPrimary
				})
			})
		]
	});
}
function ProfileBars({ me, rows }) {
	const [sel, setSel] = (0, import_react.useState)(null);
	const cells = (0, import_react.useMemo)(() => PROFILE_PAIRS.map((p) => {
		const one = (k) => {
			const v = metricValue(me, k);
			const r = rankIn(rows, k, v);
			return {
				k,
				v,
				rank: r?.rank ?? null,
				n: r?.n ?? 0,
				pct: r ? pctFromRank(r.rank, r.n) : null
			};
		};
		return {
			label: p.label,
			off: one(p.off),
			def: one(p.def)
		};
	}), [me, rows]);
	const selM = sel ? LANDSCAPE_METRICS[sel] : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-x-4 gap-y-0 sm:gap-x-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-2 text-[11px] uppercase tracking-[0.16em] text-faint",
				children: "Offense"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-2 text-[11px] uppercase tracking-[0.16em] text-faint",
				children: "Defense"
			}),
			cells.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PairRow, {
				label: c.label,
				off: c.off,
				def: c.def,
				sel,
				onSel: setSel
			}, c.label))
		]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "mt-3 min-h-10 text-xs leading-relaxed text-muted",
		"aria-live": "polite",
		children: selM ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-fg",
				children: selM.label
			}),
			" (",
			selM.src,
			"): ",
			selM.def
		] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: "Bar length is the FBS percentile (rank 1 of 138 fills the bar); the tick marks the FBS median. Tap a row for its definition. Defensive “allowed” stats rank lowest-is-best. Stats, not HX." })
	})] });
}
function PairRow({ label, off, def, sel, onSel }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: [off, def].map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: () => onSel(sel === c.k ? null : c.k),
		"aria-pressed": sel === c.k,
		className: cn("group -mx-1.5 rounded-lg px-1.5 py-2 text-left transition-colors duration-150 hover:bg-raised/70", sel === c.k && "bg-raised"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-baseline justify-between gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "truncate text-xs text-muted group-hover:text-fg",
				children: label
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "shrink-0 text-xs tabular text-fg",
				children: [fmtMetric(c.k, c.v), c.rank != null ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "ml-1.5 inline-flex min-w-8 justify-center rounded px-1 py-px text-[10px] font-medium text-bg",
					style: { background: tierColor(c.pct ?? 0) },
					children: ["#", c.rank]
				}) : null]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative mt-1.5 h-2 overflow-hidden rounded-full bg-raised",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "h-full rounded-full transition-[width] duration-700 ease-out",
				style: {
					width: c.pct == null ? "0%" : `${Math.max(3, c.pct)}%`,
					background: tierColor(c.pct ?? 0)
				}
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "absolute inset-y-0 left-1/2 w-px bg-bg/80",
				"aria-hidden": true
			})]
		})]
	}, c.k)) });
}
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
var clip = (s, n) => s.length <= n ? s : s.slice(0, Math.max(3, n - 1)).trimEnd() + "…";
var signed = (n, d = 0) => (n > 0 ? "+" : n < 0 ? "−" : "") + Math.abs(n).toFixed(d);
/** Every FINAL in the team's games table: scoring margin bars, with the pregame HX line as a tick where one was graded. */
function MarginChart({ teamSlug, games, color }) {
	const [ref, w] = useWidth(720);
	const [hover, setHover] = (0, import_react.useState)(null);
	const rows = (0, import_react.useMemo)(() => {
		const hx = new Map(hxVsResults(teamSlug, games).map((r) => [r.gameId, r.expected]));
		const fromGames = games.filter((g) => g.status === "final" && g.homeScore != null && g.awayScore != null && (g.homeSlug === teamSlug || g.awaySlug === teamSlug)).map((g) => {
			const home = g.homeSlug === teamSlug;
			const us = home ? g.homeScore : g.awayScore;
			const them = home ? g.awayScore : g.homeScore;
			return {
				id: g.id,
				week: g.week,
				opp: home ? g.awayShort : g.homeShort,
				site: g.neutral ? "N" : home ? "vs" : "at",
				us,
				them,
				margin: us - them,
				expected: g.isFcs ? null : hx.get(g.id) ?? null,
				fcs: g.isFcs === true
			};
		});
		const fcs = fcsStubsForTeam(teamSlug).filter(fcsStubIsFinal).map((s, i) => {
			const us = s.home ? s.homeScore : s.awayScore;
			const them = s.home ? s.awayScore : s.homeScore;
			return {
				id: -1 - i,
				week: s.week,
				opp: s.fcsShort ?? s.opponentLabel,
				site: s.home ? "vs" : "at",
				us,
				them,
				margin: us - them,
				expected: null,
				fcs: true
			};
		});
		return [...fromGames, ...fcs].sort((a, b) => a.week - b.week || a.id - b.id);
	}, [teamSlug, games]);
	if (rows.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-sm text-muted",
		children: "No FINALs on the schedule yet."
	});
	const graded = rows.filter((r) => r.expected != null);
	const beat = graded.filter((r) => r.margin - r.expected > 0).length;
	const avg = rows.reduce((s, r) => s + r.margin, 0) / rows.length;
	const wins = rows.filter((r) => r.margin > 0).length;
	const maxAbs = Math.max(14, ...rows.map((r) => Math.abs(r.margin)), ...graded.map((r) => Math.abs(r.expected)));
	const top = Math.ceil(maxAbs / 7) * 7;
	const h = w < 480 ? 200 : 240;
	const m = {
		l: 34,
		r: 8,
		t: 12,
		b: 28
	};
	const pw = w - m.l - m.r;
	const ph = h - m.t - m.b;
	const slot = pw / rows.length;
	const bw = Math.max(6, Math.min(34, slot * .62));
	const y = (v) => m.t + (top - v) / (2 * top) * ph;
	const showOpp = slot >= 46;
	const accent = readableTeamColor(color);
	const hv = hover != null ? rows[hover] : null;
	const ticks = [
		top,
		top / 2,
		0,
		-top / 2,
		-top
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "text-[11px] uppercase tracking-[0.16em] text-faint",
				children: "Game by game · scoring margin"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-x-4 gap-y-1 text-xs tabular text-muted",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						wins,
						"–",
						rows.length - wins,
						" in these games"
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Avg margin ", signed(avg, 1)] }),
					graded.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						"Beat the pregame HX line ",
						beat,
						" of ",
						graded.length
					] }) : null
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			ref,
			className: "relative w-full",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
				width: "100%",
				height: h,
				viewBox: `0 0 ${w} ${h}`,
				role: "img",
				"aria-label": "Scoring margin in every final game, with the pregame HX line",
				className: "block touch-manipulation",
				onPointerLeave: (e) => {
					if (e.pointerType === "mouse") setHover(null);
				},
				children: [ticks.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
					x1: m.l,
					x2: m.l + pw,
					y1: y(t),
					y2: y(t),
					stroke: t === 0 ? "var(--color-muted)" : "var(--color-line)",
					strokeOpacity: t === 0 ? .6 : 1,
					strokeDasharray: t === 0 ? void 0 : "2 4"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
					x: m.l - 6,
					y: y(t) + 3,
					textAnchor: "end",
					fontSize: 10,
					fill: "var(--color-faint)",
					className: "tabular",
					children: signed(t)
				})] }, t)), rows.map((r, i) => {
					const cx = m.l + slot * i + slot / 2;
					const y0 = y(0);
					const y1 = y(r.margin);
					const won = r.margin > 0;
					const active = hover === i;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
						onPointerEnter: (e) => {
							if (e.pointerType === "mouse") setHover(i);
						},
						onPointerUp: (e) => {
							if (e.pointerType !== "mouse") setHover(hover === i ? null : i);
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
								x: m.l + slot * i,
								y: m.t,
								width: slot,
								height: ph,
								fill: active ? "var(--color-raised)" : "transparent",
								fillOpacity: .6
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
								x: cx - bw / 2,
								y: Math.min(y0, y1),
								width: bw,
								height: Math.max(2, Math.abs(y1 - y0)),
								rx: Math.min(4, bw / 3),
								fill: r.margin === 0 ? "var(--color-faint)" : won ? "var(--color-up)" : "var(--color-down)",
								fillOpacity: active ? 1 : r.fcs ? .5 : .82
							}),
							r.expected != null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
								x1: cx - bw / 2 - 3,
								x2: cx + bw / 2 + 3,
								y1: y(r.expected),
								y2: y(r.expected),
								stroke: accent,
								strokeWidth: 2.5,
								strokeLinecap: "round"
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
								x: cx,
								y: h - 10,
								textAnchor: "middle",
								fontSize: showOpp ? 10 : 9.5,
								fill: active ? "var(--color-fg)" : "var(--color-faint)",
								children: showOpp ? clip(r.opp, Math.floor(slot / 6.4)) : `W${r.week}`
							})
						]
					}, r.id);
				})]
			}), hv ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pointer-events-none absolute z-10 w-52 rounded-xl border border-line bg-surface/95 p-3 text-xs shadow-[0_8px_30px_rgba(0,0,0,0.45)] backdrop-blur",
				style: {
					left: Math.min(Math.max(4, m.l + slot * hover + slot / 2 - 104), w - 212),
					top: 4
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-faint",
						children: ["Week ", hv.week]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-0.5 font-medium text-fg",
						children: [
							hv.site === "N" ? "vs" : hv.site,
							" ",
							hv.opp,
							hv.fcs ? " (FCS)" : "",
							" ·",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: hv.margin > 0 ? "text-up" : hv.margin < 0 ? "text-down" : "text-muted",
								children: [
									hv.margin > 0 ? "W" : hv.margin < 0 ? "L" : "T",
									" ",
									hv.us,
									"–",
									hv.them
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-1.5 flex justify-between tabular text-muted",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Margin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-fg",
							children: signed(hv.margin)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex justify-between tabular text-muted",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Pregame HX line" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-fg",
							children: hv.fcs ? "FCS, unrated" : hv.expected == null ? "not graded" : signed(hv.expected, 1)
						})]
					})
				]
			}) : null]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-2 text-xs leading-relaxed text-faint",
			children: [
				"Bars: final scoring margin (green won, red lost; faded = FCS opponent). ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					style: { color: accent },
					children: "Tick"
				}),
				": pregame HX margin on the locked board, shown for graded FBS–FBS games. Hover or tap a bar for the score."
			]
		})
	] });
}
var W = 320;
var H = 56;
var PAD = 6;
/** Team colors too dark to read on the dark board fall back to the text color. */
function readable(hex) {
	const m = /^#?([0-9a-f]{6})$/i.exec(hex ?? "");
	if (!m) return "currentColor";
	const n = parseInt(m[1], 16);
	const lin = (c) => (c /= 255) <= .03928 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4;
	return .2126 * lin(n >> 16 & 255) + .7152 * lin(n >> 8 & 255) + .0722 * lin(n & 255) < .07 ? "currentColor" : `#${m[1]}`;
}
function num(v) {
	return `${v < 0 ? "−" : ""}${Math.abs(v).toFixed(2)}`;
}
function sign(v) {
	return `${v > 0 ? "+" : v < 0 ? "−" : ""}${Math.abs(v).toFixed(2)}`;
}
/** HX entering each week, from the refit history. Points only where a number exists. */
function HxSparkline({ history, color: teamColor }) {
	const color = readable(teamColor);
	const pts = history.points;
	const first = pts[0];
	const last = pts[pts.length - 1];
	if (pts.length < 2) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
		className: "text-sm text-muted",
		children: [
			"HX history starts the week this team joined the board (Week ",
			first.week,
			"): ",
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "tabular text-fg",
				children: num(first.hx)
			}),
			", No.",
			" ",
			first.rank,
			"."
		]
	});
	const vals = pts.map((p) => p.hx);
	const lo = Math.min(...vals);
	const hi = Math.max(...vals);
	const span = hi - lo || 1;
	const x = (i) => PAD + i * 308 / (pts.length - 1);
	const y = (v) => PAD + (hi - v) * 44 / span;
	const path = pts.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(p.hx).toFixed(1)}`).join(" ");
	const delta = last.hx - first.hx;
	const rankMove = first.rank - last.rank;
	const label = `HX by week: ${pts.map((p) => `Week ${p.week} ${num(p.hx)} (No. ${p.rank})`).join(", ")}`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-w-0",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-[11px] uppercase tracking-[0.12em] text-muted",
					children: "HX by week"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-xs text-muted",
					children: [
						"Since preseason ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "tabular text-fg",
							children: sign(delta)
						}),
						" HX ·",
						" ",
						rankMove === 0 ? "rank unchanged" : `${rankMove > 0 ? "up" : "down"} ${Math.abs(rankMove)} spot${Math.abs(rankMove) === 1 ? "" : "s"}`
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
				viewBox: `0 0 ${W} ${H}`,
				className: "mt-2 h-14 w-full text-fg",
				preserveAspectRatio: "none",
				role: "img",
				"aria-label": label,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: path,
					fill: "none",
					stroke: color,
					strokeWidth: 2,
					vectorEffect: "non-scaling-stroke",
					strokeLinejoin: "round"
				}), pts.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: x(i),
					cy: y(p.hx),
					r: i === pts.length - 1 ? 3 : 1.8,
					fill: color,
					vectorEffect: "non-scaling-stroke",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: `Entering Week ${p.week}${p.week === 1 ? " (preseason)" : ""}: HX ${num(p.hx)}, No. ${p.rank} of ${p.of}` })
				}, p.week))]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-1 flex justify-between text-[11px] tabular text-muted",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					"Wk ",
					first.week,
					" ",
					first.week === 1 ? "(pre) " : "",
					num(first.hx),
					" · No. ",
					first.rank
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					"Now ",
					num(last.hx),
					" · No. ",
					last.rank
				] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-1.5 text-[11px] text-muted",
				children: [
					"HX entering each week, refit on the FINALs before it. Week 1 is the frozen preseason board. Peak ",
					num(history.peak.hx),
					" (Wk",
					" ",
					history.peak.week,
					"), low ",
					num(history.low.hx),
					" (Wk ",
					history.low.week,
					")."
				]
			})
		]
	});
}
/** Team-page advanced block: CFBD EPA / success / explosiveness / line yards / havoc with FBS rank. */
function AdvancedStatsPanel({ data, teamSlug }) {
	const rows = data.rows.map((r) => ({
		...r,
		m: METRICS.teams.find((x) => x.k === r.k)
	}));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
		className: "mb-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-4 flex flex-wrap items-baseline justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl tracking-wide",
					children: "Advanced stats"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/stats",
					className: "text-sm text-accent hover:underline",
					children: "All teams in the stats explorer →"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
				className: "grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3 lg:grid-cols-4",
				children: rows.map(({ k, m, value, rank, n }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					title: m.def,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-xs text-muted",
						children: m.l
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
						className: "mt-0.5 flex items-baseline gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-display text-2xl tabular",
							children: fmtStat(m, value)
						}), rank != null ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: cn("text-xs tabular", rank <= Math.ceil(n / 4) ? "text-accent" : "text-faint"),
							children: [
								"#",
								rank,
								" of ",
								n
							]
						}) : null]
					})]
				}, k))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
				className: "mt-4 text-xs text-muted",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
						className: "cursor-pointer text-faint",
						children: "Definitions and sources"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-2 space-y-1.5",
						children: rows.map(({ k, m }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-fg",
								children: m.l
							}),
							" (",
							SOURCE_LABEL[m.src],
							"): ",
							m.def
						] }, k))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2",
						children: [
							"Source: ",
							data.meta.advanced_source,
							", through games kicked off by ",
							data.meta.advanced_through.slice(0, 10),
							" (UTC)",
							data.games != null ? `, ${data.games} FBS games` : "",
							". ",
							data.meta.adjustment,
							" Rank is among 138 FBS teams; #1 is best (lowest for defensive \"allowed\" stats). These are stats, not HX."
						]
					})
				]
			})
		]
	});
}
function fmtSigned(v) {
	return `${v < 0 ? "−" : ""}${Math.abs(v).toFixed(2)}`;
}
function TeamPage() {
	const { team, players, games, classes, advanced, sor, hxHistory, coordinators, landscape } = Route.useLoaderData();
	const share = modelShare(team);
	const make12 = make12FreeFromSim(team.slug, team);
	const race = confRaceFor(team.slug);
	const allRemaining = buildRemainingSchedule(team.slug, games);
	const season = buildSeasonSchedule(team.slug, games);
	const post = buildTeamPostseason(team.slug, team.name, season);
	const remaining = allRemaining.filter((r) => !isPostseasonRow(r));
	const oppRow = post.kind === "game" && post.row.opponentSlug ? landscape.rows.find((r) => r.slug === post.row.opponentSlug) : void 0;
	const opp = oppRow ? {
		name: oppRow.name,
		slug: oppRow.slug,
		seasonWins: oppRow.w,
		seasonLosses: oppRow.l,
		hxRank: oppRow.hxRank,
		apRank: oppRow.apRank,
		cfpRank: oppRow.cfpRank
	} : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHead, {
			kicker: `${team.conference} · ${team.city}, ${team.state}`,
			title: team.name,
			lede: `${team.mascot} · ${formatSeasonRecord(team.seasonWins, team.seasonLosses)} · 2025: ${team.lastFinish}`,
			action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PinButton, {
					slug: team.slug,
					name: team.shortName
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShareImageButton, { card: () => ({
					kicker: `${team.conference} · HX board`,
					title: `${team.name} ${team.mascot}`,
					subtitle: formatSeasonRecord(team.seasonWins, team.seasonLosses),
					stats: [
						{
							label: "HX rank",
							value: `No. ${team.hxRank}`
						},
						{
							label: "HX",
							value: fmtSigned(team.hxRating)
						},
						{
							label: "Proj W",
							value: fmtNum(team.projectedWins, 1)
						},
						CFP_FIELD_SET ? {
							label: "CFP field",
							value: cfpFieldLabel(team.slug) ?? "—"
						} : {
							label: "Make 12",
							value: make12.makeField == null ? "—" : fmtPct(make12.makeField, 1)
						}
					],
					line: hxHistory && hxHistory.points.length > 1 ? {
						values: hxHistory.points.map((p) => p.hx),
						caption: "HX entering each week",
						startLabel: `Wk ${hxHistory.points[0].week} (pre) · No. ${hxHistory.points[0].rank}`,
						endLabel: `Now · No. ${hxHistory.points.at(-1).rank}`
					} : void 0,
					accent: team.colorPrimary,
					footer: CFP_FIELD_SET ? "CFP field = the committee's 12 seeds (Selection Sunday, Dec. 6). HX is the only rating." : "Make 12 = odds of making the playoff field (10k HX sims), not title odds.",
					filename: `hashmark-${team.slug}.png`
				}) })]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
			className: "mb-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeamMark, {
							slug: team.slug,
							color: team.colorPrimary,
							swatchClassName: "h-12 w-1.5",
							logoSize: 32
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-display text-5xl tabular leading-none",
							children: team.hxRank
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-1 text-sm text-muted",
							children: "HX rank of 138"
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
								label: "HX",
								value: fmtNum(team.hxRating, 2)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
								label: "AP",
								value: apLabel(team.apRank),
								hint: apHint(team.hxRank, team.apRank)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
								label: "Proj W",
								value: fmtNum(team.projectedWins, 1),
								hint: "10k-draw mean"
							}),
							CFP_FIELD_SET ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
								label: "CFP field",
								value: cfpFieldLabel(team.slug) ?? "—",
								hint: "Committee seeds · Dec. 6"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
								label: "Make 12",
								value: make12.makeField == null ? "—" : fmtPct(make12.makeField, 1),
								hint: "Make the field, not title odds"
							})
						]
					})]
				}),
				hxHistory ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 border-t border-line pt-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HxSparkline, {
						history: hxHistory,
						color: team.colorPrimary
					})
				}) : null,
				sor ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-4 border-t border-line pt-3 text-sm text-muted",
					children: [
						"Strength of record ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "tabular text-fg",
							children: ["No. ", sor.sorRank]
						}),
						" (",
						sor.sor > 0 ? "+" : sor.sor < 0 ? "−" : "",
						Math.abs(sor.sor).toFixed(2),
						" wins vs a top-25 team) · schedule played",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "tabular text-fg",
							children: sor.sosPlayedRank != null ? `No. ${sor.sosPlayedRank}` : "n/a"
						}),
						" · schedule left",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "tabular text-fg",
							children: sor.sosRemainingRank != null ? `No. ${sor.sosRemainingRank}` : "n/a"
						}),
						".",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/strength",
							className: "underline underline-offset-4 hover:text-fg",
							children: "All teams"
						})
					]
				}) : null,
				race && race.conf_title != null && parseRaceConf(team.conference) ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: cn("text-sm text-muted", sor ? "mt-1.5" : "mt-4 border-t border-line pt-3"),
					children: [
						team.conference,
						" race:",
						" ",
						race.make_ccg != null ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "tabular text-fg",
								children: fmtOdds(race.make_ccg)
							}),
							" to reach the title game,",
							" "
						] }) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "tabular text-fg",
							children: fmtOdds(race.conf_title)
						}),
						" to win the league.",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/conferences",
							search: team.conference === "SEC" ? {} : { conf: parseRaceConf(team.conference) },
							className: "underline underline-offset-4 hover:text-fg",
							children: "Full race"
						})
					]
				}) : null
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
			"aria-label": "On this page",
			className: "sticky top-14 z-30 -mx-4 mb-6 flex gap-1 overflow-x-auto border-b border-line bg-bg/92 px-4 py-2 backdrop-blur-md sm:top-16 sm:mx-0 sm:rounded-xl sm:border sm:px-2",
			children: [
				["profile", "Profile"],
				["postseason", "Postseason"],
				...remaining.length ? [["upcoming", "Upcoming"]] : [],
				...advanced ? [["advanced", "Advanced stats"]] : [],
				...coordinators ? [["coordinators", "Coordinators"]] : [],
				["results", "HX vs results"],
				["season", "Season"],
				["roster", team.hasProfile === false ? "About" : "Roster & rating"]
			].map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: `#${id}`,
				className: "inline-flex h-9 shrink-0 items-center rounded-lg px-3 text-sm text-muted transition-colors hover:bg-raised hover:text-fg",
				children: label
			}, id))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			id: "profile",
			className: "scroll-mt-32",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeamProfileStrip, {
				team,
				rows: landscape.rows,
				games,
				asOf: landscape.asOf
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			id: "postseason",
			className: "scroll-mt-32",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeamPostseasonSection, {
				post,
				team,
				opp
			})
		}),
		remaining.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			id: "upcoming",
			className: "scroll-mt-32",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RemainingScheduleSection, {
				rows: remaining,
				teamShortName: team.shortName
			})
		}) : null,
		advanced ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			id: "advanced",
			className: "scroll-mt-32",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdvancedStatsPanel, {
				data: advanced,
				teamSlug: team.slug
			})
		}) : null,
		coordinators ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			id: "coordinators",
			className: "scroll-mt-32",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeamCoordinatorsPanel, {
				data: coordinators,
				teamSlug: team.slug,
				teamName: team.name
			})
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			id: "results",
			className: "scroll-mt-32",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HxResultsPanel, {
				teamSlug: team.slug,
				games
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			id: "season",
			className: "scroll-mt-32",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SeasonScheduleSection, { rows: season })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			id: "roster",
			className: "scroll-mt-32"
		}),
		team.hasProfile === false ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NewcomerPanel, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-6 grid gap-6 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl tracking-wide",
						children: "Why this rating"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-4 space-y-3",
						children: [
							[
								"Talent",
								share.talent,
								MODEL.weights.talent
							],
							[
								"Prior rating",
								share.prior,
								MODEL.weights.prior
							],
							[
								"Win trend",
								share.trend,
								MODEL.weights.trend
							],
							[
								"Retention",
								share.retention,
								MODEL.weights.retention
							],
							[
								"Portal net",
								share.portal,
								MODEL.weights.portal
							]
						].map(([label, z, w]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								label,
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-faint",
									children: ["× ", w]
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "tabular text-muted",
								children: [z >= 0 ? "+" : "", fmtNum(z, 2)]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-1 h-1 overflow-hidden rounded-full bg-raised",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-full bg-accent",
								style: { width: `${Math.max(4, Math.min(100, (z + 2.5) / 5 * 100))}%` }
							})
						})] }, label))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-xs text-muted",
						children: "Z-scores vs the preseason FBS pool (136 teams). Composite HX = weighted sum."
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl tracking-wide",
						children: "Size"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted",
						children: "Measurables only. Talent is the panel below."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
						className: "mt-4 grid grid-cols-2 gap-4 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KV, {
								k: "Avg height",
								v: fmtHeight(team.avgHeightIn)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KV, {
								k: "Avg weight",
								v: `${fmtNum(team.avgWeightLbs, 0)} lb`
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KV, {
								k: "OL size",
								v: `${fmtHeight(team.olAvgHeightIn)} / ${fmtNum(team.olAvgWeightLbs, 0)} lb`
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KV, {
								k: "Skill height",
								v: fmtHeight(team.skillAvgHeightIn)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KV, {
								k: "DB height",
								v: fmtHeight(team.dbAvgHeightIn)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KV, {
								k: "Returning starters",
								v: String(team.returningStarters)
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5 flex flex-wrap gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/matchup",
							search: {
								home: team.slug,
								away: team.slug === "ohio-state" ? "texas" : "ohio-state"
							},
							className: "inline-flex h-11 items-center rounded-md bg-accent px-4 text-sm font-medium text-accent-fg",
							children: "Run a matchup"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/talent",
							search: {},
							className: "inline-flex h-11 items-center rounded-md bg-raised px-4 text-sm",
							children: "Talent board"
						})]
					})
				] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				className: "mb-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-4 flex flex-wrap items-baseline justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-2xl tracking-wide",
							children: "Roster talent"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm text-muted",
							children: "Two-deep composite · transfers included"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-4 sm:grid-cols-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
								label: "Composite",
								value: fmtNum(team.talentScore, 1),
								hint: `#${team.talentRank} nationally`
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
								label: "HS two-deep",
								value: fmtNum(team.hsTalent, 1)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
								label: "Portal two-deep",
								value: fmtNum(team.portalTalent, 1),
								hint: `${team.transferCount} transfers`
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
								label: "Blue-chip",
								value: fmtPct(team.blueChipPct, 0)
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-5 max-w-md",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MixBar, {
							leftPct: 100 - team.portalShare,
							leftLabel: "HS weight",
							rightLabel: "Portal weight"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6 grid grid-cols-3 gap-4 sm:grid-cols-6",
						children: TALENT_UNITS.map((u) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
							label: u.label,
							value: fmtNum(team[u.key], 1)
						}, u.key))
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				className: "mb-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-4 flex flex-wrap items-baseline justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl tracking-wide",
						children: "Composite classes"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-sm text-muted",
						children: [COMPOSITE_SOURCE.board, " · 2023–2026"]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full min-w-lg text-left text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "border-b border-line text-[11px] uppercase tracking-[0.12em] text-faint",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2 pr-3 font-medium",
									children: "Year"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2 pr-3 font-medium",
									children: "Rk"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2 pr-3 font-medium",
									children: "vs last"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2 pr-3 font-medium",
									children: "Commits"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2 pr-3 font-medium",
									children: "Avg"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2 pr-3 font-medium",
									children: "Points"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2 font-medium",
									children: "5 / 4 / 3"
								})
							]
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: classes.map((c, i) => {
							const prev = classes[i - 1];
							const delta = prev ? prev.compositeRank - c.compositeRank : null;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "border-b border-line last:border-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-2.5 pr-3",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
											to: "/recruiting",
											search: { year: c.classYear === 2026 ? void 0 : c.classYear },
											className: "font-medium",
											children: c.classYear
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-2.5 pr-3 tabular",
										children: c.compositeRank
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-2.5 pr-3",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RankMove, { delta })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-2.5 pr-3 tabular",
										children: c.commits
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-2.5 pr-3 tabular",
										children: visibleClassAvg(c.avgRating, ratedStarCount(c.fiveStars, c.fourStars, c.threeStars)) == null ? "—" : fmtNum(c.avgRating, 2)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-2.5 pr-3 tabular",
										children: fmtNum(c.points, 1)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										className: "py-2.5 tabular",
										children: [
											c.fiveStars,
											" / ",
											c.fourStars,
											" / ",
											c.threeStars
										]
									})
								]
							}, c.classYear);
						}) })]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-4 flex flex-wrap items-baseline justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl tracking-wide",
					children: "Two-deep"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs text-faint",
					children: team.twoDeepSource === "listed" ? "Listed chart · TWO·DEEP" : "Projected · ranked by recruiting rating within position group"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RosterList, { players })] })
		] })
	] });
}
/** 2026 FBS newcomers (0093): no preseason profile rows, so no talent, class, size, or two-deep panels. */
function NewcomerPanel() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
		className: "mb-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "font-display text-2xl tracking-wide",
			children: "2026 FBS newcomer"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 max-w-2xl text-sm text-muted",
			children: "This program moved up from FCS in 2026 and was not on the preseason board. Its HX starts from the newcomer prior (the mean preseason HX of the 2025 newcomers Delaware and Missouri State) and is refit weekly on its FBS results like every other team. Games it played before joining the board show no pregame HX line and are not graded. Talent, recruiting class, size, and two-deep panels return once a sourced profile is stamped."
		})]
	});
}
function KV({ k, v }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
		className: "text-[11px] uppercase tracking-[0.14em] text-faint",
		children: k
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
		className: "mt-1 tabular",
		children: v
	})] });
}
function apHint(rank, ap) {
	if (ap == null) return "Unranked in AP";
	const d = ap - rank;
	if (d === 0) return "Even with AP";
	const n = Math.abs(d);
	const spots = n === 1 ? "spot" : "spots";
	return d > 0 ? `HX ${n} ${spots} higher` : `AP ${n} ${spots} higher`;
}
//#endregion
export { TeamPage as component };
