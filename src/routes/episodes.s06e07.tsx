import { createFileRoute } from "@tanstack/react-router";
import { episodeHead } from "@/lib/seo";
import { EpisodePage } from "@/components/episode-page";
import { getEpisodeView } from "@/lib/episode-view.functions";

export const Route = createFileRoute("/episodes/s06e07")({
  staticData: { sitemap: true },
  // The reference count for the title loads with the episode data, not with every page (page weight, 16 Nov 2026).
  // The reference list and the guest's header parts come from the server (page weight, 28 Nov 2026).
  loader: () => getEpisodeView({ data: "s06e07" }),
  head: ({ loaderData }) => episodeHead("s06e07", loaderData?.references ?? 0),
  component: function EpisodeRoute() {
    return (
      <EpisodePage
        id="s06e07"
        view={Route.useLoaderData()!}
        title="Sally Randall"
        subtitle="Palladium door legend · artist · 80s It girl"
        released="Released 30 Sep 2026 · 1:05:05 as a podcast"
        blurb="Sally Randall on the Palladium's opening night, the Sally look, SVA with Keith and Kenny, Pizza a Go Go, Danceteria and grinding old masters' pigments."
      />
    );
  },
});
