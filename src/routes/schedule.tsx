import { gameKey } from "@/lib/cfb/game-key";
import { createFileRoute, Link } from "@tanstack/react-router";
import { seo } from "@/lib/seo";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo } from "react";
import { ConfPills, PageHead, Panel } from "@/components/shell";
import { DeskChip, LineStat, TeamMark } from "@/components/marks";
import { Button } from "@/components/ui/button";
import { formatKickCt, formatKickDayTitle, todayChicago } from "@/lib/cfb/chicago";
import { type ConfFilter, parseConf } from "@/lib/cfb/conferences";
import { defaultWeek } from "@/lib/cfb/default-week";
import { POSTSEASON_WEEK, postseasonGame } from "@/lib/cfb/postseason";
import { favoriteLine, featuredBook, selectWeekScopedFeatured, vegasParts } from "@/lib/cfb/featured";
import { predictMatchup } from "@/lib/cfb/model";
import { HASHMARK_MAX_WEEK, listScheduleWeek, listTeams } from "@/lib/cfb/queries";
import {
  filterScheduleGames,
  parseScheduleView,
  parseScheduleWeek,
  type ScheduleView,
} from "@/lib/cfb/schedule-filter";
import { isVegasOnlyFcs } from "@/lib/cfb/fcs-stubs";
import { isWinnerFlip, matchupChips, needsRowFinalChip } from "@/lib/cfb/schedule-flags";
import type { ScheduleGame } from "@/lib/cfb/types";
import { cn, fmtPct } from "@/lib/utils";

type Search = { w?: number; view?: ScheduleView; conf?: ConfFilter };

const VIEW_OPTIONS: { key: ScheduleView; label: string }[] = [
  { key: "all", label: "All FBS" },
  { key: "top25", label: "Top 25" },
  { key: "conf", label: "Conference" },
];

function parseWeek(v: unknown): number | undefined {
  return parseScheduleWeek(v, HASHMARK_MAX_WEEK);
}

function searchForView(view: ScheduleView, conf: ConfFilter, week: number) {
  const base: Search = { w: week === defaultWeek(todayChicago()) ? undefined : week };
  if (view !== "all") base.view = view;
  if (view === "conf" && conf !== "All") base.conf = conf;
  return base;
}

export const Route = createFileRoute("/schedule")({
  validateSearch: (s: Record<string, unknown>): Search => {
    const w = parseWeek(s.w);
    const view = parseScheduleView(s.view);
    const conf = parseConf(s.conf);
    return {
      ...(w !== undefined ? { w } : {}),
      ...(view !== "all" ? { view } : {}),
      ...(view === "conf" && conf !== "All" ? { conf } : {}),
    };
  },
  loaderDeps: ({ search }) => ({ w: search.w, view: search.view, conf: search.conf }),
  loader: async ({ deps }) => {
    // deps carry the raw ?w= too (validated search is merged over raw), so re-parse here.
    const week = parseWeek(deps.w) ?? defaultWeek(todayChicago());
    const view = parseScheduleView(deps.view);
    const conf = parseConf(deps.conf);
    const [games, teams] = await Promise.all([
      listScheduleWeek({ data: { week } }),
      listTeams(),
    ]);
    const filtered = filterScheduleGames(games, teams, view, conf);
    return { week, games, filtered, teams, view, conf };
  },
  component: SchedulePage,
  head: () =>
    seo({
      path: "/schedule",
      title: "College football schedule · HX spreads, win odds, Vegas · HASHMARK",
      description: "Every FBS game by week with the HX spread and win probability, the Vegas line where sourced, and FINALs.",
    }),
});

