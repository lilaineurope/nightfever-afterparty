import { createFileRoute } from "@tanstack/react-router";
import { episodeHead } from "@/lib/seo";
import { EpisodePage } from "@/components/episode-page";
import { getEpisodeView } from "@/lib/episode-view.functions";

export const Route = createFileRoute("/episodes/s03e07")({
  staticData: { sitemap: true },
  // The reference count for the title loads with the episode data, not with every page (page weight, 16 Nov 2026).
  // The reference list and the guest's header parts come from the server (page weight, 28 Nov 2026).
  loader: () => getEpisodeView({ data: "s03e07" }),
  head: ({ loaderData }) => episodeHead("s03e07", loaderData?.references ?? 0),
  component: function EpisodeRoute() {
    return (
      <EpisodePage
        id="s03e07"
        view={Route.useLoaderData()!}
        title="Domonique Echeverria"
        subtitle="Designer, party host, healer and public speaker · a San Francisco drag child who hosted New York in the twenty-tens, founder of Universal Mother"
        released="Released 28 Jul 2023 · 44:20 as a podcast"
        blurb="Domonique Echeverria on San Francisco's drag mothers, hosting New York in the twenty-tens, surviving and healing, and her site Universal Mother."
      />
    );
  },
});
