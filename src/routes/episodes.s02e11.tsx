import { createFileRoute } from "@tanstack/react-router";
import { episodeHead } from "@/lib/seo";
import { EpisodePage } from "@/components/episode-page";
import { getEpisodeView } from "@/lib/episode-view.functions";

export const Route = createFileRoute("/episodes/s02e11")({
  staticData: { sitemap: true },
  // The reference count for the title loads with the episode data, not with every page (page weight, 16 Nov 2026).
  // The reference list and the guest's header parts come from the server (page weight, 28 Nov 2026).
  loader: () => getEpisodeView({ data: "s02e11" }),
  head: ({ loaderData }) => episodeHead("s02e11", loaderData?.references ?? 0),
  component: function EpisodeRoute() {
    return (
      <EpisodePage
        id="s02e11"
        view={Route.useLoaderData()!}
        title="Richard Boch"
        subtitle="Mudd Club doorman · artist and author of The Mudd Club"
        released="Released 17 Oct 2022 · 1:05:09 as a podcast"
        blurb="Richard Boch on bartending at the Ballroom, the Mudd Club at 77 White Street, Steve Mass on the door, Anita Sarko in the DJ booth, and writing The Mudd Club."
      />
    );
  },
});
