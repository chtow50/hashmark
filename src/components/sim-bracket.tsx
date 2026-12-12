import { useMemo, useRef, useState } from "react";
import { Dices, ImageDown, RotateCcw, Sparkles } from "lucide-react";
import { TeamMark } from "@/components/marks";
import { Panel } from "@/components/shell";
import {
  bracketMatch,
  CFP_SEEDS,
  CFP_SOURCES,
  chalkPicks,
  emptyResult,
  lineText,
  prunePicks,
  resolveBracket,
  rng,
  ROUND_LABEL,
  runTrials,
  seedOf,
  topFinal,
  type MonteCarloResult,
  type Picks,
  type ResolvedGame,
  type RoundKey,
  type SimTeam,
} from "@/lib/cfb/sim-hub";
import { pct, readableColor } from "@/lib/cfb/sim-display";
import { cn } from "@/lib/utils";

const ORDER: Record<RoundKey, string[]> = {
  r1: ["r1-tb", "r1-bb", "r1-ti", "r1-mt"],
  qf: ["qf-rose", "qf-peach", "qf-cotton", "qf-fiesta"],
  sf: ["sf-orange", "sf-sugar"],
  nc: ["nc"],
};
const ROUNDS: RoundKey[] = ["r1", "qf", "sf", "nc"];

function fromLabel(id: string, games: ResolvedGame[], teams: Map<string, SimTeam>): string {
  const g = games.find((x) => x.id === id);
  if (!g) return "TBD";
  const n = (s: string | null) => (s ? (teams.get(s)?.shortName ?? s) : "TBD");
  if (g.round === "r1") return n(g.topSlug) + " / " + n(g.bottomSlug);
  return g.name + " winner";
}

function TeamRow({
  team,
  seed,
  p,
  picked,
  lost,
  onPick,
  placeholder,
}: {
  team: SimTeam | null;
  seed: number | null;
  p: number | null;
  picked: boolean;
  lost: boolean;
  onPick: () => void;
  placeholder: string;
}) {
  if (!team) {
    return (
      <div className="flex h-12 items-center gap-2 rounded-lg bg-inset px-2.5 text-xs text-faint">
        <span className="truncate">{placeholder}</span>
      </div>
    );
  }
  const color = readableColor(team.color);
  return (
    <button
      type="button"
      onClick={onPick}
      aria-pressed={picked}
      title={"Advance " + team.name}
      className={cn(
        "group relative flex h-12 w-full min-w-0 items-center gap-2 overflow-hidden rounded-lg px-2.5 text-left transition-colors duration-150",
        picked ? "bg-raised shadow-[var(--shadow-border-hover)]" : "bg-inset hover:bg-raised",
        lost && "opacity-45",
      )}
    >
      {p != null ? (
        <span
          aria-hidden
          className="absolute inset-y-0 left-0 opacity-[0.14] transition-[width] duration-300"
          style={{ width: (p * 100).toFixed(1) + "%", background: color }}
        />
      ) : null}
      <span className="relative w-5 shrink-0 text-right font-mono text-[11px] text-faint">{seed ?? ""}</span>
      <TeamMark slug={team.slug} color={team.color} logoSize={18} className="relative" />
      <span className="relative flex min-w-0 flex-1 flex-col leading-tight">
        <span className={cn("truncate text-sm", picked ? "text-fg" : "text-muted group-hover:text-fg")}>{team.shortName}</span>
        <span className="font-mono text-[10px] text-faint">HX {team.hxRating.toFixed(2)} · #{team.hxRank}</span>
      </span>
      <span className={cn("relative w-11 shrink-0 text-right font-mono text-xs tabular-nums", picked ? "text-fg" : "text-muted")}>
        {p != null ? Math.round(p * 100) + "%" : ""}
      </span>
      {picked ? <span aria-hidden className="relative -mr-1 h-5 w-[3px] rounded-full" style={{ background: color }} /> : null}
    </button>
  );
}

