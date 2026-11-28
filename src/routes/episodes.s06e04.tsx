import { createFileRoute } from "@tanstack/react-router";
import { episodeHead } from "@/lib/seo";
import { EpisodePage } from "@/components/episode-page";
import { getEpisodeView } from "@/lib/episode-view.functions";

export const Route = createFileRoute("/episodes/s06e04")({
  staticData: { sitemap: true },
  // The reference list and the guest's header parts come from the server (page weight, 28 Nov 2026).
  loader: () => getEpisodeView({ data: "s06e04" }),
  head: ({ loaderData }) => episodeHead("s06e04", loaderData?.references ?? 0),
  component: function EpisodeRoute() {
    return (
      <EpisodePage
        id="s06e04"
        view={Route.useLoaderData()!}
        title="Raja"
        subtitle="LA in the 90s, from Arena to Oz"
        released="Released 9 Sep 2026 · 1:03:52 as a podcast"
        blurb="Raja, Drag Race season 3 winner and make-up artist, on LA in the 90s: first nights at Arena, coming out by way of The Jerry Springer Show, Peanuts, MAC and Ru, Mathu Andersen and Top Model - and turning Oz into the hottest show in Orange County."
      />
    );
  },
});
