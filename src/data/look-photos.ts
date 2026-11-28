// Only pictures that show the WHOLE outfit, head to toe (Lisa, 27 Nov 2026: "pictures should be full outfit visible").
// Real photos of the looks and outfits the guests talk about (Lisa, 24 Nov 2026: "look for a photo of the real thing the
// guests were referring to"). Only pictures that are free to use - Wikimedia Commons, museum open access, or a photographer
// who said yes - never paid for, never Bill Bernstein, each credited on the look's page. Kept on this site
// (src/assets/looks/), keyed by the look's card slug. A look without one shows its mannequin.

export type LookPhoto = {
  src: string;
  /** What the picture shows, as alt text. */
  alt: string;
  /** "Photo: <who>, <licence>, via <source>" - shown under the picture. */
  credit: string;
  /** Where the picture comes from (its Commons or museum page). */
  source: string;
  /** True when it is the very look the guest talks about; false when it shows the same kind of piece, another day. */
  exact: boolean;
  /** One line under the picture saying what it shows and how close it is to the story. */
  note: string;
};

const pics = import.meta.glob<string>("../assets/looks/*.{jpg,webp,png}", { eager: true, query: "?url", import: "default" });
const pic = (file: string) => pics[`../assets/looks/${file}`] ?? "";

export const LOOK_PHOTOS: Record<string, LookPhoto> = Object.fromEntries(
  (
    [
      // [slug, file, alt, note, credit, source, exact]
      [
        "imelda-s-red-dress-and-butterfly-sleeves",
        "imelda-gowns.webp",
        "Three of Imelda Marcos's gowns with butterfly sleeves on display, two of them red, in front of photographs of her",
        "Her own gowns with the butterfly sleeves, two of them red - on show at the Marcos Presidential Center in Batac.",
        "Photo: Khdamayo, CC0, via Wikimedia Commons",
        "https://commons.wikimedia.org/wiki/File:Collection_of_gowns_worn_by_Imelda_Romualdez-Marcos.jpg",
        false,
      ],
      [
        "westwood-s-polka-dot-hoop-mini-skirts",
        "westwood-mini-crini.webp",
        "A Vivienne Westwood mini-crini suit in red wool on a museum dress form",
        "A Westwood mini-crini from 1985-87 - not the polka-dot one from the Limelight show, but the same hooped little skirt.",
        "Photo: Woehning, CC BY-SA 3.0, via Wikimedia Commons",
        "https://commons.wikimedia.org/wiki/File:Vivienne_Westwood_Mini_Crini.jpg",
        false,
      ],
      [
        "julian-eltinge-s-gibson-girl",
        "julian-eltinge-fascinating-widow.webp",
        "Julian Eltinge in costume as a woman in 1911: corseted waist, piled-up dark hair with a bow, short ruffled dress and stockings",
        "Eltinge in The Fascinating Widow, 1911 - the nipped waist and piled-up hair, in a bathing costume rather than the gown.",
        "Photo: White Studio, public domain, via Wikimedia Commons",
        "https://commons.wikimedia.org/wiki/File:Julian-Eltinge-Fascinating-Widow.jpg",
        false,
      ],
      [
        "nick-cave-s-soundsuits",
        "nick-cave-soundsuit-heard-ny.webp",
        "One of Nick Cave's horse Soundsuits, head to floor: a horse head with blue ears and an embroidered, flowered mask over a long coat of yellow and purple raffia, in Grand Central Terminal",
        "A whole Soundsuit, head to floor - a horse from HEARD•NY in Grand Central, 2013.",
        "Photo: Metropolitan Transportation Authority, CC BY 2.0, via Wikimedia Commons",
        "https://commons.wikimedia.org/wiki/File:AFT_1833_(8592219039).jpg",
        true,
      ],
      [
        "gilded-set-s-flamboyant-couture",
        "lacroix-pouf-1988.webp",
        "A short strapless Christian Lacroix pouf dress from 1988 on a museum mannequin: a bodice of red silk roses over a puffed skirt printed with pink and red roses, green heels",
        "A Lacroix pouf from Spring-Summer 1988 - not one the Gilded set wore, but the same puffed, flowered couture.",
        "Photo: Laura Blanchard, CC BY-SA 2.0, via Wikimedia Commons",
        "https://commons.wikimedia.org/wiki/File:Strapless_dress_by_Christian_Lacroix,_Paris,_Spring-Summer_1988.jpg",
        false,
      ],
      [
        "corsets-and-bustiers-worn-as-tops",
        "gaultier-cone-bra-dress-1984.webp",
        "Jean Paul Gaultier's orange cone-bra dress from 1984 on a mannequin: ruched velvet with a pointed corset bust, knee length",
        "Gaultier's cone-bra dress from fall 1984 - the corset worn on the outside, the way the guests wore theirs.",
        "Photo: Rhododendrites, CC BY-SA 4.0, via Wikimedia Commons",
        "https://commons.wikimedia.org/wiki/File:Gaultier_cone-bra_dress_(24216).jpg",
        false,
      ],
      [
        "alai-a-dress-worn-backwards",
        "alaia-acetate-dress.webp",
        "A floor-length Azzedine Alaïa dress from 1986-87 in grey-green acetate knit, clinging and seamed, on a museum mannequin with orange boots",
        "An Alaïa dress from 1986-87 - not the black one worn backwards, but the same clinging, seamed cut.",
        "Photo: ellenm1, CC BY 2.0, via Wikimedia Commons",
        "https://commons.wikimedia.org/wiki/File:Azzedine_Alaia_acetate_dress.jpg",
        false,
      ],
      [
        "zaldy-s-mugler-look",
        "mugler-motorcycle-corset.webp",
        "Thierry Mugler's motorcycle bustier on a mannequin with a flame-coloured wig: chrome handlebars and mirrors, a flame-painted corset, red fringe and flame boots",
        "Mugler's motorcycle corset at the Montreal Museum of Fine Arts, 2019 - not the look Zaldy wore, but a Mugler corset of the same kind.",
        "Photo: Stephen Kelly Photography, CC BY 2.0, via Wikimedia Commons",
        "https://commons.wikimedia.org/wiki/File:Mugler_motorcycle_corset.jpeg",
        false,
      ],
      [
        "westwood-heels-in-the-snow",
        "westwood-naomi-platforms.webp",
        "A pair of Vivienne Westwood's blue mock-croc super-elevated platform shoes with long ribbon laces in a museum case",
        "Westwood's sky-high platforms - the pair Naomi Campbell fell in on the catwalk in 1993, on show in Sheffield. Not the heels from the snow, but Westwood shoes of the same era.",
        "Photo: Daniel Milner, CC BY 2.0, via Wikimedia Commons",
        "https://commons.wikimedia.org/wiki/File:Vivienne_Westwood_Naomi_Campbell_shoes.jpg",
        false,
      ],
    ] as [string, string, string, string, string, string, boolean][]
  ).map(([slug, file, alt, note, credit, source, exact]) => [slug, { src: pic(file), alt, note, credit, source, exact }]),
);
