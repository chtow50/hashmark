import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { TeamMark } from "@/components/marks";
import { PageHead, Panel } from "@/components/shell";
import {
  DEFAULT_FF_DIR,
  DEFAULT_FF_SIDE,
  DEFAULT_FF_SORT,
  DEFAULT_FF_WINDOW,
  ffFactor,
  FF_FACTORS,
  ffSearch,
  fmtFf,
  parseFfDir,
  parseFfSide,
  parseFfSort,
  parseFfWindow,
  viewFf,
  type FfDir,
  type FfRow,
  type FfSearch,
  type FfSide,
  type FfWindow,
} from "@/lib/cfb/five-factors";
import {
  DEFAULT_LEADER_SCOPE,
  isConfScope,
  LEADER_CONFS,
  LEADER_POOLS,
  parseLeaderScope,
  SCOPE_LABEL,
  type LeaderScope,
} from "@/lib/cfb/qb-leaders";
import { getFiveFactors } from "@/lib/cfb/stats-queries";
import { seo } from "@/lib/seo";
import { cn } from "@/lib/utils";

const PAGE = 25;

export const Route = createFileRoute("/stats_/five-factors")({
  // Echo only params that differ from the default so the bare URL stays canonical.
  validateSearch: (s: Record<string, unknown>): FfSearch => {
    const side = parseFfSide(s.side);
    const garbage = parseFfWindow(s.garbage);
    const scope = parseLeaderScope(s.scope);
    const sort = parseFfSort(s.sort);
    const dir = parseFfDir(s.dir);
    return {
      side: s.side != null && side !== DEFAULT_FF_SIDE ? side : undefined,
      garbage: garbage === "nogt" ? "out" : undefined,
      scope: s.scope != null && scope !== DEFAULT_LEADER_SCOPE ? scope : undefined,
      sort: s.sort != null && sort !== DEFAULT_FF_SORT ? sort : undefined,
      dir: s.dir != null && dir !== DEFAULT_FF_DIR ? dir : undefined,
    };
  },
  loader: () => getFiveFactors(),
  component: FiveFactorsPage,
  head: () =>
    seo({
      path: "/stats/five-factors",
      title:
        "Five Factors · efficiency, explosiveness, field position, finishing, turnovers · HASHMARK",
      description:
        "All 138 FBS teams on the Five Factors of winning: success rate, explosiveness, average drive start, points per scoring chance and turnover margin, offense and defense, with and without garbage time. Real numbers and FBS ranks, no blended score.",
    }),
});

const pill = (on: boolean) =>
  cn(
    "inline-flex h-10 flex-1 items-center justify-center whitespace-nowrap rounded-lg px-3 text-[13px] font-medium transition-colors sm:flex-none sm:px-4 sm:text-sm",
    on ? "bg-fg text-bg" : "text-muted hover:text-fg",
  );

