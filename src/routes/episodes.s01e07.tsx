import { createFileRoute } from "@tanstack/react-router";
import { episodeHead } from "@/lib/seo";
import { EpisodePage } from "@/components/episode-page";
import { getEpisodeView } from "@/lib/episode-view.functions";

export const Route = createFileRoute("/episodes/s01e07")({
  staticData: { sitemap: true },
  // The reference count for the title loads with the episode data, not with every page (page weight, 16 Nov 2026).
  // The reference list and the guest's header parts come from the server (page weight, 28 Nov 2026).
  loader: () => getEpisodeView({ data: "s01e07" }),
  head: ({ loaderData }) => episodeHead("s01e07", loaderData?.references ?? 0),
  component: function EpisodeRoute() {
    return (
      <EpisodePage
        id="s01e07"
        view={Route.useLoaderData()!}
        title="Rudolf Piper"
        subtitle="Club owner and promoter · Danceteria, the Tunnel, Mars · club designer in São Paulo"
        released="Released 11 Oct 2021 · 1:10:35 as a podcast"
        blurb="Rudolf Piper on a club under a Berlin bunker, Danceteria, Madonna's first shows, Keith Haring's floor and the Club Kids' basement at the Tunnel."
      />
    );
  },
});
