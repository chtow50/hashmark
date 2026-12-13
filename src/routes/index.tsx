import { createFileRoute, Link } from "@tanstack/react-router";
import { seo } from "@/lib/seo";
import { RisersFallersCard } from "@/components/hx-results";
import { ArrowRight } from "lucide-react";
import { PageHead, Panel } from "@/components/shell";
import { Button } from "@/components/ui/button";
import { AccountabilityCard, DisagreementCard } from "@/components/truth-pack";
import { DeltaChip, LineStat, RankNum, Stat, TeamLink, TeamMark, WinBar } from "@/components/marks";
import { formatKickCt, formatKickDayTitle } from "@/lib/cfb/chicago";
import {
  AP_STAMP,
  CFP_STAMP,
  BOARD_WEEK,
  FEATURED_SLATE_WEEK,
  favoriteLine,
  featuredBook,
  featuredSlateWeek,
  isNotableSpreadGap,
  selectBoardFeaturedKick,
} from "@/lib/cfb/featured";
import { PinnedTeamCard } from "@/components/pinned-team-card";
import { QbLeadersCard } from "@/components/qb-leaders-card";
import { getQbLeaders } from "@/lib/cfb/stats-queries";
import { getLandscape } from "@/lib/cfb/landscape-queries";
import { MatchupStatBars, WinSplit } from "@/components/matchup-graphic";
import type { LandscapeTeam } from "@/lib/cfb/landscape";
import { listGames, listScheduleWeek, listTeams } from "@/lib/cfb/queries";
import { PICKEM_WEEKS } from "@/lib/cfb/pickem";
import { formatSeasonRecord } from "@/lib/cfb/season-record";
import { MODEL, predictMatchup } from "@/lib/cfb/model";
import { make12FreeFromSim } from "@/lib/cfb/season-sim";
import { CFP_FIELD, CFP_FIELD_SET, cfpFieldLabel } from "@/lib/cfb/cfp-field";
import { rankedLeaders } from "@/lib/cfb/leaders";
import {
  liveDisagreementRows,
  SIM_10K_HX_STAMP,
  week15BoardFlags,
  week15SeasonTape,
  week15Tape,
  week15Top25Tape,
} from "@/lib/cfb/truth-pack";
import type { Prediction, ScheduleGame, TeamSummary } from "@/lib/cfb/types";
import { apLabel, fmtNum, fmtPct } from "@/lib/utils";

export const Route = createFileRoute("/")({
  loader: async () => {
    const [teams, games, slate, qbLeaders, landscape] = await Promise.all([
      listTeams(),
      listGames(),
      listScheduleWeek({ data: { week: FEATURED_SLATE_WEEK } }),
      getQbLeaders({ data: { limit: 5 } }),
      getLandscape(),
    ]);
    const top = new Set(teams.slice(0, 20).map((t) => t.slug));
    const notable = games.filter((g) => top.has(g.homeSlug) && top.has(g.awaySlug));
    const featured = selectBoardFeaturedKick(
      slate.filter((g) => !g.isFcs),
      Date.now(),
    );
    return { teams, games: notable.length ? notable : games.slice(0, 12), featured, slate, qbLeaders, landscape: landscape.rows };
  },
  component: Home,
  head: () =>
    seo({
      path: "/",
      title: `HASHMARK · Week ${BOARD_WEEK} college football board · HX ratings`,
      description:
        "One college football rating, every FBS team: the HX board, this week's slate with HX spreads and win odds, playoff make-field odds, and the weekly accountability tape.",
    }),
});

