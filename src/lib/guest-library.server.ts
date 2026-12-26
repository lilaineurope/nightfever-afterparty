// A guest's own Library as a summary of the whole Library (Lisa, 28 Nov 2026: "Guest's library pages should be a summary of
// all library categories (publications, cover art, fashion, moving image) and update every time when we add more items to the
// library"). Worked out on the server (src/lib/guest-library.functions.ts), drawn by src/routes/library_.$slug.tsx.
//
// Nothing here is typed in by hand: every category in LIBRARY_CATEGORIES (src/data/library-categories.ts) is read, so a new
// item, shelf or category shows up on every guest's Library by itself. An item belongs to a person's Library when
// - it was dropped on their AFTERPARTY (a moment in their episode), or
// - it is theirs: they made it (src/lib/works.ts), designed the sleeve or poster, made or are on a club piece, are the
//   designer, label or shop, wore the look, or are in the film's or show's credits (cast and team).
import CREDITS from "@/data/screen-credits.json";
import type { CollectionItem } from "@/data/collections";
import { entityBySlug, entityFor } from "@/data/entities";
import { episodeById, stageName } from "@/data/episodes";
import { LIBRARY_CATEGORIES } from "@/data/library-categories";
import { coverFor } from "@/data/library-covers";
import { clubPieceFacts } from "@/data/cover-art";
import { isFashionItem, LOOKS_SHOWN } from "@/data/library-fashion";
import { isScreenItem } from "@/data/moving-images";
import { ITEM_STORIES } from "@/data/item-stories";
import { MADE_BY } from "@/data/made-by";
import { PERSON_PORTRAITS } from "@/data/person-portraits";
import { coverDesign, type CoverDesign } from "@/lib/cover-design";
import { polaroidThumb } from "@/lib/polaroids";
import { libraryOf, type PersonWork } from "@/lib/works";
import { guestLooks, type GuestLooksView } from "@/lib/guest-looks.server";
import type { StillToMake } from "@/data/still-to-make";
import type { InterviewTip } from "@/data/interview-next";

/** Where a tile opens: its own Library page (art, look, designer, shop, film or show) or its A–Z / item page. */
export type TileLink =
  | { to: "/explore/$slug"; slug: string }
  | { to: "/library/art/$slug"; slug: string }
  | { to: "/library/look/$slug"; slug: string }
  | { to: "/library/moving-images/$slug"; slug: string };

export type GuestTile = {
  key: string;
  name: string;
  link: TileLink;
  design: CoverDesign;
  why?: string | undefined;
};

export type MadeTile = {
  key: string;
  work: PersonWork;
  link?: TileLink | undefined;
  design?: CoverDesign | undefined;
};

export type GuestCategory = {
  key: string;
  label: string;
  /** Theirs: what they made, designed, wore or are in (with what they did under the cover). */
  own: GuestTile[];
  /** Dropped on their AFTERPARTY, most dropped there first. */
  dropped: GuestTile[];
};

export type GuestLibraryView = {
  slug: string;
  name: string;
  episode?: string | undefined;
  polaroid?: string | undefined;
  made: MadeTile[];
  offShow: number;
  categories: GuestCategory[];
  ideas: (StillToMake & { kind: "Book" | "Film" })[];
  tips: (InterviewTip & { card?: string | undefined })[];
  /** "<first>'s looks" in the guest's own photos (Lisa, 26 Dec 2026, Ernie Glam), with the name links its texts need. */
  looks?: GuestLooksView | undefined;
};

type RawWork = { team?: { role: string; people: { name: string; as?: string }[] }[] };
const WORKS = CREDITS as unknown as Record<string, RawWork>;

const slugOf = (name: string): string | undefined => {
  const e = entityFor(name);
  return e?.category === "Person" || e?.category === "Organisation" ? e.slug : undefined;
};

/** The person's part in a film or show: "In it" for the cast, else the credit's own words ("Directed by"). */
let SCREEN_PEOPLE: Map<string, Map<string, string>> | undefined;
function screenPeople(): Map<string, Map<string, string>> {
  if (SCREEN_PEOPLE) return SCREEN_PEOPLE;
  const idx = new Map<string, Map<string, string>>();
  const add = (work: string, name: string, role: string) => {
    const s = slugOf(name);
    if (!s) return;
    const m = idx.get(s) ?? new Map<string, string>();
    if (!m.has(work)) m.set(work, role);
    idx.set(s, m);
  };
  for (const cat of LIBRARY_CATEGORIES)
    for (const it of cat.items) {
      if (!isScreenItem(it)) continue;
      for (const r of WORKS[it.name]?.team ?? [])
        for (const p of r.people)
          add(it.slug, p.name, /cast|voice/i.test(r.role) ? "In it" : r.role);
      for (const p of ITEM_STORIES[it.slug]?.inIt ?? []) add(it.slug, p.name, "In it");
      for (const m of MADE_BY[it.name] ?? []) add(it.slug, m.name, m.role);
    }
  SCREEN_PEOPLE = idx;
  return idx;
}

