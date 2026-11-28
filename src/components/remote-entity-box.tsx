import { useEffect, useState } from "react";
import { MomentsBox } from "@/components/moments-box";
import { LinkDataProvider, type LinkData } from "@/lib/link-index";
import { getEntityBox } from "@/lib/entity-box.functions";
import type { BoxData } from "@/lib/home-view";

// The A–Z box that opens on a page (it replaced EntityBox, removed 29 Nov 2026); the server works out its contents when it opens (page
// weight, 28 Nov 2026), so the page around it doesn't download the whole A–Z. Boxes already opened stay remembered.
const seen = new Map<string, { box: BoxData; links: LinkData } | null>();

/** The box for a card slug (or a name). `note` replaces the kind line, like EntityBox's own note. */
export function RemoteEntityBox({
  slug,
  note,
  onClose,
}: {
  slug: string;
  note?: string;
  onClose: () => void;
}) {
  const [got, setGot] = useState(() => seen.get(slug));
  useEffect(() => {
    if (seen.has(slug)) return setGot(seen.get(slug));
    let live = true;
    getEntityBox({ data: slug })
      .then((r) => {
        seen.set(slug, r);
        if (live) setGot(r);
      })
      .catch(() => live && setGot(null));
    return () => {
      live = false;
    };
  }, [slug]);
  if (got === undefined)
    return (
      <p className="text-xs uppercase tracking-widest text-muted-foreground">Opening&hellip;</p>
    );
  if (got === null) return null;
  const { box } = got;
  return (
    <LinkDataProvider value={got.links}>
      <MomentsBox
        name={box.name}
        slug={box.slug}
        mentions={box.mentions}
        moments={box.moments}
        link={box.link}
        note={box.note === "Night Fever guest" ? box.note : (note ?? box.note)}
        onClose={onClose}
      />
    </LinkDataProvider>
  );
}
