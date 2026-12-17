import type { FashionItem } from "./library-fashion";

// The light half of src/data/collections.ts (page weight, 28 Nov 2026): the Library's and Jukebox's types, shelf names
// and playlist link, without the A–Z, so a page whose items come from the server can use them.
export type Shelf = { key: string; label: string };

export type CollectionItem = {
  slug: string;
  name: string;
  shelf: string;
  link: string;
  mentions: number;
  moments: { episodeId: string; code: string; guest: string; time: string; context: string }[];
  /** Spotify URI (spotify:track:… / album / artist) for the Jukebox player, when one exists */
  spotify?: string | undefined;
  /** A book no guest has dropped yet, by someone on the site (src/data/written-by.ts): its cover says "by <name>". */
  by?: { slug: string; name: string } | undefined;
  /** Cover art & posters shelf (src/data/cover-art.ts): the picture, what it is, its credit and who designed it. */
  art?: ArtPiece | undefined;
  /** A film or show with its own Moving Images page (set by src/data/moving-images.ts), so a page can tell without the A–Z. */
  screen?: true | undefined;
};

/** A picture on a picture shelf (Cover art & posters): what it is ("Sleeve", "Poster", a club's flyer...), its credit, and who
 *  designed it when the sleeve's or poster's own credits name them. */
export type ArtPiece = {
  src: string;
  piece: string;
  credit: string;
  href?: string | undefined;
  designers: string[];
  /** Its own page: /library/art/<page> (Lisa, 24 Nov 2026). */
  page: string;
  /** A film poster or TV title card whose film or show has its own Moving Images page: that page is the piece's page too
   *  (Lisa, 17 Dec 2026, "Fix the pages Google skipped?" -> "Yes, both steps"). /library/art/<page> forwards there (301),
   *  stays out of the sitemap, and every tile links to /library/moving-images/<screen>. */
  screen?: string | undefined;
  alt?: string | undefined;
  w?: number | undefined;
  h?: number | undefined;
};

// ---------- Library (was the Book Club) ----------
export const BOOK_SHELVES: Shelf[] = [
  { key: "books", label: "Books" },
  { key: "magazines", label: "Magazines" },
  { key: "newspapers", label: "Newspapers" },
  { key: "columns", label: "Columns & articles" },
  { key: "diaries", label: "Diaries" },
];

/** Lisa's public Spotify playlist with every playable Jukebox entry (artists and albums as their best-known song), most mentioned first. */
export const SPOTIFY_PLAYLIST_URL = "https://open.spotify.com/playlist/4RGIXkJLnDLZvSIagpUU3p";

const SCREEN_SHELF_KEYS = new Set(["movies", "documentaries", "tv-shows", "music-videos"]);
/** True for a card on a Moving Images shelf with its own page - the light twin of moving-images.ts isScreenItem. */
export const isScreenItem = (it: CollectionItem): boolean =>
  SCREEN_SHELF_KEYS.has(it.shelf) && it.screen === true;
/** A Fashion item (src/data/library-fashion.ts) carries its fashion note. */
export const isFashionItem = (it: CollectionItem): it is FashionItem => "fashion" in it;
/** Outfits and on-camera looks are still in development (Lisa, 28 Nov 2026): true brings them and the look pages back. */
export const LOOKS_SHOWN = false;