function Home() {
  const { teams, games, featured, slate, qbLeaders, landscape } = Route.useLoaderData();
  const top = teams.slice(0, 25);
  const one = teams[0];
  const featurePred = featured
    ? predictMatchup(
        { hxRating: featured.homeHx, offenseRating: featured.homeOff, defenseRating: featured.homeDef },
        { hxRating: featured.awayHx, offenseRating: featured.awayOff, defenseRating: featured.awayDef },
        { neutral: featured.neutral },
      )
    : null;

  const disagreements = liveDisagreementRows(teams).slice(0, 8);
  const tape = week15Tape();
  const top25 = week15Top25Tape();
  const season = week15SeasonTape();
  const flags = week15BoardFlags();
  const oneMake = one ? make12FreeFromSim(one.slug, one) : null;

  // FBS newcomers with no composite class or talent rank (null / 0) never lead these panels.
  const recLeaders = rankedLeaders(teams, (t) => t.recRank, 5);
  const talentLeaders = rankedLeaders(teams, (t) => t.talentRank, 5);

  return (
    <div className="space-y-10">
      <PageHead
        kicker={`Week ${BOARD_WEEK} · HX ${MODEL.version}`}
        title={`Week ${BOARD_WEEK} board`}
        lede="One rating, HX, for all 138 FBS teams. It starts from talent and last year, then gets refit every week from real results."
      />

      {featured && featurePred ? <FeaturedKick featured={featured} pred={featurePred} landscape={landscape} /> : null}

      <PinnedTeamCard teams={teams} slate={slate} week={FEATURED_SLATE_WEEK} />

      {one ? (
        <Panel className="enter">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">HX No. 1</p>
              <div className="mt-3 flex items-center gap-3">
                <TeamMark slug={one.slug} color={one.colorPrimary} swatchClassName="h-10 w-1.5 rounded-sm" logoSize={20} />
                <div>
                  <Link
                    to="/teams/$slug"
                    params={{ slug: one.slug }}
                    className="font-display text-4xl tracking-wide sm:text-5xl"
                  >
                    {one.name}
                  </Link>
                  <p className="mt-1 text-sm text-muted">
                    {one.mascot} · {one.conference} · {formatSeasonRecord(one.seasonWins, one.seasonLosses)}
                  </p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3 sm:gap-6">
              <Stat label="HX" value={fmtNum(one.hxRating, 2)} />
              <Stat label="AP" value={apLabel(one.apRank)} hint={`Week ${AP_STAMP.week} poll`} />
              {CFP_FIELD_SET ? (
                <Stat label="CFP field" value={cfpFieldLabel(one.slug) ?? "—"} hint={`Committee seeds · ${CFP_STAMP.asOf}`} />
              ) : (
                <Stat
                  label="Make 12"
                  value={oneMake?.makeField != null ? fmtPct(oneMake.makeField, 1) : fmtPct(one.playoffOdds, 0)}
                  hint={oneMake?.makeFieldSource === "amd-draws" ? `Playoff odds · ${SIM_10K_HX_STAMP} 10k sims` : undefined}
                />
              )}
            </div>
          </div>
        </Panel>
      ) : null}

      <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <Panel>
          <div className="mb-4 flex items-baseline justify-between gap-3">
            <h2 className="font-display text-2xl tracking-wide">Top 25</h2>
            <Link to="/rankings" className="text-sm text-muted hover:text-fg">
              Full board
            </Link>
          </div>
          <ol>
            {top.map((t) => (
              <li
                key={t.slug}
                className="-mx-2 flex items-center gap-3 rounded-lg border-b border-line px-2 py-2.5 transition-colors duration-150 last:border-0 hover:bg-raised/60"
              >
                <RankNum rank={t.hxRank} className="w-8 text-lg" />
                <TeamLink slug={t.slug} name={t.name} color={t.colorPrimary} className="min-h-10 flex-1" />
                <span className="tabular text-sm text-muted">{formatSeasonRecord(t.seasonWins, t.seasonLosses)}</span>
                <span className="hidden tabular text-sm text-muted sm:inline">{fmtNum(t.hxRating, 2)}</span>
                <DeltaChip hxRank={t.hxRank} apRank={t.apRank} />
              </li>
            ))}
          </ol>
        </Panel>

        <div className="space-y-6">
          <DisagreementCard rows={disagreements} />

          <RisersFallersCard teams={teams} />

          <QbLeadersCard rows={qbLeaders.rows} n={qbLeaders.n} asOf={qbLeaders.asOf} />
        </div>
      </div>

      <CfpBlock teams={teams} />

      <AccountabilityCard
        tape={tape}
        top25={top25}
        season={season}
        flags={flags}
        weekLabel="Week 15 tape"
        scheduleWeek={15}
        closerScope="Vegas-lined"
        dek="SU 1/1 (100.0%): Army (HX −1.2) beat Navy 27–24, so no SU FLAG. A one-game week, the only Week 15 FBS–FBS card. The Army–Navy card carries no stamped Vegas close, so closer is not graded this week. Season closer 163/388 is still under 45%, and the Soft-cal FLAG stays. Graded on the pregame HX 2026.8 locks (the board live when each game was stamped); the weekly refit runs after the tape."
        flagsKicker="Board flags · pregame HX 2026.8 · none this week (no Vegas-lined cards)"
      />

      <Panel>
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between">
          <h2 className="font-display text-2xl tracking-wide">Composite class of 2026</h2>
          <div className="flex flex-wrap items-center gap-2">
            {([2023, 2024, 2025, 2026] as const).map((y) => (
              <Link
                key={y}
                to="/recruiting"
                search={{ year: y === 2026 ? undefined : y }}
                className="inline-flex h-9 items-center rounded-full bg-raised px-3 text-sm text-muted hover:text-fg"
              >
                {y}
              </Link>
            ))}
          </div>
        </div>
        <div className="grid gap-px overflow-hidden rounded-lg bg-line sm:grid-cols-5">
          {recLeaders.map((t) => (
            <Link
              key={t.slug}
              to="/teams/$slug"
              params={{ slug: t.slug }}
              className="bg-surface p-4 hover:bg-raised"
            >
              <div className="font-display text-2xl tabular text-muted">{t.recRank}</div>
              <div className="mt-2 flex items-center gap-2">
                <TeamMark slug={t.slug} color={t.colorPrimary} />
                <span className="font-medium">{t.shortName}</span>
              </div>
              <div className="mt-2 text-xs tabular text-muted">
                {t.fiveStars} five-star · {fmtNum(t.recAvg, 1)} avg
              </div>
            </Link>
          ))}
        </div>
      </Panel>

      <Panel>
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between">
          <div>
            <h2 className="font-display text-2xl tracking-wide">Roster talent composite</h2>
            <p className="mt-1 text-sm text-muted">Listed two-deep, transfers included. Not OL mass.</p>
          </div>
          <Link to="/talent" search={{}} className="text-sm text-muted hover:text-fg">
            Full board
          </Link>
        </div>
        <div className="grid gap-px overflow-hidden rounded-lg bg-line sm:grid-cols-5">
          {talentLeaders.map((t) => (
            <Link
              key={t.slug}
              to="/teams/$slug"
              params={{ slug: t.slug }}
              className="bg-surface p-4 hover:bg-raised"
            >
              <div className="font-display text-2xl tabular text-muted">{t.talentRank}</div>
              <div className="mt-2 flex items-center gap-2">
                <TeamMark slug={t.slug} color={t.colorPrimary} />
                <span className="font-medium">{t.shortName}</span>
              </div>
              <div className="mt-2 text-xs tabular text-muted">
                {fmtNum(t.talentScore, 1)} · {t.transferCount} TR · {fmtPct(t.portalShare, 0)} portal
              </div>
            </Link>
          ))}
        </div>
      </Panel>
    </div>
  );
}

