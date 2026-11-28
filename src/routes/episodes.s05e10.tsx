import { createFileRoute } from "@tanstack/react-router";
import { episodeHead } from "@/lib/seo";
import { EpisodePage } from "@/components/episode-page";
import { getEpisodeView } from "@/lib/episode-view.functions";

export const Route = createFileRoute("/episodes/s05e10")({
  staticData: { sitemap: true },
  // The reference count for the title loads with the episode data, not with every page (page weight, 16 Nov 2026).
  // The reference list and the guest's header parts come from the server (page weight, 28 Nov 2026).
  loader: () => getEpisodeView({ data: "s05e10" }),
  head: ({ loaderData }) => episodeHead("s05e10", loaderData?.references ?? 0),
  component: function EpisodeRoute() {
    return (
      <EpisodePage
        id="s05e10"
        view={Route.useLoaderData()!}
        title="Tish & Snooky"
        subtitle="The sisters behind Manic Panic · Blondie's first backing singers · the Sic F*cks"
        released="Released 20 Aug 2025 · 52:15 as a podcast"
        blurb="Tish & Snooky on singing in the first Blondie, opening Manic Panic on St. Marks Place in 1977, the Sic F*cks and the night the Mudd Club opened."
      />
    );
  },
});
