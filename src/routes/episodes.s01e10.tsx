import { createFileRoute } from "@tanstack/react-router";
import { episodeHead } from "@/lib/seo";
import { EpisodePage } from "@/components/episode-page";
import { getEpisodeView } from "@/lib/episode-view.functions";

export const Route = createFileRoute("/episodes/s01e10")({
  staticData: { sitemap: true },
  // The reference count for the title loads with the episode data, not with every page (page weight, 16 Nov 2026).
  // The reference list and the guest's header parts come from the server (page weight, 28 Nov 2026).
  loader: () => getEpisodeView({ data: "s01e10" }),
  head: ({ loaderData }) => episodeHead("s01e10", loaderData?.references ?? 0),
  component: function EpisodeRoute() {
    return (
      <EpisodePage
        id="s01e10"
        view={Route.useLoaderData()!}
        title="Joey Arias"
        subtitle="Drag goddess · Klaus Nomi's partner · Fiorucci stylist"
        released="Released 1 Nov 2021 · 1:10:36 as a podcast"
        blurb="Joey Arias on Fiorucci, Klaus Nomi, singing with Bowie on Saturday Night Live, the Andy and Edie show with Ann Magnuson, Bar d'O and Zumanity."
      />
    );
  },
});
