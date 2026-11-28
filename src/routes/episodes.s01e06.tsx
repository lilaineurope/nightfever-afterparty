import { createFileRoute } from "@tanstack/react-router";
import { episodeHead } from "@/lib/seo";
import { EpisodePage } from "@/components/episode-page";
import { getEpisodeView } from "@/lib/episode-view.functions";

export const Route = createFileRoute("/episodes/s01e06")({
  staticData: { sitemap: true },
  // The reference count for the title loads with the episode data, not with every page (page weight, 16 Nov 2026).
  // The reference list and the guest's header parts come from the server (page weight, 28 Nov 2026).
  loader: () => getEpisodeView({ data: "s01e06" }),
  head: ({ loaderData }) => episodeHead("s01e06", loaderData?.references ?? 0),
  component: function EpisodeRoute() {
    return (
      <EpisodePage
        id="s01e06"
        view={Route.useLoaderData()!}
        title="Waltpaper"
        subtitle="Club kid · Artist · Author of New York Club Kids"
        released="Released 4 Oct 2021 · 54:12 as a podcast"
        blurb="Walt Cassidy on punk in Virginia, arriving in New York in 1991, the club kid houses in Gramercy Park, the Limelight stage and how the 90s turned darker."
      />
    );
  },
});
