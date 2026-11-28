import { createFileRoute } from "@tanstack/react-router";
import { episodeHead } from "@/lib/seo";
import { EpisodePage } from "@/components/episode-page";
import { getEpisodeView } from "@/lib/episode-view.functions";

export const Route = createFileRoute("/episodes/s06e03")({
  staticData: { sitemap: true },
  // The reference count for the title loads with the episode data, not with every page (page weight, 16 Nov 2026).
  // The reference list and the guest's header parts come from the server (page weight, 28 Nov 2026).
  loader: () => getEpisodeView({ data: "s06e03" }),
  head: ({ loaderData }) => episodeHead("s06e03", loaderData?.references ?? 0),
  component: function EpisodeRoute() {
    return (
      <EpisodePage
        id="s06e03"
        view={Route.useLoaderData()!}
        title="Chi Chi Valenti & Johnny Dynell"
        subtitle="Poet, journalist and door legend · DJ, record producer and promoter · Jackie 60, Click + Drag, Mother"
        released="Released 2 Sep 2026 · 1:02:00 as a podcast"
        blurb="Chi Chi Valenti and Johnny Dynell on meeting at the Mudd Club door, Club 57 versus Mudd Club, voguers at the Tunnel and Jackie 60."
      />
    );
  },
});
