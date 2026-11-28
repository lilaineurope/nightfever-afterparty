import { createServerFn } from "@tanstack/react-start";

/** The Timeline's moments and chips, worked out on the server (src/lib/timeline-page.server.ts, page weight 28 Nov 2026). */
export const getTimelinePage = createServerFn({ method: "GET" }).handler(async () => (await import("./timeline-page.server")).timelinePage());