function FiveFactorsPage() {
  const { source, through, rows: base } = Route.useLoaderData();
  const search = Route.useSearch();
  const navigate = useNavigate();
  const side: FfSide = search.side ?? DEFAULT_FF_SIDE;
  const win: FfWindow = search.garbage === "out" ? "nogt" : DEFAULT_FF_WINDOW;
  const scope: LeaderScope = search.scope ?? DEFAULT_LEADER_SCOPE;
  const sort = search.sort ?? DEFAULT_FF_SORT;
  const dir: FfDir = search.dir ?? DEFAULT_FF_DIR;
  const view = useMemo(
    () => viewFf(base, { side, win, scope, sort, dir }),
    [base, side, win, scope, sort, dir],
  );
  const [showAll, setShowAll] = useState(false);
  useEffect(() => setShowAll(false), [side, win, scope, sort, dir]);
  const shown = showAll ? view.rows : view.rows.slice(0, PAGE);
  const sf = ffFactor(sort);
  const scopeName = SCOPE_LABEL[scope];
  const href = (s: FfSearch) =>
    ({ to: "/stats/five-factors", search: s, resetScroll: false }) as const;
  const sideName = side === "off" ? "offense" : "defense";

  return (
    <div>
      <PageHead
        kicker={`2026 season · through games of ${through.slice(5).replace("-", "/")}`}
        title="Five Factors"
        lede={`The five things that decide most games, for ${view.n === view.fbsN ? `all ${view.fbsN} FBS teams` : `${view.n} ${scopeName} teams`}: efficiency, explosiveness, field position, finishing drives and turnovers. Real numbers and FBS ranks. No blended score: HX is the only rating on HASHMARK.`}
      />

      <Panel className="mb-4">
        <details>
          <summary className="cursor-pointer font-display text-lg">How to read it</summary>
          <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-muted">
            <li>
              <span className="text-fg">
                Offense shows what a team does; defense shows what it allows.
              </span>{" "}
              The small number next to each stat is its FBS rank (1 = best). On defense a lower
              success rate, explosiveness, start line or points per chance is better.
            </li>
            <li>
              <span className="text-fg">These are raw season numbers, not opponent-adjusted</span>,
              so schedule matters. The adjusted efficiency view is on the{" "}
              <Link to="/stats" className="text-accent underline-offset-2 hover:underline">
                stats explorer
              </Link>
              .
            </li>
            <li>
              <span className="text-fg">Garbage time:</span> the toggle removes garbage-time plays
              from success rate and explosiveness, which are play-level. Drive starts, points per
              scoring chance and turnover margin are full-game numbers either way.
            </li>
          </ul>
        </details>
      </Panel>

      <div className="mb-3 flex flex-col gap-3 lg:flex-row lg:flex-wrap lg:items-center">
        <div
          className="flex max-w-full shrink-0 overflow-x-auto rounded-xl bg-raised p-1"
          role="tablist"
          aria-label="Side of the ball"
        >
          {(["off", "def"] as const).map((k) => (
            <Link
              key={k}
              {...href(ffSearch(k, win, scope, sort, dir))}
              role="tab"
              aria-selected={side === k}
              className={pill(side === k)}
            >
              {k === "off" ? "Offense" : "Defense"}
            </Link>
          ))}
        </div>
        <div
          className="flex max-w-full shrink-0 overflow-x-auto rounded-xl bg-raised p-1"
          role="tablist"
          aria-label="Plays included"
        >
          {(["all", "nogt"] as const).map((k) => (
            <Link
              key={k}
              {...href(ffSearch(side, k, scope, sort, dir))}
              role="tab"
              aria-selected={win === k}
              className={pill(win === k)}
            >
              {k === "all" ? "All plays" : "Without garbage time"}
            </Link>
          ))}
        </div>
        <div
          className="flex max-w-full shrink-0 overflow-x-auto rounded-xl bg-raised p-1"
          role="tablist"
          aria-label="Pool"
        >
          {LEADER_POOLS.map((k) => (
            <Link
              key={k}
              {...href(ffSearch(side, win, k, sort, dir))}
              role="tab"
              aria-selected={scope === k}
              className={pill(scope === k)}
            >
              {SCOPE_LABEL[k]}
            </Link>
          ))}
        </div>
        <label className="relative sm:max-w-56">
          <span className="sr-only">Conference</span>
          <select
            value={isConfScope(scope) ? scope : ""}
            onChange={(e) =>
              void navigate({
                to: "/stats/five-factors",
                search: ffSearch(
                  side,
                  win,
                  e.target.value ? parseLeaderScope(e.target.value) : "fbs",
                  sort,
                  dir,
                ),
                resetScroll: false,
              })
            }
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
      </div>

      <div className="mb-3 rounded-xl bg-inset px-4 py-3 text-sm">
        <p>
          <span className="text-muted">Sorted by </span>
          <span className="font-medium">{sf.label}</span>
          <span className="text-muted">
            {" "}
            · {dir === "best" ? "best first" : "worst first"} · {view.n} teams
            {scope === "fbs" ? "" : ` in ${scopeName}`} · {sideName}
            {win === "nogt" ? " · without garbage time" : ""}
          </span>
        </p>
        <p className="mt-1 text-xs leading-relaxed text-muted">{sf.what[side]}</p>
      </div>

      <Panel className="p-0 sm:p-0">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-sm">
            <thead>
              <tr className="border-b border-border text-left text-[11px] uppercase tracking-wide text-muted">
                <th className="w-14 min-w-14 bg-surface px-3 py-2 text-right font-medium sm:sticky sm:left-0 sm:z-10">
                  #
                </th>
                <th className="sticky left-0 z-10 bg-surface px-3 py-2 font-medium sm:left-14">
                  Team
                </th>
                {FF_FACTORS.map((f) => {
                  const active = sort === f.key;
                  const nextDir: FfDir = active && dir === "best" ? "worst" : "best";
                  return (
                    <th
                      key={f.key}
                      className="px-2 py-2 text-right font-medium"
                      aria-sort={active ? (dir === "best" ? "descending" : "ascending") : undefined}
                    >
                      <Link
                        {...href(ffSearch(side, win, scope, f.key, nextDir))}
                        title={f.what[side]}
                        className={cn(
                          "inline-flex min-h-8 flex-col items-end justify-center whitespace-nowrap leading-tight underline decoration-dotted decoration-faint underline-offset-4 hover:text-fg",
                          active ? "text-fg decoration-fg" : "text-muted",
                        )}
                      >
                        <span>
                          {f.label}
                          <span
                            aria-hidden
                            className={cn("ml-1 text-[10px]", active ? "opacity-100" : "opacity-0")}
                          >
                            {active && dir === "worst" ? "▲" : "▼"}
                          </span>
                        </span>
                        <span className="text-[10px] normal-case tracking-normal text-faint">
                          {f.short}
                        </span>
                      </Link>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {shown.map((r) => (
                <FfTableRow key={r.slug} r={r} sort={sort} showFbs={scope !== "fbs"} />
              ))}
              {view.rows.length === 0 ? (
                <tr>
                  <td colSpan={FF_FACTORS.length + 2} className="px-4 py-10 text-center text-muted">
                    No teams in {scopeName}.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
        {view.rows.length > PAGE ? (
          <div className="border-t border-border p-3">
            <button
              type="button"
              onClick={() => setShowAll(!showAll)}
              className="inline-flex h-10 items-center rounded-lg bg-raised px-4 text-sm text-fg hover:bg-border"
            >
              {showAll ? `Show top ${PAGE}` : `Show all ${view.rows.length} teams`}
            </button>
          </div>
        ) : null}
      </Panel>

      <p className="mt-4 text-xs leading-relaxed text-muted">
        Sources: success rate, explosiveness (IsoPPP), average drive start and points per scoring
        chance from {source}, through games of {through}. Average drive start is shown as an
        own-yard line (CFBD reports yards to the end zone being attacked). A scoring chance is a
        drive that reaches the opponent&rsquo;s 40-yard line or closer, per CFBD. Turnover margin is
        takeaways minus giveaways per game from the official box (cfbstats.com). Record and HX rank
        are context only.
      </p>
    </div>
  );
}

function FfTableRow({ r, sort, showFbs }: { r: FfRow; sort: string; showFbs: boolean }) {
  return (
    <tr className="border-b border-border/60 last:border-0 hover:bg-raised/60">
      <td className="w-14 min-w-14 bg-surface px-3 py-2 text-right tabular text-faint sm:sticky sm:left-0 sm:z-10">
        <span className="block">{r.rank ?? "—"}</span>
        {showFbs && r.fbsRank != null ? (
          <span className="block text-[10px] text-faint">FBS #{r.fbsRank}</span>
        ) : null}
      </td>
      <td className="sticky left-0 z-10 bg-surface px-3 py-2 sm:left-14">
        <Link
          to="/teams/$slug"
          params={{ slug: r.slug }}
          className="flex min-h-10 min-w-0 items-center gap-2 hover:text-accent"
        >
          <TeamMark slug={r.slug} color={r.color} />
          <span className="min-w-0">
            <span className="block truncate font-medium">{r.shortName}</span>
            <span className="block truncate text-xs text-muted">
              {r.w}–{r.l}
              {r.hxRank ? ` · HX #${r.hxRank}` : ""}
            </span>
          </span>
        </Link>
      </td>
      {FF_FACTORS.map((f) => {
        const c = r.cells[f.key];
        return (
          <td
            key={f.key}
            className={cn(
              "whitespace-nowrap px-2 py-2 text-right tabular",
              f.key === sort ? "font-semibold text-fg" : "text-fg/90",
            )}
          >
            {fmtFf(f, c.v)}
            <span
              className="ml-1 text-[10px] text-faint"
              title={c.fbsRank != null ? `FBS #${c.fbsRank}` : undefined}
            >
              {c.fbsRank ?? ""}
            </span>
            {c.pct != null ? (
              <span
                className="mt-1 ml-auto block h-1 w-14 overflow-hidden rounded-full bg-raised"
                aria-hidden
              >
                <span
                  className="block h-full rounded-full bg-accent"
                  style={{ width: `${c.pct}%` }}
                />
              </span>
            ) : null}
          </td>
        );
      })}
    </tr>
  );
}