function FeaturedKick({ featured, pred, landscape }: { featured: ScheduleGame; pred: Prediction; landscape: LandscapeTeam[] }) {
  const homeL = landscape.find((t) => t.slug === featured.homeSlug);
  const awayL = landscape.find((t) => t.slug === featured.awaySlug);
  const week = featuredSlateWeek(featured);
  const hxLine = favoriteLine(featured.homeShort, featured.awayShort, pred.spread);
  const hxWin = pred.spread >= 0 ? pred.homeWinPct : pred.awayWinPct;
  const book = featuredBook(featured);
  const bookLine = book ? favoriteLine(featured.homeShort, featured.awayShort, book.spread) : null;
  const notableGap = book ? isNotableSpreadGap(pred.spread, book.spread) : false;
  const kick = featured.kickoffAt
    ? `${formatKickDayTitle(featured.kickoffAt, featured.kickoffDate)} · ${formatKickCt(featured.kickoffAt)}`
    : formatKickDayTitle(null, featured.kickoffDate);

  return (
    <Panel className="enter">
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
        Game of the week · Week {week} · {featured.location}
      </p>
      <div className="mt-4 grid gap-6 lg:grid-cols-[1.3fr_1fr] lg:items-end">
        <div>
          <h2 className="flex flex-wrap items-center gap-x-3 gap-y-2 font-display text-4xl tracking-wide sm:text-5xl">
            <span className="inline-flex items-center gap-2.5">
              <TeamMark slug={featured.awaySlug} color={featured.awayColor} swatchClassName="h-9 w-1.5 rounded-sm" logoSize={22} />
              {featured.awayShort}
            </span>
            <span className="text-2xl text-faint">{featured.neutral ? "vs" : "at"}</span>
            <span className="inline-flex items-center gap-2.5">
              <TeamMark slug={featured.homeSlug} color={featured.homeColor} swatchClassName="h-9 w-1.5 rounded-sm" logoSize={22} />
              {featured.homeShort}
            </span>
          </h2>
          <p className="mt-2 text-sm text-muted">
            {kick}
            {featured.tv ? ` · ${featured.tv}` : ""}
            {featured.neutral ? " · Neutral site" : ""}
          </p>
          <div className="mt-5 max-w-xl">
            {homeL && awayL ? (
              <WinSplit home={homeL} away={awayL} homePct={pred.homeWinPct} />
            ) : (
              <WinBar homePct={pred.homeWinPct} homeName={featured.homeShort} awayName={featured.awayShort} awayFirst />
            )}
          </div>
        </div>
        <div>
          <div className="grid grid-cols-2 gap-3">
            <LineStat label="HASHMARK" value={hxLine} sub={`${fmtPct(hxWin * 100, 1)} to win`} />
            <LineStat
              label={book?.label ?? "Vegas"}
              value={book && bookLine ? bookLine : null}
              sub={book && book.total !== "—" ? `O/U ${book.total}` : book ? "Total not posted" : null}
            />
          </div>
          {notableGap && bookLine ? (
            <p className="mt-3 text-sm text-warn">
              HASHMARK {hxLine} vs book {bookLine} · same favorite
            </p>
          ) : null}
          {book?.note ? <p className="mt-2 text-xs leading-relaxed text-muted">{book.note}</p> : null}
          <div className="mt-5 flex flex-col gap-2 sm:flex-row">
            {(PICKEM_WEEKS as readonly number[]).includes(week) ? (
              <Button asChild className="sm:flex-1">
                <Link to="/pickem">
                  Make your pick
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            ) : null}
            <Button asChild variant="outline" className="sm:flex-1">
              <Link
                to="/matchup"
                search={{
                  home: featured.homeSlug,
                  away: featured.awaySlug,
                  ...(featured.neutral ? { neutral: true } : {}),
                }}
              >
                Open matchup
              </Link>
            </Button>
          </div>
        </div>
      </div>
      {homeL && awayL ? (
        <div className="mt-6 border-t border-line pt-5">
          <MatchupStatBars home={homeL} away={awayL} rows={landscape} />
        </div>
      ) : null}
    </Panel>
  );
}

