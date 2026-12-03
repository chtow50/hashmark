import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { S as useNavigate, w as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { A as isConfScope, I as parseLeaderScope, c as LEADER_POOLS, g as SCOPE_LABEL, s as LEADER_CONFS } from "./player-leaders-nneLxhEw.mjs";
import { F as TeamMark, Nt as cn, Ot as PageHead, c as Route$5, d as ffFactor, f as ffSearch, kt as Panel, m as viewFf, p as fmtFf, u as FF_FACTORS } from "./router-CtJeeL10.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/stats_.five-factors-CGVpJI3B.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var PAGE = 25;
var pill = (on) => cn("inline-flex h-10 flex-1 items-center justify-center whitespace-nowrap rounded-lg px-3 text-[13px] font-medium transition-colors sm:flex-none sm:px-4 sm:text-sm", on ? "bg-fg text-bg" : "text-muted hover:text-fg");
function FiveFactorsPage() {
	const { source, through, rows: base } = Route$5.useLoaderData();
	const search = Route$5.useSearch();
	const navigate = useNavigate();
	const side = search.side ?? "off";
	const win = search.garbage === "out" ? "nogt" : "all";
	const scope = search.scope ?? "fbs";
	const sort = search.sort ?? "sr";
	const dir = search.dir ?? "best";
	const view = (0, import_react.useMemo)(() => viewFf(base, {
		side,
		win,
		scope,
		sort,
		dir
	}), [
		base,
		side,
		win,
		scope,
		sort,
		dir
	]);
	const [showAll, setShowAll] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => setShowAll(false), [
		side,
		win,
		scope,
		sort,
		dir
	]);
	const shown = showAll ? view.rows : view.rows.slice(0, PAGE);
	const sf = ffFactor(sort);
	const scopeName = SCOPE_LABEL[scope];
	const href = (s) => ({
		to: "/stats/five-factors",
		search: s,
		resetScroll: false
	});
	const sideName = side === "off" ? "offense" : "defense";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHead, {
			kicker: `2026 season · through games of ${through.slice(5).replace("-", "/")}`,
			title: "Five Factors",
			lede: `The five things that decide most games, for ${view.n === view.fbsN ? `all ${view.fbsN} FBS teams` : `${view.n} ${scopeName} teams`}: efficiency, explosiveness, field position, finishing drives and turnovers. Real numbers and FBS ranks. No blended score: HX is the only rating on HASHMARK.`
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
			className: "mb-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
				className: "cursor-pointer font-display text-lg",
				children: "How to read it"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "mt-2 space-y-1.5 text-sm leading-relaxed text-muted",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-fg",
							children: "Offense shows what a team does; defense shows what it allows."
						}),
						" ",
						"The small number next to each stat is its FBS rank (1 = best). On defense a lower success rate, explosiveness, start line or points per chance is better."
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-fg",
							children: "These are raw season numbers, not opponent-adjusted"
						}),
						", so schedule matters. The adjusted efficiency view is on the",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/stats",
							className: "text-accent underline-offset-2 hover:underline",
							children: "stats explorer"
						}),
						"."
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-fg",
						children: "Garbage time:"
					}), " the toggle removes garbage-time plays from success rate and explosiveness, which are play-level. Drive starts, points per scoring chance and turnover margin are full-game numbers either way."] })
				]
			})] })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-3 flex flex-col gap-3 lg:flex-row lg:flex-wrap lg:items-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex max-w-full shrink-0 overflow-x-auto rounded-xl bg-raised p-1",
					role: "tablist",
					"aria-label": "Side of the ball",
					children: ["off", "def"].map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						...href(ffSearch(k, win, scope, sort, dir)),
						role: "tab",
						"aria-selected": side === k,
						className: pill(side === k),
						children: k === "off" ? "Offense" : "Defense"
					}, k))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex max-w-full shrink-0 overflow-x-auto rounded-xl bg-raised p-1",
					role: "tablist",
					"aria-label": "Plays included",
					children: ["all", "nogt"].map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						...href(ffSearch(side, k, scope, sort, dir)),
						role: "tab",
						"aria-selected": win === k,
						className: pill(win === k),
						children: k === "all" ? "All plays" : "Without garbage time"
					}, k))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex max-w-full shrink-0 overflow-x-auto rounded-xl bg-raised p-1",
					role: "tablist",
					"aria-label": "Pool",
					children: LEADER_POOLS.map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						...href(ffSearch(side, win, k, sort, dir)),
						role: "tab",
						"aria-selected": scope === k,
						className: pill(scope === k),
						children: SCOPE_LABEL[k]
					}, k))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "relative sm:max-w-56",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "sr-only",
						children: "Conference"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						value: isConfScope(scope) ? scope : "",
						onChange: (e) => void navigate({
							to: "/stats/five-factors",
							search: ffSearch(side, win, e.target.value ? parseLeaderScope(e.target.value) : "fbs", sort, dir),
							resetScroll: false
						}),
						className: "h-12 w-full rounded-xl bg-raised px-3 text-sm text-fg",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "",
							children: isConfScope(scope) ? "All FBS" : "Conference"
						}), LEADER_CONFS.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: c,
							children: SCOPE_LABEL[c]
						}, c))]
					})]
				})
			]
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
					children: sf.label
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-muted",
					children: [
						" ",
						"· ",
						dir === "best" ? "best first" : "worst first",
						" · ",
						view.n,
						" teams",
						scope === "fbs" ? "" : ` in ${scopeName}`,
						" · ",
						sideName,
						win === "nogt" ? " · without garbage time" : ""
					]
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-xs leading-relaxed text-muted",
				children: sf.what[side]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
			className: "p-0 sm:p-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-x-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "w-full min-w-[640px] text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "border-b border-border text-left text-[11px] uppercase tracking-wide text-muted",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "w-14 min-w-14 bg-surface px-3 py-2 text-right font-medium sm:sticky sm:left-0 sm:z-10",
								children: "#"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "sticky left-0 z-10 bg-surface px-3 py-2 font-medium sm:left-14",
								children: "Team"
							}),
							FF_FACTORS.map((f) => {
								const active = sort === f.key;
								const nextDir = active && dir === "best" ? "worst" : "best";
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-2 py-2 text-right font-medium",
									"aria-sort": active ? dir === "best" ? "descending" : "ascending" : void 0,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
										...href(ffSearch(side, win, scope, f.key, nextDir)),
										title: f.what[side],
										className: cn("inline-flex min-h-8 flex-col items-end justify-center whitespace-nowrap leading-tight underline decoration-dotted decoration-faint underline-offset-4 hover:text-fg", active ? "text-fg decoration-fg" : "text-muted"),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [f.label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"aria-hidden": true,
											className: cn("ml-1 text-[10px]", active ? "opacity-100" : "opacity-0"),
											children: active && dir === "worst" ? "▲" : "▼"
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] normal-case tracking-normal text-faint",
											children: f.short
										})]
									})
								}, f.key);
							})
						]
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [shown.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FfTableRow, {
						r,
						sort,
						showFbs: scope !== "fbs"
					}, r.slug)), view.rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
						colSpan: FF_FACTORS.length + 2,
						className: "px-4 py-10 text-center text-muted",
						children: [
							"No teams in ",
							scopeName,
							"."
						]
					}) }) : null] })]
				})
			}), view.rows.length > PAGE ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "border-t border-border p-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setShowAll(!showAll),
					className: "inline-flex h-10 items-center rounded-lg bg-raised px-4 text-sm text-fg hover:bg-border",
					children: showAll ? `Show top ${PAGE}` : `Show all ${view.rows.length} teams`
				})
			}) : null]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-4 text-xs leading-relaxed text-muted",
			children: [
				"Sources: success rate, explosiveness (IsoPPP), average drive start and points per scoring chance from ",
				source,
				", through games of ",
				through,
				". Average drive start is shown as an own-yard line (CFBD reports yards to the end zone being attacked). A scoring chance is a drive that reaches the opponent’s 40-yard line or closer, per CFBD. Turnover margin is takeaways minus giveaways per game from the official box (cfbstats.com). Record and HX rank are context only."
			]
		})
	] });
}
function FfTableRow({ r, sort, showFbs }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
		className: "border-b border-border/60 last:border-0 hover:bg-raised/60",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
				className: "w-14 min-w-14 bg-surface px-3 py-2 text-right tabular text-faint sm:sticky sm:left-0 sm:z-10",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "block",
					children: r.rank ?? "—"
				}), showFbs && r.fbsRank != null ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "block text-[10px] text-faint",
					children: ["FBS #", r.fbsRank]
				}) : null]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
				className: "sticky left-0 z-10 bg-surface px-3 py-2 sm:left-14",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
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
							children: r.shortName
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "block truncate text-xs text-muted",
							children: [
								r.w,
								"–",
								r.l,
								r.hxRank ? ` · HX #${r.hxRank}` : ""
							]
						})]
					})]
				})
			}),
			FF_FACTORS.map((f) => {
				const c = r.cells[f.key];
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
					className: cn("whitespace-nowrap px-2 py-2 text-right tabular", f.key === sort ? "font-semibold text-fg" : "text-fg/90"),
					children: [
						fmtFf(f, c.v),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "ml-1 text-[10px] text-faint",
							title: c.fbsRank != null ? `FBS #${c.fbsRank}` : void 0,
							children: c.fbsRank ?? ""
						}),
						c.pct != null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-1 ml-auto block h-1 w-14 overflow-hidden rounded-full bg-raised",
							"aria-hidden": true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block h-full rounded-full bg-accent",
								style: { width: `${c.pct}%` }
							})
						}) : null
					]
				}, f.key);
			})
		]
	});
}
//#endregion
export { FiveFactorsPage as component };
