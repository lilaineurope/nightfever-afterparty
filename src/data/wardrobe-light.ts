// The Wardrobe's light half (page weight, 28 Nov 2026): what the page needs to dress you - the piece shape, the
// "Dress me for..." modes, the colour moods and the verdict. The pieces themselves are built from the A–Z in closet.ts,
// on the server (src/lib/wardrobe-page.server.ts).
import type { Slot } from "./fashion-slots";

export type WardrobePiece = {
  id: string;
  label: string; // "Patent heel"
  slot: Slot;
  full?: boolean | undefined; // a dress or catsuit covers the bottom rail too
  hex?: string | undefined; // its own colour, when the story names it
  palette: string[]; // the whole look's colours
  look: string; // the look or card it comes from
  lookSlug?: string | undefined;
  episode: string; // s01e01
  time: string;
  who?: string | undefined; // whose look, when known
  /** A lookbook piece with no episode (an In memoriam page's looks, Lisa 13 Dec 2026): "Leigh's looks · 1984". */
  from?: string | undefined;
  /** The lookbook it comes from (the person's slug), for the "Lookbooks" choice. */
  book?: string | undefined;
};

// ---- "Dress me for..." filters -------------------------------------------------------------------------------------

export type Mode =
  | "all"
  | "episode"
  | "people"
  | "designer"
  | "Club"
  | "Location"
  | "Event"
  | "Music"
  | "Screen"
  | "colour"
  | "lookbook";
export const MODES: { id: Mode; label: string }[] = [
  { id: "all", label: "Surprise me" },
  { id: "episode", label: "Episode" },
  { id: "people", label: "Guests & hosts" },
  { id: "designer", label: "Designer" },
  { id: "Club", label: "Club" },
  { id: "Location", label: "Location" },
  { id: "Event", label: "Event" },
  { id: "Music", label: "Music" },
  { id: "Screen", label: "Film & TV" },
  { id: "colour", label: "Colour mood" },
  { id: "lookbook", label: "Lookbooks" },
];

export type Option = { id: string; label: string; count: number };

export const hsl = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  const r = ((n >> 16) & 255) / 255,
    g = ((n >> 8) & 255) / 255,
    b = (n & 255) / 255;
  const max = Math.max(r, g, b),
    min = Math.min(r, g, b),
    l = (max + min) / 2,
    d = max - min;
  const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
  let h = 0;
  if (d) h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return { h: (h * 60 + 360) % 360, s, l };
};
export const COLOUR_MOODS: { id: string; label: string; test: (hex: string) => boolean }[] = [
  { id: "noir", label: "Noir (black & charcoal)", test: (x) => hsl(x).l < 0.16 },
  {
    id: "hot-pink",
    label: "Hot pink & fuchsia",
    test: (x) => {
      const c = hsl(x);
      return c.s > 0.35 && c.l > 0.25 && c.h >= 290 && c.h < 345;
    },
  },
  {
    id: "red",
    label: "Red alert",
    test: (x) => {
      const c = hsl(x);
      return c.s > 0.4 && c.l > 0.15 && c.l < 0.7 && (c.h >= 345 || c.h < 15);
    },
  },
  {
    id: "gold",
    label: "Gold, amber & brass",
    test: (x) => {
      const c = hsl(x);
      return c.s > 0.3 && c.l > 0.25 && c.l < 0.75 && c.h >= 30 && c.h < 55;
    },
  },
  {
    id: "neon",
    label: "Day-glo neon",
    test: (x) => {
      const c = hsl(x);
      return c.s > 0.75 && c.l > 0.45 && c.l < 0.75;
    },
  },
  {
    id: "blue",
    label: "Electric blues",
    test: (x) => {
      const c = hsl(x);
      return c.s > 0.3 && c.l > 0.15 && c.h >= 190 && c.h < 260;
    },
  },
  {
    id: "green",
    label: "Greens & acid",
    test: (x) => {
      const c = hsl(x);
      return c.s > 0.3 && c.l > 0.15 && c.h >= 70 && c.h < 170;
    },
  },
  { id: "white", label: "Ice white & pearl", test: (x) => hsl(x).l > 0.85 },
  {
    id: "nude",
    label: "Nude, camel & skin",
    test: (x) => {
      const c = hsl(x);
      return c.s > 0.15 && c.s < 0.6 && c.l > 0.45 && c.l < 0.85 && c.h >= 15 && c.h < 45;
    },
  },
];

/** A cheeky verdict on the outfit, from how its colours get on. */
export function verdict(chosen: WardrobePiece[]): { match: boolean; line: string } {
  const cols = chosen.flatMap((p) => (p.hex ? [hsl(p.hex)] : []));
  const loud = cols.filter((c) => c.s > 0.45 && c.l > 0.2 && c.l < 0.85);
  const hues = loud.map((c) => c.h);
  const spread =
    hues.length < 2
      ? 0
      : Math.max(
          ...hues.map((a) =>
            Math.min(
              ...hues
                .filter((b) => b !== a)
                .map((b) => Math.min(Math.abs(a - b), 360 - Math.abs(a - b))),
            ),
          ),
        );
  const eps = new Set(chosen.map((p) => p.episode)).size;
  const dark = cols.filter((c) => c.l < 0.18).length;
  if (dark >= 3)
    return {
      match: true,
      line: "All black everything. The Mudd Club door would wave you straight in.",
    };
  if (loud.length >= 4)
    return {
      match: true,
      line: "Maximum volume! Pure Club Kid - straight into tomorrow's gossip column.",
    };
  if (loud.length >= 2 && spread > 100)
    return {
      match: false,
      line: "Mis-match! Those colours are having a fight. Shuffle the loud one.",
    };
  if (eps >= 4)
    return { match: true, line: "A whole-show mash-up - four episodes, one fabulous outfit." };
  if (loud.length <= 1)
    return { match: true, line: "Chic and quiet - uptown at the door, downtown by 2am." };
  return { match: true, line: "Match! Queen of the Night material." };
}
