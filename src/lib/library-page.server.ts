// The Library page's shelves, worked out on the server (page weight, 28 Nov 2026): every category's items come from the
// whole A–Z (src/data/library-categories.ts), which used to download with the page (about 800 KB). The browser now gets
// the shelves themselves and the head's counts.
import { LIBRARY_CATEGORIES, type LibraryCategory } from "@/data/library-categories";
import { bookClub, type CollectionItem } from "@/data/collections";
import { coverArt } from "@/data/cover-art";
import { cardPath } from "@/lib/card-link";
import { abs } from "@/lib/seo";

export type LibraryPage = {
  cats: LibraryCategory[];
  books: number;
  press: number;
  art: number;
  total: number;
  /** The first 50 publications, for the page's ItemList. */
  first: { type: string; name: string; url: string }[];
};

let cached: LibraryPage | undefined;

export function libraryPage(): LibraryPage {
  if (cached) return cached;
  const books = bookClub.filter((b) => b.shelf === "books").length;
  cached = {
    // What each moment says loads when its box opens (libraryMoments below): it is half the shelves' weight.
    cats: LIBRARY_CATEGORIES.map((c) => ({
      ...c,
      items: c.items.map((it) => ({
        ...it,
        moments: it.moments.map((m) => ({ ...m, context: "" })),
      })),
    })),
    books,
    press: bookClub.length - books,
    art: coverArt.length,
    total: bookClub.length + coverArt.length,
    first: bookClub.slice(0, 50).map((b) => ({
      type:
        b.shelf === "books" || b.shelf === "diaries"
          ? "Book"
          : b.shelf === "columns"
            ? "Article"
            : "Periodical",
      name: b.name,
      url: abs(cardPath(b.slug)),
    })),
  };
  return cached;
}

/** A Library item's moments with what was said, for its box: by category key and the item's key (slug, or slug#picture
 *  for a Cover art piece - the same keys the Library page uses). */
export function libraryMoments(cat: string, key: string): CollectionItem["moments"] {
  const c = LIBRARY_CATEGORIES.find((x) => x.key === cat);
  const it = c?.items.find((i) => (i.art ? `${i.slug}#${i.art.src}` : i.slug) === key);
  return it?.moments ?? [];
}
