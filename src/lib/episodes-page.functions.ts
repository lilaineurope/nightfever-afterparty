import { createServerFn } from "@tanstack/react-start";

/** The AFTERPARTY list's totals and order, worked out on the server (src/lib/episodes-page.server.ts, page weight
 *  28 Nov 2026). */
export const getEpisodesPage = createServerFn({ method: "GET" }).handler(async () => (await import("./episodes-page.server")).episodesPage());
