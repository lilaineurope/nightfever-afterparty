import { createFileRoute } from "@tanstack/react-router";
import { episodeHead } from "@/lib/seo";
import { EpisodePage } from "@/components/episode-page";
import { getEpisodeView } from "@/lib/episode-view.functions";

export const Route = createFileRoute("/episodes/s06e02")({
  staticData: { sitemap: true },
  // The reference count for the title loads with the episode data, not with every page (page weight, 16 Nov 2026).
  // The reference list and the guest's header parts come from the server (page weight, 28 Nov 2026).
  loader: () => getEpisodeView({ data: "s06e02" }),
  head: ({ loaderData }) => episodeHead("s06e02", loaderData?.references ?? 0),
  component: function EpisodeRoute() {
    return (
      <EpisodePage
        id="s06e02"
        view={Route.useLoaderData()!}
        title="Christina Visca"
        subtitle="Sound Factory co-founder with Junior Vasquez · Door legend · Peter Gatien protégée · Host of Birdcage"
        released="Released 26 Aug 2026 · 54:12 as a podcast"
        blurb="Christina Visca on the Limelight's Library, the Palladium door, Bassline and the Sound Factory with Junior Vasquez, Grace Jones's Halloween '89 and managing Club USA."
      />
    );
  },
});