function GameCard({
  g,
  games,
  teams,
  onPick,
}: {
  g: ResolvedGame;
  games: ResolvedGame[];
  teams: Map<string, SimTeam>;
  onPick: (gameId: string, slug: string) => void;
}) {
  const top = g.topSlug ? (teams.get(g.topSlug) ?? null) : null;
  const bot = g.bottomSlug ? (teams.get(g.bottomSlug) ?? null) : null;
  const m = top && bot ? bracketMatch(g, top, bot) : null;
  const ph = (s: ResolvedGame["top"]) => ("from" in s ? fromLabel(s.from, games, teams) : "TBD");
  return (
    <div className="rounded-xl bg-surface p-2.5 shadow-[var(--shadow-border)]" data-game={g.id}>
      <div className="mb-2 flex min-w-0 items-baseline justify-between gap-2 px-0.5">
        <p className="truncate font-display text-[15px] tracking-wide text-fg">{g.name}</p>
        <p className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-faint">{g.campus ? "Campus" : "Neutral"}</p>
      </div>
      <div className="space-y-1">
        <TeamRow
          team={top}
          seed={top ? seedOf(top.slug) : null}
          p={m ? m.pA : null}
          picked={g.winner != null && g.winner === g.topSlug}
          lost={g.winner != null && g.winner !== g.topSlug}
          onPick={() => top && onPick(g.id, top.slug)}
          placeholder={ph(g.top)}
        />
        <TeamRow
          team={bot}
          seed={bot ? seedOf(bot.slug) : null}
          p={m ? 1 - m.pA : null}
          picked={g.winner != null && g.winner === g.bottomSlug}
          lost={g.winner != null && g.winner !== g.bottomSlug}
          onPick={() => bot && onPick(g.id, bot.slug)}
          placeholder={ph(g.bottom)}
        />
      </div>
      <div className="mt-2 flex min-w-0 items-end justify-between gap-2 px-0.5 text-[11px] leading-snug">
        <span className="min-w-0 text-faint">
          <span className="block truncate">{g.kickCt}</span>
          <span className="block truncate">{g.site} · {g.tv}</span>
        </span>
        {m && top && bot ? (
          <span className="shrink-0 text-right font-mono text-muted">
            <span className="block text-[9px] uppercase tracking-wider text-faint">HX line</span>
            {lineText(top.shortName, bot.shortName, m.spread)}
          </span>
        ) : null}
      </div>
    </div>
  );
}

function MiniBar({ p, color }: { p: number; color: string }) {
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-inset">
      <div className="h-full rounded-full transition-[width] duration-500" style={{ width: (p * 100).toFixed(2) + "%", background: color }} />
    </div>
  );
}

