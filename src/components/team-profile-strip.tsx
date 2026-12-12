import { useEffect, useMemo, useRef, useState } from "react";
import { FbsLandscape } from "@/components/fbs-landscape";
import { Panel } from "@/components/shell";
import { hxVsResults } from "@/lib/cfb/hx-results";
import { fcsStubIsFinal, fcsStubsForTeam } from "@/lib/cfb/fcs-stubs";
import {
  LANDSCAPE_METRICS,
  PROFILE_PAIRS,
  fmtMetric,
  metricValue,
  pctFromRank,
  rankIn,
  readableTeamColor,
  tierColor,
  type LandscapeMetricKey,
  type LandscapeTeam,
} from "@/lib/cfb/landscape";
import type { ScheduleGame } from "@/lib/cfb/types";
import { cn } from "@/lib/utils";

/** Team hub graphic strip: unit percentile bars, FBS mini-map, and the game-by-game margin chart. Real stats only. */
export function TeamProfileStrip({
  team,
  rows,
  games,
  asOf,
}: {
  team: { slug: string; shortName: string; colorPrimary: string };
  rows: LandscapeTeam[];
  games: ScheduleGame[];
  asOf: string;
}) {
  const me = rows.find((r) => r.slug === team.slug);
  return (
    <Panel className="mb-6">
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="font-display text-2xl tracking-wide">Team profile</h2>
        <span className="text-xs text-faint">FBS percentile · 138 teams · stats through {asOf}</span>
      </div>
      {me ? (
        <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
          <ProfileBars me={me} rows={rows} />
          <div>
            <h3 className="mb-2 text-[11px] uppercase tracking-[0.16em] text-faint">Where {team.shortName} sits in FBS</h3>
            <FbsLandscape rows={rows} mode="mini" highlight={team.slug} />
          </div>
        </div>
      ) : (
        <p className="text-sm text-muted">No unit stats on file for this team yet.</p>
      )}
      <div className="mt-8 border-t border-line pt-6">
        <MarginChart teamSlug={team.slug} games={games} color={team.colorPrimary} />
      </div>
    </Panel>
  );
}

function ProfileBars({ me, rows }: { me: LandscapeTeam; rows: LandscapeTeam[] }) {
  const [sel, setSel] = useState<LandscapeMetricKey | null>(null);
  const cells = useMemo(
    () =>
      PROFILE_PAIRS.map((p) => {
        const one = (k: LandscapeMetricKey) => {
          const v = metricValue(me, k);
          const r = rankIn(rows, k, v);
          return { k, v, rank: r?.rank ?? null, n: r?.n ?? 0, pct: r ? pctFromRank(r.rank, r.n) : null };
        };
        return { label: p.label, off: one(p.off), def: one(p.def) };
      }),
    [me, rows],
  );
  const selM = sel ? LANDSCAPE_METRICS[sel] : null;
  return (
    <div>
      <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-x-4 gap-y-0 sm:gap-x-6">
        <div className="mb-2 text-[11px] uppercase tracking-[0.16em] text-faint">Offense</div>
        <div className="mb-2 text-[11px] uppercase tracking-[0.16em] text-faint">Defense</div>
        {cells.map((c) => (
          <PairRow key={c.label} label={c.label} off={c.off} def={c.def} sel={sel} onSel={setSel} />
        ))}
      </div>
      <p className="mt-3 min-h-10 text-xs leading-relaxed text-muted" aria-live="polite">
        {selM ? (
          <>
            <span className="text-fg">{selM.label}</span> ({selM.src}): {selM.def}
          </>
        ) : (
          <>Bar length is the FBS percentile (rank 1 of 138 fills the bar); the tick marks the FBS median. Tap a row for its definition. Defensive &ldquo;allowed&rdquo; stats rank lowest-is-best. Stats, not HX.</>
        )}
      </p>
    </div>
  );
}

type Cell = { k: LandscapeMetricKey; v: number | null; rank: number | null; n: number; pct: number | null };

