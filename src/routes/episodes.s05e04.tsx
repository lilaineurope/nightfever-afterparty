import { createFileRoute } from "@tanstack/react-router";
import { episodeHead } from "@/lib/seo";
import { EpisodePage } from "@/components/episode-page";
import { getEpisodeView } from "@/lib/episode-view.functions";

export const Route = createFileRoute("/episodes/s05e04")({
  staticData: { sitemap: true },
  // The reference count for the title loads with the episode data, not with every page (page weight, 16 Nov 2026).
  // The reference list and the guest's header parts come from the server (page weight, 28 Nov 2026).
  loader: () => getEpisodeView({ data: "s05e04" }),
  head: ({ loaderData }) => episodeHead("s05e04", loaderData?.references ?? 0),
  component: function EpisodeRoute() {
    return (
      <EpisodePage
        id="s05e04"
        view={Route.useLoaderData()!}
        title="Nick Egan"
        subtitle="Graphic designer and music-video director · The Tea Set · Bow Wow Wow, Duran Duran, INXS"
        released="Released 9 Jul 2025 · 1:02:49 as a podcast"
        blurb="Nick Egan on the Stray Cats and tattoos, art-school punk, Bow Wow Wow, Malcolm McLaren, his first MTV videos and covers for Duran Duran and INXS."
      />
    );
  },
});
