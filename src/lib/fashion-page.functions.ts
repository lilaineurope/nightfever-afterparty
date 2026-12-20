import { createServerFn } from "@tanstack/react-start";

/** Where a designer's, label's or shop's old Library address goes: its one page, the A–Z card or its AFTERPARTY
 *  (Lisa, 20 Dec 2026, see fashionPathOf in src/lib/fashion-page.server.ts). Null when the shelf has no such name. */
export const getFashionPath = createServerFn({ method: "GET" })
  .inputValidator((v: unknown) => {
    const { kind, slug } = (v ?? {}) as { kind?: unknown; slug?: unknown };
    return { kind: kind === "shop" ? ("shop" as const) : ("designer" as const), slug: String(slug ?? "") };
  })
  .handler(async ({ data }) => (await import("./fashion-page.server")).fashionPathOf(data.kind, data.slug));
