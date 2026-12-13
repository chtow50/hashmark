import { Link } from "@tanstack/react-router";
import { Panel } from "@/components/shell";
import { TeamLink } from "@/components/marks";
import { AP_STAMP } from "@/lib/cfb/featured";
import {
  odTermLabel,
  type BoardGapRow,
  type HxMover,
  type Week2BoardFlag,
  type Week2SeasonTape,
  type Week2Tape,
  type Week2Top25Tape,
} from "@/lib/cfb/truth-pack";
import { cn, fmtNum } from "@/lib/utils";

export function DisagreementCard({ rows }: { rows: BoardGapRow[] }) {
  return (
    <Panel>
      <h2 className="font-display text-2xl tracking-wide">Where HX disagrees</h2>
      <p className="mt-1 mb-4 text-sm text-muted">
        Largest gaps versus {AP_STAMP.vsHx}, against the current HX board (refit weekly).
      </p>
      <ul>
        {rows.map((row) => (
          <li
            key={row.name}
            className={cn(
              "flex items-center justify-between gap-3 py-2",
              row.highlight && "-mx-2 rounded-md border-l-2 border-warn bg-raised/40 px-2",
            )}
          >
            <div className="flex min-w-0 items-center gap-2">
              <TeamLink slug={row.slug} name={row.shortName} color={row.colorPrimary} />
            </div>
            <div className="shrink-0 text-right">
              <div
                className={cn(
                  "text-sm tabular",
                  row.delta > 0 ? "text-up" : row.delta < 0 ? "text-down" : "text-muted",
                )}
              >
                {row.delta === 0
                  ? "Even"
                  : `${Math.abs(row.delta)} ${Math.abs(row.delta) === 1 ? "spot" : "spots"} ${row.delta > 0 ? "higher" : "lower"} on HX`}
              </div>
              <div className="text-[11px] tabular text-faint">
                AP {row.ap} · HX {row.hx}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </Panel>
  );
}

export function AccountabilityCard({
  tape,
  top25,
  season,
  flags,
  movers,
  weekLabel = "Week 4 tape",
  storySlug = "week-4-tape",
  scheduleWeek,
  closerScope = "slate",
  dek = "Full slate closer is a FLAG. Top 25 closer 8/18 is a FLAG. HX not retuned.",
  flagsKicker = "Board flags · pregame board",
}: {
  tape: Week2Tape;
  top25: Week2Top25Tape;
  season: Week2SeasonTape;
  flags: Week2BoardFlag[];
  movers?: HxMover[];
  weekLabel?: string;
  storySlug?: string;
  /** When set, the header link goes to that week's FINALs on /schedule instead of a story. */
  scheduleWeek?: number;
  /** Closer tile scope label when not FLAGged (e.g. "Vegas-lined" when only some cards had a stamped close). */
  closerScope?: string;
  dek?: string;
  flagsKicker?: string;
}) {
  const noLines = (c: string) => c.endsWith("/0");
  const tapeNoLines = noLines(tape.hx_closer);
  const top25NoLines = noLines(top25.hx_closer);
  const top25CloserFlag = !top25NoLines && top25.hx_closer_pct < 45;
  return (
    <Panel>
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h2 className="font-display text-2xl tracking-wide">{weekLabel}</h2>
          <p className="mt-1 text-sm text-muted">{dek}</p>
        </div>
        {scheduleWeek != null ? (
          <Link to="/schedule" search={{ w: scheduleWeek }} className="text-sm text-muted hover:text-fg">
            Week {scheduleWeek} FINALs
          </Link>
        ) : (
          <Link to="/stories/$slug" params={{ slug: storySlug }} className="text-sm text-muted hover:text-fg">
            Desk note
          </Link>
        )}
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-md border border-line bg-raised/40 px-4 py-3">
          <div className="text-[11px] uppercase tracking-[0.14em] text-faint">SU · slate</div>
          <div className="mt-1 font-display text-2xl tabular leading-none text-fg sm:text-3xl">
            {tape.su}
          </div>
          <div className="mt-1.5 text-xs tabular text-muted">{fmtNum(tape.su_pct, 1)}%</div>
        </div>
        <div
          className={cn(
            "rounded-md border bg-raised/40 px-4 py-3",
            tape.closer_flag ? "border-warn/40" : "border-up/40",
          )}
        >
          <div
            className={cn(
              "text-[11px] uppercase tracking-[0.14em]",
              tape.closer_flag ? "text-warn" : "text-up",
            )}
          >
            {tape.closer_flag ? "Closer · FLAG" : `Closer · ${closerScope}`}
          </div>
          <div className="mt-1 font-display text-2xl tabular leading-none text-fg sm:text-3xl">
            {tape.hx_closer}
          </div>
          <div className="mt-1.5 text-xs tabular text-muted">
            {tapeNoLines ? "no Vegas-lined cards" : `${fmtNum(tape.hx_closer_pct, 1)}%`}
          </div>
        </div>
        <div className="rounded-md border border-line bg-raised/40 px-4 py-3">
          <div className="text-[11px] uppercase tracking-[0.14em] text-faint">SU · Top 25</div>
          <div className="mt-1 font-display text-2xl tabular leading-none text-fg sm:text-3xl">
            {top25.su}
          </div>
          <div className="mt-1.5 text-xs tabular text-muted">
            {top25.n === 0 ? "no HX Top 25 games" : `${fmtNum(top25.su_pct, 1)}%`}
          </div>
        </div>
        <div
          className={cn(
            "rounded-md border bg-raised/40 px-4 py-3",
            top25CloserFlag ? "border-warn/40" : "border-up/40",
          )}
        >
          <div
            className={cn(
              "text-[11px] uppercase tracking-[0.14em]",
              top25CloserFlag ? "text-warn" : "text-up",
            )}
          >
            {top25CloserFlag ? "Closer · Top 25 · FLAG" : "Closer · Top 25"}
          </div>
          <div className="mt-1 font-display text-2xl tabular leading-none text-fg sm:text-3xl">
            {top25.hx_closer}
          </div>
          <div className="mt-1.5 text-xs tabular text-muted">
            {top25.n === 0 ? "no HX Top 25 games" : top25NoLines ? "no Vegas-lined cards" : `${fmtNum(top25.hx_closer_pct, 1)}%`}
          </div>
        </div>
      </div>
      <p className="mt-4 text-sm text-muted">
        {tape.lined
          ? `MAE on the ${tape.lined.n} Vegas-lined cards: HX ${fmtNum(tape.lined.mae_hx, 2)} / Vegas ${fmtNum(tape.lined.mae_vegas, 2)}. Full-slate HX MAE ${fmtNum(tape.mae_hx, 2)} (n=${tape.n}).`
          : tapeNoLines || tape.mae_vegas == null
            ? `Slate MAE HX ${fmtNum(tape.mae_hx, 2)} (n=${tape.n}); no Vegas closes stamped.`
            : `Slate MAE HX ${fmtNum(tape.mae_hx, 2)} / Vegas ${fmtNum(tape.mae_vegas, 2)}.`}{" "}
        ATS {tape.hx_ats}.
        Vegas closer {tape.vegas_closer}.
        {top25.mae_hx != null && top25.mae_vegas != null
          ? ` Top 25 MAE HX ${fmtNum(top25.mae_hx, 2)} / Vegas ${fmtNum(top25.mae_vegas, 2)}.`
          : ` Top 25 Vegas closer ${top25.vegas_closer}.`}
      </p>
      <p className="mt-2 text-sm text-muted">
        Season {season.label}: SU {fmtNum(season.su_pct, 1)}% · closer {fmtNum(season.hx_closer_pct, 1)}%
      </p>
      <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-faint">
        {flagsKicker}
      </p>
      <ul className="mt-2">
        {flags.map((flag) => (
          <li key={flag.id} className="flex items-start justify-between gap-3 py-1.5">
            <div className="min-w-0">
              <div className="text-sm text-fg">{flag.label}</div>
              <div className="mt-0.5 text-xs tabular text-muted">
                {flag.hx} vs {flag.vegas} · {flag.final}
              </div>
            </div>
            <span
              className={cn(
                "shrink-0 pt-0.5 text-[11px] uppercase tracking-[0.12em]",
                flag.result === "HIT" ? "text-up" : "text-down",
              )}
            >
              {flag.result}
            </span>
          </li>
        ))}
      </ul>
      {movers && movers.length > 0 ? (
        <>
          <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-faint">
            Week 1 HX movers · term = O/D
          </p>
          <ul className="mt-2">
            {movers.map((m) => (
              <li key={m.slug} className="flex items-center justify-between gap-3 py-1.5">
                <Link
                  to="/teams/$slug"
                  params={{ slug: m.slug }}
                  className="min-h-11 inline-flex items-center text-sm text-fg hover:text-accent"
                >
                  {m.name}
                </Link>
                <span className="shrink-0 text-right text-xs tabular text-muted">
                  {m.delta_hx > 0 ? "+" : ""}
                  {fmtNum(m.delta_hx, 3)} · {odTermLabel(m.term)}
                </span>
              </li>
            ))}
          </ul>
        </>
      ) : null}
    </Panel>
  );
}
