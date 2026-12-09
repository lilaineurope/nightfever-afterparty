import { createServerFn } from "@tanstack/react-start";

/** One Cover art & posters page, worked out on the server (src/lib/art-page.server.ts), so the browser only gets this piece. */
export const getArtPage = createServerFn({ method: "GET" })
  .inputValidator((slug: unknown) => String(slug))
  .handler(async ({ data }) => {
    const v = (await import("./art-page.server")).artPageData(data);
    if (!v) return null;
    // Its own share picture when scripts/og-library.py has made one (SEO check, 8 Dec 2026).
    const { LIBRARY_SHARE_PICTURES } = await import("@/data/library-share-pictures");
    return { ...v, share: LIBRARY_SHARE_PICTURES.has(`art/${v.page}`) };
  });
