// The designers, labels and shops on the Library's Fashion & outfits shelves (Lisa, 27 Nov 2026: "shops and boutiques need
// pictures and we need to setup pages for it" ... "designers needs pages and polaroids"). Since 20 Dec 2026 each has ONE
// page, its A–Z card (Lisa: the Library page and the A–Z page "should be the same page"): /library/designer/$slug and
// /library/shop/$slug forward there, and fashionCardOf hands the card what only the Library page showed. Every word comes from the episode rows, src/data/shop-facts.ts and
// the photo credits - nothing guessed.
import { neighbours } from "@/lib/neighbours";
import { FASHION_DESIGNERS, FASHION_LOOKS as ALL_LOOKS, FASHION_SHOPS, SHOWN_LOOKS, type FashionItem, type FashionLook } from "@/data/library-fashion";
import { LOOK_PHOTOS, type LookPhoto } from "@/data/look-photos";
// Outfits are off while in development (Lisa, 28 Nov 2026), so the designer and shop pages list no looks for now.
const FASHION_LOOKS = SHOWN_LOOKS;
import { SHOP_FACTS } from "@/data/shop-facts";
import { DESIGNER_FACTS } from "@/data/designer-facts";
import { LABEL_PICTURES, SHOP_PHOTOS, type ShopPhoto } from "@/data/shop-photos";
import { PERSON_PORTRAITS } from "@/data/person-portraits";
import { afterpartyOf, entityBySlug, entityFor } from "@/data/entities";
import { episodeById } from "@/data/episodes";
import { cardPath } from "@/lib/card-link";
import { polaroidThumb } from "@/lib/polaroids";
import { shopBandOf } from "@/lib/map-view.server";
import type { MapBand } from "@/lib/map-view";
import type { LookNamed } from "@/lib/look-page.server";
import type { FashionCardView } from "@/lib/card-view";

type FashionPageView = {
  kind: "designer" | "shop";
  slug: string;
  name: string;
  /** Designer, Label or Shop. */
  tag: string;
  note: string;
  mentions: number;
  afterparties: number;
  /** The face on the page: their AFTERPARTY polaroid, their person polaroid, or the label's maker's. */
  polaroid?: string | undefined;
  polaroidCredit?: string | undefined;
  /** "Richie Rich's label". */
  maker?: LookNamed | undefined;
  /** Their own A–Z card or AFTERPARTY. */
  card?: LookNamed | undefined;
  photo?: ShopPhoto | undefined;
  where?: string | undefined;
  when?: string | undefined;
  about?: string | undefined;
  /** Where a designer's facts come from (src/data/designer-facts.ts). */
  aboutSource?: string | undefined;
  band?: MapBand | null;
  /** Looks on the shelf that name this designer (or that they wore), or that were bought, worn or seen at this shop. */
  looks: { slug: string; name: string; who?: string | undefined; outfit: FashionLook["outfit"]; palette: string[]; photo?: LookPhoto | undefined }[];
  /** Names in the episode lines that have a page (people, clubs, places, designers). */
  tags: LookNamed[];
  moments: { episodeId: string; short: string; guest: string; time: string; context: string; polaroid?: string | undefined }[];
  /** The rest of the shelf, for the strip at the bottom. */
  more: { slug: string; name: string; polaroid?: string | undefined; photo?: string | undefined }[];
};

/** One page per name (Lisa, 20 Dec 2026: "/library/designer/zandra-rhodes and /explore/zandra-rhodes should be the same
 *  page"): every designer, label and shop on the Fashion shelf lives on its A–Z card (or its AFTERPARTY), and the old
 *  Library address forwards there. This is where it goes, or null when the shelf has no such name. */
export function fashionPathOf(kind: "designer" | "shop", slug: string): string | null {
  const it = kind === "designer" ? designerBySlug.get(slug) : shopBySlug.get(slug);
  return it ? cardPath(it.slug) : null;
}

/** A designer's or shop's card has something of its own beyond the episode lines (17 Dec 2026, thread "Fix thin and
 *  doubled pages Google skips"; on the card since 20 Dec 2026): a designer its facts (src/data/designer-facts.ts) or looks
 *  with a real photo, a shop its place on the map. Such a card is never thin (noindex), even from one AFTERPARTY. */
