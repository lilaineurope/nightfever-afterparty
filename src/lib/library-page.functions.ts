import { createServerFn } from "@tanstack/react-start";

/** The Library's shelves from the A–Z, worked out on the server (src/lib/library-page.server.ts, page weight 28 Nov 2026). */
export const getLibraryPage = createServerFn({ method: "GET" }).handler(async () =>
  (await import("./library-page.server")).libraryPage(),
);

/** One Library item's moments with what was said, fetched when its box opens. */
export const getLibraryMoments = createServerFn({ method: "GET" })
  .inputValidator((d: unknown) => {
    const { cat, key } = (d ?? {}) as { cat?: unknown; key?: unknown };
    return { cat: String(cat), key: String(key) };
  })
  .handler(async ({ data }) =>
    (await import("./library-page.server")).libraryMoments(data.cat, data.key),
  );
