import { createFileRoute } from "@tanstack/react-router";
import { episodeHead } from "@/lib/seo";
import { EpisodePage } from "@/components/episode-page";
import { getEpisodeView } from "@/lib/episode-view.functions";

export const Route = createFileRoute("/episodes/s01e05")({
  staticData: { sitemap: true },
  // The reference count for the title loads with the episode data, not with every page (page weight, 16 Nov 2026).
  // The reference list and the guest's header parts come from the server (page weight, 28 Nov 2026).
  loader: () => getEpisodeView({ data: "s01e05" }),
  head: ({ loaderData }) => episodeHead("s01e05", loaderData?.references ?? 0),
  component: function EpisodeRoute() {
    return (
      <EpisodePage
        id="s01e05"
        view={Route.useLoaderData()!}
        title="Ernie Glam"
        subtitle="Original Club Kid and writer · Clara the Carefree Chicken · co-host of Peeew!"
        released="Released 27 Sep 2021 · 57:54 as a podcast"
        blurb="Ernie Glam on the Tunnel and Disco 2000, Clara the Carefree Chicken, Berlin the week the Wall fell, and his long friendship with Michael Alig."
      />
    );
  },
});
