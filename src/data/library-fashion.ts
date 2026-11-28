// Fashion & outfits (Lisa, 24 Nov 2026: "a fashion & outfits category for library - as a pre-step before we re-launch
// wardrobe"). A Library category of its own, next to the Publications: every look the hosts and guests wear on camera,
// every outfit told in the stories, the designers and labels, and the shops they were bought in.
//
// Built from the episode indexes (entities.ts), so a new Afterparty fills it by itself:
// - On camera: each Mood row timed "On camera" (the hosts' and the guest's looks on the episode's mood board).
// - Looks & outfits: every other Mood row that is something worn (closet.ts finds a garment in it, or the name says look,
//   outfit, costume, drag, hair, make-up...). WORN / NOT_WORN below fix the few the rule gets wrong.
//   (fashion-words.ts holds the garment words, so the Library never has to build the Wardrobe's pieces.)
// - Designers & labels: closet.ts DESIGNERS (cards a note calls a designer, label or couture house) + LABELS below.
// - Shops & boutiques: cards a note calls a boutique, department store or vintage/thrift shop + SHOPS below.
//
// Wardrobe (/wardrobe, hidden until it relaunches) can reuse this: FASHION_LOOKS carries each look's colours, its pieces
// (garment words), whose look it is and the designers its story names; closet.ts PIECES splits the same looks into pieces.
import type { CollectionItem, Shelf } from "./collections";
import { afterpartyOf, entities, entityBySlug, entityFor, type Entity, type Ref } from "./entities";
import { episodeById } from "./episodes";
import { DESIGNERS, slotOf, type Slot } from "./fashion-words";
import { LOOK_OUTFITS, LOOK_PHOTO_COLOURS } from "./look-outfits";

// Lisa, 28 Nov 2026: "take off on camera and rooms, move looks to the bottom of the list". The on-camera looks stay in
// FASHION_LOOKS for the Wardrobe; the Library shows only the looks told in the stories (LIBRARY_LOOKS).
export const FASHION_SHELVES: Shelf[] = [
  { key: "designers", label: "Designers & labels" },
  { key: "shops", label: "Shops & boutiques" },
  { key: "looks", label: "Looks & outfits" },
];

export type FashionLook = {
  /** The look's colours (#hex), sampled from the story or the screenshots - the cover's fabric swatches. */
  palette: string[];
  /** What is worn, in words (the fashion note, or the look's name when that is all there is). */
  worn: string;
  /** Whose look it is, when known (a host, the guest, or someone the story names). */
  who?: { name: string; slug?: string | undefined } | undefined;
  /** The episode it is in, e.g. "s01e01", and its code "S01E01". */
  episode: string;
  code: string;
  /** The Wardrobe rails it dresses (head, top, bottom, feet, extra), from the garment words in it. */
  rails: string[];
  /** The look dressed on the mannequin: per rail, the first garment named and its colour. */
  outfit: Partial<Record<Slot, { label: string; hex: string; full?: boolean | undefined }>>;
  /** Designers and labels its story names (slugs on Designers & labels). */
  designers: { slug: string; name: string }[];
};

export type FashionItem = CollectionItem & {
  fashion: {
    kind: "look" | "designer" | "shop";
    /** The cover's tag: On camera, Look, Designer, Label or Shop. */
    tag: string;
    /** The fashion note in words (what is worn; what the designer or shop is). */
    note: string;
    look?: FashionLook | undefined;
    /** A guest with an AFTERPARTY: their polaroid is the cover. */
    polaroidEpisode?: string | undefined;
    /** Whose face is on the cover: the designer themselves, or the maker of a label (Heatherette is Richie Rich's) - a person
     *  polaroid from src/data/person-portraits.ts by this slug when they have no AFTERPARTY. */
    face?: string | undefined;
    /** "Richie Rich's label" - when the cover shows the maker rather than the label. */
    maker?: { slug?: string | undefined; name: string } | undefined;
  };
};

import { isFashionItem } from "./collections-light";
export { isFashionItem };

// ---------- the rule-fixers (add a name here when the automatic rule gets one wrong) ----------

