import { createFileRoute } from "@tanstack/react-router";
import { episodeHead } from "@/lib/seo";
import { EpisodePage } from "@/components/episode-page";
import { getEpisodeView } from "@/lib/episode-view.functions";

export const Route = createFileRoute("/episodes/s02e07")({
  staticData: { sitemap: true },
  // The reference count for the title loads with the episode data, not with every page (page weight, 16 Nov 2026).
  // The reference list and the guest's header parts come from the server (page weight, 28 Nov 2026).
  loader: () => getEpisodeView({ data: "s02e07" }),
  head: ({ loaderData }) => episodeHead("s02e07", loaderData?.references ?? 0),
  component: function EpisodeRoute() {
    return (
      <EpisodePage
        id="s02e07"
        view={Route.useLoaderData()!}
        title="Jenny Talia"
        subtitle="Club kid icon · Model and muse · Lower East Side Girls Club"
        released="Released 19 Sep 2022 · 52:35 as a podcast"
        blurb="Jenny Talia on sneaking into Mars at 15, the glass cube at The Building, Donahue, Gaultier and Meisel, and going from the club to the Lower East Side Girls Club."
      />
    );
  },
});
