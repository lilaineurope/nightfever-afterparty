import { createServerFn } from "@tanstack/react-start";

/** The Map page's pins and Bring us home list from the A–Z, worked out on the server (src/lib/map-page.server.ts,
 *  page weight 28 Nov 2026). */
export const getMapPage = createServerFn({ method: "GET" }).handler(async () =>
  (await import("./map-page.server")).mapPage(),
);

/** One pin's "In the episodes" lines, fetched when its box opens. */
export const getSpotLines = createServerFn({ method: "GET" })
  .inputValidator((key: unknown) => String(key))
  .handler(async ({ data }) => (await import("./map-page.server")).spotLines(data));