function SchedulePage() {
  const { week, games, filtered, view, conf } = Route.useLoaderData();
  const prev = week > 0 ? week - 1 : null;
  const next = week < HASHMARK_MAX_WEEK ? week + 1 : null;
  const featured = selectWeekScopedFeatured(week, games);

  const emptyCopy = useMemo(() => {
    if (view === "top25") {
      return {
        title: "No Top 25 games this week",
        body: "Nothing on the slate matches a team in the HX or last stamped AP Top 25. Try All FBS or pick another week.",
      };
    }
    if (view === "conf" && conf !== "All") {
      return {
        title: `No ${conf} games this week`,
        body: `Week ${week} has no matchups with a ${conf} team. Try another conference or switch to All FBS.`,
      };
    }
    if (view === "conf") {
      return {
        title: "Pick a conference",
        body: "Choose a conference below to filter the slate.",
      };
    }
    return {
      title: "No FBS games on the board",
      body: "This week has no HASHMARK matchup on the board.",
    };
  }, [view, conf, week]);

  return (
    <div>
      <PageHead
        kicker={week === POSTSEASON_WEEK ? `Week ${week} · Bowls and the CFP first round` : `Week ${week} · The slate`}
        title={week === POSTSEASON_WEEK ? "Bowl season slate" : `Week ${week} slate`}
        lede="HASHMARK spread and win% from HX. FCS opponents are unrated — Vegas line only, no invented HASHMARK spread. FINAL is locked on the tape. Sorted by kick, America/Chicago."
      />

      <div className="mb-5 flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Schedule filter">
        {VIEW_OPTIONS.map((opt) => (
          <Link
            key={opt.key}
            to="/schedule"
            search={searchForView(opt.key, conf, week) as never}
            role="tab"
            aria-selected={view === opt.key}
            className={cn(
              "inline-flex h-11 shrink-0 items-center rounded-full px-4 text-sm transition-colors duration-150",
              view === opt.key ? "bg-accent text-accent-fg" : "bg-raised text-muted hover:text-fg",
            )}
          >
            {opt.label}
          </Link>
        ))}
      </div>

      {view === "conf" ? (
        <ConfPills
          value={conf}
          to="/schedule"
          searchFor={(c) => ({
            view: "conf",
            ...(week !== defaultWeek(todayChicago()) ? { w: week } : {}),
            ...(c === "All" ? {} : { conf: c }),
          })}
        />
      ) : null}

      <p className="mb-4 text-xs tabular text-faint">
        {filtered.length} of {games.length} games
        {view === "top25" ? " · Top 25 · HX or last stamped AP" : null}
        {view === "conf" && conf !== "All" ? ` · ${conf}` : null}
        {view === "all" ? " · All FBS" : null}
      </p>

      <div className="mb-5 flex items-center justify-between gap-3">
        {prev !== null ? (
          <Button asChild variant="outline" size="sm">
            <Link to="/schedule" search={searchForView(view, conf, prev) as never} aria-label={`Week ${prev}`}>
              <ChevronLeft className="size-4" />
              Week {prev}
            </Link>
          </Button>
        ) : (
          <Button variant="outline" size="sm" disabled>
            <ChevronLeft className="size-4" />
            Week 0
          </Button>
        )}
        <p className="text-center font-mono text-[11px] uppercase tracking-[0.14em] text-faint">
          Week {week} · CT
        </p>
        {next !== null ? (
          <Button asChild variant="outline" size="sm">
            <Link to="/schedule" search={searchForView(view, conf, next) as never} aria-label={`Week ${next}`}>
              Week {next}
              <ChevronRight className="size-4" />
            </Link>
          </Button>
        ) : (
          <span />
        )}
      </div>

      {featured ? <WeekScopedFeatured game={featured} /> : null}

      {filtered.length === 0 ? (
        <Panel>
          <p className="font-display text-2xl tracking-wide">{emptyCopy.title}</p>
          <p className="mt-2 text-sm leading-relaxed text-muted">{emptyCopy.body}</p>
        </Panel>
      ) : (
        <Panel className="overflow-hidden p-0 sm:p-0">
          <ul className="divide-y divide-line">
            {filtered.map((g) => (
              <ScheduleRow key={g.id} game={g} />
            ))}
          </ul>
        </Panel>
      )}
    </div>
  );
}

