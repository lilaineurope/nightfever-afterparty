import { createFileRoute } from "@tanstack/react-router";
import { episodeHead } from "@/lib/seo";
import { EpisodePage } from "@/components/episode-page";
import { getEpisodeView } from "@/lib/episode-view.functions";

export const Route = createFileRoute("/episodes/s04e03")({
  staticData: { sitemap: true },
  // The reference count for the title loads with the episode data, not with every page (page weight, 16 Nov 2026).
  // The reference list and the guest's header parts come from the server (page weight, 28 Nov 2026).
  loader: () => getEpisodeView({ data: "s04e03" }),
  head: ({ loaderData }) => episodeHead("s04e03", loaderData?.references ?? 0),
  component: function EpisodeRoute() {
    return (
      <EpisodePage
        id="s04e03"
        view={Route.useLoaderData()!}
        title="Bebe Buell"
        subtitle="Model, Playboy Playmate, singer and rock memoirist · Max's Kansas City · Rebel Heart · Rebel Soul"
        released="Released 17 Jul 2024 · 1:13:58 as a podcast"
        blurb="Bebe Buell on why she is not a groupie, Max's back room, tea with Dalí and Capote, Bowie, Iggy and Jimmy Page, her 21st birthday at John Lennon's, and Squeezebox."
      />
    );
  },
});
