// The A–Z's categories, light enough for any page (page weight, 28 Nov 2026); src/data/entities.ts re-exports them.
export const CATEGORIES = [
  "Person", "Music", "Organisation", "Mood", "Club", "Location", "Book", "Diary", "Event",
  "Publication", "Podcast", "TV", "Film", "Fashion",
] as const;

export const isPlace = (category: string) => category === "Club" || category === "Location";

/** The Timeline's decades (src/data/scene.ts re-exports them). */
export const decades = ["1960s", "1970s", "1980s", "1990s", "2000s", "2010s", "2020s"] as const;
