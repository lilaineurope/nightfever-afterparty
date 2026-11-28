// Library categories (Lisa, 24 Nov 2026: "we should add a category cover art & posters to library", and Fashion & outfits the
// same day): the Library is a row of categories, each with its own shelves. Publications (books, magazines, newspapers,
// columns, diaries) is the first and the default - bookClub stays the publications list that A–Z, the stocktake, guest
// Libraries and item pages read. A new category (Bands, TV, Movies... on Lisa's idea list) is its own data file that makes
// CollectionItems with its shelf keys, plus ONE line below. The Library page (src/routes/library.tsx) shows the row, the
// chosen category's shelf chips and its EVERYTHING count, and keeps the choice in the address (/library?cat=<key>).
import { BOOK_SHELVES, bookClub, type CollectionItem, type Shelf } from "./collections";
import { ART_SHELVES, coverArt } from "./cover-art";
import { LIBRARY_FASHION_SHELVES, libraryFashion } from "./library-fashion";
import { SCREEN_SHELVES, movingImages } from "./moving-images";

export type LibraryCategory = {
  key: string;
  label: string;
  /** One line under the row, saying what the category holds. */
  blurb: string;
  shelves: Shelf[];
  items: CollectionItem[];
};

export const LIBRARY_CATEGORIES: LibraryCategory[] = [
  {
    key: "publications",
    label: "Publications",
    blurb: "Every book, magazine and column the guests drop. Tap a cover for every moment.",
    shelves: BOOK_SHELVES,
    items: bookClub,
  },
  {
    key: "art",
    label: "Cover art & posters",
    blurb:
      "The sleeves, posters, title cards and club flyers of everything the guests drop - each credited. Tap one for every moment.",
    shelves: ART_SHELVES,
    items: coverArt,
  },
  {
    key: "fashion",
    // Outfits and on-camera looks are off while they are in development (Lisa, 28 Nov 2026) - see LOOKS_SHOWN.
    label: "Fashion",
    blurb:
      "The designers, labels and shops the guests drop, and the rooms and moments of the episodes' mood boards. Tap one for every moment.",
    shelves: LIBRARY_FASHION_SHELVES,
    items: libraryFashion,
  },
  {
    key: "moving-images",
    label: "Moving Images",
    blurb:
      "Every film, documentary and TV show the guests drop - with its clip, its cast and its whole team. Tap one for every moment.",
    shelves: SCREEN_SHELVES,
    items: movingImages,
  },
];

export const DEFAULT_CATEGORY = LIBRARY_CATEGORIES[0]!.key;
export const categoryOf = (key: string | undefined): LibraryCategory =>
  LIBRARY_CATEGORIES.find((c) => c.key === key) ?? LIBRARY_CATEGORIES[0]!;
/** Every item in every category (the Library's head and share card count them all). */
export const libraryCount = (): number =>
  LIBRARY_CATEGORIES.reduce((n, c) => n + c.items.length, 0);

// AFTERPARTY filter (Lisa, 28 Nov 2026: "on library, do a setup where we can sort on afterparty only and select per
// episode"). Every item carries the moments it comes up in, each with its episode, so these read straight off them.
/** Dropped by a guest in an AFTERPARTY (not one of the "by" books that no guest has dropped yet). */
export const droppedInAfterparty = (it: CollectionItem): boolean => !it.by && it.moments.length > 0;
/** Dropped in this AFTERPARTY (episode id, e.g. "s06e04"). */
export const inEpisode = (it: CollectionItem, episodeId: string): boolean =>
  it.moments.some((m) => m.episodeId === episodeId);
/** When an item first comes up in this AFTERPARTY, in seconds (for "in the order they come up"). */
export const firstTimeIn = (it: CollectionItem, episodeId: string): number =>
  Math.min(
    ...it.moments
      .filter((m) => m.episodeId === episodeId)
      .map((m) => m.time.split(":").reduce((s, p) => s * 60 + (Number(p) || 0), 0)),
    Number.MAX_SAFE_INTEGER,
  );
