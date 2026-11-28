import { createServerFn } from "@tanstack/react-start";

/** Inside the Clubs' clubs and blocks, worked out on the server (src/lib/clubs-page.server.ts, page weight 28 Nov 2026). */
export const getClubsPage = createServerFn({ method: "GET" }).handler(async () => (await import("./clubs-page.server")).clubsPage());
