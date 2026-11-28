import { createServerFn } from "@tanstack/react-start";

/** Everything A–Z's stickers, worked out on the server (src/lib/explore-index.server.ts, page weight 28 Nov 2026). */
export const getExploreIndex = createServerFn({ method: "GET" }).handler(async () => (await import("./explore-index.server")).exploreIndex());
