import type { MemoriamLook } from "./memoriam";

/** "<first>'s looks" for the guests who are also designers (Lisa, 25 Dec 2026, Waltpaper: "he is also a designer so how do
 *  we handle it for the wardrobe styling"; she picked "A looks box on their page", for all six). It holds what they MADE,
 *  as the same LooksBox as Leigh Bowery's In memoriam page (src/components/looks-box.tsx): real photos only - their own or
 *  free ones, credited, shown whole, never drawn - each look with its year, story and source. The box shows on their
 *  AFTERPARTY page once a guest has a look; their own "Designer" tile is no longer shown on their own pages
 *  (guest-library.server.ts). The pieces dress the Wardrobe under Designer and Lookbooks only (src/data/closet.ts): what
 *  they WORE on the show stays under Guests & hosts. Keyed by the guest's slug; `first` is the name on the box. */
export const GUEST_LOOKS: Record<string, { first: string; looks: MemoriamLook[] }> = {
  "dianne-brill": { first: "Dianne", looks: [] },
  waltpaper: { first: "Walt", looks: [] }, // his own photos asked for 25 Dec 2026 (club years, Walt Cassidy Studio)
  "michael-schmidt": { first: "Michael", looks: [] },
  "patricia-field": { first: "Patricia", looks: [] },
  zaldy: { first: "Zaldy", looks: [] },
  "richie-rich": { first: "Richie", looks: [] },
};
