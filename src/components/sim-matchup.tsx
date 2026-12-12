import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeftRight, Dices, Play } from "lucide-react";
import { TeamMark } from "@/components/marks";
import { Panel, TeamSelect } from "@/components/shell";
import { hxMatch, lineText, marginBands, normPdf, rng, simBatch, simScore, type BatchResult, type HxMatch, type SimGame, type SimTeam, type Venue } from "@/lib/cfb/sim-hub";
import { fmtStat, SIM_STAT_DEFS, statRanks, type SimStats } from "@/lib/cfb/sim-hub-stats";
import { colorPair, pct } from "@/lib/cfb/sim-display";
import { cn } from "@/lib/utils";

const XMAX = 49;

function Curve({ m, cA, cB, batch, aShort, bShort }: { m: HxMatch; cA: string; cB: string; batch: BatchResult | null; aShort: string; bShort: string }) {
  const W = 640;
  const H = 220;
  const padB = 28;
  const x = (v: number) => ((v + XMAX) / (2 * XMAX)) * W;
  const pts: [number, number][] = [];
  for (let v = -XMAX; v <= XMAX; v += 0.5) pts.push([v, normPdf(v, m.spread, m.sigma)]);
  let yMax = Math.max(...pts.map((p) => p[1]));
  let histMax = 0;
  if (batch) {
    for (const [, c] of batch.hist) histMax = Math.max(histMax, c / batch.n);
    yMax = Math.max(yMax, histMax);
  }
  const y = (d: number) => H - padB - (d / (yMax * 1.08)) * (H - padB - 12);
  const area = (lo: number, hi: number) => {
    const seg = pts.filter((p) => p[0] >= lo && p[0] <= hi);
    if (!seg.length) return "";
    return "M" + x(seg[0][0]) + "," + y(0) + seg.map((p) => " L" + x(p[0]).toFixed(1) + "," + y(p[1]).toFixed(1)).join("") + " L" + x(seg[seg.length - 1][0]) + "," + y(0) + "Z";
  };
  const line = pts.map((p, i) => (i ? "L" : "M") + x(p[0]).toFixed(1) + "," + y(p[1]).toFixed(1)).join(" ");
  const ticks = [-42, -28, -14, 0, 14, 28, 42];
  const bw = (W / (2 * XMAX)) * 0.8;
  return (
    <svg viewBox={"0 0 " + W + " " + H} className="block h-auto w-full" role="img" aria-label={"Score margin distribution: " + aShort + " wins right of zero, " + bShort + " left of zero"}>
      {[-16.5, -8.5, 8.5, 16.5].map((v) => (
        <line key={v} x1={x(v)} x2={x(v)} y1={12} y2={y(0)} stroke="var(--color-line)" strokeDasharray="3 4" />
      ))}
      <path d={area(0, XMAX)} fill={cA} opacity={0.32} />
      <path d={area(-XMAX, 0)} fill={cB} opacity={0.32} />
      {batch
        ? [...batch.hist.entries()].map(([k, c]) => (
            <rect key={k} x={x(k) - bw / 2} width={bw} y={y(c / batch.n)} height={Math.max(0, y(0) - y(c / batch.n))} fill={k > 0 ? cA : cB} opacity={0.75} />
          ))
        : null}
      <path d={line} fill="none" stroke="var(--color-fg)" strokeWidth={1.5} opacity={0.85} />
      <line x1={x(0)} x2={x(0)} y1={8} y2={y(0)} stroke="var(--color-fg)" strokeWidth={1} opacity={0.5} />
      <line x1={x(m.spread)} x2={x(m.spread)} y1={8} y2={y(0)} stroke="var(--color-accent)" strokeWidth={1.5} />
      <line x1={0} x2={W} y1={y(0)} y2={y(0)} stroke="var(--color-line)" />
      {ticks.map((t) => (
        <text key={t} x={x(t)} y={H - 8} textAnchor="middle" className="fill-[var(--color-faint)] font-mono" fontSize={11}>
          {t === 0 ? "0" : t > 0 ? "+" + t : String(-t)}
        </text>
      ))}
      <text x={6} y={22} className="fill-[var(--color-muted)]" fontSize={12}>{"← " + bShort + " wins"}</text>
      <text x={W - 6} y={22} textAnchor="end" className="fill-[var(--color-muted)]" fontSize={12}>{aShort + " wins →"}</text>
    </svg>
  );
}

