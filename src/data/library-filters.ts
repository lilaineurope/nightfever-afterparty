// The light half of src/data/library-categories.ts (page weight, 28 Nov 2026): the category type and the AFTERPARTY
// filters, without the items, so the Library page can use them on the lists the server sends.
import type { CollectionItem, Shelf } from "./collections-light";

export type LibraryCategory = {
  key: string;
  label: string;
  /** One line under the row, saying what the category holds. */
  blurb: string;
  shelves: Shelf[];
  items: CollectionItem[];
};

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
