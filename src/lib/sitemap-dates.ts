// The "last changed" date (lastmod) of every page in /sitemap.xml (SEO check, 8 Dec 2026). Before, only the 64 AFTERPARTY
// pages, / and /episodes had one, and it was the day each AFTERPARTY first went up (S6E1: 10 Oct) - so Google had no
// reason to come back to the 2,565 pages without a date, or to the guest pages redesigned on 4 Dec. Google said "Discovered
// - currently not indexed" for 382 pages, 12 of them AFTERPARTY pages.
//
// The site has no per-page edit history at run time, so each KIND of page carries the last day a change reached every page
// of that kind. BUMP THE DATE when a change shows on every page of a kind (a new box, a layout, titles or descriptions);
// a page's own later date (an AFTERPARTY going up) wins. Never a day still to come: sitemapLastmod() caps at today.

export type PageKind = "episode" | "card" | "library" | "page";

export const KIND_CHANGED: Record<PageKind, string> = {
  // Nights out box and clubs column (PRs #388-#391) and the SEO check's descriptions, 8 Dec 2026.
  episode: "2026-12-08",
  // Stage-name cards, room links and "Also on the show" (PR #392) and club/In memoriam descriptions, 8 Dec 2026.
  card: "2026-12-08",
  // Thin and doubled Library pages (17 Dec 2026): film posters folded into their Moving Images pages, club pieces with
  // their own text, guest Libraries one tile per club, designer facts.
  library: "2026-12-17",
  // Random night out at the bottom of every page (PR #336), 5 Dec 2026.
  page: "2026-12-05",
};

export function pageKind(path: string): PageKind {
  if (/^\/episodes\/[^/]+$/.test(path)) return "episode";
  if (/^\/explore\/[^/]+$/.test(path)) return "card";
  if (/^\/(library|issues)\/.+/.test(path)) return "library";
  return "page";
}

/** The page's lastmod: the newer of its kind's date and its own date (YYYY-MM-DD), never after `today`. */
export function sitemapLastmod(path: string, own?: string, today = new Date().toISOString().slice(0, 10)): string {
  const dates = [KIND_CHANGED[pageKind(path)], own].filter((d): d is string => !!d && d <= today);
  return dates.sort().at(-1) ?? today;
}
