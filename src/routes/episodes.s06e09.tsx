import { createFileRoute } from "@tanstack/react-router";
import { episodeHead } from "@/lib/seo";
import { EpisodePage } from "@/components/episode-page";
import { getEpisodeView } from "@/lib/episode-view.functions";

export const Route = createFileRoute("/episodes/s06e09")({
  staticData: { sitemap: true },
  // The reference count for the title loads with the episode data, not with every page (page weight, 16 Nov 2026).
  // The reference list and the guest's header parts come from the server (page weight, 28 Nov 2026).
  loader: () => getEpisodeView({ data: "s06e09" }),
  head: ({ loaderData }) => episodeHead("s06e09", loaderData?.references ?? 0),
  component: function EpisodeRoute() {
    return (
      <EpisodePage
        id="s06e09"
        view={Route.useLoaderData()!}
        title="Desi Santiago"
        subtitle="Sculptor, metalsmith, installation artist and film production designer · Desi Monster, an original Club Kid of Red Zone, The Building and Disco 2000"
        released="Released 14 Oct 2026 · 52:50 as a podcast"
        blurb="Desi Santiago on becoming Desi Monster, the club kid apartments, Leigh Bowery at his 20th birthday, the band Boob and building worlds for Zaldy."
      />
    );
  },
});
