// Looks with a real photo on their page are dressed as in that photo, so the mannequin and the picture match
// (Lisa, 27 Nov 2026: "now it shows a long dress but it is a short dress in the picture"). Keyed by the look's card
// slug; every other look is dressed from the episode's words (outfitOf in library-fashion.ts). When a photo is added
// to src/data/look-photos.ts, add its outfit here too.

type Garb = { label: string; hex: string; full?: boolean; hem?: string };
export type PhotoOutfit = Partial<Record<"head" | "top" | "bottom" | "feet" | "extra", Garb>>;

export const LOOK_OUTFITS: Record<string, PhotoOutfit> = {
  // The Fascinating Widow, 1911: short black satin dress, striped ruffled skirt, black stockings, low heels, hair piled up with a bow.
  "julian-eltinge-s-gibson-girl": {
    head: { label: "piled-up hair with a bow", hex: "#2B1B14" },
    top: { label: "short black satin dress with a striped ruffled skirt", hex: "#1D1B20", full: true },
    bottom: { label: "black stockings", hex: "#151515" },
    feet: { label: "low heels", hex: "#2A2A2A" },
  },
  // Her own gowns in Batac: floor-length red terno with butterfly sleeves.
  "imelda-s-red-dress-and-butterfly-sleeves": {
    top: { label: "red terno gown with butterfly sleeves", hex: "#8E1218", full: true },
  },
  // The red wool mini-crini suit, 1985-87: beret, double-breasted jacket, pearls, hooped mini skirt.
  "westwood-s-polka-dot-hoop-mini-skirts": {
    head: { label: "red beret", hex: "#C23F14" },
    top: { label: "red double-breasted jacket", hex: "#C23F14" },
    bottom: { label: "red wool mini-crini", hex: "#C23F14" },
    extra: { label: "pearl necklace", hex: "#E8E2D6" },
  },
  // HEARD•NY, Grand Central 2013: a horse Soundsuit - blue-eared head with an embroidered, flowered mask, yellow and purple raffia to the floor.
  "nick-cave-s-soundsuits": {
    head: { label: "horse-head mask with blue ears", hex: "#2F4E8C" },
    top: { label: "Soundsuit of straw-yellow and purple raffia to the floor", hex: "#E6DFAE", full: true, hem: "#3C2068" },
    extra: { label: "coral beads under the mask", hex: "#D9533F" },
  },
  // Lacroix Spring-Summer 1988: strapless bodice of red roses, puffed rose-print short skirt, green heels.
  "gilded-set-s-flamboyant-couture": {
    top: { label: "strapless bodice of red silk roses", hex: "#D81B3C" },
    bottom: { label: "puffed rose-print pouf skirt", hex: "#E9A3B4" },
    feet: { label: "green heels", hex: "#3E8E4E" },
  },
  // Gaultier fall 1984: strapless orange ruched velvet dress with a cone-bra bust, to the knee.
  "corsets-and-bustiers-worn-as-tops": {
    top: { label: "strapless orange cone-bra dress to the knee", hex: "#E58A1F", full: true },
  },
  // Alaïa 1986-87: floor-length grey-green acetate knit dress, orange boots.
  "alai-a-dress-worn-backwards": {
    top: { label: "floor-length clinging Alaïa dress with long sleeves", hex: "#7E8B74", full: true },
    feet: { label: "orange boots", hex: "#C9552B" },
  },
  // Mugler motorcycle bustier, Montreal 2019: fire-orange wig, chrome-and-fire corset, short red fringe, fire boots. ("flame" would read as lamé.)
  "zaldy-s-mugler-look": {
    head: { label: "long fire-orange wig", hex: "#E0582A" },
    top: { label: "motorcycle corset with chrome and fire paint", hex: "#1A1A1A" },
    bottom: { label: "short red fringe skirt", hex: "#D23A2A" },
    feet: { label: "fire-painted boots", hex: "#E07A2A" },
  },
  // Westwood super-elevated platforms: blue mock-croc with ribbon laces.
  "westwood-heels-in-the-snow": {
    feet: { label: "blue mock-croc super-elevated platforms", hex: "#3B3A9E" },
  },
};

// The colours a photo look's swatch strips and colour chips show, picked from its photo so card, page and picture match
// (Lisa, 27 Nov 2026: "the colours don't match"). Every other look keeps the colours sampled from the episode.
export const LOOK_PHOTO_COLOURS: Record<string, string[]> = {
  // Black and white photo: black satin, grey stripes, white stockings-light.
  "julian-eltinge-s-gibson-girl": ["#141414", "#6B6B6B", "#E4E4E4"],
  // Deep red ternos, the champagne gown beside them, the rose-lit room.
  "imelda-s-red-dress-and-butterfly-sleeves": ["#8E1218", "#C9A27A", "#D98F72"],
  // Red-orange wool, its shadows, the dark room.
  "westwood-s-polka-dot-hoop-mini-skirts": ["#C23F14", "#8E2A0E", "#1D160B"],
  // Straw-yellow and purple raffia, the blue ears, the coral beads on the mask.
  "nick-cave-s-soundsuits": ["#E6DFAE", "#3C2068", "#2F4E8C", "#D9533F"],
  "gilded-set-s-flamboyant-couture": ["#D81B3C", "#E9A3B4", "#3E8E4E", "#8E8B86"],
  "corsets-and-bustiers-worn-as-tops": ["#E58A1F", "#9E5414", "#5A5A5E"],
  "alai-a-dress-worn-backwards": ["#7E8B74", "#C9552B", "#E4E2DC"],
  "zaldy-s-mugler-look": ["#1A1A1A", "#E0582A", "#D23A2A", "#2B3F6E"],
  "westwood-heels-in-the-snow": ["#3B3A9E", "#1E1E2A", "#C08A5A"],
};
