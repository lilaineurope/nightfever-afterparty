import { createFileRoute } from "@tanstack/react-router";
import { episodeHead } from "@/lib/seo";
import { EpisodePage } from "@/components/episode-page";
import { getEpisodeView } from "@/lib/episode-view.functions";

export const Route = createFileRoute("/episodes/s02e09")({
  staticData: { sitemap: true },
  // The reference count for the title loads with the episode data, not with every page (page weight, 16 Nov 2026).
  // The reference list and the guest's header parts come from the server (page weight, 28 Nov 2026).
  loader: () => getEpisodeView({ data: "s02e09" }),
  head: ({ loaderData }) => episodeHead("s02e09", loaderData?.references ?? 0),
  component: function EpisodeRoute() {
    return (
      <EpisodePage
        id="s02e09"
        view={Route.useLoaderData()!}
        title="Linda Simpson"
        subtitle="Drag queen, zine maker and photographer · My Comrade · The Drag Explosion"
        released="Released 3 Oct 2022 · 1:06:44 as a podcast"
        blurb="Linda Simpson on the Pyramid's punk drag, the zine My Comrade, her Channel 69 nights, bombing at Wigstock, and the snapshots that became The Drag Explosion."
      />
    );
  },
});
