import { createServerFn } from "@tanstack/react-start";
import { REDESIGN_EPISODES, type Ap2View } from "@/lib/afterparty-v2";
import type { EpisodeView } from "@/lib/guest-about";

/** A redesigned AFTERPARTY page's data (src/lib/afterparty-v2.server.ts); references is the count for the page title. */
export type Ap2Page = { ap2: Ap2View; references: number };

/** What one AFTERPARTY page shows, worked out on the server (page weight 28 Nov 2026). Episodes in REDESIGN_EPISODES
 *  get the redesigned page's data (all six seasons live together, Lisa's "publish" 4 Dec 2026), the rest the old
 *  page's (src/lib/episode-view.server.ts). */
export const getEpisodeView = createServerFn({ method: "GET" })
  .inputValidator((id: unknown) => String(id))
  .handler(async ({ data }): Promise<EpisodeView | Ap2Page | null> => {
    if (REDESIGN_EPISODES.has(data)) {
      const ap2 = await (await import("./afterparty-v2.server")).afterpartyV2(data);
      if (ap2) return { ap2, references: ap2.references };
    }
    return (await import("./episode-view.server")).episodeView(data);
  });