/** Mood rows the rule misses, but they are worn. */
const WORN = new Set([
  "James's Pippi Longstocking pigtails",
  "James's witchy-poo noses",
  "Michael Alig as the Silence of the Lambs moth",
  "Klaus Nomi's plastic raincoat and smoke bomb",
  "Larry LeGaspi's blue cocoon",
  "Kelly green club kid",
  "Miss Guy's paper fan-club jacket",
  "The defrocked-nun haircut",
  "Way Bandy's cat eye",
  "Jeremy Scott's Chernobyl collection",
  "Joey and Adrian wrapped in cellophane",
  "Walt the dragonfly on the Limelight stage",
  "Tap-dancing in goggles, snorkel and flippers",
  "Diamonds under her nose",
  "Pigtails and fake blood at 4am",
  "Michael's orange nose on Geraldo",
  "80s rigid tailoring vs 90s deconstruction",
  "The House of Donna Karan alien reveal",
  "Club Kids' lunchboxes",
]);
/** Mood rows the rule catches, but they are a room, a thing or a moment - not something worn. */
const NOT_WORN = new Set([
  "Palladium generator room",
  "Peace signs out the back window",
  "Quaaludes at Studio 54",
  "Raspberry Smash",
  "Liberace's white-piano party",
  "Le Déjeuner sur l'herbe",
  "The Bolt (Fragonard)",
  "Grace Jones Sound Factory poster",
  "Steve Mass's door rules",
  "Black key-ring keys",
  "Arms in the air for 'It's Raining Men'",
  "Elyssa's mother's 1950s movie musicals",
  "Ann Magnuson's accordion elevator",
  "Dancing on the lip of a volcano",
  "The limo driver's two fingers",
  "Turkish lamps from Istanbul",
  "Student desks and thrift-store couches",
  "Wren's Xeroxed face on the walls",
  "Fiorucci's windows",
  "Stephen Sprouse's window at Area",
  "Park's bunker decadence",
  "Pravda's Bauhaus-style night",
  "Field's cigarette at the ball",
  "Fashion show where Warhol first noticed James",
  "Paper fashion show at Limelight",
  "Houses dressed by designers at the Love Ball",
  "Hemlines rising above the knee",
  "Garment racks in the fashion closet",
  "Bathtubs full of clothes",
  "Palladium glass steps lit from below",
  "Interviewing McQueen in bed",
  "Headphones on in the fashion world",
  "Press kits all over the apartment",
  "Silk and stain-removal lessons at her mother's dry cleaner",
  "The Continental Baths: wicker, palms and black lacquer",
  "Rupert Everett on the Peninsula roof",
  "No candy canes in I Want Candy",
  "The middle-aged bald club",
]);
/** Cards closet.ts counts as designers that are not fashion (interiors, clubs, graphics, collectors). */
const NOT_DESIGNERS = new Set(["anne-bass", "colleen-weinstein", "shawn-hausman", "nick-egan"]);
/** Labels, houses, makers and brands no note calls a designer. */
const LABELS = [
  "Abercrombie & Fitch",
  "Andrew Logan",
  "Balenciaga",
  "Bernadette Corporation",
  "Charles Jourdan",
  "Gucci",
  "Maison Margiela",
  "Manic Panic",
  "Polo Jeans",
  "Stephen Jones",
  "Swatch",
  "Zuzii",
];
/** Shops the guests bought, sold, worked or window-shopped in. */
const SHOPS = [
  "Barneys New York",
  "Bergdorf Goodman",
  "Bloomingdale's",
  "Browns",
  "Charivari",
  "Diane B (SoHo shop)",
  "Fiorucci",
  "Henri Bendel",
  "Ibiza (boutique)",
  "If Boutique (SoHo)",
  "Jax",
  "Lee's Mardi Gras",
  "Macy's",
  "Parco",
  "Patricia Field gallery (ArtFashion)",
  "Patricia Field store, 8th Street",
  "Patricia Field store, Bowery",
  "Pop Shop",
  "Reade Street shoe warehouse",
  "Revenge (East Village shop)",
  "Saks Fifth Avenue",
  "Salvation Army",
  "Screaming Mimi's",
  "Sears",
  "Susan Bennis Warren Edwards",
  "The Pants Pub, Washington Place",
  "Thompson Street store",
  "Trash and Vaudeville",
  "Ultimo (Chicago)",
  "West Broadway store",
  "Worlds End",
];
const SHOP_NOTE = /\b(boutique|department store|vintage clothing|thrift)\b/i;

// ---------- building the shelf ----------

