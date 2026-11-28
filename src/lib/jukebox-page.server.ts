// The Jukebox page's data, worked out on the server (page weight, 28 Nov 2026): the songs and the Library's publications
// come from the whole A–Z (src/data/collections.ts), which used to download with the page (about 800 KB). The browser now
// gets the lists themselves, each AFTERPARTY's box totals and the card of every name in the YouTube playlists.
import { bookClub, jukebox, type CollectionItem } from "@/data/collections";
import { episodes } from "@/data/episodes";
import { episodeStats } from "@/data/episode-stats";
import { entityFor } from "@/data/entities";
import type { Clip } from "@/components/jukebox-machine";

export type JukeboxPage = {
  items: CollectionItem[];
  books: CollectionItem[];
  /** Box totals per AFTERPARTY (references + mentions), for the episode buttons. */
  stats: Record<string, { references: number; mentions: number }>;
  /** The card slug of every name in the AFTERPARTY YouTube playlists (src/data/episode-videos), null when it has none. */
  clipSlugs: Record<string, string | null>;
};

const clipFiles = import.meta.glob<{ default: Clip[] }>("../data/episode-videos/*.json", {
  eager: true,
});

let cached: JukeboxPage | undefined;

export function jukeboxPage(): JukeboxPage {
  if (cached) return cached;
  const stats: JukeboxPage["stats"] = {};
  for (const e of episodes) {
    const s = episodeStats(e.id);
    stats[e.id] = { references: s.references, mentions: s.mentions };
  }
  const clipSlugs: Record<string, string | null> = {};
  for (const f of Object.values(clipFiles))
    for (const c of f.default)
      if (!(c.name in clipSlugs)) clipSlugs[c.name] = entityFor(c.name)?.slug ?? null;
  cached = { items: jukebox, books: bookClub, stats, clipSlugs };
  return cached;
}