/**
 * Before Selection Sunday: the committee top 12 (last stamped release) next to HX rank and Make 12.
 * Once the field is set: the 12 seeds (committee bracket) with each team's final committee rank, so a
 * conference champion seeded from outside the top 12 (or the top 25) shows up and a ranked team left out
 * does not. The committee's numbers, not HASHMARK's; HX stays the only rating.
 */
function CfpBlock({ teams }: { teams: TeamSummary[] }) {
  if (CFP_FIELD_SET) return <CfpFieldBlock teams={teams} />;
  const ranked = teams
    .filter((t) => t.cfpRank != null && t.cfpRank <= 12)
    .sort((a, b) => (a.cfpRank ?? 99) - (b.cfpRank ?? 99));
  if (ranked.length === 0) return null;
  return (
    <Panel>
      <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
        <h2 className="font-display text-2xl tracking-wide">CFP committee top 12</h2>
        <Link to="/rankings" className="text-sm text-muted hover:text-fg">
          All CFP ranks on the board
        </Link>
      </div>
      <p className="mb-4 text-sm text-muted">
        {CFP_STAMP.label} (committee top 25; ESPN, NCAA.com cross-check). The committee&rsquo;s order, shown beside HX rank and
        HASHMARK&rsquo;s chance to make the 12-team field (Make 12). Not a projected bracket.
      </p>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[420px] text-sm tabular">
          <thead>
            <tr className="border-b border-line text-left text-[11px] uppercase tracking-[0.14em] text-faint">
              <th className="py-2 pr-3 font-normal">CFP</th>
              <th className="py-2 pr-3 font-normal">Team</th>
              <th className="py-2 pr-3 text-right font-normal">Record</th>
              <th className="py-2 pr-3 text-right font-normal">HX</th>
              <th className="py-2 text-right font-normal">Make 12</th>
            </tr>
          </thead>
          <tbody>
            {ranked.map((t) => (
              <tr key={t.slug} className="border-b border-line transition-colors duration-150 last:border-0 even:bg-raised/25 hover:bg-raised/60">
                <td className="py-2 pr-3 text-muted">{t.cfpRank}</td>
                <td className="py-2 pr-3">
                  <TeamLink slug={t.slug} name={t.shortName} color={t.colorPrimary} />
                </td>
                <td className="py-2 pr-3 text-right text-muted">{formatSeasonRecord(t.seasonWins, t.seasonLosses)}</td>
                <td className="py-2 pr-3 text-right">#{t.hxRank}</td>
                <td className="py-2 text-right">{fmtPct(make12FreeFromSim(t.slug, t).makeField ?? 0, 1)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Panel>
  );
}

/** Selection Sunday is done: the 12 seeds in bracket order, each with its final committee rank. */
function CfpFieldBlock({ teams }: { teams: TeamSummary[] }) {
  const bySlug = new Map(teams.map((t) => [t.slug, t]));
  const out = teams
    .filter((t) => t.cfpRank != null && t.cfpRank <= 12 && cfpFieldLabel(t.slug) === "Out")
    .sort((a, b) => (a.cfpRank ?? 99) - (b.cfpRank ?? 99));
  return (
    <Panel>
      <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
        <h2 className="font-display text-2xl tracking-wide">The 12-team field · final CFP</h2>
        <Link to="/schedule" search={{ w: 16 }} className="text-sm text-muted hover:text-fg">
          First-round games
        </Link>
      </div>
      <p className="mb-4 text-sm text-muted">
        {CFP_STAMP.label}: the committee&rsquo;s seeds and final top 25 (ESPN, NCAA.com cross-check). Seeds 1&ndash;4 have a
        first-round bye; seeds 5&ndash;8 host 12&ndash;9 on campus.
        {out.length ? " Ranked in the committee top 12 but not in the field: " + out.map((t) => "No. " + t.cfpRank + " " + t.shortName).join(", ") + "." : ""}{" "}
        The committee&rsquo;s numbers, not HASHMARK&rsquo;s.
      </p>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[340px] text-sm tabular">
          <thead>
            <tr className="border-b border-line text-left text-[11px] uppercase tracking-[0.14em] text-faint">
              <th className="py-2 pr-3 font-normal">Seed</th>
              <th className="py-2 pr-3 font-normal">Team</th>
              <th className="py-2 pr-3 text-right font-normal">CFP</th>
              <th className="py-2 pr-3 text-right font-normal">Record</th>
              <th className="py-2 text-right font-normal">HX</th>
            </tr>
          </thead>
          <tbody>
            {CFP_FIELD.map((f) => {
              const t = bySlug.get(f.slug);
              return (
                <tr key={f.slug} className="border-b border-line last:border-0" data-testid="cfp-field-row">
                  <td className="py-2 pr-3" data-testid="cfp-field-cell">
                    #{f.seed}
                    {f.bye ? <span className="ml-1.5 text-[11px] uppercase tracking-wide text-accent">bye</span> : null}
                  </td>
                  <td className="py-2 pr-3">
                    {t ? <TeamLink slug={t.slug} name={t.shortName} color={t.colorPrimary} /> : f.school}
                  </td>
                  <td className="py-2 pr-3 text-right text-muted">{t?.cfpRank ?? "NR"}</td>
                  <td className="py-2 pr-3 text-right text-muted">{t ? formatSeasonRecord(t.seasonWins, t.seasonLosses) : f.record}</td>
                  <td className="py-2 text-right">{t ? "#" + t.hxRank : "—"}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Panel>
  );
}
