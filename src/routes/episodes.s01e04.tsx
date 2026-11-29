import { createFileRoute } from "@tanstack/react-router";
import { episodeHead } from "@/lib/seo";
import { EpisodePage } from "@/components/episode-page";
import { getEpisodeView } from "@/lib/episode-view.functions";

export const Route = createFileRoute("/episodes/s01e04")({
  staticData: { sitemap: true },
  // The reference count for the title loads with the episode data, not with every page (page weight, 16 Nov 2026).
  // The reference list and the guest's header parts come from the server (page weight, 28 Nov 2026).
  loader: () => getEpisodeView({ data: "s01e04" }),
  head: ({ loaderData }) => episodeHead("s01e04", loaderData?.references ?? 0),
  component: function EpisodeRoute() {
    return (
      <EpisodePage
        id="s01e04"
        view={Route.useLoaderData()!}
        title="Peter Gatien"
        subtitle="Club King · the Limelight, the Tunnel, Club USA & the Palladium"
        released="Released 20 Sep 2021 · 58:57 as a podcast"
        blurb="Peter Gatien on Rum Bottoms in Florida, the Limelight in an old church, Club USA, the Tunnel and the Palladium, and, as he tells it, Giuliani's campaign against him."
      />
    );
  },
});
