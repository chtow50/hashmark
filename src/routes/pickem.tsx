import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { DeskChip, TeamMark } from "@/components/marks";
import { PageHead, Panel } from "@/components/shell";
import { ShareImageButton } from "@/components/share-button";
import { Button } from "@/components/ui/button";
import { formatKickCt, formatKickDayTitle } from "@/lib/cfb/chicago";
import { favoriteLine } from "@/lib/cfb/featured";
import {
  cardStats,
  isLocked,
  parsePicks,
  PICKEM_STORAGE_KEY,
  PICKEM_WEEKS,
  scorePicks,
  shareText,
  toPickemGames,
  type PickMap,
  type PickemGame,
  type Side,
} from "@/lib/cfb/pickem";
import { listScheduleWeek } from "@/lib/cfb/queries";
import { seo } from "@/lib/seo";
import { cn, fmtPct } from "@/lib/utils";

const WEEK_TITLES: Record<number, string> = {
  14: "Week 14 · Championship weekend",
  15: "Week 15 · Army–Navy",
  16: "Week 16 · Bowls and CFP first round",
};

export const Route = createFileRoute("/pickem")({
  loader: async () => {
    const weeks = await Promise.all(PICKEM_WEEKS.map((week) => listScheduleWeek({ data: { week } })));
    return { weeks: PICKEM_WEEKS.map((week, i) => ({ week, games: toPickemGames(weeks[i]!) })) };
  },
  component: PickemPage,
  head: () =>
    seo({
      path: "/pickem",
      title: "Beat the Model · College football pick'em vs HX · HASHMARK",
      image: "/og/pickem.jpg",
      description:
        "Pick Army–Navy, every bowl and the CFP first round, then see which side HX took and how you grade against it on the tape. Picks stay on your device.",
    }),
});

