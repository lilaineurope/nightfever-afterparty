// An A–Z entity's box (src/components/entity-box.tsx), worked out on the server (page weight, 28 Nov 2026), so a page can
// open any name's box without downloading the whole A–Z: src/components/remote-entity-box.tsx asks for it when it opens.
import { entityBySlug, entityFor, totalMentions, type Entity } from "@/data/entities";
import { momentsOf } from "@/components/moments-box";
import { linkRecorder } from "@/lib/link-recorder.server";
import type { BoxData } from "@/lib/home-view";
import type { LinkData } from "@/lib/link-index";

/** An A–Z box's contents (shown by src/components/remote-entity-box.tsx). */
export const boxOf = (e: Entity): BoxData => ({
  name: e.name,
  slug: e.slug,
  mentions: totalMentions(e),
  moments: momentsOf(e),
  link: e.link,
  note: e.guest ? "Night Fever guest" : e.category,
});

/** The box for a card slug (or a name), with the link to its card; null when there is no such card. */
export function entityBox(key: string): { box: BoxData; links: LinkData } | null {
  const e = entityBySlug[key] ?? entityFor(key);
  if (!e) return null;
  const L = linkRecorder();
  L.card(e.slug);
  return { box: boxOf(e), links: L.data };
}
