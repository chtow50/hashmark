import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { S as useNavigate, w as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Search, d as Download, g as Check, s as Plus, t as X } from "../_libs/lucide-react.mjs";
import { D as deskMetric, F as metricOf, H as percentileMap, J as qualifierText, M as isQualified, T as columnSet, X as standing, Y as sortRows, a as DESK_KEYS, b as TAB_LABEL, g as QUICK_VIEWS, h as QUALIFY, k as fmtStat, n as COLUMN_SETS, t as CHART_KEYS, u as METRICS, v as SOURCE_LABEL, y as STAT_TABS } from "./player-leaders-Bx0wlIff.mjs";
import { Ft as CONFS, Ht as cn, I as TeamMark, Jt as teamLogoSrc, Kt as inConf, Lt as PageHead, Rt as Panel, b as Route$12, qt as parseConf } from "./router-BmVp9ZdI.mjs";
import { t as FbsLandscape } from "./fbs-landscape--8h4Xm54.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/stats-DkUW9IyH.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var UP = "var(--color-up)";
var DOWN = "var(--color-down)";
var fmtInt = (x) => x.toLocaleString("en-US");
var fmtSigned = (x, d = 3) => x == null ? "—" : `${x > 0 ? "+" : ""}${x.toFixed(d)}`;
var gameDate = (iso) => new Intl.DateTimeFormat("en-US", {
	timeZone: "America/Chicago",
	weekday: "short",
	month: "short",
	day: "numeric"
}).format(new Date(iso));
var where = (g) => g.ha === "A" ? "at" : "vs";
/** Change in a metric, colored by whether it helped (green) or hurt (red). */
function Delta({ k, before, after }) {
	if (before == null || after == null) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "text-faint",
		children: "—"
	});
	const m = deskMetric(k);
	const d = after - before;
	const eps = .5 * 10 ** -m.d;
	if (Math.abs(d) < eps) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "text-muted",
		children: "no change"
	});
	const good = m.hi ? d > 0 : d < 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "tabular font-medium",
		style: { color: good ? UP : DOWN },
		children: [d > 0 ? "+" : "−", Math.abs(d).toFixed(m.d)]
	});
}
function RankMove({ s }) {
	const a = s.after;
	const b = s.before;
	if (!a) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "text-faint",
		children: "—"
	});
	const moved = b ? b.rank - a.rank : 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "inline-flex flex-col items-end whitespace-nowrap leading-tight",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "tabular",
			children: [b ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "text-muted",
				children: [b.rank, "→"]
			}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-medium",
				children: a.rank
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "text-[11px] tabular text-faint",
			children: [
				"of ",
				a.n,
				b ? moved !== 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					style: { color: moved > 0 ? UP : DOWN },
					children: [" ", moved > 0 ? `▲${moved}` : `▼${-moved}`]
				}) : " · same" : null
			]
		})]
	});
}
function QbDesk({ desk, onPick, pending }) {
	const { qb, last, line, values, pools, games, options } = desk;
	const byConf = (0, import_react.useMemo)(() => {
		const m = /* @__PURE__ */ new Map();
		for (const o of options) {
			const c = o.conference || "Other";
			(m.get(c) ?? m.set(c, []).get(c)).push(o);
		}
		return [...m.entries()].sort((a, b) => a[0].localeCompare(b[0]));
	}, [options]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
		className: cn("mb-6 transition-opacity", pending && "opacity-60"),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-[11px] uppercase tracking-[0.16em] text-faint",
							children: "HASHMARK QB Desk"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "mt-1 flex items-center gap-2 font-display text-2xl leading-tight",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeamMark, {
								slug: qb.slug,
								color: qb.color,
								logoSize: 22
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "min-w-0 truncate",
								children: qb.name
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-sm text-muted",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/teams/$slug",
									params: { slug: qb.slug },
									className: "underline decoration-faint underline-offset-4 hover:text-fg",
									children: qb.team
								}),
								qb.conference ? ` · ${qb.conference}` : "",
								" · season through ",
								desk.asOf
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "flex w-full flex-col gap-1 text-xs text-muted sm:w-72",
					children: ["Pick a qualified QB", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						value: qb.key,
						onChange: (e) => onPick(e.target.value),
						className: "h-12 w-full rounded-xl bg-raised px-3 text-sm text-fg",
						"aria-label": "Pick a QB for the QB Desk",
						children: byConf.map(([c, list]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("optgroup", {
							label: c,
							children: list.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
								value: o.key,
								children: [
									o.name,
									" · ",
									o.team
								]
							}, o.key))
						}, c))
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-5 grid grid-cols-1 gap-4 lg:grid-cols-5 [&>*]:min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "rounded-xl bg-inset p-4 lg:col-span-2",
					children: last ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs uppercase tracking-wide text-muted",
							children: [
								"Last game · Week ",
								last.w,
								" · ",
								gameDate(last.date)
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 font-display text-lg leading-snug",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									style: { color: last.result === "W" ? UP : last.result === "L" ? DOWN : void 0 },
									children: last.result
								}),
								" ",
								last.pf,
								"–",
								last.pa,
								" ",
								where(last),
								" ",
								last.opp_name
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
							className: "mt-3 grid grid-cols-3 gap-2 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
									label: "C/ATT",
									value: `${last.c}/${last.a}`
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
									label: "Pass yds",
									value: fmtInt(last.y)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
									label: "TD / INT",
									value: `${last.td} / ${last.i}`
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
									label: "Y/A",
									value: last.a ? (last.y / last.a).toFixed(1) : "—"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
									label: "Rush",
									value: last.car ? `${last.car}–${last.ry}${last.rtd ? `, ${last.rtd} TD` : ""}` : "0"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
									label: "EPA/play",
									value: fmtSigned(last.ea),
									tone: last.ea
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 text-xs text-muted",
							children: [
								"EPA per pass play this game: ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "tabular text-fg/90",
									children: fmtSigned(last.ep)
								}),
								last.gameKey ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									" ",
									"·",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/games/$key",
										params: { key: last.gameKey },
										className: "underline decoration-faint underline-offset-4 hover:text-fg",
										children: "Game page"
									})
								] }) : null
							]
						})
					] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "No game log for this QB yet."
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl bg-inset p-4 lg:col-span-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs uppercase tracking-wide text-muted",
							children: ["Season before vs after ", last ? `Week ${last.w}` : "the last game"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-xs text-muted",
							children: [
								line.before ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									"Before: ",
									line.before.cmp,
									"/",
									line.before.att,
									", ",
									fmtInt(line.before.yds),
									" yds, ",
									line.before.td,
									" TD, ",
									line.before.int,
									" INT · After:",
									" "
								] }) : null,
								line.before ? "" : "Season: ",
								line.after.cmp,
								"/",
								line.after.att,
								", ",
								fmtInt(line.after.yds),
								" yds, ",
								line.after.td,
								" TD, ",
								line.after.int,
								" INT"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "mt-2 w-full text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "text-[11px] uppercase tracking-wide text-muted",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-1.5 text-left font-medium",
										children: "Stat"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-1.5 pl-3 text-right font-medium",
										children: "Before"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-1.5 pl-3 text-right font-medium",
										children: "After"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-1.5 pl-3 text-right font-medium",
										children: "Change"
									})
								]
							}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: DESK_KEYS.map((k) => {
								const m = deskMetric(k);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "border-t border-line",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
											className: "py-1.5 pr-2",
											title: m.def,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "hidden sm:inline",
												children: m.l
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "sm:hidden",
												children: m.s
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-1.5 pl-3 text-right tabular text-muted",
											children: fmtStat(m, values.before?.[k])
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-1.5 pl-3 text-right font-medium tabular",
											children: fmtStat(m, values.after[k])
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-1.5 pl-2 text-right",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Delta, {
												k,
												before: values.before?.[k],
												after: values.after[k]
											})
										})
									]
								}, k);
							}) })]
						}),
						desk.epaBeforeNote ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-xs text-muted",
							children: desk.epaBeforeNote
						}) : null
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 rounded-xl bg-inset p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs uppercase tracking-wide text-muted",
						children: ["Rank among qualified QBs, before → after ", last ? `Week ${last.w}` : "the last game"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2 overflow-x-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "w-full text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "text-[11px] uppercase tracking-wide text-muted",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-1.5 text-left font-medium",
									children: "Stat"
								}), pools.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-1.5 pl-3 text-right font-medium",
									children: p.label
								}, p.label))]
							}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: DESK_KEYS.map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "border-t border-line",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
									className: "py-1.5 pr-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "hidden sm:inline",
										children: deskMetric(k).l
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "sm:hidden",
										children: deskMetric(k).s
									})]
								}), pools.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-1.5 pl-3 text-right",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RankMove, { s: p.ranks[k] })
								}, p.label))]
							}, k)) })]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 text-xs text-muted",
						children: ["1 = best. Qualified = 10+ pass attempts per team game. Other QBs stay at their current numbers, so the move shows what this one game did.", pools.some((p) => p.label === "P4") ? " P4 = SEC, Big Ten, Big 12 and ACC." : ""]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2 [&>*]:min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfChart, { desk }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GameChart, {
					games,
					name: qb.name
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GameLog, { games }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
				className: "mt-4 rounded-xl bg-inset p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", {
					className: "flex min-h-10 cursor-pointer list-none items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-medium",
						children: "How to read EPA"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm text-muted",
						children: "Show"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-2 space-y-2 text-sm leading-relaxed text-muted",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-fg",
							children: "EPA (expected points added)."
						}), " Before every snap, the down, distance and field position say how many points an average offense would expect to score on that drive. EPA is how much one play moved that number. A long completion on third down adds expected points; a sack or an interception takes them away."] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-fg",
								children: "EPA per play"
							}),
							" is the average over a QB's plays. ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-fg",
								children: "0.000 is an average play"
							}),
							" in the same down, distance and field spot. Above zero is better than average, below zero is worse. Because it is an average, it is the fair way to compare QBs with different workloads. The season number on this desk is per pass play (dropback); the game chart can show all plays or passes only."
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-fg",
							children: "Total EPA"
						}), " adds up every pass and run all season. It grows with volume, so a busy average QB can out-total an efficient backup. Zero means break-even with an average QB. It can go negative, which means his plays cost his team points compared with an average play. It does not mean the team would be better with no QB: zero is an average QB, not an empty field."] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"Player EPA is raw, not adjusted for opponents. Source: CollegeFootballData play-by-play. Counting stats come from the official box (cfbstats); the before line is the season total minus this game's box line. Season through ",
							desk.asOf,
							";",
							" ",
							desk.epaBeforeNote ? `the before EPA is blank for this QB.` : `the before EPA comes from our ${desk.beforeAsOf} stats build, the newest saved build that is exactly this QB's season before this game.`
						] })
					]
				})]
			})
		]
	});
}
function Stat({ label, value, tone }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-w-0 rounded-lg bg-surface px-2 py-1.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
			className: "truncate text-[10px] uppercase tracking-wide text-muted",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
			className: "tabular font-medium",
			style: tone == null ? void 0 : { color: tone > 0 ? UP : tone < 0 ? DOWN : void 0 },
			children: value
		})]
	});
}
/** Conference QBs on one stat, best first. EPA stats are drawn from zero (an average play). */
function ConfChart({ desk }) {
	const [k, setK] = (0, import_react.useState)("epa");
	const m = deskMetric(k);
	const rows = desk.conf.rows.filter((r) => r.v[k] != null).sort((a, b) => b.v[k] - a.v[k]);
	const vals = rows.map((r) => r.v[k]);
	const zeroBased = k === "epa" || k === "tepa";
	const lo = zeroBased ? Math.min(0, ...vals) : Math.min(...vals);
	const span = (zeroBased ? Math.max(0, ...vals) : Math.max(...vals)) - lo || 1;
	const base = zeroBased ? 0 : lo;
	const pos = (x) => 100 * (x - lo) / span;
	const avg = vals.length ? vals.reduce((s, x) => s + x, 0) / vals.length : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl bg-inset p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs uppercase tracking-wide text-muted",
					children: [
						desk.conf.label,
						" QBs · ",
						m.l
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					role: "group",
					"aria-label": "Chart stat",
					className: "inline-flex rounded-lg bg-surface p-1",
					children: CHART_KEYS.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-pressed": k === c,
						onClick: () => setK(c),
						className: cn("min-h-9 rounded-md px-2.5 text-xs transition-colors", k === c ? "bg-raised text-fg" : "text-muted hover:text-fg"),
						children: deskMetric(c).s
					}, c))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "mt-3 space-y-1.5",
				children: rows.map((r, i) => {
					const v = r.v[k];
					const me = r.key === desk.qb.key;
					const a = pos(Math.min(v, base));
					const b = pos(Math.max(v, base));
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: cn("grid grid-cols-[1.25rem_minmax(0,7.5rem)_minmax(0,1fr)_3.75rem] items-center gap-x-2 text-xs", me && "font-semibold"),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-right tabular text-faint",
								children: i + 1
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: cn("truncate", me ? "text-fg" : "text-fg/80"),
								title: `${r.name} · ${r.team}`,
								children: r.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "relative h-3.5 rounded-sm bg-surface",
								children: [zeroBased ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "absolute inset-y-0 w-px bg-faint/60",
									style: { left: `${pos(0)}%` },
									"aria-hidden": true
								}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "absolute inset-y-0.5 rounded-sm",
									style: {
										left: `${a}%`,
										width: `${Math.max(1, b - a)}%`,
										background: me ? "var(--color-accent)" : zeroBased ? v >= 0 ? UP : DOWN : "var(--color-faint)",
										opacity: me ? 1 : .55
									}
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-right tabular",
								children: fmtStat(m, v)
							})
						]
					}, r.key);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 text-xs text-muted",
				children: [
					"Qualified ",
					desk.conf.label,
					" QBs (",
					rows.length,
					").",
					" ",
					zeroBased ? "Bars start at zero, an average play: right of the line is above average, left is below." : "Bars start at the lowest value shown.",
					avg != null ? ` Group average ${fmtStat(m, avg)}.` : "",
					" Highlighted: ",
					desk.qb.name,
					"."
				]
			})
		]
	});
}
/** EPA per play in each game, above or below zero (an average play). */
function GameChart({ games, name }) {
	const [kind, setKind] = (0, import_react.useState)("ea");
	const vals = games.map((g) => g[kind]).filter((x) => x != null);
	const ext = Math.max(.25, ...vals.map((x) => Math.abs(x)));
	const H = 72;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl bg-inset p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs uppercase tracking-wide text-muted",
					children: "Game by game · EPA per play"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					role: "group",
					"aria-label": "Plays",
					className: "inline-flex rounded-lg bg-surface p-1",
					children: [["ea", "All plays"], ["ep", "Passes"]].map(([k, l]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-pressed": kind === k,
						onClick: () => setKind(k),
						className: cn("min-h-9 rounded-md px-2.5 text-xs transition-colors", kind === k ? "bg-raised text-fg" : "text-muted hover:text-fg"),
						children: l
					}, k))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3 flex items-stretch gap-1",
				role: "img",
				"aria-label": `${name}: EPA per play by game`,
				children: games.map((g) => {
					const v = g[kind];
					const h = v == null ? 0 : Math.max(2, Math.abs(v) / ext * H);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex min-w-0 flex-1 flex-col items-center",
						title: `Week ${g.w} ${where(g)} ${g.opp_name}: ${fmtSigned(v)}`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex w-full flex-col items-center justify-end",
								style: { height: 86 },
								children: v != null && v >= 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden text-[10px] tabular text-muted sm:block",
									children: fmtSigned(v, 2)
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-full max-w-7 rounded-t-sm",
									style: {
										height: h,
										background: UP
									}
								})] }) : null
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-px w-full bg-faint/70" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex w-full flex-col items-center justify-start",
								style: { height: 86 },
								children: v != null && v < 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-full max-w-7 rounded-b-sm",
									style: {
										height: h,
										background: DOWN
									}
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden text-[10px] tabular text-muted sm:block",
									children: fmtSigned(v, 2)
								})] }) : null
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "mt-1 text-[10px] tabular text-faint",
								children: ["W", g.w]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "w-full truncate text-center text-[10px] text-muted",
								children: g.oppShort
							})
						]
					}, g.gid);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 text-xs text-muted",
				children: [
					"The line is zero, an average play. Green is above average, red below. ",
					vals.length < games.length ? "Blank: no play-by-play EPA for that game. " : "",
					"Source: CollegeFootballData."
				]
			})
		]
	});
}
function GameLog({ games }) {
	if (!games.length) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-4 overflow-x-auto rounded-xl bg-inset",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
			className: "w-full min-w-[40rem] text-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
				className: "text-[11px] uppercase tracking-wide text-muted",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						className: "px-3 py-2 text-left font-medium",
						children: "Wk"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						className: "px-3 py-2 text-left font-medium",
						children: "Opponent"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						className: "px-3 py-2 text-left font-medium",
						children: "Result"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						className: "px-3 py-2 text-right font-medium",
						children: "C/ATT"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						className: "px-3 py-2 text-right font-medium",
						children: "Yds"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						className: "px-3 py-2 text-right font-medium",
						children: "TD"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						className: "px-3 py-2 text-right font-medium",
						children: "INT"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						className: "px-3 py-2 text-right font-medium",
						children: "Rush"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						className: "px-3 py-2 text-right font-medium",
						children: "EPA/play"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						className: "px-3 py-2 text-right font-medium",
						children: "Pass EPA"
					})
				]
			}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: [...games].reverse().map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
				className: "border-t border-line",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "px-3 py-2 tabular text-muted",
						children: g.w
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
						className: "whitespace-nowrap px-3 py-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-muted",
							children: [where(g), " "]
						}), g.gameKey ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/games/$key",
							params: { key: g.gameKey },
							className: "underline decoration-faint underline-offset-4 hover:text-fg",
							children: g.opp_name
						}) : g.opp_name]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
						className: "whitespace-nowrap px-3 py-2 tabular",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								style: { color: g.result === "W" ? UP : g.result === "L" ? DOWN : void 0 },
								children: g.result
							}),
							" ",
							g.pf,
							"–",
							g.pa
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
						className: "px-3 py-2 text-right tabular",
						children: [
							g.c,
							"/",
							g.a
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "px-3 py-2 text-right tabular",
						children: fmtInt(g.y)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "px-3 py-2 text-right tabular",
						children: g.td
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "px-3 py-2 text-right tabular",
						children: g.i
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "whitespace-nowrap px-3 py-2 text-right tabular",
						children: g.car ? `${g.car}–${g.ry}` : "0"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "px-3 py-2 text-right tabular",
						style: { color: g.ea == null ? void 0 : g.ea > 0 ? UP : g.ea < 0 ? DOWN : void 0 },
						children: fmtSigned(g.ea)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "px-3 py-2 text-right tabular text-muted",
						children: fmtSigned(g.ep)
					})
				]
			}, g.gid)) })]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "border-t border-line px-3 py-2 text-xs text-muted",
			children: "Game lines: CollegeFootballData box scores (can differ from the official season box by a play or two). EPA per play: CollegeFootballData play-by-play."
		})]
	});
}
/** Client-only file downloads: CSV from rows, PNG from an on-page SVG chart. */
function save(blob, filename) {
	const url = URL.createObjectURL(blob);
	const a = document.createElement("a");
	a.href = url;
	a.download = filename;
	document.body.appendChild(a);
	a.click();
	a.remove();
	setTimeout(() => URL.revokeObjectURL(url), 1e3);
}
var csvCell = (v) => {
	if (v == null) return "";
	const s = String(v);
	return /[",\n]/.test(s) ? `"${s.replace(/"/g, "\"\"")}"` : s;
};
function toCsv(header, rows) {
	return [header, ...rows].map((r) => r.map(csvCell).join(",")).join("\n") + "\n";
}
function downloadCsv(filename, header, rows) {
	save(new Blob([`\uFEFF${toCsv(header, rows)}`], { type: "text/csv;charset=utf-8" }), filename);
}
var STYLE_PROPS = [
	"fill",
	"stroke",
	"stroke-width",
	"stroke-dasharray",
	"opacity",
	"font-size",
	"font-family",
	"font-weight",
	"paint-order",
	"filter"
];
async function toDataUrl(src) {
	try {
		const res = await fetch(src);
		if (!res.ok) return null;
		const blob = await res.blob();
		return await new Promise((resolve) => {
			const r = new FileReader();
			r.onload = () => resolve(typeof r.result === "string" ? r.result : null);
			r.onerror = () => resolve(null);
			r.readAsDataURL(blob);
		});
	} catch {
		return null;
	}
}
/**
* Renders an on-page SVG to a PNG at 2x, with computed colors and fonts inlined (CSS variables do
* not resolve outside the page) and same-origin logos embedded as data URLs. Adds a title strip and
* a source footer so the image stands on its own.
*/
async function downloadSvgPng(svg, filename, opts) {
	const w = svg.viewBox.baseVal?.width || svg.clientWidth;
	const h = svg.viewBox.baseVal?.height || svg.clientHeight;
	const clone = svg.cloneNode(true);
	const src = [svg, ...svg.querySelectorAll("*")];
	const dst = [clone, ...clone.querySelectorAll("*")];
	src.forEach((el, i) => {
		const cs = getComputedStyle(el);
		const d = dst[i];
		for (const p of STYLE_PROPS) {
			const v = cs.getPropertyValue(p);
			if (v) d.style.setProperty(p, v);
		}
	});
	await Promise.all([...clone.querySelectorAll("image")].map(async (img) => {
		const href = img.getAttribute("href");
		const data = href ? await toDataUrl(href) : null;
		if (data) img.setAttribute("href", data);
		else img.remove();
	}));
	clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
	clone.setAttribute("width", String(w));
	clone.setAttribute("height", String(h));
	const xml = new XMLSerializer().serializeToString(clone);
	const img = new Image();
	const url = URL.createObjectURL(new Blob([xml], { type: "image/svg+xml;charset=utf-8" }));
	await new Promise((resolve, reject) => {
		img.onload = () => resolve();
		img.onerror = () => reject(/* @__PURE__ */ new Error("chart render failed"));
		img.src = url;
	});
	const root = getComputedStyle(document.documentElement);
	const bg = root.getPropertyValue("--color-surface").trim() || "#16171a";
	const fg = root.getPropertyValue("--color-fg").trim() || "#f2f1ec";
	const muted = root.getPropertyValue("--color-muted").trim() || "#a3a29c";
	const font = getComputedStyle(document.body).fontFamily;
	const pad = 20, top = 44, bottom = 30, scale = 2;
	const canvas = document.createElement("canvas");
	canvas.width = (w + 40) * scale;
	canvas.height = (h + top + bottom) * scale;
	const ctx = canvas.getContext("2d");
	if (!ctx) throw new Error("no canvas");
	ctx.scale(scale, scale);
	ctx.fillStyle = bg;
	ctx.fillRect(0, 0, w + 40, h + top + bottom);
	ctx.fillStyle = fg;
	ctx.font = `600 16px ${font}`;
	ctx.fillText(opts.title, pad, 28);
	ctx.drawImage(img, pad, top, w, h);
	ctx.fillStyle = muted;
	ctx.font = `11px ${font}`;
	ctx.fillText(opts.footer, pad, h + top + 20);
	ctx.textAlign = "right";
	ctx.fillText("hashmarkcfb.com", w + pad, h + top + 20);
	URL.revokeObjectURL(url);
	const blob = await new Promise((r) => canvas.toBlob(r, "image/png"));
	if (!blob) throw new Error("png encode failed");
	save(blob, filename);
}
/** Rough text width for 11–12px UI sans (good enough to keep labels apart). */
var textW = (t, size = 12) => t.length * size * .58;
var hits = (a, b) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
/**
* Greedy label placement for the labeled (compared) points: try right, left, above, below the
* point, then step further out vertically, keeping each label inside the plot and off every
* other label, the fixed chart text, and the other ringed points. Moved labels get a leader line.
*/
function placeLabels(pts, reserved, plot) {
	const taken = [...reserved, ...pts.map((p) => ({
		x: p.cx - 13,
		y: p.cy - 13,
		w: 26,
		h: 26
	}))];
	const out = [];
	for (const p of pts) {
		const w = textW(p.text), h = 14;
		const cands = [];
		for (const dy of [
			0,
			-18,
			18,
			-32,
			32,
			-46,
			46,
			-60,
			60
		]) {
			const moved = dy !== 0;
			cands.push({
				x: p.cx + 16,
				y: p.cy + 4 + dy,
				anchor: "start",
				moved
			});
			cands.push({
				x: p.cx - 16,
				y: p.cy + 4 + dy,
				anchor: "end",
				moved
			});
		}
		const box = (c) => ({
			x: c.anchor === "start" ? c.x : c.x - w,
			y: c.y - 11,
			w,
			h
		});
		const inside = (b) => b.x >= plot.x0 - 40 && b.x + b.w <= plot.x1 + 8 && b.y >= plot.y0 - 4 && b.y + b.h <= plot.y1 + 4;
		const own = (b) => taken.filter((t) => !(t.w === 26 && t.x === p.cx - 13 && t.y === p.cy - 13)).some((t) => hits(b, t));
		const pick = cands.find((c) => inside(box(c)) && !own(box(c))) ?? cands.find((c) => inside(box(c))) ?? cands[0];
		taken.push(box(pick));
		out.push({
			...p,
			...pick
		});
	}
	return out;
}
var label = (tab, r) => tab === "teams" ? r.name : `${r.name} (${r.team})`;
/**
* Cell background by percentile (100 = best): up-tone above the median, down-tone below,
* strength grows toward the extremes; the middle third stays unshaded.
*/
function cellTint(p) {
	if (p == null) return void 0;
	const d = (p - 50) / 50;
	if (Math.abs(d) < .34) return void 0;
	const a = Math.round(7 + (Math.abs(d) - .34) * 30);
	return { background: `color-mix(in srgb, var(--color-${d > 0 ? "up" : "down"}) ${a}%, transparent)` };
}
function MetricSelect({ tab, value, onChange, id, labelText }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		htmlFor: id,
		className: "flex min-w-0 flex-1 flex-col gap-1 text-xs text-muted",
		children: [labelText, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
			id,
			value,
			onChange: (e) => onChange(e.target.value),
			className: "h-11 w-full rounded-lg bg-raised px-2 text-sm text-fg",
			children: COLUMN_SETS[tab].slice(1).map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("optgroup", {
				label: s.label,
				children: s.cols.map((k) => {
					const m = metricOf(tab, k);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: k,
						children: m.l
					}, k);
				})
			}, s.key))
		})]
	});
}
/** Top 10 bars for the sorted metric inside the current conference filter. */
function StatsLeaders({ tab, rows, metric }) {
	const top = sortRows(rows, metric).filter((r) => r.v[metric.k] != null).slice(0, 10);
	const all = rows.map((r) => r.v[metric.k]).filter((x) => x != null);
	const worst = all.length ? metric.hi ? Math.min(...all) : Math.max(...all) : 0;
	const best = top[0]?.v[metric.k] ?? 0;
	const span = Math.abs(best - worst) || 1;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
		className: "h-full",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
				className: "font-display text-lg",
				children: ["Top 10 · ", metric.l]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mb-4 text-xs text-muted",
				children: [
					"Follows the table sort. ",
					metric.hi ? "Higher is better." : "Lower is better.",
					" Bars start at the worst value in view."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "space-y-2.5",
				children: top.map((r, i) => {
					const v = r.v[metric.k];
					const w = Math.max(3, 100 * Math.abs(v - worst) / span);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "grid grid-cols-[1.25rem_minmax(0,1fr)_4rem] items-center gap-x-2 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-right tabular text-faint",
								children: i + 1
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex min-w-0 items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeamMark, {
									slug: r.slug,
									color: r.color,
									logoSize: 16
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "truncate",
									title: label(tab, r),
									children: [r.name, tab !== "teams" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs text-muted",
										children: [" · ", r.team]
									}) : null]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-right font-medium tabular",
								children: fmtStat(metric, v)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "col-span-2 mt-1 h-1.5 rounded-full bg-raised",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block h-1.5 rounded-full",
									style: {
										width: `${w}%`,
										background: r.color
									}
								})
							})
						]
					}, r.id);
				})
			})
		]
	});
}
var SCATTER_DEFAULTS = {
	teams: ["epa", "oepa"],
	qb: ["use", "epa"],
	rush: ["att", "epa"],
	rec: ["use", "epa"],
	def: ["tfl", "pbu"]
};
/** SVG scatter: any two metrics, better is always up/right, average lines, compared rows labeled. */
function StatsScatter({ tab, rows, picks, asOf, scope }) {
	const svgRef = (0, import_react.useRef)(null);
	const [saving, setSaving] = (0, import_react.useState)(false);
	const [xk, setX] = (0, import_react.useState)(SCATTER_DEFAULTS[tab][0]);
	const [yk, setY] = (0, import_react.useState)(SCATTER_DEFAULTS[tab][1]);
	const [hover, setHover] = (0, import_react.useState)(null);
	const xm = metricOf(tab, xk);
	const ym = metricOf(tab, yk);
	const pts = rows.filter((r) => r.v[xk] != null && r.v[yk] != null);
	const box = (0, import_react.useRef)(null);
	const [W, setW] = (0, import_react.useState)(640);
	(0, import_react.useEffect)(() => {
		const el = box.current;
		if (!el) return;
		const ro = new ResizeObserver(([e]) => setW(Math.max(300, Math.round(e.contentRect.width))));
		ro.observe(el);
		return () => ro.disconnect();
	}, []);
	const H = Math.round(Math.min(460, Math.max(300, W * .72))), PL = 52, PR = 12, PT = 18, PB = 44;
	const ext = (k) => {
		const v = pts.map((r) => r.v[k]);
		const lo = Math.min(...v), hi = Math.max(...v);
		const pad = (hi - lo) * .06 || 1;
		return [lo - pad, hi + pad];
	};
	const [x0, x1] = pts.length ? ext(xk) : [0, 1];
	const [y0, y1] = pts.length ? ext(yk) : [0, 1];
	const fx = (v) => (v - x0) / (x1 - x0);
	const fy = (v) => (v - y0) / (y1 - y0);
	const sx = (v) => PL + (xm.hi ? fx(v) : 1 - fx(v)) * (W - PL - PR);
	const sy = (v) => PT + (ym.hi ? 1 - fy(v) : fy(v)) * (H - PT - PB);
	const ticks = (a, b) => [
		.1,
		.3,
		.5,
		.7,
		.9
	].map((t) => a + t * (b - a));
	const mean = (k) => pts.length ? pts.reduce((s, r) => s + r.v[k], 0) / pts.length : 0;
	const mx = mean(xk), my = mean(yk);
	const logos = tab === "teams";
	const picked = pts.filter((r) => picks.includes(r.id));
	const tip = hover ? {
		x: sx(hover.v[xk]),
		y: sy(hover.v[yk])
	} : null;
	const reserved = [
		{
			x: W - PR - 4 - 96,
			y: PT,
			w: 96,
			h: 16
		},
		{
			x: 56,
			y: H - PB - 18,
			w: 96,
			h: 16
		},
		{
			x: PL,
			y: 0,
			w: textW(`↑ ${ym.l}`, 12),
			h: PT
		}
	];
	const labels = placeLabels(picked.map((r) => ({
		id: r.id,
		text: r.name,
		cx: sx(r.v[xk]),
		cy: sy(r.v[yk])
	})), reserved, {
		x0: PL,
		x1: W - PR,
		y0: PT,
		y1: H - PB
	});
	async function savePng() {
		if (!svgRef.current) return;
		setSaving(true);
		try {
			await downloadSvgPng(svgRef.current, `hashmark-${tab}-${xk}-vs-${yk}.png`, {
				title: `${ym.l} vs ${xm.l} · ${TAB_LABEL[tab]} · ${scope}`,
				footer: `2026 through ${asOf} · box: cfbstats · EPA: CFBD · up/right = better`
			});
		} finally {
			setSaving(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-start justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-lg",
				children: "Chart builder"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: savePng,
				disabled: saving || pts.length === 0,
				className: "inline-flex h-10 shrink-0 items-center gap-1.5 rounded-lg bg-raised px-3 text-sm text-fg hover:bg-border disabled:opacity-50",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
					className: "h-4 w-4",
					"aria-hidden": true
				}), saving ? "Saving…" : "PNG"]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mb-3 text-xs text-muted",
			children: "Pick any two stats. Axes are oriented so up and to the right is always better; dashed lines are the average in view. Rows in Compare are labeled."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-3 flex flex-col gap-3 sm:flex-row",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetricSelect, {
				id: "sc-x",
				labelText: "Across (x)",
				tab,
				value: xk,
				onChange: setX
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetricSelect, {
				id: "sc-y",
				labelText: "Up (y)",
				tab,
				value: yk,
				onChange: setY
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative",
			ref: box,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
				ref: svgRef,
				viewBox: `0 0 ${W} ${H}`,
				width: W,
				height: H,
				className: "block h-auto w-full select-none",
				role: "img",
				"aria-label": `${ym.l} against ${xm.l}`,
				onMouseLeave: () => setHover(null),
				children: [
					ticks(x0, x1).map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
						x1: sx(t),
						x2: sx(t),
						y1: PT,
						y2: H - PB,
						stroke: "var(--color-line)"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
						x: sx(t),
						y: H - PB + 16,
						textAnchor: "middle",
						fill: "var(--color-muted)",
						fontSize: "11",
						children: fmtStat(xm, t)
					})] }, `x${t}`)),
					ticks(y0, y1).map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
						x1: PL,
						x2: W - PR,
						y1: sy(t),
						y2: sy(t),
						stroke: "var(--color-line)"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
						x: 46,
						y: sy(t) + 4,
						textAnchor: "end",
						fill: "var(--color-muted)",
						fontSize: "11",
						children: fmtStat(ym, t)
					})] }, `y${t}`)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
						x1: sx(mx),
						x2: sx(mx),
						y1: PT,
						y2: H - PB,
						stroke: "var(--color-faint)",
						strokeDasharray: "4 4"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
						x1: PL,
						x2: W - PR,
						y1: sy(my),
						y2: sy(my),
						stroke: "var(--color-faint)",
						strokeDasharray: "4 4"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
						x: W - PR - 4,
						y: 30,
						textAnchor: "end",
						fill: "var(--color-up)",
						fontSize: "11",
						children: "Better on both ↗"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
						x: 56,
						y: H - PB - 6,
						fill: "var(--color-down)",
						fontSize: "11",
						children: "↙ Worse on both"
					}),
					pts.map((r) => {
						const cx = sx(r.v[xk]), cy = sy(r.v[yk]);
						const src = logos ? teamLogoSrc(r.slug) : null;
						const on = hover?.id === r.id || picks.includes(r.id);
						const dim = picks.length > 0 && !on;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
							onMouseEnter: () => setHover(r),
							opacity: dim ? .55 : 1,
							style: { cursor: "pointer" },
							children: [src ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("image", {
								href: src,
								style: { filter: "drop-shadow(0 0 1px rgba(242,241,236,0.75))" },
								x: cx - (on ? 11 : 8),
								y: cy - (on ? 11 : 8),
								width: on ? 22 : 16,
								height: on ? 22 : 16
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
								cx,
								cy,
								r: on ? 6.5 : 4.5,
								fill: r.color,
								stroke: "var(--color-bg)",
								strokeWidth: "1"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
								cx,
								cy,
								r: 11,
								fill: "transparent",
								onClick: () => setHover(r)
							})]
						}, r.id);
					}),
					labels.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
						pointerEvents: "none",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
								cx: l.cx,
								cy: l.cy,
								r: 13,
								fill: "none",
								stroke: "var(--color-fg)",
								strokeWidth: "1.5"
							}),
							l.moved ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
								x1: l.cx,
								y1: l.cy,
								x2: l.anchor === "start" ? l.x - 2 : l.x + 2,
								y2: l.y - 4,
								stroke: "var(--color-muted)",
								strokeWidth: "1"
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
								x: l.x,
								y: l.y,
								textAnchor: l.anchor,
								fill: "var(--color-fg)",
								fontSize: "12",
								fontWeight: "600",
								paintOrder: "stroke",
								stroke: "var(--color-surface)",
								strokeWidth: "3",
								children: l.text
							})
						]
					}, `l-${l.id}`)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("text", {
						x: W - PR,
						y: H - 6,
						textAnchor: "end",
						fill: "var(--color-fg)",
						fontSize: "12",
						children: [xm.l, " →"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("text", {
						x: PL,
						y: 14,
						fill: "var(--color-fg)",
						fontSize: "12",
						children: ["↑ ", ym.l]
					})
				]
			}), hover && tip ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pointer-events-none absolute z-10 w-56 rounded-lg border border-border bg-raised p-2.5 text-xs shadow-xl",
				style: {
					left: Math.max(0, Math.min(tip.x - 112, W - 224)),
					top: Math.max(tip.y - 84, 0)
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-1 flex items-center gap-1.5 font-medium",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "h-2.5 w-2.5 rounded-full",
							style: { background: hover.color }
						}), label(tab, hover)]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-muted",
						children: [
							xm.s,
							": ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-fg tabular",
								children: fmtStat(xm, hover.v[xk])
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-muted",
						children: [
							ym.s,
							": ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-fg tabular",
								children: fmtStat(ym, hover.v[yk])
							})
						]
					})
				]
			}) : null]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-2 text-xs text-muted",
			children: [
				pts.length,
				" plotted",
				xm.hi && ym.hi ? "" : " · lower-is-better axes are flipped",
				". Hover or tap a ",
				logos ? "logo" : "dot",
				" for values."
			]
		})
	] });
}
/** 1–2 picks side by side everywhere; 3–4 picks wrap to two columns on phones. */
var gridCols = (n) => n <= 1 ? "grid-cols-1" : n === 2 ? "grid-cols-2" : n === 3 ? "grid-cols-2 sm:grid-cols-3" : "grid-cols-2 sm:grid-cols-4";
/** Compare up to 4 rows: value, percentile and rank inside the current conference cohort. */
function StatsCompare({ tab, rows, cohort, conf, picks, setPicks, defaultSet }) {
	const [showAll, setShowAll] = (0, import_react.useState)(false);
	const [text, setText] = (0, import_react.useState)("");
	const chosen = picks.map((id) => rows.find((r) => r.id === id)).filter((r) => Boolean(r));
	const options = (0, import_react.useMemo)(() => [...rows].sort((a, b) => a.name.localeCompare(b.name)), [rows]);
	const set = columnSet(tab, defaultSet);
	const metrics = showAll ? METRICS[tab] : set.cols.map((k) => metricOf(tab, k));
	const cohortVals = (m, r) => cohort.some((c) => c.id === r.id) ? cohort.map((c) => c.v[m.k]) : [...cohort.map((c) => c.v[m.k]), r.v[m.k]];
	const tryAdd = (value) => {
		const hit = options.find((r) => label(tab, r).toLowerCase() === value.trim().toLowerCase());
		if (hit && !picks.includes(hit.id) && picks.length < 4) {
			setPicks([...picks, hit.id]);
			setText("");
		} else setText(value);
	};
	const n = chosen.length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "font-display text-lg",
			children: "Compare"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "text-xs text-muted",
			children: [
				"Up to 4. Add from the table (+) or search here. Bars and P = percentile within ",
				conf === "All" ? "all FBS" : conf,
				" ",
				tab === "teams" ? "teams" : "qualifiers",
				" (P100 = best)."
			]
		})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
			className: "w-full sm:w-72",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "sr-only",
					children: "Add to compare"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					list: `cmp-${tab}`,
					value: text,
					disabled: picks.length >= 4,
					onChange: (e) => tryAdd(e.target.value),
					placeholder: picks.length >= 4 ? "Compare is full: remove one" : `Add a ${tab === "teams" ? "team" : "player"}…`,
					className: "h-11 w-full rounded-lg bg-raised px-3 text-sm text-fg placeholder:text-faint disabled:opacity-60"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("datalist", {
					id: `cmp-${tab}`,
					children: options.filter((r) => !picks.includes(r.id)).map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: label(tab, r) }, r.id))
				})
			]
		})]
	}), n === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "rounded-lg bg-inset px-4 py-8 text-center text-sm text-muted",
		children: "Nothing picked yet. Use + on any row in the table above."
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "text-sm",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: cn("grid gap-2 border-b border-border pb-3", gridCols(n)),
				children: chosen.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex min-w-0 items-center gap-2 rounded-lg bg-raised py-1 pl-2 pr-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "h-6 w-1 shrink-0 rounded-full",
							style: { background: r.color }
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block truncate font-medium",
								children: r.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block truncate text-xs text-muted",
								children: tab === "teams" ? r.conference : `${r.pos} · ${r.team}`
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setPicks(picks.filter((p) => p !== r.id)),
							className: "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-muted hover:bg-border hover:text-fg",
							"aria-label": `Remove ${r.name}`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
						})
					]
				}, r.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "divide-y divide-line",
				children: metrics.map((m) => {
					const valid = chosen.map((r) => r.v[m.k]).filter((x) => x != null);
					const best = valid.length > 1 ? m.hi ? Math.max(...valid) : Math.min(...valid) : null;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "py-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-1.5 text-xs text-muted",
							title: m.def,
							children: [m.l, m.hi ? "" : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-faint",
								children: " · lower is better"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: cn("grid gap-x-3 gap-y-2", gridCols(n)),
							children: chosen.map((r) => {
								const v = r.v[m.k];
								const s = standing(m, v, cohortVals(m, r));
								const top = best != null && v === best;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-baseline justify-between gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "flex min-w-0 items-baseline gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "h-2 w-2 shrink-0 self-center rounded-full sm:hidden",
												style: { background: r.color },
												"aria-hidden": true
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: cn("tabular", top ? "font-semibold text-fg" : "text-fg/85"),
												children: fmtStat(m, v)
											})]
										}), s ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "whitespace-nowrap text-[11px] tabular text-muted",
											children: [
												"P",
												Math.round(s.p),
												" · #",
												s.rank
											]
										}) : null]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-1 h-1.5 rounded-full bg-raised",
										children: s ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "h-1.5 rounded-full",
											style: {
												width: `${Math.max(3, s.p)}%`,
												background: r.color
											}
										}) : null
									})]
								}, r.id);
							})
						})]
					}, m.k);
				})
			}),
			set.cols.length < METRICS[tab].length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => setShowAll(!showAll),
				className: "mt-3 inline-flex h-10 items-center rounded-lg bg-raised px-4 text-sm text-fg hover:bg-border",
				children: showAll ? `Show only ${set.label}` : `Show all ${METRICS[tab].length} stats`
			}) : null
		]
	})] });
}
var DEFAULT_SORT = {
	teams: "nepa",
	qb: "epa",
	rush: "yds",
	rec: "yds",
	def: "hp"
};
var PAGE = 25;
var NOUN = {
	teams: "teams",
	qb: "QBs",
	rush: "rushers",
	rec: "receivers",
	def: "defenders"
};
/** Link search with defaults dropped, matching validateSearch (no redirect on crawl). */
function statsSearch(tab, conf, group, sort, dir, qb) {
	return {
		tab: tab === "teams" ? void 0 : tab,
		conf: conf === "All" ? void 0 : conf,
		group: group && group !== COLUMN_SETS[tab][0].key ? group : void 0,
		sort: sort && sort !== DEFAULT_SORT[tab] ? sort : void 0,
		dir: dir === "worst" ? "worst" : void 0,
		qb: tab === "qb" && qb ? qb : void 0
	};
}
var DEFAULT_PICKS = {
	teams: [
		"texas-am",
		"georgia",
		"texas",
		"ohio-state"
	],
	qb: [
		"Marcel Reed",
		"Gunner Stockton",
		"Arch Manning",
		"Julian Sayin"
	],
	rush: [],
	rec: ["Jeremiah Smith"],
	def: []
};
function defaultPicks(tab, rows) {
	const ids = DEFAULT_PICKS[tab].map((k) => rows.find((r) => tab === "teams" ? r.slug === k : r.name === k)?.id).filter((x) => Boolean(x));
	for (const r of sortRows(rows, metricOf(tab, DEFAULT_SORT[tab]))) if (ids.length < 3 && !ids.includes(r.id)) ids.push(r.id);
	return ids;
}
function StatsPage() {
	const { meta, rows, desk, landscape } = Route$12.useLoaderData();
	const [deskPending, setDeskPending] = (0, import_react.useState)(false);
	const search = Route$12.useSearch();
	const navigate = useNavigate({ from: "/stats" });
	const tab = search.tab ?? "teams";
	const conf = search.conf ?? "All";
	const set = columnSet(tab, search.group);
	const sortMetric = metricOf(tab, search.sort ?? DEFAULT_SORT[tab]) ?? METRICS[tab][0];
	const dir = search.dir === "worst" ? "worst" : "best";
	const [query, setQuery] = (0, import_react.useState)("");
	const [showAll, setShowAll] = (0, import_react.useState)(false);
	const [allPlayers, setAllPlayers] = (0, import_react.useState)(false);
	const qual = QUALIFY[tab];
	const eligible = (0, import_react.useMemo)(() => qual && !allPlayers ? rows.filter((r) => isQualified(tab, r)) : rows, [
		rows,
		tab,
		qual,
		allPlayers
	]);
	const [picksByTab, setPicksByTab] = (0, import_react.useState)({});
	const picks = picksByTab[tab] ?? defaultPicks(tab, eligible);
	const setPicks = (next) => setPicksByTab((p) => ({
		...p,
		[tab]: next.slice(0, 4)
	}));
	const togglePick = (id) => setPicks(picks.includes(id) ? picks.filter((p) => p !== id) : [...picks, id]);
	const pool = (0, import_react.useMemo)(() => eligible.filter((r) => inConf(r.conference, conf)), [eligible, conf]);
	const sorted = (0, import_react.useMemo)(() => sortRows(pool, sortMetric, dir), [
		pool,
		sortMetric,
		dir
	]);
	const rankOf = (0, import_react.useMemo)(() => new Map(sortRows(pool, sortMetric).map((r, i) => [r.id, i + 1])), [pool, sortMetric]);
	const cols = set.cols.map((k) => metricOf(tab, k)).filter(Boolean);
	const pct = (0, import_react.useMemo)(() => new Map(cols.map((m) => [m.k, percentileMap(pool, m)])), [pool, cols]);
	const q = query.trim().toLowerCase();
	const matches = q ? sorted.filter((r) => r.name.toLowerCase().includes(q) || r.team.toLowerCase().includes(q)) : sorted;
	const shown = q || showAll ? matches : matches.slice(0, PAGE);
	const noun = NOUN[tab];
	const poolDef = tab === "teams" ? null : qualifierText(tab, allPlayers) ?? meta.pools[tab];
	const poolLabel = tab === "teams" ? `${pool.length} teams` : `${pool.length} ${noun}${poolDef ? ` (${poolDef})` : ""}`;
	const headRef = (0, import_react.useRef)(null);
	const tableWidth = `max(100%, ${20 + cols.length * 6.5 + 3}rem)`;
	function exportCsv() {
		const all = METRICS[tab];
		const header = [
			"rank",
			tab === "teams" ? "team" : "player",
			...tab === "teams" ? ["conference", "w_l"] : [
				"team",
				"pos",
				"conference",
				"g"
			],
			...all.map((m) => m.l)
		];
		const body = matches.map((r) => [
			r.v[sortMetric.k] == null ? "" : rankOf.get(r.id),
			r.name,
			...tab === "teams" ? [r.conference, r.wl] : [
				r.team,
				r.pos,
				r.conference,
				r.g
			],
			...all.map((m) => r.v[m.k] == null ? "" : Number(r.v[m.k].toFixed(m.d)))
		]);
		const scope = conf === "All" ? "fbs" : conf.toLowerCase().replace(/[^a-z0-9]+/g, "-");
		downloadCsv(`hashmark-stats-${tab}-${scope}-${meta.as_of}.csv`, header, body);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHead, {
			kicker: `2026 season · through ${meta.as_of}`,
			title: "Stats explorer",
			lede: "Team and player stats for every FBS program: play-by-play EPA (CollegeFootballData) next to the official box (cfbstats). Sort any column, filter by conference, chart any two stats, and compare up to four. Stats, not ratings: HX stays the one rating."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-3 flex flex-col gap-3 lg:flex-row lg:items-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex max-w-full shrink-0 overflow-x-auto rounded-xl bg-raised p-1 lg:inline-flex",
				role: "tablist",
				"aria-label": "Stat board",
				children: STAT_TABS.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/stats",
					search: statsSearch(t, conf),
					role: "tab",
					"aria-selected": tab === t,
					className: cn("inline-flex h-10 flex-1 items-center justify-center whitespace-nowrap rounded-lg px-2 text-[13px] font-medium transition-colors sm:flex-none sm:px-4 sm:text-sm", tab === t ? "bg-fg text-bg" : "text-muted hover:text-fg"),
					children: TAB_LABEL[t]
				}, t))
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-1 gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "relative flex-1 sm:max-w-56",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "sr-only",
						children: "Conference"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						value: conf,
						onChange: (e) => navigate({
							search: statsSearch(tab, parseConf(e.target.value), set.key, sortMetric.k, search.dir, search.qb),
							resetScroll: false
						}),
						className: "h-12 w-full rounded-xl bg-raised px-3 text-sm text-fg",
						children: CONFS.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: c,
							children: c === "All" ? "All conferences" : c
						}, c))
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "relative flex-1 lg:max-w-72",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "sr-only",
							children: ["Find a ", tab === "teams" ? "team" : "player or team"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
							className: "pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-faint",
							"aria-hidden": true
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "search",
							value: query,
							onChange: (e) => setQuery(e.target.value),
							placeholder: tab === "teams" ? "Find a team" : "Find a player or team",
							className: "h-12 w-full rounded-xl bg-raised pl-9 pr-3 text-sm text-fg placeholder:text-faint"
						})
					]
				})]
			})]
		}),
		tab === "teams" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mb-3 text-sm text-muted",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/stats/five-factors",
					className: "font-medium text-accent underline-offset-2 hover:underline",
					children: "Five Factors"
				}),
				" ",
				"· efficiency, explosiveness, field position, finishing drives and turnovers for every team, offense and defense."
			]
		}) : null,
		tab === "qb" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mb-3 text-sm text-muted",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/stats/qb-leaders",
					className: "font-medium text-accent underline-offset-2 hover:underline",
					children: "QB stat leaderboard"
				}),
				" ",
				"· every qualified QB by total EPA, with FBS ranks on each stat."
			]
		}) : null,
		tab === "rush" || tab === "rec" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mb-3 text-sm text-muted",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: tab === "rush" ? "/stats/rushing-leaders" : "/stats/receiving-leaders",
					className: "font-medium text-accent underline-offset-2 hover:underline",
					children: tab === "rush" ? "Rushing stat leaderboard" : "Receiving stat leaderboard"
				}),
				" ",
				"· every qualified ",
				tab === "rush" ? "rusher" : "receiver",
				" by position group, with FBS ranks on each stat."
			]
		}) : null,
		tab === "teams" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mb-3 text-sm text-muted",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/coordinators",
					className: "font-medium text-accent underline-offset-2 hover:underline",
					children: "Best coordinators"
				}),
				" ",
				"· current Power 4 OCs and DCs by the adjusted EPA of the units they ran, 2016–25."
			]
		}) : null,
		tab === "qb" && desk ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QbDesk, {
			desk,
			pending: deskPending,
			onPick: (key) => {
				setDeskPending(true);
				navigate({
					search: {
						...search,
						qb: key
					},
					resetScroll: false
				}).finally(() => setDeskPending(false));
			}
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "-mx-4 mb-2 flex items-center gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "mr-1 shrink-0 text-xs text-muted",
				children: "Quick views"
			}), QUICK_VIEWS[tab].map((v) => {
				const active = set.key === v.group && sortMetric.k === v.sort && dir === "best";
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/stats",
					search: statsSearch(tab, conf, v.group, v.sort, void 0, search.qb),
					resetScroll: false,
					className: cn("inline-flex h-9 shrink-0 items-center whitespace-nowrap rounded-full border px-3 text-xs transition-colors", active ? "border-accent bg-accent text-accent-fg" : "border-border text-muted hover:border-faint hover:text-fg"),
					children: v.label
				}, v.label);
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mb-4 flex gap-1 overflow-x-auto border-b border-border",
			role: "tablist",
			"aria-label": "Columns",
			children: COLUMN_SETS[tab].map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/stats",
				search: statsSearch(tab, conf, c.key, c.cols.includes(sortMetric.k) ? sortMetric.k : c.cols[0], search.dir, search.qb),
				resetScroll: false,
				role: "tab",
				"aria-selected": set.key === c.key,
				className: cn("-mb-px inline-flex h-11 shrink-0 items-center border-b-2 px-3 text-sm transition-colors", set.key === c.key ? "border-fg text-fg" : "border-transparent text-muted hover:text-fg"),
				children: c.label
			}, c.key))
		}),
		qual ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-3 flex flex-wrap items-center gap-x-3 gap-y-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "group",
				"aria-label": "Player pool",
				className: "inline-flex rounded-lg bg-inset p-1",
				children: [false, true].map((all) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-pressed": allPlayers === all,
					onClick: () => {
						setAllPlayers(all);
						setPicksByTab((p) => ({
							...p,
							[tab]: void 0
						}));
					},
					className: cn("min-h-9 rounded-md px-3 text-sm transition-colors", allPlayers === all ? "bg-raised text-fg" : "text-muted hover:text-fg"),
					children: all ? `All ${qual.floor}+` : "Qualified"
				}, String(all)))
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-xs text-muted",
				children: [
					allPlayers ? `Everyone with ${qual.floor}+ ${qual.unit}. Small samples included.` : `Qualified = at least ${qual.perGame} ${qual.unit} per team game (${qual.unit} ≥ ${qual.perGame} × games the team has played).`,
					" ",
					"Ranks and shading are within the players shown."
				]
			})]
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortedBy, {
			metric: sortMetric,
			dir,
			poolLabel,
			conf
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
			className: "p-0 sm:p-0",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
					className: "divide-y divide-line sm:hidden",
					children: [shown.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						r,
						tab,
						rank: r.v[sortMetric.k] == null ? null : rankOf.get(r.id) ?? null,
						sortMetric,
						cols,
						pct,
						picked: picks.includes(r.id),
						full: picks.length >= 4,
						onToggle: () => togglePick(r.id)
					}, r.id)), shown.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "px-4 py-10 text-center text-muted",
						children: [
							"No ",
							noun,
							" match “",
							query,
							"”",
							conf !== "All" ? ` in ${conf}` : "",
							"."
						]
					}) : null]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "hidden sm:block",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						ref: headRef,
						className: "sticky top-16 z-20 rounded-t-xl bg-surface [overflow-x:clip]",
						style: { ["--sx"]: "0px" },
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "table-fixed border-separate border-spacing-0 text-sm [transform:translateX(calc(-1*var(--sx)))]",
							style: { width: tableWidth },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCols, { n: cols.length }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "text-[11px] uppercase tracking-[0.08em] text-muted",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "sticky left-0 z-30 border-b border-border bg-surface px-2 py-3 text-right font-medium [transform:translateX(var(--sx))]",
										children: "#"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "sticky left-8 z-30 border-b border-r border-border bg-surface px-3 py-3 text-left font-medium [transform:translateX(var(--sx))]",
										children: tab === "teams" ? "Team" : "Player"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "whitespace-nowrap border-b border-border bg-surface px-3 py-3 text-right font-medium",
										children: tab === "teams" ? "W–L" : "G"
									}),
									cols.map((m, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeaderCell, {
										m,
										tab,
										conf,
										group: set.key,
										active: sortMetric.k === m.k,
										dir,
										alignRight: i >= cols.length - 3,
										qb: search.qb
									}, m.k)),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "border-b border-border bg-surface px-2 py-3 text-center font-medium",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "sr-only",
											children: "Compare"
										})
									})
								]
							}) })]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "overflow-x-auto",
						onScroll: (e) => headRef.current?.style.setProperty("--sx", `${e.currentTarget.scrollLeft}px`),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "table-fixed border-separate border-spacing-0 text-sm",
							style: { width: tableWidth },
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCols, { n: cols.length }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
									className: "sr-only",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Rank" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: tab === "teams" ? "Team" : "Player" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: tab === "teams" ? "W–L" : "G" }),
										cols.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: m.l }, m.k)),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Compare" })
									] })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [shown.map((r) => {
									const picked = picks.includes(r.id);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: cn("group", picked && "[&>td]:bg-raised"),
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "sticky left-0 z-10 border-b border-line bg-surface px-2 py-2 text-right tabular text-faint group-hover:bg-raised",
												children: r.v[sortMetric.k] == null ? "—" : rankOf.get(r.id)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "sticky left-8 z-10 border-b border-r border-line bg-surface px-3 py-2 group-hover:bg-raised",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
													to: "/teams/$slug",
													params: { slug: r.slug },
													className: "flex min-h-10 items-center gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeamMark, {
														slug: r.slug,
														color: r.color
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "min-w-0",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "block truncate font-medium",
															children: r.name
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "block truncate text-xs text-muted",
															children: tab === "teams" ? r.conference : `${r.pos ? `${r.pos} · ` : ""}${r.team}`
														})]
													})]
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "whitespace-nowrap border-b border-line px-3 py-2 text-right tabular text-muted",
												children: tab === "teams" ? r.wl : r.g
											}),
											cols.map((m) => {
												const p = pct.get(m.k)?.get(r.id);
												return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: cn("whitespace-nowrap border-b border-line px-3 py-2 text-right tabular", sortMetric.k === m.k ? "font-semibold text-fg" : "text-fg/85"),
													style: cellTint(p),
													title: p == null ? void 0 : `${m.l}: P${Math.round(p)} in ${conf === "All" ? "FBS" : conf}`,
													children: fmtStat(m, r.v[m.k])
												}, m.k);
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "border-b border-line px-1 py-1 text-center",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CompareToggle, {
													name: r.name,
													picked,
													full: picks.length >= 4,
													onToggle: () => togglePick(r.id)
												})
											})
										]
									}, r.id);
								}), shown.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
									colSpan: cols.length + 4,
									className: "px-4 py-10 text-center text-muted",
									children: [
										"No ",
										noun,
										" match “",
										query,
										"”",
										conf !== "All" ? ` in ${conf}` : "",
										"."
									]
								}) }) : null] })
							]
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3 border-t border-border px-4 py-3 text-xs text-muted",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShadeLegend, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: exportCsv,
							className: "inline-flex h-10 items-center gap-1.5 rounded-lg bg-raised px-3 text-sm text-fg hover:bg-border",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
								className: "h-4 w-4",
								"aria-hidden": true
							}), "CSV"]
						}), !q && matches.length > PAGE ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setShowAll(!showAll),
							className: "inline-flex h-10 items-center rounded-lg bg-raised px-4 text-sm text-fg hover:bg-border",
							children: showAll ? `Show top ${PAGE}` : `Show all ${matches.length} ${noun}`
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							matches.length,
							" ",
							noun
						] })]
					})]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-6",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatsCompare, {
				tab,
				rows,
				cohort: pool,
				conf,
				picks,
				setPicks,
				defaultSet: set.key
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 grid gap-6 lg:grid-cols-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "lg:col-span-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatsScatter, {
					tab,
					rows: pool,
					picks,
					asOf: meta.as_of,
					scope: conf === "All" ? "FBS" : conf
				}, `sc-${tab}`)
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "lg:col-span-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatsLeaders, {
					tab,
					rows: pool,
					metric: sortMetric
				})
			})]
		}),
		tab === "teams" && landscape ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
			className: "mt-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-4 flex flex-wrap items-baseline justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-mono text-[11px] uppercase tracking-[0.18em] text-faint",
					children: "FBS Landscape"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-1 font-display text-2xl tracking-wide",
					children: "Offense vs defense, all 138 teams"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/rankings",
					hash: "landscape",
					className: "text-sm text-muted hover:text-fg",
					children: "Also on the HX board →"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FbsLandscape, {
				rows: landscape.rows,
				asOf: landscape.asOf
			})]
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
			className: "mt-6",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", {
					className: "flex min-h-11 cursor-pointer list-none items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block font-display text-lg",
						children: "Glossary, sources and method"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "block text-xs text-muted",
						children: [METRICS[tab].length, " stats on this board · where each number comes from"]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm text-muted",
						children: "Show"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mb-4 mt-3 text-sm leading-relaxed text-muted",
					children: [
						"Box: ",
						meta.box_source,
						". Advanced: ",
						meta.advanced_source,
						", through games kicked off by ",
						meta.advanced_through.slice(0, 10),
						" (UTC). ",
						meta.adjustment,
						" Player EPA shows \"—\" when CFBD play-by-play does not credit at least 70% of the player's box volume (matched: QB ",
						meta.matched_advanced.qb,
						", RB ",
						meta.matched_advanced.rush,
						", WR/TE ",
						meta.matched_advanced.rec,
						"). CFBD counting stats can differ from the official box by 1–3, so counts here always come from cfbstats."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
					className: "grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2",
					children: METRICS[tab].map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dt", {
						className: "font-medium",
						children: [
							m.l,
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs font-normal text-muted",
								children: [
									"· ",
									m.s,
									" · ",
									SOURCE_LABEL[m.src]
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "text-muted",
						children: m.def
					})] }, m.k))
				})
			] })
		})
	] });
}
function SortedBy({ metric, dir, poolLabel, conf }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-3 rounded-xl bg-inset px-4 py-3 text-sm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-muted",
				children: "Sorted by "
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-medium",
				children: metric.l
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "text-muted",
				children: [
					" ",
					"· ",
					dir === "best" ? "best first" : "worst first",
					" · ",
					poolLabel,
					conf === "All" ? "" : ` in ${conf}`
				]
			})
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-1 text-xs leading-relaxed text-muted",
			children: [
				metric.def,
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-faint",
					children: [
						"(",
						SOURCE_LABEL[metric.src],
						metric.hi ? "" : "; lower is better",
						")"
					]
				})
			]
		})]
	});
}
function HeaderCell({ m, tab, conf, group, active, dir, alignRight, qb }) {
	const nextDir = active && dir === "best" ? "worst" : void 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("th", {
		className: "group/th relative border-b border-border bg-surface px-3 py-3 text-right font-medium",
		"aria-sort": active ? (m.hi ? dir === "best" : dir === "worst") ? "descending" : "ascending" : void 0,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/stats",
			search: statsSearch(tab, conf, group, m.k, nextDir, qb),
			resetScroll: false,
			className: cn("inline-flex min-h-8 items-center gap-1 whitespace-nowrap underline decoration-dotted decoration-faint underline-offset-4 hover:text-fg", active && "text-fg decoration-fg"),
			children: [m.s, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				"aria-hidden": true,
				className: cn("text-[10px]", active ? "opacity-100" : "opacity-0 group-hover/th:opacity-40"),
				children: active && dir === "worst" ? "▲" : "▼"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			role: "tooltip",
			className: cn("pointer-events-none absolute top-full z-40 mt-1 hidden w-64 rounded-lg border border-border bg-raised p-3 text-left text-xs font-normal normal-case leading-relaxed tracking-normal text-fg shadow-xl group-hover/th:block group-focus-within/th:block", alignRight ? "right-0" : "left-0"),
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
	});
}
function ShadeLegend() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "flex items-center gap-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Cell shade = percentile in this view:" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "inline-flex items-center gap-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "h-3 w-5 rounded-sm",
					style: cellTint(5)
				}), " worse"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "inline-flex items-center gap-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-3 w-5 rounded-sm border border-border" }), " middle"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "inline-flex items-center gap-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "h-3 w-5 rounded-sm",
					style: cellTint(95)
				}), " better"]
			})
		]
	});
}
/** Column widths shared by the sticky header strip and the body table. */
function TableCols({ n }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("colgroup", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("col", { style: { width: "2rem" } }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("col", { style: { width: "14rem" } }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("col", { style: { width: "4rem" } }),
		Array.from({ length: n }, (_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("col", { style: { width: "6.5rem" } }, i)),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("col", { style: { width: "3rem" } })
	] });
}
function CompareToggle({ name, picked, full, onToggle }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick: onToggle,
		disabled: !picked && full,
		"aria-pressed": picked,
		"aria-label": picked ? `Remove ${name} from compare` : `Add ${name} to compare`,
		title: picked ? "In compare (click to remove)" : full ? "Compare is full (4)" : "Add to compare",
		className: cn("inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors disabled:opacity-30", picked ? "bg-accent text-accent-fg" : "text-muted hover:bg-raised hover:text-fg"),
		children: picked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" })
	});
}
/** Phone row: the sorted stat up top, the rest of the column set as a shaded grid. */
function StatCard({ r, tab, rank, sortMetric, cols, pct, picked, full, onToggle }) {
	const rest = cols.filter((m) => m.k !== sortMetric.k);
	const sp = pct.get(sortMetric.k)?.get(r.id);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
		className: cn("px-4 py-3", picked && "bg-raised"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "w-7 shrink-0 text-right tabular text-sm text-faint",
					children: rank ?? "—"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/teams/$slug",
					params: { slug: r.slug },
					className: "flex min-h-10 min-w-0 flex-1 items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeamMark, {
						slug: r.slug,
						color: r.color
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block truncate font-medium",
							children: r.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block truncate text-xs text-muted",
							children: tab === "teams" ? `${r.conference} · ${r.wl}` : `${r.pos ? `${r.pos} · ` : ""}${r.team} · ${r.g} G`
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shrink-0 rounded-md px-2 py-1 text-right",
					style: cellTint(sp),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-display text-xl leading-none tabular",
						children: fmtStat(sortMetric, r.v[sortMetric.k])
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-0.5 text-[10px] uppercase tracking-wide text-fg/80",
						children: sortMetric.s
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CompareToggle, {
					name: r.name,
					picked,
					full,
					onToggle
				})
			]
		}), rest.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
			className: "mt-2 grid grid-cols-4 gap-1 pl-10 text-xs",
			children: rest.slice(0, 8).map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 rounded px-1.5 py-1",
				style: cellTint(pct.get(m.k)?.get(r.id)),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
					className: "truncate text-[10px] uppercase tracking-wide text-fg/80",
					children: m.s
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
					className: "tabular text-fg/90",
					children: fmtStat(m, r.v[m.k])
				})]
			}, m.k))
		}) : null]
	});
}
//#endregion
export { StatsPage as component };
