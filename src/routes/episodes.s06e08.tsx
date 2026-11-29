import { createFileRoute } from "@tanstack/react-router";
import { episodeHead } from "@/lib/seo";
import { EpisodePage } from "@/components/episode-page";
import { getEpisodeView } from "@/lib/episode-view.functions";

export const Route = createFileRoute("/episodes/s06e08")({
  staticData: { sitemap: true },
  // The reference count for the title loads with the episode data, not with every page (page weight, 16 Nov 2026).
  // The reference list and the guest's header parts come from the server (page weight, 28 Nov 2026).
  loader: () => getEpisodeView({ data: "s06e08" }),
  head: ({ loaderData }) => episodeHead("s06e08", loaderData?.references ?? 0),
  component: function EpisodeRoute() {
    return (
      <EpisodePage
        id="s06e08"
        view={Route.useLoaderData()!}
        title="William Norwich"
        subtitle="Society columnist · Vogue editor · novelist"
        released="Released 7 Oct 2026 · 1:01:07 as a podcast"
        blurb="William Norwich on the Daily News society columns, Suzy, Brooke Astor, the society women who raised money for AIDS, and the newspaper strike."
      />
    );
  },
});