function WeekScopedFeatured({ game: g }: { game: ScheduleGame }) {
  const pred = predictMatchup(
    { hxRating: g.homeHx, offenseRating: g.homeOff, defenseRating: g.homeDef },
    { hxRating: g.awayHx, offenseRating: g.awayOff, defenseRating: g.awayDef },
    { neutral: g.neutral },
  );
  const hxLine = favoriteLine(g.homeShort, g.awayShort, pred.spread);
  const book = featuredBook(g);
  const bookLine = book ? favoriteLine(g.homeShort, g.awayShort, book.spread) : null;
  const kick = g.kickoffAt ? formatKickCt(g.kickoffAt) : formatKickDayTitle(null, g.kickoffDate);

  return (
    <Panel className="mb-5">
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
        Week {g.week} featured · {postseasonGame(g)?.label ?? g.location}
      </p>
      <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1">
        <span className="inline-flex items-center gap-2">
          <TeamMark slug={g.awaySlug} color={g.awayColor} />
          <span className="font-display text-2xl tracking-wide">{g.awayName}</span>
        </span>
        <span className="text-faint">@</span>
        <span className="inline-flex items-center gap-2">
          <TeamMark slug={g.homeSlug} color={g.homeColor} />
          <span className="font-display text-2xl tracking-wide">{g.homeName}</span>
        </span>
      </div>
      <p className="mt-1 text-sm text-muted">
        {formatKickDayTitle(g.kickoffAt, g.kickoffDate)} · {kick}
        {g.tv ? ` · ${g.tv}` : ""}
      </p>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <LineStat label="HASHMARK" value={hxLine} />
        <LineStat
          label={book?.label ?? "Vegas"}
          value={book && bookLine ? bookLine : null}
          sub={book && book.total !== "—" ? `O/U ${book.total}` : book ? "Total not posted" : null}
        />
      </div>
      <Button asChild variant="outline" size="sm" className="mt-4">
        <Link
          to="/matchup"
          search={{
            home: g.homeSlug,
            away: g.awaySlug,
          }}
        >
          Open matchup
        </Link>
      </Button>
    </Panel>
  );
}

