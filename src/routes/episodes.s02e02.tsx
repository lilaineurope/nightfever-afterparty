import { createFileRoute } from "@tanstack/react-router";
import { episodeHead } from "@/lib/seo";
import { EpisodePage } from "@/components/episode-page";
import { getEpisodeView } from "@/lib/episode-view.functions";

export const Route = createFileRoute("/episodes/s02e02")({
  staticData: { sitemap: true },
  // The reference count for the title loads with the episode data, not with every page (page weight, 16 Nov 2026).
  // The reference list and the guest's header parts come from the server (page weight, 28 Nov 2026).
  loader: () => getEpisodeView({ data: "s02e02" }),
  head: ({ loaderData }) => episodeHead("s02e02", loaderData?.references ?? 0),
  component: function EpisodeRoute() {
    return (
      <EpisodePage
        id="s02e02"
        view={Route.useLoaderData()!}
        title="Jayne County"
        subtitle="Punk and glam rock pioneer · Warhol's Pork · Max's Kansas City · The Electric Chairs"
        released="Released 15 Aug 2022 · 1:09:43 as a podcast"
        blurb="Jayne County on wrecking in Atlanta, crash pads and Leee Black Childers' flat, Warhol's Pork, DJing at Max's, Stonewall, touring with the Police and the Bowie years."
      />
    );
  },
});