export function fashionOwn(slug: string): boolean {
  if (designerBySlug.has(slug))
    return Boolean(DESIGNER_FACTS[slug] || photoLooksOf(slug).length || FASHION_LOOKS.some((l) => l.fashion.look?.designers.some((d) => d.slug === slug)));
  // A shop's own: where it stood on the map (Around the block). A picture alone doesn't count - most are drawings or
  // another branch (Sears: "Not Musto's Sears").
  if (shopBySlug.has(slug)) return Boolean(shopBandOf(slug, SHOP_FACTS[slug]?.pin));
  return false;
}

/** What the designer's or shop's Library page showed that its card didn't (20 Dec 2026): the facts box, its picture when
 *  the card has none, the rest of the shelf and - for a shop - where it stood, when the card has no map. The moments are
 *  already the card's "In the episodes", the names its Connections. */
export function fashionCardOf(slug: string, has: { pic: boolean; map: boolean }): FashionCardView | null {
  const v = designerBySlug.has(slug) ? designerPageData(slug) : shopBySlug.has(slug) ? shopPageData(slug) : null;
  if (!v) return null;
  const label = v.kind === "designer" ? LABEL_PICTURES[slug] : undefined;
  const pic = v.photo ?? label;
  return {
    kind: v.kind,
    heading: v.kind === "shop" ? "The shop" : v.tag === "Label" ? "The label" : "The designer",
    moreHeading: v.kind === "shop" ? "More shops & boutiques" : "More designers & labels",
    about: v.about,
    source: v.aboutSource,
    where: v.where,
    when: v.when,
    maker: v.maker,
    picture: !has.pic && pic ? { src: pic.src, alt: pic.alt, credit: pic.credit, source: pic.source || undefined } : undefined,
    more: v.more.map((m) => ({ name: m.name, href: cardPath(m.slug), img: m.photo ?? m.polaroid, bag: v.kind === "shop" })),
    band: has.map ? null : (v.band ?? null),
  };
}

export const designerBySlug = new Map(FASHION_DESIGNERS.map((d) => [d.slug, d]));
export const shopBySlug = new Map(FASHION_SHOPS.map((s) => [s.slug, s]));

const short = (id: string) => {
  const ep = episodeById(id);
  return `S${String(ep.season).padStart(2, "0")}E${String(ep.episode).padStart(2, "0")}${ep.part ?? ""}`;
};

function named(name: string, slug?: string): LookNamed {
  const e = slug ? entityBySlug[slug] : entityFor(name);
  const ep = afterpartyOf(e);
  return { name: e?.name ?? name, href: e ? cardPath(e.slug) : undefined, polaroid: ep ? polaroidThumb(ep, 240) : undefined };
}

/** The designer's or label's face, as on its cover (src/components/fashion-cover.tsx). */
function faceOf(it: FashionItem, size: 1024 | 512 | 240): { src?: string | undefined; credit?: string | undefined } {
  const f = it.fashion;
  if (f.polaroidEpisode) return { src: polaroidThumb(f.polaroidEpisode, size), credit: "Their AFTERPARTY polaroid" };
  const p = f.face ? PERSON_PORTRAITS[f.face] : undefined;
  if (p) return { src: p.polaroid, credit: p.credit };
  const l = LABEL_PICTURES[it.slug];
  return l ? { src: l.src, credit: l.credit } : {};
}

/** Words to find a shop by in the looks' stories: its name without the bracket, and "Pat Field" for Patricia Field's. */
function shopWords(it: FashionItem): RegExp {
  const base = it.name.replace(/\s*\(.*\)$/, "").replace(/,.*$/, "");
  const alts = [base];
  if (/^Patricia Field/.test(it.name)) alts.push("Pat Field", "Patricia Field's");
  return new RegExp(`\\b(?:${alts.map((a) => a.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})\\b`, "i");
}

function tagsOf(it: FashionItem, skip: Set<string>): LookNamed[] {
  const e = entityBySlug[it.slug];
  const found = new Set<string>();
  for (const r of e?.refs ?? [])
    for (const m of `${r.context} ${r.fashion ?? ""}`.matchAll(/\b[A-Z][\w'.&-]+(?: [A-Z][\w'.&-]+)*/g)) {
      const hit = entityFor(m[0]);
      if (hit && !skip.has(hit.slug) && /^(Person|Club|Location|Event|Organisation)$/.test(hit.category)) found.add(hit.slug);
    }
  return [...found].slice(0, 10).map((s) => named(entityBySlug[s]!.name, s));
}

