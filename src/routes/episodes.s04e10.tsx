import { createFileRoute } from "@tanstack/react-router";
import { episodeHead } from "@/lib/seo";
import { EpisodePage } from "@/components/episode-page";
import { getEpisodeView } from "@/lib/episode-view.functions";

export const Route = createFileRoute("/episodes/s04e10")({
  staticData: { sitemap: true },
  // The reference count for the title loads with the episode data, not with every page (page weight, 16 Nov 2026).
  // The reference list and the guest's header parts come from the server (page weight, 28 Nov 2026).
  loader: () => getEpisodeView({ data: "s04e10" }),
  head: ({ loaderData }) => episodeHead("s04e10", loaderData?.references ?? 0),
  component: function EpisodeRoute() {
    return (
      <EpisodePage
        id="s04e10"
        view={Route.useLoaderData()!}
        title="Ann Magnuson"
        subtitle="Actress, performance artist and singer · Club 57 · Bongwater, Pulsallama"
        released="Released 4 Sep 2024 · 1:07:52 as a podcast"
        blurb="Ann Magnuson on running Club 57 under a Polish church on St. Mark's Place, New Wave Vaudeville with Klaus Nomi, her bands Pulsallama and Bongwater, and films from The Hunger to Desperately Seeking Susan."
      />
    );
  },
});