const codeOf = (id: string) => {
  const ep = episodeById(id);
  return `S${String(ep.season).padStart(2, "0")}E${String(ep.episode).padStart(2, "0")}${ep.part ?? ""}`;
};
const momentsOf = (refs: Ref[]): CollectionItem["moments"] =>
  refs
    .filter((r) => r.episode)
    .map((r) => {
      const ep = episodeById(r.episode as string);
      return { episodeId: ep.id, code: `S${ep.season}E${ep.episode}${ep.part ?? ""}`, guest: ep.guest, time: r.time, context: r.context };
    });
const baseOf = (e: Entity, shelf: string, refs: Ref[] = e.refs): CollectionItem => ({
  slug: e.slug,
  name: e.name,
  shelf,
  link: e.link ?? "",
  mentions: refs.reduce((n, r) => n + r.mentions, 0),
  moments: momentsOf(refs),
});
const noteOf = (e: Entity) => e.refs.map((r) => r.fashion).find((f) => f && !/^(See Mood|Worn or shown in the episode)/i.test(f)) ?? "";

const HOSTS: Record<string, string> = { James: "James St. James", Fenton: "Fenton Bailey", Randy: "Randy Barbato" };
const PEOPLE_BY_FIRST = new Map<string, string>();
for (const e of entities)
  if (e.category === "Person")
    for (const x of e.refs) {
      const k = `${x.episode}|${e.name.split(" ")[0]}`;
      if (!PEOPLE_BY_FIRST.has(k)) PEOPLE_BY_FIRST.set(k, e.name);
    }
/** "<First>'s ..." -> that host, or the episode's guest, or a person the episode names. */
function whoseLook(r: Ref): FashionLook["who"] {
  const m = /^(?:Young )?([A-Z][\w.-]+(?: [A-Z][\w.-]+)?)'s\b/.exec(r.name);
  if (!m) return undefined;
  // A full name wins over a first name: "Gene Malin's tuxedo" is Gene Malin, not Gene Kelly (Lisa, 27 Nov 2026).
  const full = m[1]!.includes(" ") ? entityFor(m[1]!) : undefined;
  if (full?.category === "Person") return { name: full.name, slug: full.slug };
  const first = m[1]!.split(" ")[0]!;
  const guest = r.episode ? episodeById(r.episode).guest : "";
  const name =
    HOSTS[first] ??
    (guest.split(/[ &]+/).includes(first) ? guest : undefined) ??
    PEOPLE_BY_FIRST.get(`${r.episode}|${first}`);
  return name ? { name, slug: entityFor(name)?.slug } : undefined;
}

