import { createFileRoute } from "@tanstack/react-router";
import { episodeHead } from "@/lib/seo";
import { EpisodePage } from "@/components/episode-page";
import { getEpisodeView } from "@/lib/episode-view.functions";

export const Route = createFileRoute("/episodes/s04e07")({
  staticData: { sitemap: true },
  // The reference count for the title loads with the episode data, not with every page (page weight, 16 Nov 2026).
  // The reference list and the guest's header parts come from the server (page weight, 28 Nov 2026).
  loader: () => getEpisodeView({ data: "s04e07" }),
  head: ({ loaderData }) => episodeHead("s04e07", loaderData?.references ?? 0),
  component: function EpisodeRoute() {
    return (
      <EpisodePage
        id="s04e07"
        view={Route.useLoaderData()!}
        title="Trey Speegle"
        subtitle="Artist and art director behind 80s Polaroids · Straight to Hell and Bad Boy party promoter · co-editor of the WOW Report"
        released="Released 14 Aug 2024 · 1:03:04 as a podcast"
        blurb="Trey Speegle on his 80s Polaroids, Straight to Hell at the Pyramid, Bad Boy nights at Danceteria, Keith Haring, Quentin Crisp and the Andy Warhol memorial poster."
      />
    );
  },
});
