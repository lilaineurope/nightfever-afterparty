import { createServerFn } from "@tanstack/react-start";

/** What one AFTERPARTY page shows from the A–Z, worked out on the server (src/lib/episode-view.server.ts, page weight
 *  28 Nov 2026). */
export const getEpisodeView = createServerFn({ method: "GET" })
  .inputValidator((id: unknown) => String(id))
  .handler(async ({ data }) => (await import("./episode-view.server")).episodeView(data));
