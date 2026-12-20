// Which A–Z cards are films and shows on the Library's Moving Images shelves (src/data/moving-images.ts). Kept apart and
// light so src/data/entities.ts can send every name link of a film or show straight to its one page,
// /library/moving-images/<slug> (Lisa, 20 Dec 2026: "one item/place/name/etc should only have one page and everything
// should be merged there and link there"), without a circular import.

/** Not a film or a show of its own: genres, channels, an advert, and Night Fever itself. */
export const NOT_SCREEN = new Set([
  "Film noir",
  "Women in prison films",
  "Energizer Bunny",
  "Channel J",
  "Style Network",
  "Night Fever S01E01 – Dianne Brill",
  "Night Fever S01E03 – Lisa Edelstein",
]);

type Card = { name: string; category: string; refs: { category?: string | undefined }[] };
const has = (e: Card, c: string) => e.category === c || e.refs.some((r) => r.category === c);

/** A film or a show with its own Moving Images page. */
export const isScreenEntity = (e: Card): boolean => (has(e, "Film") || has(e, "TV")) && !NOT_SCREEN.has(e.name);
