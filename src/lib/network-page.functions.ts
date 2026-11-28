import { createServerFn } from "@tanstack/react-start";

/** /network: the Spotlight's names and the three top lists (src/lib/network-page.server.ts, page weight 28 Nov 2026). */
export const getNetworkPage = createServerFn({ method: "GET" }).handler(async () =>
  (await import("./network-page.server")).networkPage(),
);
