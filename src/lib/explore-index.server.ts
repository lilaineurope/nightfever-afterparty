// Everything A–Z's list, worked out on the server (page weight, 28 Nov 2026): the whole A–Z (all 63 episode lists) used to
// download with the page (about 730 KB). The page now gets one small line per card; a sticker's box loads when it opens.
import { categoryMentions, entities, totalMentions } from "@/data/entities";
import { NO_PAGE } from "@/data/no-page";

/** A sticker: its card, name, kind, mentions, and whether it's a guest or has a fashion note. */
export type AzCard = { slug: string; name: string; category: string; m: number; guest?: true; fashion?: true };
export type ExploreIndex = { cards: AzCard[]; categoryMentions: Record<string, number> };

let cached: ExploreIndex | undefined;

export function exploreIndex(): ExploreIndex {
  if (cached) return cached;
  cached = {
    cards: entities.filter((e) => !NO_PAGE.has(e.slug)).map((e) => ({
      slug: e.slug,
      name: e.name,
      category: e.category,
      m: totalMentions(e),
      ...(e.guest ? { guest: true as const } : {}),
      ...(e.refs.some((r) => r.fashion) ? { fashion: true as const } : {}),
    })),
    categoryMentions,
  };
  return cached;
}
