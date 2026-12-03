/**
 * Yards-by-game sparkline and expandable game log for the rusher / receiver leaderboards.
 * Game lines are CFBD box scores (ESPN box); the board's season numbers stay the official box (cfbstats),
 * and the log shows both whenever they differ. Nothing is estimated.
 */
import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { boxCheck, SPARK_CAP, type BoxCheck, type GameLog } from "@/lib/cfb/player-games";
import type { PosBoard } from "@/lib/cfb/player-leaders";
import { getPlayerGameLog } from "@/lib/cfb/stats-queries";
import { cn } from "@/lib/utils";

const fmtInt = (x: number) => x.toLocaleString("en-US");
const VOL = {
  rush: { short: "Car", word: "carries", one: "carry" },
  rec: { short: "Rec", word: "catches", one: "catch" },
} as const;
const YDS = { rush: "rushing", rec: "receiving" } as const;

/** Bars of yards per team game on a fixed 0–200 scale; 200+ games are drawn full height in green. */
export function Sparkline({ values, pos, name }: { values: (number | null)[]; pos: PosBoard; name: string }) {
  const H = 28;
  const BW = 5;
  const GAP = 2;
  const W = Math.max(values.length * (BW + GAP) - GAP, BW);
  const base = H - 3;
  const label = `${name}, ${YDS[pos]} yards by game: ${values.map((v) => (v == null ? "no line" : String(v))).join(", ")}`;
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} className="block shrink-0 overflow-visible">
      <line x1={0} x2={W} y1={base + 0.5} y2={base + 0.5} stroke="currentColor" strokeOpacity={0.2} />
      {values.map((v, i) => {
        const x = i * (BW + GAP);
        if (v == null) return <rect key={i} x={x + 1.5} y={base - 1} width={2} height={2} rx={1} fill="currentColor" fillOpacity={0.3} />;
        if (v <= 0) return <rect key={i} x={x} y={base + 1} width={BW} height={2} fill="var(--color-down)" />;
        const capped = v >= SPARK_CAP;
        const h = Math.max(2, Math.round((Math.min(v, SPARK_CAP) / SPARK_CAP) * (base - 1)));
        return (
          <rect key={i} x={x} y={base - h} width={BW} height={h} rx={1} fill={capped ? "var(--color-up)" : "currentColor"} fillOpacity={capped ? 1 : 0.75} />
        );
      })}
    </svg>
  );
}

/** The sparkline as a toggle for the game log; "—" when the player has no matched game boxes. */
export function GameLogToggle({
  values,
  check,
  pos,
  name,
  open,
  onToggle,
  controls,
}: {
  values: (number | null)[] | null | undefined;
  check?: BoxCheck;
  pos: PosBoard;
  name: string;
  open: boolean;
  onToggle: () => void;
  controls: string;
}) {
  if (!values || !values.length) {
    return (
      <span className="text-xs text-faint" title="No game log: the name could not be matched in the game box scores">
        —
      </span>
    );
  }
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      aria-controls={controls}
      className="inline-flex min-h-10 items-center gap-2 rounded-lg px-1.5 text-fg/80 hover:bg-raised hover:text-fg lg:gap-1 lg:px-1"
    >
      <Sparkline values={values} pos={pos} name={name} />
      {check === "off" ? (
        <span className="text-[11px] text-fg" title="These game boxes do not add up to the official season line; open the log for details">
          ≠<span className="sr-only"> game boxes differ from the official season line</span>
        </span>
      ) : null}
      <span className="whitespace-nowrap text-[11px] text-muted">
        <span className="lg:sr-only">{open ? "Hide " : "Log "}</span>
        <span aria-hidden>{open ? "▴" : "▾"}</span>
      </span>
    </button>
  );
}

const where = (ha: "H" | "A" | "N") => (ha === "A" ? "at" : ha === "N" ? "vs (N)" : "vs");

/** Loads and shows one player's game log (fetched on open; nothing ships until asked). */
export function GameLogPanel({ pos, playerKey, id }: { pos: PosBoard; playerKey: string; id: string }) {
  const [state, setState] = useState<{ log: GameLog | null; err: boolean; loading: boolean }>({ log: null, err: false, loading: true });
  useEffect(() => {
    let live = true;
    setState({ log: null, err: false, loading: true });
    getPlayerGameLog({ data: { pos, key: playerKey } })
      .then((log) => live && setState({ log, err: false, loading: false }))
      .catch(() => live && setState({ log: null, err: true, loading: false }));
    return () => {
      live = false;
    };
  }, [pos, playerKey]);

  return (
    <div id={id} className="rounded-xl bg-inset" aria-live="polite">
      {state.loading ? (
        <p className="px-3 py-4 text-sm text-muted">Loading game log…</p>
      ) : state.err || !state.log ? (
        <p className="px-3 py-4 text-sm text-muted">Game log unavailable right now.</p>
      ) : (
        <LogTable log={state.log} />
      )}
    </div>
  );
}

