// Server side of /wardrobe (page weight, 28 Nov 2026): the Wardrobe's pieces are built from every look in the A–Z
// (src/data/closet.ts), which used to download with the page. The page now gets the pieces without their story text,
// the "Dress me for..." choices, and asks for a choice's pieces when it is picked.
import {
  MODES,
  PIECES,
  options,
  piecesFor,
  type Mode,
  type Option,
  type WardrobePiece,
} from "@/data/closet";

export type WardrobePage = { pieces: WardrobePiece[]; options: Record<Mode, Option[]> };

let cache: WardrobePage | undefined;

export function wardrobePage(): WardrobePage {
  cache ??= {
    pieces: PIECES.map(({ text: _text, tags: _tags, ...p }) => p),
    options: Object.fromEntries(
      MODES.map((m) => [m.id, m.id === "all" ? [] : options(m.id)]),
    ) as Record<Mode, Option[]>,
  };
  return cache;
}

/** The pieces one "Dress me for..." choice picks, as their places in the page's piece list. */
export function wardrobePool(mode: string, id: string): number[] {
  if (!MODES.some((m) => m.id === mode)) return [];
  const at = new Map(PIECES.map((p, i) => [p.id, i]));
  return piecesFor(mode as Mode, id).map((p) => at.get(p.id)!);
}
