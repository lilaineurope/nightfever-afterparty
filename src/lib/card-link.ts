import { afterpartyForSlug } from "@/data/afterparty-of";
import { episodePath } from "@/data/episodes";
import SCREEN_SLUGS from "@/data/screen-slugs.json";

// A film or show has one page, its Moving Images page (Lisa, 20 Dec 2026). Its A–Z card forwards there with a 301, so name
// links go straight there - from this small list (scripts/screen-slugs.ts), not the whole A–Z (clean-up, 23 Dec 2026).
const SCREEN = new Set<string>(SCREEN_SLUGS);

/** Where a name links: a guest with an AFTERPARTY goes to their one page (the episode page), a film or show to its Moving
 *  Images page, everyone else to their A–Z card. Spread into a Link: <Link {...cardTo(slug)}>. */
export function cardTo(slug: string) {
  const ep = afterpartyForSlug(slug); // light lookup - not the whole A–Z (clean-up, 28 Nov 2026)
  if (ep) return { to: episodePath(ep) } as const;
  if (SCREEN.has(slug)) return { to: "/library/moving-images/$slug", params: { slug } } as const;
  return { to: "/explore/$slug", params: { slug } } as const;
}

/** The same as a plain path string (for search, JSON-LD and the sitemap). */
export function cardPath(slug: string): string {
  const ep = afterpartyForSlug(slug); // light lookup - not the whole A–Z (clean-up, 28 Nov 2026)
  if (ep) return episodePath(ep);
  return SCREEN.has(slug) ? `/library/moving-images/${slug}` : `/explore/${slug}`;
}