function StatBars({ a, b, stats, cA, cB }: { a: SimTeam; b: SimTeam; stats: Record<string, SimStats>; cA: string; cB: string }) {
  const ranks = useMemo(() => SIM_STAT_DEFS.map((d) => statRanks(stats, d)), [stats]);
  const n = Object.keys(stats).length;
  const sa = stats[a.slug];
  const sb = stats[b.slug];
  if (!sa || !sb) return <p className="text-sm text-faint">No season stat row for {!sa ? a.name : b.name}.</p>;
  let lastSide = "";
  return (
    <div className="space-y-2.5">
      {SIM_STAT_DEFS.map((d, i) => {
        const ra = ranks[i].get(a.slug) ?? null;
        const rb = ranks[i].get(b.slug) ?? null;
        const wa = ra ? (n + 1 - ra) / n : 0;
        const wb = rb ? (n + 1 - rb) / n : 0;
        const head = d.side !== lastSide ? d.side : null;
        lastSide = d.side;
        const aBetter = ra != null && rb != null && ra < rb;
        const bBetter = ra != null && rb != null && rb < ra;
        return (
          <div key={d.key}>
            {head ? <p className="mb-1.5 mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-faint first:mt-0">{head}</p> : null}
            <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,8.5rem)_minmax(0,1fr)] items-center gap-2 sm:grid-cols-[minmax(0,1fr)_12rem_minmax(0,1fr)]">
              <div className="flex min-w-0 items-center gap-2">
                <span className={cn("w-14 shrink-0 text-right font-mono text-xs tabular-nums", aBetter ? "text-fg" : "text-muted")}>{fmtStat(sa[d.key], d)}</span>
                <div className="flex h-2 flex-1 justify-end overflow-hidden rounded-full bg-inset">
                  <div className="h-full rounded-full transition-[width] duration-500" style={{ width: (wa * 100).toFixed(1) + "%", background: cA, opacity: aBetter ? 1 : 0.45 }} />
                </div>
              </div>
              <div className="min-w-0 text-center">
                <p className="truncate text-[11px] leading-tight text-muted">{d.label}</p>
                <p className="font-mono text-[10px] text-faint">#{ra ?? "—"} · #{rb ?? "—"}</p>
              </div>
              <div className="flex min-w-0 items-center gap-2">
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-inset">
                  <div className="h-full rounded-full transition-[width] duration-500" style={{ width: (wb * 100).toFixed(1) + "%", background: cB, opacity: bBetter ? 1 : 0.45 }} />
                </div>
                <span className={cn("w-14 shrink-0 font-mono text-xs tabular-nums", bBetter ? "text-fg" : "text-muted")}>{fmtStat(sb[d.key], d)}</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

type Tick = { game: SimGame; shownA: number; shownB: number; done: boolean };

export function MatchupSim({
  teams,
  stats,
  statsAsOf,
  aSlug,
  bSlug,
  venue,
  onChange,
}: {
  teams: SimTeam[];
  stats: Record<string, SimStats>;
  statsAsOf: string;
  aSlug: string;
  bSlug: string;
  venue: Venue;
  onChange: (next: { a?: string; b?: string; venue?: Venue }) => void;
}) {
  const bySlug = useMemo(() => new Map(teams.map((t) => [t.slug, t])), [teams]);
  const a = bySlug.get(aSlug) ?? teams[0];
  const b = bySlug.get(bSlug) ?? teams[1];
  const m = useMemo(() => hxMatch(a, b, venue), [a, b, venue]);
  const bands = marginBands(m);
  const [cA, cB] = colorPair(a.color, b.color);
  const [batch, setBatch] = useState<BatchResult | null>(null);
  const [tick, setTick] = useState<Tick | null>(null);
  const [log, setLog] = useState<SimGame[]>([]);
  const raf = useRef<number | null>(null);
  const key = a.slug + "|" + b.slug + "|" + venue;

  useEffect(() => {
    setBatch(null);
    setTick(null);
    setLog([]);
    return () => {
      if (raf.current != null) cancelAnimationFrame(raf.current);
    };
  }, [key]);

  const seedRand = () => rng((crypto.getRandomValues(new Uint32Array(1))[0] ?? 7) >>> 0);

  function simOne() {
    const g = simScore(m, seedRand());
    if (raf.current != null) cancelAnimationFrame(raf.current);
    const start = performance.now();
    const dur = 900;
    const frame = (now: number) => {
      const t = Math.min(1, (now - start) / dur);
      const e = 1 - (1 - t) ** 3;
      setTick({ game: g, shownA: Math.round(g.a * e), shownB: Math.round(g.b * e), done: t >= 1 });
      if (t < 1) raf.current = requestAnimationFrame(frame);
      else setLog((l) => [g, ...l].slice(0, 8));
    };
    raf.current = requestAnimationFrame(frame);
  }

  function simMany() {
    setBatch(simBatch(m, 1000, seedRand(), XMAX));
  }

  const fav = m.pA >= 0.5 ? a : b;
  const pFav = Math.max(m.pA, 1 - m.pA);
  const venueLabel = venue === "n" ? "Neutral site" : (venue === "a" ? a.shortName : b.shortName) + " at home";
  const topScores = batch ? [...batch.scores.entries()].sort((x, y) => y[1] - x[1]).slice(0, 5) : [];
  const projA = Math.max(6, Math.round(m.total / 2 + m.spread / 2));
  const projB = Math.max(6, Math.round(m.total / 2 - m.spread / 2));

  return (
    <div className="space-y-6">
      <Panel>
        <div className="grid items-end gap-3 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
          <TeamSelect id="sim-a" label="Team A" value={a.slug} teams={teams} onChange={(s) => onChange({ a: s })} />
          <button
            type="button"
            onClick={() => onChange({ a: b.slug, b: a.slug, venue: venue === "a" ? "b" : venue === "b" ? "a" : "n" })}
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-md border border-line px-3 text-sm text-muted transition-colors hover:text-fg"
            aria-label="Swap teams"
          >
            <ArrowLeftRight className="size-4" aria-hidden /> <span className="sm:hidden">Swap</span>
          </button>
          <TeamSelect id="sim-b" label="Team B" value={b.slug} teams={teams} onChange={(s) => onChange({ b: s })} />
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2" role="radiogroup" aria-label="Venue">
          {(["a", "n", "b"] as Venue[]).map((v) => (
            <button
              key={v}
              type="button"
              role="radio"
              aria-checked={venue === v}
              onClick={() => onChange({ venue: v })}
              className={cn(
                "min-h-10 rounded-md px-3 text-sm transition-colors",
                venue === v ? "bg-accent text-accent-fg" : "border border-line text-muted hover:text-fg",
              )}
            >
              {v === "n" ? "Neutral" : (v === "a" ? a.shortName : b.shortName) + " home"}
            </button>
          ))}
        </div>
      </Panel>

      {a.slug === b.slug ? (
        <Panel>
          <p className="text-sm text-muted">Pick two different teams.</p>
        </Panel>
      ) : (
        <>
          <Panel>
            <div className="grid grid-cols-2 items-center gap-3 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
              {[a, b].map((t, i) => (
                <div key={t.slug} className={cn("min-w-0", i === 1 ? "order-2 text-right sm:order-3" : "order-1")}>
                  <div className={cn("flex min-w-0 items-center gap-2", i === 1 && "flex-row-reverse")}>
                    <TeamMark slug={t.slug} color={t.color} logoSize={28} />
                    <p className="truncate font-display text-2xl tracking-wide text-fg sm:text-3xl">{t.shortName}</p>
                  </div>
                  <p className="mt-1 font-mono text-xs text-faint">
                    HX {t.hxRating.toFixed(2)} · #{t.hxRank} · {t.w}-{t.l}
                  </p>
                  <p className="mt-2 font-mono text-3xl tabular-nums sm:text-4xl" style={{ color: i === 0 ? cA : cB }} data-testid={i === 0 ? "p-a" : "p-b"}>
                    {pct(i === 0 ? m.pA : 1 - m.pA)}
                  </p>
                </div>
              ))}
              <div className="order-3 col-span-2 rounded-lg bg-inset py-2 text-center sm:order-2 sm:col-span-1 sm:bg-transparent sm:py-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint">HX line</p>
                <p className="mt-1 whitespace-nowrap font-mono text-sm text-fg sm:text-base">{lineText(a.shortName, b.shortName, m.spread)}</p>
                <p className="mt-1 font-mono text-[11px] text-faint">{projA}–{projB}</p>
              </div>
            </div>
            <div className="mt-4 flex h-2.5 overflow-hidden rounded-full bg-inset">
              <div className="h-full transition-[width] duration-500" style={{ width: (m.pA * 100).toFixed(2) + "%", background: cA }} />
              <div className="h-full flex-1" style={{ background: cB, opacity: 0.85 }} />
            </div>
            <p className="mt-2 text-xs text-faint">
              {venueLabel}. {fav.shortName} wins {pct(pFav)} of the time per HX; projected score {a.shortName} {projA}, {b.shortName} {projB}.
            </p>
          </Panel>

          <div className="grid gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
            <Panel className="min-w-0">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">Score margin distribution</p>
              <h3 className="mt-1 font-display text-2xl tracking-wide text-fg">How this game could end</h3>
              <div className="mt-3">
                <Curve m={m} cA={cA} cB={cB} batch={batch} aShort={a.shortName} bShort={b.shortName} />
              </div>
              <div className="mt-3 grid grid-cols-5 gap-1.5 text-center">
                {[
                  { l: b.shortName + " 17+", p: bands.bBig, c: cB },
                  { l: b.shortName + " 9–16", p: bands.bTwo, c: cB },
                  { l: "One score", p: bands.oneScore, c: "var(--color-accent)" },
                  { l: a.shortName + " 9–16", p: bands.aTwo, c: cA },
                  { l: a.shortName + " 17+", p: bands.aBig, c: cA },
                ].map((x) => (
                  <div key={x.l} className="min-w-0 rounded-lg bg-inset px-1 py-2">
                    <p className="font-mono text-sm tabular-nums text-fg">{pct(x.p, 0)}</p>
                    <p className="truncate text-[10px] text-faint" title={x.l}>{x.l}</p>
                    <div className="mx-auto mt-1 h-0.5 w-6 rounded-full" style={{ background: x.c }} />
                  </div>
                ))}
              </div>
              <p className="mt-3 text-xs leading-relaxed text-faint">
                Upset chance (HX underdog wins): <span className="font-mono text-muted">{pct(bands.upset)}</span>. The curve is a normal
                margin centered on the HX spread with a width of {m.sigma.toFixed(1)} points, the width that matches HX's own win
                probability for this game. One score = 8 points or fewer.
              </p>
            </Panel>

            <Panel className="min-w-0">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">Simulator</p>
              <h3 className="mt-1 font-display text-2xl tracking-wide text-fg">Play it out</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                <button type="button" onClick={simOne} data-testid="sim-one" className="inline-flex min-h-10 items-center gap-2 rounded-md bg-accent px-3 text-sm font-medium text-accent-fg transition-opacity hover:opacity-90">
                  <Play className="size-4" aria-hidden /> Sim 1 game
                </button>
                <button type="button" onClick={simMany} data-testid="sim-many" className="inline-flex min-h-10 items-center gap-2 rounded-md border border-line px-3 text-sm text-muted transition-colors hover:text-fg">
                  <Dices className="size-4" aria-hidden /> Sim 1,000 games
                </button>
              </div>
              <div className="mt-4 rounded-xl bg-inset p-4" aria-live="polite">
                {tick ? (
                  <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3">
                    <div className="min-w-0">
                      <p className="truncate text-xs text-faint">{a.shortName}</p>
                      <p className={cn("font-mono text-4xl tabular-nums", tick.done && tick.game.margin > 0 ? "text-fg" : "text-muted")}>{tick.shownA}</p>
                    </div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-faint">{tick.done ? (tick.game.ot ? "Final/OT" : "Final") : "Sim…"}</p>
                    <div className="min-w-0 text-right">
                      <p className="truncate text-xs text-faint">{b.shortName}</p>
                      <p className={cn("font-mono text-4xl tabular-nums", tick.done && tick.game.margin < 0 ? "text-fg" : "text-muted")}>{tick.shownB}</p>
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-faint">Press Sim 1 game for one simulated final.</p>
                )}
              </div>
              {log.length ? (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {log.map((g, i) => (
                    <span key={i} className="rounded-md bg-inset px-2 py-1 font-mono text-[11px] text-muted">
                      <span style={{ color: g.margin > 0 ? cA : cB }}>●</span> {g.a}–{g.b}
                      {g.ot ? " OT" : ""}
                    </span>
                  ))}
                </div>
              ) : null}
              {batch ? (
                <div className="mt-4 space-y-3" data-testid="batch">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="rounded-lg bg-inset p-2.5">
                      <p className="font-mono text-lg tabular-nums" style={{ color: cA }}>{batch.aWins.toLocaleString()}</p>
                      <p className="truncate text-[11px] text-faint">{a.shortName} wins of 1,000</p>
                    </div>
                    <div className="rounded-lg bg-inset p-2.5">
                      <p className="font-mono text-lg tabular-nums" style={{ color: cB }}>{(batch.n - batch.aWins).toLocaleString()}</p>
                      <p className="truncate text-[11px] text-faint">{b.shortName} wins of 1,000</p>
                    </div>
                  </div>
                  <p className="text-xs text-muted">
                    Average sim score {a.shortName} {batch.meanA.toFixed(1)}, {b.shortName} {batch.meanB.toFixed(1)} · {batch.ot} went to OT.
                  </p>
                  <div>
                    <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.18em] text-faint">Most common sim finals</p>
                    <div className="flex flex-wrap gap-1.5">
                      {topScores.map(([s, c]) => (
                        <span key={s} className="rounded-md bg-inset px-2 py-1 font-mono text-[11px] text-muted">
                          {s.replace("-", "–")} <span className="text-faint">×{c}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ) : null}
              <p className="mt-4 text-xs leading-relaxed text-faint">
                Simulated from HX: each final draws a margin from the curve and splits it around the HX total. These are
                not predicted scores. Bars on the curve show the 1,000-game run.
              </p>
            </Panel>
          </div>

          <Panel>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">Head to head</p>
                <h3 className="mt-1 font-display text-2xl tracking-wide text-fg">Five Factors and EPA</h3>
              </div>
              <div className="flex items-center gap-3 text-xs text-muted">
                <span className="flex items-center gap-1.5"><span className="size-2 rounded-full" style={{ background: cA }} />{a.shortName}</span>
                <span className="flex items-center gap-1.5"><span className="size-2 rounded-full" style={{ background: cB }} />{b.shortName}</span>
              </div>
            </div>
            <div className="mt-4">
              <StatBars a={a} b={b} stats={stats} cA={cA} cB={cB} />
            </div>
            <p className="mt-4 text-xs leading-relaxed text-faint">
              Raw season numbers through {statsAsOf}, not opponent-adjusted: EPA, success rate and explosiveness from
              CollegeFootballData; field position and points per scoring chance from the Five Factors board; turnovers from
              the official box. Bar length is FBS rank. These inform; HX is the only rating.{" "}
              <Link to="/matchup" search={{ home: venue === "b" ? b.slug : a.slug, away: venue === "b" ? a.slug : b.slug, neutral: venue === "n" }} className="text-accent hover:underline">
                Open in the matchup engine
              </Link>
            </p>
          </Panel>
        </>
      )}
    </div>
  );
}
