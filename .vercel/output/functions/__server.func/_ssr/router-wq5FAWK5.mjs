import { o as __toESM } from "../_runtime.mjs";
import { n as gameKey } from "./game-key-MogMlpsX.mjs";
import { r as predictMatchup, t as MODEL } from "./model-BaPdwYWn.mjs";
import { t as __exportAll } from "./rolldown-runtime-D7D4PA-g.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { C as useRouter, Q as notFound, S as useNavigate, Y as redirect, _ as Outlet, b as createRootRoute, d as Scripts, f as HeadContent, h as createRouter, p as useRouterState, v as lazyRouteComponent, w as require_jsx_runtime, x as Link, y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as createServerFn } from "./ssr.mjs";
import { t as createSsrRpc } from "./createSsrRpc-C1p7zOu_.mjs";
import { a as object, i as number, o as string, r as literal, s as union, t as _enum } from "../_libs/zod.mjs";
import { a as listGames, c as listStates, l as listTeams, n as getStateDetail, o as listRecruiting, r as getTeam, s as listScheduleWeek, t as getMatchup } from "./queries-By4a2ifS.mjs";
import { a as Search, h as ChevronDown, l as Menu, n as TriangleAlert, r as Star, t as X } from "../_libs/lucide-react.mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { t as Slot } from "../_libs/radix-ui__react-slot.mjs";
import { c as isVegasOnlyFcs, f as todayChicago, n as addDaysYmd } from "./fcs-stubs-oKXCG3GJ.mjs";
import { _ as parseView$1, g as parseUnit, h as parseCoordSort, m as parseCoordDir, u as coordSearch } from "./coordinators-rOHwFHgg.mjs";
import { A as inLeaderScope, B as parsePosSort, F as metricOf, I as parseLeaderDir, L as parseLeaderScope, R as parseLeaderSort, V as parseTab, d as POS_BOARDS, i as DEFAULT_POS_SORT, l as LEADER_SORTS, n as COLUMN_SETS, r as DEFAULT_POS_GROUP, y as STAT_TABS, z as parsePosGroup } from "./player-leaders-Bx0wlIff.mjs";
import { t as getSorBoard } from "./sor-queries-DKpR5S31.mjs";
import { t as Analytics } from "../_libs/vercel__analytics.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/shell-naaoa8nV.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/** Slugs with a committed asset under `public/logos/`. */
var TEAM_LOGO_SLUGS = new Set(Object.keys({
	"alabama": 333,
	"arkansas": 8,
	"auburn": 2,
	"florida": 57,
	"georgia": 61,
	"kentucky": 96,
	"lsu": 99,
	"mississippi-state": 344,
	"missouri": 142,
	"oklahoma": 201,
	"ole-miss": 145,
	"south-carolina": 2579,
	"tennessee": 2633,
	"texas": 251,
	"texas-am": 245,
	"vanderbilt": 238,
	"illinois": 356,
	"indiana": 84,
	"iowa": 2294,
	"maryland": 120,
	"michigan": 130,
	"michigan-state": 127,
	"minnesota": 135,
	"nebraska": 158,
	"northwestern": 77,
	"ohio-state": 194,
	"oregon": 2483,
	"penn-state": 213,
	"purdue": 2509,
	"rutgers": 164,
	"ucla": 26,
	"usc": 30,
	"washington": 264,
	"wisconsin": 275,
	"boston-college": 103,
	"california": 25,
	"clemson": 228,
	"duke": 150,
	"florida-state": 52,
	"georgia-tech": 59,
	"louisville": 97,
	"miami": 2390,
	"nc-state": 152,
	"north-carolina": 153,
	"pittsburgh": 221,
	"smu": 2567,
	"stanford": 24,
	"syracuse": 183,
	"virginia": 258,
	"virginia-tech": 259,
	"wake-forest": 154,
	"arizona": 12,
	"arizona-state": 9,
	"baylor": 239,
	"byu": 252,
	"cincinnati": 2132,
	"colorado": 38,
	"houston": 248,
	"iowa-state": 66,
	"kansas": 2305,
	"kansas-state": 2306,
	"oklahoma-state": 197,
	"tcu": 2628,
	"texas-tech": 2641,
	"ucf": 2116,
	"utah": 254,
	"west-virginia": 277,
	"army": 349,
	"charlotte": 2429,
	"east-carolina": 151,
	"florida-atlantic": 2226,
	"memphis": 235,
	"navy": 2426,
	"north-texas": 249,
	"rice": 242,
	"temple": 218,
	"tulane": 2655,
	"tulsa": 202,
	"uab": 5,
	"usf": 58,
	"utsa": 2636,
	"air-force": 2005,
	"boise-state": 68,
	"colorado-state": 36,
	"fresno-state": 278,
	"hawaii": 62,
	"north-dakota-state": 2449,
	"nevada": 2440,
	"new-mexico": 167,
	"san-diego-state": 21,
	"san-jose-state": 23,
	"unlv": 2439,
	"utah-state": 328,
	"wyoming": 2751,
	"app-state": 2026,
	"arkansas-state": 2032,
	"coastal-carolina": 324,
	"georgia-southern": 290,
	"georgia-state": 2247,
	"james-madison": 256,
	"louisiana": 309,
	"marshall": 276,
	"old-dominion": 295,
	"south-alabama": 6,
	"southern-miss": 2572,
	"texas-state": 326,
	"troy": 2653,
	"ul-monroe": 2433,
	"akron": 2006,
	"ball-state": 2050,
	"bowling-green": 189,
	"buffalo": 2084,
	"central-michigan": 2117,
	"eastern-michigan": 2199,
	"kent-state": 2309,
	"massachusetts": 113,
	"miami-oh": 193,
	"northern-illinois": 2459,
	"ohio": 195,
	"toledo": 2649,
	"sacramento-state": 16,
	"western-michigan": 2711,
	"delaware": 48,
	"fiu": 2229,
	"jacksonville-state": 55,
	"kennesaw-state": 338,
	"liberty": 2335,
	"louisiana-tech": 2348,
	"middle-tennessee": 2393,
	"missouri-state": 2623,
	"new-mexico-state": 166,
	"sam-houston": 2534,
	"utep": 2638,
	"western-kentucky": 98,
	"oregon-state": 204,
	"washington-state": 265,
	"notre-dame": 87,
	"uconn": 41
}));
function hasTeamLogo(slug) {
	return TEAM_LOGO_SLUGS.has(slug);
}
function teamLogoSrc(slug) {
	return hasTeamLogo(slug) ? `/logos/${slug}.png` : null;
}
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
function fmtHeight(inches) {
	const whole = Math.round(inches);
	return `${Math.floor(whole / 12)}'${whole % 12}"`;
}
function fmtNum(n, digits = 1) {
	return n.toLocaleString("en-US", {
		minimumFractionDigits: digits,
		maximumFractionDigits: digits
	});
}
function fmtPct(n, digits = 1) {
	return `${fmtNum(n, digits)}%`;
}
function apLabel(rank) {
	return rank == null ? "NR" : String(rank);
}
function deltaVsAp(hxRank, apRank) {
	if (apRank == null) return {
		label: "NR",
		value: 0,
		kind: "nr"
	};
	const d = apRank - hxRank;
	if (d === 0) return {
		label: "even",
		value: 0,
		kind: "even"
	};
	if (d > 0) return {
		label: `+${d}`,
		value: d,
		kind: "up"
	};
	return {
		label: String(d),
		value: d,
		kind: "down"
	};
}
var DEFAULT_SIZE = 18;
function TeamLogo({ slug, size = DEFAULT_SIZE, className }) {
	const src = teamLogoSrc(slug);
	const [hidden, setHidden] = (0, import_react.useState)(false);
	if (!src || hidden) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src,
		alt: "",
		width: size,
		height: size,
		loading: "lazy",
		decoding: "async",
		className: cn("inline-block shrink-0 object-contain", className),
		style: {
			width: size,
			height: size,
			filter: "drop-shadow(0 0 0.75px rgba(242,241,236,0.6))"
		},
		onError: () => setHidden(true)
	});
}
/** One pinned favorite team per browser. localStorage only; no accounts, nothing sent anywhere. */
var KEY = "hashmark:pinned-team";
var EVENT = "hashmark:pin-change";
function readPinned() {
	if (typeof window === "undefined") return null;
	try {
		return window.localStorage.getItem(KEY);
	} catch {
		return null;
	}
}
function writePinned(slug) {
	try {
		if (slug) window.localStorage.setItem(KEY, slug);
		else window.localStorage.removeItem(KEY);
	} catch {}
	window.dispatchEvent(new Event(EVENT));
}
/**
* Pinned slug, or null. Always null on the server and first client render so
* hydration matches; the real value lands right after mount.
*/
function usePinnedTeam() {
	const [slug, setSlug] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		const sync = () => setSlug(readPinned());
		sync();
		window.addEventListener(EVENT, sync);
		window.addEventListener("storage", sync);
		return () => {
			window.removeEventListener(EVENT, sync);
			window.removeEventListener("storage", sync);
		};
	}, []);
	return [slug, writePinned];
}
/** Pin / unpin toggle for a team hub. Saved in this browser only. */
function PinButton({ slug, name }) {
	const [pinned, setPinned] = usePinnedTeam();
	const on = pinned === slug;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: () => setPinned(on ? null : slug),
		"aria-pressed": on,
		className: cn("inline-flex min-h-10 items-center gap-2 rounded-md border px-3 text-sm transition-colors", on ? "border-accent/60 bg-accent/10 text-fg" : "border-line text-muted hover:text-fg"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, {
			className: cn("size-4", on ? "fill-accent text-accent" : ""),
			"aria-hidden": true
		}), on ? `${name} is your team` : "Pin as my team"]
	});
}
/** Header shortcut to the pinned team. Renders nothing until a team is pinned. */
function PinnedChip() {
	const [pinned] = usePinnedTeam();
	if (!pinned) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: "/teams/$slug",
		params: { slug: pinned },
		"aria-label": "Your pinned team",
		title: "Your pinned team",
		className: "flex size-10 items-center justify-center rounded-md hover:bg-surface",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeamLogo, {
			slug: pinned,
			size: 22
		})
	});
}
var buttonVariants = cva("inline-flex items-center justify-center gap-2 font-medium transition-[opacity,transform,background-color,box-shadow] duration-150 ease-out active:not-disabled:scale-[0.96] disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60", {
	variants: {
		variant: {
			primary: "bg-accent text-accent-fg hover:opacity-90",
			ghost: "bg-transparent text-fg hover:bg-raised",
			outline: "bg-transparent text-fg shadow-[var(--shadow-border)] hover:shadow-[var(--shadow-border-hover)]",
			subtle: "bg-raised text-fg hover:bg-raised/80"
		},
		size: {
			sm: "h-9 px-3 text-sm rounded-md",
			md: "h-11 px-4 text-sm rounded-md",
			lg: "h-12 px-5 text-base rounded-lg",
			icon: "size-11 rounded-md"
		}
	},
	defaultVariants: {
		variant: "primary",
		size: "md"
	}
});
function Button({ className, variant, size, asChild, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size
		}), className),
		...props
	});
}
var NICK = {
	bama: "alabama",
	tide: "alabama",
	nd: "notre-dame",
	osu: "ohio-state",
	bucks: "ohio-state",
	psu: "penn-state",
	olemiss: "ole-miss",
	fsu: "florida-state",
	uf: "florida",
	uga: "georgia",
	dawgs: "georgia",
	canes: "miami",
	mizzou: "missouri",
	vols: "tennessee",
	ou: "oklahoma",
	tamu: "texas-am",
	ttu: "texas-tech",
	gt: "georgia-tech",
	unc: "north-carolina",
	uw: "washington",
	pitt: "pittsburgh"
};
function norm(s) {
	return s.toLowerCase().replace(/&/g, " ").replace(/[^a-z0-9]+/g, " ").trim();
}
function matches(t, q) {
	const raw = norm(q);
	if (!raw) return false;
	if (NICK[raw] === t.slug) return true;
	const hay = norm(`${t.name} ${t.shortName} ${t.slug.replaceAll("-", " ")} ${t.conference}`);
	if (hay.includes(raw)) return true;
	return raw.split(" ").every((p) => hay.includes(p));
}
function TeamFinder() {
	const navigate = useNavigate();
	const [open, setOpen] = (0, import_react.useState)(false);
	const [q, setQ] = (0, import_react.useState)("");
	const [teams, setTeams] = (0, import_react.useState)(null);
	const [active, setActive] = (0, import_react.useState)(0);
	const inputRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		function onKey(e) {
			if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
				e.preventDefault();
				setOpen((v) => !v);
			}
			if (e.key === "Escape") setOpen(false);
		}
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, []);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		setQ("");
		setActive(0);
		const t = window.setTimeout(() => inputRef.current?.focus(), 20);
		if (!teams) listTeams().then((rows) => setTeams(rows.map((r) => ({
			slug: r.slug,
			name: r.name,
			shortName: r.shortName,
			conference: r.conference,
			hxRank: r.hxRank
		}))));
		return () => window.clearTimeout(t);
	}, [open, teams]);
	const hits = (0, import_react.useMemo)(() => {
		if (!teams) return [];
		if (!q.trim()) return teams.slice(0, 8);
		return teams.filter((t) => matches(t, q)).slice(0, 12);
	}, [teams, q]);
	function go(slug) {
		setOpen(false);
		navigate({
			to: "/teams/$slug",
			params: { slug }
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
		variant: "ghost",
		size: "icon",
		className: "text-muted hover:text-fg",
		"aria-label": "Search teams",
		onClick: () => setOpen(true),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "size-5" })
	}), open ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-50",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			className: "absolute inset-0 bg-bg/80 backdrop-blur-sm",
			"aria-label": "Close search",
			onClick: () => setOpen(false)
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "Search teams",
			className: "absolute inset-x-0 top-[12vh] mx-auto w-[min(560px,calc(100%-1.5rem))] overflow-hidden rounded-xl bg-surface shadow-[var(--shadow-border-hover)]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative border-b border-line",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-faint" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							ref: inputRef,
							type: "search",
							value: q,
							onChange: (e) => {
								setQ(e.target.value);
								setActive(0);
							},
							onKeyDown: (e) => {
								if (e.key === "ArrowDown") {
									e.preventDefault();
									setActive((i) => Math.min(hits.length - 1, i + 1));
								}
								if (e.key === "ArrowUp") {
									e.preventDefault();
									setActive((i) => Math.max(0, i - 1));
								}
								if (e.key === "Enter" && hits[active]) {
									e.preventDefault();
									go(hits[active].slug);
								}
							},
							placeholder: "Team, nickname, or conference",
							className: "h-14 w-full bg-transparent pr-12 pl-11 text-base text-fg outline-none placeholder:text-faint"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "absolute right-3 top-1/2 -translate-y-1/2 text-faint hover:text-fg",
							"aria-label": "Close search",
							onClick: () => setOpen(false),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "max-h-[50vh] overflow-y-auto py-1",
					children: !teams ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "px-4 py-3 text-sm text-muted",
						children: "Loading the 138…"
					}) : hits.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "px-4 py-3 text-sm text-muted",
						children: "No team matches."
					}) : hits.map((t, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/teams/$slug",
						params: { slug: t.slug },
						onClick: () => setOpen(false),
						className: cn("flex items-center justify-between gap-3 px-4 py-2.5 text-sm", i === active ? "bg-raised text-fg" : "text-muted hover:bg-raised hover:text-fg"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-medium text-fg",
							children: t.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "ml-2 text-faint",
							children: t.conference
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-mono text-[11px] tabular text-faint",
							children: ["HX ", t.hxRank]
						})]
					}) }, t.slug))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "border-t border-line px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-faint",
					children: "⌘K · Enter opens the team page"
				})
			]
		})]
	}) : null] });
}
var CONFS = [
	"All",
	"SEC",
	"Big Ten",
	"ACC",
	"Big 12",
	"Independent",
	"Group of Five",
	"American",
	"Sun Belt",
	"MAC",
	"CUSA",
	"Mountain West",
	"Pac-12"
];
var G5 = /* @__PURE__ */ new Set([
	"Mountain West",
	"American",
	"Sun Belt",
	"CUSA",
	"MAC",
	"Pac-12"
]);
function parseConf(value) {
	return CONFS.includes(value) ? value : "All";
}
function inConf(conference, conf) {
	if (conf === "All") return true;
	if (conf === "Group of Five") return G5.has(conference);
	return conference === conf;
}
/** Five front-door links; everything else lives under More (and in the footer). */
var PRIMARY_NAV = [
	{
		to: "/",
		label: "Board"
	},
	{
		to: "/schedule",
		label: "Schedule"
	},
	{
		to: "/rankings",
		label: "Rankings"
	},
	{
		to: "/stats",
		label: "Stats"
	},
	{
		to: "/pickem",
		label: "Pick'em"
	}
];
var MORE_NAV = [
	{
		to: "/conferences",
		label: "Conference races"
	},
	{
		to: "/matchup",
		label: "Matchup"
	},
	{
		to: "/sim",
		label: "Simulations"
	},
	{
		to: "/coordinators",
		label: "Best coordinators"
	},
	{
		to: "/playbook",
		label: "Playbook Lab"
	},
	{
		to: "/recruiting",
		label: "Recruiting"
	},
	{
		to: "/talent",
		label: "Talent"
	},
	{
		to: "/accuracy",
		label: "Accuracy"
	},
	{
		to: "/model",
		label: "The Model"
	}
];
var NAV = [...PRIMARY_NAV, ...MORE_NAV];
function isActive(pathname, to) {
	return to === "/" ? pathname === "/" : pathname === to || pathname.startsWith(`${to}/`);
}
/**
* "More" menu without a menu library: the Vercel prebuilt function ships no node_modules,
* so any dependency the bundler leaves external (the Radix menu pulled in tslib) 500s every route.
*/
function MoreMenu({ pathname }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	const rootRef = (0, import_react.useRef)(null);
	const childActive = MORE_NAV.some((item) => isActive(pathname, item.to));
	(0, import_react.useEffect)(() => setOpen(false), [pathname]);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const onDown = (e) => {
			if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false);
		};
		const onKey = (e) => {
			if (e.key === "Escape") setOpen(false);
		};
		document.addEventListener("mousedown", onDown);
		document.addEventListener("keydown", onKey);
		return () => {
			document.removeEventListener("mousedown", onDown);
			document.removeEventListener("keydown", onKey);
		};
	}, [open]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref: rootRef,
		className: "relative",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			"aria-expanded": open,
			"aria-controls": "more-nav",
			onClick: () => setOpen((v) => !v),
			className: cn("relative flex h-11 items-center gap-1 whitespace-nowrap px-2.5 text-sm tracking-wide transition-colors duration-150", open || childActive ? "text-fg" : "text-muted hover:text-fg"),
			children: [
				"More",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
					className: cn("size-3.5 transition-transform duration-150", open && "rotate-180"),
					"aria-hidden": true
				}),
				childActive ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inset-x-2.5 -bottom-px h-px bg-accent" }) : null
			]
		}), open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			id: "more-nav",
			className: "absolute right-0 top-full z-50 mt-1.5 min-w-52 rounded-xl bg-surface p-1.5 shadow-[var(--shadow-border-hover)]",
			children: MORE_NAV.map((item) => {
				const active = isActive(pathname, item.to);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: item.to,
					"aria-current": active ? "page" : void 0,
					className: cn("flex h-11 items-center rounded-lg px-3 text-sm transition-colors duration-150 hover:bg-raised focus-visible:bg-raised", active ? "text-fg" : "text-muted hover:text-fg"),
					children: item.label
				}, item.to);
			})
		}) : null]
	});
}
function HashLogo({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to: "/",
		className: cn("flex items-center gap-2.5 text-fg", className),
		"aria-label": "HASHMARK home",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "flex h-7 items-end gap-[3px]",
			"aria-hidden": true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-5 w-[3px] rounded-full bg-accent" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-7 w-[3px] rounded-full bg-accent" })]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "font-display text-xl tracking-[0.18em]",
			children: "HASHMARK"
		})]
	});
}
function AppShell({ children }) {
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const [open, setOpen] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-dvh bg-bg text-fg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: "#main",
				className: "sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-accent focus:px-3 focus:py-2 focus:text-sm focus:text-accent-fg",
				children: "Skip to board"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "sticky top-0 z-40 border-b border-line bg-bg/92 backdrop-blur-md",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:h-16 sm:px-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HashLogo, {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
							className: "hidden items-center gap-1 lg:flex",
							"aria-label": "Primary",
							children: [PRIMARY_NAV.map((item) => {
								const active = isActive(pathname, item.to);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: item.to,
									"aria-current": active ? "page" : void 0,
									className: cn("relative flex h-11 items-center whitespace-nowrap px-2.5 text-sm tracking-wide transition-colors duration-150", active ? "text-fg" : "text-muted hover:text-fg"),
									children: [item.label, active ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inset-x-2.5 -bottom-px h-px bg-accent" }) : null]
								}, item.to);
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MoreMenu, { pathname })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1 sm:gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.16em] text-faint xl:inline",
									children: MODEL.weekLabel
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PinnedChip, {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeamFinder, {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									size: "icon",
									className: "lg:hidden",
									"aria-expanded": open,
									"aria-controls": "mobile-nav",
									"aria-label": open ? "Close menu" : "Open menu",
									onClick: () => setOpen((v) => !v),
									children: open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "size-5" })
								})
							]
						})
					]
				}), open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					id: "mobile-nav",
					className: "border-t border-line px-4 py-3 lg:hidden",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-col",
						children: NAV.map((item) => {
							const active = item.to === "/" ? pathname === "/" : pathname === item.to || pathname.startsWith(`${item.to}/`);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: item.to,
								onClick: () => setOpen(false),
								"aria-current": active ? "page" : void 0,
								className: cn("flex h-12 items-center justify-between border-b border-line text-base last:border-0", active ? "text-fg" : "text-muted"),
								children: [item.label, active ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "h-1.5 w-1.5 rounded-full bg-accent",
									"aria-hidden": true
								}) : null]
							}, item.to);
						})
					})
				}) : null]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				id: "main",
				className: "mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10",
				children
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "border-t border-line",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-muted sm:px-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-display tracking-[0.16em] text-faint",
								children: [
									"HASHMARK · HX ",
									MODEL.version,
									" · hashmarkcfb.com"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "mailto:hello@hashmarkcfb.com",
								className: "hover:text-fg",
								children: "hello@hashmarkcfb.com"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
							className: "flex flex-wrap gap-x-4 gap-y-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/",
									className: "hover:text-fg",
									children: "Board"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/schedule",
									className: "hover:text-fg",
									children: "Schedule"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/stories",
									className: "hover:text-fg",
									children: "Story archive"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/rankings",
									className: "hover:text-fg",
									children: "Rankings"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/matchup",
									className: "hover:text-fg",
									children: "Matchup"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/sim",
									className: "hover:text-fg",
									children: "Simulations"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/recruiting",
									className: "hover:text-fg",
									children: "Recruiting"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/talent",
									className: "hover:text-fg",
									children: "Talent"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/stats",
									className: "hover:text-fg",
									children: "Stats"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/stats/qb-leaders",
									className: "hover:text-fg",
									children: "QB stat leaders"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/stats/rushing-leaders",
									className: "hover:text-fg",
									children: "Rushing leaders"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/stats/receiving-leaders",
									className: "hover:text-fg",
									children: "Receiving leaders"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/stats/five-factors",
									className: "hover:text-fg",
									children: "Five Factors"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/coordinators",
									className: "hover:text-fg",
									children: "Best coordinators"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/coaches",
									className: "hover:text-fg",
									children: "Head coach before and after"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/playbook",
									className: "hover:text-fg",
									children: "Playbook Lab"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/conferences",
									className: "hover:text-fg",
									children: "Conference races"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/strength",
									className: "hover:text-fg",
									children: "Strength of record"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/accuracy",
									className: "hover:text-fg",
									children: "Accuracy"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/model",
									className: "hover:text-fg",
									children: "The Model"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs leading-relaxed text-faint",
							children: "Research desk. Not a sportsbook. HASHMARK does not take wagers or list a street line."
						})
					]
				})
			})
		]
	});
}
function PageHead({ kicker, title, lede, action }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "mb-8 max-w-2xl enter",
		children: [
			kicker ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-2 font-mono text-[11px] uppercase tracking-[0.18em] text-faint",
				children: kicker
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-4xl tracking-wide text-fg sm:text-5xl",
				children: title
			}),
			lede ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-base leading-relaxed text-muted",
				children: lede
			}) : null,
			action ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4",
				children: action
			}) : null
		]
	});
}
function Panel({ children, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: cn("rounded-xl bg-surface p-4 shadow-[var(--shadow-border)] sm:p-5", className),
		children
	});
}
var NICK_TO_SLUG = {
	tamu: "texas-am",
	"a m": "texas-am",
	"texas am": "texas-am",
	bama: "alabama",
	tide: "alabama",
	nd: "notre-dame",
	irish: "notre-dame",
	osu: "ohio-state",
	bucks: "ohio-state",
	buckeyes: "ohio-state",
	psu: "penn-state",
	nittany: "penn-state",
	olemiss: "ole-miss",
	"ole miss": "ole-miss",
	fsu: "florida-state",
	noles: "florida-state",
	uf: "florida",
	gators: "florida",
	canes: "miami",
	hurricanes: "miami",
	dawgs: "georgia",
	uga: "georgia",
	ducks: "oregon",
	hoosiers: "indiana",
	mizzou: "missouri",
	vols: "tennessee",
	vol: "tennessee",
	wazzu: "washington-state",
	pitt: "pittsburgh",
	gtech: "georgia-tech",
	gt: "georgia-tech",
	jmu: "james-madison",
	sdsu: "san-diego-state",
	wvu: "west-virginia",
	vt: "virginia-tech",
	uk: "kentucky",
	ou: "oklahoma",
	sooners: "oklahoma",
	ttu: "texas-tech",
	unc: "north-carolina",
	uw: "washington",
	cal: "california",
	uconn: "uconn",
	umass: "massachusetts",
	utsa: "utsa",
	byu: "byu",
	lsu: "lsu",
	usc: "usc",
	ucla: "ucla",
	tcu: "tcu"
};
function normQuery(s) {
	return s.toLowerCase().replace(/&/g, " ").replace(/[^a-z0-9]+/g, " ").trim();
}
function teamHaystack(t) {
	return normQuery([
		t.name,
		t.shortName,
		t.slug.replaceAll("-", " "),
		t.conference,
		t.mascot
	].filter(Boolean).join(" "));
}
function teamMatches(t, q) {
	const raw = normQuery(q);
	if (!raw) return true;
	if (NICK_TO_SLUG[raw] === t.slug) return true;
	const hay = teamHaystack(t);
	const compact = hay.replace(/ /g, "");
	const compactQ = raw.replace(/ /g, "");
	if (hay.includes(raw) || compactQ.length >= 3 && compact.includes(compactQ)) return true;
	return raw.split(" ").filter(Boolean).every((p) => hay.includes(p) || compact.includes(p));
}
function TeamSelect({ id, label, value, teams, onChange }) {
	const listId = `${id}-names`;
	const [query, setQuery] = (0, import_react.useState)("");
	const filtered = (0, import_react.useMemo)(() => query.trim() ? teams.filter((t) => teamMatches(t, query)) : teams, [teams, query]);
	const options = query.trim() && !filtered.some((t) => t.slug === value) ? [...filtered, ...teams.filter((t) => t.slug === value)] : filtered;
	function pick(slug) {
		onChange(slug);
		setQuery("");
	}
	function applyQuery(next) {
		setQuery(next);
		const q = normQuery(next);
		if (!q) return;
		const nick = NICK_TO_SLUG[q];
		if (nick && teams.some((t) => t.slug === nick)) {
			pick(nick);
			return;
		}
		const exact = teams.find((t) => normQuery(t.name) === q || normQuery(t.shortName ?? "") === q);
		if (exact) {
			pick(exact.slug);
			return;
		}
		const hits = teams.filter((t) => teamMatches(t, next));
		if (hits.length === 1) pick(hits[0].slug);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "block min-w-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "mb-2 block text-[11px] uppercase tracking-[0.14em] text-faint",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-faint" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						id: `${id}-search`,
						type: "search",
						list: listId,
						autoComplete: "off",
						spellCheck: false,
						placeholder: "Type a team, mascot, or nickname",
						"aria-label": `Search ${label} team`,
						value: query,
						onChange: (e) => applyQuery(e.target.value),
						onKeyDown: (e) => {
							if (e.key === "Enter") {
								e.preventDefault();
								if (filtered[0]) pick(filtered[0].slug);
							}
							if (e.key === "Escape") setQuery("");
						},
						className: "h-12 w-full rounded-lg bg-raised py-0 pr-10 pl-10 text-sm text-fg shadow-[var(--shadow-border)] outline-none placeholder:text-faint focus:shadow-[var(--shadow-border-hover)]"
					}),
					query ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": "Clear search",
						className: "absolute right-2 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center text-faint hover:text-fg",
						onClick: () => setQuery(""),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("datalist", {
						id: listId,
						children: teams.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: t.name }, t.slug))
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
				id,
				value,
				"aria-label": `${label} team`,
				onChange: (e) => pick(e.target.value),
				className: "h-12 w-full rounded-lg bg-raised px-3 text-sm text-fg shadow-[var(--shadow-border)] outline-none focus:shadow-[var(--shadow-border-hover)]",
				children: [options.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
					value: t.slug,
					children: [
						t.hxRank,
						". ",
						t.name,
						t.conference ? ` · ${t.conference}` : ""
					]
				}, t.slug)), options.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
					value,
					children: "No match"
				}) : null]
			})]
		})]
	});
}
/** Conference filter chips. Uses real links so the board filters on navigation, not only client state. */
function ConfPills({ value, to, searchFor }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "-mx-4 mb-5 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0",
		role: "tablist",
		"aria-label": "Conference",
		children: CONFS.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to,
			search: searchFor(c),
			role: "tab",
			"aria-selected": value === c,
			className: cn("inline-flex h-11 shrink-0 items-center rounded-full px-4 text-sm transition-colors duration-150 sm:h-9 sm:px-3.5", value === c ? "bg-accent text-accent-fg" : "bg-raised text-muted hover:text-fg"),
			children: c
		}, c))
	});
}
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/featured-jVhqAMz9.js
/**
* Last stamped AP ballot on the live board: the final regular-season AP poll (Week 15, Dec. 6), ESPN
* rankings API with an NCAA.com cross-check (25/25 ranks and points; no ties; through games Dec. 5).
* Source: data/week15_ap_top25_2026.json (migration 0128).
*/
var AP_STAMP = {
	week: 15,
	asOf: "Dec. 6",
	label: "Week 15 AP",
	columnHint: "W15 final",
	vsHx: "the final regular-season AP poll (Week 15, Dec. 6)",
	lede: "AP is the final regular-season poll (Week 15, Dec. 6). CFP is the committee's final ranking of Dec. 6 (Selection Sunday); the 12-team field is set."
};
/**
* Last stamped CFP committee ranking (top 25): the final ranking of Selection Sunday, Dec. 6, ESPN
* rankings API with an NCAA.com cross-check (25/25 ranks and records). The 12 seeds come from the
* same release (data/cfp_rankings_2026_12_06.json, migration 0128; see cfp-field.ts).
* The committee's number, not HASHMARK's — HX stays the only rating. The Dec. 1 file
* (cfp_rankings_2026_12_01.json) is what the HX 2026.8 10k sim started from.
*/
var CFP_STAMP = {
	release: "2026-12-06",
	asOf: "Dec. 6",
	label: "Final CFP rankings · Dec. 6",
	columnHint: "Final · Dec. 6"
};
/** Thursday night flag: Colorado at Georgia Tech, Bobby Dodd. */
var WEEK1_FLAG = {
	homeSlug: "georgia-tech",
	awaySlug: "colorado"
};
/**
* Friday ESPN: Pittsburgh at Virginia Tech. Schedule-page pin for
* `/schedule?w=5`. Fri 2026-10-02 18:00 CT · ESPN · VT −3.5 / 52.5.
* Historical Week 5 pin — home desk now uses WEEK6_FEATURED.
* BOARD_WEEK is 6.
*/
var WEEK5_FEATURED = {
	homeSlug: "virginia-tech",
	awaySlug: "pittsburgh"
};
/**
* Friday ESPN: Iowa State at BYU. Schedule-page pin for
* `/schedule?w=6` and the home desk featured card.
* Fri 2026-10-09 21:15 CT · ESPN · BYU −10.5 / 48.5
* (Oct 5 CLEAR restamp; was −14.5 / 50.5).
* Day-risk: HM labels Saturday, Oct 10; ESPN CT is Friday.
* Home desk FEATURED_SLATE_WEEK is 6 and prefers this pin over the
* earliest Week 6 kick. BOARD_WEEK is 6.
*/
var WEEK6_FEATURED = {
	homeSlug: "byu",
	awaySlug: "iowa-state"
};
/**
* Saturday ABC: Alabama at Tennessee, Neyland Stadium. Schedule-page pin for
* `/schedule?w=7` and the home desk featured card.
* Sat 2026-10-17 14:30 CT · ABC · ALA −6.5 / 55.5 (ESPN DraftKings = CBS
* Sports, 2026-10-11; migration 0057). Historical pin (FINAL).
*/
var WEEK7_FEATURED = {
	homeSlug: "tennessee",
	awaySlug: "alabama"
};
/**
* Saturday ABC: Ole Miss at Texas, DKR. Schedule-page pin for `/schedule?w=8`
* and the home desk featured card (best combined HX 2026.7 rank on the Week 8
* slate with a CLEAR kick + TV: HX #8 @ #5; AP #9 @ #7).
* Sat 2026-10-24 18:30 CT · ABC (ESPN = CBS Sports ET; migration 0064).
* Vegas blank: ESPN DraftKings and CBS Sports did not match exactly.
* Historical pin (FINAL).
*/
var WEEK8_FEATURED = {
	homeSlug: "texas",
	awaySlug: "ole-miss"
};
/**
* Saturday NBC: Ohio State at USC, LA Memorial Coliseum. Schedule-page pin for
* `/schedule?w=9` and the home desk featured card (best combined HX 2026.7 rank
* on the Week 9 slate with a CLEAR kick + TV: HX #2 @ #21; AP #3 @ #16).
* Sat 2026-10-31 18:30 CT · NBC (ESPN = CBS Sports ET; migration 0072).
* Vegas blank: no exact ESPN DraftKings = CBS Sports match.
* Historical pin (FINAL).
*/
var WEEK9_FEATURED = {
	homeSlug: "usc",
	awaySlug: "ohio-state"
};
/**
* Saturday CBS: Oregon at Ohio State, Ohio Stadium. Schedule-page pin for
* `/schedule?w=10` and the home desk featured card (best combined HX 2026.7 rank
* on the Week 10 slate with a CLEAR kick + TV: HX #4 @ #2; AP NR @ #2).
* Sat 2026-11-07 14:30 CT · CBS (ESPN = CBS Sports ET; migration 0080).
* Vegas blank: ESPN DraftKings (OSU −10.5, 45.5) and CBS Sports (−9.5, 46.5/47.5)
* did not match exactly.
* Historical pin (FINAL). Home desk FEATURED_SLATE_WEEK is 11.
*/
var WEEK10_FEATURED = {
	homeSlug: "ohio-state",
	awaySlug: "oregon"
};
/**
* Saturday FS1: Michigan at Oregon, Autzen Stadium. Schedule-page pin for
* `/schedule?w=11` and the home desk featured card (best combined HX 2026.7 rank
* on the Week 11 slate with a CLEAR kick + TV: HX #12 @ #4; AP NR @ NR).
* Sat 2026-11-14 14:30 CT · FS1 (ESPN = CBS Sports ET; migration 0087).
* Vegas blank: ESPN DraftKings (ORE −10.5, 41.5) and CBS Sports (o40.5 / u41.5)
* did not match exactly on the total.
* Historical pin (FINAL). Home desk FEATURED_SLATE_WEEK is 12.
*/
var WEEK11_FEATURED = {
	homeSlug: "oregon",
	awaySlug: "michigan"
};
/**
* Saturday ABC: LSU at Tennessee, Neyland Stadium. Schedule-page pin for
* `/schedule?w=12` and the home desk featured card (best combined HX 2026.8 rank
* on the Week 12 slate with a CLEAR kick + TV, on the 2026-11-15 refit board).
* Sat 2026-11-21 14:30 CT · ABC (ESPN scoreboard; migration 0101).
* Vegas blank: ESPN DraftKings (TENN −1.5, 46.5) is the only book posted; Bovada
* had no Week 12 line at the stamp, so no two-book exact match.
* Historical pin (FINAL). Home desk FEATURED_SLATE_WEEK is 13.
*/
var WEEK12_FEATURED = {
	homeSlug: "tennessee",
	awaySlug: "lsu"
};
/**
* Saturday ABC: Auburn at Alabama, Bryant-Denny Stadium (Iron Bowl). Schedule-page pin for
* `/schedule?w=13` and the home desk featured card (best combined HX 2026.8 rank on the
* Week 13 slate with a CLEAR kick + TV, on the 2026-11-22 refit board).
* Sat 2026-11-28 18:30 CT · ABC (ESPN scoreboard; migration 0111).
* Vegas blank: CFBD lists DraftKings only for Week 13 (no Bovada), so no two-book exact match.
* Historical pin (FINAL). Home desk FEATURED_SLATE_WEEK is 14.
*/
var WEEK13_FEATURED = {
	homeSlug: "alabama",
	awaySlug: "auburn"
};
/**
* Saturday ABC: Texas vs. Georgia, the SEC Championship at Mercedes-Benz Stadium (Atlanta, neutral).
* Schedule-page pin for `/schedule?w=14` and the home desk featured card (best combined HX 2026.8
* rank on the Week 14 title-game slate, with a CLEAR kick + TV, on the 2026-11-29 refit board).
* Sat 2026-12-05 15:00 CT (4 p.m. ET) · ABC (ESPN scoreboard; NCAA.com cross-check; migration 0119).
* Georgia is the listed home team (ESPN). Vegas blank: CFBD lists no line for this card and
* ESPN's only book is DraftKings, so no two-book exact match.
* Historical pin (FINAL). Home desk FEATURED_SLATE_WEEK is 15.
*/
var WEEK14_FEATURED = {
	homeSlug: "georgia",
	awaySlug: "texas"
};
/**
* Saturday CBS: Navy at Army, Army–Navy at MetLife Stadium (neutral). The only Week 15 FBS–FBS card.
* Sat 2026-12-12 14:00 CT (3 p.m. ET) · CBS (ESPN scoreboard; migration 0119). Army is the listed home team.
* Vegas blank (no two-book exact match). FINAL Army 27, Navy 24 (0130). Historical pin; home desk FEATURED_SLATE_WEEK is 16.
*/
var WEEK15_FEATURED = {
	homeSlug: "army",
	awaySlug: "navy"
};
/**
* Pre-kick Thursday books for Colorado at GT. Used only when the row has no
* stamped close. After kick the close is Georgia Tech −6.5 / 50.5 on games.vegas_*.
* Not a Week 2 featured path — do not invent a Week 2 book.
*/
var GT_THURSDAY_BOOK = {
	homeSlug: WEEK1_FLAG.homeSlug,
	awaySlug: WEEK1_FLAG.awaySlug,
	/** Home-perspective spread. Positive = Georgia Tech favored. */
	spread: 6.5,
	totalLow: 50.5,
	totalHigh: 51,
	opened: 7.5,
	label: "Current book",
	sources: "USA Today −6.5 / 51 · FanDuel and Action −6.5 / 50.5 · opened −7.5"
};
function isColoradoAtGt(g) {
	return g.homeSlug === WEEK1_FLAG.homeSlug && g.awaySlug === WEEK1_FLAG.awaySlug;
}
function isUpcomingKick(g, nowMs) {
	if (g.status === "final") return false;
	if (g.isFcs) return false;
	if (g.kickoffAt != null) return Date.parse(g.kickoffAt) > nowMs;
	return true;
}
/**
* Next upcoming non-final on a kick-sorted HASHMARK week slate.
* Prefers the earliest future `kickoffAt`; if the slate has dates but no
* times, takes the first non-final in slate order.
* Never a FINAL. Never an FCS stub (no invented HX). Does not invent Vegas or scores.
*/
function selectFeaturedKick(slate, nowMs) {
	const upcoming = slate.filter((g) => isUpcomingKick(g, nowMs));
	const timed = upcoming.filter((g) => g.kickoffAt != null);
	if (timed.length) return timed.reduce((a, b) => Date.parse(a.kickoffAt) <= Date.parse(b.kickoffAt) ? a : b);
	return upcoming[0] ?? null;
}
/**
* Board featured for the live featured slate (Week 16: bowls and the CFP first round).
* There is no Week 16 pin, so `selectWeekScopedFeatured(FEATURED_SLATE_WEEK, …)` is null and the
* card is the earliest upcoming kick (the next kick).
* Week 2–5 Research pins stay historical helpers. Never a FINAL. Never
* FCS. Never invent a book or matchup. Blank Vegas stays blank.
*/
function selectBoardFeaturedKick(slate, nowMs) {
	const pinned = selectWeekScopedFeatured(16, slate);
	if (pinned && isUpcomingKick(pinned, nowMs)) return pinned;
	return selectFeaturedKick(slate, nowMs);
}
function isPittsburghAtVirginiaTech(g) {
	return g.homeSlug === WEEK5_FEATURED.homeSlug && g.awaySlug === WEEK5_FEATURED.awaySlug;
}
function isIowaStateAtByu(g) {
	return g.homeSlug === WEEK6_FEATURED.homeSlug && g.awaySlug === WEEK6_FEATURED.awaySlug;
}
function isAlabamaAtTennessee(g) {
	return g.homeSlug === WEEK7_FEATURED.homeSlug && g.awaySlug === WEEK7_FEATURED.awaySlug;
}
function isOleMissAtTexas(g) {
	return g.homeSlug === WEEK8_FEATURED.homeSlug && g.awaySlug === WEEK8_FEATURED.awaySlug;
}
function isOhioStateAtUsc(g) {
	return g.homeSlug === WEEK9_FEATURED.homeSlug && g.awaySlug === WEEK9_FEATURED.awaySlug;
}
function isOregonAtOhioState(g) {
	return g.homeSlug === WEEK10_FEATURED.homeSlug && g.awaySlug === WEEK10_FEATURED.awaySlug;
}
function isMichiganAtOregon(g) {
	return g.homeSlug === WEEK11_FEATURED.homeSlug && g.awaySlug === WEEK11_FEATURED.awaySlug;
}
function isAuburnAtAlabama(g) {
	return g.homeSlug === WEEK13_FEATURED.homeSlug && g.awaySlug === WEEK13_FEATURED.awaySlug;
}
function isTexasAtGeorgia(g) {
	return g.homeSlug === WEEK14_FEATURED.homeSlug && g.awaySlug === WEEK14_FEATURED.awaySlug;
}
function isNavyAtArmy(g) {
	return g.homeSlug === WEEK15_FEATURED.homeSlug && g.awaySlug === WEEK15_FEATURED.awaySlug;
}
function isLsuAtTennessee(g) {
	return g.homeSlug === WEEK12_FEATURED.homeSlug && g.awaySlug === WEEK12_FEATURED.awaySlug;
}
/**
* Featured card scoped to the schedule week being viewed.
* Week 5 pins Pittsburgh @ Virginia Tech (CLEAR), even though WKU @ NMSU
* kicks earlier. Week 6 pins Iowa State @ BYU (CLEAR), even though midweek
* cards kick earlier. Week 7 pins Alabama @ Tennessee. Week 8 pins Ole Miss @ Texas.
* Week 9 pins Ohio State @ USC. Week 10 pins Oregon @ Ohio State.
* Week 11 pins Michigan @ Oregon. Week 12 pins LSU @ Tennessee. Week 13 pins Auburn @ Alabama. Week 14 pins Texas @ Georgia (SEC Championship). Week 15 pins Navy @ Army.
* Week 16 (bowls and CFP) has no pin: the homepage desk uses FEATURED_SLATE_WEEK (16) and the next-kick
* fallback in `selectBoardFeaturedKick`. Never invents a matchup.
*/
function selectWeekScopedFeatured(week, slate) {
	if (week === 5) return slate.find((g) => !g.isFcs && g.status !== "final" && isPittsburghAtVirginiaTech(g)) ?? null;
	if (week === 6) return slate.find((g) => !g.isFcs && g.status !== "final" && isIowaStateAtByu(g)) ?? null;
	if (week === 7) return slate.find((g) => !g.isFcs && g.status !== "final" && isAlabamaAtTennessee(g)) ?? null;
	if (week === 8) return slate.find((g) => !g.isFcs && g.status !== "final" && isOleMissAtTexas(g)) ?? null;
	if (week === 9) return slate.find((g) => !g.isFcs && g.status !== "final" && isOhioStateAtUsc(g)) ?? null;
	if (week === 10) return slate.find((g) => !g.isFcs && g.status !== "final" && isOregonAtOhioState(g)) ?? null;
	if (week === 11) return slate.find((g) => !g.isFcs && g.status !== "final" && isMichiganAtOregon(g)) ?? null;
	if (week === 12) return slate.find((g) => !g.isFcs && g.status !== "final" && isLsuAtTennessee(g)) ?? null;
	if (week === 13) return slate.find((g) => !g.isFcs && g.status !== "final" && isAuburnAtAlabama(g)) ?? null;
	if (week === 14) return slate.find((g) => !g.isFcs && g.status !== "final" && isTexasAtGeorgia(g)) ?? null;
	if (week === 15) return slate.find((g) => !g.isFcs && g.status !== "final" && isNavyAtArmy(g)) ?? null;
	return null;
}
/** Same rule as hashmarkWeekFromRow: Aug 29–30 2026 is Week 0. */
function featuredSlateWeek(g) {
	return g.kickoffDate <= "2026-08-30" ? 0 : g.week;
}
/** Stamped close when present. Unstamped GT still shows the pre-kick current book. Never invent. */
function featuredBook(g) {
	if (g.vegasSpread != null || g.vegasTotal != null) {
		const total = g.vegasTotal == null ? "—" : String(g.vegasTotal);
		return {
			kind: "close",
			label: "Vegas",
			spread: g.vegasSpread ?? 0,
			total,
			note: null
		};
	}
	if (isColoradoAtGt(g)) return {
		kind: "current",
		label: GT_THURSDAY_BOOK.label,
		spread: GT_THURSDAY_BOOK.spread,
		total: `${GT_THURSDAY_BOOK.totalLow}–${GT_THURSDAY_BOOK.totalHigh}`,
		note: `${GT_THURSDAY_BOOK.sources}. Not a close until kick.`
	};
	return null;
}
function favoriteLine(homeShort, awayShort, spread) {
	if (Math.abs(spread) < .05) return "PK";
	return spread > 0 ? `${homeShort} −${spread.toFixed(1)}` : `${awayShort} −${(-spread).toFixed(1)}`;
}
/** Vegas cell parts: favorite line as the value, total underneath; null when nothing is stamped. */
function vegasParts(line, total) {
	if (line) return {
		value: line,
		sub: total != null ? `O/U ${total.toFixed(1)}` : null
	};
	if (total != null) return {
		value: `O/U ${total.toFixed(1)}`,
		sub: null
	};
	return {
		value: null,
		sub: null
	};
}
/** Same-favorite gap vs the current book. Null when sides disagree or no book. */
function spreadGap(hxSpread, bookSpread) {
	if (Math.abs(hxSpread) < .05 || Math.abs(bookSpread) < .05) return null;
	if (hxSpread > 0 !== bookSpread > 0) return null;
	return Math.round((hxSpread - bookSpread) * 10) / 10;
}
/** Same-favorite gap of at least SPREAD_GAP_MIN_PTS. A 0.0 gap (HX = Vegas) is not a flag. */
function isNotableSpreadGap(hxSpread, bookSpread) {
	const gap = spreadGap(hxSpread, bookSpread);
	return gap != null && Math.abs(gap) >= 4;
}
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/seo-Knfee34-.js
/**
* Per-route head tags: title, description, canonical, Open Graph and Twitter.
* The root route sets site-wide defaults only (no canonical, no og:url); every page
* route spreads seo(...) into its head() so each URL gets its own canonical and card.
* TanStack dedupes title and meta by name/property with the deepest route winning;
* links are not deduped, so canonical must live only here.
*/
var SITE_URL = "https://hashmarkcfb.com";
`${SITE_URL}`;
function canonicalUrl(path) {
	const clean = path.split(/[?#]/)[0] || "/";
	return clean === "/" ? `${SITE_URL}/` : `${SITE_URL}${clean.replace(/\/+$/, "")}`;
}
function seo({ path, title, description, noindex, image }) {
	const url = canonicalUrl(path);
	return {
		meta: [
			{ title },
			{
				name: "description",
				content: description
			},
			...noindex ? [{
				name: "robots",
				content: "noindex,follow"
			}] : [],
			{
				property: "og:title",
				content: title
			},
			{
				property: "og:description",
				content: description
			},
			{
				property: "og:url",
				content: url
			},
			{
				name: "twitter:title",
				content: title
			},
			{
				name: "twitter:description",
				content: description
			},
			...image ? [{
				property: "og:image",
				content: `${SITE_URL}${image}`
			}, {
				name: "twitter:image",
				content: `${SITE_URL}${image}`
			}] : []
		],
		links: [{
			rel: "canonical",
			href: url
		}]
	};
}
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/stats-queries-Q1dWrMrw.js
/** One /stats tab: rows joined to team name, conference, and color. Data file stays server-side. */
var getStatsTab = createServerFn({ method: "GET" }).validator(object({ tab: _enum(STAT_TABS) })).handler(createSsrRpc("1bcb5614a4b0c0e964e8cd896b3f3adeb70bf0346ddda783d7bc1ff58e3f503e"));
/** Team-page advanced block (CFBD metrics with FBS rank), or null when the team has no row. */
var getTeamAdvanced = createServerFn({ method: "GET" }).validator(object({ slug: string().min(1) })).handler(createSsrRpc("f39ad56d3d347de0a6b25c8e8ad2766460a4dc12615fb1f0df56124407037068"));
/** Matchup unit-vs-unit edges from the committed stats file, or null when a team has no row. */
var getMatchupEdges = createServerFn({ method: "GET" }).validator(object({
	home: string().min(1),
	away: string().min(1)
})).handler(createSsrRpc("15966f3ae068c05fe480bee351a575db8156272dddcf0f8d17efa1eb37487af2"));
/** HASHMARK QB Desk for one QB (key = name + team slug); unknown keys fall back to the default QB. */
var getQbDesk = createServerFn({ method: "GET" }).validator(object({ qb: string().max(120).optional() })).handler(createSsrRpc("f650f8727ec4c385aa32dd5d363114aa5ed2dd96dbe9e99041a4fe01dc40aa63"));
/**
* QB stat leaderboard: qualified QBs sorted by one real stat, FBS ranks on every column, plus team record and
* HX rank as context. `limit` trims the list (the board's compact module asks for 5).
*/
var getQbLeaders = createServerFn({ method: "GET" }).validator(object({
	sort: _enum(LEADER_SORTS).optional(),
	limit: number().int().min(1).max(250).optional()
})).handler(createSsrRpc("fa38ba192c4a8331fcc33cbcb432a5ed273c560940b3568ba3260dc9f3db3d75"));
/**
* Rusher / receiver stat leaderboards: every qualified FBS player for the board (same qualifier as /stats),
* raw season values plus team record and HX rank as context. Group, scope, sort, and ranks are computed
* client-side by viewPos (pure), so filters do not refetch.
*/
var getPosLeaders = createServerFn({ method: "GET" }).validator(object({ pos: _enum(POS_BOARDS) })).handler(createSsrRpc("220b891fa1b2c877e58974174eb860fa929c44aad8b70cb2cca723e72ab63e4c"));
/** Game-by-game box lines for one player on the rusher / receiver boards (key = `name|slug`), or null. */
var getPlayerGameLog = createServerFn({ method: "GET" }).validator(object({
	pos: _enum(POS_BOARDS),
	key: string().min(3).max(200)
})).handler(createSsrRpc("f02fcd197bdd92dee70be7603963f1e133990bb6ad49dc47ee80efea7152b19f"));
/** /coordinators: every FBS unit's 2026 production with its listed coordinator, plus 2024–26 coordinator records. */
/** Team page: each side's 2026 unit numbers next to its listed coordinator's track record (from /coordinators data). */
var getTeamCoordinators = createServerFn({ method: "GET" }).validator(object({ slug: string().min(1) })).handler(createSsrRpc("0fcf75150a0915af7905f243f7678498d03b11384ffac4f4f719d5df78fa756e"));
var getCoordinators = createServerFn({ method: "GET" }).handler(createSsrRpc("7feab1b7a8f5e53284a47e583da371c3b7e969ae603d2138ff423f45a363aa52"));
/** /coaches: every current FBS head coach with matched before/after windows, plus team names and the live HX rank. */
var getCoaches = createServerFn({ method: "GET" }).handler(createSsrRpc("1a70431e2dc272ca35156651201ec3f70739a748ebc41d1c5868f8ce3c46c5a8"));
/** Five Factors board: every FBS team's raw efficiency, explosiveness, field position, finishing and turnover numbers. Views are computed client-side. */
var getFiveFactors = createServerFn({ method: "GET" }).handler(createSsrRpc("7cba28caef6366f2b3b9e0aa127de363c311313e22ff03bd2002ee536b45f7a5"));
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/landscape-queries-BUQVOWus.js
/** FBS Landscape payload: every FBS team's real unit stats, HX rank/rating and schedule played. Data files stay server-side. */
var getLandscape = createServerFn({ method: "GET" }).handler(createSsrRpc("60e35b2ffd644ddb2e83807be9a0fb1d04e3409a5ee71a6e5f49ce16c53bbcd1"));
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/conf-races-NdUjRkLp.js
var conf_races_2026_default = {
	meta: {
		"n_sims": 1e4,
		"seed": 20261112,
		"hx_stamp": "HX 2026.8",
		"as_of": "2026-12-13",
		"as_of_tz": "America/Chicago",
		"source": "data/sim_10k_2026_hx2026_8.json",
		"title_game_rule": "Every league uses its real, announced title game once the matchup is set (home field where the league plays on campus, neutral otherwise). Before that, the top two by simulated conference win % (then conference wins, then HX, then a coin flip) meet at a neutral site, a simplified tiebreak rather than each league's full rulebook.",
		"ccg_matchups": "Set title games: ACC Wake Forest vs Miami · American North Texas vs UTSA · Big 12 Texas Tech vs Utah · Big Ten Indiana vs UCLA · CUSA Jacksonville State vs Liberty · MAC Toledo vs Buffalo · Mountain West North Dakota State vs New Mexico · Pac-12 San Diego State vs Boise State · SEC Texas vs Georgia · Sun Belt Louisiana Tech vs Georgia Southern.",
		"conference_games": "Conference records count only games the league counts (the Week 13 Pac-12 crossover rematches and North Dakota State at San José State are nonconference).",
		"independents": "Independents have no conference race.",
		"note": "Conference title odds are the same numbers as the 10k sim file. National title odds are not shown here."
	},
	teams: [
		{
			"slug": "air-force",
			"conference": "Mountain West",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 5,
			"conf_l_now": 3,
			"proj_conf_w": 5,
			"proj_conf_l": 3,
			"proj_wins": 9.334
		},
		{
			"slug": "akron",
			"conference": "MAC",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 1,
			"conf_l_now": 7,
			"proj_conf_w": 1,
			"proj_conf_l": 7,
			"proj_wins": 2
		},
		{
			"slug": "alabama",
			"conference": "SEC",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 6,
			"conf_l_now": 3,
			"proj_conf_w": 6,
			"proj_conf_l": 3,
			"proj_wins": 9.867
		},
		{
			"slug": "app-state",
			"conference": "Sun Belt",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 4,
			"conf_l_now": 4,
			"proj_conf_w": 4,
			"proj_conf_l": 4,
			"proj_wins": 7.502
		},
		{
			"slug": "arizona",
			"conference": "Big 12",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 6,
			"conf_l_now": 3,
			"proj_conf_w": 6,
			"proj_conf_l": 3,
			"proj_wins": 9.607
		},
		{
			"slug": "arizona-state",
			"conference": "Big 12",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 4,
			"conf_l_now": 5,
			"proj_conf_w": 4,
			"proj_conf_l": 5,
			"proj_wins": 6.343
		},
		{
			"slug": "arkansas",
			"conference": "SEC",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 2,
			"conf_l_now": 7,
			"proj_conf_w": 2,
			"proj_conf_l": 7,
			"proj_wins": 4
		},
		{
			"slug": "arkansas-state",
			"conference": "Sun Belt",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 3,
			"conf_l_now": 5,
			"proj_conf_w": 3,
			"proj_conf_l": 5,
			"proj_wins": 5
		},
		{
			"slug": "army",
			"conference": "American",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 6,
			"conf_l_now": 3,
			"proj_conf_w": 6,
			"proj_conf_l": 3,
			"proj_wins": 7.391
		},
		{
			"slug": "auburn",
			"conference": "SEC",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 5,
			"conf_l_now": 4,
			"proj_conf_w": 5,
			"proj_conf_l": 4,
			"proj_wins": 8.451
		},
		{
			"slug": "ball-state",
			"conference": "MAC",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 2,
			"conf_l_now": 6,
			"proj_conf_w": 2,
			"proj_conf_l": 6,
			"proj_wins": 3
		},
		{
			"slug": "baylor",
			"conference": "Big 12",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 4,
			"conf_l_now": 5,
			"proj_conf_w": 4,
			"proj_conf_l": 5,
			"proj_wins": 6.418
		},
		{
			"slug": "boise-state",
			"conference": "Pac-12",
			"make_ccg": 100,
			"conf_title": 100,
			"conf_w_now": 6,
			"conf_l_now": 1,
			"proj_conf_w": 6,
			"proj_conf_l": 1,
			"proj_wins": 11.219
		},
		{
			"slug": "boston-college",
			"conference": "ACC",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 3,
			"conf_l_now": 5,
			"proj_conf_w": 3,
			"proj_conf_l": 5,
			"proj_wins": 5
		},
		{
			"slug": "bowling-green",
			"conference": "MAC",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 3,
			"conf_l_now": 5,
			"proj_conf_w": 3,
			"proj_conf_l": 5,
			"proj_wins": 3
		},
		{
			"slug": "buffalo",
			"conference": "MAC",
			"make_ccg": 100,
			"conf_title": 0,
			"conf_w_now": 7,
			"conf_l_now": 1,
			"proj_conf_w": 7,
			"proj_conf_l": 1,
			"proj_wins": 9.391
		},
		{
			"slug": "byu",
			"conference": "Big 12",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 7,
			"conf_l_now": 2,
			"proj_conf_w": 7,
			"proj_conf_l": 2,
			"proj_wins": 10.536
		},
		{
			"slug": "california",
			"conference": "ACC",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 3,
			"conf_l_now": 6,
			"proj_conf_w": 3,
			"proj_conf_l": 6,
			"proj_wins": 4
		},
		{
			"slug": "central-michigan",
			"conference": "MAC",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 4,
			"conf_l_now": 4,
			"proj_conf_w": 4,
			"proj_conf_l": 4,
			"proj_wins": 6.515
		},
		{
			"slug": "charlotte",
			"conference": "American",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 1,
			"conf_l_now": 7,
			"proj_conf_w": 1,
			"proj_conf_l": 7,
			"proj_wins": 1
		},
		{
			"slug": "cincinnati",
			"conference": "Big 12",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 3,
			"conf_l_now": 6,
			"proj_conf_w": 3,
			"proj_conf_l": 6,
			"proj_wins": 6.133
		},
		{
			"slug": "clemson",
			"conference": "ACC",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 5,
			"conf_l_now": 3,
			"proj_conf_w": 5,
			"proj_conf_l": 3,
			"proj_wins": 8.461
		},
		{
			"slug": "coastal-carolina",
			"conference": "Sun Belt",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 3,
			"conf_l_now": 5,
			"proj_conf_w": 3,
			"proj_conf_l": 5,
			"proj_wins": 4
		},
		{
			"slug": "colorado",
			"conference": "Big 12",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 3,
			"conf_l_now": 6,
			"proj_conf_w": 3,
			"proj_conf_l": 6,
			"proj_wins": 5
		},
		{
			"slug": "colorado-state",
			"conference": "Pac-12",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 1,
			"conf_l_now": 6,
			"proj_conf_w": 1,
			"proj_conf_l": 6,
			"proj_wins": 3
		},
		{
			"slug": "delaware",
			"conference": "CUSA",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 4,
			"conf_l_now": 4,
			"proj_conf_w": 4,
			"proj_conf_l": 4,
			"proj_wins": 6.466
		},
		{
			"slug": "duke",
			"conference": "ACC",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 4,
			"conf_l_now": 5,
			"proj_conf_w": 4,
			"proj_conf_l": 5,
			"proj_wins": 7.393
		},
		{
			"slug": "east-carolina",
			"conference": "American",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 5,
			"conf_l_now": 3,
			"proj_conf_w": 5,
			"proj_conf_l": 3,
			"proj_wins": 7.193
		},
		{
			"slug": "eastern-michigan",
			"conference": "MAC",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 4,
			"conf_l_now": 4,
			"proj_conf_w": 4,
			"proj_conf_l": 4,
			"proj_wins": 5
		},
		{
			"slug": "fiu",
			"conference": "CUSA",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 3,
			"conf_l_now": 5,
			"proj_conf_w": 3,
			"proj_conf_l": 5,
			"proj_wins": 5
		},
		{
			"slug": "florida",
			"conference": "SEC",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 5,
			"conf_l_now": 4,
			"proj_conf_w": 5,
			"proj_conf_l": 4,
			"proj_wins": 8.535
		},
		{
			"slug": "florida-atlantic",
			"conference": "American",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 5,
			"conf_l_now": 3,
			"proj_conf_w": 5,
			"proj_conf_l": 3,
			"proj_wins": 8.601
		},
		{
			"slug": "florida-state",
			"conference": "ACC",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 3,
			"conf_l_now": 5,
			"proj_conf_w": 3,
			"proj_conf_l": 5,
			"proj_wins": 5
		},
		{
			"slug": "fresno-state",
			"conference": "Pac-12",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 3,
			"conf_l_now": 4,
			"proj_conf_w": 3,
			"proj_conf_l": 4,
			"proj_wins": 6.647
		},
		{
			"slug": "georgia",
			"conference": "SEC",
			"make_ccg": 100,
			"conf_title": 100,
			"conf_w_now": 8,
			"conf_l_now": 1,
			"proj_conf_w": 8,
			"proj_conf_l": 1,
			"proj_wins": 12
		},
		{
			"slug": "georgia-southern",
			"conference": "Sun Belt",
			"make_ccg": 100,
			"conf_title": 100,
			"conf_w_now": 7,
			"conf_l_now": 1,
			"proj_conf_w": 7,
			"proj_conf_l": 1,
			"proj_wins": 9.609
		},
		{
			"slug": "georgia-state",
			"conference": "Sun Belt",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 2,
			"conf_l_now": 6,
			"proj_conf_w": 2,
			"proj_conf_l": 6,
			"proj_wins": 5
		},
		{
			"slug": "georgia-tech",
			"conference": "ACC",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 2,
			"conf_l_now": 6,
			"proj_conf_w": 2,
			"proj_conf_l": 6,
			"proj_wins": 3
		},
		{
			"slug": "hawaii",
			"conference": "Mountain West",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 2,
			"conf_l_now": 6,
			"proj_conf_w": 2,
			"proj_conf_l": 6,
			"proj_wins": 4
		},
		{
			"slug": "houston",
			"conference": "Big 12",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 6,
			"conf_l_now": 3,
			"proj_conf_w": 6,
			"proj_conf_l": 3,
			"proj_wins": 9.36
		},
		{
			"slug": "illinois",
			"conference": "Big Ten",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 4,
			"conf_l_now": 5,
			"proj_conf_w": 4,
			"proj_conf_l": 5,
			"proj_wins": 6.462
		},
		{
			"slug": "indiana",
			"conference": "Big Ten",
			"make_ccg": 100,
			"conf_title": 100,
			"conf_w_now": 7,
			"conf_l_now": 2,
			"proj_conf_w": 7,
			"proj_conf_l": 2,
			"proj_wins": 11.464
		},
		{
			"slug": "iowa",
			"conference": "Big Ten",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 7,
			"conf_l_now": 2,
			"proj_conf_w": 7,
			"proj_conf_l": 2,
			"proj_wins": 10.32
		},
		{
			"slug": "iowa-state",
			"conference": "Big 12",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 4,
			"conf_l_now": 5,
			"proj_conf_w": 4,
			"proj_conf_l": 5,
			"proj_wins": 6.209
		},
		{
			"slug": "jacksonville-state",
			"conference": "CUSA",
			"make_ccg": 100,
			"conf_title": 100,
			"conf_w_now": 7,
			"conf_l_now": 1,
			"proj_conf_w": 7,
			"proj_conf_l": 1,
			"proj_wins": 10.471
		},
		{
			"slug": "james-madison",
			"conference": "Sun Belt",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 6,
			"conf_l_now": 2,
			"proj_conf_w": 6,
			"proj_conf_l": 2,
			"proj_wins": 9.617
		},
		{
			"slug": "kansas",
			"conference": "Big 12",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 2,
			"conf_l_now": 7,
			"proj_conf_w": 2,
			"proj_conf_l": 7,
			"proj_wins": 4
		},
		{
			"slug": "kansas-state",
			"conference": "Big 12",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 1,
			"conf_l_now": 8,
			"proj_conf_w": 1,
			"proj_conf_l": 8,
			"proj_wins": 4
		},
		{
			"slug": "kennesaw-state",
			"conference": "CUSA",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 5,
			"conf_l_now": 3,
			"proj_conf_w": 5,
			"proj_conf_l": 3,
			"proj_wins": 6.347
		},
		{
			"slug": "kent-state",
			"conference": "MAC",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 2,
			"conf_l_now": 6,
			"proj_conf_w": 2,
			"proj_conf_l": 6,
			"proj_wins": 3
		},
		{
			"slug": "kentucky",
			"conference": "SEC",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 5,
			"conf_l_now": 4,
			"proj_conf_w": 5,
			"proj_conf_l": 4,
			"proj_wins": 8.51
		},
		{
			"slug": "liberty",
			"conference": "CUSA",
			"make_ccg": 100,
			"conf_title": 0,
			"conf_w_now": 8,
			"conf_l_now": 0,
			"proj_conf_w": 8,
			"proj_conf_l": 0,
			"proj_wins": 11.547
		},
		{
			"slug": "louisiana",
			"conference": "Sun Belt",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 6,
			"conf_l_now": 2,
			"proj_conf_w": 6,
			"proj_conf_l": 2,
			"proj_wins": 9.529
		},
		{
			"slug": "louisiana-tech",
			"conference": "Sun Belt",
			"make_ccg": 100,
			"conf_title": 0,
			"conf_w_now": 7,
			"conf_l_now": 1,
			"proj_conf_w": 7,
			"proj_conf_l": 1,
			"proj_wins": 9.467
		},
		{
			"slug": "louisville",
			"conference": "ACC",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 7,
			"conf_l_now": 2,
			"proj_conf_w": 7,
			"proj_conf_l": 2,
			"proj_wins": 8.549
		},
		{
			"slug": "lsu",
			"conference": "SEC",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 4,
			"conf_l_now": 5,
			"proj_conf_w": 4,
			"proj_conf_l": 5,
			"proj_wins": 7.791
		},
		{
			"slug": "marshall",
			"conference": "Sun Belt",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 4,
			"conf_l_now": 4,
			"proj_conf_w": 4,
			"proj_conf_l": 4,
			"proj_wins": 7.485
		},
		{
			"slug": "maryland",
			"conference": "Big Ten",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 2,
			"conf_l_now": 7,
			"proj_conf_w": 2,
			"proj_conf_l": 7,
			"proj_wins": 4
		},
		{
			"slug": "massachusetts",
			"conference": "MAC",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 3,
			"conf_l_now": 5,
			"proj_conf_w": 3,
			"proj_conf_l": 5,
			"proj_wins": 6
		},
		{
			"slug": "memphis",
			"conference": "American",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 5,
			"conf_l_now": 3,
			"proj_conf_w": 5,
			"proj_conf_l": 3,
			"proj_wins": 8.533
		},
		{
			"slug": "miami",
			"conference": "ACC",
			"make_ccg": 100,
			"conf_title": 0,
			"conf_w_now": 9,
			"conf_l_now": 0,
			"proj_conf_w": 9,
			"proj_conf_l": 0,
			"proj_wins": 11.63
		},
		{
			"slug": "miami-oh",
			"conference": "MAC",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 6,
			"conf_l_now": 2,
			"proj_conf_w": 6,
			"proj_conf_l": 2,
			"proj_wins": 8.534
		},
		{
			"slug": "michigan",
			"conference": "Big Ten",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 3,
			"conf_l_now": 6,
			"proj_conf_w": 3,
			"proj_conf_l": 6,
			"proj_wins": 6
		},
		{
			"slug": "michigan-state",
			"conference": "Big Ten",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 2,
			"conf_l_now": 7,
			"proj_conf_w": 2,
			"proj_conf_l": 7,
			"proj_wins": 4
		},
		{
			"slug": "middle-tennessee",
			"conference": "CUSA",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 5,
			"conf_l_now": 3,
			"proj_conf_w": 5,
			"proj_conf_l": 3,
			"proj_wins": 7.499
		},
		{
			"slug": "minnesota",
			"conference": "Big Ten",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 4,
			"conf_l_now": 5,
			"proj_conf_w": 4,
			"proj_conf_l": 5,
			"proj_wins": 6.487
		},
		{
			"slug": "mississippi-state",
			"conference": "SEC",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 2,
			"conf_l_now": 7,
			"proj_conf_w": 2,
			"proj_conf_l": 7,
			"proj_wins": 5
		},
		{
			"slug": "missouri",
			"conference": "SEC",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 4,
			"conf_l_now": 5,
			"proj_conf_w": 4,
			"proj_conf_l": 5,
			"proj_wins": 7.582
		},
		{
			"slug": "missouri-state",
			"conference": "CUSA",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 3,
			"conf_l_now": 5,
			"proj_conf_w": 3,
			"proj_conf_l": 5,
			"proj_wins": 4
		},
		{
			"slug": "navy",
			"conference": "American",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 4,
			"conf_l_now": 5,
			"proj_conf_w": 4,
			"proj_conf_l": 5,
			"proj_wins": 5
		},
		{
			"slug": "nc-state",
			"conference": "ACC",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 3,
			"conf_l_now": 6,
			"proj_conf_w": 3,
			"proj_conf_l": 6,
			"proj_wins": 5
		},
		{
			"slug": "nebraska",
			"conference": "Big Ten",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 4,
			"conf_l_now": 5,
			"proj_conf_w": 4,
			"proj_conf_l": 5,
			"proj_wins": 7.465
		},
		{
			"slug": "nevada",
			"conference": "Mountain West",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 4,
			"conf_l_now": 4,
			"proj_conf_w": 4,
			"proj_conf_l": 4,
			"proj_wins": 5
		},
		{
			"slug": "new-mexico",
			"conference": "Mountain West",
			"make_ccg": 100,
			"conf_title": 100,
			"conf_w_now": 7,
			"conf_l_now": 1,
			"proj_conf_w": 7,
			"proj_conf_l": 1,
			"proj_wins": 11.453
		},
		{
			"slug": "new-mexico-state",
			"conference": "CUSA",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 2,
			"conf_l_now": 6,
			"proj_conf_w": 2,
			"proj_conf_l": 6,
			"proj_wins": 3
		},
		{
			"slug": "north-carolina",
			"conference": "ACC",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 3,
			"conf_l_now": 5,
			"proj_conf_w": 3,
			"proj_conf_l": 5,
			"proj_wins": 6.538
		},
		{
			"slug": "north-dakota-state",
			"conference": "Mountain West",
			"make_ccg": 100,
			"conf_title": 0,
			"conf_w_now": 6,
			"conf_l_now": 2,
			"proj_conf_w": 6,
			"proj_conf_l": 2,
			"proj_wins": 10.633
		},
		{
			"slug": "north-texas",
			"conference": "American",
			"make_ccg": 100,
			"conf_title": 0,
			"conf_w_now": 6,
			"conf_l_now": 2,
			"proj_conf_w": 6,
			"proj_conf_l": 2,
			"proj_wins": 8.609
		},
		{
			"slug": "northern-illinois",
			"conference": "Mountain West",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 1,
			"conf_l_now": 7,
			"proj_conf_w": 1,
			"proj_conf_l": 7,
			"proj_wins": 1
		},
		{
			"slug": "northwestern",
			"conference": "Big Ten",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 4,
			"conf_l_now": 5,
			"proj_conf_w": 4,
			"proj_conf_l": 5,
			"proj_wins": 7.624
		},
		{
			"slug": "notre-dame",
			"conference": "Independent",
			"make_ccg": null,
			"conf_title": null,
			"conf_w_now": 0,
			"conf_l_now": 0,
			"proj_conf_w": 0,
			"proj_conf_l": 0,
			"proj_wins": 11
		},
		{
			"slug": "ohio",
			"conference": "MAC",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 6,
			"conf_l_now": 2,
			"proj_conf_w": 6,
			"proj_conf_l": 2,
			"proj_wins": 8.367
		},
		{
			"slug": "ohio-state",
			"conference": "Big Ten",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 6,
			"conf_l_now": 3,
			"proj_conf_w": 6,
			"proj_conf_l": 3,
			"proj_wins": 8
		},
		{
			"slug": "oklahoma",
			"conference": "SEC",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 6,
			"conf_l_now": 3,
			"proj_conf_w": 6,
			"proj_conf_l": 3,
			"proj_wins": 8.55
		},
		{
			"slug": "oklahoma-state",
			"conference": "Big 12",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 6,
			"conf_l_now": 3,
			"proj_conf_w": 6,
			"proj_conf_l": 3,
			"proj_wins": 8.539
		},
		{
			"slug": "old-dominion",
			"conference": "Sun Belt",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 2,
			"conf_l_now": 6,
			"proj_conf_w": 2,
			"proj_conf_l": 6,
			"proj_wins": 3
		},
		{
			"slug": "ole-miss",
			"conference": "SEC",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 5,
			"conf_l_now": 4,
			"proj_conf_w": 5,
			"proj_conf_l": 4,
			"proj_wins": 8.593
		},
		{
			"slug": "oregon",
			"conference": "Big Ten",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 6,
			"conf_l_now": 3,
			"proj_conf_w": 6,
			"proj_conf_l": 3,
			"proj_wins": 8.64
		},
		{
			"slug": "oregon-state",
			"conference": "Pac-12",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 4,
			"conf_l_now": 3,
			"proj_conf_w": 4,
			"proj_conf_l": 3,
			"proj_wins": 7.604
		},
		{
			"slug": "penn-state",
			"conference": "Big Ten",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 4,
			"conf_l_now": 5,
			"proj_conf_w": 4,
			"proj_conf_l": 5,
			"proj_wins": 7.49
		},
		{
			"slug": "pittsburgh",
			"conference": "ACC",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 3,
			"conf_l_now": 6,
			"proj_conf_w": 3,
			"proj_conf_l": 6,
			"proj_wins": 6.383
		},
		{
			"slug": "purdue",
			"conference": "Big Ten",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 2,
			"conf_l_now": 7,
			"proj_conf_w": 2,
			"proj_conf_l": 7,
			"proj_wins": 3
		},
		{
			"slug": "rice",
			"conference": "American",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 1,
			"conf_l_now": 7,
			"proj_conf_w": 1,
			"proj_conf_l": 7,
			"proj_wins": 2
		},
		{
			"slug": "rutgers",
			"conference": "Big Ten",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 2,
			"conf_l_now": 7,
			"proj_conf_w": 2,
			"proj_conf_l": 7,
			"proj_wins": 3
		},
		{
			"slug": "sacramento-state",
			"conference": "MAC",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 1,
			"conf_l_now": 7,
			"proj_conf_w": 1,
			"proj_conf_l": 7,
			"proj_wins": 2
		},
		{
			"slug": "sam-houston",
			"conference": "CUSA",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 0,
			"conf_l_now": 8,
			"proj_conf_w": 0,
			"proj_conf_l": 8,
			"proj_wins": 1
		},
		{
			"slug": "san-diego-state",
			"conference": "Pac-12",
			"make_ccg": 100,
			"conf_title": 0,
			"conf_w_now": 5,
			"conf_l_now": 2,
			"proj_conf_w": 5,
			"proj_conf_l": 2,
			"proj_wins": 6.492
		},
		{
			"slug": "san-jose-state",
			"conference": "Mountain West",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 3,
			"conf_l_now": 5,
			"proj_conf_w": 3,
			"proj_conf_l": 5,
			"proj_wins": 5
		},
		{
			"slug": "smu",
			"conference": "ACC",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 5,
			"conf_l_now": 4,
			"proj_conf_w": 5,
			"proj_conf_l": 4,
			"proj_wins": 7.397
		},
		{
			"slug": "south-alabama",
			"conference": "Sun Belt",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 5,
			"conf_l_now": 3,
			"proj_conf_w": 5,
			"proj_conf_l": 3,
			"proj_wins": 7.353
		},
		{
			"slug": "south-carolina",
			"conference": "SEC",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 4,
			"conf_l_now": 5,
			"proj_conf_w": 4,
			"proj_conf_l": 5,
			"proj_wins": 6.807
		},
		{
			"slug": "southern-miss",
			"conference": "Sun Belt",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 3,
			"conf_l_now": 5,
			"proj_conf_w": 3,
			"proj_conf_l": 5,
			"proj_wins": 4
		},
		{
			"slug": "stanford",
			"conference": "ACC",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 5,
			"conf_l_now": 4,
			"proj_conf_w": 5,
			"proj_conf_l": 4,
			"proj_wins": 7.397
		},
		{
			"slug": "syracuse",
			"conference": "ACC",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 3,
			"conf_l_now": 6,
			"proj_conf_w": 3,
			"proj_conf_l": 6,
			"proj_wins": 5
		},
		{
			"slug": "tcu",
			"conference": "Big 12",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 3,
			"conf_l_now": 6,
			"proj_conf_w": 3,
			"proj_conf_l": 6,
			"proj_wins": 5
		},
		{
			"slug": "temple",
			"conference": "American",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 2,
			"conf_l_now": 6,
			"proj_conf_w": 2,
			"proj_conf_l": 6,
			"proj_wins": 3
		},
		{
			"slug": "tennessee",
			"conference": "SEC",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 7,
			"conf_l_now": 2,
			"proj_conf_w": 7,
			"proj_conf_l": 2,
			"proj_wins": 10.68
		},
		{
			"slug": "texas",
			"conference": "SEC",
			"make_ccg": 100,
			"conf_title": 0,
			"conf_w_now": 7,
			"conf_l_now": 2,
			"proj_conf_w": 7,
			"proj_conf_l": 2,
			"proj_wins": 10.781
		},
		{
			"slug": "texas-am",
			"conference": "SEC",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 1,
			"conf_l_now": 8,
			"proj_conf_w": 1,
			"proj_conf_l": 8,
			"proj_wins": 4
		},
		{
			"slug": "texas-state",
			"conference": "Pac-12",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 5,
			"conf_l_now": 2,
			"proj_conf_w": 5,
			"proj_conf_l": 2,
			"proj_wins": 7.637
		},
		{
			"slug": "texas-tech",
			"conference": "Big 12",
			"make_ccg": 100,
			"conf_title": 0,
			"conf_w_now": 8,
			"conf_l_now": 1,
			"proj_conf_w": 8,
			"proj_conf_l": 1,
			"proj_wins": 11.37
		},
		{
			"slug": "toledo",
			"conference": "MAC",
			"make_ccg": 100,
			"conf_title": 100,
			"conf_w_now": 7,
			"conf_l_now": 1,
			"proj_conf_w": 7,
			"proj_conf_l": 1,
			"proj_wins": 11.391
		},
		{
			"slug": "troy",
			"conference": "Sun Belt",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 2,
			"conf_l_now": 6,
			"proj_conf_w": 2,
			"proj_conf_l": 6,
			"proj_wins": 4
		},
		{
			"slug": "tulane",
			"conference": "American",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 4,
			"conf_l_now": 4,
			"proj_conf_w": 4,
			"proj_conf_l": 4,
			"proj_wins": 6.535
		},
		{
			"slug": "tulsa",
			"conference": "American",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 4,
			"conf_l_now": 4,
			"proj_conf_w": 4,
			"proj_conf_l": 4,
			"proj_wins": 7.653
		},
		{
			"slug": "uab",
			"conference": "American",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 4,
			"conf_l_now": 4,
			"proj_conf_w": 4,
			"proj_conf_l": 4,
			"proj_wins": 6
		},
		{
			"slug": "ucf",
			"conference": "Big 12",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 4,
			"conf_l_now": 5,
			"proj_conf_w": 4,
			"proj_conf_l": 5,
			"proj_wins": 6.514
		},
		{
			"slug": "ucla",
			"conference": "Big Ten",
			"make_ccg": 100,
			"conf_title": 0,
			"conf_w_now": 7,
			"conf_l_now": 2,
			"proj_conf_w": 7,
			"proj_conf_l": 2,
			"proj_wins": 10.603
		},
		{
			"slug": "uconn",
			"conference": "Independent",
			"make_ccg": null,
			"conf_title": null,
			"conf_w_now": 0,
			"conf_l_now": 0,
			"proj_conf_w": 0,
			"proj_conf_l": 0,
			"proj_wins": 7.4
		},
		{
			"slug": "ul-monroe",
			"conference": "Sun Belt",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 2,
			"conf_l_now": 6,
			"proj_conf_w": 2,
			"proj_conf_l": 6,
			"proj_wins": 2
		},
		{
			"slug": "unlv",
			"conference": "Mountain West",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 6,
			"conf_l_now": 2,
			"proj_conf_w": 6,
			"proj_conf_l": 2,
			"proj_wins": 8.508
		},
		{
			"slug": "usc",
			"conference": "Big Ten",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 6,
			"conf_l_now": 3,
			"proj_conf_w": 6,
			"proj_conf_l": 3,
			"proj_wins": 9.407
		},
		{
			"slug": "usf",
			"conference": "American",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 3,
			"conf_l_now": 5,
			"proj_conf_w": 3,
			"proj_conf_l": 5,
			"proj_wins": 7
		},
		{
			"slug": "utah",
			"conference": "Big 12",
			"make_ccg": 100,
			"conf_title": 100,
			"conf_w_now": 9,
			"conf_l_now": 0,
			"proj_conf_w": 9,
			"proj_conf_l": 0,
			"proj_wins": 13
		},
		{
			"slug": "utah-state",
			"conference": "Pac-12",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 3,
			"conf_l_now": 4,
			"proj_conf_w": 3,
			"proj_conf_l": 4,
			"proj_wins": 5
		},
		{
			"slug": "utep",
			"conference": "Mountain West",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 0,
			"conf_l_now": 8,
			"proj_conf_w": 0,
			"proj_conf_l": 8,
			"proj_wins": 1
		},
		{
			"slug": "utsa",
			"conference": "American",
			"make_ccg": 100,
			"conf_title": 100,
			"conf_w_now": 7,
			"conf_l_now": 1,
			"proj_conf_w": 7,
			"proj_conf_l": 1,
			"proj_wins": 11.666
		},
		{
			"slug": "vanderbilt",
			"conference": "SEC",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 1,
			"conf_l_now": 8,
			"proj_conf_w": 1,
			"proj_conf_l": 8,
			"proj_wins": 4
		},
		{
			"slug": "virginia",
			"conference": "ACC",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 5,
			"conf_l_now": 4,
			"proj_conf_w": 5,
			"proj_conf_l": 4,
			"proj_wins": 7.376
		},
		{
			"slug": "virginia-tech",
			"conference": "ACC",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 3,
			"conf_l_now": 6,
			"proj_conf_w": 3,
			"proj_conf_l": 6,
			"proj_wins": 6.61
		},
		{
			"slug": "wake-forest",
			"conference": "ACC",
			"make_ccg": 100,
			"conf_title": 100,
			"conf_w_now": 8,
			"conf_l_now": 1,
			"proj_conf_w": 8,
			"proj_conf_l": 1,
			"proj_wins": 12
		},
		{
			"slug": "washington",
			"conference": "Big Ten",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 5,
			"conf_l_now": 4,
			"proj_conf_w": 5,
			"proj_conf_l": 4,
			"proj_wins": 8.657
		},
		{
			"slug": "washington-state",
			"conference": "Pac-12",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 1,
			"conf_l_now": 6,
			"proj_conf_w": 1,
			"proj_conf_l": 6,
			"proj_wins": 3
		},
		{
			"slug": "west-virginia",
			"conference": "Big 12",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 2,
			"conf_l_now": 7,
			"proj_conf_w": 2,
			"proj_conf_l": 7,
			"proj_wins": 5
		},
		{
			"slug": "western-kentucky",
			"conference": "CUSA",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 3,
			"conf_l_now": 5,
			"proj_conf_w": 3,
			"proj_conf_l": 5,
			"proj_wins": 4
		},
		{
			"slug": "western-michigan",
			"conference": "MAC",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 6,
			"conf_l_now": 2,
			"proj_conf_w": 6,
			"proj_conf_l": 2,
			"proj_wins": 8.363
		},
		{
			"slug": "wisconsin",
			"conference": "Big Ten",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 6,
			"conf_l_now": 3,
			"proj_conf_w": 6,
			"proj_conf_l": 3,
			"proj_wins": 8.45
		},
		{
			"slug": "wyoming",
			"conference": "Mountain West",
			"make_ccg": 0,
			"conf_title": 0,
			"conf_w_now": 6,
			"conf_l_now": 2,
			"proj_conf_w": 6,
			"proj_conf_l": 2,
			"proj_wins": 7.465
		}
	]
};
var conf_champions_2026_default = {
	product: "2026 conference champions",
	season: 2026,
	source: "Stamped Week 14 FINALs (migrations 0125, 0126), ESPN scoreboard Dec. 4–5 re-check 10/10 (winner and score)",
	note: "Title games only. Nothing simulated: the 10k sim odds on /conferences are retired once a league's title game is FINAL.",
	champions: [
		{
			"conference": "SEC",
			"game": "SEC Championship",
			"date": "2026-12-05",
			"location": "Mercedes-Benz Stadium",
			"champion": "georgia",
			"runnerUp": "texas",
			"championScore": 34,
			"runnerUpScore": 17,
			"home": "georgia",
			"away": "texas"
		},
		{
			"conference": "Big Ten",
			"game": "Big Ten Championship",
			"date": "2026-12-05",
			"location": "Lucas Oil Stadium",
			"champion": "indiana",
			"runnerUp": "ucla",
			"championScore": 31,
			"runnerUpScore": 21,
			"home": "ucla",
			"away": "indiana"
		},
		{
			"conference": "ACC",
			"game": "ACC Championship",
			"date": "2026-12-05",
			"location": "Bank of America Stadium",
			"champion": "wake-forest",
			"runnerUp": "miami",
			"championScore": 34,
			"runnerUpScore": 31,
			"home": "miami",
			"away": "wake-forest"
		},
		{
			"conference": "Big 12",
			"game": "Big 12 Championship",
			"date": "2026-12-04",
			"location": "AT&T Stadium",
			"champion": "utah",
			"runnerUp": "texas-tech",
			"championScore": 34,
			"runnerUpScore": 33,
			"home": "utah",
			"away": "texas-tech"
		},
		{
			"conference": "American",
			"game": "American Championship",
			"date": "2026-12-05",
			"location": "Alamodome",
			"champion": "utsa",
			"runnerUp": "north-texas",
			"championScore": 39,
			"runnerUpScore": 38,
			"home": "utsa",
			"away": "north-texas"
		},
		{
			"conference": "Sun Belt",
			"game": "Sun Belt Championship",
			"date": "2026-12-04",
			"location": "Allen E. Paulson Stadium",
			"champion": "georgia-southern",
			"runnerUp": "louisiana-tech",
			"championScore": 41,
			"runnerUpScore": 17,
			"home": "georgia-southern",
			"away": "louisiana-tech"
		},
		{
			"conference": "MAC",
			"game": "MAC Championship",
			"date": "2026-12-05",
			"location": "Ford Field",
			"champion": "toledo",
			"runnerUp": "buffalo",
			"championScore": 17,
			"runnerUpScore": 16,
			"home": "buffalo",
			"away": "toledo"
		},
		{
			"conference": "CUSA",
			"game": "Conference USA Championship",
			"date": "2026-12-04",
			"location": "Williams Stadium",
			"champion": "jacksonville-state",
			"runnerUp": "liberty",
			"championScore": 20,
			"runnerUpScore": 17,
			"home": "liberty",
			"away": "jacksonville-state"
		},
		{
			"conference": "Mountain West",
			"game": "Mountain West Championship",
			"date": "2026-12-04",
			"location": "University Stadium",
			"champion": "new-mexico",
			"runnerUp": "north-dakota-state",
			"championScore": 30,
			"runnerUpScore": 27,
			"home": "new-mexico",
			"away": "north-dakota-state"
		},
		{
			"conference": "Pac-12",
			"game": "Pac-12 Championship",
			"date": "2026-12-04",
			"location": "Albertsons Stadium",
			"champion": "boise-state",
			"runnerUp": "san-diego-state",
			"championScore": 28,
			"runnerUpScore": 17,
			"home": "boise-state",
			"away": "san-diego-state"
		}
	]
};
/**
* Conference race odds from the 10k HX season sim (data/conf_races_2026.json, written by
* scripts/conf-races.mjs from the same draws as data/sim_10k_2026_hx2026_8.json).
* Title-game and conference-title odds only; national title odds never live here.
*/
var data = conf_races_2026_default;
var RACE_CONFS = [
	"SEC",
	"Big Ten",
	"ACC",
	"Big 12",
	"American",
	"Sun Belt",
	"MAC",
	"CUSA",
	"Mountain West",
	"Pac-12"
];
var parseRaceConf = (v) => RACE_CONFS.includes(v) ? v : void 0;
var confRacesMeta = () => data.meta;
/** One league's race, best title odds first (then title-game odds, then projected conf wins). */
function confRace(conf) {
	return data.teams.filter((t) => t.conference === conf).sort((a, b) => (b.conf_title ?? 0) - (a.conf_title ?? 0) || (b.make_ccg ?? 0) - (a.make_ccg ?? 0) || b.proj_conf_w - a.proj_conf_w || a.slug.localeCompare(b.slug));
}
var confRaceFor = (slug) => data.teams.find((t) => t.slug === slug);
var CHAMPS = conf_champions_2026_default.champions;
function confChampion(conf) {
	return CHAMPS.find((c) => c.conference === conf);
}
/** Every league with a title game has played it. */
var ALL_RACES_DECIDED = RACE_CONFS.every((c) => confChampion(c));
/** Decided league: champion first, then the title-game loser, then everyone else by final conference record. */
function decidedOrder(rows, champ) {
	const tier = (s) => s === champ.champion ? 0 : s === champ.runnerUp ? 1 : 2;
	return [...rows].sort((a, b) => tier(a.slug) - tier(b.slug) || b.conf_w_now - b.conf_l_now - (a.conf_w_now - a.conf_l_now) || b.conf_w_now - a.conf_w_now || a.slug.localeCompare(b.slug));
}
/** Shown as "<0.1%" rather than a bare 0 when a team is alive but very unlikely; exact 0 stays 0. */
function fmtOdds(x) {
	if (x == null) return "n/a";
	if (x === 0) return "0%";
	if (x < .1) return "<0.1%";
	if (x > 99.9 && x < 100) return ">99.9%";
	return `${x.toFixed(1)}%`;
}
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/pickem-BCgCLVSy.js
var PICKEM_STORAGE_KEY = "hashmark:pickem:v1";
/**
* Weeks the pick'em covers, open weeks first: Week 15 (Army–Navy), Week 16 (bowls and the CFP first
* round), then finished Week 14 last so picks already graded on this device still count.
*/
var PICKEM_WEEKS = [
	15,
	16,
	14
];
/** FBS–FBS games that carry a pregame HX line. FCS opponents and unrated rows are skipped. */
function toPickemGames(games) {
	const out = [];
	for (const g of games) {
		if (isVegasOnlyFcs(g) || g.hxUnrated === true) continue;
		const pred = predictMatchup({
			hxRating: g.homeHx,
			offenseRating: g.homeOff,
			defenseRating: g.homeDef
		}, {
			hxRating: g.awayHx,
			offenseRating: g.awayOff,
			defenseRating: g.awayDef
		}, { neutral: g.neutral });
		const hxSide = pred.spread >= 0 ? "home" : "away";
		const final = g.status === "final" && g.homeScore != null && g.awayScore != null && g.homeScore !== g.awayScore;
		out.push({
			key: gameKey(g.kickoffDate, g.awaySlug, g.homeSlug),
			game: g,
			hxSide,
			hxWinPct: hxSide === "home" ? pred.homeWinPct : pred.awayWinPct,
			hxMargin: Math.abs(pred.spread),
			winner: final ? g.homeScore > g.awayScore ? "home" : "away" : null
		});
	}
	return out;
}
/** A pick can change until the game kicks off or is FINAL. Missing kick time stays open until FINAL. */
function isLocked(g, nowMs) {
	if (g.winner) return true;
	if (g.game.status === "final") return true;
	const kick = g.game.kickoffAt ? Date.parse(g.game.kickoffAt) : NaN;
	return Number.isFinite(kick) && nowMs >= kick;
}
function scorePicks(games, picks) {
	const s = {
		graded: 0,
		youWins: 0,
		hxWins: 0,
		disagreements: 0,
		youWinsOnDisagreements: 0,
		pending: 0,
		open: 0
	};
	for (const g of games) {
		const p = picks[g.key];
		if (!p) {
			if (!g.winner) s.open += 1;
			continue;
		}
		if (!g.winner) {
			s.pending += 1;
			continue;
		}
		s.graded += 1;
		if (p.side === g.winner) s.youWins += 1;
		if (g.hxSide === g.winner) s.hxWins += 1;
		if (p.side !== g.hxSide) {
			s.disagreements += 1;
			if (p.side === g.winner) s.youWinsOnDisagreements += 1;
		}
	}
	return s;
}
/** Parse stored picks defensively; anything malformed is dropped. */
function parsePicks(raw) {
	if (!raw) return {};
	try {
		const v = JSON.parse(raw);
		if (!v || typeof v !== "object" || Array.isArray(v)) return {};
		const out = {};
		for (const [k, val] of Object.entries(v)) {
			const o = val;
			if (o && (o.side === "home" || o.side === "away") && typeof o.at === "string") out[k] = {
				side: o.side,
				at: o.at
			};
		}
		return out;
	} catch {
		return {};
	}
}
/** Plain-text share line for the picks the user made. */
function shareText(games, picks) {
	const lines = games.filter((g) => picks[g.key]).map((g) => {
		const side = picks[g.key].side;
		return `${side === "home" ? g.game.homeShort : g.game.awayShort} over ${side === "home" ? g.game.awayShort : g.game.homeShort}${side !== g.hxSide ? " (against HX)" : ""}`;
	});
	return lines.length ? `My HASHMARK pick'em:\n${lines.join("\n")}\nBeat the model: https://hashmarkcfb.com/pickem` : "";
}
/** Numbers for the share image: only what the page already shows. */
function cardStats(games, picks) {
	let picked = 0;
	let againstHx = 0;
	for (const g of games) {
		const p = picks[g.key];
		if (!p) continue;
		picked += 1;
		if (p.side !== g.hxSide) againstHx += 1;
	}
	return {
		picks: picked,
		slate: games.length,
		againstHx,
		score: scorePicks(games, picks)
	};
}
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/stories-zBMs46mY.js
var STORY_DATE = "Friday, Aug 28, 2026";
var STORY_DATE_WEEK1 = "Friday, Sep 4, 2026";
var STORY_DATE_TAPE = "Tuesday, Sep 8, 2026";
var STORY_DATE_TAPE_WEEK2 = "Sunday, Sep 13, 2026";
var STORY_DATE_TAPE_WEEK3 = "Sunday, Sep 20, 2026";
var STORY_DATE_TAPE_WEEK4 = "Sunday, Sep 27, 2026";
var STORY_DATE_WEEK3 = "Friday, Sep 18, 2026";
var STORY_DATE_WEEK4 = "Friday, Sep 25, 2026";
var STORY_DATE_WEEK5 = "Friday, Oct 2, 2026";
var STORY_DATE_TAPE_WEEK5 = "Sunday, Oct 4, 2026";
var STORY_DATE_WEEK6 = "Friday, Oct 9, 2026";
var STORIES = [
	{
		slug: "week-6-georgia-alabama",
		kicker: "Week 6 · Winner flip",
		headline: "HX takes Georgia in Tuscaloosa as the book moves to Alabama",
		dek: "The market swung from Georgia to Alabama. HX didn’t follow.",
		date: STORY_DATE_WEEK6,
		body: [
			"No. 2 Georgia (5–0) visits No. 6 Alabama (5–0) Saturday at 6:30 CT on ABC, with College GameDay set up at Denny Chimes and Bryce Young as guest picker.",
			"The line has traveled. Alabama opened as a three-point home underdog and was bet to a 1.5-point favorite, per ESPN’s DraftKings tracking. ESPN’s FPI makes it Alabama by 0.9 with a 53% win probability.",
			"HASHMARK lands on the other side: Georgia −4.6, 61.8%. HX rates Georgia No. 1 nationally at 7.90 and Alabama ninth at 5.29, a gap of more than two and a half points of rating. HX’s board also gives the Bulldogs an 86.5% Make 12 number.",
			"Georgia arrives without junior running back Chauncey Bowens, its touchdown leader with six and the primary short-yardage back, who is out after an injury against Vanderbilt. Nate Frazier, the team’s leading rusher (211 yards), came off the availability report after bruised ribs. Alabama’s run defense is allowing 78.6 yards per game, third in the SEC.",
			"HX is a team rating. It doesn’t adjust for a single running back’s availability. That’s the honest gap between the model and a market that has spent all week digesting injury reports."
		],
		whyItMatters: "It’s the week’s biggest game and the cleanest winner flip at the top of the board. HX and FPI split the winner, and the market moved toward Alabama.",
		sources: [
			{
				label: "HASHMARK Schedule",
				href: "https://hashmarkcfb.com/schedule?w=6"
			},
			{
				label: "ESPN · Week 6 Top 25 lines",
				href: "https://www.espn.com/espn/betting/story/_/id/50106943/2026-college-football-week-6-top-25-betting-lines-odds"
			},
			{
				label: "ESPN · Bowens out",
				href: "https://www.espn.com/college-football/story/_/id/50128870/georgia-bulldogs-chauncey-bowens-vs-alabama-crimson-tide"
			},
			{
				label: "ESPN · College GameDay Week 6",
				href: "https://www.espn.com/college-football/story/_/id/50133318/2026-college-gameday-week-6-georgia-vs-alabama"
			}
		]
	},
	{
		slug: "week-6-ucla-oregon",
		kicker: "Week 6 · Spread gap",
		headline: "Dante Moore out vs. UCLA; HX’s Oregon number is twice the book’s",
		dek: "HX has the Ducks by 24.5. Vegas has 11.5. Only one of them knows who’s playing quarterback.",
		date: STORY_DATE_WEEK6,
		body: [
			"Oregon quarterback Dante Moore is officially out Saturday against No. 21 UCLA (2:30 CT, CBS), per the Big Ten injury report. Moore sustained a concussion against USC on Sept. 26. Former Nebraska starter Dylan Raiola, who threw for 289 yards and two touchdowns in relief in the USC win, makes his first start for the Ducks. Raiola is 13–9 as a college starter with 5,232 career passing yards.",
			"HX has Oregon −24.5, 89.0%. Vegas has Oregon −11.5, O/U 59.5, and FPI makes it Oregon by 14.7. That’s a 13-point HX–Vegas gap, the largest among ranked matchups this week.",
			"Two things drive it. HX rates Oregon fourth nationally (6.90) against an AP rank of 13, and it rates UCLA 45th (1.40) against an AP rank of 21. UCLA is 4–0 under first-year coach Bob Chesney, 13 months after an 0–3 start got DeShaun Foster fired. HX’s inputs (talent, prior-year SP+/Elo/SRS, portal net, returning production) haven’t caught up with that turnaround.",
			"HX also doesn’t price a quarterback swap. Raiola is a former five-star with a full résumé, but the number on the board is a team number."
		],
		whyItMatters: "It’s the week’s only other ranked-vs-ranked game besides Georgia–Alabama, and it’s where HX disagrees most with both the AP and the book.",
		sources: [
			{
				label: "HASHMARK Schedule",
				href: "https://hashmarkcfb.com/schedule?w=6"
			},
			{
				label: "HASHMARK Rankings",
				href: "https://hashmarkcfb.com/rankings"
			},
			{
				label: "ESPN · Moore out, Raiola starts",
				href: "https://www.espn.com/college-football/story/_/id/50129251/oregon-qb-moore-ruled-ucla-game-raiola-start"
			},
			{
				label: "ESPN · Chesney’s UCLA turnaround",
				href: "https://www.espn.com/college-football/story/_/id/50125661/2026-bob-chesney-ucla-winning-turnaround"
			},
			{
				label: "ESPN · Week 6 Top 25 lines",
				href: "https://www.espn.com/espn/betting/story/_/id/50106943/2026-college-football-week-6-top-25-betting-lines-odds"
			}
		]
	},
	{
		slug: "week-6-texas-am-missouri",
		kicker: "Week 6 · Winner flip",
		headline: "Missouri climbed 11 spots. HX still takes Texas A&M in Columbia",
		dek: "The AP’s biggest riser hosts the team HX can’t stop ranking.",
		date: STORY_DATE_WEEK6,
		body: [
			"Missouri jumped from No. 25 to No. 14 in the AP Week 6 poll after a 45–17 win over Florida, a game HX had as a winner flip toward the Tigers (Missouri −5.6 vs Vegas Florida −4.5). That one hit.",
			"This week the model flips the other way. Texas A&M (3–2) visits Missouri (4–1) at 11:00 CT on ABC, and HX has Texas A&M −2.1, 55.7% against Vegas Missouri −3.5. FPI calls it nearly even, Missouri by 0.8 with a 52% win probability.",
			"The disagreement is about A&M more than Missouri. HX rates the Aggies sixth nationally at 6.06 despite two losses and no AP ranking. Missouri sits 14th in HX at 4.25, which happens to match its new AP rank exactly. HX has held A&M high all season. It took the Aggies at LSU in Week 4 as a winner flip, and that one missed."
		],
		whyItMatters: "It’s an 11:00 window winner flip involving a ranked home team, and it’s a direct test of HX’s most stubborn AP disagreement.",
		sources: [
			{
				label: "HASHMARK Schedule",
				href: "https://hashmarkcfb.com/schedule?w=6"
			},
			{
				label: "HASHMARK Board",
				href: "https://hashmarkcfb.com/"
			},
			{
				label: "ESPN · Week 6 Top 25 lines",
				href: "https://www.espn.com/espn/betting/story/_/id/50106943/2026-college-football-week-6-top-25-betting-lines-odds"
			},
			{
				label: "ESPN · AP Week 6 (Oct 4)",
				href: "https://www.espn.com/college-football/rankings"
			}
		]
	},
	{
		slug: "week-6-iowa-washington",
		kicker: "Week 6 · Friday night",
		headline: "Hank Brown questionable as Iowa visits Washington Friday night",
		dek: "HX and Vegas have Washington by about two. FPI has Iowa by 3.5.",
		date: STORY_DATE_WEEK6,
		body: [
			"No. 20 Iowa (4–1) plays at Washington (3–2) Friday at 8:00 CT. Quarterback Hank Brown is questionable with a sprained AC joint in his throwing shoulder from last week’s loss to Ohio State. Kirk Ferentz said Brown will likely be cleared medically, but “we can’t count on that.” Jeremy Hecklinski has been taking first-team reps, and Jimmy Sullivan is the backup. Brown has 832 passing yards, five touchdowns and one interception in five starts.",
			"HX has Washington −1.9, 55.2%. Vegas has Washington −2.5 with a 41.5 total. FPI goes the other way: Iowa by 3.5 with a 60% win probability.",
			"HX rates Washington 25th (3.24) and Iowa 23rd (3.68). Iowa is the stronger team on HX’s sheet, so the Huskies’ edge on the board comes from playing at home."
		],
		whyItMatters: "A ranked team on a Friday night with a quarterback question, and FPI on the other side from HX and the book. That makes it a clean before-and-after test.",
		sources: [
			{
				label: "HASHMARK Schedule",
				href: "https://hashmarkcfb.com/schedule?w=6"
			},
			{
				label: "ESPN · Ferentz on Hank Brown",
				href: "https://www.espn.com/college-football/story/_/id/50129420/kirk-ferentz-iowa-count-hank-brown-being-ready-fri"
			},
			{
				label: "ESPN · Week 6 Top 25 lines",
				href: "https://www.espn.com/espn/betting/story/_/id/50106943/2026-college-football-week-6-top-25-betting-lines-odds"
			}
		]
	},
	{
		slug: "week-6-ranked-chill-gaps",
		kicker: "Week 6 · Spread gap",
		headline: "HX trims the chalk on Florida, Tennessee and Oklahoma State",
		dek: "Three ranked favorites, three HX numbers well below Vegas.",
		date: STORY_DATE_WEEK6,
		body: [
			"HX agrees on the favorite in all three games. It just thinks the book has the margins too wide.",
			"South Carolina at No. 16 Florida (11:45 CT, SEC Network): HX Florida −5.2 (63.3%) vs Vegas Florida −13.5. FPI has Florida by 8.5. HX rates Florida 24th, eight spots below its AP rank of 16, even after the Gators fell 8 spots in the poll.",
			"No. 15 Tennessee at Arkansas (3:15 CT, SEC Network): HX Tennessee −7.4 (68.0%) vs Vegas −13.5. FPI is wider than both at 16.1.",
			"UCF at No. 18 Oklahoma State (11:00 CT, ESPN2): HX Oklahoma State −1.9 (55.2%) vs Vegas −10.0. FPI says 4.4. HX rates Oklahoma State 89th (−1.17). That 71-spot gap against its AP rank is the biggest on the board.",
			"The other way: No. 25 Pittsburgh (5–0) makes its AP debut ranked 53rd in HX. But against North Carolina, HX (Pitt −9.5) sits right next to FPI (9.2) and well above Vegas (−4.5)."
		],
		whyItMatters: "These are the board’s biggest ranked-team margin gaps. They’re a fair test of the soft-calibration FLAG that’s been on the board all season. The Week 5 full-slate closer was 20/55.",
		sources: [
			{
				label: "HASHMARK Schedule",
				href: "https://hashmarkcfb.com/schedule?w=6"
			},
			{
				label: "HASHMARK Rankings",
				href: "https://hashmarkcfb.com/rankings"
			},
			{
				label: "ESPN · Week 6 Top 25 lines",
				href: "https://www.espn.com/espn/betting/story/_/id/50106943/2026-college-football-week-6-top-25-betting-lines-odds"
			}
		]
	},
	{
		slug: "week-6-midweek-tape",
		kicker: "Week 6 · Tape",
		headline: "HX goes 6–1 midweek; South Alabama and Arkansas State set the season’s scoring high",
		dek: "Seven games are in the books before Friday, and no head coach has been fired yet this season.",
		date: STORY_DATE_WEEK6,
		body: [
			"Week 6 opened early. Troy beat Southern Miss 55–34 on Tuesday. Wednesday had Jacksonville State edging Kennesaw State 27–26 on a Garrison Rippa field goal with 51 seconds left, and FIU beating New Mexico State 22–3 behind five Robert Czeremcha field goals. Thursday brought Liberty 35–3 over Sam Houston, WKU 34–13 over Missouri State, UTSA 31–24 over USF, and South Alabama 56–49 at Arkansas State, the highest-scoring FBS game of the season according to ESPN.",
			"HX picked six of the seven winners. The miss was Arkansas State (HX −7.5), which Vegas also favored at −1.5. UTSA landed exactly on HX’s −7.0, which matched the book’s number too.",
			"Off the field, the carousel hasn’t started. ESPN’s Pete Thamel reports no FBS firings so far this season. By this point last year there were five power-conference openings. Turnover hit a record 33 jobs in the last cycle, and ADs are weighing big buyouts against rising roster costs. Separately, Big Ten commissioner Tony Petitti said the league has had “absolutely no discussions” about expansion, even though the proposed Protect College Sports Act would allow up to 20 members."
		],
		whyItMatters: "The midweek results are already final on the site, and the carousel’s silence is the backdrop for a Saturday that could start it.",
		sources: [
			{
				label: "HASHMARK Schedule",
				href: "https://hashmarkcfb.com/schedule?w=6"
			},
			{
				label: "ESPN · South Alabama 56, Arkansas State 49",
				href: "https://www.espn.com/college-football/recap/_/gameId/401869933"
			},
			{
				label: "ESPN · Jacksonville State 27, Kennesaw State 26",
				href: "https://www.espn.com/college-football/recap/_/gameId/401871051"
			},
			{
				label: "ESPN · FIU 22, New Mexico State 3",
				href: "https://www.espn.com/college-football/recap/_/gameId/401871066"
			},
			{
				label: "ESPN · Coaching carousel buyouts",
				href: "https://www.espn.com/college-football/story/_/id/50136127/college-football-coaching-carousel-buyouts"
			},
			{
				label: "ESPN · Big Ten: no expansion talks",
				href: "https://www.espn.com/college-sports/story/_/id/50133579/big-ten-18-strong-members-no-expansion-talks-commish-says"
			}
		]
	},
	{
		slug: "week-5-tape",
		kicker: "Week 5 tape",
		headline: "Week 5 tape: 39/55 SU, 20/55 closer FLAG.",
		dek: "Full slate closer is a FLAG. Soft-cal FLAG stays. HX not retuned.",
		date: STORY_DATE_TAPE_WEEK5,
		body: [
			"Week 5 SU 39/55 (70.9%). HX closer to the final than Vegas 20/55 (36.4%) — FLAG, under 45%. Vegas closer 35/55. Ties 0. FBS–FBS only, n=55. Season W1–W5 arithmetic, not a fresh audit of Weeks 1–4: SU 78.7% (203/258) · closer 39.9% (103/258). Soft-cal FLAG. This week’s ledger, not a retune.",
			"Stored file ATS is 26/55 (47.3%). This desk did not re-derive that ATS rule. Full-slate MAE HX 14.87 / Vegas 13.19. Brier 0.195. Research Vegas books + ESPN FINALs. Soft-cal FLAG. all-D still in force. HX not retuned.",
			"Sixteen SU misses, HX favorites: Western Kentucky @ New Mexico State, North Texas @ Tulsa, Pittsburgh @ Virginia Tech, Penn State @ Northwestern, Michigan @ Minnesota, Syracuse @ UConn, Navy @ Air Force, Old Dominion @ Georgia State, Bowling Green @ Miami (OH), Kentucky @ South Carolina, Purdue @ Illinois, Georgia Southern @ Coastal Carolina, Temple @ South Florida, Fresno State @ Washington State, Baylor @ Arizona State, San José State @ Hawaiʻi.",
			"Winner-flip hits: Florida @ Missouri, Eastern Michigan @ Massachusetts, Louisville @ NC State, Virginia @ Florida State, Army @ Louisiana Tech, Texas State @ San Diego State. Winner-flip misses: Western Kentucky @ New Mexico State, Syracuse @ UConn, Navy @ Air Force, Old Dominion @ Georgia State, Georgia Southern @ Coastal Carolina. Two overtime cards in the new stamps: Syracuse 42–UConn 41 and Kentucky 35–South Carolina 34. The schedule card has no overtime badge, so those rows stamp as FINAL with the score only. North Texas 45–44 Tulsa was already live.",
			"Top 25 involvement on the HX 2026.6 pregame board (n=15, hx_rank ≤25): closer 7/15 (46.7%), SU 13/15. That cut uses the Week 4 rule on this week’s CLEARed finals. It is not the Research headline and it does not clear the full-slate FLAG."
		],
		whyItMatters: "Fifth public ledger of 2026. Full slate closer is a FLAG. Soft-cal FLAG stays. HX not retuned.",
		sources: [{
			label: "HASHMARK Board",
			href: "https://hashmarkcfb.com/"
		}, {
			label: "HASHMARK Schedule",
			href: "https://hashmarkcfb.com/schedule?w=5"
		}]
	},
	{
		slug: "week-5-florida-missouri",
		kicker: "Week 5 · Winner flip",
		headline: "Vegas has Florida −4.5. HX has Missouri −5.6.",
		dek: "AP’s new No. 8 road favorite — and HASHMARK flips the card in Columbia.",
		date: STORY_DATE_WEEK5,
		body: [
			"No. 8 Florida visits No. 25 Missouri on Saturday (2:30 CT, ABC). Live HASHMARK posts a winner flip: Missouri −5.6 / 64.1%. The sourced Vegas close on the schedule is Florida −4.5, O/U 56.5 — roughly a 10-point HX–market disagreement and the only ranked-vs-ranked flip on the Week 5 board.",
			"HX ranks Missouri 15th (4.26) against an AP Week 5 ballot that dropped the Tigers from 19 to 25 after the Miss State loss. Florida sits HX 24th (3.52) while AP vaulted the Gators 13 spots to 8 after the 52–28 win over Ole Miss (NCAA / AP Week 5). That is a −16 HX–ballot gap on the road favorite — HX still treats Sumrall’s start as mid-20s talent, not a top-10 ballot surge.",
			"Injury cloud is sourced. Florida WR Vernell Brown III (knee) and WR Bailey Stockton (back) opened the week questionable; RB Kelvin Jimenez is out (knee). Missouri lists RB Ahmad Hardy out among five outs on the Thursday availability report (Florida athletics / On3). Stick to the number on hashmarkcfb.com/schedule. Do not invent snaps."
		],
		whyItMatters: "Primetime ranked winner flip + HX’s Florida under-rank vs the biggest AP riser of the week. Lead card for @Hashmark_CFB.",
		sources: [
			{
				label: "HASHMARK Board",
				href: "https://hashmarkcfb.com/"
			},
			{
				label: "HASHMARK Schedule",
				href: "https://hashmarkcfb.com/schedule?w=5"
			},
			{
				label: "NCAA.com · Week 5 AP",
				href: "https://www.ncaa.com/news/football/article/2026-09-27/florida-flies-top-10-latest-ap-top-25-college-football-rankings"
			},
			{
				label: "Florida Gators · Opening Kickoff",
				href: "https://floridagators.com/news/2026/10/1/football-the-opening-kickoff-no-8-gators-at-no-25-missouri-buzz-builds-focus-required"
			},
			{
				label: "On3 · Florida availability",
				href: "https://www.on3.com/teams/florida-gators/news/thursday-availability-report-for-florida-gators-vs-missouri-tigers/"
			},
			{
				label: "CBS Sports · Week 5 odds",
				href: "https://www.cbssports.com/betting/news/2026-week-5-college-football-odds-betting-lines-spreads-start-times-get-cfb-predictions-best-bets-picks/"
			}
		]
	},
	{
		slug: "week-5-miami-clemson",
		kicker: "Week 5 · Spread gap",
		headline: "Same favorite. Sixteen-plus points apart.",
		dek: "No. 4 Miami in Death Valley — HASHMARK almost calls it a coin flip; the book does not.",
		date: STORY_DATE_WEEK5,
		body: [
			"No. 4 Miami visits Clemson on Saturday (6:30 CT, ABC). Live HASHMARK: Miami −0.9 / 52.5%. Vegas close on the schedule: Miami −17.5, O/U 49.5. Same side, ~16.6-point chill — the largest HX–Vegas absolute gap on the Week 5 FBS–FBS slate.",
			"HX ranks Miami 10th (5.23) against AP’s No. 4. Clemson is HX 22nd (3.83) and still unranked on the Week 5 ballot after the LSU opener loss and three straight wins (including last week’s Cal flip hit on the HASHMARK tape). The market prices Miami as a blowout road favorite; HX prices a one-point lean.",
			"CBS frames Darian Mensah’s early tape (14 TD passes, zero interceptions through four games) against a Clemson pass defense that held opponents under 150 passing yards in each of the last two. Miami is averaging 51.8 points per game and a 42.8-point margin through four — school-record pace per CBS. Stick to the live schedule number. This is not a winner flip; it is the board’s loudest disagreement."
		],
		whyItMatters: "Clean brand story — HX vs book magnitude on a national ABC night, with Clemson’s HX-over-AP thread still alive.",
		sources: [
			{
				label: "HASHMARK Schedule",
				href: "https://hashmarkcfb.com/schedule?w=5"
			},
			{
				label: "HASHMARK Board",
				href: "https://hashmarkcfb.com/"
			},
			{
				label: "CBS Sports · Miami–Clemson",
				href: "https://www.cbssports.com/college-football/news/miami-clemson-prediction-picks-odds-spread-where-to-watch-live/"
			},
			{
				label: "NCAA.com · Week 5 AP",
				href: "https://www.ncaa.com/news/football/article/2026-09-27/florida-flies-top-10-latest-ap-top-25-college-football-rankings"
			},
			{
				label: "USA Today · Week 5 picks",
				href: "https://www.usatoday.com/story/sports/ncaaf/2026/09/30/college-football-picks-week-5-top-25-game-predictions-odds/91987813007/"
			}
		]
	},
	{
		slug: "week-5-alabama-mississippi-state",
		kicker: "Week 5 · Spread gap",
		headline: "Vegas has Alabama −6. HX has Alabama −13.3 — and Miss State is still HX 66th.",
		dek: "AP’s No. 16 hosts No. 7. HASHMARK’s ballot gap on the Bulldogs is the loudest on the board.",
		date: STORY_DATE_WEEK5,
		body: [
			"No. 7 Alabama visits No. 16 Mississippi State on Saturday (11:00 CT, ABC). Live HASHMARK: Alabama −13.3 / 77.9%. Vegas close on the schedule: Alabama −6.0, O/U 59.5 — a 7.3-point chill, same favorite.",
			"The ranking fight is louder than the spread. Mississippi State climbed to AP 16 after beating Missouri 31–24 (NCAA Week 5). HX still has the Bulldogs 66th (0.21) — a −50 gap vs the Week 5 ballot, and the site’s Week 4 stamp already showed −42 vs AP 24. Alabama is HX 9th (5.28) against AP 7.",
			"CBS frames Kamario Taylor (SEC-leading yards of offense per game) against Keelon Russell’s recent explosion (685 yards, seven TDs in the last two). Both sides are 4–0. Stick to the schedule number. Pair in social with the Florida–Missouri flip if Marketing wants an “SEC numbers” thread — Starkville is the morning ABC window."
		],
		whyItMatters: "Biggest HX–AP disagreement meeting a live ranked home underdog; clean Make-12 / CFP resume stress for both.",
		sources: [
			{
				label: "HASHMARK Schedule",
				href: "https://hashmarkcfb.com/schedule?w=5"
			},
			{
				label: "HASHMARK Rankings",
				href: "https://hashmarkcfb.com/rankings"
			},
			{
				label: "CBS Sports · Alabama–Miss State",
				href: "https://www.cbssports.com/college-football/news/alabama-mississippi-state-prediction-picks-odds-spread-where-to-watch-live/"
			},
			{
				label: "NCAA.com · Week 5 AP",
				href: "https://www.ncaa.com/news/football/article/2026-09-27/florida-flies-top-10-latest-ap-top-25-college-football-rankings"
			}
		]
	},
	{
		slug: "week-5-ohio-state-iowa",
		kicker: "Week 5 · GameDay",
		headline: "No. 5 Ohio State at No. 14 Iowa — HX has Ohio State −9.7; Vegas has −13.5.",
		dek: "College GameDay is in Iowa City for the first time in 20 years. HASHMARK trims the road favorite.",
		date: STORY_DATE_WEEK5,
		body: [
			"No. 5 Ohio State visits No. 14 Iowa on Saturday (2:30 CT, CBS). Live HASHMARK: Ohio St −9.7 / 72.2%. Vegas close on the schedule: Ohio St −13.5, O/U 45.5. Same favorite; HX is ~3.8 points cooler on the Buckeyes at Kinnick.",
			"HX ranks Ohio State 2nd (7.81) against AP 5; Iowa is HX 23rd (3.71) vs AP 14 — a −9 ballot gap on the home side. Iowa jumped after the last-play 20–19 win at Michigan (NCAA / Bleacher Report GameDay). Ohio State’s only loss is the one-point road game at Texas.",
			"CBS and SI note Ohio State’s last Kinnick trip (55–24 loss in 2017) and Iowa’s early-season run game. Do not invent snaps. The card is agreement on the side, disagreement on the margin — useful contrast against the Florida–Missouri flip and the Miami–Clemson chill."
		],
		whyItMatters: "National GameDay window + HX’s Iowa under-rank vs a top-15 ballot home dog.",
		sources: [
			{
				label: "HASHMARK Schedule",
				href: "https://hashmarkcfb.com/schedule?w=5"
			},
			{
				label: "HASHMARK Board",
				href: "https://hashmarkcfb.com/"
			},
			{
				label: "CBS Sports · Ohio State–Iowa",
				href: "https://www.cbssports.com/college-football/news/ohio-state-iowa-prediction-picks-odds-spread-where-to-watch-live/"
			},
			{
				label: "SI · McElroy / GameDay",
				href: "https://www.si.com/fannation/college/cfb-hq/picks/greg-mcelroy-predicts-ohio-state-iowa-winner-college-gameday-heads-kinnick-buckeyes-hawkeyes"
			},
			{
				label: "Bleacher Report · GameDay",
				href: "https://bleacherreport.com/articles/25505507-espn-college-gameday-2026-week-5-schedule-location-predictions-and-more"
			},
			{
				label: "NCAA.com · Week 5 AP",
				href: "https://www.ncaa.com/news/football/article/2026-09-27/florida-flies-top-10-latest-ap-top-25-college-football-rankings"
			}
		]
	},
	{
		slug: "week-5-louisville-nc-state",
		kicker: "Week 5 · Winner flip",
		headline: "Vegas has Louisville −6.5. HX has NC State −0.6.",
		dek: "Louisville fell out of the AP. HASHMARK flips the favorite in Raleigh.",
		date: STORY_DATE_WEEK5,
		body: [
			"Louisville visits NC State on Saturday (2:30 CT, ACC Network). Live HASHMARK: NC State −0.6 / 51.6%. Vegas close on the schedule: Louisville −6.5, O/U 60.5 — a winner flip of roughly seven points from favorite to favorite.",
			"HX still has Louisville 26th (2.98) after the team dropped out of the Week 5 AP (was 16 on the Week 4 stamp). NC State is HX 33rd (2.10) and unranked. Wake Forest’s win at Louisville last week helped push the Cardinals off the ballot (NCAA others-receiving-votes list still has Louisville with 25 points).",
			"Stick to the live schedule number. Pair with Miami–Clemson if Marketing wants an ACC Saturday thread — this is the quieter flip under the Death Valley ABC card."
		],
		whyItMatters: "Clean winner flip on a team HX still rates inside the top 30 after an AP exit.",
		sources: [
			{
				label: "HASHMARK Schedule",
				href: "https://hashmarkcfb.com/schedule?w=5"
			},
			{
				label: "HASHMARK Rankings",
				href: "https://hashmarkcfb.com/rankings"
			},
			{
				label: "NCAA.com · Week 5 AP",
				href: "https://www.ncaa.com/news/football/article/2026-09-27/florida-flies-top-10-latest-ap-top-25-college-football-rankings"
			},
			{
				label: "CBS Sports · Miami–Clemson (ACC slate)",
				href: "https://www.cbssports.com/college-football/news/miami-clemson-prediction-picks-odds-spread-where-to-watch-live/"
			}
		]
	},
	{
		slug: "week-5-wku-nmsu-final",
		kicker: "Week 5 · Tape",
		headline: "HX took Western Kentucky −13. New Mexico State won 34–13.",
		dek: "First Week 5 winner-flip result is in.",
		date: STORY_DATE_WEEK5,
		body: [
			"Western Kentucky visited New Mexico State on Thursday (7:00 CT, CBSSN). Live HASHMARK had posted a winner flip: WKU −13.0 / 77.5% against Vegas NM State −2.5, O/U 54.5. Final: New Mexico State 34, Western Kentucky 13 (NMSU athletics / ESPN box). Aggies SU and cover; HX flip MISS.",
			"James Jones ran for 155 yards and a touchdown; De’Marcus Peters returned an interception for a score (ESPN). Rodney Tisdale Jr. threw for 314 yards with an interception for WKU. The card was one of the largest absolute HX–Vegas disagreements on the early Week 5 board — and the first flip result of the weekend went against the model.",
			"Same night: North Texas 45, Tulsa 44 in OT (ESPN). HX had Tulsa −0.3 / 50.9% vs Vegas Tulsa −1.5 — both sides leaned Tulsa."
		],
		whyItMatters: "Honest early-weekend tape note; social-ready “flip miss” before Friday’s ESPN/FOX windows.",
		sources: [
			{
				label: "HASHMARK Schedule",
				href: "https://hashmarkcfb.com/schedule?w=5"
			},
			{
				label: "NMSU athletics",
				href: "https://nmstatesports.com/news/2026/10/1/football-aggies-shine-in-all-three-phases-to-defeat-western-kentucky-in-cusa-opener.aspx"
			},
			{
				label: "ESPN · WKU @ NMSU",
				href: "https://www.espn.com/college-football/recap?gameId=401871049"
			},
			{
				label: "ESPN · UNT @ Tulsa",
				href: "https://www.espn.com/college-football/recap?gameId=401862786"
			},
			{
				label: "NMSU box score",
				href: "https://nmstatesports.com/sports/football/stats/2026/western-kentucky/boxscore/19276"
			}
		]
	},
	{
		slug: "week-4-tape",
		kicker: "Week 4 tape",
		headline: "Week 4 tape: 42/57 SU, 20/57 closer FLAG. Top 25 closer 8/18.",
		dek: "Full slate closer is a FLAG. Top 25 closer 8/18 is a FLAG. SU 12/18 in that cut. HX not retuned.",
		date: STORY_DATE_TAPE_WEEK4,
		body: [
			"Week 4 SU 42/57 (73.7%). HX closer to the final than Vegas 20/57 (35.1%) — FLAG, under 45%. Vegas closer 37/57. HX ATS 28/57 (49.1%). FBS–FBS only, n=57. Season W1–W4: SU 80.8% (164/203) · closer 40.9% (83/203). Soft-cal FLAG. This week’s ledger, not a retune.",
			"HX Top 25 involvement (n=18, hx_rank ≤25 on the live HX 2026.5 board): closer 8/18 (44.4%) — FLAG, under 45%. Vegas 10/18. SU 12/18. Full slate closer stays FLAG. The ranked cut did not clear 45% either.",
			"Six SU misses in the Top 25 cut: Ole Miss @ Florida, Iowa @ Michigan, Wisconsin @ Penn State, Texas A&M @ LSU, Missouri @ Mississippi State, Minnesota @ Washington. Minnesota @ Washington was closer for HX (Washington −8.0 vs Vegas WASH −10, FINAL 27–24) and still an SU miss.",
			"HX closer hits in the Top 25 cut (8): Northwestern @ Indiana, Clemson @ California, Texas @ Tennessee, Notre Dame @ Purdue, Oklahoma @ Georgia, Oregon @ USC, Missouri State @ SMU, Minnesota @ Washington.",
			"Fifteen full-slate SU misses, HX favorites: Army @ Temple, Wake Forest @ Louisville, Hawaiʻi @ Wyoming, Ole Miss @ Florida, TCU @ UCF, Iowa @ Michigan, Boise State @ Western Michigan, Wisconsin @ Penn State, Kansas State @ Cincinnati, Oklahoma State @ West Virginia, Texas A&M @ LSU, Missouri @ Mississippi State, Georgia Tech @ Stanford, Air Force @ Nevada, Minnesota @ Washington. Winner-flip hits: Navy @ UAB (HX UAB −13.8 vs Vegas NAVY −7, FINAL 20–24), Clemson @ California (HX Clemson −6.7 vs Vegas CAL −1.5, FINAL 24–10). Winner-flip misses: Army @ Temple, Ole Miss @ Florida, Boise State @ Western Michigan, Texas A&M @ LSU, Missouri @ Mississippi State, Air Force @ Nevada. HX ATS 28/57 (49.1%). Full-slate MAE HX 12.79 / Vegas 11.21. Brier 0.181. Research Vegas pack + ESPN FINALs. Soft-cal FLAG. all-D still in force. HX not retuned."
		],
		whyItMatters: "Fourth public ledger of 2026. Full slate closer is a FLAG. Top 25 closer 8/18 is a FLAG. SU 12/18 in that cut. HX not retuned.",
		sources: [{
			label: "HASHMARK Board",
			href: "https://hashmarkcfb.com/"
		}, {
			label: "HASHMARK Schedule",
			href: "https://hashmarkcfb.com/schedule?w=4"
		}]
	},
	{
		slug: "week-4-texas-am-lsu",
		kicker: "Week 4 · Winner flip",
		headline: "HX takes Texas A&M. Vegas takes LSU by more than a touchdown.",
		dek: "Both sides are 2–1 after SEC opener losses — and HASHMARK flips the favorite in Death Valley.",
		date: STORY_DATE_WEEK4,
		body: [
			"No. 23 Texas A&M visits No. 10 LSU on Saturday (6:30 CT, ABC). Live HASHMARK posts a winner flip: Texas A&M −2.7 / 57.4%. The sourced Vegas close on the schedule is LSU −8.5, O/U 51.5 — roughly an 11-point HX–market disagreement and the loudest ranked flip of the week.",
			"HX ranks Texas A&M 6th (6.11) against an AP Week 4 ballot that dropped the Aggies from 9 to 23 after the home loss to Kentucky. LSU sits HX 19th (4.08) while AP still has the Tigers 10th. Post–Week 3 FPI splits the difference: LSU 8th, A&M 12th. Among boards HASHMARK tracks, HX is the A&M-leaning model.",
			"Context without inventing snaps: both lost Week 3 SEC openers as favorites. A&M WR Terry Bussey is out for the season (lower-body / right-leg injury on the Kentucky kickoff). LSU safety Dashawn Spears is out for the season (ACL vs Ole Miss); TE Trey’Dez Green is expected to miss time (knee). SI’s LSU injury card also lists CB Ja’Keem Jackson questionable and WR Phillip Wright III out. Sam Leavitt has five interceptions to three touchdown passes through three games; Marcel Reed is coming off a rough Kentucky tape."
		],
		whyItMatters: "Primetime winner flip + HX’s season-long A&M overrate vs AP plummet. Lead card for the weekend.",
		sources: [
			{
				label: "HASHMARK Board",
				href: "https://hashmarkcfb.com/"
			},
			{
				label: "HASHMARK Schedule",
				href: "https://hashmarkcfb.com/schedule?w=4"
			},
			{
				label: "CBS Sports",
				href: "https://www.cbssports.com/college-football/news/lsu-texas-am-prediction-picks-odds-spread-where-to-watch-live/"
			},
			{
				label: "SI · LSU",
				href: "https://www.si.com/college/lsu/football/no-10-lsu-vs-no-23-texas-am-how-to-watch-odds-injuries-and-more"
			},
			{
				label: "Yahoo · Week 4 guide",
				href: "https://sports.yahoo.com/college-football/article/week-4-college-football-viewers-guide-texas-at-tennessee-ole-miss-florida-iowa-michigan-lsu-oregon-usc-132448309.html"
			},
			{
				label: "NCAA.com · Week 4 AP",
				href: "https://www.ncaa.com/news/football/article/2026-09-20/ole-miss-enters-top-five-latest-ap-top-25-college-football-rankings"
			},
			{
				label: "The Big Lead · FPI",
				href: "https://www.thebiglead.com/updated-espn-fpi-college-football-top-25-rankings-after-wild-week-3/"
			}
		]
	},
	{
		slug: "week-4-ole-miss-florida",
		kicker: "Week 4 · Winner flip",
		headline: "Vegas has Florida −3.5. HX has Ole Miss −2.5. Lacy is a game-time call.",
		dek: "AP’s new No. 4 road underdog — and HASHMARK still takes the Rebels.",
		date: STORY_DATE_WEEK4,
		body: [
			"No. 4 Ole Miss visits No. 21 Florida on Saturday (2:30 CT, ABC). Live HASHMARK: Ole Miss −2.5 / 56.8%. Vegas close on the schedule: Florida −3.5, O/U 58.5 — another winner flip on the SEC slate.",
			"Ole Miss jumped to AP 4 after beating LSU 32–24. HX still has the Rebels 8th (5.45) — four spots behind the new ballot. Florida is HX 24th (3.50) and AP 21st in its first Sumrall-era ranking. FPI is warmer on Florida (16th) than HX is.",
			"The injury cloud is sourced. Junior RB Kewan Lacy re-injured his surgically repaired left shoulder vs LSU and opened Wednesday’s SEC availability report as questionable. Pete Golding said the MRI wasn’t nearly as bad as we thought and called him a game-time decision (SI Ole Miss, Sep 24). Yahoo notes LSU ran for 172 yards in Oxford — Florida’s Jadan Baugh has 458 rush yards and eight touchdowns through three games."
		],
		whyItMatters: "Second ABC winner flip of the day; Lacy status is the national desk’s injury lead.",
		sources: [
			{
				label: "HASHMARK Schedule",
				href: "https://hashmarkcfb.com/schedule?w=4"
			},
			{
				label: "SI · Ole Miss · Lacy",
				href: "https://www.si.com/college/olemiss/football/where-kewan-lacy-lands-on-first-injury-report-for-ole-miss-vs-florida"
			},
			{
				label: "Yahoo · Week 4 guide",
				href: "https://sports.yahoo.com/college-football/article/week-4-college-football-viewers-guide-texas-at-tennessee-ole-miss-florida-iowa-michigan-lsu-oregon-usc-132448309.html"
			},
			{
				label: "NCAA.com · Week 4 AP",
				href: "https://www.ncaa.com/news/football/article/2026-09-20/ole-miss-enters-top-five-latest-ap-top-25-college-football-rankings"
			},
			{
				label: "The Big Lead · FPI",
				href: "https://www.thebiglead.com/updated-espn-fpi-college-football-top-25-rankings-after-wild-week-3/"
			}
		]
	},
	{
		slug: "week-4-texas-tennessee",
		kicker: "Week 4 · GameDay",
		headline: "No. 1 Texas at No. 14 Tennessee — HX and Vegas are within a point.",
		dek: "College GameDay is in Knoxville. The HASHMARK number is not the disagreement story this time.",
		date: STORY_DATE_WEEK4,
		body: [
			"No. 1 Texas visits No. 14 Tennessee on Saturday (11:00 CT, ABC). Live HASHMARK: Texas −3.8 / 59.9%. Vegas close on the schedule: Texas −4.5, O/U 55.5. That is a rare close card on a weekend full of flips.",
			"HX ranks Texas 5th (6.44) against AP’s No. 1; Tennessee is HX 18th (4.08) vs AP 14. FPI has Texas 2nd and Tennessee 10th — so the market and FPI are closer to each other than either is to HX’s Texas under-rank relative to the ballot.",
			"Injury note for the desk: Texas RB Hollywood Smothers remains questionable (lower-leg) on the Thursday SEC report, with local reports flagging real concern he may not go. Do not invent snaps. Yahoo frames Faizon Brandon’s early Tennessee tape (nine total TDs, zero interceptions) against a Texas defense allowing 3.4 yards per carry."
		],
		whyItMatters: "National window + clean HX/Vegas agreement contrast against the A&M–LSU and Ole Miss–Florida flips.",
		sources: [
			{
				label: "HASHMARK Schedule",
				href: "https://hashmarkcfb.com/schedule?w=4"
			},
			{
				label: "Yahoo · Week 4 guide",
				href: "https://sports.yahoo.com/college-football/article/week-4-college-football-viewers-guide-texas-at-tennessee-ole-miss-florida-iowa-michigan-lsu-oregon-usc-132448309.html"
			},
			{
				label: "Rocky Top Insider · Smothers",
				href: "https://www.rockytopinsider.com/2026/09/24/key-texas-running-back-hollywood-smothers-remains-questionable-on-thursday-night-sec-injury-report-before-tennessee-game/"
			},
			{
				label: "NCAA.com · Week 4 AP",
				href: "https://www.ncaa.com/news/football/article/2026-09-20/ole-miss-enters-top-five-latest-ap-top-25-college-football-rankings"
			},
			{
				label: "The Big Lead · FPI",
				href: "https://www.thebiglead.com/updated-espn-fpi-college-football-top-25-rankings-after-wild-week-3/"
			}
		]
	},
	{
		slug: "week-4-oregon-usc",
		kicker: "Week 4 · HX Flag",
		headline: "Vegas has Oregon −3 at the Coliseum. HX has Oregon −6 — and ranks them fourth.",
		dek: "AP’s No. 20 Ducks are still HX’s No. 4. Saturday night NBC is the stress test.",
		date: STORY_DATE_WEEK4,
		body: [
			"No. 20 Oregon visits No. 12 USC on Saturday (6:30 CT, NBC). Live HASHMARK: Oregon −6.0 / 65.1%. Vegas close on the schedule: Oregon −3.0, O/U 62.5 — a three-point chill, not a smash gap, but the ranking disagreement is huge.",
			"HX has Oregon 4th (6.91) — +16 vs AP Week 4’s 20th, still the biggest positive AP gap among HX’s Top 10 after Texas A&M’s ballot freefall. USC is HX 21st (3.85) against AP 12. FPI has Oregon 9th and USC 18th, so HX is the Oregon-bullish board and the USC-skeptical one.",
			"Oregon already owns a loss (Oklahoma State in Week 2). USC is 4–0 but Yahoo flags 75 points allowed over the last two weeks, including 35 to Rutgers. Stick to the number on hashmarkcfb.com/schedule. Do not invent portal or injury angles beyond what the desk sources."
		],
		whyItMatters: "Clean brand story — HX’s Oregon overrate vs AP meets a live ranked road favorite.",
		sources: [
			{
				label: "HASHMARK Board",
				href: "https://hashmarkcfb.com/"
			},
			{
				label: "HASHMARK Schedule",
				href: "https://hashmarkcfb.com/schedule?w=4"
			},
			{
				label: "Yahoo · Week 4 guide",
				href: "https://sports.yahoo.com/college-football/article/week-4-college-football-viewers-guide-texas-at-tennessee-ole-miss-florida-iowa-michigan-lsu-oregon-usc-132448309.html"
			},
			{
				label: "NCAA.com · Week 4 AP",
				href: "https://www.ncaa.com/news/football/article/2026-09-20/ole-miss-enters-top-five-latest-ap-top-25-college-football-rankings"
			},
			{
				label: "The Big Lead · FPI",
				href: "https://www.thebiglead.com/updated-espn-fpi-college-football-top-25-rankings-after-wild-week-3/"
			}
		]
	},
	{
		slug: "week-4-clemson-cal",
		kicker: "Week 4 · Friday",
		headline: "Vegas has Cal −1.5. HX has Clemson −6.7.",
		dek: "ACC after dark — HASHMARK flips the favorite in Berkeley.",
		date: STORY_DATE_WEEK4,
		body: [
			"Clemson visits California on Friday (9:30 CT, ESPN). Live HASHMARK: Clemson −6.7 / 66.5%. Vegas close on the schedule: Cal −1.5, O/U 50.5 — a winner flip and the Friday late window.",
			"HX still has Clemson 22nd (3.83) after the LSU loss in Week 1 and the UNC win last week; AP has the Tigers unranked. Yahoo notes freshman QB Tait Reynolds in his first road start after the weather-delayed UNC win, with Cal CB Kingston Lopa at five interceptions after Wagner.",
			"Last week’s UNC–Clemson card was the loudest spread gap on the board (HX Clemson −21.6 vs Vegas −3.5). This week the absolute gap is smaller, but the favorite flip is cleaner for social. Stick to the live schedule number."
		],
		whyItMatters: "Ready Friday social before the Saturday ABC slate; keeps the Clemson HX-over-AP thread alive.",
		sources: [
			{
				label: "HASHMARK Schedule",
				href: "https://hashmarkcfb.com/schedule?w=4"
			},
			{
				label: "HASHMARK Board",
				href: "https://hashmarkcfb.com/"
			},
			{
				label: "Yahoo · Week 4 guide",
				href: "https://sports.yahoo.com/college-football/article/week-4-college-football-viewers-guide-texas-at-tennessee-ole-miss-florida-iowa-michigan-lsu-oregon-usc-132448309.html"
			}
		]
	},
	{
		slug: "week-4-missouri-mississippi-state",
		kicker: "Week 4 · Winner flip",
		headline: "Vegas has Miss State −6.5. HX has Missouri −9.5.",
		dek: "Two newly relevant SEC teams — and HASHMARK flips the home favorite in Starkville.",
		date: STORY_DATE_WEEK4,
		body: [
			"No. 19 Missouri visits No. 24 Mississippi State on Saturday (6:45 CT, SEC Network). Live HASHMARK: Missouri −9.5 / 71.9%. Vegas close on the schedule: Miss St −6.5, O/U 58.5 — a winner flip of roughly 16 points from favorite to favorite.",
			"HX ranks Missouri 15th (4.26) vs AP 19; Mississippi State is HX 67th (0.20) while AP Week 4 has the Bulldogs 24th for the first time since 2022. That is a massive HX–ballot disagreement on the home side. FPI has Mississippi State 22nd — closer to AP than to HX.",
			"Yahoo frames Kamario Taylor’s early star turn and last year’s 4–0-then-collapse MSU pattern. Stick to the schedule number. Pair with A&M–LSU and Ole Miss–Florida if the cut is an SEC flips thread — Missouri is the quiet third flip on Saturday night."
		],
		whyItMatters: "Completes the SEC winner-flip trio; HX’s Miss State under-rank vs a new AP entry.",
		sources: [
			{
				label: "HASHMARK Schedule",
				href: "https://hashmarkcfb.com/schedule?w=4"
			},
			{
				label: "HASHMARK Board",
				href: "https://hashmarkcfb.com/"
			},
			{
				label: "Yahoo · Week 4 guide",
				href: "https://sports.yahoo.com/college-football/article/week-4-college-football-viewers-guide-texas-at-tennessee-ole-miss-florida-iowa-michigan-lsu-oregon-usc-132448309.html"
			},
			{
				label: "NCAA.com · Week 4 AP",
				href: "https://www.ncaa.com/news/football/article/2026-09-20/ole-miss-enters-top-five-latest-ap-top-25-college-football-rankings"
			},
			{
				label: "The Big Lead · FPI",
				href: "https://www.thebiglead.com/updated-espn-fpi-college-football-top-25-rankings-after-wild-week-3/"
			}
		]
	},
	{
		slug: "week-3-tape",
		kicker: "Week 3 tape",
		headline: "Week 3 tape: 49/56 SU, 23/56 closer FLAG. Top 25 closer 5/21.",
		dek: "Full slate closer is a FLAG. Top 25 closer 5/21. SU 20/21 in that cut. HX not retuned.",
		date: STORY_DATE_TAPE_WEEK3,
		body: [
			"Week 3 SU 49/56 (87.5%). HX closer to the final than Vegas 23/56 (41.1%) — FLAG, under 45%. Vegas closer 33/56. HX ATS 29/56 (51.8%). FBS–FBS only, n=56. Season W1–W3: SU 83.6% (122/146) · closer 43.2% (63/146). This week’s ledger, not the 70.8% 2019–2025 claim.",
			"HX Top 25 involvement (n=21, hx_rank ≤25 on the live board): closer 5/21 (23.8%). Vegas 16/21. SU 20/21. Full slate closer stays FLAG. The ranked cut was not the scorecard beat this week — margin accuracy lagged Vegas on several chalk blowouts.",
			"The one SU miss in the Top 25 cut: Kentucky @ Texas A&M (HX Texas A&M −26.0 / Vegas TA&M −16.5 / FINAL Kentucky 31–Texas A&M 21). Vegas closer.",
			"HX closer hits in the Top 25 cut (5): Miami @ Wake Forest, USC @ Rutgers, Troy @ Missouri, LSU @ Ole Miss, UTSA @ Texas.",
			"Seven full-slate SU misses, HX favorites: Kentucky @ Texas A&M, Mississippi State @ South Carolina, East Carolina @ Old Dominion, UConn @ Southern Miss, Ohio @ South Alabama, West Virginia @ Virginia, James Madison @ San Diego State. Winner-flip hits: Nevada @ Middle Tennessee (HX Middle Tennessee −5.0 vs Vegas NEV −3.5, FINAL 20–27), LSU @ Ole Miss (HX Ole Miss −7.8 vs Vegas LSU −3, FINAL 24–32). Winner-flip misses: UConn @ Southern Miss, Ohio @ South Alabama. HX ATS 29/56 (51.8%). Full-slate MAE HX 10.03 / Vegas 8.71. Brier 0.119. Research Vegas pack + ESPN FINALs. HX not retuned."
		],
		whyItMatters: "Third public ledger of 2026. Full slate closer is a FLAG. Top 25 closer 5/21. SU 20/21 in that cut. HX not retuned.",
		sources: [{
			label: "HASHMARK Board",
			href: "https://hashmarkcfb.com/"
		}, {
			label: "HASHMARK Schedule",
			href: "https://hashmarkcfb.com/schedule?w=3"
		}]
	},
	{
		slug: "week-3-houston-texas-tech",
		kicker: "Week 3 · Friday",
		headline: "Vegas has Texas Tech −7.5. HX has Tech −18.8.",
		dek: "Friday night FOX is the first stress test of HASHMARK’s Tech overrate vs AP.",
		date: STORY_DATE_WEEK3,
		body: [
			"No. 22 Houston visits No. 13 Texas Tech on Friday (7:00 CT, FOX). Live HASHMARK: Texas Tech −18.8 / 84.4%. Vegas close on the schedule: Texas Tech −7.5 — an ~11-point gap and the loudest Friday card.",
			"HX ranks Texas Tech 7th (5.84), +6 vs AP’s 13. Houston sits AP 22 / HX 41 (−19), the second-largest negative AP gap on the Week 3 disagreement card. Post–Week 2 FPI has Tech 16th; SP+ has Tech 15th (19.1). HX is the bullish Tech model among the boards HASHMARK tracks.",
			"This is an HX-vs-market and HX-vs-ballot story, not a claim about Houston’s résumé after two wins. The number on the schedule is the post. If Tech covers like an HX 7 seed, the prior looks early. If Houston keeps it one-score, the book was closer."
		],
		whyItMatters: "Ready Friday social before the Magnolia Bowl lead; HX brand disagreement with a live kick tonight.",
		sources: [
			{
				label: "HASHMARK Board",
				href: "https://hashmarkcfb.com/"
			},
			{
				label: "HASHMARK Schedule",
				href: "https://hashmarkcfb.com/schedule?w=3"
			},
			{
				label: "NCAA.com · Week 3 AP",
				href: "https://www.ncaa.com/news/football/article/2026-09-13/texas-climbs-no-1-oregon-plummets-latest-ap-top-25-college-football-rankings"
			},
			{
				label: "The Big Lead · FPI",
				href: "https://www.thebiglead.com/updated-espn-fpi-college-football-top-25-rankings-after-wild-week-2/"
			},
			{
				label: "Gators Wire · SP+",
				href: "https://gatorswire.usatoday.com/story/sports/college/gators/football/2026/09/13/florida-football-sp-rankings-ratings-week-2-campbell-win/91746475007/"
			}
		]
	},
	{
		slug: "week-3-lsu-ole-miss",
		kicker: "Week 3 · Magnolia Bowl",
		headline: "HX takes Ole Miss. Vegas takes LSU. Leavitt is questionable.",
		dek: "First AP top-10 Magnolia Bowl since 1962 — and HASHMARK flips the favorite in Oxford.",
		date: STORY_DATE_WEEK3,
		body: [
			"No. 7 LSU visits No. 8 Ole Miss on Saturday (6:30 CT, ABC). Live HASHMARK posts a winner flip: Ole Miss −7.8 / 68.8%. The sourced Vegas close on the schedule is LSU −3.0, O/U 59.5.",
			"That is the cleanest HX-vs-market card of the weekend. HX ranks Ole Miss 8th (5.46) — even with AP — and still has LSU 19th (4.06) against an AP ballot that has the Tigers 7th. Public boards are warmer on LSU than HX: post–Week 2 FPI has LSU 9th and Ole Miss 17th; SP+ (Sept. 13) has LSU 8th (24.1) and Ole Miss 20th (15.2). HX is the Rebel-leaning model among the boards HASHMARK tracks.",
			"The injury cloud is real and sourced. LSU QB Sam Leavitt was upgraded from doubtful to questionable on Thursday’s SEC availability report. Reuters / Field Level Media and WAFB report he missed Wednesday with back spasms (per LouisianaSports.net / Matt Moscona) and returned Thursday; the SEC report itself does not name the injury. Lane Kiffin stayed quiet. If he sits, backups Husan Longstreet or Landen Clark are the next names in the public notes — do not invent snaps.",
			"Context without inventing: first time both sides enter AP top 10 since 1962 (WLBT / Saturday Down South); Kiffin’s first game back at Vaught-Hemingway as LSU coach."
		],
		whyItMatters: "Primetime winner flip + Leavitt status + HX’s season-long LSU under-rank vs AP. Lead card for the weekend.",
		sources: [
			{
				label: "HASHMARK Board",
				href: "https://hashmarkcfb.com/"
			},
			{
				label: "HASHMARK Schedule",
				href: "https://hashmarkcfb.com/schedule?w=3"
			},
			{
				label: "Reuters · Leavitt questionable",
				href: "https://www.reuters.com/sports/lsu-qb-sam-leavitt-upgraded-questionable-vs-ole-miss--flm-2026-09-18/"
			},
			{
				label: "WAFB",
				href: "https://www.wafb.com/2026/09/18/lsu-qb-sam-leavitt-no-longer-listed-doubtful-ahead-ole-miss-matchup/"
			},
			{
				label: "WLBT · Magnolia Bowl since 1962",
				href: "https://www.wlbt.com/2026/09/18/no-8-ole-miss-no-7-lsu-meet-first-top-10-magnolia-bowl-since-1962/"
			},
			{
				label: "NCAA.com · Week 3 AP",
				href: "https://www.ncaa.com/news/football/article/2026-09-13/texas-climbs-no-1-oregon-plummets-latest-ap-top-25-college-football-rankings"
			},
			{
				label: "The Big Lead · FPI",
				href: "https://www.thebiglead.com/updated-espn-fpi-college-football-top-25-rankings-after-wild-week-2/"
			},
			{
				label: "Gators Wire · SP+",
				href: "https://gatorswire.usatoday.com/story/sports/college/gators/football/2026/09/13/florida-football-sp-rankings-ratings-week-2-campbell-win/91746475007/"
			}
		]
	},
	{
		slug: "week-3-unc-clemson",
		kicker: "Week 3 · HX Flag",
		headline: "Vegas has Clemson −3.5. HX has Clemson −21.6.",
		dek: "An ~18-point chill is the biggest HX–market disagreement on the Week 3 Top 25–adjacent slate.",
		date: STORY_DATE_WEEK3,
		body: [
			"North Carolina visits Clemson on Saturday (11:00 CT, ESPN/Disney+). Live HASHMARK: Clemson −21.6 / 86.9%. Vegas close on the schedule: Clemson −3.5, O/U 44.5.",
			"That absolute gap (~18 points) dwarfs most of the weekend’s ranked cards. HX still has Clemson 22nd (3.83) after the LSU loss — AP has the Tigers unranked. The market is pricing a short-field-goal favorite; HX is pricing a three-score home side.",
			"Belichick’s UNC is the road story the national desk will write. Stick to the number on the HASHMARK schedule. Do not invent Carolina injury or portal angles. Pair with Indiana–WKU and USC–Rutgers if the cut is “where HX and Vegas disagree” — Clemson is the largest sourced spread gap among the featured cards."
		],
		whyItMatters: "Largest sourced HX–Vegas spread gap on the Week 3 slate HASHMARK is featuring.",
		sources: [
			{
				label: "HASHMARK Schedule",
				href: "https://hashmarkcfb.com/schedule?w=3"
			},
			{
				label: "HASHMARK Board",
				href: "https://hashmarkcfb.com/"
			},
			{
				label: "NCAA.com · Week 3 AP",
				href: "https://www.ncaa.com/news/football/article/2026-09-13/texas-climbs-no-1-oregon-plummets-latest-ap-top-25-college-football-rankings"
			}
		]
	},
	{
		slug: "week-3-usc-rutgers",
		kicker: "Week 3 · HX Flag",
		headline: "Vegas wants USC −23.5 at Rutgers. HX has −9.3.",
		dek: "A 14-point chill on CBS — and the Trojans’ leading receiver is out.",
		date: STORY_DATE_WEEK3,
		body: [
			"No. 12 USC visits Rutgers on Saturday (2:30 CT, CBS) for the Big Ten opener. Live HASHMARK: USC −9.3 / 71.5%. Vegas close on the schedule: USC −23.5, O/U 59.5.",
			"That is a clear “HX cools chalk” card. HX ranks USC 21st (3.88) against AP 12. FPI has USC 10th; SP+ has USC 12th (19.5). HX is cooler on the Trojans than the poll, FPI, and the book.",
			"Injury context is sourced, not invented. Freshman WR Trent Mosley is Out on USC’s first Big Ten injury report vs Rutgers. Lincoln Riley told SI the timeline is “not extremely long-term” but still inconclusive; CBS’s Matt Zenitz reported Mosley is expected to miss multiple games. Mosley had 13 catches, 255 yards, four TDs through three games (SI). Do not invent snap counts for anyone else — the spread gap is the story; the injury is the public why."
		],
		whyItMatters: "Second-largest featured chill after Clemson/Indiana; pairs injury news with an HX–Vegas disagreement.",
		sources: [
			{
				label: "HASHMARK Schedule",
				href: "https://hashmarkcfb.com/schedule?w=3"
			},
			{
				label: "HASHMARK Board",
				href: "https://hashmarkcfb.com/"
			},
			{
				label: "Sports Illustrated · Mosley",
				href: "https://www.si.com/college/usc/football/lincoln-riley-explains-trent-mosley-status-official-injury-report"
			},
			{
				label: "ESPN · Mosley",
				href: "https://www.espn.com/college-football/story/_/id/49961942/usc-star-freshman-receiver-trent-mosley-vs-rutgers-undisclosed-injury"
			},
			{
				label: "NCAA.com · Week 3 AP",
				href: "https://www.ncaa.com/news/football/article/2026-09-13/texas-climbs-no-1-oregon-plummets-latest-ap-top-25-college-football-rankings"
			},
			{
				label: "The Big Lead · FPI",
				href: "https://www.thebiglead.com/updated-espn-fpi-college-football-top-25-rankings-after-wild-week-2/"
			},
			{
				label: "Gators Wire · SP+",
				href: "https://gatorswire.usatoday.com/story/sports/college/gators/football/2026/09/13/florida-football-sp-rankings-ratings-week-2-campbell-win/91746475007/"
			}
		]
	},
	{
		slug: "week-3-indiana-wku",
		kicker: "Week 3 · HX Flag",
		headline: "Vegas has Indiana −44.5. HX has Indiana −20.8.",
		dek: "A 23-point chill on Peacock — HASHMARK refuses the smash number.",
		date: STORY_DATE_WEEK3,
		body: [
			"Western Kentucky visits No. 4 Indiana on Saturday (3:00 CT, Peacock). Live HASHMARK: Indiana −20.8 / 86.1%. Vegas close on the schedule: Indiana −44.5, O/U 60.5.",
			"That is the largest absolute HX–Vegas gap on the featured Week 3 cards. HX ranks Indiana 11th (4.98) against AP 4. FPI has Indiana 6th; SP+ has Indiana 5th (25.4). Public efficiency boards and the ballot love the Hoosiers more than HX does — and the book is pricing a five-touchdown favorite HX will not match.",
			"Do not invent WKU injury or Indiana portal angles. When the market goes nuclear, HX stays inside two to three scores. Pair with Clemson (−21.6 vs −3.5) and USC (−9.3 vs −23.5) for a three-chills cut."
		],
		whyItMatters: "Largest featured absolute spread gap; frames HX as the cooler chalk model on smash favorites.",
		sources: [
			{
				label: "HASHMARK Schedule",
				href: "https://hashmarkcfb.com/schedule?w=3"
			},
			{
				label: "HASHMARK Board",
				href: "https://hashmarkcfb.com/"
			},
			{
				label: "NCAA.com · Week 3 AP",
				href: "https://www.ncaa.com/news/football/article/2026-09-13/texas-climbs-no-1-oregon-plummets-latest-ap-top-25-college-football-rankings"
			},
			{
				label: "The Big Lead · FPI",
				href: "https://www.thebiglead.com/updated-espn-fpi-college-football-top-25-rankings-after-wild-week-2/"
			},
			{
				label: "Gators Wire · SP+",
				href: "https://gatorswire.usatoday.com/story/sports/college/gators/football/2026/09/13/florida-football-sp-rankings-ratings-week-2-campbell-win/91746475007/"
			}
		]
	},
	{
		slug: "week-2-tape",
		kicker: "Week 2 tape",
		headline: "Week 2 tape: 37/47 SU, 20/47 closer FLAG. Top 25 closer 12/19.",
		dek: "Full slate closer is a FLAG. HX Top 25 desk beat the book 12/19. HX not retuned.",
		date: STORY_DATE_TAPE_WEEK2,
		body: [
			"Week 2 SU 37/47 (78.7%). HX closer to the final than Vegas 20/47 (42.6%) — FLAG, under 45%. Vegas closer 27/47. FBS–FBS only, n=47. Season W1–W2: SU 81.1% · closer 44.4%. This week’s ledger, not the 70.8% 2019–2025 claim.",
			"HX Top 25 involvement (n=19, hx_rank ≤25 on HX 2026.3 pre-Δ): closer 12/19 (63.2%). Vegas 7/19. SU 17/19. MAE HX 10.81 / Vegas 12.03. That is the public scorecard beat. Full slate closer is soft. The ranked desk beat the book. AP-only alt is 12/18 (66.7%); HX Top 25 is the cut.",
			"The two SU misses in the Top 25 cut: Oregon @ OKST (HX Oregon −27.0 / Vegas ORE −23.5 / FINAL 31–39) and OSU @ Texas (HX Ohio St −1.0 / Vegas TEX −1.5 / FINAL 23–24). Both Vegas closer.",
			"HX closer hits (12): Missouri @ Kansas, OU @ Michigan, ASU @ Texas A&M, Arizona @ BYU, Rice @ Notre Dame, Alabama @ Kentucky, Utah St @ Washington, Iowa St @ Iowa, Louisiana Tech @ LSU, Texas Tech @ Oregon St, Arkansas @ Utah, Louisiana @ USC. Vegas closer (7): Oregon @ OKST, Penn St @ Temple, WKU @ Georgia, Tennessee @ Georgia Tech, Georgia Southern @ Clemson, OSU @ Texas, Charlotte @ Ole Miss.",
			"Michigan winner-flip HIT: HX Mich −5.4 vs Vegas OU −5.5, FINAL Mich 17–10. Ten full-slate SU misses, HX favorites: Rutgers @ BC, App @ ECU, Oregon @ OKST, Duke @ Illinois, MSST @ Minnesota, UTSA @ Texas St, UNLV @ UNT, GaSt @ Kennesaw, Tulsa @ Sam Houston, OSU @ Texas. Winner-flip hits: USF @ Army, OU @ Michigan, Cal @ Syracuse, Navy @ FAU. HX ATS 20/47 (42.6%). Full-slate MAE HX 12.2 / Vegas 10.49. Brier 0.147. Research Vegas pack + ESPN FINALs. Tape is pre-Δ. HX stays 2026.3. No retune."
		],
		whyItMatters: "Second public ledger of 2026. Full slate closer is a FLAG. Top 25 desk beat Vegas 12/19. HX stays 2026.3 until a separate 2026.4 ship.",
		sources: [{
			label: "HASHMARK Board",
			href: "https://hashmarkcfb.com/"
		}, {
			label: "HASHMARK Schedule",
			href: "https://hashmarkcfb.com/schedule?w=2"
		}]
	},
	{
		slug: "week-1-tape",
		kicker: "Week 1 tape",
		headline: "Week 1 tape: 36/43 SU, 20/43 closer. HX not retuned.",
		dek: "Straight-up holds. Closer is a coin. Movers are O/D EPA — not a second rating.",
		date: STORY_DATE_TAPE,
		body: [
			"Week 1 SU 36/43 (83.7%). HX closer to the final than Vegas 20/43 (46.5%). Same tape, two scores. The SU number is this week’s ledger, not the 70.8% 2019–2025 claim.",
			"Top |ΔHX| movers are O/D EPA — Rutgers, UMass, James Madison, Liberty, Notre Dame, Wisconsin. Term = O/D. No HX retune. No second rating.",
			"The board’s disagreement card is Week 1 AP, not the Aug 17 preseason ballot. Virginia (−20), Houston (−18), LSU (−11), Missouri (+9), Texas Tech (+6) are the flags."
		],
		whyItMatters: "First full-slate public ledger of 2026. SU is the hit; closer is not. HX stays 2026.3.",
		sources: [{
			label: "HASHMARK Board",
			href: "https://hashmarkcfb.com/"
		}, {
			label: "HASHMARK Schedule",
			href: "https://hashmarkcfb.com/schedule?w=1"
		}]
	},
	{
		slug: "week-1-lsu-clemson-gap",
		kicker: "Week 1 · HX Flag",
		headline: "HX sees Clemson–LSU as a one-score game. Vegas does not.",
		dek: "Lane Kiffin’s debut in Baton Rouge is priced like a double-digit home favorite. HASHMARK is barely buying it.",
		date: STORY_DATE_WEEK1,
		body: [
			"Clemson visits LSU Saturday night (6:30 CT, ABC). Live HX has LSU at −3.6 (59.5% win probability). The sourced Vegas close on the Week 1 schedule is LSU −10.5 with O/U 51.5 — nearly seven points of daylight, the largest HX-vs-Vegas disagreement on the Week 1 slate.",
			"Preseason AP has LSU 11th. HX has them 20th (4.02), nine spots below the ballot, the largest HX–AP rank gap among ranked teams. Clemson is HX 21st and unranked in AP. ESPN FPI’s preseason title-odds table still keeps LSU in the top-10 championship conversation. HX is cooler on the Kiffin reboot until the tape proves otherwise.",
			"This is the cleanest trust-the-model-or-trust-the-market card of Week 1."
		],
		whyItMatters: "Biggest live HX–Vegas gap; also the largest HX–AP rank gap among ranked teams.",
		sources: [
			{
				label: "HASHMARK Schedule",
				href: "https://hashmarkcfb.com/schedule?w=1"
			},
			{
				label: "HASHMARK Board",
				href: "https://hashmarkcfb.com/"
			},
			{
				label: "NBC Sports",
				href: "https://www.nbcsports.com/betting/college-football/news/lsu-vs-clemson-prediction-odds-expert-picks-team-and-player-news-betting-trends-and-stats"
			},
			{
				label: "Action Network",
				href: "https://www.actionnetwork.com/ncaaf-game/clemson-lsu-score-odds-september-5-2026/287971"
			},
			{
				label: "AP Top 25",
				href: "https://apnews.com/hub/ap-top-25-college-football-poll"
			}
		]
	},
	{
		slug: "week-1-georgia-hx-one",
		kicker: "Week 1 · Board",
		headline: "HX opens Week 1 with Georgia on top — and Ohio State as the consensus counterweight",
		dek: "A 0.04 HX edge over the Buckeyes puts Kirby Smart ahead of AP, FPI, and SP+.",
		date: STORY_DATE_WEEK1,
		body: ["The live Top 25 still reads Georgia 7.89, Ohio State 7.85. Preseason AP has Ohio State No. 1 and Georgia No. 3. ESPN’s preseason FPI posts Ohio State No. 1 (FPI 28.7) with the highest national-title odds; Georgia sits fifth in that title-odds ordering. Bill Connelly’s final preseason SP+ crowned Ohio State No. 1 (32.7) with Georgia around No. 4 (26.4).", "Roster talent composite still lists Georgia first (94.3). Ohio State hosts Ball State Saturday (11:30 CT, BTN) as a −68.7 HX smash. HX is a talent-and-efficiency prior, not a résumé poll. That 0.04 gap is the brand disagreement."],
		whyItMatters: "Defines HASHMARK vs AP/FPI/SP+ for the season-long comparison desk.",
		sources: [
			{
				label: "HASHMARK Board",
				href: "https://hashmarkcfb.com/"
			},
			{
				label: "AP Top 25",
				href: "https://sportsdata.usatoday.com/football/ncaaf/ap-poll"
			},
			{
				label: "On3 · ESPN FPI",
				href: "https://www.on3.com/teams/ohio-state-buckeyes/news/ohio-state-buckeyes-football-espn-fpi-preseason-top-25-rankings-2/"
			},
			{
				label: "On3 · Preseason Top 25",
				href: "https://www.on3.com/news/espn-reveals-final-update-to-preseason-top-25-rankings-ahead-of-2026-college-football-season/"
			},
			{
				label: "ESPN · SP+",
				href: "https://www.espn.com/college-football/story/_/id/49593338/final-preseason-college-football-sp+-rankings-takeaways-2026"
			}
		]
	},
	{
		slug: "week-1-miami-stanford-gap",
		kicker: "Week 1 · HX Flag",
		headline: "Miami −17 at Stanford on HX. Vegas wants −23.5.",
		dek: "Friday night in Palo Alto is the other big market disagreement on the live HASHMARK board.",
		date: STORY_DATE_WEEK1,
		body: ["No. 7 / HX No. 10 Miami opens at Stanford Friday (8:00 CT, ESPN). HASHMARK posts Miami −17.0 (82.5%). The sourced Vegas close on the Week 1 schedule is Miami −23.5 — a 6.5-point chill from HX versus the market, second only to the LSU gap.", "Miami is still top-10 (5.23) but three spots below preseason AP (No. 7). Stanford already has a Week 0 win (37–27 over Hawaiʻi). HX is not fading Miami so much as refusing to price a three-touchdown road cover off one Cardinal tape."],
		whyItMatters: "Second-largest sourced HX–Vegas gap; clean Friday lead.",
		sources: [
			{
				label: "HASHMARK Schedule",
				href: "https://hashmarkcfb.com/schedule?w=1"
			},
			{
				label: "HASHMARK Board",
				href: "https://hashmarkcfb.com/"
			},
			{
				label: "NCAA.com TV schedule",
				href: "https://www.ncaa.com/news/football/article/college-football-tv-schedule-game-times-preview"
			}
		]
	},
	{
		slug: "week-1-oregon-boise",
		kicker: "Week 1 · Matchup",
		headline: "No. 2 Oregon hosts a CFP-proven Boise State — HX still wants a multi-score Autzen night",
		dek: "The Ducks’ nonconference home streak meets a Pac-12 flagship with playoff recent history.",
		date: STORY_DATE_WEEK1,
		body: ["Saturday at Autzen (2:30 CT, CBS). Preseason AP No. 2 Oregon (HX No. 4, 6.97) hosts Boise State. HX has Oregon −25.1 (89.4%). Public books sit in the mid-20s — CBS Sports / Bleacher Report around Oregon −24.5, total near 51.5. HASHMARK’s Vegas column on this game is blank, so that is not a HASHMARK close.", "Oregon’s long FBS nonconference home streak meets a Pac-12 flagship with recent CFP history. HX is slightly cooler than AP (−2) and still top-five. If Boise keeps it inside two scores, that is a national story."],
		whyItMatters: "Best on-paper Week 1 game that isn’t ranked-ranked; CFP path optics.",
		sources: [
			{
				label: "HASHMARK Schedule",
				href: "https://hashmarkcfb.com/schedule?w=1"
			},
			{
				label: "CBS Sports",
				href: "https://www.cbssports.com/college-football/news/oregon-boise-state-prediction-pick-odds-spread-where-to-watch-live/"
			},
			{
				label: "Oregon Public Broadcasting",
				href: "https://www.opb.org/article/2026/09/03/oregon-hosts-boise-state-indiana-opens-title-defense-big-ten-football/"
			},
			{
				label: "NCAA.com",
				href: "https://www.ncaa.com/game/6604288"
			}
		]
	},
	{
		slug: "week-1-ole-miss-louisville",
		kicker: "Week 1 · Ranked",
		headline: "Ole Miss–Louisville in Nashville is Week 1’s only Top 25 collision — and HX almost agrees with Vegas",
		dek: "A rare case where HASHMARK and the market are within a point and a half.",
		date: STORY_DATE_WEEK1,
		body: ["Sunday night at Nissan Stadium (6:30 CT, ABC): inaugural Music City Kickoff, the only ranked-on-ranked game in Week 1 — AP No. 9 Ole Miss vs No. 24 Louisville. HX has Ole Miss −7.9 (68.9%). The sourced Vegas close is Ole Miss −6.5 (O/U 55.5).", "HX ranks Ole Miss eighth (5.49, +1 vs AP). This is the models-agree counterpoint to the LSU card. The first regular-season AP poll posts Tuesday, Sept. 8."],
		whyItMatters: "Sole ranked-ranked Week 1 game; clean HX≈Vegas control story.",
		sources: [
			{
				label: "HASHMARK Schedule",
				href: "https://hashmarkcfb.com/schedule?w=1"
			},
			{
				label: "Associated Press",
				href: "https://apnews.com/live/top-25-college-football-poll-8-17-2026"
			},
			{
				label: "NCAA.com TV schedule",
				href: "https://www.ncaa.com/news/football/article/college-football-tv-schedule-game-times-preview"
			}
		]
	},
	{
		slug: "week-1-notre-dame-lambeau",
		kicker: "Week 1 · Board",
		headline: "Notre Dame at Lambeau, plus the HX cards that don’t look like chalk",
		dek: "HX backs the Irish by three scores and quietly likes Toledo at Michigan State.",
		date: STORY_DATE_WEEK1,
		body: ["Sunday, Wisconsin vs No. 4 Notre Dame at Lambeau Field (6:30 CT, NBC). HX has Notre Dame −21.9 (87.1%). The sourced Vegas close is Notre Dame −20.5 (O/U 47.5). HX ranks the Irish third (7.09).", "Quiet notes off the same board: Cal −1.3 over UCLA (53.5%) is the only game in the 45–55% zone. Toledo −7.0 at Michigan State (67.1%, Friday 7:00 CT, FS1) — flag it; HASHMARK’s Vegas column is blank, so there is no HASHMARK close. Monday, SMU at Florida State is HX SMU −8.3 (69.6%)."],
		whyItMatters: "Packages Sunday brand game with board curios that need Vegas fills.",
		sources: [
			{
				label: "HASHMARK Schedule",
				href: "https://hashmarkcfb.com/schedule?w=1"
			},
			{
				label: "Oregon Public Broadcasting",
				href: "https://www.opb.org/article/2026/09/03/oregon-hosts-boise-state-indiana-opens-title-defense-big-ten-football/"
			},
			{
				label: "HASHMARK Board",
				href: "https://hashmarkcfb.com/"
			}
		]
	},
	{
		slug: "week-0-tape",
		kicker: "Week 0 tape",
		headline: "Week 0 tape: 3/6 SU, 1/6 ATS. HX not retuned.",
		dek: "Hits USC, Virginia, Florida State. Misses Dublin, the Hawaiʻi flip, Memphis at UNLV. Vegas 4/6.",
		date: "Sunday, Aug 30, 2026",
		body: [
			"Pregame locks from /schedule. Elo = 1500 + 55×HX, HFA 60 (off on Neutral), quadratic spread. Win% was frozen. 70.8% SU is a 2019–2025 claim, not this tape.",
			"Hits: San José St at USC — HASHMARK USC 95.0% / −37.8, Vegas −38.5, final USC 42–26. SU hit, ATS no. NC State at Virginia — UVA 52.9% / −1.1, Vegas −4.0, final UVA 34–8. SU and ATS both hit. NM State at Florida St — FSU 87.7% / −22.6, Vegas −31.5, final FSU 34–17. SU hit, closer than Vegas, ATS no.",
			"Misses: UNC vs TCU, Dublin Neutral — TCU 74.2% / −10.9, Vegas −8.5, final UNC 15–10. Rain, 25 points, TCU WR Jordan Dwyer out. Dwyer is a note. We did not haircut the number. Hawaiʻi at Stanford, the flag — HASHMARK UH 53.8% / −1.4, Vegas Stanford −4.0, final Stanford 37–27. Frozen coach-change. If C20 had been on the matchup, Stanford ~59.6% / −3.6, near the close. That is a note, not a retune. Memphis at UNLV — UNLV 63.5% / −5.3, Vegas −4.0, final Memphis 27–21.",
			"NDSU and Sacramento State stay off this piece. They are not on the 136. Next week the matchup shows HX* win% and a units score. If they disagree by 4, the site flags it."
		],
		whyItMatters: "First 2026 public ledger vs the close. The 70.8% number waits until this tape has a season behind it.",
		sources: [{
			label: "HASHMARK Schedule",
			href: "https://hashmarkcfb.com/schedule"
		}]
	},
	{
		slug: "dublin-unc-tcu",
		kicker: "Week 0 · Dublin",
		headline: "College football’s 2026 season opens in Dublin — UNC–TCU, take two",
		dek: "Bill Belichick’s second North Carolina team gets an overseas rematch with the TCU club that wrecked his debut.",
		date: STORY_DATE,
		body: [
			"The first FBS snap of 2026 will be taken an ocean away. North Carolina and TCU kick off the Aer Lingus College Football Classic at 11 a.m. CT Saturday at Aviva Stadium in Dublin, on ESPN — the fifth straight year the sport has opened in Ireland.",
			"This is not a random pairing. Last September in Chapel Hill, TCU beat the Tar Heels 48–14 in Belichick’s first game as a college head coach: 542 yards, 258 on the ground, three UNC turnovers flipped into two defensive scores. The Horned Frogs are different now. Josh Hoover transferred to Indiana. Offensive coordinator Kendal Briles left for South Carolina. Harvard transfer Jaden Craig is the new quarterback; former UConn OC Gordon Sammis is calling plays. TCU is receiving votes in the AP poll (11 points). UNC is unranked.",
			"HASHMARK is not close. TCU is HX 30, UNC HX 87. The model does not buy a revenge narrative. It buys a Power roster against a roster that was 4–8 a year ago.",
			"The Tar Heels named sixth-year transfer Billy Edwards Jr. (Maryland, Wisconsin) the starter. Belichick has preached ball security and explosive-play prevention all week. Defensive coordinator Steve Belichick remains on medical leave, and Bill will call the defense.",
			"There is no ranked-vs-ranked game in Week 0. This is the closest the sport has to a marquee opener."
		],
		whyItMatters: "Sets the tone for Belichick Year 2. HX says the scoreboard should not be a mystery.",
		sources: [{
			label: "ESPN Press Room",
			href: "https://espnpressroom.com/press-release/college-football-returns-espns-week-0-slate-opens-2026-season-with-dublin-duel-all-acc-clash-cricket-meac-swac-challenge-kickoff-and-more/"
		}, {
			label: "CBS Sports",
			href: "https://www.cbssports.com/college-football/news/bill-belichick-defensive-play-caller-north-carolina-tcu-opener/"
		}]
	},
	{
		slug: "belichick-calls-defense",
		kicker: "Week 0 · UNC",
		headline: "Bill Belichick will call UNC’s defense vs. TCU with Steve Belichick still out",
		dek: "North Carolina’s defensive coordinator remains on medical leave; his father takes the play sheet for the Dublin opener.",
		date: STORY_DATE,
		body: [
			"Steve Belichick was placed on medical leave Aug. 6. UNC has given no diagnosis and no return timeline. Bill said only, “Yeah, no updates,” and “We’ll work it out.”",
			"CBS Sports, citing On3, reports Bill Belichick will hold the defensive play sheet in Dublin. Defensive line coach Bob Diaco has led much of the in-week planning. Belichick last called a defense full-time with the 2019 Patriots.",
			"UNC’s defense was torched in last year’s TCU opener (48 points, 542 yards) and climbed to 24.5 points allowed per game by December. As of Friday, Aug. 28, Steve Belichick is out for the opener."
		],
		whyItMatters: "The only confirmed coaching-structure change affecting a Week 0 Power matchup.",
		sources: [{
			label: "CBS Sports",
			href: "https://www.cbssports.com/college-football/news/bill-belichick-defensive-play-caller-north-carolina-tcu-opener/"
		}]
	},
	{
		slug: "memphis-at-unlv",
		kicker: "Week 0 · Group of Six",
		headline: "Memphis at UNLV is Week 0’s real game",
		dek: "Two Group of Six playoff hopefuls meet for the first time Saturday night in Las Vegas, with CFP-at-large math already in the room.",
		date: STORY_DATE,
		body: ["Memphis at UNLV, 9 p.m. CT, FOX, Allegiant Stadium. Dan Mullen: “You won’t feel it maybe after this game, but there’s going to be a lot of discussion about this game as the season goes on. Especially late into November.”", "First meeting. Charles Huff’s Memphis debut is a near-total rebuild (70-plus new players). UNLV is Year 2 under Mullen after 10–4. Both receiving AP votes (UNLV 4, Memphis 2). HASHMARK: UNLV HX 37, Memphis HX 50. Mullen named Jackson Arnold the starter; Alex Orji will play “pretty quick.” Huff had not named a Memphis starter as of late last week."],
		whyItMatters: "Highest-leverage Week 0 result for the Group of Six CFP race.",
		sources: [{
			label: "The Commercial Appeal",
			href: "https://www.commercialappeal.com/story/sports/college/memphis-tigers/2026/08/24/memphis-football-what-unlv-dan-mullen-said-about-season-opener/91411478007/"
		}, {
			label: "Las Vegas Review-Journal",
			href: "https://www.reviewjournal.com/sports/unlv/unlv-football/jackson-arnold-named-unlvs-starting-quarterback-for-memphis-opener-3870646/"
		}]
	},
	{
		slug: "usc-opens-shorthanded",
		kicker: "Week 0 · Ranked",
		headline: "Only ranked team in Week 0: No. 14 USC, minus its starting center",
		dek: "The Trojans open against San Jose State as the AP’s lone representative this weekend. HASHMARK has USC 22nd.",
		date: STORY_DATE,
		body: ["USC vs San Jose State, 2 p.m. CT, NBC, Coliseum. Starting center Kilian O’Connor suffered a season-ending knee injury in a non-contact camp drill. Tobias Raymond is expected to start at center. DT Jahkeem Stewart (foot) out at least for the opener. WR Tanook Hines is a game-time decision after an offseason medical procedure. HX: USC 22, SJSU 121. Jayden Maiava is the quarterback."],
		whyItMatters: "Only ranked result of the weekend. O’Connor’s loss is season-long. HX already had USC as a fade vs. the AP (−8).",
		sources: [{
			label: "CBS Sports",
			href: "https://www.cbssports.com/college-football/news/no-14-usc-loses-starting-center-kilian-oconnor-to-season-ending-knee-injury-in-practice/"
		}]
	},
	{
		slug: "ndsu-first-fbs-game",
		kicker: "Week 0 · FBS",
		headline: "North Dakota State plays its first FBS game — against a program that already made the jump",
		dek: "The Bison host Jacksonville State in the Fargodome. HASHMARK’s 136-team board does not include NDSU or Sacramento State yet.",
		date: STORY_DATE,
		body: ["NDSU, 10 FCS titles between 2011 and 2024, is FBS now — Mountain West, 4:30 p.m. CT, CBSSN, Fargodome. Jacksonville State has 27 FBS wins and QB Caden Creel. HX has Jax State 83rd. NDSU is not on the HASHMARK 136-team table. SP+ already has 138 teams including NDSU and Sacramento State. Nathan Hayes is listed as NDSU’s starting quarterback."],
		whyItMatters: "Most significant program-status game of the weekend, and a hole in the HX board.",
		sources: [{
			label: "NCAA.com",
			href: "https://www.ncaa.com/news/football/article/2026-08-24/college-football-schedule-when-does-2026-college-football-season-start"
		}]
	},
	{
		slug: "ap-preseason-frozen",
		kicker: "AP Poll",
		headline: "Ohio State is preseason No. 1. The defending champion is No. 6. Alabama is 13th.",
		dek: "The AP’s Aug. 17 poll is frozen until Sept. 8. HASHMARK disagrees with it on Indiana and Georgia.",
		date: STORY_DATE,
		body: ["Ohio State is AP No. 1 (40 of 69 first-place votes). Oregon No. 2. First time in 65 years the Big Ten occupies the top two preseason spots. Indiana, 16–0 national champion, is AP 6; HASHMARK has them 11th. Alabama is AP 13, first preseason outside the top 10 since 2008; HX has the Tide 9th. LSU is AP 11 / HX 20. Only USC among the 25 plays Saturday. First ranked-on-ranked game is Week 1: No. 9 Ole Miss vs No. 24 Louisville, Sept. 6. HX: Ole Miss 5, Louisville 25."],
		whyItMatters: "The ranking the sport plays under until Sept. 8, and HX’s running argument with it.",
		sources: [{
			label: "Associated Press",
			href: "https://apnews.com/article/fbc-t25-ap-top-25-bd2413a0e5694f53a5d59b0d511fbc34"
		}]
	},
	{
		slug: "hawaii-at-stanford",
		kicker: "HX Flag",
		headline: "HX’s Week 0 flag — Hawaiʻi at Stanford",
		dek: "HASHMARK has Hawaiʻi 82nd and Stanford 102nd. A Rainbow Warriors win is not an upset on this board.",
		date: STORY_DATE,
		body: ["Hawaiʻi at Stanford, 6 p.m. CT, ACC Network. UH went 9–4, beat Stanford 23–20 in Honolulu last year, returns QB Micah Alejado. Stanford is Year 1 under Tavita Pritchard with Michigan transfer Davis Warren. ESPN win probability was reported around 60/40 Stanford. HX is on the visitor."],
		whyItMatters: "Cleanest HX-vs-public-lean on the Week 0 slate.",
		sources: [{
			label: "Hawaiʻi Athletics",
			href: "https://hawaiiathletics.com/news/2026/8/24/football-rainbow-warriors-travel-to-stanford-for-season-opener.aspx"
		}]
	}
];
var WEEK0_SLATE = [
	{
		time: "11 a.m.",
		tv: "ESPN",
		note: "Dublin",
		away: {
			slug: "tcu",
			name: "TCU",
			rank: 30
		},
		home: {
			slug: "north-carolina",
			name: "UNC",
			rank: 87
		},
		neutral: true
	},
	{
		time: "2 p.m.",
		tv: "NBC",
		away: {
			slug: "san-jose-state",
			name: "San José State",
			rank: 121
		},
		home: {
			slug: "usc",
			name: "USC",
			rank: 22
		}
	},
	{
		time: "2:30 p.m.",
		tv: "ESPN",
		away: {
			slug: "nc-state",
			name: "NC State",
			rank: 32
		},
		home: {
			slug: "virginia",
			name: "Virginia",
			rank: 45
		}
	},
	{
		time: "4:30 p.m.",
		tv: "CBSSN",
		away: {
			slug: "jacksonville-state",
			name: "Jax State",
			rank: 83
		},
		home: {
			name: "NDSU",
			rank: null
		}
	},
	{
		time: "5:30 p.m.",
		tv: "ESPN+",
		away: {
			name: "Sacramento State",
			rank: null
		},
		home: {
			slug: "eastern-michigan",
			name: "EMU",
			rank: 105
		}
	},
	{
		time: "6 p.m.",
		tv: "CW",
		away: {
			slug: "new-mexico-state",
			name: "NMSU",
			rank: 125
		},
		home: {
			slug: "florida-state",
			name: "Florida State",
			rank: 65
		}
	},
	{
		time: "6 p.m.",
		tv: "ACCN",
		away: {
			slug: "hawaii",
			name: "Hawaiʻi",
			rank: 82
		},
		home: {
			slug: "stanford",
			name: "Stanford",
			rank: 102
		}
	},
	{
		time: "9 p.m.",
		tv: "FOX",
		away: {
			slug: "memphis",
			name: "Memphis",
			rank: 50
		},
		home: {
			slug: "unlv",
			name: "UNLV",
			rank: 37
		}
	}
];
function listStories() {
	return STORIES;
}
function getStory(slug) {
	return STORIES.find((s) => s.slug === slug) ?? null;
}
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/postseason-cvHRI5v9.js
var postseason_2026_schedule_default = {
	product: "2026 FBS postseason schedule stamp (bowls + CFP first round)",
	season: 2026,
	hashmark_week: 16,
	source: "https://site.api.espn.com/apis/site/v2/sports/football/college-football/scoreboard?seasontype=3&week=1&groups=80 (47 events, re-pulled 2026-12-11 ~9 PM CT, identical to the Slice 1 pull)",
	source_secondary: "CollegeFootballData /games?year=2026&seasonType=postseason (40 games with both teams set): kick, neutral flag, home/away and bowl name match ESPN 40/40; venue matches 36/40, and the other 4 are the same stadium under another name (CFBD: FAU Stadium, FBC Mortgage Stadium, NRG Stadium, Arizona Stadium). location uses the ESPN name.",
	scope: "Kick (America/Chicago, CST UTC-6), TV, venue, neutral flag, ESPN home/away. No Vegas lines, no scores, no HX writes.",
	vegas: "blank: the two-book exact-match rule is unchanged; nothing filled or invented",
	games: [
		{
			"espn_id": "401874403",
			"name": "IS4S Salute to Veterans Bowl",
			"kickoff_utc": "2026-12-15T22:30Z",
			"kickoff_ct": "2026-12-15 16:30",
			"kickoff_date": "2026-12-15",
			"venue": "Cramton Bowl",
			"city": "Montgomery",
			"state": "AL",
			"neutral": true,
			"tv": "ESPN",
			"home_slug": "tulsa",
			"away_slug": "kennesaw-state",
			"home_seed": 99,
			"away_seed": 99,
			"cfp": false
		},
		{
			"espn_id": "401874404",
			"name": "Frisco Football Classic",
			"kickoff_utc": "2026-12-16T02:00Z",
			"kickoff_ct": "2026-12-15 20:00",
			"kickoff_date": "2026-12-15",
			"venue": "Ford Center At The Star",
			"city": "Frisco",
			"state": "TX",
			"neutral": true,
			"tv": "ESPN",
			"home_slug": "north-texas",
			"away_slug": "buffalo",
			"home_seed": 99,
			"away_seed": 99,
			"cfp": false
		},
		{
			"espn_id": "401932016",
			"name": "TransPerfect San Juan Bowl",
			"kickoff_utc": "2026-12-17T00:30Z",
			"kickoff_ct": "2026-12-16 18:30",
			"kickoff_date": "2026-12-16",
			"venue": "Hiram Bithorn Stadium",
			"city": "San Juan",
			"state": null,
			"neutral": true,
			"tv": "CBSSN",
			"home_slug": "fresno-state",
			"away_slug": "south-alabama",
			"home_seed": 99,
			"away_seed": 99,
			"cfp": false
		},
		{
			"espn_id": "401874405",
			"name": "CURE Auto Insurance Boca Raton Bowl",
			"kickoff_utc": "2026-12-18T16:00Z",
			"kickoff_ct": "2026-12-18 10:00",
			"kickoff_date": "2026-12-18",
			"venue": "Flagler Credit Union Stadium",
			"city": "Boca Raton",
			"state": "FL",
			"neutral": false,
			"tv": "ESPN",
			"home_slug": "florida-atlantic",
			"away_slug": "uconn",
			"home_seed": 99,
			"away_seed": 99,
			"venue_cfbd": "FAU Stadium",
			"cfp": false
		},
		{
			"espn_id": "401874406",
			"name": "Union Home Mortgage Gasparilla Bowl",
			"kickoff_utc": "2026-12-18T19:30Z",
			"kickoff_ct": "2026-12-18 13:30",
			"kickoff_date": "2026-12-18",
			"venue": "Raymond James Stadium",
			"city": "Tampa",
			"state": "FL",
			"neutral": true,
			"tv": "ESPN",
			"home_slug": "alabama",
			"away_slug": "cincinnati",
			"home_seed": 13,
			"away_seed": 99,
			"cfp": false
		},
		{
			"espn_id": "401874295",
			"name": "College Football Playoff First Round Game",
			"kickoff_utc": "2026-12-19T01:00Z",
			"kickoff_ct": "2026-12-18 19:00",
			"kickoff_date": "2026-12-18",
			"venue": "LaVell Edwards Stadium",
			"city": "Provo",
			"state": "UT",
			"neutral": false,
			"tv": "ESPN",
			"home_slug": "byu",
			"away_slug": "indiana",
			"home_seed": 8,
			"away_seed": 9,
			"cfp": true
		},
		{
			"espn_id": "401874296",
			"name": "College Football Playoff First Round Game",
			"kickoff_utc": "2026-12-19T17:00Z",
			"kickoff_ct": "2026-12-19 11:00",
			"kickoff_date": "2026-12-19",
			"venue": "Neyland Stadium",
			"city": "Knoxville",
			"state": "TN",
			"neutral": false,
			"tv": "ABC/ESPN",
			"home_slug": "tennessee",
			"away_slug": "iowa",
			"home_seed": 6,
			"away_seed": 11,
			"cfp": true
		},
		{
			"espn_id": "401874297",
			"name": "College Football Playoff First Round Game",
			"kickoff_utc": "2026-12-19T20:30Z",
			"kickoff_ct": "2026-12-19 14:30",
			"kickoff_date": "2026-12-19",
			"venue": "DKR-Texas Memorial Stadium",
			"city": "Austin",
			"state": "TX",
			"neutral": false,
			"tv": "TNT",
			"home_slug": "texas",
			"away_slug": "boise-state",
			"home_seed": 5,
			"away_seed": 12,
			"cfp": true
		},
		{
			"espn_id": "401874298",
			"name": "College Football Playoff First Round Game",
			"kickoff_utc": "2026-12-20T00:30Z",
			"kickoff_ct": "2026-12-19 18:30",
			"kickoff_date": "2026-12-19",
			"venue": "Hard Rock Stadium",
			"city": "Miami Gardens",
			"state": "FL",
			"neutral": false,
			"tv": "TNT",
			"home_slug": "miami",
			"away_slug": "texas-tech",
			"home_seed": 7,
			"away_seed": 10,
			"cfp": true
		},
		{
			"espn_id": "401874407",
			"name": "Myrtle Beach Bowl",
			"kickoff_utc": "2026-12-21T16:00Z",
			"kickoff_ct": "2026-12-21 10:00",
			"kickoff_date": "2026-12-21",
			"venue": "Brooks Stadium (SC)",
			"city": "Conway",
			"state": "SC",
			"neutral": true,
			"tv": "ESPN",
			"home_slug": "middle-tennessee",
			"away_slug": "app-state",
			"home_seed": 99,
			"away_seed": 99,
			"cfp": false
		},
		{
			"espn_id": "401874408",
			"name": "Famous Idaho Potato Bowl",
			"kickoff_utc": "2026-12-21T19:30Z",
			"kickoff_ct": "2026-12-21 13:30",
			"kickoff_date": "2026-12-21",
			"venue": "Albertsons Stadium",
			"city": "Boise",
			"state": "ID",
			"neutral": true,
			"tv": "ESPN",
			"home_slug": "texas-state",
			"away_slug": "western-michigan",
			"home_seed": 99,
			"away_seed": 99,
			"cfp": false
		},
		{
			"espn_id": "401874409",
			"name": "Sanders Grossman Law Puerto Rico Bowl",
			"kickoff_utc": "2026-12-22T18:30Z",
			"kickoff_ct": "2026-12-22 12:30",
			"kickoff_date": "2026-12-22",
			"venue": "Juan Ramón Loubriel Stadium",
			"city": "Bayamon",
			"state": null,
			"neutral": true,
			"tv": "ESPN",
			"home_slug": "miami-oh",
			"away_slug": "delaware",
			"home_seed": 99,
			"away_seed": 99,
			"cfp": false
		},
		{
			"espn_id": "401874410",
			"name": "StaffDNA Cure Bowl",
			"kickoff_utc": "2026-12-22T22:00Z",
			"kickoff_ct": "2026-12-22 16:00",
			"kickoff_date": "2026-12-22",
			"venue": "Acrisure Bounce House",
			"city": "Orlando",
			"state": "FL",
			"neutral": true,
			"tv": "ESPN",
			"home_slug": "georgia-southern",
			"away_slug": "toledo",
			"home_seed": 99,
			"away_seed": 99,
			"venue_cfbd": "FBC Mortgage Stadium",
			"cfp": false
		},
		{
			"espn_id": "401874411",
			"name": "Radiance Technologies Independence Bowl",
			"kickoff_utc": "2026-12-23T01:30Z",
			"kickoff_ct": "2026-12-22 19:30",
			"kickoff_date": "2026-12-22",
			"venue": "Independence Stadium",
			"city": "Shreveport",
			"state": "LA",
			"neutral": true,
			"tv": "ESPN",
			"home_slug": "washington",
			"away_slug": "arizona-state",
			"home_seed": 22,
			"away_seed": 99,
			"cfp": false
		},
		{
			"espn_id": "401874412",
			"name": "AWM New Orleans Bowl",
			"kickoff_utc": "2026-12-23T19:00Z",
			"kickoff_ct": "2026-12-23 13:00",
			"kickoff_date": "2026-12-23",
			"venue": "Caesars Superdome",
			"city": "New Orleans",
			"state": "LA",
			"neutral": true,
			"tv": "ESPN",
			"home_slug": "jacksonville-state",
			"away_slug": "louisiana",
			"home_seed": 99,
			"away_seed": 99,
			"cfp": false
		},
		{
			"espn_id": "401874413",
			"name": "Lockheed Martin Armed Forces Bowl",
			"kickoff_utc": "2026-12-23T22:30Z",
			"kickoff_ct": "2026-12-23 16:30",
			"kickoff_date": "2026-12-23",
			"venue": "Amon G. Carter Stadium",
			"city": "Fort Worth",
			"state": "TX",
			"neutral": true,
			"tv": "ESPN",
			"home_slug": "air-force",
			"away_slug": "utsa",
			"home_seed": 99,
			"away_seed": 99,
			"cfp": false
		},
		{
			"espn_id": "401915245",
			"name": "San Diego County Credit Union Poinsettia Bowl",
			"kickoff_utc": "2026-12-24T00:30Z",
			"kickoff_ct": "2026-12-23 18:30",
			"kickoff_date": "2026-12-23",
			"venue": "Snapdragon Stadium",
			"city": "San Diego",
			"state": "CA",
			"neutral": true,
			"tv": "CW",
			"home_slug": "oregon-state",
			"away_slug": "stanford",
			"home_seed": 99,
			"away_seed": 99,
			"cfp": false
		},
		{
			"espn_id": "401874414",
			"name": "Frisco Bowl",
			"kickoff_utc": "2026-12-24T02:00Z",
			"kickoff_ct": "2026-12-23 20:00",
			"kickoff_date": "2026-12-23",
			"venue": "Ford Center At The Star",
			"city": "Frisco",
			"state": "TX",
			"neutral": true,
			"tv": "ESPN",
			"home_slug": "new-mexico",
			"away_slug": "liberty",
			"home_seed": 99,
			"away_seed": 99,
			"cfp": false
		},
		{
			"espn_id": "401874415",
			"name": "Isleta New Mexico Bowl",
			"kickoff_utc": "2026-12-24T19:30Z",
			"kickoff_ct": "2026-12-24 13:30",
			"kickoff_date": "2026-12-24",
			"venue": "University Stadium (NM)",
			"city": "Albuquerque",
			"state": "NM",
			"neutral": true,
			"tv": "ESPN",
			"home_slug": "tulane",
			"away_slug": "wyoming",
			"home_seed": 99,
			"away_seed": 99,
			"cfp": false
		},
		{
			"espn_id": "401874416",
			"name": "Sheraton Hawaiʻi Bowl",
			"kickoff_utc": "2026-12-25T00:00Z",
			"kickoff_ct": "2026-12-24 18:00",
			"kickoff_date": "2026-12-24",
			"venue": "Clarence T.C. Ching Athletics Complex",
			"city": "Honolulu",
			"state": "HI",
			"neutral": true,
			"tv": "ESPN",
			"home_slug": "unlv",
			"away_slug": "san-diego-state",
			"home_seed": 99,
			"away_seed": 99,
			"cfp": false
		},
		{
			"espn_id": "401874417",
			"name": "Bad Boy Mowers Pinstripe Bowl",
			"kickoff_utc": "2026-12-26T17:00Z",
			"kickoff_ct": "2026-12-26 11:00",
			"kickoff_date": "2026-12-26",
			"venue": "Yankee Stadium",
			"city": "Bronx",
			"state": "NY",
			"neutral": true,
			"tv": "ABC",
			"home_slug": "northwestern",
			"away_slug": "virginia",
			"home_seed": 99,
			"away_seed": 99,
			"cfp": false
		},
		{
			"espn_id": "401874418",
			"name": "Wasabi Fenway Bowl",
			"kickoff_utc": "2026-12-26T19:00Z",
			"kickoff_ct": "2026-12-26 13:00",
			"kickoff_date": "2026-12-26",
			"venue": "Fenway Park",
			"city": "Boston",
			"state": "MA",
			"neutral": true,
			"tv": "ESPN",
			"home_slug": "pittsburgh",
			"away_slug": "james-madison",
			"home_seed": 99,
			"away_seed": 99,
			"cfp": false
		},
		{
			"espn_id": "401874419",
			"name": "Duke's Mayo Bowl",
			"kickoff_utc": "2026-12-26T20:30Z",
			"kickoff_ct": "2026-12-26 14:30",
			"kickoff_date": "2026-12-26",
			"venue": "Bank of America Stadium",
			"city": "Charlotte",
			"state": "NC",
			"neutral": true,
			"tv": "ABC",
			"home_slug": "north-carolina",
			"away_slug": "illinois",
			"home_seed": 99,
			"away_seed": 99,
			"cfp": false
		},
		{
			"espn_id": "401874420",
			"name": "68 Ventures Bowl",
			"kickoff_utc": "2026-12-26T22:30Z",
			"kickoff_ct": "2026-12-26 16:30",
			"kickoff_date": "2026-12-26",
			"venue": "Hancock Whitney Stadium",
			"city": "Mobile",
			"state": "AL",
			"neutral": true,
			"tv": "ESPN",
			"home_slug": "central-michigan",
			"away_slug": "marshall",
			"home_seed": 99,
			"away_seed": 99,
			"cfp": false
		},
		{
			"espn_id": "401874422",
			"name": "Cactus Bowl",
			"kickoff_utc": "2026-12-27T00:30Z",
			"kickoff_ct": "2026-12-26 18:30",
			"kickoff_date": "2026-12-26",
			"venue": "Mountain America Stadium",
			"city": "Tempe",
			"state": "AZ",
			"neutral": true,
			"tv": "ABC",
			"home_slug": "ucf",
			"away_slug": "minnesota",
			"home_seed": 99,
			"away_seed": 99,
			"cfp": false
		},
		{
			"espn_id": "401874423",
			"name": "Freedom Mortgage Military Bowl",
			"kickoff_utc": "2026-12-28T19:00Z",
			"kickoff_ct": "2026-12-28 13:00",
			"kickoff_date": "2026-12-28",
			"venue": "Navy-Marine Corps Memorial Stadium",
			"city": "Annapolis",
			"state": "MD",
			"neutral": true,
			"tv": "ESPN",
			"home_slug": "virginia-tech",
			"away_slug": "army",
			"home_seed": 99,
			"away_seed": 99,
			"cfp": false
		},
		{
			"espn_id": "401915453",
			"name": "The Onion Holiday Bowl",
			"kickoff_utc": "2026-12-28T22:00Z",
			"kickoff_ct": "2026-12-28 16:00",
			"kickoff_date": "2026-12-28",
			"venue": "Snapdragon Stadium",
			"city": "San Diego",
			"state": "CA",
			"neutral": true,
			"tv": "CW",
			"home_slug": "arizona",
			"away_slug": "duke",
			"home_seed": 16,
			"away_seed": 99,
			"cfp": false
		},
		{
			"espn_id": "401874424",
			"name": "JLab Birmingham Bowl",
			"kickoff_utc": "2026-12-29T19:00Z",
			"kickoff_ct": "2026-12-29 13:00",
			"kickoff_date": "2026-12-29",
			"venue": "Protective Stadium",
			"city": "Birmingham",
			"state": "AL",
			"neutral": true,
			"tv": "ESPN",
			"home_slug": "south-carolina",
			"away_slug": "east-carolina",
			"home_seed": 99,
			"away_seed": 99,
			"cfp": false
		},
		{
			"espn_id": "401874425",
			"name": "Pop-Tarts Bowl",
			"kickoff_utc": "2026-12-29T22:30Z",
			"kickoff_ct": "2026-12-29 16:30",
			"kickoff_date": "2026-12-29",
			"venue": "Camping World Stadium",
			"city": "Orlando",
			"state": "FL",
			"neutral": true,
			"tv": "ESPN",
			"home_slug": "clemson",
			"away_slug": "oklahoma-state",
			"home_seed": 99,
			"away_seed": 99,
			"cfp": false
		},
		{
			"espn_id": "401874426",
			"name": "Valero Alamo Bowl",
			"kickoff_utc": "2026-12-30T02:00Z",
			"kickoff_ct": "2026-12-29 20:00",
			"kickoff_date": "2026-12-29",
			"venue": "Alamodome",
			"city": "San Antonio",
			"state": "TX",
			"neutral": true,
			"tv": "ESPN",
			"home_slug": "oregon",
			"away_slug": "houston",
			"home_seed": 17,
			"away_seed": 18,
			"cfp": false
		},
		{
			"espn_id": "401874427",
			"name": "TaxSlayer Gator Bowl",
			"kickoff_utc": "2026-12-30T16:30Z",
			"kickoff_ct": "2026-12-30 10:30",
			"kickoff_date": "2026-12-30",
			"venue": "EverBank Stadium",
			"city": "Jacksonville",
			"state": "FL",
			"neutral": true,
			"tv": "ESPN",
			"home_slug": "auburn",
			"away_slug": "louisville",
			"home_seed": 23,
			"away_seed": 99,
			"cfp": false
		},
		{
			"espn_id": "401874428",
			"name": "Liberty Mutual Music City Bowl",
			"kickoff_utc": "2026-12-30T20:00Z",
			"kickoff_ct": "2026-12-30 14:00",
			"kickoff_date": "2026-12-30",
			"venue": "Nissan Stadium",
			"city": "Nashville",
			"state": "TN",
			"neutral": true,
			"tv": "ESPN",
			"home_slug": "kentucky",
			"away_slug": "penn-state",
			"home_seed": 24,
			"away_seed": 99,
			"cfp": false
		},
		{
			"espn_id": "401874429",
			"name": "ReliaQuest Bowl",
			"kickoff_utc": "2026-12-31T17:00Z",
			"kickoff_ct": "2026-12-31 11:00",
			"kickoff_date": "2026-12-31",
			"venue": "Raymond James Stadium",
			"city": "Tampa",
			"state": "FL",
			"neutral": true,
			"tv": "ESPN",
			"home_slug": "nebraska",
			"away_slug": "florida",
			"home_seed": 99,
			"away_seed": 19,
			"cfp": false
		},
		{
			"espn_id": "401874396",
			"name": "Old El Paso Sun Bowl",
			"kickoff_utc": "2026-12-31T19:00Z",
			"kickoff_ct": "2026-12-31 13:00",
			"kickoff_date": "2026-12-31",
			"venue": "Sun Bowl",
			"city": "El Paso",
			"state": "TX",
			"neutral": true,
			"tv": "CBS",
			"home_slug": "ucla",
			"away_slug": "smu",
			"home_seed": 15,
			"away_seed": 99,
			"cfp": false
		},
		{
			"espn_id": "401874430",
			"name": "Las Vegas Bowl",
			"kickoff_utc": "2026-12-31T20:45Z",
			"kickoff_ct": "2026-12-31 14:45",
			"kickoff_date": "2026-12-31",
			"venue": "Allegiant Stadium",
			"city": "Las Vegas",
			"state": "NV",
			"neutral": true,
			"tv": "ESPN",
			"home_slug": "ole-miss",
			"away_slug": "usc",
			"home_seed": 21,
			"away_seed": 12,
			"cfp": false
		},
		{
			"espn_id": "401874431",
			"name": "Kinder's Texas Bowl",
			"kickoff_utc": "2027-01-01T00:30Z",
			"kickoff_ct": "2026-12-31 18:30",
			"kickoff_date": "2026-12-31",
			"venue": "Reliant Stadium",
			"city": "Houston",
			"state": "TX",
			"neutral": true,
			"tv": "ESPN",
			"home_slug": "missouri",
			"away_slug": "baylor",
			"home_seed": 99,
			"away_seed": 99,
			"venue_cfbd": "NRG Stadium",
			"cfp": false
		},
		{
			"espn_id": "401874432",
			"name": "Ethos Citrus Bowl",
			"kickoff_utc": "2027-01-02T17:00Z",
			"kickoff_ct": "2027-01-02 11:00",
			"kickoff_date": "2027-01-02",
			"venue": "Camping World Stadium",
			"city": "Orlando",
			"state": "FL",
			"neutral": true,
			"tv": "ABC",
			"home_slug": "wisconsin",
			"away_slug": "oklahoma",
			"home_seed": 25,
			"away_seed": 14,
			"cfp": false
		},
		{
			"espn_id": "401874433",
			"name": "SERVPRO First Responder Bowl",
			"kickoff_utc": "2027-01-02T20:30Z",
			"kickoff_ct": "2027-01-02 14:30",
			"kickoff_date": "2027-01-02",
			"venue": "Gerald J. Ford Stadium",
			"city": "Dallas",
			"state": "TX",
			"neutral": true,
			"tv": "ABC",
			"home_slug": "louisiana-tech",
			"away_slug": "memphis",
			"home_seed": 99,
			"away_seed": 99,
			"cfp": false
		},
		{
			"espn_id": "401923399",
			"name": "Snoop Dogg Arizona Bowl",
			"kickoff_utc": "2027-01-02T21:30Z",
			"kickoff_ct": "2027-01-02 15:30",
			"kickoff_date": "2027-01-02",
			"venue": "Casino Del Sol Stadium",
			"city": "Tucson",
			"state": "AZ",
			"neutral": true,
			"tv": "CW",
			"home_slug": "north-dakota-state",
			"away_slug": "ohio",
			"home_seed": 99,
			"away_seed": 99,
			"venue_cfbd": "Arizona Stadium",
			"cfp": false
		},
		{
			"espn_id": "401874395",
			"name": "AutoZone Liberty Bowl",
			"kickoff_utc": "2027-01-03T00:30Z",
			"kickoff_ct": "2027-01-02 18:30",
			"kickoff_date": "2027-01-02",
			"venue": "Simmons Bank Liberty Stadium",
			"city": "Memphis",
			"state": "TN",
			"neutral": true,
			"tv": "ABC",
			"home_slug": "lsu",
			"away_slug": "iowa-state",
			"home_seed": 99,
			"away_seed": 99,
			"cfp": false
		}
	],
	not_rowed_tbd: [
		{
			"espn_id": "401874299",
			"name": "College Football Playoff Quarterfinal at the Vrbo Fiesta Bowl",
			"kickoff_utc": "2026-12-31T00:30Z",
			"kickoff_ct": "2026-12-30 18:30",
			"kickoff_date": "2026-12-30",
			"venue": "State Farm Stadium",
			"city": "Glendale",
			"state": "AZ",
			"neutral": true,
			"tv": "TNT",
			"home": "Utah",
			"away": "TBD"
		},
		{
			"espn_id": "401874320",
			"name": "College Football Playoff Quarterfinal at the Goodyear Cotton Bowl Classic",
			"kickoff_utc": "2027-01-01T17:00Z",
			"kickoff_ct": "2027-01-01 11:00",
			"kickoff_date": "2027-01-01",
			"venue": "AT&T Stadium",
			"city": "Arlington",
			"state": "TX",
			"neutral": true,
			"tv": "TNT",
			"home": "Notre Dame",
			"away": "TBD"
		},
		{
			"espn_id": "401874342",
			"name": "College Football Playoff Quarterfinal at the Chick-fil-A Peach Bowl",
			"kickoff_utc": "2027-01-01T21:00Z",
			"kickoff_ct": "2027-01-01 15:00",
			"kickoff_date": "2027-01-01",
			"venue": "Mercedes-Benz Stadium",
			"city": "Atlanta",
			"state": "GA",
			"neutral": true,
			"tv": "ABC/ESPN",
			"home": "Georgia",
			"away": "TBD"
		},
		{
			"espn_id": "401874321",
			"name": "College Football Playoff Quarterfinal at the Rose Bowl Presented by Prudential",
			"kickoff_utc": "2027-01-02T01:00Z",
			"kickoff_ct": "2027-01-01 19:00",
			"kickoff_date": "2027-01-01",
			"venue": "Rose Bowl",
			"city": "Pasadena",
			"state": "CA",
			"neutral": true,
			"tv": "ESPN",
			"home": "Wake Forest",
			"away": "TBD"
		},
		{
			"espn_id": "401874300",
			"name": "College Football Playoff Semifinal at the Capital One Orange Bowl",
			"kickoff_utc": "2027-01-15T00:30Z",
			"kickoff_ct": "2027-01-14 18:30",
			"kickoff_date": "2027-01-14",
			"venue": "Hard Rock Stadium",
			"city": "Miami Gardens",
			"state": "FL",
			"neutral": true,
			"tv": "TNT",
			"home": "TBD",
			"away": "TBD"
		},
		{
			"espn_id": "401874301",
			"name": "College Football Playoff Semifinal at the Allstate Sugar Bowl",
			"kickoff_utc": "2027-01-16T00:30Z",
			"kickoff_ct": "2027-01-15 18:30",
			"kickoff_date": "2027-01-15",
			"venue": "Caesars Superdome",
			"city": "New Orleans",
			"state": "LA",
			"neutral": true,
			"tv": "ABC/ESPN",
			"home": "TBD",
			"away": "TBD"
		},
		{
			"espn_id": "401874322",
			"name": "College Football Playoff National Championship Presented by AT&T",
			"kickoff_utc": "2027-01-26T00:30Z",
			"kickoff_ct": "2027-01-25 18:30",
			"kickoff_date": "2027-01-25",
			"venue": "Allegiant Stadium",
			"city": "Las Vegas",
			"state": "NV",
			"neutral": true,
			"tv": "ABC/ESPN",
			"home": "TBD",
			"away": "TBD"
		}
	]
};
var rows = postseason_2026_schedule_default.games;
var BY_KEY = new Map(rows.map((r) => [`${r.kickoff_date}|${r.away_slug}|${r.home_slug}`, r]));
/** Short display name: drop the title sponsor where ESPN's name carries one we can strip safely. */
function bowlLabel(name) {
	if (/College Football Playoff First Round/i.test(name)) return "CFP first round";
	return name;
}
/** Bowl / CFP label for a stamped postseason game, or null. */
function postseasonGame(g) {
	const r = BY_KEY.get(`${g.kickoffDate}|${g.awaySlug}|${g.homeSlug}`);
	if (!r) return null;
	return {
		label: r.cfp ? `CFP first round · #${r.away_seed} at #${r.home_seed}` : bowlLabel(r.name),
		cfp: r.cfp,
		homeSeed: r.home_seed,
		awaySeed: r.away_seed
	};
}
/**
* Same lookup for a page whose home/away may be flipped from ESPN's (the matchup engine lets you swap sides).
* The label always describes the real game, e.g. "CFP first round · #9 at #8", whichever way the page is oriented.
*/
function postseasonGameEither(kickoffDate, slugA, slugB) {
	return postseasonGame({
		kickoffDate,
		awaySlug: slugA,
		homeSlug: slugB
	}) ?? postseasonGame({
		kickoffDate,
		awaySlug: slugB,
		homeSlug: slugA
	});
}
rows.length;
var tbd = postseason_2026_schedule_default.not_rowed_tbd ?? [];
/** ESPN lists the bye seed as the QF "home" team by school name; match it by name. */
function postseasonBye(schoolName) {
	const r = tbd.find((t) => t.home === schoolName && /Quarterfinal/i.test(t.name) && t.away === "TBD");
	if (!r) return null;
	const site = [r.venue, [r.city, r.state].filter(Boolean).join(", ")].filter(Boolean).join(" · ");
	return {
		name: r.name.replace(/^College Football Playoff /i, "CFP ").replace(/ at the /i, " · ").replace(/ Presented by .*/i, ""),
		date: r.kickoff_date,
		kickCt: r.kickoff_ct,
		site,
		tv: r.tv
	};
}
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/cards-CfdNgYCP.js
var cards_default = {
	teams: [
		"air-force",
		"akron",
		"alabama",
		"app-state",
		"arizona",
		"arizona-state",
		"arkansas",
		"arkansas-state",
		"army",
		"auburn",
		"ball-state",
		"baylor",
		"boise-state",
		"boston-college",
		"bowling-green",
		"buffalo",
		"byu",
		"california",
		"central-michigan",
		"charlotte",
		"cincinnati",
		"clemson",
		"coastal-carolina",
		"colorado",
		"colorado-state",
		"delaware",
		"duke",
		"east-carolina",
		"eastern-michigan",
		"fiu",
		"florida",
		"florida-atlantic",
		"florida-state",
		"fresno-state",
		"georgia",
		"georgia-southern",
		"georgia-state",
		"georgia-tech",
		"hawaii",
		"houston",
		"illinois",
		"indiana",
		"iowa",
		"iowa-state",
		"jacksonville-state",
		"james-madison",
		"kansas",
		"kansas-state",
		"kennesaw-state",
		"kent-state",
		"kentucky",
		"liberty",
		"louisiana",
		"louisiana-tech",
		"louisville",
		"lsu",
		"marshall",
		"maryland",
		"massachusetts",
		"memphis",
		"miami",
		"miami-oh",
		"michigan",
		"michigan-state",
		"middle-tennessee",
		"minnesota",
		"mississippi-state",
		"missouri",
		"missouri-state",
		"navy",
		"nc-state",
		"nebraska",
		"nevada",
		"new-mexico",
		"new-mexico-state",
		"north-carolina",
		"north-dakota-state",
		"north-texas",
		"northern-illinois",
		"northwestern",
		"notre-dame",
		"ohio",
		"ohio-state",
		"oklahoma",
		"oklahoma-state",
		"old-dominion",
		"ole-miss",
		"oregon",
		"oregon-state",
		"penn-state",
		"pittsburgh",
		"purdue",
		"rice",
		"rutgers",
		"sacramento-state",
		"sam-houston",
		"san-diego-state",
		"san-jose-state",
		"smu",
		"south-alabama",
		"south-carolina",
		"southern-miss",
		"stanford",
		"syracuse",
		"tcu",
		"temple",
		"tennessee",
		"texas",
		"texas-am",
		"texas-state",
		"texas-tech",
		"toledo",
		"troy",
		"tulane",
		"tulsa",
		"uab",
		"ucf",
		"ucla",
		"uconn",
		"ul-monroe",
		"unlv",
		"usc",
		"usf",
		"utah",
		"utah-state",
		"utep",
		"utsa",
		"vanderbilt",
		"virginia",
		"virginia-tech",
		"wake-forest",
		"washington",
		"washington-state",
		"west-virginia",
		"western-kentucky",
		"western-michigan",
		"wisconsin",
		"wyoming"
	],
	games: [
		"2026-08-29-jacksonville-state-at-north-dakota-state",
		"2026-08-29-nc-state-at-virginia",
		"2026-08-29-new-mexico-state-at-florida-state",
		"2026-08-29-memphis-at-unlv",
		"2026-08-29-north-carolina-at-tcu",
		"2026-08-29-hawaii-at-stanford",
		"2026-08-29-sacramento-state-at-eastern-michigan",
		"2026-08-29-san-jose-state-at-usc",
		"2026-09-03-colorado-at-georgia-tech",
		"2026-09-03-massachusetts-at-rutgers",
		"2026-09-03-akron-at-wake-forest",
		"2026-09-03-uab-at-illinois",
		"2026-09-04-miami-at-stanford",
		"2026-09-04-utep-at-oklahoma",
		"2026-09-04-fresno-state-at-usc",
		"2026-09-04-san-jose-state-at-eastern-michigan",
		"2026-09-04-toledo-at-michigan-state",
		"2026-09-05-fiu-at-usf",
		"2026-09-05-boston-college-at-cincinnati",
		"2026-09-05-ul-monroe-at-mississippi-state",
		"2026-09-05-florida-atlantic-at-florida",
		"2026-09-05-texas-state-at-texas",
		"2026-09-05-miami-oh-at-pittsburgh",
		"2026-09-05-north-texas-at-indiana",
		"2026-09-05-wyoming-at-colorado-state",
		"2026-09-05-tulane-at-duke",
		"2026-09-05-western-michigan-at-michigan",
		"2026-09-05-baylor-at-auburn",
		"2026-09-05-marshall-at-penn-state",
		"2026-09-05-unlv-at-hawaii",
		"2026-09-05-ohio-at-nebraska",
		"2026-09-05-east-carolina-at-alabama",
		"2026-09-05-sam-houston-at-troy",
		"2026-09-05-northern-illinois-at-iowa",
		"2026-09-05-central-michigan-at-new-mexico",
		"2026-09-05-clemson-at-lsu",
		"2026-09-05-coastal-carolina-at-west-virginia",
		"2026-09-05-western-kentucky-at-nevada",
		"2026-09-05-ball-state-at-ohio-state",
		"2026-09-05-liberty-at-james-madison",
		"2026-09-05-kent-state-at-south-carolina",
		"2026-09-05-missouri-state-at-texas-am",
		"2026-09-05-oklahoma-state-at-tulsa",
		"2026-09-05-ucla-at-california",
		"2026-09-05-oregon-state-at-houston",
		"2026-09-05-boise-state-at-oregon",
		"2026-09-05-arkansas-state-at-memphis",
		"2026-09-06-wisconsin-at-notre-dame",
		"2026-09-06-washington-state-at-washington",
		"2026-09-06-louisville-at-ole-miss",
		"2026-09-07-smu-at-florida-state",
		"2026-09-11-rutgers-at-boston-college",
		"2026-09-11-missouri-at-kansas",
		"2026-09-12-app-state-at-east-carolina",
		"2026-09-12-south-alabama-at-tulane",
		"2026-09-12-duke-at-illinois",
		"2026-09-12-usf-at-army",
		"2026-09-12-buffalo-at-fiu",
		"2026-09-12-arizona-state-at-texas-am",
		"2026-09-12-utsa-at-texas-state",
		"2026-09-12-oregon-at-oklahoma-state",
		"2026-09-12-iowa-state-at-iowa",
		"2026-09-12-memphis-at-boise-state",
		"2026-09-12-tulsa-at-sam-houston",
		"2026-09-12-rice-at-notre-dame",
		"2026-09-12-texas-tech-at-oregon-state",
		"2026-09-12-ucf-at-pittsburgh",
		"2026-09-12-alabama-at-kentucky",
		"2026-09-12-san-diego-state-at-ucla",
		"2026-09-12-washington-state-at-kansas-state",
		"2026-09-12-sacramento-state-at-fresno-state",
		"2026-09-12-north-dakota-state-at-air-force",
		"2026-09-12-penn-state-at-temple",
		"2026-09-12-eastern-michigan-at-michigan-state",
		"2026-09-12-california-at-syracuse",
		"2026-09-12-maryland-at-uconn",
		"2026-09-12-georgia-southern-at-clemson",
		"2026-09-12-oklahoma-at-michigan",
		"2026-09-12-wake-forest-at-purdue",
		"2026-09-12-tennessee-at-georgia-tech",
		"2026-09-12-arkansas-at-utah",
		"2026-09-12-unlv-at-north-texas",
		"2026-09-12-ohio-state-at-texas",
		"2026-09-12-jacksonville-state-at-ohio",
		"2026-09-12-charlotte-at-ole-miss",
		"2026-09-12-mississippi-state-at-minnesota",
		"2026-09-12-utah-state-at-washington",
		"2026-09-12-delaware-at-vanderbilt",
		"2026-09-12-navy-at-florida-atlantic",
		"2026-09-12-southern-miss-at-auburn",
		"2026-09-12-ul-monroe-at-uab",
		"2026-09-12-old-dominion-at-virginia-tech",
		"2026-09-12-middle-tennessee-at-marshall",
		"2026-09-12-bowling-green-at-nebraska",
		"2026-09-12-arizona-at-byu",
		"2026-09-12-western-kentucky-at-georgia",
		"2026-09-12-louisiana-tech-at-lsu",
		"2026-09-12-new-mexico-state-at-hawaii",
		"2026-09-12-louisiana-at-usc",
		"2026-09-12-georgia-state-at-kennesaw-state",
		"2026-09-17-syracuse-at-pittsburgh",
		"2026-09-18-houston-at-texas-tech",
		"2026-09-18-miami-at-wake-forest",
		"2026-09-19-eastern-michigan-at-wisconsin",
		"2026-09-19-north-dakota-state-at-sacramento-state",
		"2026-09-19-usc-at-rutgers",
		"2026-09-19-uconn-at-southern-miss",
		"2026-09-19-ball-state-at-liberty",
		"2026-09-19-marshall-at-missouri-state",
		"2026-09-19-uab-at-louisiana",
		"2026-09-19-north-carolina-at-clemson",
		"2026-09-19-nevada-at-middle-tennessee",
		"2026-09-19-stanford-at-duke",
		"2026-09-19-arkansas-state-at-tcu",
		"2026-09-19-ohio-at-south-alabama",
		"2026-09-19-james-madison-at-san-diego-state",
		"2026-09-19-kentucky-at-texas-am",
		"2026-09-19-virginia-tech-at-maryland",
		"2026-09-19-florida-state-at-alabama",
		"2026-09-19-colorado-at-northwestern",
		"2026-09-19-west-virginia-at-virginia",
		"2026-09-19-buffalo-at-penn-state",
		"2026-09-19-east-carolina-at-old-dominion",
		"2026-09-19-arizona-state-at-kansas",
		"2026-09-19-tulane-at-kansas-state",
		"2026-09-19-western-michigan-at-rice",
		"2026-09-19-louisiana-tech-at-baylor",
		"2026-09-19-utsa-at-texas",
		"2026-09-19-miami-oh-at-cincinnati",
		"2026-09-19-temple-at-toledo",
		"2026-09-19-georgia-state-at-ucf",
		"2026-09-19-utep-at-michigan",
		"2026-09-19-north-texas-at-texas-state",
		"2026-09-19-akron-at-minnesota",
		"2026-09-19-northern-illinois-at-arizona",
		"2026-09-19-fiu-at-florida-atlantic",
		"2026-09-19-bowling-green-at-iowa-state",
		"2026-09-19-florida-at-auburn",
		"2026-09-19-fresno-state-at-san-jose-state",
		"2026-09-19-georgia-southern-at-jacksonville-state",
		"2026-09-19-byu-at-colorado-state",
		"2026-09-19-nc-state-at-vanderbilt",
		"2026-09-19-kent-state-at-ohio-state",
		"2026-09-19-lsu-at-ole-miss",
		"2026-09-19-purdue-at-ucla",
		"2026-09-19-utah-state-at-utah",
		"2026-09-19-wyoming-at-central-michigan",
		"2026-09-19-kennesaw-state-at-tennessee",
		"2026-09-19-new-mexico-at-oklahoma",
		"2026-09-19-coastal-carolina-at-delaware",
		"2026-09-19-michigan-state-at-notre-dame",
		"2026-09-19-smu-at-louisville",
		"2026-09-19-troy-at-missouri",
		"2026-09-19-mississippi-state-at-south-carolina",
		"2026-09-19-western-kentucky-at-indiana",
		"2026-09-19-georgia-at-arkansas",
		"2026-09-19-charlotte-at-app-state",
		"2026-09-24-liberty-at-coastal-carolina",
		"2026-09-25-army-at-temple",
		"2026-09-25-clemson-at-california",
		"2026-09-25-navy-at-uab",
		"2026-09-25-northwestern-at-indiana",
		"2026-09-26-delaware-at-virginia",
		"2026-09-26-tcu-at-ucf",
		"2026-09-26-central-michigan-at-miami",
		"2026-09-26-usf-at-bowling-green",
		"2026-09-26-texas-am-at-lsu",
		"2026-09-26-oregon-at-usc",
		"2026-09-26-louisiana-at-charlotte",
		"2026-09-26-nebraska-at-michigan-state",
		"2026-09-26-kansas-state-at-cincinnati",
		"2026-09-26-middle-tennessee-at-jacksonville-state",
		"2026-09-26-arizona-at-washington-state",
		"2026-09-26-ole-miss-at-florida",
		"2026-09-26-vanderbilt-at-auburn",
		"2026-09-26-minnesota-at-washington",
		"2026-09-26-south-carolina-at-alabama",
		"2026-09-26-texas-at-tennessee",
		"2026-09-26-app-state-at-nc-state",
		"2026-09-26-colorado-state-at-utsa",
		"2026-09-26-south-alabama-at-kentucky",
		"2026-09-26-southern-miss-at-tulane",
		"2026-09-26-sam-houston-at-texas-tech",
		"2026-09-26-iowa-at-michigan",
		"2026-09-26-notre-dame-at-purdue",
		"2026-09-26-missouri-state-at-smu",
		"2026-09-26-unlv-at-akron",
		"2026-09-26-ball-state-at-kent-state",
		"2026-09-26-new-mexico-at-new-mexico-state",
		"2026-09-26-air-force-at-nevada",
		"2026-09-26-oklahoma-at-georgia",
		"2026-09-26-oklahoma-state-at-west-virginia",
		"2026-09-26-massachusetts-at-sacramento-state",
		"2026-09-26-illinois-at-ohio-state",
		"2026-09-26-georgia-tech-at-stanford",
		"2026-09-26-wake-forest-at-louisville",
		"2026-09-26-utah-at-iowa-state",
		"2026-09-26-kennesaw-state-at-arkansas-state",
		"2026-09-26-hawaii-at-wyoming",
		"2026-09-26-houston-at-georgia-southern",
		"2026-09-26-missouri-at-mississippi-state",
		"2026-09-26-uconn-at-miami-oh",
		"2026-09-26-oregon-state-at-utep",
		"2026-09-26-troy-at-utah-state",
		"2026-09-26-colorado-at-baylor",
		"2026-09-26-virginia-tech-at-boston-college",
		"2026-09-26-boise-state-at-western-michigan",
		"2026-09-26-james-madison-at-old-dominion",
		"2026-09-26-san-diego-state-at-toledo",
		"2026-09-26-northern-illinois-at-georgia-state",
		"2026-09-26-florida-atlantic-at-ul-monroe",
		"2026-09-26-wisconsin-at-penn-state",
		"2026-09-26-tulsa-at-arkansas",
		"2026-09-26-rice-at-fresno-state",
		"2026-09-26-ucla-at-maryland",
		"2026-10-01-north-texas-at-tulsa",
		"2026-10-01-western-kentucky-at-new-mexico-state",
		"2026-10-02-liberty-at-delaware",
		"2026-10-02-pittsburgh-at-virginia-tech",
		"2026-10-02-penn-state-at-northwestern",
		"2026-10-03-old-dominion-at-georgia-state",
		"2026-10-03-west-virginia-at-iowa-state",
		"2026-10-03-ucf-at-houston",
		"2026-10-03-cincinnati-at-arizona",
		"2026-10-03-utah-state-at-boise-state",
		"2026-10-03-texas-tech-at-colorado",
		"2026-10-03-texas-state-at-san-diego-state",
		"2026-10-03-alabama-at-mississippi-state",
		"2026-10-03-miami-at-clemson",
		"2026-10-03-indiana-at-rutgers",
		"2026-10-03-ohio-state-at-iowa",
		"2026-10-03-michigan-at-minnesota",
		"2026-10-03-byu-at-tcu",
		"2026-10-03-washington-at-usc",
		"2026-10-03-navy-at-air-force",
		"2026-10-03-louisville-at-nc-state",
		"2026-10-03-ul-monroe-at-south-alabama",
		"2026-10-03-middle-tennessee-at-kansas",
		"2026-10-03-utep-at-new-mexico",
		"2026-10-03-vanderbilt-at-georgia",
		"2026-10-03-notre-dame-at-north-carolina",
		"2026-10-03-auburn-at-tennessee",
		"2026-10-03-fresno-state-at-washington-state",
		"2026-10-03-florida-at-missouri",
		"2026-10-03-army-at-louisiana-tech",
		"2026-10-03-bowling-green-at-miami-oh",
		"2026-10-03-san-jose-state-at-hawaii",
		"2026-10-03-wyoming-at-north-dakota-state",
		"2026-10-03-toledo-at-ball-state",
		"2026-10-03-akron-at-central-michigan",
		"2026-10-03-temple-at-usf",
		"2026-10-03-virginia-at-florida-state",
		"2026-10-03-utsa-at-rice",
		"2026-10-03-memphis-at-charlotte",
		"2026-10-03-baylor-at-arizona-state",
		"2026-10-03-oregon-state-at-colorado-state",
		"2026-10-03-california-at-unlv",
		"2026-10-03-eastern-michigan-at-massachusetts",
		"2026-10-03-arkansas-at-texas-am",
		"2026-10-03-western-michigan-at-buffalo",
		"2026-10-03-stanford-at-wake-forest",
		"2026-10-03-boston-college-at-smu",
		"2026-10-03-kentucky-at-south-carolina",
		"2026-10-03-ohio-at-kent-state",
		"2026-10-03-marshall-at-james-madison",
		"2026-10-03-georgia-southern-at-coastal-carolina",
		"2026-10-03-maryland-at-nebraska",
		"2026-10-03-michigan-state-at-wisconsin",
		"2026-10-03-purdue-at-illinois",
		"2026-10-03-arkansas-state-at-louisiana",
		"2026-10-03-syracuse-at-uconn",
		"2026-10-06-southern-miss-at-troy",
		"2026-10-07-new-mexico-state-at-fiu",
		"2026-10-07-jacksonville-state-at-kennesaw-state",
		"2026-10-08-sam-houston-at-liberty",
		"2026-10-08-south-alabama-at-arkansas-state",
		"2026-10-08-missouri-state-at-western-kentucky",
		"2026-10-08-usf-at-utsa",
		"2026-10-09-wyoming-at-san-jose-state",
		"2026-10-09-iowa-at-washington",
		"2026-10-09-washington-state-at-utah-state",
		"2026-10-09-florida-state-at-louisville",
		"2026-10-09-iowa-state-at-byu",
		"2026-10-10-wake-forest-at-nc-state",
		"2026-10-10-tulsa-at-navy",
		"2026-10-10-stanford-at-notre-dame",
		"2026-10-10-kansas-at-utah",
		"2026-10-10-miami-oh-at-massachusetts",
		"2026-10-10-texas-am-at-missouri",
		"2026-10-10-maryland-at-ohio-state",
		"2026-10-10-uconn-at-temple",
		"2026-10-10-hawaii-at-arizona-state",
		"2026-10-10-north-dakota-state-at-unlv",
		"2026-10-10-georgia-at-alabama",
		"2026-10-10-sacramento-state-at-bowling-green",
		"2026-10-10-indiana-at-nebraska",
		"2026-10-10-boise-state-at-fresno-state",
		"2026-10-10-louisiana-at-louisiana-tech",
		"2026-10-10-san-diego-state-at-oregon-state",
		"2026-10-10-eastern-michigan-at-akron",
		"2026-10-10-virginia-tech-at-california",
		"2026-10-10-ole-miss-at-vanderbilt",
		"2026-10-10-buffalo-at-toledo",
		"2026-10-10-arizona-at-west-virginia",
		"2026-10-10-coastal-carolina-at-marshall",
		"2026-10-10-ball-state-at-northwestern",
		"2026-10-10-charlotte-at-north-texas",
		"2026-10-10-lsu-at-kentucky",
		"2026-10-10-duke-at-georgia-tech",
		"2026-10-10-kent-state-at-western-michigan",
		"2026-10-10-air-force-at-northern-illinois",
		"2026-10-10-houston-at-kansas-state",
		"2026-10-10-minnesota-at-purdue",
		"2026-10-10-rice-at-east-carolina",
		"2026-10-10-tennessee-at-arkansas",
		"2026-10-10-usc-at-penn-state",
		"2026-10-10-south-carolina-at-florida",
		"2026-10-10-james-madison-at-georgia-southern",
		"2026-10-10-north-carolina-at-pittsburgh",
		"2026-10-10-illinois-at-michigan-state",
		"2026-10-10-texas-at-oklahoma",
		"2026-10-10-nevada-at-utep",
		"2026-10-10-old-dominion-at-app-state",
		"2026-10-10-uab-at-memphis",
		"2026-10-10-tulane-at-army",
		"2026-10-10-syracuse-at-virginia",
		"2026-10-10-central-michigan-at-ohio",
		"2026-10-10-ucf-at-oklahoma-state",
		"2026-10-10-ucla-at-oregon",
		"2026-10-13-delaware-at-middle-tennessee",
		"2026-10-13-fiu-at-jacksonville-state",
		"2026-10-14-kennesaw-state-at-missouri-state",
		"2026-10-14-western-kentucky-at-sam-houston",
		"2026-10-15-east-carolina-at-uab",
		"2026-10-15-georgia-southern-at-old-dominion",
		"2026-10-15-colorado-state-at-texas-state",
		"2026-10-16-washington-at-purdue",
		"2026-10-16-app-state-at-coastal-carolina",
		"2026-10-16-memphis-at-tulane",
		"2026-10-17-troy-at-louisiana",
		"2026-10-17-toledo-at-eastern-michigan",
		"2026-10-17-arizona-state-at-texas-tech",
		"2026-10-17-washington-state-at-oregon-state",
		"2026-10-17-notre-dame-at-byu",
		"2026-10-17-kansas-at-kansas-state",
		"2026-10-17-georgia-tech-at-virginia-tech",
		"2026-10-17-oklahoma-state-at-houston",
		"2026-10-17-arkansas-at-vanderbilt",
		"2026-10-17-unlv-at-air-force",
		"2026-10-17-san-jose-state-at-utep",
		"2026-10-17-northwestern-at-michigan-state",
		"2026-10-17-nebraska-at-oregon",
		"2026-10-17-florida-at-texas",
		"2026-10-17-fresno-state-at-san-diego-state",
		"2026-10-17-auburn-at-georgia",
		"2026-10-17-western-michigan-at-central-michigan",
		"2026-10-17-georgia-state-at-james-madison",
		"2026-10-17-tcu-at-baylor",
		"2026-10-17-cincinnati-at-west-virginia",
		"2026-10-17-florida-state-at-miami",
		"2026-10-17-louisville-at-syracuse",
		"2026-10-17-navy-at-utsa",
		"2026-10-17-kentucky-at-oklahoma",
		"2026-10-17-ohio-at-sacramento-state",
		"2026-10-17-nevada-at-north-dakota-state",
		"2026-10-17-ball-state-at-bowling-green",
		"2026-10-17-charlotte-at-temple",
		"2026-10-17-mississippi-state-at-lsu",
		"2026-10-17-kent-state-at-usf",
		"2026-10-17-rutgers-at-maryland",
		"2026-10-17-ohio-state-at-indiana",
		"2026-10-17-northern-illinois-at-wyoming",
		"2026-10-17-new-mexico-at-hawaii",
		"2026-10-17-wake-forest-at-california",
		"2026-10-17-massachusetts-at-buffalo",
		"2026-10-17-north-carolina-at-duke",
		"2026-10-17-utah-at-colorado",
		"2026-10-17-missouri-at-ole-miss",
		"2026-10-17-penn-state-at-michigan",
		"2026-10-17-alabama-at-tennessee",
		"2026-10-17-arkansas-state-at-southern-miss",
		"2026-10-17-louisiana-tech-at-ul-monroe",
		"2026-10-17-florida-atlantic-at-army",
		"2026-10-17-wisconsin-at-ucla",
		"2026-10-17-tulsa-at-rice",
		"2026-10-17-virginia-at-smu",
		"2026-10-17-pittsburgh-at-boston-college",
		"2026-10-17-akron-at-miami-oh",
		"2026-10-20-missouri-state-at-delaware",
		"2026-10-20-middle-tennessee-at-fiu",
		"2026-10-20-south-alabama-at-marshall",
		"2026-10-21-new-mexico-state-at-sam-houston",
		"2026-10-22-east-carolina-at-memphis",
		"2026-10-22-james-madison-at-app-state",
		"2026-10-22-liberty-at-kennesaw-state",
		"2026-10-23-army-at-tulsa",
		"2026-10-23-nc-state-at-stanford",
		"2026-10-23-massachusetts-at-uconn",
		"2026-10-23-duke-at-virginia",
		"2026-10-23-air-force-at-wyoming",
		"2026-10-24-lsu-at-auburn",
		"2026-10-24-oregon-at-illinois",
		"2026-10-24-ole-miss-at-texas",
		"2026-10-24-texas-am-at-alabama",
		"2026-10-24-texas-tech-at-cincinnati",
		"2026-10-24-indiana-at-michigan",
		"2026-10-24-oklahoma-at-mississippi-state",
		"2026-10-24-tennessee-at-south-carolina",
		"2026-10-24-byu-at-ucf",
		"2026-10-24-usc-at-wisconsin",
		"2026-10-24-iowa-at-minnesota",
		"2026-10-24-vanderbilt-at-kentucky",
		"2026-10-24-kansas-state-at-arizona-state",
		"2026-10-24-houston-at-utah",
		"2026-10-24-utsa-at-tulane",
		"2026-10-24-baylor-at-kansas",
		"2026-10-24-pittsburgh-at-miami",
		"2026-10-24-iowa-state-at-arizona",
		"2026-10-24-california-at-smu",
		"2026-10-24-north-texas-at-navy",
		"2026-10-24-western-michigan-at-toledo",
		"2026-10-24-rutgers-at-northwestern",
		"2026-10-24-colorado-at-oklahoma-state",
		"2026-10-24-virginia-tech-at-clemson",
		"2026-10-24-miami-oh-at-central-michigan",
		"2026-10-24-louisiana-at-southern-miss",
		"2026-10-24-west-virginia-at-tcu",
		"2026-10-24-old-dominion-at-louisiana-tech",
		"2026-10-24-syracuse-at-north-carolina",
		"2026-10-24-michigan-state-at-ucla",
		"2026-10-24-boston-college-at-georgia-tech",
		"2026-10-24-eastern-michigan-at-ohio",
		"2026-10-24-akron-at-kent-state",
		"2026-10-24-rice-at-florida-atlantic",
		"2026-10-24-san-jose-state-at-nevada",
		"2026-10-24-bowling-green-at-buffalo",
		"2026-10-24-georgia-state-at-arkansas-state",
		"2026-10-24-ul-monroe-at-troy",
		"2026-10-24-hawaii-at-northern-illinois",
		"2026-10-24-north-dakota-state-at-new-mexico",
		"2026-10-24-sacramento-state-at-ball-state",
		"2026-10-24-boise-state-at-washington-state",
		"2026-10-24-san-diego-state-at-colorado-state",
		"2026-10-24-utah-state-at-texas-state",
		"2026-10-27-delaware-at-western-kentucky",
		"2026-10-27-sam-houston-at-missouri-state",
		"2026-10-28-kennesaw-state-at-middle-tennessee",
		"2026-10-28-jacksonville-state-at-new-mexico-state",
		"2026-10-29-troy-at-james-madison",
		"2026-10-29-florida-atlantic-at-north-texas",
		"2026-10-30-kent-state-at-sacramento-state",
		"2026-10-30-baylor-at-ucf",
		"2026-10-30-tulane-at-charlotte",
		"2026-10-31-california-at-nc-state",
		"2026-10-31-utah-at-cincinnati",
		"2026-10-31-smu-at-syracuse",
		"2026-10-31-clemson-at-florida-state",
		"2026-10-31-colorado-state-at-utah-state",
		"2026-10-31-nevada-at-ucla",
		"2026-10-31-washington-at-nebraska",
		"2026-10-31-south-carolina-at-oklahoma",
		"2026-10-31-arizona-at-texas-tech",
		"2026-10-31-purdue-at-penn-state",
		"2026-10-31-kansas-state-at-colorado",
		"2026-10-31-uconn-at-air-force",
		"2026-10-31-oklahoma-state-at-iowa-state",
		"2026-10-31-missouri-at-arkansas",
		"2026-10-31-wisconsin-at-iowa",
		"2026-10-31-stanford-at-louisville",
		"2026-10-31-fiu-at-liberty",
		"2026-10-31-oregon-state-at-fresno-state",
		"2026-10-31-louisiana-tech-at-south-alabama",
		"2026-10-31-washington-state-at-san-diego-state",
		"2026-10-31-kansas-at-tcu",
		"2026-10-31-miami-at-north-carolina",
		"2026-10-31-illinois-at-maryland",
		"2026-10-31-georgia-tech-at-pittsburgh",
		"2026-10-31-uab-at-usf",
		"2026-10-31-arizona-state-at-byu",
		"2026-10-31-app-state-at-georgia-southern",
		"2026-10-31-michigan-at-rutgers",
		"2026-10-31-utep-at-north-dakota-state",
		"2026-10-31-temple-at-east-carolina",
		"2026-10-31-northern-illinois-at-unlv",
		"2026-10-31-boston-college-at-duke",
		"2026-10-31-virginia-at-wake-forest",
		"2026-10-31-texas-state-at-boise-state",
		"2026-10-31-ohio-state-at-usc",
		"2026-10-31-auburn-at-ole-miss",
		"2026-10-31-army-at-memphis",
		"2026-10-31-florida-at-georgia",
		"2026-10-31-bowling-green-at-western-michigan",
		"2026-10-31-notre-dame-at-navy",
		"2026-10-31-southern-miss-at-ul-monroe",
		"2026-10-31-new-mexico-at-san-jose-state",
		"2026-10-31-minnesota-at-indiana",
		"2026-10-31-northwestern-at-oregon",
		"2026-10-31-coastal-carolina-at-georgia-state",
		"2026-10-31-mississippi-state-at-texas",
		"2026-10-31-marshall-at-old-dominion",
		"2026-11-03-buffalo-at-miami-oh",
		"2026-11-03-ohio-at-akron",
		"2026-11-04-central-michigan-at-eastern-michigan",
		"2026-11-04-ball-state-at-massachusetts",
		"2026-11-04-toledo-at-sacramento-state",
		"2026-11-05-james-madison-at-southern-miss",
		"2026-11-05-utsa-at-florida-atlantic",
		"2026-11-06-nebraska-at-illinois",
		"2026-11-06-usf-at-east-carolina",
		"2026-11-06-virginia-tech-at-smu",
		"2026-11-06-new-mexico-at-nevada",
		"2026-11-06-tcu-at-arizona",
		"2026-11-07-ucf-at-kansas",
		"2026-11-07-northern-illinois-at-san-jose-state",
		"2026-11-07-west-virginia-at-texas-tech",
		"2026-11-07-old-dominion-at-coastal-carolina",
		"2026-11-07-liberty-at-new-mexico-state",
		"2026-11-07-colorado-at-arizona-state",
		"2026-11-07-oregon-at-ohio-state",
		"2026-11-07-michigan-state-at-michigan",
		"2026-11-07-maryland-at-purdue",
		"2026-11-07-rutgers-at-wisconsin",
		"2026-11-07-marshall-at-georgia-southern",
		"2026-11-07-kentucky-at-tennessee",
		"2026-11-07-florida-state-at-boston-college",
		"2026-11-07-western-kentucky-at-middle-tennessee",
		"2026-11-07-delaware-at-kennesaw-state",
		"2026-11-07-missouri-state-at-fiu",
		"2026-11-07-arkansas-at-auburn",
		"2026-11-07-iowa-state-at-baylor",
		"2026-11-07-south-alabama-at-louisiana",
		"2026-11-07-tulsa-at-tulane",
		"2026-11-07-ucla-at-minnesota",
		"2026-11-07-temple-at-navy",
		"2026-11-07-duke-at-nc-state",
		"2026-11-07-rice-at-north-texas",
		"2026-11-07-wyoming-at-unlv",
		"2026-11-07-oklahoma-state-at-kansas-state",
		"2026-11-07-sam-houston-at-jacksonville-state",
		"2026-11-07-fresno-state-at-utah-state",
		"2026-11-07-georgia-state-at-app-state",
		"2026-11-07-vanderbilt-at-mississippi-state",
		"2026-11-07-ul-monroe-at-arkansas-state",
		"2026-11-07-louisville-at-georgia-tech",
		"2026-11-07-iowa-at-northwestern",
		"2026-11-07-clemson-at-syracuse",
		"2026-11-07-charlotte-at-uab",
		"2026-11-07-byu-at-utah",
		"2026-11-07-air-force-at-army",
		"2026-11-07-oklahoma-at-florida",
		"2026-11-07-hawaii-at-utep",
		"2026-11-07-penn-state-at-washington",
		"2026-11-07-boise-state-at-colorado-state",
		"2026-11-07-miami-at-notre-dame",
		"2026-11-07-louisiana-tech-at-troy",
		"2026-11-07-georgia-at-ole-miss",
		"2026-11-07-alabama-at-lsu",
		"2026-11-07-texas-state-at-oregon-state",
		"2026-11-07-texas-am-at-south-carolina",
		"2026-11-07-texas-at-missouri",
		"2026-11-07-cincinnati-at-houston",
		"2026-11-07-north-carolina-at-uconn",
		"2026-11-10-ohio-at-miami-oh",
		"2026-11-10-western-michigan-at-akron",
		"2026-11-10-kent-state-at-bowling-green",
		"2026-11-11-sacramento-state-at-central-michigan",
		"2026-11-11-buffalo-at-ball-state",
		"2026-11-11-massachusetts-at-toledo",
		"2026-11-12-memphis-at-usf",
		"2026-11-12-louisiana-at-ul-monroe",
		"2026-11-13-illinois-at-ucla",
		"2026-11-13-florida-state-at-pittsburgh",
		"2026-11-13-houston-at-colorado",
		"2026-11-14-michigan-at-oregon",
		"2026-11-14-florida-atlantic-at-tulsa",
		"2026-11-14-syracuse-at-nc-state",
		"2026-11-14-arkansas-state-at-coastal-carolina",
		"2026-11-14-jacksonville-state-at-western-kentucky",
		"2026-11-14-usc-at-indiana",
		"2026-11-14-texas-tech-at-oklahoma-state",
		"2026-11-14-east-carolina-at-charlotte",
		"2026-11-14-troy-at-south-alabama",
		"2026-11-14-kennesaw-state-at-sam-houston",
		"2026-11-14-wisconsin-at-maryland",
		"2026-11-14-alabama-at-vanderbilt",
		"2026-11-14-washington-at-michigan-state",
		"2026-11-14-stanford-at-virginia-tech",
		"2026-11-14-nevada-at-northern-illinois",
		"2026-11-14-baylor-at-byu",
		"2026-11-14-utah-state-at-san-diego-state",
		"2026-11-14-georgia-tech-at-clemson",
		"2026-11-14-tulane-at-rice",
		"2026-11-14-california-at-virginia",
		"2026-11-14-louisville-at-north-carolina",
		"2026-11-14-wake-forest-at-smu",
		"2026-11-14-fresno-state-at-texas-state",
		"2026-11-14-james-madison-at-uconn",
		"2026-11-14-utah-at-arizona",
		"2026-11-14-missouri-at-georgia",
		"2026-11-14-southern-miss-at-louisiana-tech",
		"2026-11-14-arizona-state-at-ucf",
		"2026-11-14-north-dakota-state-at-hawaii",
		"2026-11-14-cincinnati-at-iowa-state",
		"2026-11-14-texas-at-lsu",
		"2026-11-14-tennessee-at-texas-am",
		"2026-11-14-minnesota-at-penn-state",
		"2026-11-14-auburn-at-mississippi-state",
		"2026-11-14-colorado-state-at-washington-state",
		"2026-11-14-georgia-southern-at-georgia-state",
		"2026-11-14-florida-at-kentucky",
		"2026-11-14-wyoming-at-utep",
		"2026-11-14-nebraska-at-rutgers",
		"2026-11-14-kansas-at-west-virginia",
		"2026-11-14-boston-college-at-notre-dame",
		"2026-11-14-app-state-at-marshall",
		"2026-11-14-oregon-state-at-boise-state",
		"2026-11-14-fiu-at-delaware",
		"2026-11-14-uab-at-temple",
		"2026-11-14-north-texas-at-utsa",
		"2026-11-14-south-carolina-at-arkansas",
		"2026-11-14-duke-at-miami",
		"2026-11-14-unlv-at-new-mexico",
		"2026-11-14-middle-tennessee-at-liberty",
		"2026-11-14-purdue-at-iowa",
		"2026-11-14-northwestern-at-ohio-state",
		"2026-11-14-new-mexico-state-at-missouri-state",
		"2026-11-14-san-jose-state-at-air-force",
		"2026-11-14-kansas-state-at-tcu",
		"2026-11-15-ole-miss-at-oklahoma",
		"2026-11-17-ball-state-at-ohio",
		"2026-11-17-miami-oh-at-kent-state",
		"2026-11-17-eastern-michigan-at-western-michigan",
		"2026-11-18-central-michigan-at-buffalo",
		"2026-11-18-akron-at-massachusetts",
		"2026-11-19-rice-at-temple",
		"2026-11-20-iowa-state-at-ucf",
		"2026-11-20-new-mexico-at-wyoming",
		"2026-11-20-bowling-green-at-toledo",
		"2026-11-20-oregon-at-michigan-state",
		"2026-11-20-clemson-at-duke",
		"2026-11-20-utep-at-air-force",
		"2026-11-21-colorado-state-at-fresno-state",
		"2026-11-21-virginia-tech-at-miami",
		"2026-11-21-charlotte-at-tulsa",
		"2026-11-21-lsu-at-tennessee",
		"2026-11-21-north-carolina-at-virginia",
		"2026-11-21-smu-at-notre-dame",
		"2026-11-21-indiana-at-washington",
		"2026-11-21-syracuse-at-boston-college",
		"2026-11-21-arkansas-state-at-louisiana-tech",
		"2026-11-21-pittsburgh-at-louisville",
		"2026-11-21-utah-at-tcu",
		"2026-11-21-byu-at-kansas",
		"2026-11-21-fiu-at-kennesaw-state",
		"2026-11-21-houston-at-west-virginia",
		"2026-11-21-memphis-at-navy",
		"2026-11-21-georgia-southern-at-troy",
		"2026-11-21-western-kentucky-at-liberty",
		"2026-11-21-nc-state-at-florida-state",
		"2026-11-21-wisconsin-at-purdue",
		"2026-11-21-wake-forest-at-georgia-tech",
		"2026-11-21-maryland-at-usc",
		"2026-11-21-rutgers-at-penn-state",
		"2026-11-21-georgia-state-at-marshall",
		"2026-11-21-georgia-at-south-carolina",
		"2026-11-21-texas-am-at-oklahoma",
		"2026-11-21-usf-at-florida-atlantic",
		"2026-11-21-northwestern-at-minnesota",
		"2026-11-21-middle-tennessee-at-sam-houston",
		"2026-11-21-unlv-at-san-jose-state",
		"2026-11-21-arizona-at-kansas-state",
		"2026-11-21-vanderbilt-at-florida",
		"2026-11-21-coastal-carolina-at-louisiana",
		"2026-11-21-ul-monroe-at-app-state",
		"2026-11-21-utah-state-at-oregon-state",
		"2026-11-21-northern-illinois-at-north-dakota-state",
		"2026-11-21-ohio-state-at-nebraska",
		"2026-11-21-oklahoma-state-at-arizona-state",
		"2026-11-21-ucla-at-michigan",
		"2026-11-21-delaware-at-new-mexico-state",
		"2026-11-21-north-texas-at-tulane",
		"2026-11-21-utsa-at-uab",
		"2026-11-21-arkansas-at-texas",
		"2026-11-21-missouri-state-at-jacksonville-state",
		"2026-11-21-texas-tech-at-baylor",
		"2026-11-21-washington-state-at-texas-state",
		"2026-11-21-colorado-at-cincinnati",
		"2026-11-21-stanford-at-california",
		"2026-11-21-san-diego-state-at-boise-state",
		"2026-11-21-iowa-at-illinois",
		"2026-11-21-old-dominion-at-uconn",
		"2026-11-21-kentucky-at-missouri",
		"2026-11-21-south-alabama-at-southern-miss",
		"2026-11-21-hawaii-at-nevada",
		"2026-11-21-east-carolina-at-army",
		"2026-11-24-kent-state-at-eastern-michigan",
		"2026-11-24-miami-oh-at-western-michigan",
		"2026-11-26-tcu-at-texas-tech",
		"2026-11-27-florida-at-florida-state",
		"2026-11-27-minnesota-at-wisconsin",
		"2026-11-27-texas-at-texas-am",
		"2026-11-27-west-virginia-at-utah",
		"2026-11-27-toledo-at-ohio",
		"2026-11-27-air-force-at-new-mexico",
		"2026-11-27-app-state-at-south-alabama",
		"2026-11-27-tulsa-at-utsa",
		"2026-11-27-mississippi-state-at-ole-miss",
		"2026-11-27-nebraska-at-iowa",
		"2026-11-27-temple-at-memphis",
		"2026-11-27-north-dakota-state-at-san-jose-state",
		"2026-11-27-buffalo-at-akron",
		"2026-11-28-utep-at-northern-illinois",
		"2026-11-28-central-michigan-at-ball-state",
		"2026-11-28-boston-college-at-miami",
		"2026-11-28-virginia-at-virginia-tech",
		"2026-11-28-duke-at-wake-forest",
		"2026-11-28-arizona-state-at-arizona",
		"2026-11-28-troy-at-arkansas-state",
		"2026-11-28-uab-at-north-texas",
		"2026-11-28-georgia-tech-at-georgia",
		"2026-11-28-kennesaw-state-at-western-kentucky",
		"2026-11-28-marshall-at-ul-monroe",
		"2026-11-28-illinois-at-northwestern",
		"2026-11-28-coastal-carolina-at-james-madison",
		"2026-11-28-sam-houston-at-fiu",
		"2026-11-28-notre-dame-at-syracuse",
		"2026-11-28-army-at-rice",
		"2026-11-28-nc-state-at-north-carolina",
		"2026-11-28-auburn-at-alabama",
		"2026-11-28-michigan-state-at-rutgers",
		"2026-11-28-new-mexico-state-at-middle-tennessee",
		"2026-11-28-kansas-state-at-iowa-state",
		"2026-11-28-purdue-at-indiana",
		"2026-11-28-uconn-at-wyoming",
		"2026-11-28-south-carolina-at-clemson",
		"2026-11-28-navy-at-charlotte",
		"2026-11-28-louisville-at-kentucky",
		"2026-11-28-washington-at-oregon",
		"2026-11-28-cincinnati-at-byu",
		"2026-11-28-nevada-at-unlv",
		"2026-11-28-usc-at-ucla",
		"2026-11-28-lsu-at-arkansas",
		"2026-11-28-smu-at-stanford",
		"2026-11-28-louisiana-at-georgia-state",
		"2026-11-28-tennessee-at-vanderbilt",
		"2026-11-28-oklahoma-at-missouri",
		"2026-11-28-massachusetts-at-bowling-green",
		"2026-11-28-ucf-at-colorado",
		"2026-11-28-liberty-at-missouri-state",
		"2026-11-28-penn-state-at-maryland",
		"2026-11-28-michigan-at-ohio-state",
		"2026-11-28-louisiana-tech-at-georgia-southern",
		"2026-11-28-sacramento-state-at-hawaii",
		"2026-11-28-boise-state-at-colorado-state",
		"2026-11-28-jacksonville-state-at-delaware",
		"2026-11-28-san-diego-state-at-washington-state",
		"2026-11-28-texas-state-at-utah-state",
		"2026-11-28-southern-miss-at-old-dominion",
		"2026-11-28-tulane-at-usf",
		"2026-11-28-kansas-at-oklahoma-state",
		"2026-11-28-oregon-state-at-fresno-state",
		"2026-11-28-pittsburgh-at-california",
		"2026-11-28-baylor-at-houston",
		"2026-11-28-florida-atlantic-at-east-carolina",
		"2026-12-04-jacksonville-state-at-liberty",
		"2026-12-04-louisiana-tech-at-georgia-southern",
		"2026-12-04-north-dakota-state-at-new-mexico",
		"2026-12-04-texas-tech-at-utah",
		"2026-12-04-san-diego-state-at-boise-state",
		"2026-12-05-wake-forest-at-miami",
		"2026-12-05-texas-at-georgia",
		"2026-12-05-toledo-at-buffalo",
		"2026-12-05-indiana-at-ucla",
		"2026-12-05-north-texas-at-utsa",
		"2026-12-12-navy-at-army",
		"2026-12-15-buffalo-at-north-texas",
		"2026-12-15-kennesaw-state-at-tulsa",
		"2026-12-16-south-alabama-at-fresno-state",
		"2026-12-18-cincinnati-at-alabama",
		"2026-12-18-indiana-at-byu",
		"2026-12-18-uconn-at-florida-atlantic"
	]
};
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/router-wq5FAWK5.js
function AppErrorComponent({ error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-red-500",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					className: "size-10",
					strokeWidth: 2
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-semibold",
				children: "Something went wrong"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-zinc-500 dark:text-zinc-400",
				children: (error instanceof Error ? error.message : "") || "An unexpected error occurred. Try reloading the page."
			})
		]
	});
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	if (typeof window === "undefined") return () => {};
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	const parentOrigin = resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		if (envelope.data.type === "hello") {
			if (!HelloSchema.safeParse(event.data).success) return;
			announce();
			return;
		}
		if (envelope.data.type === "navigate") {
			const parsed = NavigateSchema.safeParse(event.data);
			if (!parsed.success) return;
			navigate(parsed.data.path);
			queueMicrotask(reportLocation);
			return;
		}
		if (envelope.data.type === "history") {
			const parsed = HistorySchema.safeParse(event.data);
			if (!parsed.success) return;
			if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
			window.history.go(parsed.data.delta);
		}
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
var styles_default = "/assets/styles-BdVp516u.css";
var APP_NAME = "HASHMARK";
var Route$30 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: APP_NAME },
			{
				name: "description",
				content: "HASHMARK is a college football intelligence desk: HX power rankings, a stats explorer with the QB Desk, composite recruiting, roster talent, and head-to-head matchup modeling."
			},
			{
				name: "theme-color",
				content: "#09090b"
			},
			{
				name: "robots",
				content: "index,follow"
			},
			{
				property: "og:site_name",
				content: APP_NAME
			},
			{
				property: "og:title",
				content: "HASHMARK · College football ratings desk"
			},
			{
				property: "og:description",
				content: "College football ratings desk. One number: HX. Full 138 FBS."
			},
			{
				property: "og:image",
				content: "https://hashmarkcfb.com/og.jpg"
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "twitter:title",
				content: "HASHMARK · College football ratings desk"
			},
			{
				name: "twitter:description",
				content: "One rating. Full 138 FBS. Board, slate, matchups, recruiting, talent."
			},
			{
				name: "twitter:image",
				content: "https://hashmarkcfb.com/og.jpg"
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			},
			{
				rel: "apple-touch-icon",
				href: "/favicon.svg"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700&family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:ital,wght@0,400;0,500;0,600;1,400&display=swap"
			}
		]
	}),
	component: Root,
	notFoundComponent: NotFound
});
function NotFound() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "py-16",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-mono text-xs uppercase tracking-[0.18em] text-faint",
				children: "404"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 font-display text-4xl tracking-wide",
				children: "Off the board"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 max-w-md text-muted",
				children: "That page is not in the HASHMARK set. Use the search icon above to find any FBS team, or jump to a section:"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 flex flex-wrap gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					className: "inline-flex h-11 items-center rounded-md bg-accent px-4 text-sm font-medium text-accent-fg",
					children: "Back to the board"
				}), [
					["/schedule", "Schedule"],
					["/rankings", "Rankings"],
					["/stats", "Stats"],
					["/matchup", "Matchup"]
				].map(([to, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to,
					className: "inline-flex h-11 items-center rounded-md bg-raised px-4 text-sm text-fg hover:bg-border",
					children: label
				}, to))]
			})
		]
	});
}
function Root() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		className: "antialiased",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
				type: "application/ld+json",
				dangerouslySetInnerHTML: { __html: JSON.stringify({
					"@context": "https://schema.org",
					"@type": "WebSite",
					name: "HASHMARK",
					url: "https://hashmarkcfb.com",
					description: "College football ratings desk. One number: HX. Full 138 FBS."
				}) }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) }) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Analytics, {})
		] })]
	});
}
var $$splitComponentImporter$23 = () => import("./routes-C5Ohs8lf.mjs");
var Route$29 = createFileRoute("/")({
	loader: async () => {
		const [teams, games, slate, qbLeaders, landscape] = await Promise.all([
			listTeams(),
			listGames(),
			listScheduleWeek({ data: { week: 16 } }),
			getQbLeaders({ data: { limit: 5 } }),
			getLandscape()
		]);
		const top = new Set(teams.slice(0, 20).map((t) => t.slug));
		const notable = games.filter((g) => top.has(g.homeSlug) && top.has(g.awaySlug));
		const featured = selectBoardFeaturedKick(slate.filter((g) => !g.isFcs), Date.now());
		return {
			teams,
			games: notable.length ? notable : games.slice(0, 12),
			featured,
			slate,
			qbLeaders,
			landscape: landscape.rows
		};
	},
	component: lazyRouteComponent($$splitComponentImporter$23, "component"),
	head: () => seo({
		path: "/",
		title: `HASHMARK · Week 16 college football board · HX ratings`,
		description: "One college football rating, every FBS team: the HX board, this week's slate with HX spreads and win odds, playoff make-field odds, and the weekly accountability tape."
	})
});
/**
* Before Selection Sunday: the committee top 12 (last stamped release) next to HX rank and Make 12.
* Once the field is set: the 12 seeds (committee bracket) with each team's final committee rank, so a
* conference champion seeded from outside the top 12 (or the top 25) shows up and a ranked team left out
* does not. The committee's numbers, not HASHMARK's; HX stays the only rating.
*/
/** Selection Sunday is done: the 12 seeds in bracket order, each with its final committee rank. */
/** Every FINAL (FBS–FBS from the games table, FBS–FCS from the stubs), graded on its frozen pregame HX. */
var getAccuracy = createServerFn({ method: "GET" }).handler(createSsrRpc("f10099cdbad71a91021c2c6930a843871be7cb7eba78087d6bf15e538a9f257b"));
var $$splitComponentImporter$22 = () => import("./accuracy-B7hkFpiz.mjs");
var Route$28 = createFileRoute("/accuracy")({
	validateSearch: (s) => {
		const w = Number(s.week);
		return Number.isInteger(w) && w >= 0 && w <= 16 ? { week: w } : {};
	},
	loader: () => getAccuracy(),
	component: lazyRouteComponent($$splitComponentImporter$22, "component"),
	head: () => seo({
		path: "/accuracy",
		image: "/og/accuracy.jpg",
		title: "HX accuracy · every FINAL against its pregame line · HASHMARK",
		description: "Every 2026 FINAL graded against the frozen pregame HX line and win probability: straight-up picks, average miss, Brier score, weekly and season rollups, and the same games against the stamped Vegas line."
	})
});
var COLS = [
	"win",
	"rec",
	"tal",
	"epa",
	"tenure",
	"name",
	"school"
];
var COL_LABEL = {
	win: "Win %",
	rec: "Recruiting rank",
	tal: "Talent rank",
	epa: "Net adj EPA/play",
	tenure: "Seasons",
	name: "Coach",
	school: "School"
};
var parseCol = (v) => COLS.includes(v) ? v : "win";
var parseDir = (v) => v === "worst" ? "worst" : "best";
var parseView = (v) => v === "all" ? "all" : "compared";
/** Defaults dropped so shared URLs stay short. */
function coachSearch(view, sort, dir, team) {
	const s = {};
	if (view !== "compared") s.view = view;
	if (sort !== "win") s.sort = sort;
	if (dir !== "best") s.dir = dir;
	if (team) s.team = team;
	return s;
}
var diff = (a, b) => a == null || b == null ? null : a - b;
function deltas(c) {
	if (c.status !== "compared" || !c.before || !c.after) return {
		win: null,
		rec: null,
		tal: null,
		epa: null
	};
	const win = diff(c.after.winPct, c.before.winPct);
	return {
		win: win == null ? null : win * 100,
		rec: diff(c.before.recRank, c.after.recRank),
		tal: diff(c.before.talentRank, c.after.talentRank),
		epa: diff(c.after.netEpa, c.before.netEpa)
	};
}
function sortRows(rows, sort, dir) {
	const sign = dir === "best" ? -1 : 1;
	const val = (c) => {
		if (sort === "name") return c.name.split(" ").slice(-1)[0].toLowerCase();
		if (sort === "school") return c.school.toLowerCase();
		if (sort === "tenure") return c.completed;
		return deltas(c)[sort];
	};
	return [...rows].sort((a, b) => {
		const va = val(a);
		const vb = val(b);
		if (va == null && vb == null) return a.school.localeCompare(b.school);
		if (va == null) return 1;
		if (vb == null) return -1;
		if (typeof va === "string" || typeof vb === "string") {
			const c = String(va).localeCompare(String(vb));
			return (dir === "best" ? 1 : -1) * c || a.school.localeCompare(b.school);
		}
		return sign * (va - vb) || a.school.localeCompare(b.school);
	});
}
function viewRows(file, view, sort, dir) {
	return sortRows(view === "compared" ? file.coaches.filter((c) => c.status === "compared") : file.coaches, sort, dir);
}
var recordText = (w) => `${w.w}-${w.l}${w.t ? `-${w.t}` : ""}`;
var pctText = (v) => v == null ? "—" : `${(v * 100).toFixed(1)}%`;
var signed = (v, d = 1) => v == null ? "—" : `${v > 0 ? "+" : v < 0 ? "−" : ""}${Math.abs(v).toFixed(d)}`;
var yearsText = (y) => y[0] === y[1] ? `${y[0]}` : `${y[0]}–${y[1]}`;
var tone = (v, eps = .05) => v == null || Math.abs(v) < eps ? "text-muted" : v > 0 ? "text-emerald-400" : "text-rose-400";
var $$splitComponentImporter$21 = () => import("./coaches-DbyL-Njj.mjs");
var Route$27 = createFileRoute("/coaches")({
	validateSearch: (s) => coachSearch(parseView(s.view), parseCol(s.sort), parseDir(s.dir), typeof s.team === "string" ? s.team.slice(0, 60) : void 0),
	loader: () => getCoaches(),
	component: lazyRouteComponent($$splitComponentImporter$21, "component"),
	head: () => seo({
		path: "/coaches",
		title: "Head coach before and after · every FBS head coach, program record, recruiting and talent · HASHMARK",
		description: "Each FBS head coach who started the 2026 season, with December coaching changes flagged: his program in the seasons before he arrived next to the same number of seasons under him: win percentage, recruiting class rank, 247 talent rank and opponent-adjusted EPA. Side-by-side changes with sources, not a coach rating."
	})
});
var $$splitComponentImporter$20 = () => import("./conferences-Dg4SaO-P.mjs");
var Route$26 = createFileRoute("/conferences")({
	validateSearch: (s) => {
		const conf = parseRaceConf(s.conf);
		return conf && conf !== "SEC" ? { conf } : {};
	},
	loader: () => listTeams(),
	component: lazyRouteComponent($$splitComponentImporter$20, "component"),
	head: () => seo({
		path: "/conferences",
		title: ALL_RACES_DECIDED ? "2026 conference champions · title game results and final conference records · HASHMARK" : "Conference races · title game and conference title odds · HASHMARK",
		description: ALL_RACES_DECIDED ? "All 10 FBS conference title games are final: every 2026 champion, the title-game score and each league's final conference records." : "Every FBS conference race from 10,000 simulated seasons on the HX board: odds to reach the conference title game, odds to win the league, and projected conference records."
	})
});
var $$splitComponentImporter$19 = () => import("./coordinators-7VQAutqv.mjs");
var Route$25 = createFileRoute("/coordinators")({
	validateSearch: (s) => {
		const view = parseView$1(s.view);
		return coordSearch(view, parseUnit(s.unit), parseCoordSort(s.sort, view), parseCoordDir(s.dir));
	},
	loader: () => getCoordinators(),
	component: lazyRouteComponent($$splitComponentImporter$19, "component"),
	head: () => seo({
		path: "/coordinators",
		title: "Best coordinators by production · every FBS OC and DC, 2026 and 2024–26 · HASHMARK",
		description: "Every FBS offense and defense ranked by opponent-adjusted EPA per play, with the coordinator each school lists, plus a 2024–26 average for current coordinators. A production board for offseason hiring. Track record of the units, not a coach rating.",
		image: "/og/coordinators.jpg"
	})
});
/** Coordinator hired away as a head coach (ESPN tracker). The 2026 unit credit stays his. */
/** /desk merged into /model (What this is / is not + glossary live at /model#desk). */
var Route$24 = createFileRoute("/desk")({ beforeLoad: () => {
	throw redirect({
		to: "/model",
		hash: "desk",
		statusCode: 301
	});
} });
/** Edge is gone. /edge and every /edge/* URL permanently redirects to the board. */
var Route$23 = createFileRoute("/edge")({ beforeLoad: () => {
	throw redirect({
		to: "/",
		statusCode: 301
	});
} });
/** /logos was an internal asset grid; deleted. Old links go to the board. */
var Route$22 = createFileRoute("/logos")({ beforeLoad: () => {
	throw redirect({
		to: "/",
		statusCode: 301
	});
} });
var $$splitComponentImporter$18 = () => import("./matchup-Bz3FRpA9.mjs");
function parseNeutral(v) {
	if (v === true || v === "1" || v === "true") return true;
	if (v === false || v === "0" || v === "false") return false;
}
var Route$21 = createFileRoute("/matchup")({
	validateSearch: (s) => ({
		...typeof s.home === "string" ? { home: s.home } : {},
		...typeof s.away === "string" ? { away: s.away } : {},
		...parseNeutral(s.neutral) !== void 0 ? { neutral: parseNeutral(s.neutral) } : {}
	}),
	loaderDeps: ({ search }) => ({
		home: search.home,
		away: search.away,
		neutral: search.neutral
	}),
	loader: async ({ deps }) => {
		let home = deps.home;
		let away = deps.away;
		let featured = false;
		if (!home || !away) {
			const pick = selectBoardFeaturedKick((await listScheduleWeek({ data: { week: 16 } })).filter((g) => !g.isFcs), Date.now());
			home = home ?? pick?.homeSlug ?? "texas";
			away = away ?? pick?.awaySlug ?? "ohio-state";
			featured = Boolean(pick && !deps.home && !deps.away);
		}
		const [teams, match, edges] = await Promise.all([
			listTeams(),
			getMatchup({ data: {
				home,
				away,
				...deps.neutral !== void 0 ? { neutral: deps.neutral } : {}
			} }),
			getMatchupEdges({ data: {
				home,
				away
			} })
		]);
		return {
			teams,
			match,
			edges,
			homeSlug: home,
			awaySlug: away,
			featured
		};
	},
	component: lazyRouteComponent($$splitComponentImporter$18, "component"),
	head: () => seo({
		path: "/matchup",
		image: "/og/matchup.jpg",
		title: "Matchup engine · HX spread and win probability · HASHMARK",
		description: "Pick any two FBS teams for an HX spread and win probability, home or neutral."
	})
});
var $$splitComponentImporter$17 = () => import("./model-BW-iJcV6.mjs");
var Route$20 = createFileRoute("/model")({
	component: lazyRouteComponent($$splitComponentImporter$17, "component"),
	head: () => seo({
		path: "/model",
		title: "How HX is built · The Model · HASHMARK",
		description: "How HASHMARK's single college football rating, HX, is built: preseason prior, weekly in-season refit from FINALs, the matchup engine, measured accountability, and the glossary."
	})
});
var $$splitComponentImporter$16 = () => import("./pickem-6rPbpraJ.mjs");
var Route$19 = createFileRoute("/pickem")({
	loader: async () => {
		const weeks = await Promise.all(PICKEM_WEEKS.map((week) => listScheduleWeek({ data: { week } })));
		return { weeks: PICKEM_WEEKS.map((week, i) => ({
			week,
			games: toPickemGames(weeks[i])
		})) };
	},
	component: lazyRouteComponent($$splitComponentImporter$16, "component"),
	head: () => seo({
		path: "/pickem",
		title: "Beat the Model · College football pick'em vs HX · HASHMARK",
		image: "/og/pickem.jpg",
		description: "Pick Army–Navy, every bowl and the CFP first round, then see which side HX took and how you grade against it on the tape. Picks stay on your device."
	})
});
var S = {
	tnRun: {
		title: "Explaining the 'run' of Norvell's run-pass options",
		site: "Tomahawk Nation",
		date: "Mar 25, 2020",
		href: "https://www.tomahawknation.com/florida-state-football-fsu-noles/2020/3/25/21189326/whiteboard-wednesday-mike-norvell-run-pass-option-fsu-rpo-football-florida-state"
	},
	tnScheme: {
		title: "Breaking down Norvell's offense",
		site: "Tomahawk Nation",
		date: "Mar 11, 2020",
		href: "https://www.tomahawknation.com/florida-state-football-fsu-noles/2020/3/11/21167330/florida-state-football-scheme-film-review-norvell-memphis"
	},
	fsh: {
		title: "Mike Norvell's TE-inclusive spread offense",
		site: "Football Study Hall",
		date: "Jul 13, 2018",
		href: "https://www.footballstudyhall.com/2018/7/13/17568406/mike-norvells-te-inclusive-spread-offense-memphis-tigers-rpo"
	},
	usaRun: {
		title: "Plays from the Memphis running game",
		site: "USA Football",
		date: "2018",
		href: "https://blogs.usafootball.com/blog/5717/consider-using-these-plays-from-the-university-of-memphis-running-game"
	},
	usaPass: {
		title: "Plays from the Memphis passing game",
		site: "USA Football",
		date: "Mar 2, 2018",
		href: "https://blogs.usafootball.com/blog/5691/consider-using-these-plays-from-the-university-of-memphis-passing-game"
	},
	athletic: {
		title: "A pro-style offense that plays fast",
		site: "The Athletic",
		date: "Dec 23, 2019",
		href: "https://www.nytimes.com/athletic/1481295/2019/12/23/florida-state-in-depth-look-at-mike-norvells-offense/"
	},
	tnTriple: {
		title: "FSU's offense and the evolution of the spread",
		site: "Tomahawk Nation",
		date: "Oct 7, 2020",
		href: "https://www.tomahawknation.com/florida-state-football-fsu-seminoles/2020/10/7/21503592/fsu-offense-evolve-mike-norvell-cfb-dillingham-cam-newton-oregon-travis-spread"
	},
	tnTravis: {
		title: "How Norvell created a scheme around Jordan Travis",
		site: "Tomahawk Nation",
		date: "Feb 24, 2021",
		href: "https://www.tomahawknation.com/florida-state-football-fsu-seminoles/2021/2/24/22298410/mike-norvell-scheme-jordan-travis-midline-spread-triple-option-analysis-film-veer-scheme-playbook"
	},
	bc: {
		title: "Opponent Q&A: Florida State",
		site: "BC Interruption",
		date: "Nov 18, 2021",
		href: "https://www.bcinterruption.com/2021/11/18/22788820/boston-college-eagles-football-opponent-q-a-florida-state-seminoles-preview"
	},
	tnCounter: {
		title: "How FSU sparked its running game vs. LSU",
		site: "Tomahawk Nation",
		date: "Sep 6, 2023",
		href: "https://www.tomahawknation.com/florida-state-football-fsu-seminoles-college-cfb-acc-norvell-team-roster-schedule-game/2023/9/6/23860687/whiteboard-video-film-review-analysis-rushing-attack-counter-lsu-tigers"
	},
	oz: {
		title: "Is Florida State's new offense sustainable?",
		site: "The Outside Zone",
		date: "2020",
		href: "https://theoutsidezone.substack.com/p/is-florida-states-new-offense-sustainable"
	},
	tnUnbal: {
		title: "How Norvell uses unbalanced formations",
		site: "Tomahawk Nation",
		date: "Apr 21, 2021",
		href: "https://www.tomahawknation.com/florida-state-football-fsu-seminoles/2021/4/21/22392863/whiteboard-wednesday-mike-norvell-unbalanced-formations-analysis-film-scout-offense-scheme-sets"
	}
};
var STALK = {
	X: [
		[
			0,
			7,
			-.8
		],
		[
			1,
			7.2,
			4.2
		],
		[
			1.5,
			"CBb",
			.1,
			-1.15
		]
	],
	CBb: [
		[
			0,
			7,
			6.5
		],
		[
			.9,
			7.3,
			7.4
		],
		[
			1.6,
			7.6,
			6.6
		],
		[
			3.6,
			9,
			6.4
		]
	],
	Z: [
		[
			0,
			46,
			-.8
		],
		[
			.9,
			46.1,
			3
		],
		[
			1.4,
			"CBf",
			.1,
			-1.15
		]
	],
	CBf: [
		[
			0,
			46,
			6.5
		],
		[
			.8,
			46.2,
			6
		],
		[
			1.4,
			45.8,
			5.2
		],
		[
			3.6,
			45.2,
			5.2
		]
	]
};
var BUBBLE_DECOY = {
	NB: [
		[
			0,
			31,
			4
		],
		[
			.5,
			32.2,
			3.4
		],
		[
			1.1,
			35,
			2.4
		],
		[
			1.7,
			37.2,
			1.9
		],
		[
			2.5,
			35,
			4.4
		],
		[
			3.6,
			30.5,
			7.4
		]
	],
	Y: [
		[
			0,
			35,
			-1
		],
		[
			.4,
			36.2,
			-2
		],
		[
			.9,
			38.2,
			-1.9
		],
		[
			1.4,
			39.6,
			-.8
		],
		[
			2,
			40.2,
			.6
		],
		[
			3.6,
			40.4,
			1
		]
	]
};
var BUBBLE_THROW = {
	NB: [
		[
			0,
			31,
			4
		],
		[
			.5,
			29.8,
			3
		],
		[
			1,
			28.4,
			2.2
		],
		[
			1.5,
			28.6,
			2.6
		],
		[
			2.2,
			34,
			4.4
		],
		[
			3.2,
			"Y",
			-1.2,
			.2
		]
	],
	Y: [
		[
			0,
			35,
			-1
		],
		[
			.4,
			36.2,
			-2
		],
		[
			.9,
			37.8,
			-2
		],
		[
			1.15,
			38.4,
			-1.7
		],
		[
			1.5,
			39.5,
			-.6
		],
		[
			2,
			40.4,
			2.4
		],
		[
			2.5,
			41,
			5.8
		],
		[
			3,
			41.3,
			8
		],
		[
			3.6,
			41.4,
			8.7
		]
	],
	QB: [
		[
			0,
			20,
			-4
		],
		[
			.25,
			20,
			-4.3
		],
		[
			.75,
			20,
			-4.3
		],
		[
			.95,
			20.2,
			-4.4
		],
		[
			1.4,
			20.2,
			-4.4
		]
	],
	RB: [
		[
			0,
			20,
			-6.8
		],
		[
			.55,
			20.4,
			-4.6
		],
		[
			.75,
			20.6,
			-3.9
		],
		[
			1.2,
			20.85,
			-1.4
		],
		[
			1.55,
			20.8,
			.6
		],
		[
			2.2,
			20.8,
			2
		],
		[
			3.6,
			20.8,
			2.2
		]
	],
	FS: [
		[
			0,
			25,
			12.5
		],
		[
			.8,
			26,
			12.2
		],
		[
			1.6,
			31,
			11
		],
		[
			2.5,
			37.4,
			9.8
		],
		[
			3,
			"Y",
			.3,
			1.2
		]
	],
	CBf: [
		[
			0,
			46,
			6.5
		],
		[
			.8,
			46.2,
			6
		],
		[
			1.4,
			45.8,
			5.2
		],
		[
			2.4,
			45,
			5.4
		],
		[
			3.6,
			44,
			7
		]
	]
};
var BALL_GIVE_PISTOL = [
	[
		"a",
		"C",
		"QB",
		0,
		.25
	],
	[
		"h",
		"QB",
		.25,
		.72
	],
	[
		"h",
		"RB",
		.72,
		99
	]
];
var BALL_BUBBLE_PISTOL = [
	[
		"a",
		"C",
		"QB",
		0,
		.25
	],
	[
		"h",
		"QB",
		.25,
		.95
	],
	[
		"a",
		"QB",
		"Y",
		.95,
		1.2
	],
	[
		"h",
		"Y",
		1.2,
		99
	]
];
function rush(s) {
	return {
		DEb: [
			[
				s,
				15.4,
				1
			],
			[
				s + .5,
				15.2,
				-.6
			],
			[
				s + 1.2,
				15.6,
				-2.8
			],
			[
				s + 2,
				16.6,
				-4.4
			],
			[
				s + 2.8,
				17.4,
				-5.2
			]
		],
		LT: [[
			s,
			16.8,
			-1
		], [
			s + .4,
			"DEb",
			.85,
			-.85
		]],
		DTl: [
			[
				s,
				19,
				.9
			],
			[
				s + .5,
				18.9,
				0
			],
			[
				s + 1.4,
				18.9,
				-1.2
			],
			[
				s + 2.4,
				19,
				-2
			]
		],
		LG: [[
			s,
			18.4,
			-.9
		], [
			s + .35,
			"DTl",
			0,
			-1.15
		]],
		C: [
			[
				s,
				20,
				-.7
			],
			[
				s + .5,
				20.1,
				-1.6
			],
			[
				s + 2,
				20.1,
				-2.2
			]
		],
		DTr: [
			[
				s,
				22.4,
				.9
			],
			[
				s + .5,
				22.3,
				0
			],
			[
				s + 1.4,
				22,
				-1.2
			],
			[
				s + 2.4,
				21.8,
				-2
			]
		],
		RG: [[
			s,
			21.6,
			-.9
		], [
			s + .35,
			"DTr",
			-.1,
			-1.15
		]],
		RT: [
			[
				s,
				23.2,
				-1
			],
			[
				s + .5,
				23.3,
				-2
			],
			[
				s + 2,
				23.2,
				-2.8
			]
		]
	};
}
var indyBase = {
	C: [[
		0,
		20,
		-.7
	], [
		.45,
		"DTl",
		.9,
		-1
	]],
	LG: [
		[
			0,
			18.4,
			-.9
		],
		[
			.45,
			"DTl",
			-.95,
			-.95
		],
		[
			.9,
			"DTl",
			-1.25,
			.2
		],
		[
			1.4,
			"W",
			-.4,
			-1.15
		]
	],
	LT: [[
		0,
		16.8,
		-1
	], [
		.45,
		"DEb",
		1,
		-.8
	]],
	RG: [[
		0,
		21.6,
		-.9
	], [
		.4,
		"DTr",
		-.5,
		-1.05
	]],
	RT: [
		[
			0,
			23.2,
			-1
		],
		[
			.5,
			24,
			.6
		],
		[
			1.2,
			"M",
			1,
			-.8
		]
	],
	H: [[
		0,
		24.7,
		-1.9
	], [
		.45,
		"DEf",
		-.7,
		-.95
	]],
	DEb: [
		[
			0,
			15.4,
			1
		],
		[
			.5,
			15.4,
			.4
		],
		[
			1.5,
			15.6,
			-.3
		],
		[
			3.6,
			16.4,
			.4
		]
	],
	DTl: [
		[
			0,
			19,
			.9
		],
		[
			.5,
			18.8,
			1.3
		],
		[
			1.6,
			18.4,
			1.9
		],
		[
			3.6,
			18.3,
			2.1
		]
	],
	DTr: [
		[
			0,
			22.6,
			.9
		],
		[
			.5,
			22.4,
			1.3
		],
		[
			1.5,
			22.6,
			1.8
		],
		[
			3.6,
			22.7,
			1.9
		]
	],
	DEf: [
		[
			0,
			26,
			1
		],
		[
			.5,
			25.6,
			.6
		],
		[
			1.5,
			25.4,
			.4
		],
		[
			3.6,
			25,
			1.2
		]
	],
	W: [
		[
			0,
			17.6,
			4.6
		],
		[
			.6,
			18,
			4.2
		],
		[
			1.4,
			18.2,
			4
		],
		[
			2.4,
			18.6,
			4.4
		],
		[
			3.6,
			19.8,
			7.2
		]
	],
	M: [
		[
			0,
			22.6,
			4.8
		],
		[
			.6,
			22.5,
			4
		],
		[
			1.2,
			22.4,
			3.6
		],
		[
			2.4,
			22.6,
			3.8
		],
		[
			3.6,
			23.2,
			5.4
		]
	],
	...STALK,
	SS: [
		[
			0,
			12,
			8
		],
		[
			.9,
			13,
			7.2
		],
		[
			2,
			16.4,
			7.6
		],
		[
			3.6,
			19,
			9.6
		]
	],
	QB: [
		[
			0,
			20,
			-4
		],
		[
			.25,
			20,
			-4.3
		],
		[
			.75,
			20,
			-4.3
		],
		[
			1.3,
			19.4,
			-4.9
		]
	],
	RB: [
		[
			0,
			20,
			-6.8
		],
		[
			.55,
			20.4,
			-4.6
		],
		[
			.75,
			20.6,
			-3.9
		],
		[
			1.2,
			20.85,
			-1.4
		],
		[
			1.55,
			20.8,
			.9
		],
		[
			1.95,
			21,
			4
		],
		[
			2.45,
			21.5,
			7.6
		],
		[
			2.85,
			21.9,
			9.3
		],
		[
			3.2,
			22,
			9.8
		]
	],
	FS: [
		[
			0,
			25,
			12.5
		],
		[
			.8,
			24.6,
			12
		],
		[
			1.8,
			23.6,
			11
		],
		[
			2.85,
			"RB",
			.7,
			1
		]
	],
	...BUBBLE_DECOY
};
var INDY = {
	key: "indy",
	name: "Indy: inside zone RPO with a bubble",
	short: "Indy RPO",
	family: "RPO",
	los: 35,
	dur: 3.6,
	formation: "Pistol, H-back on the wing, two receivers to the field (11 personnel)",
	defense: "4-2-5, single-high Cover 3, nickel apexed over the two-receiver side",
	readKey: "The nickel (NB), the apex defender between the H-back and the slot. He is the 7th box defender if he plays the run.",
	attribution: "Norvell-specific. \"Indy\" is Norvell's name for inside zone, and Tomahawk Nation broke down this exact Pistol-wing RPO from his film. Inside zone RPOs are common across football; the H-wing version is his.",
	assign: [
		{
			title: "QB",
			detail: "Open perpendicular to the line, ride the RB, eyes on the nickel. Give unless the nickel steps into the box."
		},
		{
			title: "RB",
			detail: "Aim at the playside A gap and read the 3-technique's block: bang it, bend it or bounce it."
		},
		{
			title: "Offensive line",
			detail: "Zone right. C and LG double the 1-technique, LG climbs to the W. RG takes the 3-technique, RT climbs to the M, LT cuts off the backside end."
		},
		{
			title: "H-back",
			detail: "From the wing, seal the field end. He is the 6th blocker that makes it six on six."
		},
		{
			title: "Y (slot)",
			detail: "Bubble: gain depth, then catch the ball going downhill."
		},
		{
			title: "X and Z",
			detail: "Stalk-block the corners so the bubble has room."
		}
	],
	points: [
		"The line blocks run on every snap. Linemen climbing is legal on the bubble because the pass is caught behind the line.",
		"The decision is made at the mesh, not after. A late pull gets the QB hit.",
		"If the nickel walks into the box before the snap, it is seven on six and the bubble is the call.",
		"The H-back gives the run a lead blocker and adds an extra gap the defense has to fit."
	],
	why: "This is the engine of his run game. The bubble handles the nickel without anyone blocking him, so the QB doesn't have to be a runner for the run game to work. Tomahawk Nation's film notes say Norvell tags a bubble even on straight runs to keep that defender honest.",
	whyStats: [
		"Memphis 2018 ran for 279.9 yards a game (4th in FBS) while QB Brady White had −43 rushing yards (The Athletic).",
		"His offenses ranked #11 in rush EPA in 2018 (Memphis) and #7 in 2022 (FSU), our CFBD data.",
		"A&M's line already grades #36 in adj line yards, so a six-on-six inside zone suits what A&M has."
	],
	srcs: [
		S.tnRun,
		S.tnScheme,
		S.athletic
	],
	base: indyBase,
	scns: [{
		key: "give",
		label: "NB stays wide: give",
		read: ["NB"],
		result: "Handoff. An inside zone gain of about 9 yards (illustrative).",
		over: {},
		ball: BALL_GIVE_PISTOL,
		notes: [
			[0, "Snap. Six blockers for six box defenders; the nickel is left unblocked on purpose."],
			[.3, "The QB rides the mesh with his eyes on the nickel."],
			[.65, "The nickel widens with the bubble, so the box is six on six: hand it off."],
			[1.4, "The RB presses the A gap while RT and LG climb to the linebackers."],
			[2.3, "Only the free safety is left. He tackles about 9 yards downfield."]
		]
	}, {
		key: "bubble",
		label: "NB crashes: throw bubble",
		read: ["NB"],
		result: "Bubble. About 8 yards after the catch (illustrative).",
		over: BUBBLE_THROW,
		ball: BALL_BUBBLE_PISTOL,
		notes: [
			[0, "Snap. Same look, same blocking."],
			[.3, "The QB rides the mesh with his eyes on the nickel."],
			[.6, "The nickel triggers on the run fake, so he can't also cover the bubble."],
			[.95, "The QB pulls and throws the bubble while Z stalks the corner."],
			[1.6, "Y has two blockers' worth of grass; the safety comes from 25 yards inside."]
		]
	}]
};
var triBase = {
	X: STALK.X,
	CBb: STALK.CBb,
	Z: STALK.Z,
	CBf: STALK.CBf,
	H: [[
		0,
		15.2,
		-1
	], [
		.45,
		"DEb",
		.5,
		-1.05
	]],
	DEb: [
		[
			0,
			13.8,
			1
		],
		[
			.5,
			14.2,
			.8
		],
		[
			1.5,
			14.6,
			1
		],
		[
			3.6,
			14.6,
			1.4
		]
	],
	LT: [
		[
			0,
			16.8,
			-1
		],
		[
			.4,
			16,
			.4
		],
		[
			1,
			"W",
			-.1,
			-1.15
		]
	],
	W: [
		[
			0,
			17,
			4.6
		],
		[
			.6,
			16.4,
			4
		],
		[
			1.2,
			16.2,
			3.4
		],
		[
			2.4,
			16.6,
			3.8
		],
		[
			3.6,
			17.6,
			6.4
		]
	],
	DTl: [
		[
			0,
			17.6,
			.9
		],
		[
			.5,
			17.4,
			1.3
		],
		[
			1.6,
			17,
			1.8
		],
		[
			3.6,
			16.9,
			1.9
		]
	],
	LG: [[
		0,
		18.4,
		-.9
	], [
		.4,
		"DTl",
		-.35,
		-1.1
	]],
	DTr: [
		[
			0,
			20.9,
			.9
		],
		[
			.5,
			20.7,
			1.3
		],
		[
			1.6,
			20.4,
			1.8
		],
		[
			3.6,
			20.4,
			2
		]
	],
	C: [[
		0,
		20,
		-.7
	], [
		.4,
		"DTr",
		-.45,
		-1.05
	]],
	RG: [
		[
			0,
			21.6,
			-.9
		],
		[
			.45,
			22,
			.8
		],
		[
			1,
			"M",
			.4,
			-1.15
		]
	],
	M: [
		[
			0,
			21.6,
			4.8
		],
		[
			.6,
			21.4,
			4
		],
		[
			1.2,
			21.2,
			3.6
		],
		[
			2.4,
			21,
			3.8
		],
		[
			3.6,
			20.4,
			6
		]
	],
	RT: [
		[
			0,
			23.2,
			-1
		],
		[
			.5,
			22.5,
			-1.6
		],
		[
			2,
			22.3,
			-1.8
		]
	],
	DEf: [
		[
			0,
			24.6,
			1
		],
		[
			.5,
			24.2,
			-.4
		],
		[
			1,
			23.6,
			-2
		],
		[
			1.6,
			23.2,
			-2.8
		],
		[
			2.4,
			23,
			-3.2
		],
		[
			3.6,
			23.3,
			-2.9
		]
	],
	QB: [
		[
			0,
			20,
			-5
		],
		[
			.25,
			20,
			-5.3
		],
		[
			.7,
			20,
			-5.3
		],
		[
			1.3,
			20.6,
			-5.6
		]
	],
	RB: [
		[
			0,
			21.4,
			-5
		],
		[
			.3,
			21,
			-4.7
		],
		[
			.7,
			19.8,
			-4.3
		],
		[
			1.15,
			18.9,
			-2
		],
		[
			1.55,
			18.6,
			.3
		],
		[
			2,
			18.7,
			3.6
		],
		[
			2.5,
			18.4,
			7.2
		],
		[
			2.9,
			18.1,
			9
		],
		[
			3.3,
			18,
			9.5
		]
	],
	FS: [
		[
			0,
			25,
			12.5
		],
		[
			.8,
			24,
			12
		],
		[
			1.8,
			21,
			10.8
		],
		[
			2.9,
			"RB",
			.8,
			1
		]
	],
	SS: [
		[
			0,
			11.5,
			7.5
		],
		[
			1,
			13,
			7
		],
		[
			2,
			15.4,
			7.4
		],
		[
			2.9,
			"RB",
			-1.1,
			.3
		]
	],
	...BUBBLE_DECOY
};
var DE_CRASH = [
	[
		0,
		24.6,
		1
	],
	[
		.4,
		24.4,
		-.2
	],
	[
		.8,
		23.4,
		-2.6
	],
	[
		1.2,
		21.9,
		-3.8
	],
	[
		1.6,
		22,
		-3.6
	],
	[
		2.4,
		24.4,
		-2.4
	],
	[
		3.6,
		25.8,
		.5
	]
];
var RB_FAKE_TRI = [
	[
		0,
		21.4,
		-5
	],
	[
		.3,
		21,
		-4.7
	],
	[
		.7,
		19.8,
		-4.3
	],
	[
		1.15,
		18.9,
		-2
	],
	[
		1.55,
		18.6,
		.3
	],
	[
		2,
		18.6,
		1.4
	],
	[
		3.6,
		18.6,
		1.6
	]
];
var TRIPLE = {
	key: "triple",
	name: "Zone-read triple: zone read with a bubble",
	short: "Read triple",
	family: "Option",
	los: 35,
	dur: 3.6,
	formation: "Shotgun 2x2, tight end attached to the boundary, RB offset to the field",
	defense: "4-2-5, single-high Cover 3",
	readKey: "Two reads. First the unblocked field DE (give or keep), then the nickel (keep or throw the bubble).",
	attribution: "A generic spread-option concept that Norvell's FSU staff built the 2020 offense around once Jordan Travis took over. Tomahawk Nation called it the zone-read triple and listed it among his most-called plays that year.",
	assign: [
		{
			title: "QB",
			detail: "Read the field DE at the mesh. If he crashes, pull and read the nickel: keep if he widens, throw the bubble if he comes."
		},
		{
			title: "RB",
			detail: "Inside zone path to the left; on a give, find the cutback behind the reach blocks."
		},
		{
			title: "Offensive line",
			detail: "Zone left. Leave the field DE unblocked; RT hinges to protect the B gap; C and LG reach the tackles; LT and RG climb to the linebackers."
		},
		{
			title: "Tight end",
			detail: "Reach the boundary end."
		},
		{
			title: "Y (slot)",
			detail: "Bubble to the field: the third option."
		},
		{
			title: "X and Z",
			detail: "Stalk the corners."
		}
	],
	points: [
		"Two defenders are left unblocked and both are read, so the line gets extra hats on the inside.",
		"The QB must ride the mesh long enough to make the DE commit.",
		"On a keep, the QB attacks the outside shoulder of the nickel to make him choose.",
		"FSU often dressed straight runs like this, so the defense has to defend all three options every time."
	],
	why: "Option football takes defenders out of the play without blocking them. That mattered at FSU in 2020, when the line was the weak spot, and Travis was a run threat. Tomahawk Nation's film notes say Norvell kept the same plays for Travis and changed the reads and checks.",
	whyStats: ["FSU 2020 ranked #2 in rush EPA but #122 in pass EPA (our CFBD data): the option run game carried that offense.", "Norvell's offenses ranked top 25 in adj explosiveness in 7 of the 12 seasons he called plays; the triple is built to hit big plays on the perimeter."],
	srcs: [
		S.tnTriple,
		S.tnTravis,
		S.oz
	],
	base: triBase,
	scns: [
		{
			key: "give",
			label: "DE sits: give",
			read: ["DEf"],
			result: "Handoff. A cutback gain of about 9 yards (illustrative).",
			over: {},
			ball: [
				[
					"a",
					"C",
					"QB",
					0,
					.25
				],
				[
					"h",
					"QB",
					.25,
					.68
				],
				[
					"h",
					"RB",
					.68,
					99
				]
			],
			notes: [
				[0, "Snap. The line zones left and leaves the field DE unblocked as the first read."],
				[.35, "The QB reads the DE at the mesh."],
				[.6, "The DE sits and plays the QB: hand it off."],
				[1.4, "The RB cuts into the A gap behind the reach blocks."],
				[2.5, "The safeties fill about 9 yards downfield."]
			]
		},
		{
			key: "keep",
			label: "DE crashes, NB widens: keep",
			read: ["DEf", "NB"],
			result: "QB keep in the alley. About 10 yards (illustrative).",
			over: {
				DEf: DE_CRASH,
				RB: RB_FAKE_TRI,
				QB: [
					[
						0,
						20,
						-5
					],
					[
						.25,
						20,
						-5.3
					],
					[
						.7,
						20,
						-5.3
					],
					[
						1.1,
						21.2,
						-5.5
					],
					[
						1.5,
						23.6,
						-4.8
					],
					[
						1.9,
						25.8,
						-2.6
					],
					[
						2.4,
						27.4,
						1.2
					],
					[
						2.9,
						28.2,
						5
					],
					[
						3.3,
						28.5,
						7
					]
				],
				NB: [
					[
						0,
						31,
						4
					],
					[
						.5,
						32.2,
						3.4
					],
					[
						1.1,
						34.8,
						2.6
					],
					[
						1.6,
						35.8,
						2.2
					],
					[
						2.2,
						32.6,
						3.4
					],
					[
						2.9,
						"QB",
						1.2,
						.5
					]
				],
				FS: [
					[
						0,
						25,
						12.5
					],
					[
						.8,
						25.4,
						11.6
					],
					[
						1.8,
						27,
						9
					],
					[
						2.9,
						"QB",
						-.2,
						1.3
					]
				],
				M: [
					[
						0,
						21.6,
						4.8
					],
					[
						.6,
						21.4,
						4
					],
					[
						1.2,
						21.2,
						3.6
					],
					[
						2,
						22.4,
						3.6
					],
					[
						3,
						25,
						4.6
					]
				],
				SS: [
					[
						0,
						11.5,
						7.5
					],
					[
						1,
						13,
						7
					],
					[
						2,
						15.4,
						7.4
					],
					[
						3.6,
						17,
						8
					]
				]
			},
			ball: [[
				"a",
				"C",
				"QB",
				0,
				.25
			], [
				"h",
				"QB",
				.25,
				99
			]],
			notes: [
				[0, "Snap. Same zone-left look."],
				[.5, "The DE crashes down the line after the RB: the QB pulls."],
				[1.1, "Second read is the nickel. He widens with the bubble, so the QB keeps."],
				[1.9, "The QB turns up in the alley between the DE and the nickel."],
				[2.7, "The nickel and free safety rally about 10 yards downfield."]
			]
		},
		{
			key: "throw",
			label: "DE crashes, NB attacks: bubble",
			read: ["DEf", "NB"],
			result: "Bubble. About 9 yards after the catch (illustrative).",
			over: {
				DEf: DE_CRASH,
				RB: RB_FAKE_TRI,
				QB: [
					[
						0,
						20,
						-5
					],
					[
						.25,
						20,
						-5.3
					],
					[
						.7,
						20,
						-5.3
					],
					[
						1.05,
						21,
						-5.5
					],
					[
						1.25,
						21.3,
						-5.5
					],
					[
						1.8,
						21.4,
						-5.3
					]
				],
				NB: [
					[
						0,
						31,
						4
					],
					[
						.5,
						30,
						2.8
					],
					[
						1,
						28,
						.8
					],
					[
						1.4,
						26.6,
						-1.2
					],
					[
						2,
						30,
						1
					],
					[
						3.6,
						36.5,
						6.5
					]
				],
				Y: [
					[
						0,
						35,
						-1
					],
					[
						.4,
						36.2,
						-2
					],
					[
						.9,
						37.8,
						-2
					],
					[
						1.35,
						38.6,
						-1.6
					],
					[
						1.7,
						39.6,
						-.4
					],
					[
						2.2,
						40.4,
						2.6
					],
					[
						2.7,
						41,
						5.8
					],
					[
						3.1,
						41.3,
						8.2
					],
					[
						3.6,
						41.4,
						8.9
					]
				],
				FS: [
					[
						0,
						25,
						12.5
					],
					[
						.8,
						26,
						12.2
					],
					[
						1.6,
						31,
						11
					],
					[
						2.5,
						37.4,
						10
					],
					[
						3.1,
						"Y",
						.3,
						1.2
					]
				],
				CBf: BUBBLE_THROW.CBf,
				SS: [
					[
						0,
						11.5,
						7.5
					],
					[
						1,
						13,
						7
					],
					[
						2,
						15.4,
						7.4
					],
					[
						3.6,
						17,
						8
					]
				]
			},
			ball: [
				[
					"a",
					"C",
					"QB",
					0,
					.25
				],
				[
					"h",
					"QB",
					.25,
					1.1
				],
				[
					"a",
					"QB",
					"Y",
					1.1,
					1.4
				],
				[
					"h",
					"Y",
					1.4,
					99
				]
			],
			notes: [
				[0, "Snap. Same zone-left look."],
				[.5, "The DE crashes: the QB pulls."],
				[.9, "Second read: the nickel attacks the QB, which leaves the bubble uncovered."],
				[1.1, "The QB throws the bubble before the nickel arrives."],
				[1.8, "Y runs behind Z's stalk block while the free safety chases from depth."]
			]
		}
	]
};
var splitBase = {
	...indyBase,
	H: [
		[
			0,
			24.7,
			-1.9
		],
		[
			.35,
			22.8,
			-2.6
		],
		[
			.75,
			19.4,
			-2.8
		],
		[
			1.1,
			17,
			-1.8
		],
		[
			1.3,
			"DEb",
			.9,
			-.75
		]
	],
	DEb: [
		[
			0,
			15.4,
			1
		],
		[
			.5,
			15.6,
			.3
		],
		[
			1.1,
			16,
			-.5
		],
		[
			1.6,
			15.6,
			-.4
		],
		[
			3.6,
			15.2,
			.2
		]
	],
	LT: [
		[
			0,
			16.8,
			-1
		],
		[
			.45,
			16.9,
			.8
		],
		[
			1.1,
			"W",
			.1,
			-1.15
		]
	],
	W: [
		[
			0,
			17.6,
			4.6
		],
		[
			.6,
			17.4,
			4
		],
		[
			1.3,
			17.2,
			3.5
		],
		[
			2.4,
			17.4,
			3.8
		],
		[
			3.6,
			18.6,
			6.4
		]
	],
	LG: [[
		0,
		18.4,
		-.9
	], [
		.4,
		"DTl",
		.55,
		-1
	]],
	DTl: [
		[
			0,
			19,
			.9
		],
		[
			.5,
			18.7,
			1.2
		],
		[
			1.5,
			18,
			1.6
		],
		[
			3.6,
			17.8,
			1.8
		]
	],
	C: [
		[
			0,
			20,
			-.7
		],
		[
			.45,
			20.7,
			.9
		],
		[
			1.1,
			"M",
			-.55,
			-1.1
		]
	],
	M: [
		[
			0,
			22.6,
			4.8
		],
		[
			.6,
			22.6,
			4
		],
		[
			1.3,
			22.4,
			3.6
		],
		[
			2.4,
			22.2,
			3.9
		],
		[
			3.6,
			21.4,
			6.4
		]
	],
	DTr: [
		[
			0,
			22.6,
			.9
		],
		[
			.5,
			22.5,
			1.3
		],
		[
			1.5,
			22.8,
			1.6
		],
		[
			3.6,
			22.9,
			1.8
		]
	],
	RG: [[
		0,
		21.6,
		-.9
	], [
		.4,
		"DTr",
		-.5,
		-1.05
	]],
	RT: [[
		0,
		23.2,
		-1
	], [
		.4,
		"DEf",
		-.6,
		-1
	]],
	DEf: [
		[
			0,
			26,
			1
		],
		[
			.5,
			25.7,
			.6
		],
		[
			1.5,
			25.4,
			.5
		],
		[
			3.6,
			24.8,
			1.4
		]
	],
	RB: [
		[
			0,
			20,
			-6.8
		],
		[
			.55,
			20.4,
			-4.6
		],
		[
			.75,
			20.6,
			-3.9
		],
		[
			1.15,
			21.1,
			-1.8
		],
		[
			1.5,
			20.6,
			.5
		],
		[
			1.9,
			20,
			3.6
		],
		[
			2.4,
			19.6,
			7.4
		],
		[
			2.8,
			19.4,
			9.4
		],
		[
			3.2,
			19.3,
			9.9
		]
	],
	FS: [
		[
			0,
			25,
			12.5
		],
		[
			.8,
			24.4,
			12
		],
		[
			1.8,
			22,
			11
		],
		[
			2.8,
			"RB",
			.8,
			.9
		]
	],
	SS: [
		[
			0,
			12,
			8
		],
		[
			.9,
			13.2,
			7.2
		],
		[
			2,
			16,
			7.8
		],
		[
			2.8,
			"RB",
			-1.1,
			.4
		]
	]
};
var SPLIT = {
	key: "split",
	name: "Split zone with a bubble tag",
	short: "Split zone",
	family: "Run / RPO",
	los: 35,
	dur: 3.6,
	formation: "Pistol, H-back on the wing, two receivers to the field",
	defense: "4-2-5, single-high Cover 3",
	readKey: "The nickel, the playside contain player. On the line or in the box, throw the bubble; outside the box, hand off.",
	attribution: "Norvell-specific usage of a common concept. USA Football's breakdown of Memphis film shows split zone paired with a playside bubble and the QB reading the contain player; BC Interruption's 2021 FSU scout lists split zone as a staple and describes the fake-split-zone throw to the tight end.",
	assign: [
		{
			title: "QB",
			detail: "Read the nickel at the mesh: out of the box, give; in the box, throw the bubble."
		},
		{
			title: "RB",
			detail: "Press the playside A gap, then cut back off the H-back's kick-out."
		},
		{
			title: "Offensive line",
			detail: "Zone right. RT on the field end, RG on the 3-technique, LG reaches the 1-technique, C and LT climb to the linebackers. The backside end is left for the H."
		},
		{
			title: "H-back",
			detail: "Sift across the formation behind the line and kick out the backside end."
		},
		{
			title: "Y (slot)",
			detail: "Bubble to the field."
		},
		{
			title: "X and Z",
			detail: "Stalk the corners. On the play-action version X runs off the boundary corner."
		}
	],
	points: [
		"The H's sift creates a cutback lane on the backside, which is where most split-zone yards come from.",
		"The H must stay tight to the line so he doesn't cross the RB's path at the mesh.",
		"Run it until the backside safety starts firing at the H, then call the play-action leak off the same look."
	],
	why: "Split zone gives the run a lead blocker without a fullback and attacks a defense in two directions at once. BC Interruption's scouting of the 2021 offense noted that FSU would run split zone three times and then fake it and throw to the tight end. The same report said the offense needed explosive plays to score rather than long drives.",
	whyStats: ["FSU 2021 ranked #16 in adj explosiveness but #67 in adj success rate (our ridge model), which matches that scouting report.", "His success rate has been top 20 only 3 times in 12 called seasons. Constraint plays like the H leak are how he manufactures chunk gains instead."],
	srcs: [
		S.usaRun,
		S.bc,
		S.tnScheme
	],
	base: splitBase,
	scns: [
		{
			key: "give",
			label: "NB outside the box: give",
			read: ["NB"],
			result: "Handoff. A cutback gain of about 9 yards (illustrative).",
			over: {},
			ball: BALL_GIVE_PISTOL,
			notes: [
				[0, "Snap. The line zones right while the H comes back across the formation."],
				[.4, "The QB reads the nickel while the H sifts behind the line."],
				[.7, "The nickel stays outside the box: hand it off."],
				[1.3, "The H kicks out the backside end, which opens the cutback lane."],
				[1.9, "The RB cuts back off the center's climb; LT walls off the W."],
				[2.6, "The safeties rally about 9 yards downfield."]
			]
		},
		{
			key: "bubble",
			label: "NB in the box: bubble",
			read: ["NB"],
			result: "Bubble. About 8 yards after the catch (illustrative).",
			over: { ...BUBBLE_THROW },
			ball: BALL_BUBBLE_PISTOL,
			notes: [
				[0, "Snap. Same split-zone look."],
				[.35, "The QB reads the nickel."],
				[.6, "The nickel fits the run, which leaves Y alone outside."],
				[.95, "The QB pulls and throws the bubble."],
				[1.6, "Y runs behind Z's block; the free safety chases from the middle."]
			]
		},
		{
			key: "leak",
			label: "Called: PA H leak",
			read: ["SS"],
			result: "Play-action to the H in the boundary flat. About 11 yards (illustrative).",
			over: {
				H: [
					[
						0,
						24.7,
						-1.9
					],
					[
						.35,
						22.8,
						-2.6
					],
					[
						.75,
						19.4,
						-2.8
					],
					[
						1.05,
						17.2,
						-2.4
					],
					[
						1.4,
						15,
						-1.2
					],
					[
						1.8,
						13.2,
						1.4
					],
					[
						2.2,
						12.4,
						4.4
					],
					[
						2.7,
						12,
						8
					],
					[
						3.2,
						11.8,
						11
					]
				],
				DEb: [
					[
						0,
						15.4,
						1
					],
					[
						.5,
						15.6,
						.3
					],
					[
						1,
						16.2,
						-.6
					],
					[
						1.4,
						17,
						-1.8
					],
					[
						1.9,
						18,
						-3
					],
					[
						2.5,
						18.6,
						-3.6
					]
				],
				SS: [
					[
						0,
						12,
						8
					],
					[
						.6,
						13.4,
						6.6
					],
					[
						1.1,
						15,
						5.2
					],
					[
						1.6,
						15.6,
						4.6
					],
					[
						2.2,
						15,
						5.2
					],
					[
						2.95,
						"H",
						1.2,
						-.6
					]
				],
				X: [
					[
						0,
						7,
						-.8
					],
					[
						1,
						7.3,
						5
					],
					[
						2,
						7.8,
						12
					],
					[
						3.2,
						8.2,
						20
					]
				],
				CBb: [
					[
						0,
						7,
						6.5
					],
					[
						.8,
						7.2,
						8
					],
					[
						2,
						7.6,
						14
					],
					[
						3.2,
						9.2,
						21.2
					]
				],
				QB: [
					[
						0,
						20,
						-4
					],
					[
						.25,
						20,
						-4.3
					],
					[
						.8,
						20,
						-4.3
					],
					[
						1.3,
						19.6,
						-5
					],
					[
						1.75,
						19.4,
						-5.2
					],
					[
						2.4,
						19.4,
						-5.2
					]
				],
				RB: [
					[
						0,
						20,
						-6.8
					],
					[
						.55,
						20.4,
						-4.6
					],
					[
						.75,
						20.6,
						-3.9
					],
					[
						1.15,
						20.4,
						-2.6
					],
					[
						1.6,
						"DEb",
						1,
						-.2
					]
				],
				W: [
					[
						0,
						17.6,
						4.6
					],
					[
						.6,
						17.4,
						3.8
					],
					[
						1.3,
						16.8,
						3
					],
					[
						2.4,
						16.4,
						3.4
					]
				],
				M: [
					[
						0,
						22.6,
						4.8
					],
					[
						.6,
						22.5,
						3.8
					],
					[
						1.3,
						21.8,
						3
					],
					[
						2.4,
						21.8,
						3.2
					]
				],
				FS: [
					[
						0,
						25,
						12.5
					],
					[
						.8,
						24.4,
						12
					],
					[
						1.8,
						20,
						11
					],
					[
						2.6,
						15,
						9.5
					],
					[
						3.3,
						"H",
						.6,
						1.2
					]
				]
			},
			ball: [
				[
					"a",
					"C",
					"QB",
					0,
					.25
				],
				[
					"h",
					"QB",
					.25,
					1.75
				],
				[
					"a",
					"QB",
					"H",
					1.75,
					2.15
				],
				[
					"h",
					"H",
					2.15,
					99
				]
			],
			notes: [
				[0, "A called play-action off the same split-zone look, not an in-play read."],
				[.35, "The H starts his sift exactly like the run."],
				[.8, "The boundary safety has seen the kick-out all game and triggers downhill."],
				[1.1, "The H slips the end instead of kicking him and leaks to the flat."],
				[1.75, "The QB throws behind the safety; X has run the corner off deep."],
				[2.4, "The H turns upfield and the free safety tackles from depth."]
			]
		}
	]
};
var counterBase = {
	X: STALK.X,
	CBb: STALK.CBb,
	Z: STALK.Z,
	CBf: STALK.CBf,
	DEb: [
		[
			0,
			14,
			1
		],
		[
			.5,
			14.3,
			.4
		],
		[
			1.2,
			14.8,
			-.4
		],
		[
			1.6,
			14.2,
			-.4
		],
		[
			3.6,
			13.4,
			.2
		]
	],
	RG: [
		[
			0,
			21.6,
			-.9
		],
		[
			.3,
			21.3,
			-1.8
		],
		[
			.7,
			19,
			-2
		],
		[
			1.05,
			16.6,
			-1.4
		],
		[
			1.3,
			"DEb",
			.8,
			-.7
		]
	],
	RT: [
		[
			0,
			23.2,
			-1
		],
		[
			.35,
			22.9,
			-2
		],
		[
			.8,
			20.4,
			-2.6
		],
		[
			1.25,
			17,
			-1.6
		],
		[
			1.6,
			16.3,
			.3
		],
		[
			1.9,
			"W",
			.3,
			-1.15
		]
	],
	W: [
		[
			0,
			16.6,
			4.6
		],
		[
			.6,
			16.9,
			4
		],
		[
			1.3,
			17.2,
			3.2
		],
		[
			1.9,
			17,
			2.8
		],
		[
			3.6,
			17.8,
			4.4
		]
	],
	DTl: [
		[
			0,
			17.7,
			.9
		],
		[
			.5,
			18,
			1
		],
		[
			1.5,
			18.5,
			1.4
		],
		[
			3.6,
			18.7,
			1.6
		]
	],
	LT: [[
		0,
		16.8,
		-1
	], [
		.4,
		"DTl",
		-.6,
		-.95
	]],
	LG: [
		[
			0,
			18.4,
			-.9
		],
		[
			.3,
			18.8,
			0
		],
		[
			.7,
			19.3,
			1.6
		],
		[
			1.2,
			"M",
			-.4,
			-1.15
		]
	],
	DTr: [
		[
			0,
			20.9,
			.9
		],
		[
			.5,
			21.1,
			1.2
		],
		[
			1.5,
			21.6,
			1.4
		],
		[
			3.6,
			21.7,
			1.5
		]
	],
	C: [[
		0,
		20,
		-.7
	], [
		.4,
		"DTr",
		-.9,
		-.7
	]],
	M: [
		[
			0,
			21.4,
			4.8
		],
		[
			.6,
			21,
			4.2
		],
		[
			1.2,
			20.2,
			3.6
		],
		[
			2,
			19,
			3.6
		],
		[
			3.6,
			19.4,
			6.6
		]
	],
	H: [
		[
			0,
			15.2,
			-1
		],
		[
			.5,
			15.4,
			.9
		],
		[
			1.1,
			14.8,
			3.6
		],
		[
			1.5,
			"SS",
			.6,
			-1.1
		]
	],
	SS: [
		[
			0,
			11.5,
			7.5
		],
		[
			.8,
			12.6,
			6.4
		],
		[
			1.5,
			13.6,
			5.4
		],
		[
			2.5,
			13.6,
			5.6
		],
		[
			3.6,
			14,
			7
		]
	],
	DEf: [
		[
			0,
			24.6,
			1
		],
		[
			.5,
			24.3,
			-.6
		],
		[
			1,
			23.6,
			-2.6
		],
		[
			1.6,
			23,
			-3.4
		],
		[
			2.4,
			22,
			-3
		],
		[
			3.6,
			20.5,
			-1.5
		]
	],
	QB: [
		[
			0,
			20,
			-5
		],
		[
			.25,
			20,
			-5.3
		],
		[
			.75,
			20.1,
			-5.3
		],
		[
			1.2,
			20.8,
			-5.6
		]
	],
	RB: [
		[
			0,
			21.4,
			-5
		],
		[
			.3,
			21.9,
			-5.1
		],
		[
			.55,
			20.8,
			-4.7
		],
		[
			.75,
			19.9,
			-4.4
		],
		[
			1.15,
			18.6,
			-3
		],
		[
			1.6,
			17,
			-1
		],
		[
			1.9,
			16.4,
			.6
		],
		[
			2.3,
			16,
			3.4
		],
		[
			2.8,
			15.6,
			7.4
		],
		[
			3.2,
			15.4,
			9.4
		],
		[
			3.5,
			15.3,
			9.9
		]
	],
	FS: [
		[
			0,
			25,
			12.5
		],
		[
			.8,
			23.5,
			12
		],
		[
			1.8,
			19,
			10.5
		],
		[
			3.2,
			"RB",
			.9,
			.9
		]
	],
	NB: [
		[
			0,
			31,
			4
		],
		[
			.6,
			31.4,
			4.4
		],
		[
			1.4,
			32.6,
			4.4
		],
		[
			3.6,
			30,
			6
		]
	],
	Y: [
		[
			0,
			35,
			-1
		],
		[
			1,
			34.2,
			2.6
		],
		[
			1.5,
			"NB",
			.2,
			-1.15
		]
	]
};
var COUNTER = {
	key: "counter",
	name: "GT counter read",
	short: "Counter read",
	family: "Gap run / option",
	los: 35,
	dur: 3.6,
	formation: "Shotgun 2x2, tight end attached to the boundary, RB offset to the field",
	defense: "4-2-5, single-high Cover 3",
	readKey: "The field DE. Both backside linemen pull away from him, so he is unblocked and read.",
	attribution: "Counter is Norvell's signature run family: Tomahawk Nation called it FSU's bread-and-butter run concept in 2023, with GT, GH and QB counter variations. The Outside Zone's 2020 film review describes FSU pulling the right guard and tackle while isolating and reading the defensive end. This read version is the 2020 Travis-era form.",
	assign: [
		{
			title: "QB",
			detail: "Mesh going left and read the field DE: if he sits, give; if he chases the pullers, pull it and run where he left."
		},
		{
			title: "RB",
			detail: "Counter step right, take the mesh going left, follow the pullers and cut off the RT's block."
		},
		{
			title: "Offensive line",
			detail: "Playside blocks down: LT on the 3-technique, C back on the 1-technique. LG climbs to the M. RG pulls and kicks out the end man; RT pulls and wraps through the hole for the W."
		},
		{
			title: "Tight end",
			detail: "Release inside the end and block the boundary safety."
		},
		{
			title: "Y and Z",
			detail: "Block the nickel and the field corner, which springs a QB keep."
		},
		{
			title: "X",
			detail: "Stalk the boundary corner."
		}
	],
	points: [
		"The pullers are the key. Linebackers and the read end are taught to follow pulling linemen, which is what makes the keep work.",
		"The kick-out guard aims at the end man's inside hip; the wrapping tackle gets his eyes inside first.",
		"Run counter after zone, then counter off counter. Tomahawk Nation's film breakdown says Norvell calls plays this way, in sequences built off what he just showed."
	],
	why: "Counter gives him numbers and misdirection at the point of attack, and pulling two linemen pulls the linebackers with them. Adding the read means the defense can't sell out on the pullers without leaving the QB open. FSU kept running it even when defenses expected it, adjusting by formation and who pulled.",
	whyStats: [
		"FSU 2022 ranked #7 in rush EPA (our CFBD data), the peak of the counter-based run game.",
		"Against LSU in 2023, FSU ran for 39 yards on 11 first-half carries, then 83 on 12 in the fourth quarter once Norvell ran counter away from LSU's best tackle (Tomahawk Nation).",
		"The warning sign: FSU fell to #89 in rush EPA in 2023 (our data), and Tomahawk Nation noted every opponent knew counter was coming."
	],
	srcs: [
		S.tnCounter,
		S.oz,
		S.tnScheme,
		S.usaRun
	],
	base: counterBase,
	scns: [{
		key: "give",
		label: "DE sits: give",
		read: ["DEf"],
		result: "Counter handoff. About 9 yards (illustrative).",
		over: {},
		ball: [
			[
				"a",
				"C",
				"QB",
				0,
				.25
			],
			[
				"h",
				"QB",
				.25,
				.72
			],
			[
				"h",
				"RB",
				.72,
				99
			]
		],
		notes: [
			[0, "Snap. RG and RT pull left; the field DE is left unblocked as the read."],
			[.3, "The RB counter-steps right, then takes the mesh going left."],
			[.6, "The DE sits wide to play the QB: hand it off."],
			[1.3, "RG kicks out the end man and RT wraps through the hole for the W."],
			[2, "The tight end climbs to the boundary safety while the RB follows the pullers."],
			[2.8, "The free safety tackles about 9 yards downfield."]
		]
	}, {
		key: "keep",
		label: "DE chases: QB keeps",
		read: ["DEf"],
		result: "QB keep to the vacated side. About 8 yards (illustrative).",
		over: {
			DEf: [
				[
					0,
					24.6,
					1
				],
				[
					.4,
					23.8,
					.2
				],
				[
					.8,
					22.6,
					-1
				],
				[
					1.2,
					21.4,
					-2.2
				],
				[
					1.6,
					21,
					-2.4
				],
				[
					2.4,
					22.4,
					-1.4
				],
				[
					3.6,
					24.4,
					1.2
				]
			],
			QB: [
				[
					0,
					20,
					-5
				],
				[
					.25,
					20,
					-5.3
				],
				[
					.75,
					20.1,
					-5.3
				],
				[
					1.1,
					21,
					-5.4
				],
				[
					1.5,
					23,
					-4.6
				],
				[
					1.9,
					24.6,
					-2.6
				],
				[
					2.4,
					25.6,
					1
				],
				[
					2.9,
					26.2,
					5.2
				],
				[
					3.3,
					26.5,
					7.6
				]
			],
			RB: [
				[
					0,
					21.4,
					-5
				],
				[
					.3,
					21.9,
					-5.1
				],
				[
					.55,
					20.8,
					-4.7
				],
				[
					.75,
					19.9,
					-4.4
				],
				[
					1.15,
					18.6,
					-3
				],
				[
					1.6,
					17,
					-1
				],
				[
					1.9,
					16.4,
					.6
				],
				[
					2.4,
					16.2,
					1.6
				],
				[
					3.6,
					16.2,
					1.8
				]
			],
			FS: [
				[
					0,
					25,
					12.5
				],
				[
					.8,
					24.6,
					12
				],
				[
					1.8,
					25.2,
					9.5
				],
				[
					2.9,
					"QB",
					.4,
					1.3
				]
			],
			NB: [
				[
					0,
					31,
					4
				],
				[
					.6,
					31,
					4.4
				],
				[
					1.4,
					30,
					4.6
				],
				[
					2.2,
					28.6,
					5.2
				],
				[
					3,
					"QB",
					1.3,
					.3
				]
			]
		},
		ball: [[
			"a",
			"C",
			"QB",
			0,
			.25
		], [
			"h",
			"QB",
			.25,
			99
		]],
		notes: [
			[0, "Snap. Same counter look with two pullers."],
			[.55, "The DE chases the pullers and squeezes toward the RB: the QB pulls."],
			[1.1, "With both backside linemen gone, the QB has the space the DE left."],
			[1.9, "Y walls off the nickel and the QB turns up the field side."],
			[2.8, "The free safety and nickel rally about 8 yards downfield."]
		]
	}]
};
var fadeBase = {
	...rush(0),
	H: [[
		0,
		24.8,
		-1
	], [
		.4,
		"DEf",
		-.8,
		-.85
	]],
	DEf: [
		[
			0,
			26,
			1
		],
		[
			.5,
			26,
			-.6
		],
		[
			1.2,
			25.2,
			-2.8
		],
		[
			2,
			24,
			-4.4
		],
		[
			2.8,
			23,
			-5.2
		]
	],
	QB: [
		[
			0,
			20,
			-5
		],
		[
			.25,
			20,
			-5.3
		],
		[
			.7,
			20,
			-6.6
		],
		[
			1,
			20,
			-7
		],
		[
			3.5,
			20.1,
			-7
		]
	],
	RB: [
		[
			0,
			21.4,
			-5
		],
		[
			.4,
			23.4,
			-5
		],
		[
			.8,
			26.6,
			-3.6
		],
		[
			1.2,
			28,
			-.6
		],
		[
			1.7,
			28.6,
			4
		],
		[
			2.3,
			28.8,
			10
		],
		[
			2.9,
			28.9,
			15
		],
		[
			3.5,
			29,
			19
		]
	],
	M: [
		[
			0,
			22.6,
			4.6
		],
		[
			.5,
			23.4,
			4.2
		],
		[
			1,
			25.6,
			3.6
		],
		[
			1.5,
			27.2,
			4.6
		],
		[
			2.1,
			27.6,
			7.4
		],
		[
			2.7,
			27.8,
			11.2
		],
		[
			3.5,
			28,
			15.6
		]
	],
	Y: [
		[
			0,
			35,
			-1
		],
		[
			.4,
			35.8,
			1.6
		],
		[
			1,
			37.4,
			6.6
		],
		[
			1.6,
			39,
			12
		],
		[
			2.2,
			40.6,
			17.4
		],
		[
			2.8,
			41.8,
			22.4
		],
		[
			3.2,
			42.4,
			25.2
		],
		[
			3.5,
			42.6,
			26.4
		]
	],
	NB: [
		[
			0,
			35.2,
			3.5
		],
		[
			.4,
			35.4,
			3.8
		],
		[
			1,
			36.4,
			5.6
		],
		[
			1.6,
			37.8,
			10.6
		],
		[
			2.2,
			39.2,
			15.8
		],
		[
			2.8,
			40.2,
			20.6
		],
		[
			3.5,
			41.4,
			25
		]
	],
	FS: [
		[
			0,
			26,
			14
		],
		[
			.8,
			26.4,
			14.4
		],
		[
			1.6,
			27.4,
			15.4
		],
		[
			2.2,
			29,
			17
		],
		[
			2.8,
			33,
			20
		],
		[
			3.5,
			38.5,
			23.5
		]
	],
	SS: [
		[
			0,
			26.6,
			5.5
		],
		[
			.6,
			26,
			5
		],
		[
			1,
			25.4,
			5.4
		],
		[
			1.5,
			24.6,
			5.8
		],
		[
			3.5,
			24,
			6
		]
	],
	W: [
		[
			0,
			18.4,
			4.8
		],
		[
			.8,
			19.6,
			5.6
		],
		[
			1.6,
			20.6,
			6
		],
		[
			3.5,
			21,
			6.2
		]
	],
	X: [
		[
			0,
			7,
			-.8
		],
		[
			.8,
			7.4,
			4
		],
		[
			1.4,
			7.6,
			8
		],
		[
			1.8,
			8.8,
			9
		],
		[
			2.5,
			13,
			9.4
		],
		[
			3.5,
			16,
			9.6
		]
	],
	CBb: [
		[
			0,
			7,
			6
		],
		[
			.6,
			7.2,
			6.6
		],
		[
			1.4,
			7.8,
			9.6
		],
		[
			1.8,
			8.6,
			10.4
		],
		[
			2.5,
			12.2,
			10.8
		],
		[
			3.5,
			15,
			11
		]
	],
	Z: [
		[
			0,
			46,
			-.8
		],
		[
			.8,
			46.2,
			4
		],
		[
			1.4,
			46.4,
			8
		],
		[
			1.7,
			46,
			6.6
		],
		[
			3.5,
			45.8,
			6.6
		]
	],
	CBf: [
		[
			0,
			46,
			5.5
		],
		[
			.6,
			46.1,
			6.4
		],
		[
			1.4,
			46.4,
			9.4
		],
		[
			1.8,
			46.2,
			8.4
		],
		[
			3.5,
			46,
			8.2
		]
	]
};
var FADE = {
	key: "fade",
	name: "Slot fade with an RB seam",
	short: "Slot fade",
	family: "Shot pass",
	los: 35,
	dur: 3.5,
	formation: "Shotgun 2x2, tight end attached to the field side, RB offset to the field",
	defense: "4-2-5, Cover 1 (man across, free safety in the middle, W as the rat)",
	readKey: "The free safety (FS). He can't help on both vertical routes in the middle of the field.",
	attribution: "Norvell-specific. USA Football's breakdown of Memphis 2017 film shows this exact pairing: a slot fade with a running back seam, Riley Ferguson finding Anthony Miller against Cover 1. The X dig and Z hitch here are our fill-in for the backside, which the source doesn't describe.",
	assign: [
		{
			title: "QB",
			detail: "Three-step drop from the gun. Find the free safety: if he stays home, throw the fade; if he jumps the fade, throw the seam."
		},
		{
			title: "Y (slot)",
			detail: "Fade: win the release, then stack outside and away from the nickel."
		},
		{
			title: "RB",
			detail: "Free release outside the tight end, then run the seam on the M linebacker."
		},
		{
			title: "Protection",
			detail: "Five linemen plus the tight end against a four-man rush; the tight end takes the field end."
		},
		{
			title: "Z",
			detail: "Hitch at about 7 yards to hold the field corner (our fill-in)."
		},
		{
			title: "X",
			detail: "Backside dig as the outlet (our fill-in)."
		}
	],
	points: [
		"The slot fade has more grass to work with than an outside fade, and it can isolate a great receiver on a safety or nickel.",
		"The seam puts two verticals on one safety, which makes the play work against Cover 2 and quarters too.",
		"The ball has to be out by about 1.7 seconds. That makes protection the swing factor."
	],
	why: "Norvell's passing game hunts matchups rather than spacing. Tomahawk Nation notes he recruits tall outside receivers and shifty slots and moves them to where he can isolate a defender. This play puts his best slot on a nickel with only one deep safety to help.",
	whyStats: [
		"Memphis 2017 ranked #4 in pass EPA and #1 in adj explosiveness (our data); Ferguson threw for 4,257 yards and 38 TDs.",
		"Memphis was 4th in FBS in total yards in 2017 at 532.1 a game (USA Football).",
		"The risk is protection. His offenses allowed 35 sacks (#106) in 2016, 36 (#108) in 2021 and 46 (#131) in 2024.",
		"A&M ranked #114 in adj pass EPA and #124 in adj explosiveness in 2026: shot plays like this are the gap he was hired to close."
	],
	srcs: [
		S.usaPass,
		S.tnUnbal,
		S.tnScheme
	],
	base: fadeBase,
	scns: [{
		key: "fade",
		label: "FS stays home: fade",
		read: ["FS"],
		result: "Slot fade completed about 22 yards downfield (illustrative).",
		over: {},
		ball: [
			[
				"a",
				"C",
				"QB",
				0,
				.25
			],
			[
				"h",
				"QB",
				.25,
				1.7
			],
			[
				"a",
				"QB",
				"Y",
				1.7,
				2.75
			],
			[
				"h",
				"Y",
				2.75,
				99
			]
		],
		notes: [
			[0, "Cover 1: man across, the free safety in the middle, W as the rat."],
			[.5, "The QB reads the free safety off the snap."],
			[1.2, "The free safety drifts toward the RB's seam, so Y is one-on-one with the nickel."],
			[1.7, "Throw the fade outside and away from the trailing nickel."],
			[2.75, "Caught about 22 yards downfield."]
		]
	}, {
		key: "seam",
		label: "FS jumps fade: seam",
		read: ["FS"],
		result: "Seam to the RB about 10 yards down, with room to run (illustrative).",
		over: { FS: [
			[
				0,
				26,
				14
			],
			[
				.6,
				27.4,
				14.6
			],
			[
				1.2,
				31.4,
				16.4
			],
			[
				1.8,
				35.8,
				18.6
			],
			[
				2.4,
				37.6,
				19.6
			],
			[
				3.5,
				33,
				19
			]
		] },
		ball: [
			[
				"a",
				"C",
				"QB",
				0,
				.25
			],
			[
				"h",
				"QB",
				.25,
				1.6
			],
			[
				"a",
				"QB",
				"RB",
				1.6,
				2.3
			],
			[
				"h",
				"RB",
				2.3,
				99
			]
		],
		notes: [
			[0, "Same Cover 1 look."],
			[.5, "The QB reads the free safety."],
			[1.1, "The free safety cheats over the top of the slot fade."],
			[1.6, "That leaves the RB on the M linebacker in the seam: throw it."],
			[2.3, "Caught about 10 yards down with the free safety out of position."]
		]
	}]
};
var SN = 1.2;
var floodBase = {
	...rush(SN),
	DEb: [
		[
			0,
			14,
			1
		],
		[
			SN,
			14,
			1
		],
		[
			1.7,
			14.2,
			-.6
		],
		[
			2.4,
			15,
			-2.6
		],
		[
			3.2,
			16,
			-4
		],
		[
			4.2,
			16.6,
			-4.6
		]
	],
	LT: [
		[
			0,
			16.8,
			-1
		],
		[
			SN,
			16.8,
			-1
		],
		[
			1.6,
			"DEb",
			.85,
			-.85
		]
	],
	RT: [
		[
			0,
			23.2,
			-1
		],
		[
			SN,
			23.2,
			-1
		],
		[
			1.6,
			23,
			-1.9
		],
		[
			2.5999999999999996,
			23,
			-2.5
		]
	],
	DEf: [
		[
			0,
			24.8,
			1
		],
		[
			SN,
			24.8,
			1
		],
		[
			1.7,
			24.7,
			-.8
		],
		[
			2.2,
			24.2,
			-2.4
		],
		[
			2.5999999999999996,
			24,
			-2.6
		],
		[
			4.6,
			23.8,
			-2.8
		]
	],
	RB: [
		[
			0,
			20,
			-6.8
		],
		[
			SN,
			20,
			-6.8
		],
		[
			1.6,
			20.6,
			-4.8
		],
		[
			2,
			23,
			-3.6
		],
		[
			2.3,
			"DEf",
			-.3,
			-1
		]
	],
	QB: [
		[
			0,
			20,
			-4
		],
		[
			SN,
			20,
			-4
		],
		[
			1.45,
			20,
			-4.3
		],
		[
			1.7999999999999998,
			20.2,
			-4.6
		],
		[
			2.2,
			20,
			-5.6
		],
		[
			2.5999999999999996,
			20,
			-6
		]
	],
	H: [
		[
			0,
			15,
			-1
		],
		[
			SN,
			15,
			-1
		],
		[
			1.6,
			15.3,
			1
		],
		[
			2,
			17.2,
			3.6
		],
		[
			2.5,
			20.4,
			4.6
		],
		[
			3,
			24.4,
			5
		],
		[
			3.5,
			28.4,
			5
		],
		[
			4,
			32,
			4.8
		],
		[
			4.6,
			34.5,
			4.6
		]
	],
	X: [
		[
			0,
			11,
			-.8
		],
		[
			.3,
			11.8,
			-1.6
		],
		[
			SN,
			19.4,
			-2.8
		],
		[
			1.5,
			22.4,
			-3.3
		],
		[
			1.9,
			26.4,
			-2
		],
		[
			2.4,
			30.8,
			0
		],
		[
			2.9,
			35.2,
			1.6
		],
		[
			3.4000000000000004,
			39.4,
			2.4
		],
		[
			4,
			43.4,
			2.8
		],
		[
			4.6,
			45.4,
			3
		]
	],
	Y: [
		[
			0,
			37,
			-1
		],
		[
			SN,
			37,
			-1
		],
		[
			1.7,
			37.4,
			3
		],
		[
			2.2,
			37.8,
			7
		],
		[
			2.7,
			40.4,
			10.4
		],
		[
			3.2,
			44,
			14
		],
		[
			3.7,
			47,
			17.4
		],
		[
			4.3,
			49,
			20.6
		]
	],
	Z: [
		[
			0,
			45,
			-.8
		],
		[
			SN,
			45,
			-.8
		],
		[
			1.7999999999999998,
			45.4,
			4.6
		],
		[
			2.5999999999999996,
			45.8,
			11
		],
		[
			3.4000000000000004,
			46,
			17
		],
		[
			4.2,
			46,
			22
		]
	],
	CBf: [
		[
			0,
			45,
			5
		],
		[
			SN,
			45,
			5
		],
		[
			1.7999999999999998,
			45,
			7.2
		],
		[
			2.5999999999999996,
			45.4,
			12.6
		],
		[
			3.4000000000000004,
			45,
			18.6
		],
		[
			4.2,
			44.8,
			21.6
		]
	],
	FS: [
		[
			0,
			26,
			10.5
		],
		[
			SN,
			26,
			10.5
		],
		[
			1.7999999999999998,
			26.4,
			10.4
		],
		[
			2.5999999999999996,
			28,
			11.6
		],
		[
			3.4000000000000004,
			31,
			13.4
		],
		[
			4.2,
			34,
			15.4
		]
	],
	SS: [
		[
			0,
			14.5,
			6.5
		],
		[
			SN,
			17,
			6.6
		],
		[
			1.7999999999999998,
			16.8,
			6
		],
		[
			2.5999999999999996,
			18,
			7
		],
		[
			4.6,
			20,
			7.6
		]
	],
	CBb: [
		[
			0,
			11,
			5.5
		],
		[
			SN,
			12.4,
			7
		],
		[
			2.2,
			13,
			10
		],
		[
			4.6,
			14,
			12
		]
	],
	W: [
		[
			0,
			17.4,
			4.4
		],
		[
			SN,
			19.2,
			4.6
		],
		[
			1.6,
			19.6,
			3.4
		],
		[
			2.2,
			20.4,
			5.6
		],
		[
			3,
			21.4,
			7
		],
		[
			4.6,
			22,
			7.4
		]
	],
	M: [
		[
			0,
			22.4,
			4.6
		],
		[
			SN,
			23.8,
			4.8
		],
		[
			1.6,
			23.6,
			3.6
		],
		[
			2.2,
			24.6,
			5.4
		],
		[
			3,
			26.4,
			7.6
		],
		[
			4.6,
			27,
			8
		]
	],
	NB: [[
		0,
		33.6,
		3.6
	], [
		SN,
		35,
		3.6
	]]
};
var PLAYS = [
	INDY,
	TRIPLE,
	SPLIT,
	COUNTER,
	FADE,
	{
		key: "flood",
		name: "Play-action flood with fly-to-arc motion",
		short: "PA flood",
		family: "Play-action pass",
		los: 86,
		dur: 4.6,
		formation: "Pistol with an H-back on the boundary wing, twins to the field; X in fly motion from the boundary",
		defense: "4-2-5, Cover 3 in the red zone, with the safety bumping on motion",
		readKey: "The nickel (NB), the field flat defender: high-low him between the flat and the corner. If he splits them, the read moves to the M linebacker for the shallow.",
		attribution: "Norvell-specific. Tomahawk Nation's breakdown of his Memphis film describes this play: Pistol with an H-back, the No. 1 receiver's fly motion turning into an arc, the RB cut-blocking the unblocked edge rusher, and the Flood concept, \"a Norvell favorite,\" with routes to the flat, the back of the end zone and a shallow cross from the backside.",
		assign: [
			{
				title: "QB",
				detail: "Snap on the fly, fake the run, set and read the nickel: sink, throw the flat; jump, throw the corner. If he splits them, check the M and hit the shallow."
			},
			{
				title: "X",
				detail: "Fly motion across the formation, then arc to the field flat."
			},
			{
				title: "Y (slot)",
				detail: "Corner route to the back pylon of the end zone."
			},
			{
				title: "Z",
				detail: "Go route that carries the field corner out of the corner route's window."
			},
			{
				title: "H-back",
				detail: "Shallow cross from the backside under the hook defenders."
			},
			{
				title: "RB",
				detail: "Sell the run fake, then cut-block the unblocked field end."
			},
			{
				title: "Offensive line",
				detail: "Play-action protection that shows run; they stay within a yard of the line."
			}
		],
		points: [
			"The fly motion makes the defense bump and puts a fourth threat on the edge before the snap.",
			"Three levels to the same side (flat, corner, end line) overload a single flat defender.",
			"The shallow from the backside punishes linebackers who bite on the run fake.",
			"The RB's cut block is the protection. If the end isn't blocked, the QB can't set his feet."
		],
		why: "Play-action is how his tight ends and H-backs get open. Football Study Hall noted that almost every Memphis snap was a straight run, an RPO or play-action, so blocking tight ends didn't have to win as route runners. The run action creates the openings. Flood turns that run respect into easy reads for the QB.",
		whyStats: ["Memphis 2019 ranked #7 in pass EPA and #2 in adj explosiveness (our data); Brady White threw for 4,014 yards and 33 TDs.", "FSU 2022 ranked #2 in adj explosiveness with a top-10 run game (#7 rush EPA). Play-action works best when the run game has to be respected."],
		srcs: [
			S.tnScheme,
			S.fsh,
			S.usaPass
		],
		base: floodBase,
		scns: [
			{
				key: "flat",
				label: "NB sinks: throw flat",
				read: ["NB"],
				result: "Flat to X, turned up the sideline for about 8 yards (illustrative).",
				over: {
					NB: [
						[
							0,
							33.6,
							3.6
						],
						[
							SN,
							35,
							3.6
						],
						[
							1.7999999999999998,
							35.6,
							4.6
						],
						[
							2.4,
							37.2,
							7
						],
						[
							3,
							38.8,
							9
						],
						[
							3.5999999999999996,
							40.2,
							9.6
						],
						[
							4.2,
							"X",
							-.2,
							1.3
						]
					],
					X: [
						[
							0,
							11,
							-.8
						],
						[
							.3,
							11.8,
							-1.6
						],
						[
							SN,
							19.4,
							-2.8
						],
						[
							1.5,
							22.4,
							-3.3
						],
						[
							1.9,
							26.4,
							-2
						],
						[
							2.4,
							30.8,
							0
						],
						[
							2.9,
							35.2,
							1.6
						],
						[
							3.4000000000000004,
							39.4,
							2.4
						],
						[
							3.8,
							42.4,
							5
						],
						[
							4.4,
							44.2,
							8.6
						],
						[
							4.6,
							44.4,
							9
						]
					]
				},
				ball: [
					[
						"h",
						"C",
						0,
						SN
					],
					[
						"a",
						"C",
						"QB",
						SN,
						1.45
					],
					[
						"h",
						"QB",
						1.45,
						2.9
					],
					[
						"a",
						"QB",
						"X",
						2.9,
						3.3
					],
					[
						"h",
						"X",
						3.3,
						99
					]
				],
				notes: [
					[0, "Before the snap, X goes in fly motion across the formation and the boundary safety bumps toward the middle."],
					[SN, "Snap on the fly. The QB fakes the run while the motion man arcs toward the flat."],
					[1.9, "The RB cut-blocks the unblocked field end. Three levels: X in the flat, Y to the back pylon, H on the shallow."],
					[2.5, "The QB reads the nickel, the field flat defender."],
					[2.9, "The nickel sinks under the corner route, so throw the flat."],
					[3.5, "X turns up the sideline and the nickel recovers to tackle."]
				]
			},
			{
				key: "corner",
				label: "NB jumps flat: corner",
				read: ["NB"],
				result: "Corner route caught at the back pylon for a touchdown (illustrative).",
				over: { NB: [
					[
						0,
						33.6,
						3.6
					],
					[
						SN,
						35,
						3.6
					],
					[
						1.7999999999999998,
						35.8,
						3
					],
					[
						2.4,
						37.4,
						1.8
					],
					[
						3,
						38.6,
						2
					],
					[
						3.8,
						41.6,
						3.8
					],
					[
						4.6,
						44,
						4.4
					]
				] },
				ball: [
					[
						"h",
						"C",
						0,
						SN
					],
					[
						"a",
						"C",
						"QB",
						SN,
						1.45
					],
					[
						"h",
						"QB",
						1.45,
						2.75
					],
					[
						"a",
						"QB",
						"Y",
						2.75,
						3.45
					],
					[
						"h",
						"Y",
						3.45,
						99
					]
				],
				notes: [
					[0, "Before the snap, X goes in fly motion and the defense bumps."],
					[SN, "Snap on the fly and the run fake."],
					[1.9, "The RB cuts the field end while all three routes flood the field side."],
					[2.4, "The QB reads the nickel."],
					[2.75, "The nickel jumps the flat, so throw the corner behind him."],
					[3.45, "Caught at the back pylon while the corner is still carrying Z on the go."]
				]
			},
			{
				key: "shallow",
				label: "NB splits it, M bites: shallow",
				read: ["NB", "M"],
				result: "Shallow to the H, who turns up for about 7 yards (illustrative).",
				over: {
					NB: [
						[
							0,
							33.6,
							3.6
						],
						[
							SN,
							35,
							3.6
						],
						[
							1.7999999999999998,
							35.6,
							4
						],
						[
							2.4,
							36.4,
							4.6
						],
						[
							3,
							37,
							5
						],
						[
							3.5999999999999996,
							37.4,
							5.2
						],
						[
							4.6,
							33,
							9.4
						]
					],
					M: [
						[
							0,
							22.4,
							4.6
						],
						[
							SN,
							23.8,
							4.8
						],
						[
							1.6,
							23.2,
							3
						],
						[
							2,
							22.6,
							2.2
						],
						[
							3,
							22.9,
							2.5
						],
						[
							3.8,
							25.6,
							4.8
						],
						[
							4.6,
							28,
							8.4
						]
					],
					W: [
						[
							0,
							17.4,
							4.4
						],
						[
							SN,
							19.2,
							4.6
						],
						[
							1.6,
							19.4,
							3
						],
						[
							2.2,
							19.8,
							3.2
						],
						[
							2.5999999999999996,
							20.6,
							3.6
						],
						[
							3.4000000000000004,
							23,
							4.4
						],
						[
							4.6,
							26.6,
							6.6
						]
					],
					H: [
						[
							0,
							15,
							-1
						],
						[
							SN,
							15,
							-1
						],
						[
							1.6,
							15.3,
							1
						],
						[
							2,
							17.2,
							3.6
						],
						[
							2.5,
							20.4,
							4.6
						],
						[
							3,
							24.4,
							5
						],
						[
							3.3,
							26.8,
							5.4
						],
						[
							3.7,
							29,
							7.4
						],
						[
							4.2,
							30.6,
							10
						],
						[
							4.6,
							31.4,
							11.6
						]
					],
					FS: [
						[
							0,
							26,
							10.5
						],
						[
							SN,
							26,
							10.5
						],
						[
							1.7999999999999998,
							26.4,
							10.4
						],
						[
							2.5999999999999996,
							27.4,
							11.2
						],
						[
							3.4000000000000004,
							29,
							11.4
						],
						[
							4.2,
							"H",
							.4,
							1.3
						]
					]
				},
				ball: [
					[
						"h",
						"C",
						0,
						SN
					],
					[
						"a",
						"C",
						"QB",
						SN,
						1.45
					],
					[
						"h",
						"QB",
						1.45,
						2.9
					],
					[
						"a",
						"QB",
						"H",
						2.9,
						3.25
					],
					[
						"h",
						"H",
						3.25,
						99
					]
				],
				notes: [
					[0, "Before the snap, X goes in fly motion and the defense bumps."],
					[SN, "Snap on the fly and the run fake."],
					[1.7, "Both linebackers bite hard on the run fake."],
					[2.5, "The nickel hangs between the flat and the corner, so neither is clean."],
					[2.9, "The read moves to the M, who is still recovering: throw the shallow to H in the empty hook zone."],
					[3.3, "H catches on the run and turns up; the free safety tackles."]
				]
			}
		]
	}
];
var PLAY_CATEGORIES = [
	{
		key: "zone",
		label: "Zone & RPO",
		blurb: "Inside and split zone with a throw built in for the defender the line leaves alone."
	},
	{
		key: "option",
		label: "Option",
		blurb: "The QB reads an unblocked defender and hands off or keeps."
	},
	{
		key: "pass",
		label: "Shots & play-action",
		blurb: "Vertical shots and run-action throws off the same looks."
	}
];
var PLAY_CATEGORY = {
	indy: "zone",
	split: "zone",
	triple: "option",
	counter: "option",
	fade: "pass",
	flood: "pass"
};
var DEFAULT_PLAY = PLAYS[0].key;
function findPlay(key) {
	return PLAYS.find((p) => p.key === key) ?? PLAYS[0];
}
var $$splitComponentImporter$15 = () => import("./playbook-DTB4FwdT.mjs");
var Route$18 = createFileRoute("/playbook")({
	validateSearch: (s) => {
		const play = typeof s.play === "string" && PLAYS.some((p) => p.key === s.play) && s.play !== DEFAULT_PLAY ? s.play : void 0;
		const p = findPlay(play);
		return {
			play,
			read: typeof s.read === "string" && p.scns.some((x, i) => i > 0 && x.key === s.read) ? s.read : void 0
		};
	},
	component: lazyRouteComponent($$splitComponentImporter$15, "component"),
	head: () => seo({
		path: "/playbook",
		title: "Playbook Lab · Mike Norvell's offense, animated · HASHMARK",
		description: "Six staples from Mike Norvell's Memphis and Florida State offenses, animated with all 22 players: the defender the QB reads, every read branch, slow motion, a scrubbable timeline, how each play works and why he calls it, with sources."
	})
});
var $$splitComponentImporter$14 = () => import("./rankings-vgCYbZUr.mjs");
var Route$17 = createFileRoute("/rankings")({
	validateSearch: (s) => {
		const conf = parseConf(s.conf);
		return conf === "All" ? {} : { conf };
	},
	loader: async () => {
		const [teams, landscape] = await Promise.all([listTeams(), getLandscape()]);
		return {
			teams,
			landscape
		};
	},
	component: lazyRouteComponent($$splitComponentImporter$14, "component"),
	head: () => seo({
		path: "/rankings",
		title: "HX Rankings · all FBS teams · HASHMARK",
		description: "Every FBS team ranked by HX, refit weekly from results, with AP and CFP ranks, offense/defense, projected wins and playoff make-field odds."
	})
});
/** Rank col is w-16; Team sticks at that offset so names never slide under AP. */
/** Once Selection Sunday sets the field: "In · #seed" / "Out" (committee seeds). Before that: the free Make 12 sim. */
/** Signed classes (247 Composite final). The cycle board averages these. */
var YEARS = [
	2023,
	2024,
	2025,
	2026
];
/** Class of 2027 is in progress (commitments, 247 top 50 as-of stamp). */
var NEXT_YEAR = 2027;
var ALL_YEARS = [...YEARS, NEXT_YEAR];
var ROWS = [
	[
		null,
		null,
		null,
		null,
		null,
		null,
		null,
		null,
		null,
		null,
		"ME"
	],
	[
		null,
		null,
		null,
		null,
		null,
		null,
		null,
		null,
		"VT",
		"NH",
		null
	],
	[
		"WA",
		"ID",
		"MT",
		"ND",
		"MN",
		"WI",
		null,
		"MI",
		"NY",
		"MA",
		"RI"
	],
	[
		"OR",
		"NV",
		"WY",
		"SD",
		"IA",
		"IL",
		"IN",
		"OH",
		"PA",
		"NJ",
		"CT"
	],
	[
		"CA",
		"UT",
		"CO",
		"NE",
		"MO",
		"KY",
		"WV",
		"VA",
		"MD",
		"DE",
		null
	],
	[
		null,
		"AZ",
		"NM",
		"KS",
		"AR",
		"TN",
		"NC",
		"SC",
		"DC",
		null,
		null
	],
	[
		null,
		null,
		null,
		"OK",
		"LA",
		"MS",
		"AL",
		"GA",
		null,
		null,
		null
	],
	[
		null,
		null,
		null,
		"TX",
		null,
		null,
		null,
		"FL",
		null,
		"AK",
		"HI"
	]
];
var TONES = [
	"bg-raised text-faint",
	"bg-heat-1 text-muted",
	"bg-heat-2 text-muted",
	"bg-heat-3 text-fg",
	"bg-accent text-accent-fg"
];
/**
* Quintile by rank among states with any tracked talent (index > 0). Scaling by the max put most
* states in the top band, so the map carried little information.
*/
function toneFor(index, sorted) {
	if (index <= 0 || sorted.length === 0) return TONES[0];
	const below = sorted.filter((v) => v < index).length;
	return TONES[Math.min(3, Math.floor(below / sorted.length * 4)) + 1];
}
function StateMosaic({ states, selected, onSelect }) {
	const byCode = new Map(states.map((s) => [s.code, s]));
	const sorted = states.map((s) => s.talentIndex).filter((v) => v > 0).sort((a, b) => a - b);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "overflow-x-auto",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "inline-grid min-w-[520px] grid-cols-11 gap-1 sm:min-w-0 sm:w-full",
			children: ROWS.flatMap((row, ri) => row.map((code, ci) => {
				if (!code) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "aspect-square" }, `${ri}-${ci}`);
				const st = byCode.get(code);
				const active = selected === code;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => onSelect(code),
					title: st ? `${st.name} · talent ${st.talentIndex}` : code,
					className: cn("aspect-square rounded-md text-[10px] font-medium tabular transition-[box-shadow,transform] duration-150 sm:text-xs", toneFor(st?.talentIndex ?? 0, sorted), active && "ring-2 ring-fg ring-offset-1 ring-offset-bg"),
					children: code
				}, code);
			}))
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-3 flex items-center gap-2 text-xs text-muted",
			"aria-hidden": true,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Less talent" }),
				TONES.slice(1).map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("h-3 w-6 rounded-sm", t.split(" ")[0]) }, t)),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "More (quartiles of states)" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("ml-2 h-3 w-6 rounded-sm", TONES[0].split(" ")[0]) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "None tracked" })
			]
		})]
	});
}
function TeamSwatch({ color, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("inline-block shrink-0 rounded-sm", className ?? "h-5 w-1.5"),
		style: { background: color },
		"aria-hidden": true
	});
}
/** Color bar + optional logo — fails soft to swatch-only when asset missing. */
function TeamMark({ slug, color, swatchClassName, logoSize = 18, className }) {
	const showLogo = hasTeamLogo(slug);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: cn("inline-flex shrink-0 items-center", showLogo ? "gap-1.5" : "", className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeamSwatch, {
			color,
			className: swatchClassName
		}), showLogo ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeamLogo, {
			slug,
			size: logoSize
		}) : null]
	});
}
function TeamLink({ slug, name, color, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to: "/teams/$slug",
		params: { slug },
		className: cn("inline-flex min-h-11 items-center gap-2.5 text-fg hover:text-accent", "transition-colors duration-150", className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeamMark, {
			slug,
			color
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "font-medium tracking-tight",
			children: name
		})]
	});
}
function RankNum({ rank, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("font-display tabular text-muted", className),
		children: rank
	});
}
function RankMove({ delta }) {
	if (delta == null) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "text-xs tabular text-faint",
		children: "—"
	});
	if (delta === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "text-xs tabular text-faint",
		children: "even"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "text-xs tabular text-muted",
		children: delta > 0 ? `↑${delta}` : `↓${-delta}`
	});
}
function RankSpark({ values, className }) {
	const nums = values.filter((v) => typeof v === "number" && Number.isFinite(v));
	if (nums.length < 2) return null;
	const w = 72;
	const h = 22;
	const max = Math.max(80, ...nums);
	const pts = values.map((v, i) => {
		if (v == null || !Number.isFinite(v)) return null;
		const x = i / Math.max(values.length - 1, 1) * 68 + 2;
		const y = 2 + (v - 1) / (max - 1) * 18;
		return `${x.toFixed(1)},${y.toFixed(1)}`;
	}).filter(Boolean).join(" ");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		viewBox: `0 0 ${w} ${h}`,
		className: cn("h-5 w-20 text-accent", className),
		"aria-hidden": true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polyline", {
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "1.5",
			points: pts
		})
	});
}
function DeskChip({ children, tone = "muted" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("inline-flex h-6 items-center rounded-full px-2 text-[11px] uppercase tracking-[0.12em]", tone === "accent" && "bg-accent text-accent-fg", tone === "warn" && "bg-raised text-warn", tone === "muted" && "bg-raised text-muted"),
		children
	});
}
function DeltaChip({ hxRank, apRank }) {
	const d = deltaVsAp(hxRank, apRank);
	if (d.kind === "even") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "text-xs text-faint tabular",
		children: "AP even"
	});
	if (d.kind === "nr") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "text-xs text-faint",
		children: "AP NR"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: cn("text-xs tabular", d.kind === "up" ? "text-up" : "text-down"),
		children: [
			d.kind === "up" ? "↑" : "↓",
			" ",
			Math.abs(d.value),
			" vs AP"
		]
	});
}
function Stat({ label, value, hint }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-w-0",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "text-[11px] uppercase tracking-[0.14em] text-faint",
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-1 font-display text-xl tabular leading-none whitespace-nowrap text-fg sm:text-2xl",
				children: value
			}),
			hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-1 text-xs text-muted",
				children: hint
			}) : null
		]
	});
}
function CompareRow({ label, a, b, max, format, invert, aTeam, bTeam }) {
	const aWin = invert ? a < b : a > b;
	const bWin = invert ? b < a : b > a;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid grid-cols-[1fr_7.5rem_1fr] items-center gap-3 py-2.5 sm:grid-cols-[1fr_8rem_1fr]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex min-w-0 flex-col items-end gap-1",
				children: [
					aTeam ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeamMark, {
						slug: aTeam.slug,
						color: aTeam.color,
						logoSize: 16,
						swatchClassName: "h-4 w-1"
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: cn("text-sm tabular", aWin ? "text-fg" : "text-muted"),
						children: format(a)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-1 w-full overflow-hidden rounded-full bg-raised",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: cn("ml-auto h-full rounded-full", aWin ? "bg-accent" : "bg-faint"),
							style: { width: `${Math.min(100, a / max * 100)}%` }
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "text-center text-[11px] uppercase tracking-[0.12em] text-faint",
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex min-w-0 flex-col items-start gap-1",
				children: [
					bTeam ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeamMark, {
						slug: bTeam.slug,
						color: bTeam.color,
						logoSize: 16,
						swatchClassName: "h-4 w-1"
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: cn("text-sm tabular", bWin ? "text-fg" : "text-muted"),
						children: format(b)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-1 w-full overflow-hidden rounded-full bg-raised",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: cn("h-full rounded-full", bWin ? "bg-accent" : "bg-faint"),
							style: { width: `${Math.min(100, b / max * 100)}%` }
						})
					})
				]
			})
		]
	});
}
function MixBar({ leftPct, leftLabel, rightLabel }) {
	const left = Math.max(0, Math.min(100, leftPct));
	const right = 100 - left;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-1.5 flex justify-between text-[11px] uppercase tracking-[0.12em] text-faint",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
			leftLabel,
			" ",
			fmtNum(left, 0),
			"%"
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
			rightLabel,
			" ",
			fmtNum(right, 0),
			"%"
		] })]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-1.5 overflow-hidden rounded-full bg-raised",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "h-full bg-accent",
			style: { width: `${left}%` }
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "h-full bg-faint",
			style: { width: `${right}%` }
		})]
	})] });
}
function WinBar({ homePct, homeName, awayName, awayFirst = false }) {
	const home = Math.round(homePct * 1e3) / 10;
	const away = Math.round((100 - home) * 10) / 10;
	const homeSide = {
		name: homeName,
		pct: home,
		bar: "bg-accent"
	};
	const awaySide = {
		name: awayName,
		pct: away,
		bar: "bg-faint"
	};
	const left = awayFirst ? awaySide : homeSide;
	const right = awayFirst ? homeSide : awaySide;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-testid": "win-bar",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-2 flex items-end justify-between gap-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "text-[11px] uppercase tracking-[0.14em] text-faint",
				children: left.name
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "font-display text-3xl tabular leading-none",
				children: [fmtNum(left.pct, 1), "%"]
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "text-right",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-[11px] uppercase tracking-[0.14em] text-faint",
					children: right.name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "font-display text-3xl tabular leading-none",
					children: [fmtNum(right.pct, 1), "%"]
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex h-2 overflow-hidden rounded-full bg-raised",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: cn("h-full", left.bar),
				style: { width: `${left.pct}%` }
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: cn("h-full", right.bar),
				style: { width: `${right.pct}%` }
			})]
		})]
	});
}
/**
* One labeled line/number cell (HASHMARK, Vegas, FINAL). A missing value renders as a quiet
* phrase ("No two-book line": HASHMARK stamps a Vegas line only when two books match) instead of a bare dash that reads like a failed load.
*/
function LineStat({ label, value, sub, empty = "No two-book line", className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("min-w-0", className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "text-[11px] uppercase tracking-[0.14em] text-faint",
			children: label
		}), value ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-1 font-display text-lg tabular leading-tight text-fg sm:text-2xl sm:leading-none",
			children: value
		}), sub ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-0.5 text-xs tabular text-muted sm:mt-1",
			children: sub
		}) : null] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-1.5 text-sm text-muted",
			children: empty
		})]
	});
}
function parseStateCode(value) {
	if (typeof value === "string" && /^[A-Za-z]{2}$/.test(value)) return value.toUpperCase();
	return "TX";
}
/** "By state" tab on /recruiting (formerly /states): pipelines by recruit hometown. */
function StatesTab({ states, detail, code, onSelect }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
			className: "mb-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StateMosaic, {
				states,
				selected: code,
				onSelect
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-xs text-faint",
				children: "Heat is talent index — volume, five-stars, and average composite rating of HASHMARK-tracked recruits."
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-6 lg:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl tracking-wide",
					children: detail.state?.name ?? code
				}),
				detail.state ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
					className: "mt-4 grid grid-cols-2 gap-4 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-[11px] uppercase tracking-[0.14em] text-faint",
							children: "Recruits"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "mt-1 font-display text-2xl tabular",
							children: detail.state.recruits
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-[11px] uppercase tracking-[0.14em] text-faint",
							children: "Five-stars"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "mt-1 font-display text-2xl tabular",
							children: detail.state.fiveStars
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-[11px] uppercase tracking-[0.14em] text-faint",
							children: "Avg rating"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "mt-1 font-display text-2xl tabular",
							children: fmtNum(detail.state.avgRating, 1)
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-[11px] uppercase tracking-[0.14em] text-faint",
							children: "FBS teams"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "mt-1 font-display text-2xl tabular",
							children: detail.state.teamCount
						})] })
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm text-muted",
					children: "No pipeline on the desk for this state."
				}),
				detail.teams.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-[11px] uppercase tracking-[0.14em] text-faint",
						children: "Programs in state"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-2",
						children: detail.teams.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/teams/$slug",
							params: { slug: t.slug },
							className: "flex min-h-11 items-center gap-2.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeamSwatch, { color: t.color_primary }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-medium",
									children: t.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs text-muted",
									children: [
										"HX #",
										t.hx_rank,
										" · ",
										t.city
									]
								})
							]
						}) }, t.slug))
					})]
				}) : detail.state ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-6 text-sm text-muted",
					children: [
						"No FBS programs in ",
						detail.state.name,
						"."
					]
				}) : null
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl tracking-wide",
					children: "Who signed them"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 mb-4 text-sm text-muted",
					children: [
						"Tracked starters whose hometown is ",
						code,
						"."
					]
				}),
				detail.commits.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommitList, { commits: detail.commits }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted",
					children: [
						"No tracked starters from ",
						code,
						" on the desk."
					]
				})
			] })]
		}),
		states.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
			className: "mt-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-display text-2xl tracking-wide",
				children: "Pipeline empty"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm leading-relaxed text-muted",
				children: "State rows did not load. The mosaic and table stay blank until the desk has pipeline data."
			})]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
			className: "mt-6 overflow-hidden p-0 sm:p-0",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-x-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "w-full min-w-[560px] text-left text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "border-b border-line text-[11px] uppercase tracking-[0.12em] text-faint",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-4 py-3 font-medium",
								children: "State"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-3 py-3 font-medium",
								children: "Region"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-3 py-3 font-medium",
								children: "Recruits"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-3 py-3 font-medium",
								children: "5-st"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-3 py-3 font-medium",
								children: "Avg"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-3 py-3 font-medium",
								children: "Index"
							})
						]
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: states.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "cursor-pointer border-b border-line last:border-0 hover:bg-raised/60",
						onClick: () => onSelect(s.code),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-4 py-3",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: "min-h-11 text-left font-medium",
									children: [
										s.name,
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-faint",
											children: s.code
										})
									]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-3 py-3 text-muted",
								children: s.region
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-3 py-3 tabular",
								children: s.recruits
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-3 py-3 tabular",
								children: s.fiveStars
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-3 py-3 tabular",
								children: fmtNum(s.avgRating, 1)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-3 py-3 tabular",
								children: fmtNum(s.talentIndex, 1)
							})
						]
					}, s.code)) })]
				})
			})
		})
	] });
}
function CommitList({ commits }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: commits.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
		className: "flex items-center justify-between gap-3 border-b border-line py-2.5 last:border-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/teams/$slug",
			params: { slug: c.teamSlug },
			className: "flex min-h-11 items-center gap-2.5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeamSwatch, { color: c.colorPrimary }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "block font-medium",
				children: c.teamName
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "block text-xs text-muted",
				children: c.conference
			})] })]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "tabular text-sm",
			children: c.commits
		})]
	}, c.teamSlug)) });
}
var $$splitComponentImporter$13 = () => import("./recruiting-BcPNsDUj.mjs");
var Route$16 = createFileRoute("/recruiting")({
	validateSearch: (s) => {
		const y = Number(s.year);
		const year = ALL_YEARS.includes(y) ? y : 2026;
		if (s.tab === "states") {
			const code = parseStateCode(s.code);
			return {
				tab: "states",
				code: code === "TX" ? void 0 : code
			};
		}
		const conf = parseConf(s.conf);
		return {
			year: year === 2026 ? void 0 : year,
			board: s.board === "cycle" ? "cycle" : void 0,
			conf: conf === "All" ? void 0 : conf
		};
	},
	loaderDeps: ({ search }) => ({
		tab: search.tab === "states" ? "states" : void 0,
		code: parseStateCode(search.code)
	}),
	loader: async ({ deps }) => {
		if (deps.tab === "states") {
			const [states, detail] = await Promise.all([listStates(), getStateDetail({ data: { code: deps.code } })]);
			return {
				rows: [],
				states: {
					states,
					detail,
					code: deps.code
				}
			};
		}
		return {
			rows: await listRecruiting(),
			states: null
		};
	},
	component: lazyRouteComponent($$splitComponentImporter$13, "component"),
	head: () => seo({
		path: "/recruiting",
		title: "Recruiting classes · 2027 class rankings, 2023–2026 classes, cycle and pipelines · HASHMARK",
		description: "247Sports Composite recruiting classes for every FBS program: the 2027 class in progress, signed 2023–2026 classes, the four-year cycle next to HX, and recruiting pipelines by state."
	})
});
/**
* Default schedule week for a Chicago civil date (YYYY-MM-DD).
*
* Early buckets stay fixed:
*   Week 0 through 2026-08-30
*   Week 1 through 2026-09-07
*   Week 2 through 2026-09-12
*   Week 3 through 2026-09-20 (Week 3 slate finished Sep 17–19)
*   Week 4 through 2026-09-27 (Wed 2026-09-23 is Week 4)
*
* Later weeks end on successive Sundays (+7 from 2026-09-27) up to
* SCHEDULE_MAX_WEEK. Dates after the last Sunday stay on that cap —
* there is no permanent cap at week 3.
*/
function defaultWeek(ymd, maxWeek = 16) {
	if (ymd <= "2026-08-30") return 0;
	if (ymd <= "2026-09-07") return 1;
	if (ymd <= "2026-09-12") return 2;
	if (ymd <= "2026-09-20") return 3;
	if (ymd <= "2026-09-27") return Math.min(maxWeek, 4);
	let end = "2026-09-27";
	for (let week = 5; week <= maxWeek; week += 1) {
		end = addDaysYmd(end, 7);
		if (ymd <= end) return week;
	}
	return maxWeek;
}
function parseScheduleView(value) {
	if (value === "conf" || value === "conference") return "conf";
	if (value === "top25") return "top25";
	return "all";
}
/**
* ?w= parser for /schedule. Integer weeks clamp into 0..max (w=99 → 15, w=-1 → 0);
* anything else (abc, 1.5, empty) is undefined so the caller falls back to the current week.
* The router merges raw search params into deps, so the loader must run this too.
*/
function parseScheduleWeek(value, max = 16) {
	const n = typeof value === "number" ? value : typeof value === "string" && value.trim() !== "" ? Number(value) : NaN;
	if (!Number.isInteger(n)) return void 0;
	return Math.min(max, Math.max(0, n));
}
/** HX top 25 plus AP ballot teams (ap_rank ≤ 25). */
function top25SlugSet(teams) {
	const slugs = /* @__PURE__ */ new Set();
	for (const t of teams) if (t.hxRank <= 25 || t.apRank != null && t.apRank <= 25) slugs.add(t.slug);
	return slugs;
}
function filterScheduleGames(games, teams, view, conf) {
	if (view === "all") return games;
	if (view === "top25") {
		const top = top25SlugSet(teams);
		return games.filter((g) => top.has(g.homeSlug) || top.has(g.awaySlug));
	}
	const inConference = new Set(teams.filter((t) => inConf(t.conference, conf)).map((t) => t.slug));
	return games.filter((g) => inConference.has(g.homeSlug) || inConference.has(g.awaySlug));
}
var $$splitComponentImporter$12 = () => import("./schedule-JURwNsbj.mjs");
function parseWeek(v) {
	return parseScheduleWeek(v, 16);
}
var Route$15 = createFileRoute("/schedule")({
	validateSearch: (s) => {
		const w = parseWeek(s.w);
		const view = parseScheduleView(s.view);
		const conf = parseConf(s.conf);
		return {
			...w !== void 0 ? { w } : {},
			...view !== "all" ? { view } : {},
			...view === "conf" && conf !== "All" ? { conf } : {}
		};
	},
	loaderDeps: ({ search }) => ({
		w: search.w,
		view: search.view,
		conf: search.conf
	}),
	loader: async ({ deps }) => {
		const week = parseWeek(deps.w) ?? defaultWeek(todayChicago());
		const view = parseScheduleView(deps.view);
		const conf = parseConf(deps.conf);
		const [games, teams] = await Promise.all([listScheduleWeek({ data: { week } }), listTeams()]);
		return {
			week,
			games,
			filtered: filterScheduleGames(games, teams, view, conf),
			teams,
			view,
			conf
		};
	},
	component: lazyRouteComponent($$splitComponentImporter$12, "component"),
	head: () => seo({
		path: "/schedule",
		title: "College football schedule · HX spreads, win odds, Vegas · HASHMARK",
		description: "Every FBS game by week with the HX spread and win probability, the Vegas line where sourced, and FINALs."
	})
});
/** Simulations hub payload: every FBS team's live HX plus raw season stats. Data files stay server-side. */
var getSimHub = createServerFn({ method: "GET" }).handler(createSsrRpc("01ea1b10c9de247fcf77c9b5bd92cc4654c86d9778d74e2b1e2188e3eaba6b05"));
var $$splitComponentImporter$11 = () => import("./sim-DjXjPo2L.mjs").then((n) => n.t);
var Route$14 = createFileRoute("/sim")({
	validateSearch: (s) => ({
		...s.tab === "matchup" ? { tab: "matchup" } : {},
		...typeof s.a === "string" && s.a ? { a: s.a } : {},
		...typeof s.b === "string" && s.b ? { b: s.b } : {},
		...s.venue === "a" || s.venue === "b" ? { venue: s.venue } : {}
	}),
	loader: () => getSimHub(),
	component: lazyRouteComponent($$splitComponentImporter$11, "component"),
	head: () => seo({
		path: "/sim",
		image: "/og/matchup.jpg",
		title: "Simulations · CFP bracket and any-matchup simulator · HASHMARK",
		description: "Pick the 12-team College Football Playoff with live HX lines, run 10,000 bracket simulations, or sim any two FBS teams with a score-margin curve."
	})
});
/** /states merged into /recruiting as the "By state" tab. */
var Route$13 = createFileRoute("/states")({ beforeLoad: ({ search }) => {
	const parsed = parseStateCode(search.code);
	throw redirect({
		to: "/recruiting",
		search: {
			tab: "states",
			code: parsed === "TX" ? void 0 : parsed
		},
		statusCode: 301
	});
} });
var $$splitComponentImporter$10 = () => import("./stats-fSifvNgc.mjs");
var QB_KEY = /^[a-z0-9-]{3,120}$/;
/** Link search with defaults dropped, matching validateSearch (no redirect on crawl). */
var Route$12 = createFileRoute("/stats")({
	validateSearch: (s) => {
		const tab = parseTab(s.tab);
		const conf = parseConf(s.conf);
		const group = COLUMN_SETS[tab].some((c) => c.key === s.group) && s.group !== COLUMN_SETS[tab][0].key ? String(s.group) : void 0;
		return {
			tab: s.tab != null && tab !== "teams" ? tab : void 0,
			conf: conf !== "All" ? conf : void 0,
			group,
			sort: metricOf(tab, String(s.sort)) ? String(s.sort) : void 0,
			dir: s.dir === "worst" ? "worst" : void 0,
			qb: tab === "qb" && typeof s.qb === "string" && QB_KEY.test(s.qb) ? s.qb : void 0
		};
	},
	loaderDeps: ({ search }) => ({
		tab: search.tab ?? "teams",
		qb: search.qb
	}),
	loader: async ({ deps }) => {
		const [stats, desk, landscape] = await Promise.all([
			getStatsTab({ data: { tab: deps.tab } }),
			deps.tab === "qb" ? getQbDesk({ data: { qb: deps.qb } }) : Promise.resolve(null),
			deps.tab === "teams" ? getLandscape() : Promise.resolve(null)
		]);
		return {
			...stats,
			desk,
			landscape
		};
	},
	component: lazyRouteComponent($$splitComponentImporter$10, "component"),
	head: () => seo({
		path: "/stats",
		title: "CFB stats explorer · EPA, success rate, havoc, box stats · HASHMARK",
		description: "2026 FBS team and player stats: opponent-adjusted EPA, success rate, havoc and box stats, plus the HASHMARK QB Desk: any QB's last game, rank moves and game-by-game EPA."
	})
});
/** Column widths shared by the sticky header strip and the body table. */
/** Phone row: the sorted stat up top, the rest of the column set as a shaded grid. */
var $$splitComponentImporter$9 = () => import("./stories-CVlvgqTH.mjs");
var Route$11 = createFileRoute("/stories")({
	loader: () => listStories(),
	component: lazyRouteComponent($$splitComponentImporter$9, "component"),
	head: () => seo({
		path: "/stories",
		title: "Story archive · HASHMARK",
		description: "HASHMARK game notes and weekly tapes from earlier in the 2026 college football season, kept as written."
	})
});
var SORTS = [
	{
		key: "sor",
		label: "Strength of record"
	},
	{
		key: "played",
		label: "Schedule played"
	},
	{
		key: "remaining",
		label: "Schedule left"
	}
];
var $$splitComponentImporter$8 = () => import("./strength-BqwfFvYi.mjs");
var Route$10 = createFileRoute("/strength")({
	validateSearch: (s) => {
		const conf = parseConf(s.conf);
		const sort = SORTS.some((x) => x.key === s.sort) && s.sort !== "sor" ? s.sort : void 0;
		return {
			...conf !== "All" ? { conf } : {},
			...sort ? { sort } : {}
		};
	},
	loader: async () => {
		const [teams, sor] = await Promise.all([listTeams(), getSorBoard()]);
		return {
			teams,
			sor
		};
	},
	component: lazyRouteComponent($$splitComponentImporter$8, "component"),
	head: () => seo({
		path: "/strength",
		title: "Strength of record and schedule · every FBS team · HASHMARK",
		description: "Strength of record (wins above what a No. 25 HX team would get on the same schedule) and strength of schedule played and remaining, from current HX ratings and the real 2026 slate."
	})
});
var $$splitComponentImporter$7 = () => import("./talent-5krXUSyX.mjs");
var Route$9 = createFileRoute("/talent")({
	validateSearch: (s) => {
		const conf = parseConf(s.conf);
		return {
			board: s.board === "size" || s.board === "results" ? s.board : void 0,
			conf: conf === "All" ? void 0 : conf
		};
	},
	loader: async () => listTeams(),
	component: lazyRouteComponent($$splitComponentImporter$7, "component"),
	head: () => seo({
		path: "/talent",
		title: "Roster talent vs results · two-deep composite, 247 team talent, HX and records · HASHMARK",
		description: "Two-deep roster talent for every FBS team (247 composite, transfers included), 247 team talent next to HX rank and record (who is playing above or below its roster), and the measurables size board."
	})
});
/** Old Edge URLs (/edge/board, /edge/unlock, /edge/sim, …) permanently redirect to the board. */
var Route$8 = createFileRoute("/edge/$")({ beforeLoad: () => {
	throw redirect({
		to: "/",
		statusCode: 301
	});
} });
/** There is no /games index: each game lives at /games/<date>-<away>-at-<home>. The bare path goes to the schedule. */
var Route$7 = createFileRoute("/games/")({ beforeLoad: () => {
	throw redirect({
		to: "/schedule",
		statusCode: 301
	});
} });
/** Bowl / CFP first-round label for a stamped postseason game (data/postseason_2026_schedule.json), else null. */
function postseasonOf(g) {
	return postseasonGame({
		kickoffDate: String(g.kickoffDate).slice(0, 10),
		awaySlug: g.away.slug,
		homeSlug: g.home.slug
	});
}
/** One FBS–FBS game from the games table, its frozen pregame HX grade, and the cached CFBD box (FINALs only). */
var getGamePage = createServerFn({ method: "GET" }).validator(object({ key: string().min(1).max(120) })).handler(createSsrRpc("abbcd1d8320134b5980dcde52a6634c25897891df0c2e0b703446b41a255ccf9"));
var $$splitComponentImporter$6 = () => import("./games._key-Bhu_38Ct.mjs");
var Route$6 = createFileRoute("/games/$key")({
	loader: async ({ params }) => {
		const page = await getGamePage({ data: { key: params.key } });
		if (!page) throw notFound();
		if ("redirect" in page) throw redirect({
			to: "/games/$key",
			params: { key: page.redirect },
			statusCode: 301
		});
		return page;
	},
	component: lazyRouteComponent($$splitComponentImporter$6, "component"),
	head: ({ loaderData, params }) => {
		const g = loaderData;
		const final = g && g.homeScore != null && g.awayScore != null && g.status === "final";
		const post = g ? postseasonOf(g) : null;
		return seo({
			path: `/games/${params.key}`,
			image: g && cards_default.games.includes(g.key) ? `/og/games/${g.key}.jpg` : void 0,
			title: g ? `${g.away.shortName} ${final ? g.awayScore : ""} at ${g.home.shortName} ${final ? g.homeScore : ""} · ${final ? "box score, EPA, HX grade" : "HX line"} · HASHMARK`.replace(/\s+/g, " ") : "Game · HASHMARK",
			description: g ? `${g.away.name} at ${g.home.name}, ${post ? `${post.label}, ` : ""}${g.kickoffDate}: ${final ? "final score, advanced box score (EPA per play, success rate, explosiveness, line yards) and the frozen pregame HX line" : "kickoff, Vegas line and the HX matchup"}.` : "HASHMARK game page."
		});
	}
});
/**
* Five Factors board (client-safe, pure). One row per FBS team, five real stats per side, each with its
* FBS rank. Nothing is blended: no composite score, no second rating. HX is the only rating on HASHMARK.
*
* Factors: efficiency (success rate), explosiveness (IsoPPP), field position (average drive start),
* finishing drives (points per scoring chance) and turnovers (turnover margin per game).
* Values are raw season numbers from CollegeFootballData (turnovers from the official box), not opponent-adjusted.
*/
var FF_FACTORS = [
	{
		key: "sr",
		label: "Efficiency",
		short: "Success rate",
		what: {
			off: "Success rate: share of plays that gain enough to keep the offense on schedule.",
			def: "Success rate allowed: share of opponent plays that were successful."
		},
		hi: {
			off: true,
			def: false
		},
		digits: 1,
		suffix: "%",
		playLevel: true
	},
	{
		key: "xpl",
		label: "Explosiveness",
		short: "Explosiveness",
		what: {
			off: "Explosiveness (IsoPPP): average points added on successful plays, so big plays count more.",
			def: "Explosiveness allowed (IsoPPP): average points the opponent added on its successful plays."
		},
		hi: {
			off: true,
			def: false
		},
		digits: 3,
		suffix: "",
		playLevel: true
	},
	{
		key: "fp",
		label: "Field position",
		short: "Avg start",
		what: {
			off: "Average drive start as an own-yard line. Higher means the offense starts closer to scoring.",
			def: "Average drive start for opponents as their own-yard line. Lower means opponents start deeper."
		},
		hi: {
			off: true,
			def: false
		},
		digits: 1,
		suffix: "",
		playLevel: false
	},
	{
		key: "ppo",
		label: "Finishing drives",
		short: "Pts / chance",
		what: {
			off: "Points per scoring chance: average points on drives that reach the opponent's 40 or closer.",
			def: "Points allowed per opponent scoring chance (drives that reach this defense's 40 or closer)."
		},
		hi: {
			off: true,
			def: false
		},
		digits: 2,
		suffix: "",
		playLevel: false
	},
	{
		key: "tom",
		label: "Turnovers",
		short: "TO margin / G",
		what: {
			off: "Turnover margin per game: takeaways minus giveaways, from the official box.",
			def: "Turnover margin per game: takeaways minus giveaways, from the official box."
		},
		hi: {
			off: true,
			def: true
		},
		digits: 2,
		suffix: "",
		playLevel: false
	}
];
var FF_KEYS = FF_FACTORS.map((f) => f.key);
var DEFAULT_FF_DIR = "best";
var ffFactor = (k) => FF_FACTORS.find((f) => f.key === k);
var parseFfSort = (v) => FF_KEYS.includes(v) ? v : "sr";
var parseFfSide = (v) => v === "def" ? "def" : "off";
var parseFfWindow = (v) => v === "out" || v === "nogt" ? "nogt" : "all";
var parseFfDir = (v) => v === "worst" ? "worst" : DEFAULT_FF_DIR;
/** Raw value of one factor for one team, or null. */
function ffValue(row, key, side, win) {
	if (key === "tom") return row.tom == null || !row.g ? null : row.tom / row.g;
	return row[win][side][key];
}
/** 1-based competition rank (ties share the better rank), best = 1. Null value has no rank. */
function rankOf(value, all, hi) {
	if (value == null) return null;
	let better = 0;
	for (const v of all) if (v != null && (hi ? v > value : v < value)) better += 1;
	return better + 1;
}
function buildFfRows(rows, side, win) {
	const n = rows.length;
	const col = {};
	for (const f of FF_FACTORS) col[f.key] = rows.map((r) => ffValue(r, f.key, side, win));
	return rows.map((r, i) => {
		const cells = {};
		for (const f of FF_FACTORS) {
			const v = col[f.key][i];
			const fbsRank = rankOf(v, col[f.key], f.hi[side]);
			cells[f.key] = {
				v,
				fbsRank,
				pct: fbsRank == null || n < 2 ? null : Math.round((n - fbsRank) / (n - 1) * 100)
			};
		}
		return {
			...r,
			rank: null,
			fbsRank: null,
			cells
		};
	});
}
function viewFf(rows, opts = {}) {
	const side = opts.side ?? "off";
	const win = opts.win ?? "all";
	const scope = opts.scope ?? "fbs";
	const sort = opts.sort ?? "sr";
	const dir = opts.dir ?? "best";
	const f = ffFactor(sort);
	const pool = buildFfRows(rows, side, win).filter((r) => inLeaderScope(r.conference, scope));
	const vals = pool.map((r) => r.cells[sort].v);
	const ranked = pool.map((r) => ({
		...r,
		rank: rankOf(r.cells[sort].v, vals, f.hi[side]),
		fbsRank: r.cells[sort].fbsRank
	}));
	const sign = (f.hi[side] ? -1 : 1) * (dir === "best" ? 1 : -1);
	ranked.sort((a, b) => {
		const x = a.cells[sort].v;
		const y = b.cells[sort].v;
		if (x == null && y == null) return a.name.localeCompare(b.name);
		if (x == null) return 1;
		if (y == null) return -1;
		return sign * (x - y) || a.name.localeCompare(b.name);
	});
	return {
		n: pool.length,
		fbsN: rows.length,
		rows: ranked
	};
}
function fmtFf(f, v) {
	if (v == null) return "—";
	const s = v.toFixed(f.digits);
	return f.key === "tom" && v > 0 ? `+${s}` : `${s}${f.suffix}`;
}
/** Search object with defaults dropped, so the bare board URL stays canonical. */
function ffSearch(side, win, scope, sort, dir) {
	const s = {};
	if (side !== "off") s.side = side;
	if (win === "nogt") s.garbage = "out";
	if (scope !== "fbs") s.scope = scope;
	if (sort !== "sr") s.sort = sort;
	if (dir !== "best") s.dir = dir;
	return s;
}
var $$splitComponentImporter$5 = () => import("./stats_.five-factors-BJrEwSWl.mjs");
var Route$5 = createFileRoute("/stats_/five-factors")({
	validateSearch: (s) => {
		const side = parseFfSide(s.side);
		const garbage = parseFfWindow(s.garbage);
		const scope = parseLeaderScope(s.scope);
		const sort = parseFfSort(s.sort);
		const dir = parseFfDir(s.dir);
		return {
			side: s.side != null && side !== "off" ? side : void 0,
			garbage: garbage === "nogt" ? "out" : void 0,
			scope: s.scope != null && scope !== "fbs" ? scope : void 0,
			sort: s.sort != null && sort !== "sr" ? sort : void 0,
			dir: s.dir != null && dir !== "best" ? dir : void 0
		};
	},
	loader: () => getFiveFactors(),
	component: lazyRouteComponent($$splitComponentImporter$5, "component"),
	head: () => seo({
		path: "/stats/five-factors",
		title: "Five Factors · efficiency, explosiveness, field position, finishing, turnovers · HASHMARK",
		description: "All 138 FBS teams on the Five Factors of winning: success rate, explosiveness, average drive start, points per scoring chance and turnover margin, offense and defense, with and without garbage time. Real numbers and FBS ranks, no blended score."
	})
});
var $$splitComponentImporter$4 = () => import("./stats_.qb-leaders-BeKCKDLF.mjs");
var Route$4 = createFileRoute("/stats_/qb-leaders")({
	validateSearch: (s) => {
		const scope = parseLeaderScope(s.scope);
		const sort = parseLeaderSort(s.sort);
		const dir = parseLeaderDir(s.dir);
		return {
			scope: s.scope != null && scope !== "fbs" ? scope : void 0,
			sort: s.sort != null && sort !== "tepa" ? sort : void 0,
			dir: s.dir != null && dir !== "best" ? dir : void 0
		};
	},
	loader: () => getQbLeaders({ data: {} }),
	component: lazyRouteComponent($$splitComponentImporter$4, "component"),
	head: () => seo({
		path: "/stats/qb-leaders",
		title: "QB stat leaderboard · total EPA, efficiency, FBS ranks · HASHMARK",
		description: "Every qualified FBS quarterback sorted by total EPA, with EPA per dropback, passing efficiency, yards, TDs and FBS ranks. Filter by Power 4, Group of 5 or conference. A stat leaderboard, not a rating or a Heisman prediction."
	})
});
var $$splitComponentImporter$3 = () => import("./stats_.receiving-leaders-DHSoq08_.mjs");
var Route$3 = createFileRoute("/stats_/receiving-leaders")({
	validateSearch: (s) => {
		const group = parsePosGroup("rec", s.group);
		const scope = parseLeaderScope(s.scope);
		const sort = parsePosSort("rec", s.sort);
		const dir = parseLeaderDir(s.dir);
		return {
			group: s.group != null && group !== DEFAULT_POS_GROUP["rec"] ? group : void 0,
			scope: s.scope != null && scope !== "fbs" ? scope : void 0,
			sort: s.sort != null && sort !== DEFAULT_POS_SORT["rec"] ? sort : void 0,
			dir: s.dir != null && dir !== "best" ? dir : void 0
		};
	},
	loader: () => getPosLeaders({ data: { pos: "rec" } }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component"),
	head: () => seo({
		path: "/stats/receiving-leaders",
		title: "Receiving stat leaderboard · yards, EPA per target, FBS ranks · HASHMARK",
		description: "Every qualified FBS receiver, tight end and back sorted by one real stat: receiving yards, receptions, yards per catch, TDs, total receiving EPA and EPA per target, each with its FBS rank. Filter by position group, Power 4, Group of 5 or conference. A stat leaderboard, not a rating."
	})
});
var POS = "rush";
var $$splitComponentImporter$2 = () => import("./stats_.rushing-leaders-D4ltWFYa.mjs");
var Route$2 = createFileRoute("/stats_/rushing-leaders")({
	validateSearch: (s) => {
		const group = parsePosGroup(POS, s.group);
		const scope = parseLeaderScope(s.scope);
		const sort = parsePosSort(POS, s.sort);
		const dir = parseLeaderDir(s.dir);
		return {
			group: s.group != null && group !== DEFAULT_POS_GROUP["rush"] ? group : void 0,
			scope: s.scope != null && scope !== "fbs" ? scope : void 0,
			sort: s.sort != null && sort !== DEFAULT_POS_SORT["rush"] ? sort : void 0,
			dir: s.dir != null && dir !== "best" ? dir : void 0
		};
	},
	loader: () => getPosLeaders({ data: { pos: POS } }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component"),
	head: () => seo({
		path: "/stats/rushing-leaders",
		title: "Rushing stat leaderboard · yards, EPA per rush, FBS ranks · HASHMARK",
		description: "Every qualified FBS running back and rushing QB sorted by one real stat: rushing yards, yards per carry, TDs, total rushing EPA and EPA per rush, each with its FBS rank. Filter by position group, Power 4, Group of 5 or conference. A stat leaderboard, not a rating."
	})
});
var $$splitComponentImporter$1 = () => import("./stories_._slug-D14Xf5IO.mjs");
var Route$1 = createFileRoute("/stories_/$slug")({
	loader: ({ params }) => {
		const story = getStory(params.slug);
		if (!story) throw notFound();
		return story;
	},
	component: lazyRouteComponent($$splitComponentImporter$1, "component"),
	head: ({ loaderData, params }) => seo({
		path: `/stories/${params.slug}`,
		title: loaderData ? `${loaderData.headline} · HASHMARK` : "Story · HASHMARK",
		description: loaderData?.dek ?? "A HASHMARK college football story."
	})
});
/** HX by week for one team (refit history; newcomers start the week they joined the board). */
var getHxHistory = createServerFn({ method: "GET" }).validator(object({ slug: string().min(1).max(80) })).handler(createSsrRpc("f55452d4f3f77cab0f95a24b56e8bed8434a482e94fed743291a342313100904"));
var $$splitComponentImporter = () => import("./teams._slug-CC2jwtRm.mjs");
var Route = createFileRoute("/teams/$slug")({
	loader: async ({ params }) => {
		const [data, advanced, sor, hxHistory, coordinators, landscape] = await Promise.all([
			getTeam({ data: { slug: params.slug } }),
			getTeamAdvanced({ data: { slug: params.slug } }),
			getSorBoard(),
			getHxHistory({ data: { slug: params.slug } }),
			getTeamCoordinators({ data: { slug: params.slug } }),
			getLandscape()
		]);
		if (!data) throw notFound();
		return {
			...data,
			advanced,
			hxHistory,
			coordinators,
			landscape,
			sor: sor.rows.find((r) => r.slug === params.slug) ?? null
		};
	},
	component: lazyRouteComponent($$splitComponentImporter, "component"),
	head: ({ loaderData, params }) => seo({
		path: `/teams/${params.slug}`,
		image: cards_default.teams.includes(params.slug) ? `/og/teams/${params.slug}.jpg` : void 0,
		title: loaderData ? `${loaderData.team.name} ${loaderData.team.mascot} · HX rating, schedule, stats · HASHMARK` : "Team · HASHMARK",
		description: loaderData ? `${loaderData.team.name}: HX rank #${loaderData.team.hxRank}, record, schedule with HX spreads, playoff make-field odds, and HX vs results.` : "HASHMARK team page."
	})
});
/** 2026 FBS newcomers (0093): no preseason profile rows, so no talent, class, size, or two-deep panels. */
var IndexRoute = Route$29.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$30
});
var AccuracyRoute = Route$28.update({
	id: "/accuracy",
	path: "/accuracy",
	getParentRoute: () => Route$30
});
var CoachesRoute = Route$27.update({
	id: "/coaches",
	path: "/coaches",
	getParentRoute: () => Route$30
});
var ConferencesRoute = Route$26.update({
	id: "/conferences",
	path: "/conferences",
	getParentRoute: () => Route$30
});
var CoordinatorsRoute = Route$25.update({
	id: "/coordinators",
	path: "/coordinators",
	getParentRoute: () => Route$30
});
var DeskRoute = Route$24.update({
	id: "/desk",
	path: "/desk",
	getParentRoute: () => Route$30
});
var EdgeRoute = Route$23.update({
	id: "/edge",
	path: "/edge",
	getParentRoute: () => Route$30
});
var LogosRoute = Route$22.update({
	id: "/logos",
	path: "/logos",
	getParentRoute: () => Route$30
});
var MatchupRoute = Route$21.update({
	id: "/matchup",
	path: "/matchup",
	getParentRoute: () => Route$30
});
var ModelRoute = Route$20.update({
	id: "/model",
	path: "/model",
	getParentRoute: () => Route$30
});
var PickemRoute = Route$19.update({
	id: "/pickem",
	path: "/pickem",
	getParentRoute: () => Route$30
});
var PlaybookRoute = Route$18.update({
	id: "/playbook",
	path: "/playbook",
	getParentRoute: () => Route$30
});
var RankingsRoute = Route$17.update({
	id: "/rankings",
	path: "/rankings",
	getParentRoute: () => Route$30
});
var RecruitingRoute = Route$16.update({
	id: "/recruiting",
	path: "/recruiting",
	getParentRoute: () => Route$30
});
var ScheduleRoute = Route$15.update({
	id: "/schedule",
	path: "/schedule",
	getParentRoute: () => Route$30
});
var SimRoute = Route$14.update({
	id: "/sim",
	path: "/sim",
	getParentRoute: () => Route$30
});
var StatesRoute = Route$13.update({
	id: "/states",
	path: "/states",
	getParentRoute: () => Route$30
});
var StatsRoute = Route$12.update({
	id: "/stats",
	path: "/stats",
	getParentRoute: () => Route$30
});
var StoriesRoute = Route$11.update({
	id: "/stories",
	path: "/stories",
	getParentRoute: () => Route$30
});
var StrengthRoute = Route$10.update({
	id: "/strength",
	path: "/strength",
	getParentRoute: () => Route$30
});
var TalentRoute = Route$9.update({
	id: "/talent",
	path: "/talent",
	getParentRoute: () => Route$30
});
var EdgeSplatRoute = Route$8.update({
	id: "/$",
	path: "/$",
	getParentRoute: () => EdgeRoute
});
var GamesIndexRoute = Route$7.update({
	id: "/games/",
	path: "/games/",
	getParentRoute: () => Route$30
});
var GamesKeyRoute = Route$6.update({
	id: "/games/$key",
	path: "/games/$key",
	getParentRoute: () => Route$30
});
var StatsFiveFactorsRoute = Route$5.update({
	id: "/stats_/five-factors",
	path: "/stats/five-factors",
	getParentRoute: () => Route$30
});
var StatsQbLeadersRoute = Route$4.update({
	id: "/stats_/qb-leaders",
	path: "/stats/qb-leaders",
	getParentRoute: () => Route$30
});
var StatsReceivingLeadersRoute = Route$3.update({
	id: "/stats_/receiving-leaders",
	path: "/stats/receiving-leaders",
	getParentRoute: () => Route$30
});
var StatsRushingLeadersRoute = Route$2.update({
	id: "/stats_/rushing-leaders",
	path: "/stats/rushing-leaders",
	getParentRoute: () => Route$30
});
var StoriesSlugRoute = Route$1.update({
	id: "/stories_/$slug",
	path: "/stories/$slug",
	getParentRoute: () => Route$30
});
var TeamsSlugRoute = Route.update({
	id: "/teams/$slug",
	path: "/teams/$slug",
	getParentRoute: () => Route$30
});
var EdgeRouteChildren = { EdgeSplatRoute };
var rootRouteChildren = {
	IndexRoute,
	AccuracyRoute,
	CoachesRoute,
	ConferencesRoute,
	CoordinatorsRoute,
	DeskRoute,
	EdgeRoute: EdgeRoute._addFileChildren(EdgeRouteChildren),
	LogosRoute,
	MatchupRoute,
	ModelRoute,
	PickemRoute,
	PlaybookRoute,
	RankingsRoute,
	RecruitingRoute,
	ScheduleRoute,
	SimRoute,
	StatesRoute,
	StatsRoute,
	StoriesRoute,
	StrengthRoute,
	TalentRoute,
	GamesKeyRoute,
	StatsFiveFactorsRoute,
	StatsQbLeadersRoute,
	StatsReceivingLeadersRoute,
	StatsRushingLeadersRoute,
	StoriesSlugRoute,
	TeamsSlugRoute,
	GamesIndexRoute
};
var routeTree = Route$30._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		defaultErrorComponent: AppErrorComponent
	});
}
//#endregion
export { COL_LABEL as $, teamLogoSrc as $t, LineStat as A, getPlayerGameLog as At, postseasonGame as B, CONFS as Bt, Route$15 as C, confRace as Ct, CompareRow as D, decidedOrder as Dt, StatesTab as E, conf_champions_2026_default as Et, Stat as F, featuredSlateWeek as Ft, PLAYS as G, TeamSelect as Gt, Route$17 as H, PageHead as Ht, TeamLink as I, isNotableSpreadGap as It, Route$19 as J, fmtHeight as Jt, PLAY_CATEGORIES as K, apLabel as Kt, TeamMark as L, selectWeekScopedFeatured as Lt, RankMove as M, CFP_STAMP as Mt, RankNum as N, favoriteLine as Nt, DeltaChip as O, fmtOdds as Ot, RankSpark as P, featuredBook as Pt, Route$27 as Q, parseConf as Qt, WinBar as R, vegasParts as Rt, Route$14 as S, confChampion as St, Route$16 as T, confRacesMeta as Tt, Route$18 as U, Panel as Ut, YEARS as V, ConfPills as Vt, DEFAULT_PLAY as W, PinButton as Wt, Route$25 as X, fmtPct as Xt, Route$21 as Y, fmtNum as Yt, Route$26 as Z, inConf as Zt, Route$9 as _, parsePicks as _t, POS as a, signed as at, Route$11 as b, ALL_RACES_DECIDED as bt, Route$5 as c, yearsText as ct, ffFactor as d, postseasonGameEither as dt, usePinnedTeam as en, coachSearch as et, ffSearch as f, WEEK0_SLATE as ft, postseasonOf as g, isLocked as gt, Route$6 as h, cardStats as ht, Route$2 as i, recordText as it, MixBar as j, AP_STAMP as jt, DeskChip as k, parseRaceConf as kt, postseasonBye as l, Route$28 as lt, viewFf as m, PICKEM_WEEKS as mt, Route as n, parseCol as nt, Route$3 as o, tone as ot, fmtFf as p, PICKEM_STORAGE_KEY as pt, PLAY_CATEGORY as q, cn as qt, Route$1 as r, pctText as rt, Route$4 as s, viewRows as st, router_exports as t, deltas as tt, FF_FACTORS as u, Route$29 as ut, Route$10 as v, scorePicks as vt, defaultWeek as w, confRaceFor as wt, Route$12 as x, RACE_CONFS as xt, SORTS as y, shareText as yt, ALL_YEARS as z, Button as zt };
