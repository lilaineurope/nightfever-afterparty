import { createFileRoute } from "@tanstack/react-router";
import { episodeHead } from "@/lib/seo";
import { EpisodePage } from "@/components/episode-page";
import { getEpisodeView } from "@/lib/episode-view.functions";

export const Route = createFileRoute("/episodes/s04e09")({
  staticData: { sitemap: true },
  // The reference count for the title loads with the episode data, not with every page (page weight, 16 Nov 2026).
  // The reference list and the guest's header parts come from the server (page weight, 28 Nov 2026).
  loader: () => getEpisodeView({ data: "s04e09" }),
  head: ({ loaderData }) => episodeHead("s04e09", loaderData?.references ?? 0),
  component: function EpisodeRoute() {
    return (
      <EpisodePage
        id="s04e09"
        view={Route.useLoaderData()!}
        title="Susan Seidelman"
        subtitle="Director of Smithereens and Desperately Seeking Susan · the Sex and the City pilot"
        released="Released 28 Aug 2024 · 1:16:41 as a podcast"
        blurb="Susan Seidelman on making Smithereens, casting Madonna in Desperately Seeking Susan, Plato's Retreat and the Continental Baths, and directing the Sex and the City pilot."
      />
    );
  },
});
