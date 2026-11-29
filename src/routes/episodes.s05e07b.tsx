import { createFileRoute } from "@tanstack/react-router";
import { episodeHead } from "@/lib/seo";
import { EpisodePage } from "@/components/episode-page";
import { getEpisodeView } from "@/lib/episode-view.functions";

export const Route = createFileRoute("/episodes/s05e07b")({
  staticData: { sitemap: true },
  // The reference count for the title loads with the episode data, not with every page (page weight, 16 Nov 2026).
  // The reference list and the guest's header parts come from the server (page weight, 28 Nov 2026).
  loader: () => getEpisodeView({ data: "s05e07b" }),
  head: ({ loaderData }) => episodeHead("s05e07b", loaderData?.references ?? 0),
  component: function EpisodeRoute() {
    return (
      <EpisodePage
        id="s05e07b"
        view={Route.useLoaderData()!}
        title="Really Denise"
        subtitle="Original Tunnel kid and party hostess · on the invitations with Jenny Go-Getter · now Bainbridge Island's mailbox lady"
        released="Released 30 Jul 2025 · 1:05:14 as a podcast · Part B of two interviews, from 0:36:25"
        blurb="Really Denise on getting her name at the Tunnel, the petting zoo party with Jenny Go-Getter, the McDonald's outlaw party and Bainbridge Island's mailboxes"
      />
    );
  },
});