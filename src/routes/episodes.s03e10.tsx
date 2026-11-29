import { createFileRoute } from "@tanstack/react-router";
import { episodeHead } from "@/lib/seo";
import { EpisodePage } from "@/components/episode-page";
import { getEpisodeView } from "@/lib/episode-view.functions";

export const Route = createFileRoute("/episodes/s03e10")({
  staticData: { sitemap: true },
  // The reference count for the title loads with the episode data, not with every page (page weight, 16 Nov 2026).
  // The reference list and the guest's header parts come from the server (page weight, 28 Nov 2026).
  loader: () => getEpisodeView({ data: "s03e10" }),
  head: ({ loaderData }) => episodeHead("s03e10", loaderData?.references ?? 0),
  component: function EpisodeRoute() {
    return (
      <EpisodePage
        id="s03e10"
        view={Route.useLoaderData()!}
        title="Miss Guy"
        subtitle="Toilet Boys singer · Squeezebox DJ · Boy Bar star"
        released="Released 17 Aug 2023 · 48:33"
        blurb="Miss Guy on Debbie Harry's make-up, Boy Bar on the very first night, the House of Field balls, Squeezebox and the Toilet Boys."
      />
    );
  },
});
