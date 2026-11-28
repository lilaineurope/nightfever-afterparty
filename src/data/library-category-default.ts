/**
 * The Library's first category - the one /library opens on without ?cat=. Kept in its own tiny file so the Library's
 * address check (validateSearch in src/routes/library.tsx, which runs on every page's first download) doesn't pull
 * in all four categories' shelves (clean-up, 28 Nov 2026). src/data/library-categories.ts checks it matches.
 */
export const DEFAULT_CATEGORY = "publications";
