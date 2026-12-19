import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { w as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { g as Check, t as X } from "../_libs/lucide-react.mjs";
import { o as formatKickCt, s as formatKickDayTitle } from "./fcs-stubs-oKXCG3GJ.mjs";
import { Ht as PageHead, J as Route$19, L as TeamMark, Nt as favoriteLine, Ut as Panel, Xt as fmtPct, _t as parsePicks, gt as isLocked, ht as cardStats, k as DeskChip, pt as PICKEM_STORAGE_KEY, qt as cn, vt as scorePicks, yt as shareText, zt as Button } from "./router-wq5FAWK5.mjs";
import { t as ShareImageButton } from "./share-button-CmQIZdLC.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/pickem-6rPbpraJ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var WEEK_TITLES = {
	14: "Week 14 · Championship weekend",
	15: "Week 15 · Army–Navy",
	16: "Week 16 · Bowls and CFP first round"
};
function usePicks() {
	const [picks, setPicks] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		const read = () => {
			try {
				setPicks(parsePicks(window.localStorage.getItem(PICKEM_STORAGE_KEY)));
			} catch {
				setPicks({});
			}
		};
		read();
		window.addEventListener("storage", read);
		return () => window.removeEventListener("storage", read);
	}, []);
	const write = (0, import_react.useCallback)((next) => {
		setPicks(next);
		try {
			window.localStorage.setItem(PICKEM_STORAGE_KEY, JSON.stringify(next));
		} catch {}
	}, []);
	return [
		picks,
		(0, import_react.useCallback)((key, side) => write({
			...picks ?? {},
			[key]: {
				side,
				at: (/* @__PURE__ */ new Date()).toISOString()
			}
		}), [picks, write]),
		(0, import_react.useCallback)((key) => {
			const next = { ...picks ?? {} };
			delete next[key];
			write(next);
		}, [picks, write])
	];
}
function PickemPage() {
	const { weeks } = Route$19.useLoaderData();
	const [picks, setPick, clearPick] = usePicks();
	const [now, setNow] = (0, import_react.useState)(null);
	const [copied, setCopied] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setNow(Date.now());
		const id = window.setInterval(() => setNow(Date.now()), 3e4);
		return () => window.clearInterval(id);
	}, []);
	const all = (0, import_react.useMemo)(() => weeks.flatMap((w) => w.games), [weeks]);
	const score = (0, import_react.useMemo)(() => scorePicks(all, picks ?? {}), [all, picks]);
	const picked = Object.keys(picks ?? {}).filter((k) => all.some((g) => g.key === k)).length;
	const copy = async () => {
		const text = shareText(all, picks ?? {});
		if (!text) return;
		try {
			await navigator.clipboard.writeText(text);
			setCopied(true);
			window.setTimeout(() => setCopied(false), 2e3);
		} catch {}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHead, {
			kicker: "Beat the Model",
			title: "Pick'em vs HX",
			lede: "Pick Army–Navy, every bowl and the CFP first round. Lock a pick and HX's side opens up. Final scores grade you against HX on the same games. Picks change until kickoff and stay on this device."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
			className: "mb-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-mono text-[11px] uppercase tracking-[0.18em] text-faint",
					children: "Your tape vs HX"
				}),
				score.graded > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
							label: "You",
							value: `${score.youWins}–${score.graded - score.youWins}`,
							sub: `${fmtPct(score.youWins / score.graded * 100, 0)} on ${score.graded} FINAL`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
							label: "HX",
							value: `${score.hxWins}–${score.graded - score.hxWins}`,
							sub: "same games"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
							label: "Against HX",
							value: score.disagreements ? `${score.youWinsOnDisagreements}–${score.disagreements - score.youWinsOnDisagreements}` : "—",
							sub: score.disagreements ? "when you took the other side" : "no disagreements yet"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
							label: "Still live",
							value: String(score.pending),
							sub: `${score.open} unpicked`
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm leading-relaxed text-muted",
					children: picks === null ? "Loading your picks…" : picked > 0 ? `${picked} pick${picked === 1 ? "" : "s"} locked in. Your record against HX shows up when the first game goes FINAL.` : "No picks yet. Tap a team below to start."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 flex flex-wrap items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							size: "sm",
							onClick: copy,
							disabled: picked === 0,
							children: copied ? "Copied" : "Copy my picks"
						}),
						picked > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShareImageButton, {
							label: "Share my card",
							card: () => {
								const c = cardStats(all, picks ?? {});
								const g = c.score;
								const stats = g.graded > 0 ? [
									{
										label: "You",
										value: `${g.youWins}–${g.graded - g.youWins}`
									},
									{
										label: "HX",
										value: `${g.hxWins}–${g.graded - g.hxWins}`
									},
									{
										label: "Against HX",
										value: g.disagreements ? `${g.youWinsOnDisagreements}–${g.disagreements - g.youWinsOnDisagreements}` : "—"
									},
									{
										label: "Picks",
										value: `${c.picks}/${c.slate}`
									}
								] : [{
									label: "Picks locked",
									value: `${c.picks}/${c.slate}`
								}, {
									label: "Against HX",
									value: String(c.againstHx)
								}];
								return {
									kicker: "Beat the Model",
									title: "My picks vs HX",
									subtitle: g.graded > 0 ? `Graded on ${g.graded} FINAL game${g.graded === 1 ? "" : "s"}` : "Army–Navy, bowls and the CFP first round",
									stats,
									footer: "Pick'em · HX is the only rating · hashmarkcfb.com/pickem",
									filename: "hashmark-pickem"
								};
							}
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs text-faint",
							children: "No account, no leaderboard yet. Nothing leaves your browser."
						})
					]
				})
			]
		}),
		weeks.map(({ week, games }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mb-8",
			"aria-labelledby": `wk-${week}`,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				id: `wk-${week}`,
				className: "mb-3 font-display text-2xl tracking-wide",
				children: WEEK_TITLES[week] ?? `Week ${week}`
			}), games.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "No rated games on this slate yet."
			}) }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-3",
				children: games.map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PickCard, {
					g,
					pick: picks?.[g.key]?.side ?? null,
					ready: picks !== null && now !== null,
					locked: now === null ? false : isLocked(g, now),
					onPick: (s) => setPick(g.key, s),
					onClear: () => clearPick(g.key)
				}, g.key))
			})]
		}, week)),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "font-mono text-[11px] uppercase tracking-[0.18em] text-faint",
			children: "What's next"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-2 text-sm leading-relaxed text-muted",
			children: [
				"Bowl games and the College Football Playoff get added once the field is set after Selection Sunday (Dec. 6). HX's side is its pregame line. Once a game is FINAL it grades on the locked pregame HX. See how HX has done all year on",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/accuracy",
					className: "text-fg underline underline-offset-2",
					children: "the accuracy tape"
				}),
				"."
			]
		})] })
	] });
}
function Stat({ label, value, sub }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-lg bg-inset p-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-mono text-[11px] uppercase tracking-[0.14em] text-faint",
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 font-display text-3xl tabular tracking-wide",
				children: value
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-0.5 text-xs text-muted",
				children: sub
			})
		]
	});
}
function PickCard({ g, pick, ready, locked, onPick, onClear }) {
	const x = g.game;
	const reveal = pick !== null || locked;
	const final = g.winner !== null;
	const hxName = g.hxSide === "home" ? x.homeShort : x.awayShort;
	const vegas = x.vegasSpread == null ? null : favoriteLine(x.homeShort, x.awayShort, x.vegasSpread);
	const kick = `${formatKickDayTitle(x.kickoffAt, x.kickoffDate)}${x.kickoffAt ? ` · ${formatKickCt(x.kickoffAt)}` : ""}${x.tv ? ` · ${x.tv}` : ""}`;
	const sideButton = (side) => {
		const name = side === "home" ? x.homeName : x.awayName;
		const slug = side === "home" ? x.homeSlug : x.awaySlug;
		const color = side === "home" ? x.homeColor : x.awayColor;
		const rank = side === "home" ? x.homeRank : x.awayRank;
		const score = side === "home" ? x.homeScore : x.awayScore;
		const selected = pick === side;
		const won = final && g.winner === side;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: () => selected && !locked ? onClear() : onPick(side),
			disabled: locked || !ready,
			"aria-pressed": selected,
			className: cn("flex min-h-14 w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left transition-colors duration-150", "bg-raised enabled:hover:bg-border disabled:cursor-default", selected && "bg-accent text-accent-fg enabled:hover:bg-accent"),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "flex min-w-0 items-center gap-2.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeamMark, {
					slug,
					color
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block truncate font-medium",
						children: name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: cn("block text-xs", selected ? "text-accent-fg/70" : "text-faint"),
						children: ["HX #", rank]
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "flex items-center gap-2 font-mono text-sm tabular",
				children: [final && score != null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: won ? "font-medium" : "opacity-70",
					children: score
				}) : null, selected ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs uppercase tracking-[0.12em]",
					children: "Your pick"
				}) : null]
			})]
		});
	};
	let verdict = null;
	if (final && pick) {
		const you = pick === g.winner;
		const hx = g.hxSide === g.winner;
		verdict = `${you ? "You got it" : "You missed"} · HX ${hx ? "got it" : "missed"}`;
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-center gap-2",
			children: [final ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeskChip, {
				tone: "accent",
				children: "Final"
			}) : locked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeskChip, {
				tone: "warn",
				children: "Locked"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeskChip, { children: "Open" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "text-sm text-muted",
				children: [x.neutral ? "Neutral site · " : "", x.location]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 font-mono text-xs tabular text-muted",
			children: kick
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-3 grid gap-2 sm:grid-cols-2",
			children: [sideButton("away"), sideButton("home")]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-3 min-h-5 text-sm",
			children: reveal ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "flex flex-wrap items-center gap-x-3 gap-y-1 text-muted",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						"HX takes ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-fg",
							children: hxName
						}),
						" · ",
						fmtPct(g.hxWinPct * 100, 1),
						" to win · by ",
						g.hxMargin.toFixed(1)
					] }),
					vegas ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Vegas ", vegas] }) : null,
					pick && !final ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: pick === g.hxSide ? "text-up" : "text-warn",
						children: pick === g.hxSide ? "You agree with HX" : "You're against HX"
					}) : null,
					verdict ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-1 text-fg",
						children: [pick === g.winner ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
							className: "size-4 text-up",
							"aria-hidden": true
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
							className: "size-4 text-down",
							"aria-hidden": true
						}), verdict]
					}) : null
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-faint",
				children: "Lock a pick to see which side HX took."
			})
		}),
		final ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/games/$key",
			params: { key: g.key },
			className: "mt-2 inline-block text-sm text-muted underline underline-offset-2 hover:text-fg",
			children: "Game page"
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/matchup",
			search: {
				home: x.homeSlug,
				away: x.awaySlug,
				...x.neutral ? { neutral: true } : {}
			},
			className: "mt-2 inline-block text-sm text-muted underline underline-offset-2 hover:text-fg",
			children: "Open matchup"
		})
	] });
}
//#endregion
export { PickemPage as component };