function ScheduleRow({ game: g }: { game: ScheduleGame }) {
  const vegasOnly = isVegasOnlyFcs(g);
  // FINALs played before a 2026 newcomer joined the board had no pregame HX line.
  const unrated = g.hxUnrated === true;
  const pred = vegasOnly || unrated
    ? null
    : predictMatchup(
        { hxRating: g.homeHx, offenseRating: g.homeOff, defenseRating: g.homeDef },
        { hxRating: g.awayHx, offenseRating: g.awayOff, defenseRating: g.awayDef },
        { neutral: g.neutral },
      );
  const hxLine = pred ? favoriteLine(g.homeShort, g.awayShort, pred.spread) : null;
  const hxWin = pred ? (pred.spread >= 0 ? pred.homeWinPct : pred.awayWinPct) : null;
  const vegasLine = g.vegasSpread == null ? null : favoriteLine(g.homeShort, g.awayShort, g.vegasSpread);
  const flip = pred ? isWinnerFlip(pred, g.vegasSpread) : false;
  const chips = pred
    ? matchupChips(pred, { neutral: g.neutral, vegasSpread: g.vegasSpread, status: g.status })
    : [];
  const fbsSlug = g.homeSlug.startsWith("fcs-") ? g.awaySlug : g.homeSlug;
  const post = postseasonGame(g);

  const inner = (
    <>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              {chips.map((chip) => (
                <DeskChip key={chip.kind} tone={chip.tone}>{chip.label}</DeskChip>
              ))}
              {vegasOnly ? (
                <DeskChip tone="muted">Vegas-only</DeskChip>
              ) : null}
              {unrated ? (
                <DeskChip tone="muted">No pregame HX</DeskChip>
              ) : null}
              {needsRowFinalChip(chips, g.status) ? (
                <DeskChip tone="accent">Final</DeskChip>
              ) : null}
              {g.headline === "IN_PROGRESS" && g.status !== "final" ? (
                <DeskChip tone="accent">In progress</DeskChip>
              ) : null}
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="inline-flex items-center gap-2">
                <TeamMark slug={g.awaySlug} color={g.awayColor} />
                <span className="font-medium">{g.awayName}</span>
              </span>
              <span className="text-faint">{g.neutral ? "vs" : "@"}</span>
              <span className="inline-flex items-center gap-2">
                <TeamMark slug={g.homeSlug} color={g.homeColor} />
                <span className="font-medium">{g.homeName}</span>
              </span>
            </div>
            <p className="mt-1 text-sm text-muted">
              {post ? <span className="text-fg" data-testid="bowl-name">{post.label} · </span> : null}
              {g.neutral ? "Neutral site" : null}
              {g.neutral && g.location ? " · " : null}
              {g.location}
            </p>
            <p className="mt-0.5 font-mono text-xs tabular text-muted sm:hidden">
              {formatKickDayTitle(g.kickoffAt, g.kickoffDate)}
              {g.kickoffAt ? ` · ${formatKickCt(g.kickoffAt)}` : ""}
              {g.tv ? ` · ${g.tv}` : ""}
            </p>
            {flip && hxLine ? (
              <p className="mt-1 text-sm text-warn">
                HASHMARK takes {hxLine} · Vegas has {vegasLine ?? "the other side"}
              </p>
            ) : null}
          </div>
          <p className="hidden shrink-0 text-right font-mono text-sm tabular text-muted sm:block">
            {formatKickDayTitle(g.kickoffAt, g.kickoffDate)}
            <br />
            {formatKickCt(g.kickoffAt)}
            {g.tv ? ` · ${g.tv}` : ""}
          </p>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-3 sm:mt-4 sm:grid-cols-3">
          <LineStat
            label="HASHMARK"
            value={hxLine && hxWin != null ? hxLine : null}
            sub={hxLine && hxWin != null ? `${fmtPct(hxWin * 100, 1)} to win` : null}
            empty={vegasOnly ? "FCS opponent · unrated" : unrated ? "No pregame HX" : "Not rated"}
          />
          <LineStat label="Vegas" {...vegasParts(vegasLine, g.vegasTotal)} />
          {g.status === "final" && g.homeScore != null && g.awayScore != null ? (
            <LineStat
              label="FINAL"
              value={`${g.awayShort} ${g.awayScore}–${g.homeScore} ${g.homeShort}`}
              className="col-span-2 sm:col-span-1"
            />
          ) : (
            <LineStat
              label="Kick"
              value={g.tv ? `${formatKickCt(g.kickoffAt)} · ${g.tv}` : formatKickCt(g.kickoffAt)}
              className="hidden sm:block"
            />
          )}
        </div>
    </>
  );

  if (vegasOnly) {
    return (
      <li>
        <Link
          to="/teams/$slug"
          params={{ slug: fbsSlug }}
          className="block px-4 py-4 transition-colors duration-150 hover:bg-raised sm:px-5"
        >
          {inner}
        </Link>
      </li>
    );
  }

  const isFinal = g.status === "final" && g.homeScore != null && g.awayScore != null;
  return (
    <li>
      {isFinal ? (
        <Link
          to="/games/$key"
          params={{ key: gameKey(g.kickoffDate, g.awaySlug, g.homeSlug) }}
          className="block px-4 py-4 transition-colors duration-150 hover:bg-raised sm:px-5"
        >
          {inner}
        </Link>
      ) : (
        <Link
          to="/matchup"
          search={{
            home: g.homeSlug,
            away: g.awaySlug,
            ...(g.neutral ? { neutral: true } : {}),
          }}
          className="block px-4 py-4 transition-colors duration-150 hover:bg-raised sm:px-5"
        >
          {inner}
        </Link>
      )}
    </li>
  );
}

