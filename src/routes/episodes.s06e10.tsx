import { createFileRoute } from "@tanstack/react-router";
import { episodeHead } from "@/lib/seo";
import { EpisodePage } from "@/components/episode-page";
import { getEpisodeView } from "@/lib/episode-view.functions";

export const Route = createFileRoute("/episodes/s06e10")({
  staticData: { sitemap: true },
  // The reference count for the title loads with the episode data, not with every page (page weight, 16 Nov 2026).
  // The reference list and the guest's header parts come from the server (page weight, 28 Nov 2026).
  loader: () => getEpisodeView({ data: "s06e10" }),
  head: ({ loaderData }) => episodeHead("s06e10", loaderData?.references ?? 0),
  component: function EpisodeRoute() {
    return (
      <EpisodePage
        id="s06e10"
        view={Route.useLoaderData()!}
        title="Kenneth Hash aka Lil' Kenny"
        subtitle="Second-wave Club Kid, Patricia Field buyer, Project X model and costume maker"
        released="Released 21 Oct 2026 · 44:28 as a podcast"
        blurb="Lil' Kenny on the second wave of Club Kids, Patricia Field's store, Björk and Jenny Talia, his French fries and pizza looks - and the costumes he made for Party Monster."
      />
    );
  },
});