function PairRow({ label, off, def, sel, onSel }: { label: string; off: Cell; def: Cell; sel: LandscapeMetricKey | null; onSel: (k: LandscapeMetricKey | null) => void }) {
  return (
    <>
      {[off, def].map((c) => (
        <button
          key={c.k}
          type="button"
          onClick={() => onSel(sel === c.k ? null : c.k)}
          aria-pressed={sel === c.k}
          className={cn(
            "group -mx-1.5 rounded-lg px-1.5 py-2 text-left transition-colors duration-150 hover:bg-raised/70",
            sel === c.k && "bg-raised",
          )}
        >
          <div className="flex items-baseline justify-between gap-2">
            <span className="truncate text-xs text-muted group-hover:text-fg">{label}</span>
            <span className="shrink-0 text-xs tabular text-fg">
              {fmtMetric(c.k, c.v)}
              {c.rank != null ? (
                <span
                  className="ml-1.5 inline-flex min-w-8 justify-center rounded px-1 py-px text-[10px] font-medium text-bg"
                  style={{ background: tierColor(c.pct ?? 0) }}
                >
                  #{c.rank}
                </span>
              ) : null}
            </span>
          </div>
          <div className="relative mt-1.5 h-2 overflow-hidden rounded-full bg-raised">
            <div
              className="h-full rounded-full transition-[width] duration-700 ease-out"
              style={{ width: c.pct == null ? "0%" : `${Math.max(3, c.pct)}%`, background: tierColor(c.pct ?? 0) }}
            />
            <span className="absolute inset-y-0 left-1/2 w-px bg-bg/80" aria-hidden />
          </div>
        </button>
      ))}
    </>
  );
}

type MarginRow = {
  id: number;
  week: number;
  opp: string;
  site: "vs" | "at" | "N";
  us: number;
  them: number;
  margin: number;
  expected: number | null;
  fcs: boolean;
};

function useWidth(initial: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(initial);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const set = () => setW(Math.max(260, Math.round(el.clientWidth)));
    set();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(set);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, w] as const;
}

const clip = (s: string, n: number) => (s.length <= n ? s : s.slice(0, Math.max(3, n - 1)).trimEnd() + "…");

const signed = (n: number, d = 0) => (n > 0 ? "+" : n < 0 ? "−" : "") + Math.abs(n).toFixed(d);

