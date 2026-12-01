import { createFileRoute } from "@tanstack/react-router";
import { PosLeadersBoard } from "@/components/player-leaders-board";
import { DEFAULT_LEADER_DIR, DEFAULT_LEADER_SCOPE, parseLeaderDir, parseLeaderScope } from "@/lib/cfb/qb-leaders";
import { DEFAULT_POS_GROUP, DEFAULT_POS_SORT, parsePosGroup, parsePosSort, type PosSearch } from "@/lib/cfb/player-leaders";
import { getPosLeaders } from "@/lib/cfb/stats-queries";
import { seo } from "@/lib/seo";

const POS = "rush" as const;

export const Route = createFileRoute("/stats_/rushing-leaders")({
  // Only echo params that were given and differ from the default, so the bare URL stays canonical (no redirect).
  validateSearch: (s: Record<string, unknown>): PosSearch => {
    const group = parsePosGroup(POS, s.group);
    const scope = parseLeaderScope(s.scope);
    const sort = parsePosSort(POS, s.sort);
    const dir = parseLeaderDir(s.dir);
    return {
      group: s.group != null && group !== DEFAULT_POS_GROUP[POS] ? group : undefined,
      scope: s.scope != null && scope !== DEFAULT_LEADER_SCOPE ? scope : undefined,
      sort: s.sort != null && sort !== DEFAULT_POS_SORT[POS] ? sort : undefined,
      dir: s.dir != null && dir !== DEFAULT_LEADER_DIR ? dir : undefined,
    };
  },
  loader: () => getPosLeaders({ data: { pos: POS } }),
  component: RushingLeadersPage,
  head: () =>
    seo({
      path: "/stats/rushing-leaders",
      title: "Rushing stat leaderboard · yards, EPA per rush, FBS ranks · HASHMARK",
      description:
        "Every qualified FBS running back and rushing QB sorted by one real stat: rushing yards, yards per carry, TDs, total rushing EPA and EPA per rush, each with its FBS rank. Filter by position group, Power 4, Group of 5 or conference. A stat leaderboard, not a rating.",
    }),
});

function RushingLeadersPage() {
  const { asOf, rows } = Route.useLoaderData();
  const search = Route.useSearch();
  return <PosLeadersBoard pos={POS} asOf={asOf} base={rows} search={search} />;
}
