import { createServerFn } from "@tanstack/react-start";

/** One A–Z entity's box, fetched when it opens (src/lib/entity-box.server.ts, page weight 28 Nov 2026). */
export const getEntityBox = createServerFn({ method: "GET" })
  .inputValidator((key: unknown) => String(key))
  .handler(async ({ data }) => (await import("./entity-box.server")).entityBox(data));
