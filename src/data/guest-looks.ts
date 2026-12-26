import type { MemoriamLook } from "./memoriam";

/** "<first>'s looks" for the guests who are also designers (Lisa, 25 Dec 2026, Waltpaper: "he is also a designer so how do
 *  we handle it for the wardrobe styling"; she picked "A looks box on their page", for all six). It holds what they MADE,
 *  as the same LooksBox as Leigh Bowery's In memoriam page (src/components/looks-box.tsx): real photos only - their own or
 *  free ones, credited, shown whole, never drawn - each look with its year, story and source. The box shows on their
 *  AFTERPARTY page once a guest has a look; their own "Designer" tile is no longer shown on their own pages
 *  (guest-library.server.ts). The pieces dress the Wardrobe under Designer and Lookbooks only (src/data/closet.ts): what
 *  they WORE on the show stays under Guests & hosts. Keyed by the guest's slug; `first` is the name on the box. */
/** `worn` (Lisa, 26 Dec 2026, Ernie Glam: "add all the pictures to a look for the library side"): what the guest WORE, in
 *  their own photos - so the pieces hang under Guests & hosts in the Wardrobe and nobody is named as the maker. The same box
 *  also stands on the guest's own Library page (/library/<slug>). */
export type GuestLooks = { first: string; looks: MemoriamLook[]; worn?: true };

// The photos Ernie sent with permission on 26 Dec 2026; who and where as told in that email, the year from the photo itself.
const ERNIE_CREDIT = "courtesy of Ernie Glam. I reached out to Ernie and got permission to show it here";
const ERNIE_SOURCE = "Ernie Glam's email to the AFTERPARTY, 26 December 2026";

export const GUEST_LOOKS: Record<string, GuestLooks> = {
  "ernie-glam": {
    first: "Ernie",
    worn: true,
    looks: [
      {
        year: "2022",
        name: "The green jacket and the green nose",
        where: "Susanne Bartsch's On Top party, New York",
        text: "A black hat with a white flower, a green cone nose held on with black straps, blue lips and a knitted green jacket over a shirt splashed with pink. Ernie wore it to one of Susanne Bartsch's On Top parties. It is the photo on Ernie's AFTERPARTY polaroid.",
        source: ERNIE_SOURCE,
        pieces: [
          { slot: "head", label: "Black hat with a white flower", hex: "#262824" },
          { slot: "extra", label: "Green cone nose on black straps", hex: "#0fa360" },
          { slot: "top", label: "Knitted green jacket", hex: "#44a169" },
          { slot: "top", label: "White shirt splashed with pink", hex: "#fb91a8" },
          { slot: "extra", label: "Green and striped knitted tie", hex: "#889b26" },
          { slot: "bottom", label: "Green trousers", hex: "#024b10" },
        ],
        picture: { file: "ernie-glam-look-green-jacket-on-top.webp", credit: ERNIE_CREDIT, alt: "Ernie Glam in a black hat, a green cone nose and a green knitted jacket at Susanne Bartsch's On Top party", focus: "center 12%" },
      },
      {
        year: "2026",
        name: "New Year's Day at Merge",
        where: "The New Year's Day party at the Merge rave",
        text: "The first look of 2026: a laced blue hat with a dark fur brim, a laced vest over black and white swirled sleeves, a fur tail on the shoulder and a big silver medallion with red stones. Swirls are drawn on both cheeks.",
        source: ERNIE_SOURCE,
        pieces: [
          { slot: "head", label: "Laced blue hat with a fur brim", hex: "#1a0f40" },
          { slot: "top", label: "Laced dark blue vest", hex: "#412c55" },
          { slot: "top", label: "Black and white swirled sleeves" },
          { slot: "extra", label: "Fur tail on the shoulder", hex: "#471c24" },
          { slot: "extra", label: "Silver medallion with red stones" },
        ],
        picture: { file: "ernie-glam-look-merge-new-year.webp", credit: ERNIE_CREDIT, alt: "Ernie Glam in a blue fur-brimmed hat, a laced vest and black and white swirled sleeves on New Year's Day 2026", focus: "center 18%" },
      },
      {
        year: "2026",
        name: "Red and black at the Whole Festival",
        where: "Whole Festival, Germany",
        text: "A red strapped mask with a ring through the nose, a cropped red top with big black ruffled sleeves, black bloomers and red socks, worn in front of the giant old excavators at the Whole Festival in Germany.",
        source: ERNIE_SOURCE,
        pieces: [
          { slot: "extra", label: "Red strapped mask with a nose ring", hex: "#ef0312" },
          { slot: "top", label: "Cropped red top with black ruffled sleeves", hex: "#ef0312" },
          { slot: "bottom", label: "Black bloomers", hex: "#010306" },
          { slot: "feet", label: "Red socks", hex: "#9e0519" },
        ],
        picture: { file: "ernie-glam-look-whole-festival.webp", credit: ERNIE_CREDIT, alt: "Ernie Glam in a red mask, a cropped red top and black bloomers at the Whole Festival in Germany, 2026", focus: "center 32%" },
      },
      {
        year: "2026",
        name: "The birthday leopard",
        where: "Ernie's birthday at Susanne Bartsch's On Top party, New York",
        text: "Leopard bands round the forehead, the nose, the neck and both wrists, a black feather collar and a sheer black top cut short, for Ernie's birthday at Susanne Bartsch's On Top party.",
        source: ERNIE_SOURCE,
        pieces: [
          { slot: "head", label: "Leopard headband and nose band", hex: "#986144" },
          { slot: "extra", label: "Black feather collar", hex: "#171216" },
          { slot: "top", label: "Short sheer black top", hex: "#5e4f4b" },
          { slot: "extra", label: "Leopard cuffs", hex: "#652814" },
        ],
        picture: { file: "ernie-glam-look-birthday-leopard.webp", credit: ERNIE_CREDIT, alt: "Ernie Glam in leopard bands, a black feather collar and a sheer black top on a birthday night out, 2026", focus: "center 35%" },
      },
      {
        year: "2026",
        name: "The mirror eyepatch",
        where: "Susanne Bartsch's On Top party, New York",
        text: "A headband and eyepatch covered in tiny silver squares with a spike and a big clear stone, silver lips, a black star on the cheek and a cropped top in the same mirror squares, with the lights of New York behind.",
        source: ERNIE_SOURCE,
        pieces: [
          { slot: "head", label: "Mirror headband and eyepatch", hex: "#4f484f" },
          { slot: "top", label: "Cropped mirror-square top", hex: "#373b45" },
          { slot: "extra", label: "Black star on the cheek" },
        ],
        picture: { file: "ernie-glam-look-mirror-mask-on-top.webp", credit: ERNIE_CREDIT, alt: "Ernie Glam in a mirrored eyepatch and a cropped mirrored top at Susanne Bartsch's On Top party, 2026", focus: "center 28%" },
      },
    ],
  },
  "dianne-brill": { first: "Dianne", looks: [] },
  waltpaper: { first: "Walt", looks: [] }, // his own photos asked for 25 Dec 2026 (club years, Walt Cassidy Studio)
  "michael-schmidt": { first: "Michael", looks: [] },
  "patricia-field": { first: "Patricia", looks: [] },
  zaldy: { first: "Zaldy", looks: [] },
  "richie-rich": { first: "Richie", looks: [] },
};
