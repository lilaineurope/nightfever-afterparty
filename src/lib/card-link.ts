import { afterpartyForSlug } from "@/data/afterparty-of";
import { episodePath } from "@/data/episodes";

/** Where a name links: a guest with an AFTERPARTY goes to their one page (the episode page), everyone else to
 *  their A–Z card. Spread into a Link: <Link {...cardTo(slug)}>. */
export function cardTo(slug: string) {
  const ep = afterpartyForSlug(slug); // light lookup - not the whole A–Z (clean-up, 28 Nov 2026)
  if (ep) return { to: episodePath(ep) } as const;
  return { to: "/explore/$slug", params: { slug } } as const;
}

/** The same as a plain path string (for search, JSON-LD and the sitemap). */
export function cardPath(slug: string): string {
  const ep = afterpartyForSlug(slug); // light lookup - not the whole A–Z (clean-up, 28 Nov 2026)
  return ep ? episodePath(ep) : `/explore/${slug}`;
}
