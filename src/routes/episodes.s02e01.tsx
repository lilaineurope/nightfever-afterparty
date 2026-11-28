import { createFileRoute } from "@tanstack/react-router";
import { episodeHead } from "@/lib/seo";
import { EpisodePage } from "@/components/episode-page";
import { getEpisodeView } from "@/lib/episode-view.functions";

export const Route = createFileRoute("/episodes/s02e01")({
  staticData: { sitemap: true },
  // The reference count for the title loads with the episode data, not with every page (page weight, 16 Nov 2026).
  // The reference list and the guest's header parts come from the server (page weight, 28 Nov 2026).
  loader: () => getEpisodeView({ data: "s02e01" }),
  head: ({ loaderData }) => episodeHead("s02e01", loaderData?.references ?? 0),
  component: function EpisodeRoute() {
    return (
      <EpisodePage
        id="s02e01"
        view={Route.useLoaderData()!}
        title="Michelle Visage"
        subtitle="Voguer · Seduction singer · Drag Race judge"
        released="Released 8 Aug 2022 · 1:01:04 as a podcast"
        blurb="Michelle Visage on New Jersey teen clubs, the Palladium and the Underground, the House of Magnifique, Seduction, meeting Ru at the Copa and Drag Race."
      />
    );
  },
});
