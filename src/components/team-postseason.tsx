import { Link } from "@tanstack/react-router";
import { Panel } from "@/components/shell";
import { Stat } from "@/components/marks";
import { TeamHubScheduleRow } from "@/components/season-sim";
import { cfpFieldLabel } from "@/lib/cfb/cfp-field";
import { confTitleFor, type TeamPostseason } from "@/lib/cfb/team-postseason";
import { formatSeasonRecord } from "@/lib/cfb/season-record";
import { apLabel } from "@/lib/utils";

type Ctx = {
  name: string;
  slug: string;
  seasonWins: number;
  seasonLosses: number;
  hxRank: number;
  apRank: number | null;
  cfpRank?: number | null;
};

function rankLabel(r: number | null | undefined) {
  return r == null ? "NR" : `No. ${r}`;
}

function CtxLine({ t, who }: { t: Ctx; who: string }) {
  const title = confTitleFor(t.slug);
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-4">
      <Stat label={`${who} record`} value={formatSeasonRecord(t.seasonWins, t.seasonLosses)} hint={title ?? undefined} />
      <Stat label="Final CFP" value={rankLabel(t.cfpRank)} hint="Committee · Dec. 6" />
      <Stat label="Final AP" value={t.apRank == null ? "NR" : `No. ${apLabel(t.apRank)}`} hint="Poll · Dec. 6" />
      <Stat label="HX rank" value={`No. ${t.hxRank}`} hint="of 138" />
    </div>
  );
}

function fmtDay(d: string) {
  const [y, m, day] = d.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, day)).toLocaleDateString("en-US", { timeZone: "UTC", weekday: "short", month: "short", day: "numeric" });
}

function fmtCt(ct: string) {
  const m = /(\d{2}):(\d{2})$/.exec(ct);
  if (!m) return "";
  const h = Number(m[1]);
  return `${h % 12 || 12}:${m[2]} ${h >= 12 ? "PM" : "AM"} CT`;
}

/**
 * Team-hub Postseason panel. Bowl / CFP rows come from the stamped games (ESPN slate, CFBD cross-check) and the
 * HASHMARK line is the existing HX matchup math. Teams without a game get a season-complete summary.
 */
export function TeamPostseasonSection({
  post,
  team,
  opp,
}: {
  post: TeamPostseason;
  team: Ctx;
  opp: Ctx | null;
}) {
  const field = cfpFieldLabel(team.slug);
  const title = confTitleFor(team.slug);

  if (post.kind === "none") {
    return (
      <Panel className="mb-6">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-2xl tracking-wide">Season complete</h2>
          <span className="text-xs tabular text-faint">No bowl or CFP game on the board</span>
        </div>
        <CtxLine t={team} who="Final" />
        <p className="mt-4 text-sm text-muted">
          {`${team.name} finished ${formatSeasonRecord(team.seasonWins, team.seasonLosses)}${title ? ` as ${title}` : ""}.`} The 2026 bowl and CFP slate has no game for this team.{" "}
          <Link to="/schedule" className="underline underline-offset-4 hover:text-fg">
            Bowl slate
          </Link>{" "}
          ·{" "}
          <Link to="/rankings" className="underline underline-offset-4 hover:text-fg">
            Final rankings
          </Link>
        </p>
      </Panel>
    );
  }

  return (
    <Panel className="mb-6">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h2 className="font-display text-2xl tracking-wide">Postseason</h2>
          <p className="mt-1 text-sm text-muted">
            {post.kind === "bye"
              ? "First-round bye. The quarterfinal opponent is the winner of a first-round game."
              : post.final
                ? "Final score and the pregame HASHMARK line from HX. Tap the game for its game page."
                : "Bowl or CFP game with the HASHMARK line from HX. Tap the game for the full matchup."}
          </p>
        </div>
        <span className="text-xs tabular text-faint">{field && field !== "Out" ? `CFP ${field.replace("In · ", "")}` : "Bowl game"}</span>
      </div>

      <CtxLine t={team} who="Final" />

      {post.kind === "bye" ? (
        <div className="mt-4 rounded-md border border-line bg-raised/40 px-4 py-3">
          <div className="text-[11px] uppercase tracking-[0.14em] text-faint">
            {post.qf.name} · {fmtDay(post.qf.date)}
          </div>
          <div className="mt-1 font-medium">vs first-round winner · opponent TBD</div>
          <p className="mt-1 text-sm text-muted">
            {fmtCt(post.qf.kickCt)}
            {post.qf.tv ? ` · ${post.qf.tv}` : ""} · {post.qf.site}
          </p>
          <p className="mt-1 text-xs text-faint">No HASHMARK line until the opponent is set. Source: ESPN CFP schedule.</p>
        </div>
      ) : (
        <div className="mt-2">
          {opp ? (
            <p className="mt-3 text-sm text-muted">
              Opponent: <span className="font-medium text-fg">{opp.name}</span> {formatSeasonRecord(opp.seasonWins, opp.seasonLosses)} · CFP {rankLabel(opp.cfpRank)} · AP {opp.apRank == null ? "NR" : `No. ${opp.apRank}`} · HX No. {opp.hxRank}
            </p>
          ) : null}
          <ul>
            <TeamHubScheduleRow row={post.row} heading={post.label} />
          </ul>
        </div>
      )}
      <p className="mt-3 text-xs text-faint">
        Slate: ESPN postseason scoreboard (Dec. 11), cross-checked against CollegeFootballData. Ranks: committee and AP finals, Dec. 6. HX is the only rating.
      </p>
    </Panel>
  );
}
