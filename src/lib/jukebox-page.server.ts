// The Jukebox page's data, worked out on the server (page weight, 28 Nov 2026): the songs and the Library's publications
// come from the whole A–Z (src/data/collections.ts), which used to download with the page (about 800 KB). The browser now
// gets the lists themselves, each AFTERPARTY's box totals and the card of every name in the YouTube playlists.
import { bookClub, jukebox, type CollectionItem } from "@/data/collections";
import { episodes } from "@/data/episodes";
import { episodeStats } from "@/data/episode-stats";
import { entityFor } from "@/data/entities";
import { coverFor } from "@/data/library-covers";
import { songSleeve, sleeveFor } from "@/data/song-sleeves";
import { CLUB_NIGHTS } from "@/data/club-nights";
import { clipSong } from "@/lib/clip-song";
import type { Clip } from "@/components/jukebox-machine";

export type JukeboxPage = {
  items: CollectionItem[];
  books: CollectionItem[];
  /** Box totals per AFTERPARTY (references + mentions), for the episode buttons. */
  stats: Record<string, { references: number; mentions: number }>;
  /** The card slug of every name in the AFTERPARTY YouTube playlists (src/data/episode-videos), null when it has none. */
  clipSlugs: Record<string, string | null>;
  /** The real sleeve, poster or title card by name (songs by their A–Z name, clips by the name in the playlist), for the
   *  LP covers and 35mm frames (Lisa, 4 Dec 2026). Names with no real picture are left out. */
  covers: Record<string, string>;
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
  const covers: Record<string, string> = {};
  const pic = (name: string) => {
    const c = coverFor(name);
    return c && c.kind === "book" && !/^Logo/i.test(c.credit) ? c.src : undefined;
  };
  for (const it of jukebox) {
    const src = pic(it.name) ?? sleeveFor(it.name)?.src;
    if (src) covers[it.name] = src;
  }
  for (const f of Object.values(clipFiles))
    for (const c of f.default) {
      if (c.cat === "Film" || c.cat === "TV") {
        const src = pic(c.name) ?? pic(entityFor(c.name)?.name ?? "");
        if (src) covers[c.name] = src;
      } else if (c.cat === "Music" || c.cat === "Person") {
        // A musician's video: the sleeve of the song it plays.
        const s = clipSong(c.title);
        const src = s ? (pic(`${s.artist} – '${s.title}'`) ?? songSleeve(s.artist, s.title)?.src) : undefined;
        if (src) covers[`clip:${c.id}`] = src;
      }
    }
  for (const n of CLUB_NIGHTS)
    for (const s of n.songs) {
      const key = `${s.artist} – '${s.title}'`;
      const t = s.title.replace(/\s*\((12"|7"|single|album version)\)\s*$/i, "");
      const src = pic(`${s.artist} – '${t}'`) ?? pic(`'${t}' – ${s.artist}`) ?? songSleeve(s.artist, t)?.src;
      if (src) covers[key] = src;
    }
  cached = { items: jukebox, books: bookClub, stats, clipSlugs, covers };
  return cached;
}