function LogTable({ log }: { log: GameLog }) {
  const v = VOL[log.pos];
  const check = boxCheck(log.box, log.official);
  const dy = log.box.yds - log.official.yds;
  const dv = log.box.vol - log.official.vol;
  const dt = log.box.td - log.official.td;
  const gap = [
    dy ? `${Math.abs(dy)} yds ${dy < 0 ? "short" : "over"}` : null,
    dv ? `${Math.abs(dv)} ${Math.abs(dv) === 1 ? v.one : v.word} ${dv < 0 ? "short" : "over"}` : null,
    dt ? `${Math.abs(dt)} TD ${dt < 0 ? "short" : "over"}` : null,
  ].filter(Boolean);
  const th = "px-1.5 py-2 font-medium sm:px-3";
  const td = "px-1.5 py-1.5 sm:px-3";
  return (
    <>
      <div className="overflow-x-auto">
        <table className="w-full text-[13px] sm:text-sm">
          <thead>
            <tr className="text-[11px] uppercase tracking-wide text-muted">
              <th className={cn(th, "text-left")}>Wk</th>
              <th className={cn(th, "text-left")}>Opponent</th>
              <th className={cn(th, "text-left")}>Result</th>
              <th className={cn(th, "text-right")}>{v.short}</th>
              <th className={cn(th, "text-right")}>Yds</th>
              <th className={cn(th, "text-right")}>TD</th>
            </tr>
          </thead>
          <tbody>
            {log.rows.map((g, i) => (
              <tr key={`${g.date}-${i}`} className={cn("border-t border-border/60", g.vol == null && "text-faint")}>
                <td className={cn(td, "tabular text-muted")}>{g.w}</td>
                <td className={cn(td, "sm:whitespace-nowrap")}>
                  <span className="text-muted">{where(g.ha)} </span>
                  {g.gameKey ? (
                    <Link to="/games/$key" params={{ key: g.gameKey }} className="underline decoration-faint underline-offset-4 hover:text-fg">
                      {g.opp}
                    </Link>
                  ) : (
                    g.opp
                  )}
                </td>
                <td className={cn(td, "whitespace-nowrap tabular")}>
                  <span
                    style={{
                      color: g.result.startsWith("W") ? "var(--color-up)" : g.result.startsWith("L") ? "var(--color-down)" : undefined,
                    }}
                  >
                    {g.result.slice(0, 1)}
                  </span>
                  {g.result.slice(1)}
                </td>
                <td className={cn(td, "text-right tabular")}>{g.vol ?? "—"}</td>
                <td className={cn(td, "text-right tabular font-medium")}>{g.yds == null ? "—" : fmtInt(g.yds)}</td>
                <td className={cn(td, "text-right tabular")}>{g.td ?? "—"}</td>
              </tr>
            ))}
          </tbody>
          <tfoot className="text-xs">
            <tr className="border-t border-border">
              <td colSpan={3} className={cn(td, "text-muted")}>
                Game boxes ({log.box.games} G)
              </td>
              <td className={cn(td, "text-right tabular")}>{log.box.vol}</td>
              <td className={cn(td, "text-right tabular")}>{fmtInt(log.box.yds)}</td>
              <td className={cn(td, "text-right tabular")}>{log.box.td}</td>
            </tr>
            {check !== "exact" ? (
              <tr>
                <td colSpan={3} className={cn(td, "text-muted")}>
                  Official season line
                </td>
                <td className={cn(td, "text-right tabular")}>{log.official.vol}</td>
                <td className={cn(td, "text-right tabular")}>{fmtInt(log.official.yds)}</td>
                <td className={cn(td, "text-right tabular")}>{log.official.td}</td>
              </tr>
            ) : null}
          </tfoot>
        </table>
      </div>
      {check === "off" ? (
        <p className="border-t border-border px-3 py-2 text-xs leading-relaxed text-fg">
          Heads up: these game boxes are off the official season line ({gap.join(", ")}), so the box scores and the official stats credit at least
          one game differently. The board and its ranks use the official line.
        </p>
      ) : null}
      <p className="border-t border-border px-3 py-2 text-xs leading-relaxed text-muted">
        Regular season through {log.asOf}. — = no {v.one} in that game&apos;s box score. Game lines: CollegeFootballData box scores (ESPN box).{" "}
        {check === "exact"
          ? "They add up exactly to the official season line on the board."
          : check === "near"
            ? "They are within a few yards of the official season line (cfbstats), the usual stat-correction gap. The board and its ranks use the official line."
            : "Official season line: cfbstats."}
      </p>
    </>
  );
}
