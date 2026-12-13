import { createServerFn } from "@tanstack/react-start";

/** The /guests page's box pictures, worked out on the server (src/lib/guests-page.server.ts). */
export const getGuestsPageFaces = createServerFn({ method: "GET" }).handler(async () => (await import("./guests-page.server")).guestsPageFaces());
