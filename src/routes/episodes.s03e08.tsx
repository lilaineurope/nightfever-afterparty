import { createFileRoute } from "@tanstack/react-router";
import { episodeHead } from "@/lib/seo";
import { EpisodePage } from "@/components/episode-page";
import { getEpisodeView } from "@/lib/episode-view.functions";

export const Route = createFileRoute("/episodes/s03e08")({
  staticData: { sitemap: true },
  // The reference count for the title loads with the episode data, not with every page (page weight, 16 Nov 2026).
  // The reference list and the guest's header parts come from the server (page weight, 28 Nov 2026).
  loader: () => getEpisodeView({ data: "s03e08" }),
  head: ({ loaderData }) => episodeHead("s03e08", loaderData?.references ?? 0),
  component: function EpisodeRoute() {
    return (
      <EpisodePage
        id="s03e08"
        view={Route.useLoaderData()!}
        title="Larry Tee"
        subtitle="DJ · 'Supermodel' songwriter · Electroclash founder"
        released="Released 3 Aug 2023 · 1:06:53 as a podcast"
        blurb="Larry Tee on rolling up from Atlanta with RuPaul, the Celebrity Club at the Tunnel, Disco 2000, co-writing 'Supermodel' and naming Electroclash."
      />
    );
  },
});
