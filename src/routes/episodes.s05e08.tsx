import { createFileRoute } from "@tanstack/react-router";
import { episodeHead } from "@/lib/seo";
import { EpisodePage } from "@/components/episode-page";
import { getEpisodeView } from "@/lib/episode-view.functions";

export const Route = createFileRoute("/episodes/s05e08")({
  staticData: { sitemap: true },
  // The reference count for the title loads with the episode data, not with every page (page weight, 16 Nov 2026).
  // The reference list and the guest's header parts come from the server (page weight, 28 Nov 2026).
  loader: () => getEpisodeView({ data: "s05e08" }),
  head: ({ loaderData }) => episodeHead("s05e08", loaderData?.references ?? 0),
  component: function EpisodeRoute() {
    return (
      <EpisodePage
        id="s05e08"
        view={Route.useLoaderData()!}
        title="April Palmieri"
        subtitle="Club 57 and Pyramid it girl, one of the Bodacious Ta Ta's and Pulsallama · a tribute to her friend John Sex"
        released="Released 6 Aug 2025 · 47:13 as a podcast"
        blurb="April Palmieri remembers her close friend John Sex: Club 57 and the Pyramid, singing as one of his Bodacious Ta Ta's with Wendy Wild, the sky-high hair and Delilah the snake - and her own no wave band Pulsallama, which opened for the Clash."
      />
    );
  },
});
