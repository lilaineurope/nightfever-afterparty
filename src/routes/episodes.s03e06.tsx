import { createFileRoute } from "@tanstack/react-router";
import { episodeHead } from "@/lib/seo";
import { EpisodePage } from "@/components/episode-page";
import { getEpisodeView } from "@/lib/episode-view.functions";

export const Route = createFileRoute("/episodes/s03e06")({
  staticData: { sitemap: true },
  // The reference count for the title loads with the episode data, not with every page (page weight, 16 Nov 2026).
  // The reference list and the guest's header parts come from the server (page weight, 28 Nov 2026).
  loader: () => getEpisodeView({ data: "s03e06" }),
  head: ({ loaderData }) => episodeHead("s03e06", loaderData?.references ?? 0),
  component: function EpisodeRoute() {
    return (
      <EpisodePage
        id="s03e06"
        view={Route.useLoaderData()!}
        title="Eric Goode"
        subtitle="Area co-founder · club, restaurant and hotel owner · Tiger King producer · tortoise conservationist"
        released="Released 20 Jul 2023 · 57:09 as a podcast"
        blurb="Eric Goode on the Mudd Club, the Club With No Name, Area's changing themes, the Maritime Hotel and a lifelong love of tortoises."
      />
    );
  },
});
