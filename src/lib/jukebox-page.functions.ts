import { createServerFn } from "@tanstack/react-start";

/** The Jukebox's lists from the A–Z, worked out on the server (src/lib/jukebox-page.server.ts, page weight 28 Nov 2026). */
export const getJukeboxPage = createServerFn({ method: "GET" }).handler(async () =>
  (await import("./jukebox-page.server")).jukeboxPage(),
);
