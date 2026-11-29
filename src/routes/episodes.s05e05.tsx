import { createFileRoute } from "@tanstack/react-router";
import { episodeHead } from "@/lib/seo";
import { EpisodePage } from "@/components/episode-page";
import { getEpisodeView } from "@/lib/episode-view.functions";

export const Route = createFileRoute("/episodes/s05e05")({
  staticData: { sitemap: true },
  // The reference count for the title loads with the episode data, not with every page (page weight, 16 Nov 2026).
  // The reference list and the guest's header parts come from the server (page weight, 28 Nov 2026).
  loader: () => getEpisodeView({ data: "s05e05" }),
  head: ({ loaderData }) => episodeHead("s05e05", loaderData?.references ?? 0),
  component: function EpisodeRoute() {
    return (
      <EpisodePage
        id="s05e05"
        view={Route.useLoaderData()!}
        title="Brad Gooch"
        subtitle="Poet, novelist, biographer and former model · Wilhelmina, Mapplethorpe and Warhol, and Radiant, his life of Keith Haring"
        released="Released 16 Jul 2025 · 1:20:37 as a podcast"
        blurb="Brad Gooch on modelling in the late 70s, meeting Mapplethorpe and Warhol, and his Keith Haring biography Radiant: SVA, Club 57, the subway chalk drawings, the Pop Shop and ACT UP."
      />
    );
  },
});