function usePicks(): [PickMap | null, (key: string, side: Side) => void, (key: string) => void] {
  const [picks, setPicks] = useState<PickMap | null>(null);
  useEffect(() => {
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
  const write = useCallback((next: PickMap) => {
    setPicks(next);
    try {
      window.localStorage.setItem(PICKEM_STORAGE_KEY, JSON.stringify(next));
    } catch {
      /* private mode: picks last for this visit only */
    }
  }, []);
  const set = useCallback(
    (key: string, side: Side) => write({ ...(picks ?? {}), [key]: { side, at: new Date().toISOString() } }),
    [picks, write],
  );
  const clear = useCallback(
    (key: string) => {
      const next = { ...(picks ?? {}) };
      delete next[key];
      write(next);
    },
    [picks, write],
  );
  return [picks, set, clear];
}

function PickemPage() {
  const { weeks } = Route.useLoaderData();
  const [picks, setPick, clearPick] = usePicks();
  const [now, setNow] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  const all = useMemo(() => weeks.flatMap((w) => w.games), [weeks]);
  const score = useMemo(() => scorePicks(all, picks ?? {}), [all, picks]);
  const picked = Object.keys(picks ?? {}).filter((k) => all.some((g) => g.key === k)).length;
  const copy = async () => {
    const text = shareText(all, picks ?? {});
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked */
    }
  };

  return (
    <div>
      <PageHead
        kicker="Beat the Model"
        title="Pick'em vs HX"
        lede="Pick Army–Navy, every bowl and the CFP first round. Lock a pick and HX's side opens up. Final scores grade you against HX on the same games. Picks change until kickoff and stay on this device."
      />

      <Panel className="mb-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">Your tape vs HX</p>
        {score.graded > 0 ? (
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Stat label="You" value={`${score.youWins}–${score.graded - score.youWins}`} sub={`${fmtPct((score.youWins / score.graded) * 100, 0)} on ${score.graded} FINAL`} />
            <Stat label="HX" value={`${score.hxWins}–${score.graded - score.hxWins}`} sub="same games" />
            <Stat
              label="Against HX"
              value={score.disagreements ? `${score.youWinsOnDisagreements}–${score.disagreements - score.youWinsOnDisagreements}` : "—"}
              sub={score.disagreements ? "when you took the other side" : "no disagreements yet"}
            />
            <Stat label="Still live" value={String(score.pending)} sub={`${score.open} unpicked`} />
          </div>
        ) : (
          <p className="mt-2 text-sm leading-relaxed text-muted">
            {picks === null
              ? "Loading your picks…"
              : picked > 0
                ? `${picked} pick${picked === 1 ? "" : "s"} locked in. Your record against HX shows up when the first game goes FINAL.`
                : "No picks yet. Tap a team below to start."}
          </p>
        )}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <Button variant="outline" size="sm" onClick={copy} disabled={picked === 0}>
            {copied ? "Copied" : "Copy my picks"}
          </Button>
          {picked > 0 ? (
            <ShareImageButton
              label="Share my card"
              card={() => {
                const c = cardStats(all, picks ?? {});
                const g = c.score;
                const stats =
                  g.graded > 0
                    ? [
                        { label: "You", value: `${g.youWins}–${g.graded - g.youWins}` },
                        { label: "HX", value: `${g.hxWins}–${g.graded - g.hxWins}` },
                        { label: "Against HX", value: g.disagreements ? `${g.youWinsOnDisagreements}–${g.disagreements - g.youWinsOnDisagreements}` : "—" },
                        { label: "Picks", value: `${c.picks}/${c.slate}` },
                      ]
                    : [
                        { label: "Picks locked", value: `${c.picks}/${c.slate}` },
                        { label: "Against HX", value: String(c.againstHx) },
                      ];
                return {
                  kicker: "Beat the Model",
                  title: "My picks vs HX",
                  subtitle: g.graded > 0 ? `Graded on ${g.graded} FINAL game${g.graded === 1 ? "" : "s"}` : "Army–Navy, bowls and the CFP first round",
                  stats,
                  footer: "Pick'em · HX is the only rating · hashmarkcfb.com/pickem",
                  filename: "hashmark-pickem",
                };
              }}
            />
          ) : null}
          <span className="text-xs text-faint">No account, no leaderboard yet. Nothing leaves your browser.</span>
        </div>
      </Panel>

      {weeks.map(({ week, games }) => (
        <section key={week} className="mb-8" aria-labelledby={`wk-${week}`}>
          <h2 id={`wk-${week}`} className="mb-3 font-display text-2xl tracking-wide">
            {WEEK_TITLES[week] ?? `Week ${week}`}
          </h2>
          {games.length === 0 ? (
            <Panel>
              <p className="text-sm text-muted">No rated games on this slate yet.</p>
            </Panel>
          ) : (
            <div className="grid gap-3">
              {games.map((g) => (
                <PickCard
                  key={g.key}
                  g={g}
                  pick={picks?.[g.key]?.side ?? null}
                  ready={picks !== null && now !== null}
                  locked={now === null ? false : isLocked(g, now)}
                  onPick={(s) => setPick(g.key, s)}
                  onClear={() => clearPick(g.key)}
                />
              ))}
            </div>
          )}
        </section>
      ))}

      <Panel>
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">What's next</p>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Bowl games and the College Football Playoff get added once the field is set after Selection Sunday (Dec. 6). HX's side is its pregame line. Once a game is FINAL it grades on the locked pregame HX. See how HX has done all year on{" "}
          <Link to="/accuracy" className="text-fg underline underline-offset-2">
            the accuracy tape
          </Link>
          .
        </p>
      </Panel>
    </div>
  );
}

function Stat({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <div className="rounded-lg bg-inset p-3">
      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint">{label}</p>
      <p className="mt-1 font-display text-3xl tabular tracking-wide">{value}</p>
      <p className="mt-0.5 text-xs text-muted">{sub}</p>
    </div>
  );
}

function PickCard({
  g,
  pick,
  ready,
  locked,
  onPick,
  onClear,
}: {
  g: PickemGame;
  pick: Side | null;
  ready: boolean;
  locked: boolean;
  onPick: (s: Side) => void;
  onClear: () => void;
}) {
  const x = g.game;
  const reveal = pick !== null || locked;
  const final = g.winner !== null;
  const hxName = g.hxSide === "home" ? x.homeShort : x.awayShort;
  const vegas = x.vegasSpread == null ? null : favoriteLine(x.homeShort, x.awayShort, x.vegasSpread);
  const kick = `${formatKickDayTitle(x.kickoffAt, x.kickoffDate)}${x.kickoffAt ? ` · ${formatKickCt(x.kickoffAt)}` : ""}${x.tv ? ` · ${x.tv}` : ""}`;

  const sideButton = (side: Side) => {
    const name = side === "home" ? x.homeName : x.awayName;
    const slug = side === "home" ? x.homeSlug : x.awaySlug;
    const color = side === "home" ? x.homeColor : x.awayColor;
    const rank = side === "home" ? x.homeRank : x.awayRank;
    const score = side === "home" ? x.homeScore : x.awayScore;
    const selected = pick === side;
    const won = final && g.winner === side;
    return (
      <button
        type="button"
        onClick={() => (selected && !locked ? onClear() : onPick(side))}
        disabled={locked || !ready}
        aria-pressed={selected}
        className={cn(
          "flex min-h-14 w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left transition-colors duration-150",
          "bg-raised enabled:hover:bg-border disabled:cursor-default",
          selected && "bg-accent text-accent-fg enabled:hover:bg-accent",
        )}
      >
        <span className="flex min-w-0 items-center gap-2.5">
          <TeamMark slug={slug} color={color} />
          <span className="min-w-0">
            <span className="block truncate font-medium">{name}</span>
            <span className={cn("block text-xs", selected ? "text-accent-fg/70" : "text-faint")}>HX #{rank}</span>
          </span>
        </span>
        <span className="flex items-center gap-2 font-mono text-sm tabular">
          {final && score != null ? <span className={won ? "font-medium" : "opacity-70"}>{score}</span> : null}
          {selected ? <span className="text-xs uppercase tracking-[0.12em]">Your pick</span> : null}
        </span>
      </button>
    );
  };

  let verdict: string | null = null;
  if (final && pick) {
    const you = pick === g.winner;
    const hx = g.hxSide === g.winner;
    verdict = `${you ? "You got it" : "You missed"} · HX ${hx ? "got it" : "missed"}`;
  }

  return (
    <Panel>
      <div className="flex flex-wrap items-center gap-2">
        {final ? <DeskChip tone="accent">Final</DeskChip> : locked ? <DeskChip tone="warn">Locked</DeskChip> : <DeskChip>Open</DeskChip>}
        <span className="text-sm text-muted">
          {x.neutral ? "Neutral site · " : ""}
          {x.location}
        </span>
      </div>
      <p className="mt-1 font-mono text-xs tabular text-muted">{kick}</p>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {sideButton("away")}
        {sideButton("home")}
      </div>
      <div className="mt-3 min-h-5 text-sm">
        {reveal ? (
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-muted">
            <span>
              HX takes <span className="text-fg">{hxName}</span> · {fmtPct(g.hxWinPct * 100, 1)} to win · by {g.hxMargin.toFixed(1)}
            </span>
            {vegas ? <span>Vegas {vegas}</span> : null}
            {pick && !final ? (
              <span className={pick === g.hxSide ? "text-up" : "text-warn"}>{pick === g.hxSide ? "You agree with HX" : "You're against HX"}</span>
            ) : null}
            {verdict ? (
              <span className="inline-flex items-center gap-1 text-fg">
                {pick === g.winner ? <Check className="size-4 text-up" aria-hidden /> : <X className="size-4 text-down" aria-hidden />}
                {verdict}
              </span>
            ) : null}
          </p>
        ) : (
          <p className="text-faint">Lock a pick to see which side HX took.</p>
        )}
      </div>
      {final ? (
        <Link
          to="/games/$key"
          params={{ key: g.key }}
          className="mt-2 inline-block text-sm text-muted underline underline-offset-2 hover:text-fg"
        >
          Game page
        </Link>
      ) : (
        <Link
          to="/matchup"
          search={{ home: x.homeSlug, away: x.awaySlug, ...(x.neutral ? { neutral: true } : {}) }}
          className="mt-2 inline-block text-sm text-muted underline underline-offset-2 hover:text-fg"
        >
          Open matchup
        </Link>
      )}
    </Panel>
  );
}