/** Every FINAL in the team's games table: scoring margin bars, with the pregame HX line as a tick where one was graded. */
export function MarginChart({ teamSlug, games, color }: { teamSlug: string; games: ScheduleGame[]; color: string }) {
  const [ref, w] = useWidth(720);
  const [hover, setHover] = useState<number | null>(null);
  const rows = useMemo<MarginRow[]>(() => {
    const hx = new Map(hxVsResults(teamSlug, games).map((r) => [r.gameId, r.expected]));
    const fromGames = games
      .filter((g) => g.status === "final" && g.homeScore != null && g.awayScore != null && (g.homeSlug === teamSlug || g.awaySlug === teamSlug))
      .map((g) => {
        const home = g.homeSlug === teamSlug;
        const us = (home ? g.homeScore : g.awayScore) as number;
        const them = (home ? g.awayScore : g.homeScore) as number;
        return {
          id: g.id,
          week: g.week,
          opp: home ? g.awayShort : g.homeShort,
          site: g.neutral ? "N" : home ? "vs" : "at",
          us,
          them,
          margin: us - them,
          expected: g.isFcs ? null : (hx.get(g.id) ?? null),
          fcs: g.isFcs === true,
        } as MarginRow;
      });
    // FCS FINALs live as sourced stubs (not in the games table); chart them without an HX line (FCS is unrated).
    const fcs = fcsStubsForTeam(teamSlug)
      .filter(fcsStubIsFinal)
      .map((s, i): MarginRow => {
        const us = (s.home ? s.homeScore : s.awayScore) as number;
        const them = (s.home ? s.awayScore : s.homeScore) as number;
        return { id: -1 - i, week: s.week, opp: s.fcsShort ?? s.opponentLabel, site: s.home ? "vs" : "at", us, them, margin: us - them, expected: null, fcs: true };
      });
    return [...fromGames, ...fcs].sort((a, b) => a.week - b.week || a.id - b.id);
  }, [teamSlug, games]);

  if (rows.length === 0) {
    return <p className="text-sm text-muted">No FINALs on the schedule yet.</p>;
  }

  const graded = rows.filter((r) => r.expected != null);
  const beat = graded.filter((r) => r.margin - (r.expected as number) > 0).length;
  const avg = rows.reduce((s, r) => s + r.margin, 0) / rows.length;
  const wins = rows.filter((r) => r.margin > 0).length;
  const maxAbs = Math.max(14, ...rows.map((r) => Math.abs(r.margin)), ...graded.map((r) => Math.abs(r.expected as number)));
  const top = Math.ceil(maxAbs / 7) * 7;
  const h = w < 480 ? 200 : 240;
  const m = { l: 34, r: 8, t: 12, b: 28 };
  const pw = w - m.l - m.r;
  const ph = h - m.t - m.b;
  const slot = pw / rows.length;
  const bw = Math.max(6, Math.min(34, slot * 0.62));
  const y = (v: number) => m.t + ((top - v) / (2 * top)) * ph;
  const showOpp = slot >= 46;
  const accent = readableTeamColor(color);
  const hv = hover != null ? rows[hover] : null;
  const ticks = [top, top / 2, 0, -top / 2, -top];

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="text-[11px] uppercase tracking-[0.16em] text-faint">Game by game · scoring margin</h3>
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs tabular text-muted">
          <span>
            {wins}–{rows.length - wins} in these games
          </span>
          <span>Avg margin {signed(avg, 1)}</span>
          {graded.length ? (
            <span>
              Beat the pregame HX line {beat} of {graded.length}
            </span>
          ) : null}
        </div>
      </div>
      <div ref={ref} className="relative w-full">
        <svg
          width="100%"
          height={h}
          viewBox={`0 0 ${w} ${h}`}
          role="img"
          aria-label="Scoring margin in every final game, with the pregame HX line"
          className="block touch-manipulation"
          onPointerLeave={(e) => {
            if (e.pointerType === "mouse") setHover(null);
          }}
        >
          {ticks.map((t) => (
            <g key={t}>
              <line x1={m.l} x2={m.l + pw} y1={y(t)} y2={y(t)} stroke={t === 0 ? "var(--color-muted)" : "var(--color-line)"} strokeOpacity={t === 0 ? 0.6 : 1} strokeDasharray={t === 0 ? undefined : "2 4"} />
              <text x={m.l - 6} y={y(t) + 3} textAnchor="end" fontSize={10} fill="var(--color-faint)" className="tabular">
                {signed(t)}
              </text>
            </g>
          ))}
          {rows.map((r, i) => {
            const cx = m.l + slot * i + slot / 2;
            const y0 = y(0);
            const y1 = y(r.margin);
            const won = r.margin > 0;
            const active = hover === i;
            return (
              <g
                key={r.id}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") setHover(i);
                }}
                onPointerUp={(e) => {
                  if (e.pointerType !== "mouse") setHover(hover === i ? null : i);
                }}
              >
                <rect x={m.l + slot * i} y={m.t} width={slot} height={ph} fill={active ? "var(--color-raised)" : "transparent"} fillOpacity={0.6} />
                <rect
                  x={cx - bw / 2}
                  y={Math.min(y0, y1)}
                  width={bw}
                  height={Math.max(2, Math.abs(y1 - y0))}
                  rx={Math.min(4, bw / 3)}
                  fill={r.margin === 0 ? "var(--color-faint)" : won ? "var(--color-up)" : "var(--color-down)"}
                  fillOpacity={active ? 1 : r.fcs ? 0.5 : 0.82}
                />
                {r.expected != null ? (
                  <line
                    x1={cx - bw / 2 - 3}
                    x2={cx + bw / 2 + 3}
                    y1={y(r.expected)}
                    y2={y(r.expected)}
                    stroke={accent}
                    strokeWidth={2.5}
                    strokeLinecap="round"
                  />
                ) : null}
                <text x={cx} y={h - 10} textAnchor="middle" fontSize={showOpp ? 10 : 9.5} fill={active ? "var(--color-fg)" : "var(--color-faint)"}>
                  {showOpp ? clip(r.opp, Math.floor(slot / 6.4)) : `W${r.week}`}
                </text>
              </g>
            );
          })}
        </svg>
        {hv ? (
          <div
            className="pointer-events-none absolute z-10 w-52 rounded-xl border border-line bg-surface/95 p-3 text-xs shadow-[0_8px_30px_rgba(0,0,0,0.45)] backdrop-blur"
            style={{
              left: Math.min(Math.max(4, m.l + slot * (hover as number) + slot / 2 - 104), w - 212),
              top: 4,
            }}
          >
            <div className="text-faint">Week {hv.week}</div>
            <div className="mt-0.5 font-medium text-fg">
              {hv.site === "N" ? "vs" : hv.site} {hv.opp}
              {hv.fcs ? " (FCS)" : ""} ·{" "}
              <span className={hv.margin > 0 ? "text-up" : hv.margin < 0 ? "text-down" : "text-muted"}>
                {hv.margin > 0 ? "W" : hv.margin < 0 ? "L" : "T"} {hv.us}–{hv.them}
              </span>
            </div>
            <div className="mt-1.5 flex justify-between tabular text-muted">
              <span>Margin</span>
              <span className="text-fg">{signed(hv.margin)}</span>
            </div>
            <div className="flex justify-between tabular text-muted">
              <span>Pregame HX line</span>
              <span className="text-fg">{hv.fcs ? "FCS, unrated" : hv.expected == null ? "not graded" : signed(hv.expected, 1)}</span>
            </div>
          </div>
        ) : null}
      </div>
      <p className="mt-2 text-xs leading-relaxed text-faint">
        Bars: final scoring margin (green won, red lost; faded = FCS opponent). <span style={{ color: accent }}>Tick</span>: pregame HX margin on the locked board, shown for graded FBS–FBS games. Hover or tap a bar for the score.
      </p>
    </div>
  );
}
