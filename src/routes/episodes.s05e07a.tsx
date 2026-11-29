import { createFileRoute } from "@tanstack/react-router";
import { episodeHead } from "@/lib/seo";
import { EpisodePage } from "@/components/episode-page";
import { getEpisodeView } from "@/lib/episode-view.functions";

export const Route = createFileRoute("/episodes/s05e07a")({
  staticData: { sitemap: true },
  // The reference count for the title loads with the episode data, not with every page (page weight, 16 Nov 2026).
  // The reference list and the guest's header parts come from the server (page weight, 28 Nov 2026).
  loader: () => getEpisodeView({ data: "s05e07a" }),
  head: ({ loaderData }) => episodeHead("s05e07a", loaderData?.references ?? 0),
  component: function EpisodeRoute() {
    return (
      <EpisodePage
        id="s05e07a"
        view={Route.useLoaderData()!}
        title="Christopher Comp"
        subtitle="Second-wave Club Kid · Project X cover boy · planned the parties in the Limelight and Club USA offices · James's roommate at Riverbank West"
        released="Released 30 Jul 2025 · 1:05:14 as a podcast · Part A of two interviews, from 0:01:02"
        blurb="Christopher Comp on goth Pennsylvania, the club kids on Geraldo, living with James at Riverbank West, planning Limelight parties and his crucifix night at the Palladium"
      />
    );
  },
});