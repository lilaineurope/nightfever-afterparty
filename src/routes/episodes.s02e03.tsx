import { createFileRoute } from "@tanstack/react-router";
import { episodeHead } from "@/lib/seo";
import { EpisodePage } from "@/components/episode-page";
import { getEpisodeView } from "@/lib/episode-view.functions";

export const Route = createFileRoute("/episodes/s02e03")({
  staticData: { sitemap: true },
  // The reference count for the title loads with the episode data, not with every page (page weight, 16 Nov 2026).
  // The reference list and the guest's header parts come from the server (page weight, 28 Nov 2026).
  loader: () => getEpisodeView({ data: "s02e03" }),
  head: ({ loaderData }) => episodeHead("s02e03", loaderData?.references ?? 0),
  component: function EpisodeRoute() {
    return (
      <EpisodePage
        id="s02e03"
        view={Route.useLoaderData()!}
        title="Susanne Bartsch"
        subtitle="Empress of the Night · Love Ball founder, boutique owner and party host"
        released="Released 22 Aug 2022 · 1:01:34 on WOW and as a podcast"
        blurb="Susanne Bartsch on running away from Switzerland, the Blitz, her SoHo stores, Savage, the Copa and the Love Balls."
      />
    );
  },
});
