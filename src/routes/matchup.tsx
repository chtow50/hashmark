import { useEffect, useState } from "react";
import { seo } from "@/lib/seo";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { PageHead, Panel, TeamSelect } from "@/components/shell";
import { ShareImageButton } from "@/components/share-button";
import { CompareRow, DeskChip, Stat, TeamMark, WinBar } from "@/components/marks";
import { RosterDuel } from "@/components/roster-duel";
import { UnitEdges } from "@/components/unit-edges";
import { getMatchupEdges } from "@/lib/cfb/stats-queries";
import { formatKickCt, formatKickDayTitle } from "@/lib/cfb/chicago";
import { postseasonGameEither } from "@/lib/cfb/postseason";
import {
  FEATURED_SLATE_WEEK,
  favoriteLine,
  isNotableSpreadGap,
  selectBoardFeaturedKick,
} from "@/lib/cfb/featured";
import { getMatchup, listScheduleWeek, listTeams } from "@/lib/cfb/queries";
import { RESTAMP_PERIODS, restamp, type RestampPeriod } from "@/lib/cfb/restamp";
import { isWinnerFlip, matchupChips } from "@/lib/cfb/schedule-flags";
import { fmtNum, fmtPct } from "@/lib/utils";

type Search = { home?: string; away?: string; neutral?: boolean };

function parseNeutral(v: unknown): boolean | undefined {
  if (v === true || v === "1" || v === "true") return true;
  if (v === false || v === "0" || v === "false") return false;
  return undefined;
}

export const Route = createFileRoute("/matchup")({
  validateSearch: (s: Record<string, unknown>): Search => ({
    ...(typeof s.home === "string" ? { home: s.home } : {}),
    ...(typeof s.away === "string" ? { away: s.away } : {}),
    ...(parseNeutral(s.neutral) !== undefined ? { neutral: parseNeutral(s.neutral) } : {}),
  }),
  loaderDeps: ({ search }) => ({
    home: search.home,
    away: search.away,
    neutral: search.neutral,
  }),
  loader: async ({ deps }) => {
    // No pair in the URL: open on this week's featured game (same pick as the board).
    let home = deps.home;
    let away = deps.away;
    let featured = false;
    if (!home || !away) {
      const slate = await listScheduleWeek({ data: { week: FEATURED_SLATE_WEEK } });
      const pick = selectBoardFeaturedKick(
        slate.filter((g) => !g.isFcs),
        Date.now(),
      );
      home = home ?? pick?.homeSlug ?? "texas";
      away = away ?? pick?.awaySlug ?? "ohio-state";
      featured = Boolean(pick && !deps.home && !deps.away);
    }
    const [teams, match, edges] = await Promise.all([
      listTeams(),
      getMatchup({
        data: {
          home,
          away,
          ...(deps.neutral !== undefined ? { neutral: deps.neutral } : {}),
        },
      }),
      getMatchupEdges({ data: { home, away } }),
    ]);
    return { teams, match, edges, homeSlug: home, awaySlug: away, featured };
  },
  component: MatchupPage,
  head: () =>
    seo({
      path: "/matchup",
      image: "/og/matchup.jpg",
      title: "Matchup engine · HX spread and win probability · HASHMARK",
      description: "Pick any two FBS teams for an HX spread and win probability, home or neutral.",
    }),
});

