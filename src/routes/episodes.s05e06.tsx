import { createFileRoute } from "@tanstack/react-router";
import { episodeHead } from "@/lib/seo";
import { EpisodePage } from "@/components/episode-page";
import { getEpisodeView } from "@/lib/episode-view.functions";

export const Route = createFileRoute("/episodes/s05e06")({
  staticData: { sitemap: true },
  // The reference count for the title loads with the episode data, not with every page (page weight, 16 Nov 2026).
  // The reference list and the guest's header parts come from the server (page weight, 28 Nov 2026).
  loader: () => getEpisodeView({ data: "s05e06" }),
  head: ({ loaderData }) => episodeHead("s05e06", loaderData?.references ?? 0),
  component: function EpisodeRoute() {
    return (
      <EpisodePage
        id="s05e06"
        view={Route.useLoaderData()!}
        title="Christopher Makos"
        subtitle="Photographer and artist · Andy Warhol's best friend and travelling companion"
        released="Released 23 Jul 2025 · 47:17 on WOW and as a podcast"
        blurb="Christopher Makos on Hollywood, Tennessee Williams's lost typewriter, Tony Perkins on the Riviera and ten years at Andy Warhol's side."
      />
    );
  },
});
