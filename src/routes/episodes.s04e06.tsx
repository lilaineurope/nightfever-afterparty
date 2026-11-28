import { createFileRoute } from "@tanstack/react-router";
import { episodeHead } from "@/lib/seo";
import { EpisodePage } from "@/components/episode-page";
import { getEpisodeView } from "@/lib/episode-view.functions";

export const Route = createFileRoute("/episodes/s04e06")({
  staticData: { sitemap: true },
  // The reference count for the title loads with the episode data, not with every page (page weight, 16 Nov 2026).
  // The reference list and the guest's header parts come from the server (page weight, 28 Nov 2026).
  loader: () => getEpisodeView({ data: "s04e06" }),
  head: ({ loaderData }) => episodeHead("s04e06", loaderData?.references ?? 0),
  component: function EpisodeRoute() {
    return (
      <EpisodePage
        id="s04e06"
        view={Route.useLoaderData()!}
        title="Lauren Ezersky"
        subtitle="Fashion journalist · host and producer of Behind the Velvet Ropes, Paper's Lunch with Lauren"
        released="Released 7 Aug 2024 · 51:10 as a podcast"
        blurb="Lauren Ezersky on Behind the Velvet Ropes, interviewing McQueen in bed, opening night at Studio 54, Le Jardin and why your coat is your car."
      />
    );
  },
});
