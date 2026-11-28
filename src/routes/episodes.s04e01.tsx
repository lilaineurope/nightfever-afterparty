import { createFileRoute } from "@tanstack/react-router";
import { episodeHead } from "@/lib/seo";
import { EpisodePage } from "@/components/episode-page";
import { getEpisodeView } from "@/lib/episode-view.functions";

export const Route = createFileRoute("/episodes/s04e01")({
  staticData: { sitemap: true },
  // The reference count for the title loads with the episode data, not with every page (page weight, 16 Nov 2026).
  // The reference list and the guest's header parts come from the server (page weight, 28 Nov 2026).
  loader: () => getEpisodeView({ data: "s04e01" }),
  head: ({ loaderData }) => episodeHead("s04e01", loaderData?.references ?? 0),
  component: function EpisodeRoute() {
    return (
      <EpisodePage
        id="s04e01"
        view={Route.useLoaderData()!}
        title="Daphne Guinness"
        subtitle="Style icon, couture collector and singer · Isabella Blow, Alexander McQueen, summers with Dalí and records with Tony Visconti"
        released="Released 3 Jul 2024 · 1:04:35 as a podcast"
        blurb="Daphne Guinness on an Irish Guinness childhood, summers with Dalí in Cadaqués, Isabella Blow and McQueen, couture as philosophy and making records with Tony Visconti."
      />
    );
  },
});
