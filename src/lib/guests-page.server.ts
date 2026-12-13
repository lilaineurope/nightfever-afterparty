// The /guests page's box pictures (Lisa, 13 Dec 2026: "apply all" - no grey round chips): every name under "Scenes & rooms"
// and "Connected to" is a standard box by kind, so the page gets each name's picture or placeholder kind from the server.
import { guests } from "@/data/guests";
import type { PileFace } from "@/components/name-pile";
import { faceOf } from "@/lib/name-face.server";

let cached: Record<string, PileFace> | undefined;

/** Name (a scene or room) or guest slug -> its box picture. */
export function guestsPageFaces(): Record<string, PileFace> {
  if (cached) return cached;
  const faces: Record<string, PileFace> = {};
  for (const g of guests) {
    faces[g.slug] ??= faceOf(g.name) ?? { src: "", kind: "person" };
    for (const s of g.scenes) faces[s] ??= faceOf(s) ?? { src: "", kind: "place" };
  }
  cached = faces;
  return faces;
}