function MatchupPage() {
  const { teams, match, edges, homeSlug, awaySlug, featured } = Route.useLoaderData();
  const navigate = useNavigate({ from: "/matchup" });
  const appliedNeutral = match.appliedNeutral ?? false;
  const pairKey = `${homeSlug}|${awaySlug}|${appliedNeutral}`;

  function setPair(next: { home?: string; away?: string; neutral?: boolean }) {
    const swapped = next.home !== undefined && next.away !== undefined;
    const toggling = next.neutral !== undefined;
    const search: Search = {
      home: next.home ?? homeSlug,
      away: next.away ?? awaySlug,
    };
    if (toggling || swapped) {
      search.neutral = next.neutral ?? appliedNeutral;
    }
    navigate({ search });
  }

  const { home, away, prediction, homePlayers, awayPlayers, game } = match;
  const homeTeam = home ? { slug: home.slug, color: home.colorPrimary } : undefined;
  const awayTeam = away ? { slug: away.slug, color: away.colorPrimary } : undefined;
  const [period, setPeriod] = useState<RestampPeriod | null>(null);
  const [homeScore, setHomeScore] = useState("");
  const [awayScore, setAwayScore] = useState("");
  const hxLine =
    prediction != null ? favoriteLine(home?.shortName ?? "", away?.shortName ?? "", prediction.spread) : null;
  const vegasLine =
    game?.vegasSpread != null && home && away
      ? favoriteLine(home.shortName, away.shortName, game.vegasSpread)
      : null;
  const chips =
    prediction != null
      ? matchupChips(prediction, {
          neutral: appliedNeutral,
          vegasSpread: game?.vegasSpread ?? null,
          status: game?.status ?? "scheduled",
        })
      : [];
  // Bowl / CFP label for the stamped game, whichever way the page has home/away (null outside the postseason).
  const post = game ? postseasonGameEither(String(game.kickoffDate).slice(0, 10), game.homeSlug, game.awaySlug) : null;
  const flip = prediction != null ? isWinnerFlip(prediction, game?.vegasSpread ?? null) : false;
  // Same-favorite note only at |HX − Vegas| >= SPREAD_GAP_MIN_PTS (matches the chip and home note).
  const notableGap =
    prediction != null && game?.vegasSpread != null
      ? isNotableSpreadGap(prediction.spread, game.vegasSpread)
      : false;
  const homePts = homeScore === "" ? NaN : Number(homeScore);
  const awayPts = awayScore === "" ? NaN : Number(awayScore);
  const stamped =
    prediction && period && Number.isFinite(homePts) && Number.isFinite(awayPts)
      ? restamp(prediction.spread, homePts, awayPts, period)
      : null;
  const winPct = stamped?.pHome ?? prediction?.homeWinPct;
  const periodLabel: Record<RestampPeriod, string> = {
    Q1: "Q1",
    half: "Half",
    Q3: "Q3",
    FINAL: "FINAL",
  };

  useEffect(() => {
    setPeriod(null);
    setHomeScore("");
    setAwayScore("");
  }, [pairKey]);

  useEffect(() => {
    if (
      game?.status === "final" &&
      game.homeScore != null &&
      game.awayScore != null
    ) {
      setPeriod("FINAL");
      setHomeScore(String(game.homeScore));
      setAwayScore(String(game.awayScore));
    }
  }, [pairKey, game?.status, game?.homeScore, game?.awayScore]);

  return (
    <div>
      <PageHead
        kicker="Predictive model"
        title="Head to head"
        lede="Type a school or pick from the list. HX seeds an Elo rating (1500 + 55 × composite). Home-field is 60 Elo points unless Neutral site is on (Dublin, CFP, etc.). Win probability and spread come from that gap."
      />

      {featured ? (
        <p className="mb-4 text-sm text-muted">
          Opening on this week&apos;s featured game. Pick any two teams to change it.
        </p>
      ) : null}

      <div className="mb-6 grid gap-4 sm:grid-cols-[1fr_auto_1fr] sm:items-start">
        <TeamSelect
          id="home"
          label="Home"
          value={homeSlug}
          teams={teams}
          onChange={(slug) => setPair({ home: slug })}
        />
        <div className="flex flex-row gap-2 sm:flex-col">
          <span className="mb-0 hidden text-[11px] uppercase tracking-[0.14em] text-transparent sm:block" aria-hidden>
            Home
          </span>
          <button
            type="button"
            className="h-12 flex-1 rounded-lg bg-raised px-4 text-sm text-muted hover:text-fg sm:w-auto sm:flex-none"
            onClick={() => setPair({ home: awaySlug, away: homeSlug })}
          >
            ⇄ Swap home/away
          </button>
          <button
            type="button"
            aria-pressed={appliedNeutral}
            className={
              appliedNeutral
                ? "h-12 flex-1 rounded-lg bg-accent px-4 text-sm text-accent-fg sm:w-auto sm:flex-none"
                : "h-12 flex-1 rounded-lg bg-raised px-4 text-sm text-muted hover:text-fg sm:w-auto sm:flex-none"
            }
            onClick={() => setPair({ neutral: !appliedNeutral })}
          >
            Neutral site
          </button>
        </div>
        <TeamSelect
          id="away"
          label="Away"
          value={awaySlug}
          teams={teams}
          onChange={(slug) => setPair({ away: slug })}
        />
      </div>

      {!home || !away || !prediction ? (
        <Panel>
          <p className="text-muted">Choose two teams in the HASHMARK database.</p>
        </Panel>
      ) : (
        <div className="space-y-6">
          <Panel>
            {chips.length > 0 || game ? (
              <div className="mb-6 border-b border-line pb-5">
                {chips.length > 0 ? (
                  <div className="flex flex-wrap items-center gap-2">
                    {chips.map((chip) => (
                      <DeskChip key={chip.kind} tone={chip.tone}>{chip.label}</DeskChip>
                    ))}
                  </div>
                ) : null}
                {game ? (
                  <p className="mt-2 text-sm text-muted">
                    {post ? (
                      <>
                        <span className="font-medium text-fg" data-testid="matchup-postseason">{post.label}</span>
                        {` · ${formatKickDayTitle(game.kickoffAt, String(game.kickoffDate).slice(0, 10))} · `}
                      </>
                    ) : null}
                    {game.kickoffAt ? formatKickCt(game.kickoffAt) : null}
                    {game.tv ? `${game.kickoffAt ? " · " : ""}${game.tv}` : null}
                    {game.location ? ` · ${game.location}` : null}
                    {game.status === "final" && game.homeScore != null && game.awayScore != null
                      ? ` · Tape ${away.shortName} ${game.awayScore}–${game.homeScore} ${home.shortName}`
                      : null}
                  </p>
                ) : null}
                {flip && hxLine && vegasLine ? (
                  <p className="mt-2 text-sm text-warn">
                    HASHMARK takes {hxLine} · Vegas has {vegasLine}
                  </p>
                ) : null}
                {!flip && notableGap && hxLine && vegasLine ? (
                  <p className="mt-2 text-sm text-warn">
                    HASHMARK {hxLine} vs Vegas {vegasLine} · same favorite
                  </p>
                ) : null}
              </div>
            ) : null}
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <TeamHead team={home} side="Home" />
              <div className="text-center">
                <div className="font-display text-5xl tabular tracking-wide">
                  {prediction.homeScore}–{prediction.awayScore}
                </div>
                <p className="mt-2 text-sm text-muted">
                  {prediction.spread >= 0
                    ? `${home.shortName} −${fmtNum(prediction.spread, 1)}`
                    : `${away.shortName} −${fmtNum(-prediction.spread, 1)}`}
                  {" · "}O/U {fmtNum(prediction.total, 1)}
                </p>
              </div>
              <TeamHead team={away} side="Away" />
            </div>
            <div className="mt-8">
              <WinBar
                homePct={winPct ?? prediction.homeWinPct}
                homeName={home.shortName}
                awayName={away.shortName}
              />
            </div>
            <div className="mt-4 flex justify-end">
              <ShareImageButton
                card={() => {
                  const fav = prediction.spread >= 0 ? home : away;
                  const pFav = prediction.spread >= 0 ? prediction.homeWinPct : 1 - prediction.homeWinPct;
                  return {
                    kicker: `HX matchup · ${appliedNeutral ? "neutral site" : `at ${home.shortName}`}`,
                    title: `${away.shortName} at ${home.shortName}`,
                    subtitle: game?.kickoffAt
                      ? `${new Date(game.kickoffAt).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", timeZone: "America/Chicago" })} · ${formatKickCt(game.kickoffAt)}${game.tv ? ` · ${game.tv}` : ""}`
                      : undefined,
                    stats: [
                      { label: "HX line", value: Math.abs(prediction.spread) < 0.05 ? "Pick'em" : `${fav.shortName} −${fmtNum(Math.abs(prediction.spread), 1)}` },
                      { label: "Win %", value: `${fav.shortName} ${fmtPct(pFav * 100, 1)}` },
                      { label: "HX score", value: prediction.homeScore >= prediction.awayScore ? `${home.shortName} ${prediction.homeScore}–${prediction.awayScore}` : `${away.shortName} ${prediction.awayScore}–${prediction.homeScore}` },
                      ...(vegasLine ? [{ label: "Vegas", value: vegasLine }] : []),
                    ],
                    accent: fav.colorPrimary,
                    footer: "Pregame HX matchup engine: Elo = 1500 + 55 × HX, 60 pts home field.",
                    filename: `hashmark-${away.slug}-at-${home.slug}.png`,
                  };
                }}
              />
            </div>
            <RestampBar
              key={pairKey}
              homeName={home.shortName}
              awayName={away.shortName}
              period={period}
              periodLabel={periodLabel}
              homeScore={homeScore}
              awayScore={awayScore}
              stamped={stamped}
              onPeriod={setPeriod}
              onHomeScore={setHomeScore}
              onAwayScore={setAwayScore}
            />
          </Panel>

          <div className="grid gap-6 lg:grid-cols-3">
            <Panel>
              <Stat label="HX edge" value={prediction.edge > 0 ? `+${fmtNum(prediction.edge, 2)}` : fmtNum(prediction.edge, 2)} hint={appliedNeutral ? "Neutral site · HFA off" : "Includes home field"} />
            </Panel>
            <Panel>
              <Stat label="Pregame home win" value={fmtPct(prediction.homeWinPct * 100, 1)} hint="HX before any restamp" />
            </Panel>
            <Panel>
              <Stat
                label="Projected wins"
                value={`${fmtNum(home.projectedWins, 1)} / ${fmtNum(away.projectedWins, 1)}`}
                hint="Season, pre-game"
              />
            </Panel>
          </div>

          {edges ? (
            <UnitEdges
              home={{ slug: home.slug, short: home.shortName, color: home.colorPrimary }}
              away={{ slug: away.slug, short: away.shortName, color: away.colorPrimary }}
              homeOff={edges.homeOff}
              awayOff={edges.awayOff}
              asOf={edges.asOf}
            />
          ) : null}

          <Panel>
            <h2 className="mb-1 font-display text-2xl tracking-wide">Roster talent</h2>
            <p className="mb-4 text-sm text-muted">
              Two-deep composite, transfers included. Unit slices sit under that. OL mass is size, not the ranking.
            </p>
            <CompareRow label="HX rating" a={home.hxRating} b={away.hxRating} max={10} format={(n) => fmtNum(n, 2)} aTeam={homeTeam} bTeam={awayTeam} />
            {home.hasProfile === false || away.hasProfile === false ? (
              <p className="mt-3 text-sm text-muted">
                No sourced talent, class, or size profile for {home.hasProfile === false ? home.shortName : away.shortName} yet
                (2026 FBS newcomer), so the roster comparison is off for this matchup.
              </p>
            ) : (
              <>
            <CompareRow label="Talent composite" a={home.talentScore} b={away.talentScore} max={100} format={(n) => fmtNum(n, 1)} aTeam={homeTeam} bTeam={awayTeam} />
            <CompareRow label="HS two-deep" a={home.hsTalent} b={away.hsTalent} max={100} format={(n) => fmtNum(n, 1)} aTeam={homeTeam} bTeam={awayTeam} />
            <CompareRow label="Portal two-deep" a={home.portalTalent} b={away.portalTalent} max={100} format={(n) => fmtNum(n, 1)} aTeam={homeTeam} bTeam={awayTeam} />
            <CompareRow label="Offense two-deep" a={home.offTalent} b={away.offTalent} max={100} format={(n) => fmtNum(n, 1)} aTeam={homeTeam} bTeam={awayTeam} />
            <CompareRow label="Defense two-deep" a={home.defTalent} b={away.defTalent} max={100} format={(n) => fmtNum(n, 1)} aTeam={homeTeam} bTeam={awayTeam} />
            <CompareRow label="QB" a={home.qbTalent} b={away.qbTalent} max={100} format={(n) => fmtNum(n, 1)} aTeam={homeTeam} bTeam={awayTeam} />
            <CompareRow label="Skill" a={home.skillTalent} b={away.skillTalent} max={100} format={(n) => fmtNum(n, 1)} aTeam={homeTeam} bTeam={awayTeam} />
            <CompareRow label="OL" a={home.olTalent} b={away.olTalent} max={100} format={(n) => fmtNum(n, 1)} aTeam={homeTeam} bTeam={awayTeam} />
            <CompareRow label="DL" a={home.dlTalent} b={away.dlTalent} max={100} format={(n) => fmtNum(n, 1)} aTeam={homeTeam} bTeam={awayTeam} />
            <CompareRow label="LB" a={home.lbTalent} b={away.lbTalent} max={100} format={(n) => fmtNum(n, 1)} aTeam={homeTeam} bTeam={awayTeam} />
            <CompareRow label="DB" a={home.dbTalent} b={away.dbTalent} max={100} format={(n) => fmtNum(n, 1)} aTeam={homeTeam} bTeam={awayTeam} />
            <CompareRow label="Blue-chip %" a={home.blueChipPct} b={away.blueChipPct} max={100} format={(n) => fmtPct(n, 0)} aTeam={homeTeam} bTeam={awayTeam} />
            <CompareRow label="Portal share" a={home.portalShare} b={away.portalShare} max={100} format={(n) => fmtPct(n, 0)} aTeam={homeTeam} bTeam={awayTeam} />
            <CompareRow label="2026 class pts" a={home.recPoints} b={away.recPoints} max={320} format={(n) => fmtNum(n, 0)} aTeam={homeTeam} bTeam={awayTeam} />
            <CompareRow label="Returning" a={home.returningProduction} b={away.returningProduction} max={100} format={(n) => fmtPct(n, 0)} aTeam={homeTeam} bTeam={awayTeam} />
            <CompareRow label="Offense rating" a={home.offenseRating} b={away.offenseRating} max={45} format={(n) => fmtNum(n, 1)} aTeam={homeTeam} bTeam={awayTeam} />
            <CompareRow label="Defense rating" a={home.defenseRating} b={away.defenseRating} max={45} format={(n) => fmtNum(n, 1)} aTeam={homeTeam} bTeam={awayTeam} />
            <CompareRow
              label="OL mass"
              a={home.olAvgWeightLbs}
              b={away.olAvgWeightLbs}
              max={360}
              format={(n) => `${fmtNum(n, 0)} lb`}
              aTeam={homeTeam}
              bTeam={awayTeam}
            />
              </>
            )}
          </Panel>

          <Panel>
            <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-display text-2xl tracking-wide">Two-deep</h2>
              <span className="text-xs text-faint">
                {home.twoDeepSource === "listed" && away.twoDeepSource === "listed"
                  ? "Listed charts · TWO·DEEP"
                  : "Listed TWO·DEEP where available · CFBD projection otherwise"}
              </span>
            </div>
            <RosterDuel
              home={homePlayers}
              away={awayPlayers}
              homeName={home.shortName}
              awayName={away.shortName}
              homeSlug={home.slug}
              awaySlug={away.slug}
              homeColor={home.colorPrimary}
              awayColor={away.colorPrimary}
            />
          </Panel>
        </div>
      )}
    </div>
  );
}


