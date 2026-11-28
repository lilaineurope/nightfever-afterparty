import { createFileRoute } from "@tanstack/react-router";
import { episodeHead } from "@/lib/seo";
import { EpisodePage } from "@/components/episode-page";
import { getEpisodeView } from "@/lib/episode-view.functions";

export const Route = createFileRoute("/episodes/s02e08")({
  staticData: { sitemap: true },
  // The reference count for the title loads with the episode data, not with every page (page weight, 16 Nov 2026).
  // The reference list and the guest's header parts come from the server (page weight, 28 Nov 2026).
  loader: () => getEpisodeView({ data: "s02e08" }),
  head: ({ loaderData }) => episodeHead("s02e08", loaderData?.references ?? 0),
  component: function EpisodeRoute() {
    return (
      <EpisodePage
        id="s02e08"
        view={Route.useLoaderData()!}
        title="Michelangelo Signorile"
        subtitle="Journalist and co-founder of OutWeek magazine · ACT UP · Queer in America"
        released="Released 26 Sep 2022 · 1:02:35 as a podcast"
        blurb="Michelangelo Signorile on PR jobs and gossip columns, the Palladium, ACT UP, OutWeek and the birth of outing."
      />
    );
  },
});
