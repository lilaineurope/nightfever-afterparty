import { createFileRoute } from "@tanstack/react-router";
import { episodeHead } from "@/lib/seo";
import { EpisodePage } from "@/components/episode-page";
import { getEpisodeView } from "@/lib/episode-view.functions";

export const Route = createFileRoute("/episodes/s04e05")({
  staticData: { sitemap: true },
  // The reference count for the title loads with the episode data, not with every page (page weight, 16 Nov 2026).
  // The reference list and the guest's header parts come from the server (page weight, 28 Nov 2026).
  loader: () => getEpisodeView({ data: "s04e05" }),
  head: ({ loaderData }) => episodeHead("s04e05", loaderData?.references ?? 0),
  component: function EpisodeRoute() {
    return (
      <EpisodePage
        id="s04e05"
        view={Route.useLoaderData()!}
        title="Dustin Pittman"
        subtitle="Scene, fashion and rock photographer · the Factory, Max's Kansas City, Studio 54 and New York After Dark"
        released="Released 31 Jul 2024 · 49:18 as a podcast"
        blurb="Dustin Pittman on Max's back room, meeting Andy at the Factory, The Sterile Cuckoo with Liza and half a century of shooting New York after dark."
      />
    );
  },
});