function linkOf(it: CollectionItem): TileLink {
  // A film poster or TV title card opens its Moving Images page (17 Dec 2026, ArtPiece.screen).
  if (it.art?.screen) return { to: "/library/moving-images/$slug", slug: it.art.screen };
  if (it.art) return { to: "/library/art/$slug", slug: it.art.page };
  if (isFashionItem(it)) {
    // A designer's, label's or shop's one page is its A–Z card (20 Dec 2026).
    if (it.fashion.kind === "designer" || it.fashion.kind === "shop") return { to: "/explore/$slug", slug: it.slug };
    if (LOOKS_SHOWN && it.fashion.look && it.shelf !== "rooms")
      return { to: "/library/look/$slug", slug: it.slug };
  }
  if (isScreenItem(it)) return { to: "/library/moving-images/$slug", slug: it.slug };
  return { to: "/explore/$slug", slug: it.slug };
}

const first = (name: string) => name.split(/\s+/)[0] ?? name;

export function guestLibraryData(slug: string): GuestLibraryView | null {
  const e = entityBySlug[slug];
  if (!e || e.category !== "Person") return null;
  const { works, picks, ideas, tips, episode } = libraryOf(slug, (n) =>
    coverFor(n)?.kind === "book" ? coverFor(n)!.src : undefined,
  );
  const name = episode ? stageName(episodeById(episode).guest) : e.name;
  const short = first(name);
  const madeSlugs = new Map(works.filter((w) => w.slug).map((w) => [w.slug!, w]));
  const madeNames = new Map(works.map((w) => [w.name, w]));
  const screen = screenPeople().get(slug);
  const picked = new Set(picks.map((p) => p.slug));

  /** Why an item is theirs (undefined when it isn't). */
  const ownWhy = (it: CollectionItem): string | undefined => {
    const w = madeSlugs.get(it.slug) ?? madeNames.get(it.name);
    if (it.art) {
      if (it.art.designers.some((d) => slugOf(d) === slug)) return "Made the artwork";
      const club = clubPieceFacts(it);
      const role = club?.madeBy.find((m) => slugOf(m.name) === slug)?.role;
      if (role) return role;
      if (club?.onIt.some((n) => slugOf(n) === slug)) return "On it";
      if (w) return w.roles[0];
      return undefined;
    }
    if (isFashionItem(it)) {
      const f = it.fashion;
      if (f.kind === "shop" && it.slug === slug) return "Their shop";
      if (
        f.maker?.slug === slug ||
        (f.kind !== "look" && episode && f.polaroidEpisode === episode && !f.maker?.slug)
      )
        return f.kind === "shop" ? "Their shop" : "Their label";
      // A look's story names whose it is and the designers in it (the same rule as the designer pages).
      if (f.look?.who?.slug === slug)
        return it.shelf === "rooms" ? `${short}'s moment` : `Worn by ${short}`;
      if (f.look?.designers.some((d) => d.slug === slug)) return `Names ${short}`;
      return undefined;
    }
    if (isScreenItem(it)) {
      const role = screen?.get(it.slug);
      if (role) return role;
      return w?.roles[0];
    }
    return w?.roles[0];
  };

  const inEp = (it: CollectionItem) =>
    episode ? it.moments.filter((m) => m.episodeId === episode).length : 0;

  // How many pieces each club has on the Cover art & posters shelf (one tile per club below).
  const clubPieces = new Map<string, number>();
  for (const cat of LIBRARY_CATEGORIES)
    for (const it of cat.items) if (it.shelf === "club-pieces") clubPieces.set(it.slug, (clubPieces.get(it.slug) ?? 0) + 1);

  const categories: GuestCategory[] = LIBRARY_CATEGORIES.map((cat) => {
    const own: GuestTile[] = [];
    const dropped: GuestTile[] = [];
    const seen = new Set<string>();
    cat.items.forEach((it) => {
      // A guest who is also a designer is not a tile in their own Library (Lisa, 25 Dec 2026, Waltpaper): what they made
      // goes in "<first>'s looks" on their AFTERPARTY (src/data/guest-looks.ts). Their labels and shops keep their tiles.
      if (isFashionItem(it) && it.fashion.kind === "designer" && it.slug === slug) return;
      const link = linkOf(it);
      const key = `${link.to}:${link.slug}`;
      if (seen.has(key)) return;
      // Publications: theirs (also on the "Made by" shelf, so the category count is complete), then libraryOf's picks.
      if (cat.key === "publications") {
        const mine = madeSlugs.get(it.slug);
        if (mine && !mine.offShow) {
          seen.add(key);
          own.push({
            key,
            name: it.name,
            link,
            design: coverDesign(it, own.length),
            why: mine.roles[0],
          });
        } else if (picked.has(it.slug)) {
          seen.add(key);
          dropped.push({ key, name: it.name, link, design: coverDesign(it, dropped.length) });
        }
        return;
      }
      const why = ownWhy(it);
      if (why) {
        seen.add(key);
        own.push({ key, name: it.name, link, design: coverDesign(it, own.length), why });
      } else if (inEp(it) > 0) {
        // A club's flyers, tickets and posters were all "dropped" when the guest named the club, so every guest who named
        // Area listed the same 102 Area cards and the 63 Library pages read 85-95% alike (17 Dec 2026, Google skipped
        // them as doubles). One tile per club instead - its first piece, the count, and the club's own page with them all.
        if (it.shelf === "club-pieces") {
          const clubKey = `club:${it.slug}`;
          const n = clubPieces.get(it.slug) ?? 0;
          if (!seen.has(clubKey)) {
            seen.add(clubKey);
            dropped.push({
              key: clubKey,
              name: it.name,
              link: { to: "/explore/$slug", slug: it.slug },
              design: coverDesign(it, dropped.length),
              why: n > 1 ? `${n} flyers, tickets & posters on the club's page` : undefined,
            });
          }
          return;
        }
        seen.add(key);
        dropped.push({ key, name: it.name, link, design: coverDesign(it, dropped.length) });
      }
    });
    // Publications keep libraryOf's order (most dropped on the AFTERPARTY first); the rest sort the same way.
    if (cat.key !== "publications") {
      const n = new Map(cat.items.map((it) => [linkOf(it).slug, inEp(it)]));
      // The one-per-club tiles link to the club: rank them by the club's own mentions on the AFTERPARTY.
      for (const it of cat.items) if (it.shelf === "club-pieces") n.set(it.slug, inEp(it));
      dropped.sort((a, b) => (n.get(b.link.slug) ?? 0) - (n.get(a.link.slug) ?? 0));
    } else {
      const order = new Map(picks.map((p, i) => [p.slug, i]));
      dropped.sort((a, b) => (order.get(a.link.slug) ?? 0) - (order.get(b.link.slug) ?? 0));
    }
    return { key: cat.key, label: cat.label, own, dropped };
  });

  // "Made by": a work with a Library item opens its own page there (a film's page, a book's page), and wears that cover.
  const all = LIBRARY_CATEGORIES.flatMap((c) => c.items);
  const pubBySlug = new Map(LIBRARY_CATEGORIES[0]!.items.map((b) => [b.slug, b]));
  const screenBy = new Map(all.filter(isScreenItem).map((it) => [it.slug, it]));
  const made: MadeTile[] = works.map((w) => {
    const key = w.slug ?? w.name;
    if (w.offShow || !w.slug) return { key, work: w };
    const pub = pubBySlug.get(w.slug);
    if (pub)
      return {
        key,
        work: w,
        link: { to: "/explore/$slug", slug: w.slug },
        design: coverDesign(pub, 0),
      };
    const film = screenBy.get(w.slug);
    if (film)
      return {
        key,
        work: w,
        link: { to: "/library/moving-images/$slug", slug: w.slug },
        design: coverDesign(film, 0),
      };
    return { key, work: w, link: { to: "/explore/$slug", slug: w.slug } };
  });

  return {
    slug,
    name,
    episode,
    polaroid: episode ? polaroidThumb(episode, 512) : PERSON_PORTRAITS[slug]?.polaroid,
    made,
    offShow: works.filter((w) => w.offShow).length,
    categories,
    ideas,
    tips: tips.map((t) => ({ ...t, card: entityFor(t.name)?.slug })),
    looks: guestLooks(slug, name),
  };
}
