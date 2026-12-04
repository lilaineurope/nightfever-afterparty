// Pictures behind the places and nights out on the AFTERPARTY guest pages (baseline, Lisa 5 Dec 2026, 00:08: "look for
// pictures, logos etc to add to background of all visible places"). Keyed by the place's or event's A–Z slug. Free
// pictures only (public domain, CC or the owner's permission), never paid, never Bill Bernstein; each one goes to the
// archive and the sources sheet, and its credit shows on the box. Events can use EVENT_COVERS (src/data/event-covers.ts).
// Places without one keep the plain street sign or card.

export type PlacePicture = {
  src: string;
  /** CSS background-position, e.g. "center 30%". */
  pos?: string;
  /** Shown on hover: photographer / owner and licence, e.g. "Photo: Jim Henderson, CC0 (Wikimedia Commons)". */
  credit: string;
  /** Where the picture came from. */
  href?: string;
  /** A logo on white instead of a photo: drawn smaller, whole, on the right of the box. */
  logo?: boolean;
};

export const PLACE_PICTURES: Record<string, PlacePicture> = {};
