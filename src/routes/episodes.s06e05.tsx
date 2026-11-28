import { createFileRoute } from "@tanstack/react-router";
import { episodeHead } from "@/lib/seo";
import { EpisodePage } from "@/components/episode-page";
import { getEpisodeView } from "@/lib/episode-view.functions";

export const Route = createFileRoute("/episodes/s06e05")({
  staticData: { sitemap: true },
  // The reference count for the title loads with the episode data, not with every page (page weight, 16 Nov 2026).
  // The reference list and the guest's header parts come from the server (page weight, 28 Nov 2026).
  loader: () => getEpisodeView({ data: "s06e05" }),
  head: ({ loaderData }) => episodeHead("s06e05", loaderData?.references ?? 0),
  component: function EpisodeRoute() {
    return (
      <EpisodePage
        id="s06e05"
        view={Route.useLoaderData()!}
        title="Nora Burns"
        subtitle="Writer, performer and comedian · Unitard and the Nellie Olesons · Host of Candied Camera · David's Friend and The Village!"
        released="Released 16 Sep 2026 · 59:01 as a podcast"
        blurb="Nora Burns on her 1980 diaries, Studio 54 by limo, David Burns, strippergrams, her cable show Candied Camera and the disco musical The Village!"
      />
    );
  },
});
