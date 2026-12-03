/**
 * Shared page body for the rusher and receiver stat leaderboards (/stats/rushing-leaders,
 * /stats/receiving-leaders), plus the position switch used on those pages and the QB leaderboard.
 * Real season stats only, each column with its FBS rank inside the chosen position group.
 */
import { Link, useNavigate } from "@tanstack/react-router";
import { Fragment, useEffect, useMemo, useState } from "react";
import { PageHead, Panel } from "@/components/shell";
import { TeamMark } from "@/components/marks";
import { DEFAULT_LEADER_DIR, DEFAULT_LEADER_SCOPE, isConfScope, LEADER_CONFS, LEADER_POOLS, SCOPE_LABEL, parseLeaderScope, type LeaderDir, type LeaderScope } from "@/lib/cfb/qb-leaders";
import {
  blankEpa,
  DEFAULT_POS_GROUP,
  DEFAULT_POS_SORT,
  POS_COLS,
  POS_GROUPS,
  parsePosSort,
  posGroup,
  posMetric,
  posSearch,
  viewPos,
  type PosBase,
  type PosBoard,
  type PosCol,
  type PosRow,
  type PosSearch,
} from "@/lib/cfb/player-leaders";
import { fmtStat, QUALIFY, SOURCE_LABEL } from "@/lib/cfb/stats";
import { GameLogPanel, GameLogToggle } from "@/components/player-game-log";
import { cn } from "@/lib/utils";

const PAGE = 25;
export const POS_PATH = { rush: "/stats/rushing-leaders", rec: "/stats/receiving-leaders" } as const;
type Path = (typeof POS_PATH)[PosBoard];

const SORT_LABEL: Record<PosBoard, Record<string, string>> = {
  rush: { yds: "Rushing yards", ypg: "Rush yards per game", att: "Carries", ypc: "Yards per carry", td: "Rushing TDs", tepa: "Total rushing EPA", epa: "EPA per rush", use: "Rush usage" },
  rec: { yds: "Receiving yards", ypg: "Receiving yards per game", rec: "Receptions", ypr: "Yards per reception", td: "Receiving TDs", tepa: "Total receiving EPA", epa: "EPA per target", use: "Target usage" },
};

/** Lowercase a label's first letter for mid-sentence use, leaving acronyms (EPA) alone. */
const lc = (x: string) => (x.length > 1 && x[1] === x[1].toLowerCase() ? x[0].toLowerCase() + x.slice(1) : x);

const pill = (on: boolean) =>
  cn(
    "inline-flex h-10 flex-1 items-center justify-center whitespace-nowrap rounded-lg px-3 text-[13px] font-medium transition-colors sm:flex-none sm:px-4 sm:text-sm",
    on ? "bg-fg text-bg" : "text-muted hover:text-fg",
  );

/** QBs · Rushers · Receivers switch shown at the top of each leaderboard. */
export function PositionSwitch({ active }: { active: "qb" | PosBoard }) {
  return (
    <nav className="mb-4 flex max-w-full overflow-x-auto rounded-xl bg-raised p-1 sm:inline-flex" aria-label="Leaderboard position">
      <Link to="/stats/qb-leaders" aria-current={active === "qb" ? "page" : undefined} className={pill(active === "qb")}>
        QBs
      </Link>
      <Link to="/stats/rushing-leaders" aria-current={active === "rush" ? "page" : undefined} className={pill(active === "rush")}>
        Rushers
      </Link>
      <Link to="/stats/receiving-leaders" aria-current={active === "rec" ? "page" : undefined} className={pill(active === "rec")}>
        Receivers
      </Link>
    </nav>
  );
}