/** The rails a look dresses: garment words in its name, what was heard, its fashion note and its colour names. */
function railsOf(e: Entity): string[] {
  const out = new Set<string>();
  for (const r of e.refs as (Ref & { colours?: string[] })[])
    for (const bit of [r.name, r.heard, r.fashion ?? "", ...(r.colours ?? []).map((c) => c.replace(/#\w+$/, ""))]
      .flatMap((t) => t.split(/\s*(?:,|;|\/| and | with )\s*/)))
      if (!/^(Worn or shown in the episode)$/i.test(bit)) {
        const s = slotOf(bit);
        if (s) out.add(s.slot);
      }
  return [...out];
}

/** The look on the mannequin. Colours named after a piece come first ("patent heel #0B0B0B" dresses the feet), then the
 *  garments in its words, coloured by a colour word they share with the palette, or the palette in order. */
/** A piece's words as a label: no leading "a"/"the"/"then", no stray brackets or stops. */
const tidy = (w: string) =>
  w
    .trim()
    .replace(/^(?:(?:a|an|the|then|not|and)\s+)+/i, "")
    .replace(/^[\s(\[.,:;-]+|[\s)\].,:;-]+$/g, "")
    .replace(/\(([^)]*)$/, "$1")
    .replace(/\.\s+/g, " ");

function outfitOf(e: Entity, palette: string[]): FashionLook["outfit"] {
  const out: FashionLook["outfit"] = {};
  const named: { name: string; hex: string }[] = [];
  for (const r of e.refs as (Ref & { colours?: string[] })[])
    for (const c of r.colours ?? []) {
      const m = /^(.*?)\s*(#[0-9a-fA-F]{6})$/.exec(c);
      if (m && !ROOM.test(m[1]!)) named.push({ name: m[1]!, hex: m[2]! });
    }
  // What the guest says was worn comes first ("Gibson girl gown" is a dress, whatever the colour notes call the fabric);
  // a colour note only fills a rail the words leave empty (Lisa, 27 Nov 2026: Eltinge's gown was drawn as a top and trousers).
  let next = 0;
  const r = e.refs[0]!;
  const words = [r.fashion ?? "", r.heard, r.name]
    .filter((t) => t && !/^(Worn or shown in the episode|—)$/i.test(t))
    // "(not a tutu and tiara)", "not the best wigs": what they did NOT wear stays off the mannequin.
    .map((t) => t.replace(/\(\s*not\b[^)]*\)/gi, " "))
    .flatMap((t) => t.split(/\s*(?:,|;|\/| - | – | and | with | over | under )\s*/))
    .filter((t) => !/^\s*not\b/i.test(t));
  const notWorn = (
    [r.fashion ?? "", r.context].join(" ").match(/\b(?:not|no(?! one\b| longer\b| matter\b| doubt\b)|rather than|instead of)\b(?:\s+[^\s,;.:)]+){1,6}/gi)?.join(" ") ?? ""
  ).toLowerCase();
  for (const w of words) {
    const s = slotOf(w);
    if (!s || out[s.slot] || ROOM.test(w) || notWorn.includes(tidy(w).toLowerCase())) continue;
    const shared = named.find((c) => c.name.split(/\s+/).some((x) => x.length > 3 && new RegExp(`\\b${x.replace(/[^\w-]/g, "")}\\b`, "i").test(w)));
    const hex = shared?.hex ?? palette[next++ % Math.max(palette.length, 1)] ?? "#111111";
    out[s.slot] = { label: tidy(w), hex, full: s.full };
  }
  for (const c of named) {
    const s = slotOf(c.name);
    const denied = c.name.split(/[\s-]+/).some((x) => /^\w{3,}$/.test(x) && slotOf(x) && new RegExp(`\\b${x}`, "i").test(notWorn));
    if (s && !out[s.slot] && !denied) out[s.slot] = { label: c.name, hex: c.hex, full: s.full };
  }
  // A dress covers the bottom rail.
  if (out.top?.full) delete out.bottom;
  // Nothing garment-shaped named ("Kelly green club kid"): dress the form in the look's colours, top and trousers.
  if (!Object.keys(out).length && palette.length) {
    out.top = { label: "look", hex: palette[0]! };
    out.bottom = { label: "trousers", hex: palette[1] ?? palette[0]! };
  }
  return out;
}

const LOOK_WORDS = /\b(looks?|outfits?|costumes?|dress(ed|es)?|drag|gowns?|wear|wore|worn|clothes|headpiece|uniform|hair|make-?up|wigs?|couture|chic|glam(our)?)\b/i;
const isWorn = (e: Entity) =>
  WORN.has(e.name) || (!NOT_WORN.has(e.name) && (railsOf(e).length > 0 || LOOK_WORDS.test(`${e.name} ${e.refs.map((r) => r.fashion ?? "").join(" ")}`)));

// A colour sampled from the room behind them (the wallpaper, the bookshelf, the mic) is not part of the look.
const ROOM = /\b(curtains?|walls?|wallpaper|sunflowers?|wood|posters?|bookshel(f|ves)|books?|shel(f|ves)|library|spines?|mic|microphone|lamps?|glow|office|chairs?|panels?|sofa|couch|backdrop|painting|mural|sky|pillows?|orchids?|cabinet|window|floor|plants?|leaf|door|room|desk|rug|carpet|tiles?|brick|neon sign|screen|figure)\b/i;
const hexesOf = (r: Ref & { colours?: string[] }) => {
  const all = (r.colours ?? []).flatMap((c) => {
    const m = /^(.*?)\s*(#[0-9a-fA-F]{6})$/.exec(c);
    return m ? [{ name: m[1]!, hex: m[2]! }] : [];
  });
  const worn = all.filter((c) => !ROOM.test(c.name));
  return (worn.length ? worn : all).map((c) => c.hex);
};

const designersIn = (text: string) =>
  DESIGNERS.filter((d) => !NOT_DESIGNERS.has(d.slug) && d.rx.test(text)).map((d) => ({ slug: d.slug, name: d.name }));

const guestWho = (id: string): FashionLook["who"] => {
  const name = episodeById(id).guest;
  return { name, slug: entityFor(name)?.slug };
};

function lookItem(e: Entity, shelf: "on-camera" | "looks" | "rooms"): FashionItem {
  const r = e.refs[0] as Ref & { colours?: string[] };
  const worn = (r.fashion && !/^Worn or shown in the episode$/i.test(r.fashion) ? r.fashion : r.heard && r.heard !== "—" ? r.heard : e.name).trim();
  const look: FashionLook = {
    palette: LOOK_PHOTO_COLOURS[e.slug] ?? [...new Set(e.refs.flatMap(hexesOf))].slice(0, 6),
    worn,
    // On camera it is a host or the episode's guest ("Billy" is William Norwich, "Walt" is Waltpaper).
    who: whoseLook(r) ?? (shelf === "on-camera" ? guestWho(r.episode!) : undefined),
    episode: r.episode!,
    code: codeOf(r.episode!),
    rails: railsOf(e),
    outfit: {},
    designers: [],
  };
  // A look with a real photo wears what the photo shows (src/data/look-outfits.ts); the rest are dressed from the words.
  look.outfit = LOOK_OUTFITS[e.slug] ?? outfitOf(e, look.palette);
  // The designers a look's story names - not the wearer themselves (Patricia's own look isn't "by Patricia Field").
  look.designers = designersIn(`${e.name} ${r.heard} ${r.context} ${r.fashion ?? ""}`).filter((d) => d.slug !== look.who?.slug);
  return { ...baseOf(e, shelf), fashion: { kind: "look", tag: shelf === "on-camera" ? "On camera" : shelf === "rooms" ? "Mood" : "Look", note: worn, look } };
}

const byMentions = (a: CollectionItem, b: CollectionItem) => b.mentions - a.mentions || a.name.localeCompare(b.name);
const epOrder = (a: FashionItem, b: FashionItem) => (a.fashion.look!.code < b.fashion.look!.code ? -1 : a.fashion.look!.code > b.fashion.look!.code ? 1 : a.name.localeCompare(b.name));

const moods = entities.filter((e) => e.category === "Mood");
const onCamera = moods.filter((e) => e.refs.some((r) => r.time === "On camera"));
const inStories = moods.filter((e) => !e.refs.some((r) => r.time === "On camera") && isWorn(e));

/** Every look and outfit, on camera and in the stories - for the Wardrobe to dress from. */
export const FASHION_LOOKS: FashionItem[] = [
  ...onCamera.map((e) => lookItem(e, "on-camera")).sort(epOrder),
  ...inStories.map((e) => lookItem(e, "looks")).sort(byMentions),
];

const withPolaroid = (e: Entity) => afterpartyOf(e);

/** A label wears its maker's polaroid (Lisa, 27 Nov 2026: "designers needs pages and polaroids"). Label slug -> maker slug. */
const LABEL_MAKERS: Record<string, string> = {
  heatherette: "richie-rich",
  richerette: "richie-rich",
  villionaire: "richie-rich",
  poplux: "richie-rich",
  "house-of-field": "patricia-field",
  "house-of-mugler": "thierry-mugler",
  "polo-jeans": "ralph-lauren",
};
/** Labels whose founder has no card of their own: label slug -> the founder's person polaroid (PERSON_PORTRAITS) and
 * name (Lisa, 28 Nov 2026: "designers & labels need cover pictures"). */
const LABEL_FOUNDERS: Record<string, { face: string; name: string }> = {
  chanel: { face: "coco-chanel", name: "Coco Chanel" },
  gucci: { face: "guccio-gucci", name: "Guccio Gucci" },
  balenciaga: { face: "cristobal-balenciaga", name: "Cristóbal Balenciaga" },
  "comme-des-garc-ons": { face: "rei-kawakubo", name: "Rei Kawakubo" },
  bodymap: { face: "stevie-stewart-and-david-holah", name: "Stevie Stewart & David Holah" },
};
/** Labels whose makers are a guest pair or a guest known by a first name: the label slug -> that AFTERPARTY. */
const LABEL_AFTERPARTY: Record<string, { episode: string; name: string }> = {
  "manic-panic": { episode: "s05e10", name: "Tish & Snooky" },
  zuzii: { episode: "s03e08", name: "Larry Tee" },
};

function faceOf(e: Entity): Pick<FashionItem["fashion"], "polaroidEpisode" | "face" | "maker"> {
  const own = withPolaroid(e);
  if (own) return { polaroidEpisode: own, face: e.slug };
  const by = LABEL_AFTERPARTY[e.slug];
  if (by) return { polaroidEpisode: by.episode, maker: { name: by.name } };
  const m = LABEL_MAKERS[e.slug] ? entityBySlug[LABEL_MAKERS[e.slug]!] : undefined;
  if (m) return { polaroidEpisode: withPolaroid(m), face: m.slug, maker: { slug: m.slug, name: m.name } };
  const f = LABEL_FOUNDERS[e.slug];
  if (f) return { face: f.face, maker: { name: f.name } };
  return { face: e.slug };
}

export const FASHION_DESIGNERS: FashionItem[] = (() => {
  const seen = new Set<string>();
  const shops = new Set(SHOPS);
  const out: FashionItem[] = [];
  const add = (e: Entity | undefined) => {
    if (!e || seen.has(e.slug) || shops.has(e.name) || NOT_DESIGNERS.has(e.slug)) return;
    seen.add(e.slug);
    out.push({ ...baseOf(e, "designers"), fashion: { kind: "designer", tag: e.category === "Person" ? "Designer" : "Label", note: noteOf(e), ...faceOf(e) } });
  };
  for (const d of DESIGNERS) add(entityBySlug[d.slug]);
  for (const n of LABELS) add(entityFor(n));
  return out.sort(byMentions);
})();

export const FASHION_SHOPS: FashionItem[] = (() => {
  const named = SHOPS.map((n) => entityFor(n)).filter((e): e is Entity => !!e);
  const auto = entities.filter((e) => (e.category === "Location" || e.category === "Organisation") && e.refs.some((r) => SHOP_NOTE.test(r.fashion ?? "")));
  const seen = new Set<string>();
  return [...named, ...auto]
    .filter((e) => !seen.has(e.slug) && seen.add(e.slug))
    .map((e): FashionItem => ({ ...baseOf(e, "shops"), fashion: { kind: "shop", tag: "Shop", note: noteOf(e), polaroidEpisode: withPolaroid(e) } }))
    .sort(byMentions);
})();

/** The looks on the Library's shelf and with a page of their own: the outfits in the stories (not the on-camera looks). */
export const LIBRARY_LOOKS: FashionItem[] = FASHION_LOOKS.filter((l) => l.shelf === "looks");

/** The moods that aren't worn: rooms, décor, objects and moments (Club USA's giant slide, Dalí's pool of dead lobsters). */
export const FASHION_MOODS: FashionItem[] = moods.filter((e) => !e.refs.some((r) => r.time === "On camera") && !isWorn(e)).map((e) => lookItem(e, "rooms")).sort(byMentions);

/** The Fashion & outfits shelf of the Library, shelf by shelf. */
export const fashionShelf: FashionItem[] = [...FASHION_DESIGNERS, ...FASHION_SHOPS, ...LIBRARY_LOOKS];

// Outfits and on-camera looks are still in development (Lisa, 28 Nov 2026: "we don't show outfits in guest libaries or
// anywhere and on camera anymore. in libary, take outfits and on camera off"). The data stays here for the Wardrobe;
// the site shows only the shelves below. Set LOOKS_SHOWN (src/data/collections-light.ts) to true to bring them back.
import { LOOKS_SHOWN } from "./collections-light";
export { LOOKS_SHOWN };
const HIDDEN_SHELVES = new Set(LOOKS_SHOWN ? [] : ["on-camera", "looks"]);
/** The Fashion shelves the Library and the guest Libraries show. */
export const LIBRARY_FASHION_SHELVES: Shelf[] = FASHION_SHELVES.filter((s) => !HIDDEN_SHELVES.has(s.key));
/** The Fashion items the Library and the guest Libraries show. */
export const libraryFashion: FashionItem[] = fashionShelf.filter((i) => !HIDDEN_SHELVES.has(i.shelf));
/** The looks the site links to and lists (none while LOOKS_SHOWN is false). */
export const SHOWN_LOOKS: FashionItem[] = LOOKS_SHOWN ? LIBRARY_LOOKS : [];
