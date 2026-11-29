import { createFileRoute } from "@tanstack/react-router";
import { episodeHead } from "@/lib/seo";
import { EpisodePage } from "@/components/episode-page";
import { getEpisodeView } from "@/lib/episode-view.functions";

export const Route = createFileRoute("/episodes/s05e03")({
  staticData: { sitemap: true },
  // The reference count for the title loads with the episode data, not with every page (page weight, 16 Nov 2026).
  // The reference list and the guest's header parts come from the server (page weight, 28 Nov 2026).
  loader: () => getEpisodeView({ data: "s05e03" }),
  head: ({ loaderData }) => episodeHead("s05e03", loaderData?.references ?? 0),
  component: function EpisodeRoute() {
    return (
      <EpisodePage
        id="s05e03"
        view={Route.useLoaderData()!}
        title="Amanda Lepore"
        subtitle="Trans icon, model and singer · Club Kid · David LaChapelle's muse"
        released="Released 2 Jul 2025 · 1:06:45 as a podcast"
        blurb="Amanda Lepore on the New Jersey glitter-rock crowd, Cave Canem, the cage at Disco 2000, the Club Kids on Joan Rivers and David LaChapelle."
      />
    );
  },
});
