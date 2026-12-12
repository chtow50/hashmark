import { Link } from "@tanstack/react-router";
import { memo, useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { Panel } from "@/components/shell";
import { ballAt, engagedWith, mergeTracks, posAt, ROSTER, type PlayDef, type Tracks } from "@/lib/playbook/engine";
import { PLAY_CATEGORIES, PLAY_CATEGORY, PLAYS, type PlayCategory } from "@/lib/playbook/plays";
import { cn } from "@/lib/utils";

/**
 * Playbook Lab: 22-player animated plays drawn in SVG from keyframed tracks (src/lib/playbook).
 * No animation library: one requestAnimationFrame loop drives the clock; everything else is derived.
 */

const COL = {
  off: "var(--color-fg)",
  offInk: "#0b0b0d",
  def: "var(--color-warn)",
  defInk: "#0b0b0d",
  read: "var(--color-up)",
  los: "var(--color-accent)",
  line: "rgba(255,255,255,0.16)",
  lineStrong: "rgba(255,255,255,0.32)",
  stripe: "rgba(255,255,255,0.022)",
  num: "var(--color-faint)",
  field: "var(--color-inset)",
  ball: "#8a4b1f",
} as const;

const SPEEDS = [0.25, 0.5, 1] as const;
type Speed = (typeof SPEEDS)[number];
type Cam = "full" | "follow";
const FIELD_W = 53.33;

function viewRange(play: PlayDef): [number, number] {
  let lo = 0;
  let hi = 0;
  play.scns.forEach((_, i) => {
    const tr = mergeTracks(play, i);
    for (let s = 0; s <= play.dur; s += 0.1)
      for (const [id] of ROSTER) {
        const p = posAt(tr, id, s);
        lo = Math.min(lo, p.y);
        hi = Math.max(hi, p.y);
      }
  });
  return [Math.floor(lo - 1.5), Math.ceil(hi + 2)];
}

function trackPaths(tr: Tracks, dur: number, flip: (y: number) => number) {
  return ROSTER.map(([id, , side]) => {
    const pts: string[] = [];
    for (let s = 0; s <= dur + 0.001; s += 0.05) {
      const p = posAt(tr, id, s);
      pts.push(p.x.toFixed(2) + "," + flip(p.y).toFixed(2));
    }
    return { id, side, d: pts.join(" ") };
  });
}

/** Static turf: stripes, yard lines, hashes, numbers, end zone and red-zone tint. */
const Turf = memo(function Turf({ los, y0, y1 }: { los: number; y0: number; y1: number }) {
  const H = y1 - y0;
  const sy = (y: number) => y1 - y;
  const rows: number[] = [];
  for (let y = y0; y < y1; y++) rows.push(y);
  return (
    <g>
      <rect x={0} y={0} width={FIELD_W} height={H} fill={COL.field} />
      {rows.map((y) => {
        const A = los + y; // absolute yard line (0 = own goal, 100 = opponent goal)
        return (
          <g key={y}>
            {A >= 0 && A < 100 && Math.floor(A / 5) % 2 === 0 && A % 5 === 0 ? (
              <rect x={0} y={sy(y + 5)} width={FIELD_W} height={5} fill={COL.stripe} />
            ) : null}
            {A >= 80 && A < 100 ? <rect x={0} y={sy(y + 1)} width={FIELD_W} height={1} fill="rgba(201,137,137,0.035)" /> : null}
            {A >= 100 && A < 110 ? <rect x={0} y={sy(y + 1)} width={FIELD_W} height={1} fill="rgba(197,204,212,0.07)" /> : null}
            {A % 5 === 0 && A >= 0 && A <= 110 ? (
              <line x1={0} x2={FIELD_W} y1={sy(y)} y2={sy(y)} stroke={A === 100 || A === 110 ? COL.lineStrong : COL.line} strokeWidth={A === 100 ? 0.24 : 0.1} />
            ) : null}
            {A > 0 && A < 100 && A % 5 !== 0 ? (
              <g stroke={COL.line} strokeWidth={0.08}>
                <line x1={0.1} x2={0.7} y1={sy(y)} y2={sy(y)} />
                <line x1={52.6} x2={53.2} y1={sy(y)} y2={sy(y)} />
                <line x1={19.7} x2={20.3} y1={sy(y)} y2={sy(y)} />
                <line x1={33.03} x2={33.63} y1={sy(y)} y2={sy(y)} />
              </g>
            ) : null}
            {A % 10 === 0 && A > 0 && A < 100 ? (
              <g fill={COL.num} fontSize={1.6} textAnchor="middle" opacity={0.55} style={{ fontFamily: "var(--font-display)" }}>
                <text x={9} y={sy(y) + 0.58}>{A <= 50 ? A : 100 - A}</text>
                <text x={44.33} y={sy(y) + 0.58}>{A <= 50 ? A : 100 - A}</text>
              </g>
            ) : null}
            {A === 80 ? (
              <text x={FIELD_W - 0.6} y={sy(y) - 0.35} fill={COL.num} fontSize={0.62} textAnchor="end" letterSpacing={0.12} opacity={0.7}>
                RED ZONE
              </text>
            ) : null}
            {A === 105 ? (
              <text x={26.67} y={sy(y) + 0.55} fill={COL.num} fontSize={1.5} textAnchor="middle" opacity={0.6} letterSpacing={0.5} style={{ fontFamily: "var(--font-display)" }}>
                END ZONE
              </text>
            ) : null}
          </g>
        );
      })}
      <line x1={0} x2={0} y1={0} y2={H} stroke={COL.lineStrong} strokeWidth={0.16} />
      <line x1={FIELD_W} x2={FIELD_W} y1={0} y2={H} stroke={COL.lineStrong} strokeWidth={0.16} />
    </g>
  );
});

export function PlayField({
  play,
  si,
  t,
  cam,
  showPaths,
}: {
  play: PlayDef;
  si: number;
  t: number;
  cam: Cam;
  showPaths: boolean;
}) {
  const tr = useMemo(() => mergeTracks(play, si), [play, si]);
  const [y0, y1] = useMemo(() => viewRange(play), [play]);
  const sy = useCallback((y: number) => y1 - y, [y1]);
  const scn = play.scns[si]!;
  const paths = useMemo(() => trackPaths(tr, play.dur, sy), [tr, play.dur, sy]);
  const ball = ballAt(tr, scn.ball, t);
  const pos = ROSTER.map(([id, label, side]) => ({ id, label, side, p: posAt(tr, id, t) }));
  const W = cam === "follow" ? 30 : FIELD_W + 2;
  const x0 = cam === "follow" ? Math.max(-1, Math.min(FIELD_W + 1 - W, ball.x - W / 2)) : -1;
  const H = y1 - y0;
  const reads = new Set(scn.read);
  const carrier = ball.carrier && ball.carrier !== "C" ? posAt(tr, ball.carrier, t) : null;
  // Carrier trail: the last ~0.6s of the ball carrier's path.
  const trail = carrier && ball.carrier
    ? Array.from({ length: 13 }, (_, i) => posAt(tr, ball.carrier!, Math.max(0, t - 0.6 + i * 0.05)))
        .map((p) => p.x.toFixed(2) + "," + sy(p.y).toFixed(2))
        .join(" ")
    : null;
  let arc: string | null = null;
  if (ball.air) {
    const { fx, fy, tx, ty } = ball.air;
    const k = Math.min(1, Math.hypot(tx - fx, ty - fy) / 20);
    const mx = (fx + tx) / 2;
    const my = (sy(fy) + sy(ty)) / 2 - 3.2 * k;
    arc = "M" + fx + " " + sy(fy) + " Q" + mx + " " + my + " " + tx + " " + sy(ty);
  }
  return (
    <svg
      viewBox={x0 + " 0 " + W + " " + H}
      width="100%"
      className="block select-none rounded-lg"
      style={{ fontFamily: "var(--font-sans)", touchAction: "pan-y", aspectRatio: W + " / " + H }}
      role="img"
      aria-label={play.name + ": " + scn.label + ", " + t.toFixed(1) + " seconds"}
      data-testid="play-field"
    >
      <Turf los={play.los} y0={y0} y1={y1} />
      <line x1={0} x2={FIELD_W} y1={sy(0)} y2={sy(0)} stroke={COL.los} strokeWidth={0.13} strokeDasharray="0.5 0.35" opacity={0.85} />
      <text x={x0 + 0.7} y={sy(0) - 0.35} fill="var(--color-muted)" fontSize={0.72} letterSpacing={0.08}>
        LOS
      </text>
      {showPaths
        ? paths.map((q) => (
            <polyline
              key={q.id}
              points={q.d}
              fill="none"
              stroke={q.side === "O" ? COL.off : COL.def}
              strokeWidth={0.12}
              strokeDasharray={q.side === "D" ? "0.35 0.3" : undefined}
              opacity={0.28}
            />
          ))
        : null}
      {arc ? <path d={arc} fill="none" stroke="var(--color-muted)" strokeWidth={0.11} strokeDasharray="0.4 0.3" /> : null}
      {trail ? <polyline points={trail} fill="none" stroke={COL.off} strokeWidth={0.5} strokeLinecap="round" opacity={0.12} /> : null}
      {pos
        .filter((o) => o.side === "O")
        .map((o) => {
          const e = engagedWith(tr, o.id, t);
          if (!e) return null;
          const q = posAt(tr, e, t);
          if (Math.hypot(q.x - o.p.x, q.y - o.p.y) > 1.7) return null;
          return (
            <line key={"b" + o.id} x1={o.p.x} y1={sy(o.p.y)} x2={q.x} y2={sy(q.y)} stroke="var(--color-muted)" strokeWidth={0.42} strokeLinecap="round" opacity={0.4} />
          );
        })}
      {pos.map((o) =>
        reads.has(o.id) ? (
          <g key={"r" + o.id}>
            <circle cx={o.p.x} cy={sy(o.p.y)} r={1.15} fill="none" stroke={COL.read} strokeWidth={0.2} />
            <circle cx={o.p.x} cy={sy(o.p.y)} r={1.15} fill="none" stroke={COL.read} strokeWidth={0.1} className="pb-pulse" />
            <text x={o.p.x} y={sy(o.p.y) - 1.45} fill={COL.read} fontSize={0.66} fontWeight={700} textAnchor="middle" letterSpacing={0.08}>
              READ
            </text>
          </g>
        ) : null,
      )}
      {carrier ? <circle cx={carrier.x} cy={sy(carrier.y)} r={0.95} fill="none" stroke={COL.off} strokeWidth={0.12} /> : null}
      {pos.map((o) => (
        <g key={o.id} transform={"translate(" + o.p.x.toFixed(3) + " " + sy(o.p.y).toFixed(3) + ")"}>
          <circle r={0.62} fill={o.side === "O" ? COL.off : COL.def} stroke="var(--color-bg)" strokeWidth={0.07} />
          <text y={0.21} fill={o.side === "O" ? COL.offInk : COL.defInk} fontSize={o.label.length > 1 ? 0.5 : 0.62} fontWeight={700} textAnchor="middle">
            {o.label}
          </text>
        </g>
      ))}
      {ball.air ? <ellipse cx={ball.x} cy={sy(ball.y)} rx={0.3} ry={0.17} fill="#000" opacity={0.35} /> : null}
      {(() => {
        const by = sy(ball.y) - ball.h * 1.6 + (ball.carrier === "C" ? -0.45 : 0);
        const s = 1 + ball.h * 0.5;
        return <ellipse data-testid="ball" cx={ball.x} cy={by} rx={0.34 * s} ry={0.21 * s} fill={COL.ball} stroke="#fff" strokeWidth={0.06} />;
      })()}
    </svg>
  );
}

/** Small static diagram for the library cards: every player's full path from the base branch. */
const PlayThumb = memo(function PlayThumb({ play }: { play: PlayDef }) {
  const [y0, y1] = useMemo(() => viewRange(play), [play]);
  const paths = useMemo(() => trackPaths(mergeTracks(play, 0), play.dur, (y) => y1 - y), [play, y1]);
  const tr = useMemo(() => mergeTracks(play, 0), [play]);
  return (
    <svg viewBox={"4 0 45 " + (y1 - y0)} preserveAspectRatio="xMidYMid slice" className="block h-16 w-full bg-inset" aria-hidden>
      <rect x={4} y={0} width={45} height={y1 - y0} fill={COL.field} />
      <line x1={0} x2={FIELD_W} y1={y1} y2={y1} stroke={COL.los} strokeWidth={0.2} strokeDasharray="0.6 0.4" opacity={0.6} />
      {paths.map((q) => (
        <polyline key={q.id} points={q.d} fill="none" stroke={q.side === "O" ? COL.off : COL.def} strokeWidth={q.side === "O" ? 0.32 : 0.2} opacity={q.side === "O" ? 0.7 : 0.35} />
      ))}
      {ROSTER.map(([id, , side]) => {
        const p = posAt(tr, id, 0);
        return <circle key={id} cx={p.x} cy={y1 - p.y} r={0.55} fill={side === "O" ? COL.off : COL.def} />;
      })}
    </svg>
  );
});

const HowItWorks = memo(function HowItWorks({ play }: { play: PlayDef }) {
  return (
    <Panel>
      <h2 className="font-display text-2xl tracking-wide text-fg">How it works</h2>
      <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
        {[
          ["Formation", play.formation],
          ["Defense shown", play.defense],
          ["The read", play.readKey],
          ["Where it comes from", play.attribution],
        ].map(([k, v]) => (
          <div key={k} className="rounded-lg bg-raised p-3">
            <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint">{k}</dt>
            <dd className="mt-1 leading-relaxed text-muted">{v}</dd>
          </div>
        ))}
      </dl>
      <h3 className="mt-6 font-mono text-[11px] uppercase tracking-[0.14em] text-faint">Assignments</h3>
      <ul className="mt-2 divide-y divide-line text-sm">
        {play.assign.map((a) => (
          <li key={a.title} className="grid gap-1 py-2.5 sm:grid-cols-[130px_1fr] sm:gap-4">
            <span className="font-medium text-fg">{a.title}</span>
            <span className="leading-relaxed text-muted">{a.detail}</span>
          </li>
        ))}
      </ul>
      <h3 className="mt-6 font-mono text-[11px] uppercase tracking-[0.14em] text-faint">Coaching points</h3>
      <ol className="mt-2 space-y-2 text-sm">
        {play.points.map((p, i) => (
          <li key={i} className="flex gap-3 leading-relaxed text-muted">
            <span className="mt-0.5 font-mono text-xs text-faint">{String(i + 1).padStart(2, "0")}</span>
            <span>{p}</span>
          </li>
        ))}
      </ol>
    </Panel>
  );
});

const WhyPanel = memo(function WhyPanel({ play }: { play: PlayDef }) {
  return (
    <Panel>
      <h2 className="font-display text-2xl tracking-wide text-fg">Why Norvell runs it</h2>
      <p className="mt-3 text-sm leading-relaxed text-muted">{play.why}</p>
      <h3 className="mt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-faint">The numbers behind it</h3>
      <ul className="mt-2 space-y-2 text-sm">
        {play.whyStats.map((s, i) => (
          <li key={i} className="flex gap-2.5 leading-relaxed text-muted">
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
            <span>{s}</span>
          </li>
        ))}
      </ul>
      <h3 className="mt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-faint">Sources</h3>
      <ul className="mt-2 space-y-1.5 text-sm">
        {play.srcs.map((s) => (
          <li key={s.href}>
            <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-fg underline decoration-line underline-offset-4 hover:decoration-accent">
              {s.title}
            </a>
            <span className="text-faint">
              {" "}
              · {s.site}, {s.date}
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-5 rounded-lg bg-raised p-3 text-xs leading-relaxed text-faint">
        Rankings marked "our data" are FBS ranks from HASHMARK's CFBD play-by-play pulls (opponent-adjusted where it says adj). The animation is rebuilt from the
        written film breakdowns above, not player-tracking data, so spacing is approximate and every gain shown is illustrative.
      </p>
    </Panel>
  );
});

export function PlaybookLab({
  playKey,
  readKey,
  onSelect,
}: {
  playKey: string;
  readKey: string | undefined;
  onSelect: (play: string, read: string | undefined) => void;
}) {
  const play = PLAYS.find((p) => p.key === playKey) ?? PLAYS[0]!;
  const si = Math.max(0, play.scns.findIndex((s) => s.key === readKey));
  const scn = play.scns[si]!;
  const [cat, setCat] = useState<PlayCategory | "all">("all");
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState<Speed>(0.5);
  const [cam, setCam] = useState<Cam>("full");
  const [showPaths, setShowPaths] = useState(true);
  const tRef = useRef(0);

  const seek = useCallback(
    (v: number) => {
      const n = Math.max(0, Math.min(play.dur, v));
      tRef.current = n;
      setT(n);
    },
    [play.dur],
  );

  // Phones open on the follow camera; reduced-motion users start paused.
  useEffect(() => {
    if (window.innerWidth < 640) setCam("follow");
  }, []);
  // New play or read branch: rewind and roll.
  useEffect(() => {
    seek(0);
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    setPlaying(!reduce);
  }, [play.key, si, seek]);

  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const n = Math.min(play.dur, tRef.current + dt * speed);
      tRef.current = n;
      setT(n);
      if (n >= play.dur) {
        setPlaying(false);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, speed, play.dur]);

  const done = t >= play.dur - 0.001;
  const toggle = () => {
    if (playing) return setPlaying(false);
    if (tRef.current >= play.dur - 0.001) seek(0);
    setPlaying(true);
  };
  const step = (d: number) => {
    setPlaying(false);
    seek(tRef.current + d);
  };
  const jump = (at: number) => {
    setPlaying(false);
    seek(at);
  };
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const tag = (e.target as HTMLElement).tagName;
    if (tag === "INPUT" || tag === "BUTTON" || tag === "A") return;
    if (e.key === " ") {
      e.preventDefault();
      toggle();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      step(-0.1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      step(0.1);
    }
  };

  let ni = 0;
  scn.notes.forEach((n, i) => {
    if (t >= n[0] - 0.001) ni = i;
  });
  const shown = cat === "all" ? PLAYS : PLAYS.filter((p) => PLAY_CATEGORY[p.key] === cat);
  const btn = "inline-flex h-10 items-center justify-center rounded-lg px-3 text-sm transition-colors duration-150";
  const seg = (on: boolean) => cn("inline-flex h-9 items-center justify-center whitespace-nowrap rounded-md px-3 text-[13px] transition-colors", on ? "bg-fg text-bg" : "text-muted hover:text-fg");

  return (
    <div>
      {/* Library */}
      <div className="-mx-4 mb-3 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0" role="tablist" aria-label="Play type">
        {[{ key: "all" as const, label: "All plays" }, ...PLAY_CATEGORIES].map((c) => {
          const n = c.key === "all" ? PLAYS.length : PLAYS.filter((p) => PLAY_CATEGORY[p.key] === c.key).length;
          return (
            <button
              key={c.key}
              type="button"
              role="tab"
              aria-selected={cat === c.key}
              onClick={() => setCat(c.key)}
              className={cn("inline-flex h-10 shrink-0 items-center gap-2 rounded-full px-4 text-sm transition-colors sm:h-9", cat === c.key ? "bg-accent text-accent-fg" : "bg-raised text-muted hover:text-fg")}
            >
              {c.label}
              <span className="font-mono text-[11px] opacity-70">{n}</span>
            </button>
          );
        })}
      </div>
      {cat !== "all" ? <p className="mb-3 text-sm text-faint">{PLAY_CATEGORIES.find((c) => c.key === cat)?.blurb}</p> : null}
      <div className="mb-6 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
        {shown.map((p) => {
          const on = p.key === play.key;
          const n = PLAYS.indexOf(p) + 1;
          return (
            <button
              key={p.key}
              type="button"
              aria-pressed={on}
              onClick={() => onSelect(p.key, undefined)}
              className={cn(
                "group min-w-0 overflow-hidden rounded-xl bg-surface text-left transition-shadow",
                on ? "shadow-[0_0_0_1px_var(--color-accent)]" : "shadow-[var(--shadow-border)] hover:shadow-[var(--shadow-border-hover)]",
              )}
            >
              <PlayThumb play={p} />
              <span className="block px-3 py-2">
                <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
                  {String(n).padStart(2, "0")} · {p.family}
                </span>
                <span className={cn("mt-0.5 block truncate text-sm font-medium", on ? "text-fg" : "text-muted group-hover:text-fg")}>{p.short}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
        <Panel className="min-w-0">
          <div tabIndex={0} onKeyDown={onKey} className="outline-none" aria-label="Play viewer. Space plays or pauses, arrow keys step 0.1 seconds.">
            <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h2 className="font-display text-2xl tracking-wide text-fg sm:text-3xl">{play.name}</h2>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint">{play.family}</span>
            </div>

            <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.14em] text-faint">QB read: what the defender does</p>
            <div className="mb-4 grid gap-2 sm:grid-cols-3" role="radiogroup" aria-label="QB read branch">
              {play.scns.map((s, i) => (
                <button
                  key={s.key}
                  type="button"
                  role="radio"
                  aria-checked={i === si}
                  onClick={() => onSelect(play.key, i === 0 ? undefined : s.key)}
                  className={cn(
                    "min-h-11 rounded-lg px-3 py-2 text-left text-sm leading-snug transition-colors",
                    i === si ? "bg-fg text-bg" : "bg-raised text-muted hover:text-fg",
                  )}
                >
                  <span className={cn("mr-1.5 font-mono text-[11px]", i === si ? "text-bg/70" : "text-faint")}>{String.fromCharCode(65 + i)}</span>
                  {s.label}
                </button>
              ))}
            </div>

            <div className="overflow-hidden rounded-lg shadow-[var(--shadow-border)]">
              <PlayField play={play} si={si} t={t} cam={cam} showPaths={showPaths} />
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-faint">
              <span className="inline-flex items-center gap-1.5"><span className="size-2.5 rounded-full" style={{ background: COL.off }} />Offense</span>
              <span className="inline-flex items-center gap-1.5"><span className="size-2.5 rounded-full" style={{ background: COL.def }} />Defense (4-2-5)</span>
              <span className="inline-flex items-center gap-1.5"><span className="size-2.5 rounded-full border-2" style={{ borderColor: COL.read }} />QB's read key</span>
              <span className="inline-flex items-center gap-1.5"><span className="h-1 w-3 rounded-full bg-muted/60" />Block</span>
            </div>

            {/* Timeline with coaching-note ticks */}
            <div className="mt-3 flex items-end gap-3">
              <div className="relative min-w-0 flex-1 pt-4">
                <div className="absolute inset-x-2 top-0 h-4">
                  {scn.notes.map((n, i) => (
                    <button
                      key={i}
                      type="button"
                      title={n[1]}
                      aria-label={"Jump to " + n[0].toFixed(1) + "s: " + n[1]}
                      onClick={() => jump(n[0])}
                      className="absolute top-0 flex h-4 w-4 -translate-x-1/2 items-center justify-center"
                      style={{ left: ((n[0] / play.dur) * 100).toFixed(2) + "%" }}
                    >
                      <span className={cn("size-2 rounded-full transition-colors", i === ni && t > 0 ? "bg-accent" : "bg-faint/60")} />
                    </button>
                  ))}
                </div>
                <input
                  type="range"
                  min={0}
                  max={play.dur}
                  step={0.01}
                  value={t}
                  aria-label="Timeline"
                  data-testid="timeline"
                  onChange={(e) => {
                    setPlaying(false);
                    seek(Number(e.target.value));
                  }}
                  className="block h-7 w-full cursor-pointer accent-[var(--color-accent)]"
                />
              </div>
              <span className="mb-1.5 w-[86px] shrink-0 text-right font-mono text-xs tabular-nums text-muted" data-testid="clock">
                {t.toFixed(2)}s / {play.dur.toFixed(1)}s
              </span>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <button type="button" onClick={toggle} className={cn(btn, "min-w-[84px] bg-fg font-medium text-bg hover:opacity-90")} data-testid="play-toggle">
                {playing ? "Pause" : done ? "Replay" : "Play"}
              </button>
              <button type="button" onClick={() => { seek(0); setPlaying(true); }} className={cn(btn, "bg-raised text-muted hover:text-fg")}>
                Restart
              </button>
              <button type="button" onClick={() => step(-0.1)} aria-label="Back 0.1 seconds" className={cn(btn, "bg-raised font-mono text-xs text-muted hover:text-fg")}>
                −0.1s
              </button>
              <button type="button" onClick={() => step(0.1)} aria-label="Forward 0.1 seconds" className={cn(btn, "bg-raised font-mono text-xs text-muted hover:text-fg")}>
                +0.1s
              </button>
              <div className="inline-flex rounded-lg bg-raised p-0.5" role="group" aria-label="Speed">
                {SPEEDS.map((s) => (
                  <button key={s} type="button" aria-pressed={speed === s} onClick={() => setSpeed(s)} className={seg(speed === s)}>
                    {s}x
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <div className="inline-flex rounded-lg bg-raised p-0.5" role="group" aria-label="Camera">
                <button type="button" aria-pressed={cam === "full"} onClick={() => setCam("full")} className={seg(cam === "full")}>
                  Full field
                </button>
                <button type="button" aria-pressed={cam === "follow"} onClick={() => setCam("follow")} className={seg(cam === "follow")}>
                  Follow the ball
                </button>
              </div>
              <label className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg bg-raised px-3 text-[13px] text-muted">
                <input type="checkbox" checked={showPaths} onChange={(e) => setShowPaths(e.target.checked)} className="accent-[var(--color-accent)]" />
                Paths
              </label>
            </div>
          </div>
        </Panel>

        <div className="flex min-w-0 flex-col gap-4">
          <Panel>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint">Now</p>
            <p className="mt-1.5 min-h-[3.5rem] text-sm leading-relaxed text-fg" aria-live="polite" data-testid="now-note">
              {scn.notes[ni]?.[1]}
            </p>
            <div className={cn("mt-3 rounded-lg p-3 text-sm transition-colors", done ? "bg-raised text-fg" : "bg-inset text-faint")}>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint">Result · </span>
              {scn.result}
            </div>
          </Panel>
          <Panel>
            <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.14em] text-faint">Coaching notes · tap to jump</p>
            <ol className="space-y-1">
              {scn.notes.map((n, i) => (
                <li key={i}>
                  <button
                    type="button"
                    onClick={() => jump(n[0])}
                    className={cn(
                      "grid w-full grid-cols-[44px_1fr] gap-2 rounded-lg px-2 py-2 text-left text-[13px] leading-snug transition-colors",
                      i === ni ? "bg-raised text-fg" : "text-muted hover:bg-raised/60 hover:text-fg",
                    )}
                  >
                    <span className="font-mono text-xs tabular-nums text-faint">{n[0].toFixed(2)}s</span>
                    <span>{n[1]}</span>
                  </button>
                </li>
              ))}
            </ol>
          </Panel>
        </div>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <HowItWorks play={play} />
        <WhyPanel play={play} />
      </div>
      <p className="mt-6 text-xs leading-relaxed text-faint">
        Norvell's full play-calling record, season by season, is on{" "}
        <Link to="/coordinators" className="text-muted underline decoration-line underline-offset-4 hover:text-fg">
          Best coordinators
        </Link>
        . Keyboard: Space plays or pauses, ← → step 0.1s.
      </p>
    </div>
  );
}
