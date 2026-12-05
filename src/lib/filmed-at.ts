import { entityFor } from "@/data/entities";
import { PERSON_PROFILES } from "@/data/person-profiles";

// Living people baseline, rule 5 (Lisa, 5 Dec 2026, Lahoma van Zandt: "a video says 'at the pyramid club' hence add pyramid
// club box to 'guest work' and add to pyramid club (or whatever page it refers to)"): a person page's video tagged with the
// places it was filmed at (`at` in person-profiles.ts) also plays on each of those places' pages - clubs, events, streets.

let INDEX: Map<string, { id: string; title: string }[]> | undefined;

/** The videos filmed at this page's place, from every person page that tags it, in page order. */
export function filmedAt(slug: string): { id: string; title: string }[] {
  if (!INDEX) {
    INDEX = new Map();
    for (const p of Object.values(PERSON_PROFILES))
      for (const v of p.videos ?? [])
        for (const place of v.at ?? []) {
          const s = entityFor(place)?.slug;
          if (!s) continue;
          const list = INDEX.get(s) ?? [];
          if (!list.some((x) => x.id === v.id)) list.push({ id: v.id, title: v.title });
          INDEX.set(s, list);
        }
  }
  return INDEX.get(slug) ?? [];
}
