import { createServerFn } from "@tanstack/react-start";

/** /wardrobe: the pieces and the "Dress me for..." choices (src/lib/wardrobe-page.server.ts, page weight 28 Nov 2026). */
export const getWardrobePage = createServerFn({ method: "GET" }).handler(async () =>
  (await import("./wardrobe-page.server")).wardrobePage(),
);

/** The pieces one "Dress me for..." choice picks, fetched when it is picked. */
export const getWardrobePool = createServerFn({ method: "GET" })
  .inputValidator((d: unknown) => {
    const { mode, id } = (d ?? {}) as { mode?: unknown; id?: unknown };
    return { mode: String(mode), id: String(id) };
  })
  .handler(async ({ data }) =>
    (await import("./wardrobe-page.server")).wardrobePool(data.mode, data.id),
  );