export function BracketSim({ teams }: { teams: Map<string, SimTeam> }) {
  const [picks, setPicks] = useState<Picks>({});
  const games = useMemo(() => resolveBracket(picks), [picks]);
  const byId = useMemo(() => new Map(games.map((g) => [g.id, g])), [games]);
  const [mc, setMc] = useState<MonteCarloResult | null>(null);
  const [running, setRunning] = useState<{ done: number; total: number } | null>(null);
  const [honor, setHonor] = useState(false);
  const [cardState, setCardState] = useState<"idle" | "busy" | "error">("idle");
  const runId = useRef(0);
  const missing = CFP_SEEDS.filter((s) => !teams.has(s.slug));

  function pick(gameId: string, slug: string) {
    setPicks((cur) => prunePicks({ ...cur, [gameId]: cur[gameId] === slug ? "" : slug }));
  }

  const pickedCount = games.filter((g) => g.winner).length;
  const champ = byId.get("nc")?.winner ? teams.get(byId.get("nc")!.winner!) : undefined;
  const pickProb = (g: ResolvedGame): number | null => {
    if (!g.winner || !g.topSlug || !g.bottomSlug) return null;
    const m = bracketMatch(g, teams.get(g.topSlug)!, teams.get(g.bottomSlug)!);
    return g.winner === g.topSlug ? m.pA : 1 - m.pA;
  };
  const bracketOdds = games.reduce((acc, g) => {
    const p = pickProb(g);
    return p == null ? acc : acc * p;
  }, 1);

  function run(n: number) {
    const id = ++runId.current;
    const seed = (crypto.getRandomValues(new Uint32Array(1))[0] ?? 1) >>> 0;
    const rand = rng(seed);
    const acc = emptyResult(seed);
    const locked = honor ? picks : {};
    const chunk = 500;
    setRunning({ done: 0, total: n });
    const step = () => {
      if (id !== runId.current) return;
      const k = Math.min(chunk, n - acc.trials);
      runTrials(acc, k, teams, rand, locked);
      setMc({ ...acc, byTeam: { ...acc.byTeam }, finals: { ...acc.finals } });
      if (acc.trials < n) {
        setRunning({ done: acc.trials, total: n });
        setTimeout(step, 0);
      } else setRunning(null);
    };
    setTimeout(step, 0);
  }

  async function makeCard() {
    setCardState("busy");
    try {
      const { renderBracketCard, downloadBlob } = await import("@/lib/cfb/bracket-card");
      const probs: Record<string, number | null> = {};
      for (const g of games) probs[g.id] = pickProb(g);
      const blob = await renderBracketCard(games, teams, probs, seedOf);
      downloadBlob(blob, "hashmark-cfp-bracket.png");
      setCardState("idle");
    } catch {
      setCardState("error");
    }
  }

  if (missing.length) {
    return (
      <Panel>
        <p className="text-sm text-warn">Bracket unavailable: no HX row for {missing.map((m) => m.slug).join(", ")}.</p>
      </Panel>
    );
  }

  const fin = mc ? topFinal(mc) : null;
  const rows = mc
    ? [...CFP_SEEDS].sort((a, b) => (mc.byTeam[b.slug].reachNc - mc.byTeam[a.slug].reachNc) || a.seed - b.seed)
    : [];

  return (
    <div className="space-y-6">
      <Panel>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">Pick your bracket</p>
            <p className="mt-1 text-sm text-muted">
              Tap a team to send it on. Every later game re-prices with the live HX line and win probability.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setPicks((p) => chalkPicks(teams, p))}
              className="inline-flex min-h-10 items-center gap-2 rounded-md border border-line px-3 text-sm text-muted transition-colors hover:text-fg"
            >
              <Sparkles className="size-4" aria-hidden /> Fill HX favorites
            </button>
            <button
              type="button"
              onClick={() => setPicks({})}
              disabled={!pickedCount}
              className="inline-flex min-h-10 items-center gap-2 rounded-md border border-line px-3 text-sm text-muted transition-colors hover:text-fg disabled:opacity-50"
            >
              <RotateCcw className="size-4" aria-hidden /> Reset
            </button>
            <button
              type="button"
              onClick={makeCard}
              disabled={!pickedCount || cardState === "busy"}
              className="inline-flex min-h-10 items-center gap-2 rounded-md bg-accent px-3 text-sm font-medium text-accent-fg transition-opacity hover:opacity-90 disabled:opacity-50"
            >
              <ImageDown className="size-4" aria-hidden />
              <span aria-live="polite">{cardState === "busy" ? "Drawing…" : cardState === "error" ? "Couldn't draw card" : "Bracket card"}</span>
            </button>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2 text-center sm:max-w-md">
          <div className="rounded-lg bg-inset px-2 py-2">
            <p className="font-mono text-lg text-fg tabular-nums">{pickedCount}/11</p>
            <p className="text-[11px] text-faint">Games picked</p>
          </div>
          <div className="rounded-lg bg-inset px-2 py-2">
            <p className="font-mono text-lg text-fg tabular-nums">{pickedCount ? (bracketOdds >= 0.001 ? pct(bracketOdds) : "1 in " + Math.round(1 / bracketOdds).toLocaleString()) : "—"}</p>
            <p className="text-[11px] text-faint">HX odds all picks hit</p>
          </div>
          <div className="min-w-0 rounded-lg bg-inset px-2 py-2">
            <p className="truncate font-mono text-lg text-fg" style={champ ? { color: readableColor(champ.color) } : undefined}>
              {champ ? champ.shortName : "—"}
            </p>
            <p className="text-[11px] text-faint">My champion</p>
          </div>
        </div>
      </Panel>

      <div className="grid gap-x-4 gap-y-6 lg:grid-cols-4" data-testid="bracket">
        {ROUNDS.map((rk) => (
          <section key={rk} className="flex min-w-0 flex-col">
            <h3 className="mb-2 flex items-baseline justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
              <span>{ROUND_LABEL[rk]}</span>
              <span className="normal-case tracking-normal">{rk === "r1" ? "Higher seed hosts" : rk === "nc" ? "Jan 25" : "Neutral"}</span>
            </h3>
            <div className="flex flex-1 flex-col justify-around gap-3">
              {ORDER[rk].map((id) => (
                <GameCard key={id} g={byId.get(id)!} games={games} teams={teams} onPick={pick} />
              ))}
            </div>
          </section>
        ))}
      </div>

      <Panel>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0 max-w-xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">Monte Carlo</p>
            <h3 className="mt-1 font-display text-2xl tracking-wide text-fg">Play the bracket out thousands of times</h3>
            <p className="mt-1 text-sm text-muted">
              Each trial plays all 11 games as coin flips weighted by HX win probability (campus home field in the
              first round, neutral after). It runs in your browser.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <label className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-md border border-line px-3 text-sm text-muted">
              <input type="checkbox" checked={honor} onChange={(e) => setHonor(e.target.checked)} className="size-4 accent-[var(--color-accent)]" />
              Lock my picks
            </label>
            {[1000, 10000].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => run(n)}
                disabled={running != null}
                data-testid={"run-" + n}
                className="inline-flex min-h-10 items-center gap-2 rounded-md bg-accent px-3 text-sm font-medium text-accent-fg transition-opacity hover:opacity-90 disabled:opacity-50"
              >
                <Dices className="size-4" aria-hidden /> Run {n.toLocaleString()}
              </button>
            ))}
          </div>
        </div>
        {running ? (
          <div className="mt-4" aria-live="polite">
            <MiniBar p={running.done / running.total} color="var(--color-accent)" />
            <p className="mt-1 font-mono text-[11px] text-faint">
              {running.done.toLocaleString()} / {running.total.toLocaleString()} trials
            </p>
          </div>
        ) : null}
        {mc && mc.trials > 0 ? (
          <div className="mt-5 space-y-5" data-testid="mc-results">
            <div className="grid gap-2 sm:grid-cols-3">
              <div className="min-w-0 rounded-lg bg-inset p-3">
                <p className="text-[11px] uppercase tracking-wider text-faint">Most likely title game</p>
                <p className="mt-1 truncate text-sm text-fg">
                  {fin ? teams.get(fin.a)!.shortName + " vs " + teams.get(fin.b)!.shortName : "—"}
                </p>
                <p className="font-mono text-xs text-muted">{fin ? pct(fin.share) + " of trials" : ""}</p>
              </div>
              <div className="rounded-lg bg-inset p-3">
                <p className="text-[11px] uppercase tracking-wider text-faint">At least one first-round upset</p>
                <p className="mt-1 font-mono text-lg text-fg">{pct(mc.anyR1Upset / mc.trials)}</p>
              </div>
              <div className="rounded-lg bg-inset p-3">
                <p className="text-[11px] uppercase tracking-wider text-faint">Lower seed wins per bracket</p>
                <p className="mt-1 font-mono text-lg text-fg">{(mc.lowerSeedWins / mc.trials).toFixed(2)} <span className="text-xs text-faint">of 11 games</span></p>
              </div>
            </div>
            <div className="overflow-hidden rounded-lg">
              <div className="grid grid-cols-[1.6rem_minmax(0,1fr)_repeat(3,minmax(0,4.6rem))] items-center gap-x-2 border-b border-line px-1 pb-2 font-mono text-[10px] uppercase tracking-wider text-faint sm:grid-cols-[2rem_minmax(0,1fr)_3.5rem_repeat(3,minmax(0,8rem))]">
                <span>Seed</span>
                <span>Team</span>
                <span className="hidden sm:block">HX</span>
                <span>Quarters</span>
                <span>Semis</span>
                <span>Title game</span>
              </div>
              {rows.map((s) => {
                const t = teams.get(s.slug)!;
                const c = mc.byTeam[s.slug];
                const color = readableColor(t.color);
                const cell = (v: number, bye = false) => (
                  <div className="min-w-0">
                    <p className="font-mono text-xs tabular-nums text-fg">{bye ? "Bye" : pct(v / mc.trials)}</p>
                    <MiniBar p={v / mc.trials} color={color} />
                  </div>
                );
                return (
                  <div key={s.slug} className="grid grid-cols-[1.6rem_minmax(0,1fr)_repeat(3,minmax(0,4.6rem))] items-center gap-x-2 border-b border-line/60 px-1 py-2 sm:grid-cols-[2rem_minmax(0,1fr)_3.5rem_repeat(3,minmax(0,8rem))]">
                    <span className="font-mono text-xs text-faint">{s.seed}</span>
                    <span className="flex min-w-0 items-center gap-2">
                      <TeamMark slug={t.slug} color={t.color} logoSize={16} />
                      <span className="truncate text-sm text-fg">{t.shortName}</span>
                    </span>
                    <span className="hidden font-mono text-xs text-muted sm:block">{t.hxRating.toFixed(2)}</span>
                    {cell(c.reachQf, s.seed <= 4)}
                    {cell(c.reachSf)}
                    {cell(c.reachNc)}
                  </div>
                );
              })}
            </div>
            <p className="text-xs leading-relaxed text-faint">
              {mc.trials.toLocaleString()} trials · seed {mc.seed} · {honor && pickedCount ? "your picks locked as results" : "no picks locked"}. Columns are the
              share of trials a team reached that round. Simulated from HX; title-game appearance is the last column shown here.
            </p>
          </div>
        ) : (
          <p className="mt-4 text-sm text-faint">Run a simulation to see each team's path through the bracket.</p>
        )}
      </Panel>

      <p className="text-xs leading-relaxed text-faint">
        Field, seeds, sites and kick times (converted to Central) from the final CFP ranking of Dec 6, 2026:{" "}
        {CFP_SOURCES.map((s, i) => (
          <span key={s.url}>
            <a href={s.url} target="_blank" rel="noreferrer" className="underline decoration-line underline-offset-2 hover:text-fg">
              {s.label}
            </a>
            {i < CFP_SOURCES.length - 1 ? " · " : ""}
          </span>
        ))}
        . Semifinal pairings per the CFP schedule: Orange Bowl gets the Rose and Peach winners, Sugar Bowl the Cotton and Fiesta winners.
      </p>
    </div>
  );
}

