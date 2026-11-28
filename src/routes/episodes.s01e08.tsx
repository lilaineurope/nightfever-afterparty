import { createFileRoute } from "@tanstack/react-router";
import { episodeHead } from "@/lib/seo";
import { EpisodePage } from "@/components/episode-page";
import { getEpisodeView } from "@/lib/episode-view.functions";

export const Route = createFileRoute("/episodes/s01e08")({
  staticData: { sitemap: true },
  // The reference count for the title loads with the episode data, not with every page (page weight, 16 Nov 2026).
  // The reference list and the guest's header parts come from the server (page weight, 28 Nov 2026).
  loader: () => getEpisodeView({ data: "s01e08" }),
  head: ({ loaderData }) => episodeHead("s01e08", loaderData?.references ?? 0),
  component: function EpisodeRoute() {
    return (
      <EpisodePage
        id="s01e08"
        view={Route.useLoaderData()!}
        title={'Luis "Xtravaganza" Camacho'}
        subtitle="Voguer from the House of Xtravaganza · dancer in Madonna's Vogue and Truth or Dare"
        released="Released 18 Oct 2021 · 1:00:12 as a podcast"
        blurb="Luis on voguing's first poses, the House of Xtravaganza and Mother Angie, the Sound Factory, Madonna's Vogue and Truth or Dare, and why she owes him nothing."
      />
    );
  },
});
