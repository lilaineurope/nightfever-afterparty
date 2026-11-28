import { createFileRoute } from "@tanstack/react-router";
import { episodeHead } from "@/lib/seo";
import { EpisodePage } from "@/components/episode-page";
import { getEpisodeView } from "@/lib/episode-view.functions";

export const Route = createFileRoute("/episodes/s05e09")({
  staticData: { sitemap: true },
  // The reference list and the guest's header parts come from the server (page weight, 28 Nov 2026).
  loader: () => getEpisodeView({ data: "s05e09" }),
  head: ({ loaderData }) => episodeHead("s05e09", loaderData?.references ?? 0),
  component: function EpisodeRoute() {
    return (
      <EpisodePage
        id="s05e09"
        view={Route.useLoaderData()!}
        title="Screamin' Rachael Cain"
        subtitle="The Queen of House"
        released="Released 13 Aug 2025 · 54:49 as a podcast"
        blurb="Screamin' Rachael Cain, the Queen of House, on singing 'Fantasy', Chicago's punk underground and Frankie Knuckles, how Trax got its name, the World and four TV shows at once - and her Club Kid years with Michael and Angel."
      />
    );
  },
});