/** Stats-window, end-of-season, and portal framing. Postseason items drop off once the stats date passes them. */
export function SeasonFraming({ asOf }: { asOf: string }) {
  const pending = [
    { d: "2026-12-05", t: "conference championship games (Sat Dec 5)" },
    { d: "2026-12-12", t: "Army–Navy (Sat Dec 12)" },
  ].filter((x) => asOf < x.d);
  const pendingText = [...pending.map((x) => x.t), "bowls and the College Football Playoff"];
  const list = pendingText.length > 1 ? `${pendingText.slice(0, -1).join(", ")} and ${pendingText.at(-1)}` : pendingText[0];
  return (
    <Panel className="mb-4">
      <h2 className="font-display text-lg">Season to date, end of season, and the portal</h2>
      <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-muted">
        <li>
          <span className="text-fg">Season to date through {asOf}.</span> These are regular-season numbers. Not in yet: {list}. The boards
          update with each stats refresh, so the last regular-season refresh is the end-of-regular-season comparison.
        </li>
        <li>
          <span className="text-fg">Transfer-portal comparisons are not here yet.</span> The portal window opens in January. Once real
          entries and commitments are public, movers can be compared on these same stats. Nothing is projected before then.
        </li>
      </ul>
    </Panel>
  );
}

export function PosLeadersBoard({
  pos,
  asOf,
  base,
  search,
}: {
  pos: PosBoard;
  asOf: string;
  base: PosBase[];
  search: PosSearch;
}) {
  const path: Path = POS_PATH[pos];
  const navigate = useNavigate();
  const group = search.group ?? DEFAULT_POS_GROUP[pos];
  const scope = search.scope ?? DEFAULT_LEADER_SCOPE;
  const sort = search.sort ?? DEFAULT_POS_SORT[pos];
  const dir = search.dir ?? DEFAULT_LEADER_DIR;
  const g = posGroup(pos, group);
  const sm = posMetric(pos, sort);
  const cols = POS_COLS[pos] as readonly PosCol[];
  const view = useMemo(() => viewPos(pos, base, { group, scope, sort, dir }), [pos, base, group, scope, sort, dir]);
  const { n, groupN, rows } = view;
  const blank = useMemo(() => blankEpa(pos, base, group), [pos, base, group]);
  const [showAll, setShowAll] = useState(false);
  const [openLogs, setOpenLogs] = useState<Set<string>>(() => new Set());
  const toggleLog = (key: string) =>
    setOpenLogs((s) => {
      const next = new Set(s);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  const logId = (key: string, at: "m" | "d") => `log-${at}-${key.replace(/[^a-zA-Z0-9]+/g, "-")}`;
  useEffect(() => {
    setShowAll(false);
  }, [group, scope, sort, dir]);
  const shown = showAll ? rows : rows.slice(0, PAGE);
  const q = QUALIFY[pos]!;
  const scopeName = SCOPE_LABEL[scope];
  const go = (s: PosSearch) => void navigate({ to: path, search: s, resetScroll: false });
  const href = (s: PosSearch) => ({ to: path, search: s, resetScroll: false }) as const;
  const title = pos === "rush" ? "Rushing stat leaderboard" : "Receiving stat leaderboard";
  const volUnit = pos === "rush" ? "car" : "rec";
  const poolPhrase = scope === "fbs" ? `${n} qualified FBS ${g.plural}` : `${n} qualified ${scopeName} ${g.plural}`;

  return (
    <div>
      <PageHead
        kicker={`2026 season · stats through ${asOf}`}
        title={title}
        lede={`${poolPhrase}, sorted by ${lc(SORT_LABEL[pos][sort])}, ${dir === "best" ? "best first" : "worst first"}. Every other number shows its FBS rank among the ${groupN} qualified ${g.plural}. Real season stats only: no player score, no second rating.`}
      />
      <PositionSwitch active={pos} />

      <Panel className="mb-4">
        <h2 className="font-display text-lg">How to read it</h2>
        <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-muted">
          <li>
            <span className="text-fg">The # column is the rank in this view</span> (best to worst on the sort stat
            {scope === "fbs" ? "" : `, among ${scopeName} ${g.plural}`}). When you filter by conference, the FBS rank sits under it.
          </li>
          <li>
            <span className="text-fg">Small numbers next to each stat are FBS ranks</span> among the {groupN} qualified {g.plural} ({q.perGame}+{" "}
            {q.unit} per team game). Positions are as listed in the official box (cfbstats).{" "}
            {pos === "rush"
              ? "Running backs include fullbacks and slotbacks. QB carries follow NCAA rules, so sacks count as carries and sack yards come off rushing yards."
              : "Backs include fullbacks and slotbacks."}
          </li>
          <li>
            <span className="text-fg">Sorted by one stat; nothing is blended.</span> Default is {lc(SORT_LABEL[pos][DEFAULT_POS_SORT[pos]])} from the
            official box. EPA (expected points added) is from CollegeFootballData play-by-play, raw (not opponent-adjusted), so schedule matters.{" "}
            {pos === "rush" ? "Rushing EPA covers the player's carries only." : "Receiving EPA counts every pass thrown to the player (targets), caught or not."}
          </li>
          {blank > 0 ? (
            <li>
              <span className="text-fg">
                EPA is blank for {blank} of the {groupN} qualified {g.plural}
              </span>
              : CFBD play-by-play covered less than 70% of their box volume, or the name could not be matched. They sort last on EPA columns.
            </li>
          ) : null}
          <li>
            <span className="text-fg">Yds by game</span> has one bar per team game, oldest to newest, on a 0–200 yard scale. Green bars are 200+
            yard games, red ticks are zero or negative, and dots are games with no {pos === "rush" ? "carry" : "catch"} in the box. Tap it for the
            game-by-game log. Game lines come from CollegeFootballData box scores; the log shows the official season line next to them whenever
            the two differ, and ≠ marks the few players whose game boxes are more than a stat correction off.
          </li>
          <li>Team record and HX rank are current and shown as context only. HX is the only rating on HASHMARK.</li>
        </ul>
      </Panel>

      <div className="mb-3 flex flex-col gap-3">
        <div className="flex max-w-full overflow-x-auto rounded-xl bg-raised p-1 sm:self-start" role="tablist" aria-label="Position group">
          {POS_GROUPS[pos].map((x) => (
            <Link key={x.key} {...href(posSearch(pos, x.key, scope, sort, dir))} role="tab" aria-selected={group === x.key} className={pill(group === x.key)}>
              {x.label}
            </Link>
          ))}
        </div>
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="flex max-w-full shrink-0 overflow-x-auto rounded-xl bg-raised p-1" role="tablist" aria-label="Pool">
            {LEADER_POOLS.map((k) => (
              <Link key={k} {...href(posSearch(pos, group, k, sort, dir))} role="tab" aria-selected={scope === k} className={pill(scope === k)}>
                {SCOPE_LABEL[k]}
              </Link>
            ))}
          </div>
          <div className="flex flex-1 flex-col gap-2 sm:flex-row">
            <label className="relative flex-1 sm:max-w-56">
              <span className="sr-only">Conference</span>
              <select
                value={isConfScope(scope) ? scope : ""}
                onChange={(e) => go(posSearch(pos, group, e.target.value ? parseLeaderScope(e.target.value) : "fbs", sort, dir))}
                className="h-12 w-full rounded-xl bg-raised px-3 text-sm text-fg"
              >
                <option value="">{isConfScope(scope) ? "All FBS" : "Conference"}</option>
                {LEADER_CONFS.map((c) => (
                  <option key={c} value={c}>
                    {SCOPE_LABEL[c]}
                  </option>
                ))}
              </select>
            </label>
            <label className="relative flex-1 sm:max-w-64 lg:hidden">
              <span className="sr-only">Sort by</span>
              <select
                value={sort}
                onChange={(e) => go(posSearch(pos, group, scope, parsePosSort(pos, e.target.value), "best"))}
                className="h-12 w-full rounded-xl bg-raised px-3 text-sm text-fg"
              >
                {cols.map((k) => (
                  <option key={k} value={k}>
                    Sort by {SORT_LABEL[pos][k]}
                  </option>
                ))}
              </select>
            </label>
            <div className="flex shrink-0 overflow-x-auto rounded-xl bg-raised p-1 sm:flex-none" role="group" aria-label="Sort direction">
              {(["best", "worst"] as const).map((d) => (
                <Link key={d} {...href(posSearch(pos, group, scope, sort, d))} aria-pressed={dir === d} className={pill(dir === d)}>
                  {d === "best" ? "Best to worst" : "Worst to best"}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mb-3 rounded-xl bg-inset px-4 py-3 text-sm">
        <p>
          <span className="text-muted">Sorted by </span>
          <span className="font-medium">{sm.l}</span>
          <span className="text-muted">
            {" "}
            · {dir === "best" ? "best first" : "worst first"} · {n} {g.plural}
            {scope === "fbs" ? "" : ` in ${scopeName}`}
          </span>
        </p>
        <p className="mt-1 text-xs leading-relaxed text-muted">
          {sm.def} <span className="text-faint">({SOURCE_LABEL[sm.src]})</span>
        </p>
      </div>

      <Panel className="p-0 sm:p-0">
        <ol className="divide-y divide-border lg:hidden">
          {shown.map((r) => (
            <PosCard
              key={r.key}
              pos={pos}
              r={r}
              sort={sort}
              showFbs={scope !== "fbs"}
              volUnit={volUnit}
              logOpen={openLogs.has(r.key)}
              onToggleLog={() => toggleLog(r.key)}
              logId={logId(r.key, "m")}
            />
          ))}
          {rows.length === 0 ? <li className="px-4 py-10 text-center text-muted">No qualified {g.plural} in {scopeName}.</li> : null}
        </ol>
        <div className="hidden overflow-x-auto lg:block">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left text-[11px] uppercase tracking-wide text-muted">
                <th className="w-14 px-3 py-2 text-right font-medium">#</th>
                <th className="px-3 py-2 font-medium">Player</th>
                <th className="px-3 py-2 font-medium">Team now</th>
                <th className="px-2 py-2 font-medium" title="Yards in each team game, 0–200 scale">
                  Yds by game
                </th>
                {cols.map((k, i) => {
                  const m = posMetric(pos, k);
                  const active = sort === k;
                  const nextDir: LeaderDir = active && dir === "best" ? "worst" : "best";
                  return (
                    <th
                      key={k}
                      className="group/th relative px-2 py-2 text-right font-medium"
                      aria-sort={active ? ((m.hi ? dir === "best" : dir === "worst") ? "descending" : "ascending") : undefined}
                    >
                      <Link
                        {...href(posSearch(pos, group, scope, k, nextDir))}
                        title={m.l}
                        className={cn(
                          "inline-flex min-h-8 items-center justify-end gap-1 whitespace-nowrap underline decoration-dotted decoration-faint underline-offset-4 hover:text-fg",
                          active ? "text-fg decoration-fg" : "text-muted",
                        )}
                      >
                        {m.s}
                        <span aria-hidden className={cn("text-[10px]", active ? "opacity-100" : "opacity-0 group-hover/th:opacity-40")}>
                          {active && dir === "worst" ? "▲" : "▼"}
                        </span>
                      </Link>
                      <span
                        role="tooltip"
                        className={cn(
                          "pointer-events-none absolute top-full z-40 mt-1 hidden w-56 rounded-lg border border-border bg-raised p-3 text-left text-xs font-normal normal-case leading-relaxed tracking-normal text-fg shadow-xl group-hover/th:block group-focus-within/th:block",
                          i >= cols.length - 3 ? "right-0" : "left-0",
                        )}
                      >
                        <span className="block font-medium">{m.l}</span>
                        <span className="mt-1 block text-muted">{m.def}</span>
                        <span className="mt-1 block text-faint">
                          {SOURCE_LABEL[m.src]} · {m.hi ? "higher is better" : "lower is better"}
                        </span>
                      </span>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {shown.map((r) => (
                <Fragment key={r.key}>
                <tr className="border-b border-border/60 last:border-0 hover:bg-raised/60">
                  <td className="px-3 py-2 text-right tabular text-faint">
                    <RankCell r={r} sort={sort} showFbs={scope !== "fbs"} />
                  </td>
                  <td className="px-3 py-2">
                    <PlayerName r={r} volUnit={volUnit} />
                  </td>
                  <td className="whitespace-nowrap px-3 py-2 text-xs text-muted">
                    <TeamContext r={r} />
                  </td>
                  <td className="px-0.5 py-1">
                    <GameLogToggle values={r.spark} check={r.sparkCheck} pos={pos} name={r.name} open={openLogs.has(r.key)} onToggle={() => toggleLog(r.key)} controls={logId(r.key, "d")} />
                  </td>
                  {cols.map((k) => (
                    <td key={k} className={cn("whitespace-nowrap px-2 py-2 text-right tabular", k === sort ? "font-semibold text-fg" : "text-fg/90")}>
                      {fmtStat(posMetric(pos, k), r.stats[k].v)}
                      <span className="ml-1 text-[10px] text-faint" title={r.stats[k].rank != null ? `FBS #${r.stats[k].rank}` : undefined}>
                        {r.stats[k].rank ?? ""}
                      </span>
                    </td>
                  ))}
                </tr>
                {openLogs.has(r.key) && r.spark ? (
                  <tr className="border-b border-border/60">
                    <td />
                    <td colSpan={cols.length + 3} className="px-3 pb-3 pt-1">
                      <div className="max-w-2xl">
                        <GameLogPanel pos={pos} playerKey={r.key} id={logId(r.key, "d")} />
                      </div>
                    </td>
                  </tr>
                ) : null}
                </Fragment>
              ))}
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={cols.length + 4} className="px-4 py-10 text-center text-muted">
                    No qualified {g.plural} in {scopeName}.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
        {rows.length > PAGE ? (
          <div className="border-t border-border p-3">
            <button type="button" onClick={() => setShowAll(!showAll)} className="inline-flex h-10 items-center rounded-lg bg-raised px-4 text-sm text-fg hover:bg-border">
              {showAll ? `Show top ${PAGE}` : `Show all ${rows.length} ${g.plural}`}
            </button>
          </div>
        ) : null}
      </Panel>

      <div className="mt-4">
        <SeasonFraming asOf={asOf} />
      </div>

      <Panel>
        <h2 className="font-display text-lg">Positions not ranked here</h2>
        <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-muted">
          <li>
            <span className="text-fg">Defenders.</span> Our defensive numbers are box counts (tackles, sacks, TFL, PBU) for a fixed pool, with no
            snap counts and no play-level EPA, and linemen, linebackers and DBs do different jobs. One board would not compare like with like, so
            there isn&apos;t one. They are listed on the{" "}
            <Link to="/stats" search={{ tab: "def" }} className="text-accent underline-offset-2 hover:underline">
              Defenders tab
            </Link>
            .
          </li>
          <li>
            <span className="text-fg">Offensive linemen and specialists.</span> No player stats for them are in our data, so they are left out.
          </li>
        </ul>
      </Panel>

      <p className="mt-4 text-xs leading-relaxed text-muted">
        Sources: {pos === "rush" ? "carries, rushing yards and TDs" : "receptions, receiving yards and TDs"} and positions from the official box via
        cfbstats.com; total EPA, EPA per {pos === "rush" ? "rush" : "target"} and usage from CollegeFootballData (CFBD) play-by-play, through {asOf}.
        Definitions for every column are in the{" "}
        <Link to="/stats" search={{ tab: pos }} className="text-accent underline-offset-2 hover:underline">
          stats explorer glossary
        </Link>
        . {sm.l} is the sort; HX is the only rating on HASHMARK.
      </p>
    </div>
  );
}

function RankCell({ r, sort, showFbs }: { r: PosRow; sort: PosCol; showFbs: boolean }) {
  if (r.stats[sort].v == null) return "—";
  return (
    <>
      <span className="block">{r.rank}</span>
      {showFbs && r.fbsRank != null ? (
        <span className="block text-[10px] font-normal normal-case tracking-normal text-faint" title={`FBS #${r.fbsRank}`}>
          FBS #{r.fbsRank}
        </span>
      ) : null}
    </>
  );
}

function PlayerName({ r, volUnit }: { r: PosRow; volUnit: string }) {
  return (
    <Link to="/teams/$slug" params={{ slug: r.slug }} className="flex min-h-10 min-w-0 items-center gap-2 hover:text-accent">
      <TeamMark slug={r.slug} color={r.color} />
      <span className="min-w-0">
        <span className="block truncate font-medium">{r.name}</span>
        <span className="block truncate text-xs text-muted">
          {r.pos} · {r.team} · {r.g} G · {r.vol} {volUnit}
        </span>
      </span>
    </Link>
  );
}

function TeamContext({ r }: { r: PosRow }) {
  return (
    <>
      {r.record ?? "—"}
      {r.hxRank ? <span className="text-faint"> · HX #{r.hxRank}</span> : null}
    </>
  );
}

function PosCard({
  pos,
  r,
  sort,
  showFbs,
  volUnit,
  logOpen,
  onToggleLog,
  logId,
}: {
  pos: PosBoard;
  r: PosRow;
  sort: PosCol;
  showFbs: boolean;
  volUnit: string;
  logOpen: boolean;
  onToggleLog: () => void;
  logId: string;
}) {
  const sm = posMetric(pos, sort);
  const rest = (POS_COLS[pos] as readonly PosCol[]).filter((k) => k !== sort);
  return (
    <li className="px-4 py-3">
      <div className="flex items-center gap-3">
        <span className="w-14 shrink-0 text-right tabular text-sm text-faint">
          <RankCell r={r} sort={sort} showFbs={showFbs} />
        </span>
        <div className="min-w-0 flex-1">
          <PlayerName r={r} volUnit={volUnit} />
        </div>
        <div className="shrink-0 rounded-md bg-raised px-2 py-1 text-right">
          <div className="font-display text-xl leading-none tabular">{fmtStat(sm, r.stats[sort].v)}</div>
          <div className="mt-0.5 text-[10px] uppercase tracking-wide text-fg/80">{sm.s}</div>
        </div>
      </div>
      <p className="mt-1 pl-16 text-xs text-muted">
        Team now: <TeamContext r={r} />
      </p>
      <dl className="mt-2 grid grid-cols-4 gap-1 pl-16 text-xs">
        {rest.map((k) => (
          <div key={k} className="min-w-0 rounded bg-raised/60 px-1.5 py-1">
            <dt className="truncate text-[10px] uppercase tracking-wide text-fg/80">{posMetric(pos, k).s}</dt>
            <dd className="tabular text-fg/90">
              {fmtStat(posMetric(pos, k), r.stats[k].v)}
              <span className="ml-1 text-[10px] text-faint" title={r.stats[k].rank != null ? `FBS #${r.stats[k].rank}` : undefined}>
                {r.stats[k].rank ? `#${r.stats[k].rank}` : ""}
              </span>
            </dd>
          </div>
        ))}
      </dl>
      <div className="mt-1 flex items-center gap-2 pl-16 text-xs text-muted">
        <span className="shrink-0">Yds by game</span>
        <GameLogToggle values={r.spark} check={r.sparkCheck} pos={pos} name={r.name} open={logOpen} onToggle={onToggleLog} controls={logId} />
      </div>
      {logOpen && r.spark ? (
        <div className="-mx-2 mt-2 sm:mx-0">
          <GameLogPanel pos={pos} playerKey={r.key} id={logId} />
        </div>
      ) : null}
    </li>
  );
}

export type { LeaderScope };
