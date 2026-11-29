import { createFileRoute } from "@tanstack/react-router";
import { episodeHead } from "@/lib/seo";
import { EpisodePage } from "@/components/episode-page";
import { getEpisodeView } from "@/lib/episode-view.functions";

export const Route = createFileRoute("/episodes/s03e09")({
  staticData: { sitemap: true },
  // The reference count for the title loads with the episode data, not with every page (page weight, 16 Nov 2026).
  // The reference list and the guest's header parts come from the server (page weight, 28 Nov 2026).
  loader: () => getEpisodeView({ data: "s03e09" }),
  head: ({ loaderData }) => episodeHead("s03e09", loaderData?.references ?? 0),
  component: function EpisodeRoute() {
    return (
      <EpisodePage
        id="s03e09"
        view={Route.useLoaderData()!}
        title="Cat Marnell"
        subtitle="Beauty editor, columnist and author of How to Murder Your Life · a 21st-century it girl of post-9/11 New York nightlife"
        released="Released 10 Aug 2023 · 57:45 as a podcast"
        blurb="Cat Marnell on post-9/11 clubs, Condé Nast beauty closets, xoJane, How to Murder Your Life and growing up on the Edie book."
      />
    );
  },
});
