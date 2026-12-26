// "<first>'s looks" of a guest (src/data/guest-looks.ts) with their hosted photos and the name links their texts need, for
// their AFTERPARTY and their own Library page.
import { GUEST_LOOKS } from "@/data/guest-looks";
import type { MemoriamLook } from "@/data/memoriam";
import { musicPicture } from "@/data/music-media";
import type { LinkData } from "@/lib/link-index";
import { linkRecorder } from "@/lib/link-recorder.server";

export type GuestLooksView = { first: string; items: MemoriamLook[]; links: LinkData };

/** Real photos only; a look whose picture file is missing keeps its typed card. Undefined until a guest has a look. */
export function guestLooks(slug: string, name: string): GuestLooksView | undefined {
  const g = GUEST_LOOKS[slug];
  if (!g || g.looks.length === 0) return undefined;
  const L = linkRecorder();
  const items = g.looks.map((l) => {
    for (const t of [l.text, l.made, l.where]) if (t) L.text(t, name);
    if (!l.picture) return l;
    const src = musicPicture(l.picture.file);
    if (!src) {
      const { picture: _gone, ...rest } = l;
      return rest;
    }
    return { ...l, picture: { ...l.picture, src } };
  });
  return { first: g.first, items, links: L.data };
}
