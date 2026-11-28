import { createFileRoute } from "@tanstack/react-router";
import { episodeHead } from "@/lib/seo";
import { EpisodePage } from "@/components/episode-page";
import { getEpisodeView } from "@/lib/episode-view.functions";

export const Route = createFileRoute("/episodes/s04e04")({
  staticData: { sitemap: true },
  // The reference count for the title loads with the episode data, not with every page (page weight, 16 Nov 2026).
  // The reference list and the guest's header parts come from the server (page weight, 28 Nov 2026).
  loader: () => getEpisodeView({ data: "s04e04" }),
  head: ({ loaderData }) => episodeHead("s04e04", loaderData?.references ?? 0),
  component: function EpisodeRoute() {
    return (
      <EpisodePage
        id="s04e04"
        view={Route.useLoaderData()!}
        title="Zaldy"
        subtitle="Club Kid · model · RuPaul's Emmy-winning designer"
        released="Released 24 Jul 2024 · 1:04:50 as a podcast"
        blurb="Zaldy on bedsheet gowns as a boy, the Club Kids at the Tunnel, Miss Boy Bar, walking for Mugler and Gaultier, and decades of gowns for Ru."
      />
    );
  },
});
