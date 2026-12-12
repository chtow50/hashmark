import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { PlaybookLab } from "@/components/playbook-lab";
import { PageHead } from "@/components/shell";
import { DEFAULT_PLAY, findPlay, PLAYS } from "@/lib/playbook/plays";
import { seo } from "@/lib/seo";

type PlaybookSearch = { play?: string; read?: string };

export const Route = createFileRoute("/playbook")({
  // Echo only non-default params so the bare URL stays canonical.
  validateSearch: (s: Record<string, unknown>): PlaybookSearch => {
    const play = typeof s.play === "string" && PLAYS.some((p) => p.key === s.play) && s.play !== DEFAULT_PLAY ? s.play : undefined;
    const p = findPlay(play);
    const read = typeof s.read === "string" && p.scns.some((x, i) => i > 0 && x.key === s.read) ? s.read : undefined;
    return { play, read };
  },
  component: PlaybookPage,
  head: () =>
    seo({
      path: "/playbook",
      title: "Playbook Lab · Mike Norvell's offense, animated · HASHMARK",
      description:
        "Six staples from Mike Norvell's Memphis and Florida State offenses, animated with all 22 players: the defender the QB reads, every read branch, slow motion, a scrubbable timeline, how each play works and why he calls it, with sources.",
    }),
});

function PlaybookPage() {
  const search = Route.useSearch();
  const navigate = useNavigate();
  return (
    <div>
      <PageHead
        kicker="Playbook Lab"
        title="Mike Norvell's offense, animated"
        lede="Texas A&M's new offensive coordinator, six plays deep. Every play shows all 22 players and circles the defender the quarterback reads. Pick what that defender does and watch the answer. Slow it down, scrub the timeline, or tap a coaching note to jump to that moment."
      />
      <PlaybookLab
        playKey={search.play ?? DEFAULT_PLAY}
        readKey={search.read}
        onSelect={(play, read) =>
          navigate({
            to: "/playbook",
            search: { play: play === DEFAULT_PLAY ? undefined : play, read },
            replace: true,
            resetScroll: false,
          })
        }
      />
    </div>
  );
}
