import { createFileRoute } from "@tanstack/react-router";
import { episodeHead } from "@/lib/seo";
import { EpisodePage } from "@/components/episode-page";
import { getEpisodeView } from "@/lib/episode-view.functions";

export const Route = createFileRoute("/episodes/s02e05")({
  staticData: { sitemap: true },
  // The reference count for the title loads with the episode data, not with every page (page weight, 16 Nov 2026).
  // The reference list and the guest's header parts come from the server (page weight, 28 Nov 2026).
  loader: () => getEpisodeView({ data: "s02e05" }),
  head: ({ loaderData }) => episodeHead("s02e05", loaderData?.references ?? 0),
  component: function EpisodeRoute() {
    return (
      <EpisodePage
        id="s02e05"
        view={Route.useLoaderData()!}
        title="Connie Fleming"
        subtitle="Boy Bar beauty · Mugler supermodel · door legend"
        released="Released 5 Sep 2022 · 1:17:43"
        blurb="Connie Fleming on the Funhouse, the Boy Bar stage, International Chrysis, Steven Meisel spotting her at the Patricia Field ball, Mugler, and New York's toughest door."
      />
    );
  },
});
