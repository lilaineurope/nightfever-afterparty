import { createFileRoute } from "@tanstack/react-router";
import { episodeHead } from "@/lib/seo";
import { EpisodePage } from "@/components/episode-page";
import { getEpisodeView } from "@/lib/episode-view.functions";

export const Route = createFileRoute("/episodes/s02e06")({
  staticData: { sitemap: true },
  // The reference count for the title loads with the episode data, not with every page (page weight, 16 Nov 2026).
  // The reference list and the guest's header parts come from the server (page weight, 28 Nov 2026).
  loader: () => getEpisodeView({ data: "s02e06" }),
  head: ({ loaderData }) => episodeHead("s02e06", loaderData?.references ?? 0),
  component: function EpisodeRoute() {
    return (
      <EpisodePage
        id="s02e06"
        view={Route.useLoaderData()!}
        title="Michael Schmidt"
        subtitle="Designer · the chain-mail man · Squeezebox host"
        released="Released 12 Sep 2022 · 1:07:09 as a podcast"
        blurb="Michael Schmidt on Area, chain mail at Erickson Beamon, dresses for Cher, Tina Turner and Debbie Harry, the Palladium and Squeezebox at Don Hill's."
      />
    );
  },
});
