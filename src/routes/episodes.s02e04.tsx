import { createFileRoute } from "@tanstack/react-router";
import { episodeHead } from "@/lib/seo";
import { EpisodePage } from "@/components/episode-page";
import { getEpisodeView } from "@/lib/episode-view.functions";

export const Route = createFileRoute("/episodes/s02e04")({
  staticData: { sitemap: true },
  // The reference count for the title loads with the episode data, not with every page (page weight, 16 Nov 2026).
  // The reference list and the guest's header parts come from the server (page weight, 28 Nov 2026).
  loader: () => getEpisodeView({ data: "s02e04" }),
  head: ({ loaderData }) => episodeHead("s02e04", loaderData?.references ?? 0),
  component: function EpisodeRoute() {
    return (
      <EpisodePage
        id="s02e04"
        view={Route.useLoaderData()!}
        title="Nikki Haskell"
        subtitle="Studio 54 regular · stockbroker · host of The Nikki Haskell Show"
        released="Released 29 Aug 2022 · 1:07:02 as a podcast"
        blurb="Nikki Haskell on The Daisy and Le Club, broker by day and dancing by night, Studio 54's opening night and The Nikki Haskell Show."
      />
    );
  },
});
