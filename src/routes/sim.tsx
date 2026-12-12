import { useMemo } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { PageHead } from "@/components/shell";
import { BracketSim } from "@/components/sim-bracket";
import { MatchupSim } from "@/components/sim-matchup";
import { MODEL } from "@/lib/cfb/model";
import { getSimHub } from "@/lib/cfb/sim-queries";
import type { Venue } from "@/lib/cfb/sim-hub";
import { seo } from "@/lib/seo";
import { cn } from "@/lib/utils";

type Tab = "bracket" | "matchup";
type Search = { tab?: Tab; a?: string; b?: string; venue?: Venue };

const DEFAULT_A = "georgia";
const DEFAULT_B = "utah";

export const Route = createFileRoute("/sim")({
  validateSearch: (s: Record<string, unknown>): Search => ({
    ...(s.tab === "matchup" ? { tab: "matchup" as const } : {}),
    ...(typeof s.a === "string" && s.a ? { a: s.a } : {}),
    ...(typeof s.b === "string" && s.b ? { b: s.b } : {}),
    ...(s.venue === "a" || s.venue === "b" ? { venue: s.venue } : {}),
  }),
  loader: () => getSimHub(),
  component: SimPage,
  head: () =>
    seo({
      path: "/sim",
      image: "/og/matchup.jpg",
      title: "Simulations · CFP bracket and any-matchup simulator · HASHMARK",
      description:
        "Pick the 12-team College Football Playoff with live HX lines, run 10,000 bracket simulations, or sim any two FBS teams with a score-margin curve.",
    }),
});

function SimPage() {
  const { teams, stats } = Route.useLoaderData();
  const search = Route.useSearch();
  const navigate = useNavigate({ from: "/sim" });
  const tab: Tab = search.tab ?? "bracket";
  const bySlug = useMemo(() => new Map(teams.map((t) => [t.slug, t])), [teams]);
  const a = search.a && bySlug.has(search.a) ? search.a : DEFAULT_A;
  const b = search.b && bySlug.has(search.b) ? search.b : DEFAULT_B;
  const venue: Venue = search.venue ?? "n";

  function setSearch(next: Partial<Search>) {
    const merged: Search = { ...search, ...next };
    const clean: Search = {};
    if (merged.tab === "matchup") clean.tab = "matchup";
    if (merged.a && merged.a !== DEFAULT_A) clean.a = merged.a;
    if (merged.b && merged.b !== DEFAULT_B) clean.b = merged.b;
    if (merged.venue && merged.venue !== "n") clean.venue = merged.venue;
    navigate({ search: clean, replace: true, resetScroll: false });
  }

  return (
    <div>
      <PageHead
        kicker={"Simulations · " + MODEL.weekLabel}
        title="Simulations"
        lede="Every number here comes from HX, the one HASHMARK rating. Pick the playoff yourself, run it ten thousand times, or put any two FBS teams on the field."
      />
      <div className="mb-6 inline-flex rounded-lg bg-surface p-1 shadow-[var(--shadow-border)]" role="tablist" aria-label="Simulator">
        {(
          [
            ["bracket", "CFP bracket"],
            ["matchup", "Any matchup"],
          ] as const
        ).map(([k, label]) => (
          <button
            key={k}
            type="button"
            role="tab"
            aria-selected={tab === k}
            onClick={() => setSearch({ tab: k })}
            className={cn(
              "min-h-10 rounded-md px-4 text-sm transition-colors",
              tab === k ? "bg-raised text-fg shadow-[var(--shadow-border-hover)]" : "text-muted hover:text-fg",
            )}
          >
            {label}
          </button>
        ))}
      </div>
      {tab === "bracket" ? (
        <BracketSim teams={bySlug} />
      ) : (
        <MatchupSim
          teams={teams}
          stats={stats.rows}
          statsAsOf={stats.asOf}
          aSlug={a}
          bSlug={b}
          venue={venue}
          onChange={(n) => setSearch(n)}
        />
      )}
    </div>
  );
}