const lookCard = (x: FashionItem) => ({
  slug: x.slug,
  name: x.name,
  who: x.fashion.look!.who?.name,
  outfit: x.fashion.look!.outfit,
  palette: x.fashion.look!.palette,
  photo: LOOK_PHOTOS[x.slug],
});

// Lisa, 28 Nov 2026: "let's try to add looks to the designer's pages - only show looks where we have real photos of. do a
// test here /library/designer/patricia-field". While outfits are off (LOOKS_SHOWN), these designer pages still show the
// looks that have a real, free photo (src/data/look-photos.ts) - the photo, never a mannequin or a made picture.
// Every designer shows the looks we have a real photo of (Lisa 28 Nov); no mannequins.
const photoLooksOf = (slug: string) =>
  ALL_LOOKS.filter((l) => LOOK_PHOTOS[l.slug] && (l.fashion.look?.designers.some((d) => d.slug === slug) || l.fashion.look?.who?.slug === slug));

function base(it: FashionItem, kind: "designer" | "shop") {
  const e = entityBySlug[it.slug];
  const ep = afterpartyOf(e);
  return {
    kind,
    slug: it.slug,
    name: it.name,
    tag: it.fashion.tag,
    note: it.fashion.note,
    mentions: it.mentions,
    afterparties: new Set(it.moments.map((m) => m.episodeId)).size,
    card: e ? { name: ep ? `${e.name}'s AFTERPARTY` : `${e.name} in the A–Z`, href: cardPath(e.slug) } : undefined,
    moments: it.moments.map((m) => ({ ...m, short: short(m.episodeId), polaroid: polaroidThumb(m.episodeId, 240) })),
  };
}

export function designerPageData(slug: string): FashionPageView | null {
  const it = designerBySlug.get(slug);
  if (!it) return null;
  const face = faceOf(it, 1024);
  const maker = it.fashion.maker;
  return {
    ...base(it, "designer"),
    polaroid: face.src,
    polaroidCredit: face.credit,
    maker: maker ? (maker.slug ? named(maker.name, maker.slug) : { name: maker.name }) : undefined,
    // The looks they made, then the looks they wore themselves (Leigh Bowery's own looks are his designs too).
    looks: [
      ...FASHION_LOOKS.filter((l) => l.fashion.look?.designers.some((d) => d.slug === slug)),
      ...FASHION_LOOKS.filter((l) => l.fashion.look?.who?.slug === slug && !l.fashion.look.designers.some((d) => d.slug === slug)),
    ]
      .slice(0, 24)
      .map(lookCard)
      .concat(FASHION_LOOKS.length ? [] : photoLooksOf(slug).map(lookCard)),
    tags: tagsOf(it, new Set([slug, maker?.slug ?? ""])),
    more: neighbours(FASHION_DESIGNERS, (d) => d.slug === slug, 12).map((d) => ({ slug: d.slug, name: d.name, polaroid: faceOf(d, 240).src })),
    // Who or what it is, where and when (src/data/designer-facts.ts, 17 Dec 2026).
    about: DESIGNER_FACTS[slug]?.about,
    where: DESIGNER_FACTS[slug]?.where,
    when: DESIGNER_FACTS[slug]?.when,
    aboutSource: DESIGNER_FACTS[slug]?.source,
  };
}

export function shopPageData(slug: string): FashionPageView | null {
  const it = shopBySlug.get(slug);
  if (!it) return null;
  const facts = SHOP_FACTS[slug];
  const rx = shopWords(it);
  const looks = FASHION_LOOKS.filter((l) =>
    entityBySlug[l.slug]?.refs.some((r) => rx.test(`${r.name} ${r.heard ?? ""} ${r.context ?? ""} ${r.fashion ?? ""}`)),
  );
  return {
    ...base(it, "shop"),
    photo: SHOP_PHOTOS[slug],
    where: facts?.where,
    when: facts?.when,
    about: facts?.about,
    band: shopBandOf(slug, facts?.pin),
    looks: looks.slice(0, 24).map(lookCard),
    tags: tagsOf(it, new Set([slug])),
    more: neighbours(FASHION_SHOPS, (s) => s.slug === slug, 12).map((s) => ({ slug: s.slug, name: s.name, photo: SHOP_PHOTOS[s.slug]?.src })),
  };
}