function RestampBar({
  homeName,
  awayName,
  period,
  periodLabel,
  homeScore,
  awayScore,
  stamped,
  onPeriod,
  onHomeScore,
  onAwayScore,
}: {
  homeName: string;
  awayName: string;
  period: RestampPeriod | null;
  periodLabel: Record<RestampPeriod, string>;
  homeScore: string;
  awayScore: string;
  stamped: ReturnType<typeof restamp> | null;
  onPeriod: (p: RestampPeriod | null) => void;
  onHomeScore: (v: string) => void;
  onAwayScore: (v: string) => void;
}) {
  const missing = period != null && (homeScore === "" || awayScore === "");
  return (
    <div className="mt-8 border-t border-line pt-6">
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">In-game restamp</p>
      <p className="mt-1 text-sm text-muted">
        Same HX prior. Type the score at the stamp. Not a live feed.
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          aria-pressed={period == null}
          className={
            period == null
              ? "h-10 rounded-lg bg-accent px-3 text-sm text-accent-fg"
              : "h-10 rounded-lg bg-raised px-3 text-sm text-muted hover:text-fg"
          }
          onClick={() => onPeriod(null)}
        >
          Pregame
        </button>
        {RESTAMP_PERIODS.map((p) => (
          <button
            key={p}
            type="button"
            aria-pressed={period === p}
            className={
              period === p
                ? "h-10 rounded-lg bg-accent px-3 text-sm text-accent-fg"
                : "h-10 rounded-lg bg-raised px-3 text-sm text-muted hover:text-fg"
            }
            onClick={() => onPeriod(p)}
          >
            {periodLabel[p]}
          </button>
        ))}
      </div>
      {period ? (
        <div className="mt-4 flex flex-wrap items-end gap-3">
          <label className="text-sm text-muted">
            {homeName}
            <input
              inputMode="numeric"
              className="mt-1 block h-11 w-20 rounded-lg bg-raised px-3 tabular text-fg"
              value={homeScore}
              onChange={(e) => onHomeScore(e.target.value.replace(/[^0-9]/g, ""))}
            />
          </label>
          <span className="pb-3 text-muted">–</span>
          <label className="text-sm text-muted">
            {awayName}
            <input
              inputMode="numeric"
              className="mt-1 block h-11 w-20 rounded-lg bg-raised px-3 tabular text-fg"
              value={awayScore}
              onChange={(e) => onAwayScore(e.target.value.replace(/[^0-9]/g, ""))}
            />
          </label>
        </div>
      ) : null}
      {missing ? (
        <p className="mt-3 text-sm text-muted">Type both scores to restamp.</p>
      ) : null}
      {stamped ? (
        <p className="mt-3 text-sm text-muted">
          {periodLabel[stamped.period]} restamp{" "}
          {stamped.restampedSpread >= 0
            ? `${homeName} −${fmtNum(stamped.restampedSpread, 1)}`
            : `${awayName} −${fmtNum(-stamped.restampedSpread, 1)}`}
          {" · "}
          {homeName} {fmtPct(stamped.pHome * 100, 1)}
        </p>
      ) : null}
    </div>
  );
}

function TeamHead({
  team,
  side,
}: {
  team: { slug: string; name: string; shortName: string; colorPrimary: string; hxRank: number; conference: string };
  side: string;
}) {
  return (
    <div className="min-w-0 flex-1">
      <p className="text-[11px] uppercase tracking-[0.14em] text-faint">{side}</p>
      <div className="mt-2 flex items-center gap-2">
        <TeamMark slug={team.slug} color={team.colorPrimary} swatchClassName="h-8 w-1.5" logoSize={24} />
        <div>
          <div className="font-display text-3xl tracking-wide">{team.name}</div>
          <div className="text-sm text-muted">
            HX #{team.hxRank} · {team.conference}
          </div>
        </div>
      </div>
    </div>
  );
}
