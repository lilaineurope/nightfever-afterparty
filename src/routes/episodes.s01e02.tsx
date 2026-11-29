import { createFileRoute } from "@tanstack/react-router";
import { episodeHead } from "@/lib/seo";
import { EpisodePage } from "@/components/episode-page";
import { getEpisodeView } from "@/lib/episode-view.functions";

export const Route = createFileRoute("/episodes/s01e02")({
  staticData: { sitemap: true },
  // The reference count for the title loads with the episode data, not with every page (page weight, 16 Nov 2026).
  // The reference list and the guest's header parts come from the server (page weight, 28 Nov 2026).
  loader: () => getEpisodeView({ data: "s01e02" }),
  head: ({ loaderData }) => episodeHead("s01e02", loaderData?.references ?? 0),
  component: function EpisodeRoute() {
    return (
      <EpisodePage
        id="s01e02"
        view={Route.useLoaderData()!}
        title="Michael Musto"
        blurb="Michael Musto on the Village Voice, Studio 54, outlaw parties, ACT UP and the Club Kids at the Limelight."
        subtitle="Village Voice nightlife columnist · La Dolce Musto"
        released="Released 6 Sep 2021 · 1:04:35"
      />
    );
  },
});
