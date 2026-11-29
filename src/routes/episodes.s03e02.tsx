import { createFileRoute } from "@tanstack/react-router";
import { episodeHead } from "@/lib/seo";
import { EpisodePage } from "@/components/episode-page";
import { getEpisodeView } from "@/lib/episode-view.functions";

export const Route = createFileRoute("/episodes/s03e02")({
  staticData: { sitemap: true },
  // The reference count for the title loads with the episode data, not with every page (page weight, 16 Nov 2026).
  // The reference list and the guest's header parts come from the server (page weight, 28 Nov 2026).
  loader: () => getEpisodeView({ data: "s03e02" }),
  head: ({ loaderData }) => episodeHead("s03e02", loaderData?.references ?? 0),
  component: function EpisodeRoute() {
    return (
      <EpisodePage
        id="s03e02"
        view={Route.useLoaderData()!}
        title="Martha Wash"
        subtitle="Singer, songwriter and dance-music voice · The Weather Girls · Black Box · Carry On"
        released="Released 22 Jun 2023 · 49:06 as a podcast"
        blurb="Martha Wash on singing for Sylvester, nearly turning down It's Raining Men, hearing her voice in Black Box's video, and the lawsuits that put singers' names on records."
      />
    );
  },
});
