// Which A–Z address belongs to a guest with an AFTERPARTY - worked out from the guest list and the episode list alone,
// without the A–Z (clean-up, 28 Nov 2026). Name links (src/lib/card-link.ts) only need this, and reading it from
// src/data/entities.ts made every page with one name link download every episode's reference rows (about 3 MB).
// afterparty-of.test.ts checks it gives the same answer as entities.ts's afterpartyOf for every card.
import { episodes, episodeIdOf } from "./episodes";
import type { Ref } from "./entities";
import { guests } from "./guests";

/** A guest's other name with its own card (Tish Gervais = Brian Belovitch, Lisa 27 Nov 2026, "B2a"): it forwards to the
 *  guest's episode page like the guest's own card, is left out of the sitemap, and every link to it goes straight there. */
export const ALSO_GUEST: Record<string, EpisodeId> = { "tish-gervais": "s02e10" };

type EpisodeId = NonNullable<Ref["episode"]>;

const LIVE = new Set<string>(episodes.map((e) => e.id));
const BY_SLUG = new Map<string, EpisodeId>();
for (const g of guests) {
  const id = episodeIdOf(g.episode);
  if (id && LIVE.has(id) && !BY_SLUG.has(g.slug)) BY_SLUG.set(g.slug, id as EpisodeId);
}

/** The episode page an A–Z slug forwards to, if it is a guest's (or a guest's other name's) card. */
export const afterpartyForSlug = (slug: string): EpisodeId | undefined => ALSO_GUEST[slug] ?? BY_SLUG.get(slug);
