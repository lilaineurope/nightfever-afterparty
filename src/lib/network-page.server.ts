// Server side of /network (page weight, 28 Nov 2026): the Spotlight, Great Connectors, Most popular clubs and Best in
// fashion used to build every name from the whole A–Z in the browser (src/data/episode-connections.ts pulls in all 63
// episode lists). The page now gets only the numbers it draws with.
import {
  bestInFashion,
  episodeEntities,
  episodePeople,
  popularPlaces,
} from "@/data/episode-connections";
import type { NetworkPage } from "@/lib/network-page";

let cache: NetworkPage | undefined;

export function networkPage(): NetworkPage {
  if (cache) return cache;
  const slim = (p: { slug: string; name: string; episodeIds: string[]; mentions: number }) => ({
    slug: p.slug,
    name: p.name,
    episodeIds: p.episodeIds,
    mentions: p.mentions,
  });
  cache = {
    nodes: episodeEntities.map((p) => ({ ...slim(p), categories: p.categories })),
    connectors: episodePeople
      .filter((p) => p.episodeIds.length > 1)
      .sort((a, b) => b.episodeIds.length - a.episodeIds.length || b.mentions - a.mentions)
      .slice(0, 10)
      .map(slim),
    places: popularPlaces.map(slim),
    fashion: bestInFashion.map((f) => ({ ...slim(f), note: f.fashionNotes[0] })),
  };
  return cache;
}
