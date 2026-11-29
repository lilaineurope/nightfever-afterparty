import { createFileRoute } from "@tanstack/react-router";
import { episodeHead } from "@/lib/seo";
import { EpisodePage } from "@/components/episode-page";
import { getEpisodeView } from "@/lib/episode-view.functions";

export const Route = createFileRoute("/episodes/s03e03")({
  staticData: { sitemap: true },
  // The reference count for the title loads with the episode data, not with every page (page weight, 16 Nov 2026).
  // The reference list and the guest's header parts come from the server (page weight, 28 Nov 2026).
  loader: () => getEpisodeView({ data: "s03e03" }),
  head: ({ loaderData }) => episodeHead("s03e03", loaderData?.references ?? 0),
  component: function EpisodeRoute() {
    return (
      <EpisodePage
        id="s03e03"
        view={Route.useLoaderData()!}
        title="Kevin Aviance"
        subtitle="Drag performer and dance-music star · House of Aviance · Cunty · Din Da Da"
        released="Released 29 Jun 2023 · 52:18 as a podcast"
        blurb="Kevin Aviance on the House of Aviance, the Sound Factory, Madonna's Secret video, surviving the 2006 attack, and hearing Cunty on Beyoncé's Renaissance."
      />
    );
  },
});
