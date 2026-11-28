// The Timeline's moments, worked out on the server (page weight, 28 Nov 2026): the AFTERPARTY moments come from all 63
// episode lists and the name chips from the whole A–Z, which used to download with the page (about 730 KB). The page now
// gets the moments, each chip's card and the place links; a chip's box loads when it opens.
import { sceneEvents, type SceneEvent } from "@/data/scene";
import { entityBySlug, entityFor } from "@/data/entities";
import { linkRecorder } from "@/lib/link-recorder.server";
import type { LinkData } from "@/lib/link-index";

export type TimelinePage = {
  events: SceneEvent[];
  /** A figure chip's card slug (null: no card - it shows as plain text). */
  figures: Record<string, string | null>;
  /** The guest chips that have a card to open. */
  people: string[];
  links: LinkData;
};

let cached: TimelinePage | undefined;

export function timelinePage(): TimelinePage {
  if (cached) return cached;
  const L = linkRecorder();
  const figures: Record<string, string | null> = {};
  const people = new Set<string>();
  for (const e of sceneEvents) {
    if (e.place) L.name(e.place.split(",")[0] ?? e.place);
    for (const f of e.figures) if (!(f in figures)) figures[f] = entityFor(f)?.slug ?? null;
    for (const p of e.people) if (entityBySlug[p]) people.add(p);
  }
  cached = { events: [...sceneEvents].sort((a, b) => a.year - b.year), figures, people: [...people], links: L.data };
  return cached;
}
