import { createFileRoute } from "@tanstack/react-router";
import { episodeHead } from "@/lib/seo";
import { EpisodePage } from "@/components/episode-page";
import { getEpisodeView } from "@/lib/episode-view.functions";

export const Route = createFileRoute("/episodes/s04e02")({
  staticData: { sitemap: true },
  // The reference count for the title loads with the episode data, not with every page (page weight, 16 Nov 2026).
  // The reference list and the guest's header parts come from the server (page weight, 28 Nov 2026).
  loader: () => getEpisodeView({ data: "s04e02" }),
  head: ({ loaderData }) => episodeHead("s04e02", loaderData?.references ?? 0),
  component: function EpisodeRoute() {
    return (
      <EpisodePage
        id="s04e02"
        view={Route.useLoaderData()!}
        title="Mickey Boardman"
        subtitle="Paper's Mr. Mickey · editor, columnist and creative director of the new Playgirl"
        released="Released 10 Jul 2024 · 1:11:55 as a podcast"
        blurb="Mickey Boardman on going from Parsons drop-out to Paper's Mr. Mickey, Wigstock, Michael Musto's bad movie club, Break the Internet with Kim Kardashian and getting sober."
      />
    );
  },
});
