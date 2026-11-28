import { createFileRoute } from "@tanstack/react-router";
import { episodeHead } from "@/lib/seo";
import { EpisodePage } from "@/components/episode-page";
import { getEpisodeView } from "@/lib/episode-view.functions";

export const Route = createFileRoute("/episodes/s04e08")({
  staticData: { sitemap: true },
  // The reference count for the title loads with the episode data, not with every page (page weight, 16 Nov 2026).
  // The reference list and the guest's header parts come from the server (page weight, 28 Nov 2026).
  loader: () => getEpisodeView({ data: "s04e08" }),
  head: ({ loaderData }) => episodeHead("s04e08", loaderData?.references ?? 0),
  component: function EpisodeRoute() {
    return (
      <EpisodePage
        id="s04e08"
        view={Route.useLoaderData()!}
        title="Richie Rich"
        subtitle="Club kid, figure skater, singer and designer · Heatherette, Richerette"
        released="Released 21 Aug 2024 · 1:03:03 on WOW and as a podcast"
        blurb="Richie Rich on the Ice Capades, the Style Summit, Hotel 17 and Heatherette."
      />
    );
  },
});
