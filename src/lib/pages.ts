// THE one list of the site's pages. The top menu, site search, the contact form's "What it's about" dropdown and the
// guestbook's "Favourite page" dropdown are all built from it, so a page added or renamed here shows up everywhere.
// src/data/pages.test.ts fails if a page route exists that isn't listed here.

/** The top menu, in order (Lisa, 27 Nov 2026: AFTERPARTY, Library, Clubs, Jukebox, Map, Timeline, A–Z, Guestbook). */
export const PAGES = [
  { to: "/episodes", label: "AFTERPARTY" }, // always upper case (Lisa)
  { to: "/library", label: "Library" }, // the Book Club, renamed and back on the menu (Lisa, 29 Oct 2026)
  { to: "/inside-the-clubs", label: "Clubs" }, // Inside the Clubs (Lisa, 30 Oct 2026)
  { to: "/jukebox", label: "Jukebox" },
  { to: "/map", label: "Map" }, // relaunched 22 Nov 2026 (paper look, free tiles)
  { to: "/timeline", label: "Timeline" },
  { to: "/explore", label: "A–Z" }, // back on the top menu (Lisa, 28 Oct 2026)
  { to: "/guestbook", label: "Guestbook" },
] as const;

/** The top menu on every page (Lisa, 4 Dec 2026: "top menu will only have afterparty and guestbook", first on Home, then
 *  "every other pages follow the home page menu update"): only these two (plus the search button, kept: Lisa 14:20), like the redesigned AFTERPARTY pages. PAGES
 *  still drives site search, the contact form and the guestbook dropdowns. */
export const TOP_MENU = PAGES.filter((p) => p.to === "/episodes" || p.to === "/guestbook");

/** Pages that exist but are not linked anywhere yet (Lisa, 22 Oct 2026: Wardrobe and Pub Quiz need more work).
 *  They stay reachable by URL, are left out of the menu, search, sitemap, home cards and both dropdowns
 *  (their routes say staticData.sitemap: false). Move them back into PAGES to relaunch them. */
export const UNLINKED_PAGES = [
  { to: "/wardrobe", label: "Wardrobe" },
  { to: "/quiz", label: "Pub Quiz" },
  { to: "/games", label: "Games" }, // ideas board (Lisa, 24 Oct 2026)
  { to: "/trail", label: "Follow the Names" }, // playable draft of the discovery game (Lisa, 24 Oct 2026)
] as const;

/** Pages outside the top menu (footer and elsewhere). */
export const OTHER_PAGES = [
  { to: "/network", label: "Network" }, // off the top menu until the mentor reset (Lisa, 27 Oct 2026) - still in search, sitemap and the home cards
  { to: "/guests", label: "Guests" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
  { to: "/under-the-hood", label: "Under the hood" },
  { to: "/hall-of-fame", label: "Hall of Fame" }, // the top 100, top 10 first (Lisa, 21 Nov 2026)
  { to: "/hall-of-fame-rules", label: "How the Hall of Fame works" }, // Lisa, 21 Nov 2026 - linked from the Hall of Fame and Under the hood
  { to: "/privacy", label: "Privacy Policy" },
  { to: "/terms", label: "Terms & Conditions" },
] as const;

export type SitePage = { to: string; label: string };

/** Full name for a page in dropdowns ("A–Z" reads "Everything A–Z"). */
const longLabel = (p: SitePage) => (p.label === "A–Z" ? "Everything A–Z" : p.label);

/** Every page a visitor can pick: Home, the menu pages, then the rest - each with its full name. */
export const ALL_PAGES: SitePage[] = [{ to: "/", label: "Home" }, ...PAGES, ...OTHER_PAGES].map((p) => ({ to: p.to, label: longLabel(p) }));

/** Contact form: "What it's about". Every page except Contact itself, plus the Map's "Bring us home" call and a catch-all. */
export const CONTACT_TOPICS: string[] = [
  ...ALL_PAGES.filter((p) => p.to !== "/contact").map((p) => p.label),
  "Bring us home",
  "Something else",
];

/** Guestbook: "Favourite page" - the pages fans enjoy (not the contact form or the legal pages). */
export const GUESTBOOK_PAGES: SitePage[] = ALL_PAGES.filter(
  (p) => !["/contact", "/privacy", "/terms", "/under-the-hood", "/hall-of-fame-rules", "/guestbook"].includes(p.to),
);

// Older guestbook entries may name an unlinked page - still show its name, just not as a choice.
// Renamed pages: older entries keep their old address and show the new name.
const RENAMED: Record<string, string> = { "/book-club": "/library", "/connections": "/network" };
export const guestbookPage = (to: string | null | undefined) => {
  const t = (to && RENAMED[to]) || to;
  return GUESTBOOK_PAGES.find((p) => p.to === t) ?? (UNLINKED_PAGES as readonly SitePage[]).find((p) => p.to === t);
};
