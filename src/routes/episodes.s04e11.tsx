import { createFileRoute } from "@tanstack/react-router";
import { episodeHead } from "@/lib/seo";
import { EpisodePage } from "@/components/episode-page";
import { getEpisodeView } from "@/lib/episode-view.functions";

export const Route = createFileRoute("/episodes/s04e11")({
  staticData: { sitemap: true },
  // The reference count for the title loads with the episode data, not with every page (page weight, 16 Nov 2026).
  // The reference list and the guest's header parts come from the server (page weight, 28 Nov 2026).
  loader: () => getEpisodeView({ data: "s04e11" }),
  head: ({ loaderData }) => episodeHead("s04e11", loaderData?.references ?? 0),
  component: function EpisodeRoute() {
    return (
      <EpisodePage
        id="s04e11"
        view={Route.useLoaderData()!}
        title="Elyssa Maxx Goodman"
        subtitle="Drag historian and author of Glitter and Concrete · drag kings and queens from the 1800s, the Pansy Craze and Harlem's drag balls"
        released="Released 1 Jul 2024 · 1:06:10 as a podcast"
        blurb="Elyssa Maxx Goodman on Julian Eltinge, Bert Savoy, the Pansy Craze, Harlem's drag balls and the 1845 masquerade law."
      />
    );
  },
});
