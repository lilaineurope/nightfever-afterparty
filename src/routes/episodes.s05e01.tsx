import { createFileRoute } from "@tanstack/react-router";
import { episodeHead } from "@/lib/seo";
import { EpisodePage } from "@/components/episode-page";
import { getEpisodeView } from "@/lib/episode-view.functions";

export const Route = createFileRoute("/episodes/s05e01")({
  staticData: { sitemap: true },
  // The reference count for the title loads with the episode data, not with every page (page weight, 16 Nov 2026).
  // The reference list and the guest's header parts come from the server (page weight, 28 Nov 2026).
  loader: () => getEpisodeView({ data: "s05e01" }),
  head: ({ loaderData }) => episodeHead("s05e01", loaderData?.references ?? 0),
  component: function EpisodeRoute() {
    return (
      <EpisodePage
        id="s05e01"
        view={Route.useLoaderData()!}
        title="Nell Campbell"
        subtitle="Rocky Horror's Columbia · the face of Nell's · tap-dancing star"
        released="Released 18 Jun 2025 · 50:13"
        blurb="Nell Campbell on Kensington Market, being cast in The Rocky Horror Show in 1973, the King's Road, and Nell's on 14th Street."
      />
    );
  },
});
