import { entities, entityFor, OWN_CARD, type Entity, type Ref } from "../data/entities";
import { CHARACTERS } from "@/data/characters";
import { registerFullLinks } from "./link-index";

// Cross-connects the cards: a known name written inside another card's text (context or fashion note)
// becomes a link to its own card, and every card lists the other cards that name it.
// Conservative on purpose - only names that can't be ordinary words.

const COMMON = new Set([
  "mother", "heaven", "area", "punk", "disco", "house", "pop", "soul", "jazz", "funk", "rock", "the club", "club", "ones",
  "planets", "tunnel", "the tunnel", "limelight", "palladium", "paradise", "pyramid", "saint", "america", "europe",
  "vogue", "details", "interview", "paper", "the face", "face", "time", "life", "people", "glamour", "elle", "nest",
  "madame", "drag", "fashion", "mood", "money", "candy", "kids", "the kids", "the ritz", "ritz", "boy", "the boy",
  "ballroom", "the ballroom", "downtown", "uptown", "the saint", "trash", "white trash", "the gallery", "gallery", "the loft", "loft", "nells",
  // A first name alone ("Joseph (Luis's friend)", S1E8) is never linked in running text (13 Dec 2026, "Born Joseph DiNicola").
  "joseph",
  // Same for "Jennifer (James's roommate)", S1E3: Jennifer Goode on Jean-Michel Basquiat's page is someone else (16 Dec 2026).
  "jennifer",
]);

const SKIP_CATS = new Set(["Mood"]);

/** Names (as written on the cards) that may be turned into links, longest first. */
const linkable: { text: string; slug: string }[] = (() => {
  const out = new Map<string, string>();
  for (const e of entities) {
    if (SKIP_CATS.has(e.category)) continue;
    if (/\(S\d{2}E\d{2}\)/i.test(e.name)) continue;
    if (OWN_CARD.has(e.name)) continue; // "Berlin" in a text stays the city's link
    const names = new Set<string>([e.name.replace(/\s*\([^)]*\)/g, "").trim()]);
    for (const n of names) {
      if (!n || !/^[A-Z0-9]/.test(n)) continue;
      const words = n.split(/\s+/);
      const single = words.length === 1;
      if (COMMON.has(n.toLowerCase())) continue;
      if (single && (n.length < 5 || (e.category !== "Person" && n.length < 6))) continue;
      if (!out.has(n)) out.set(n, e.slug);
    }
  }
  return [...out.entries()].map(([text, slug]) => ({ text, slug })).sort((a, b) => b.text.length - a.text.length);
})();

// Names grouped by their first two letters, longest first. linkNames walks the text once and only tries the
// names that start with the letters in front of it. (One giant regex of every name did the same job but took
// most of a second on the server and helped make it time out while starting up.)
const byStart = new Map<string, { text: string; slug: string }[]>();
for (const l of linkable) {
  const key = l.text.slice(0, 2);
  const list = byStart.get(key) ?? [];
  list.push(l); // linkable is already longest first
  byStart.set(key, list);
}
// A name only counts as a whole word: no letter, digit, "_" or "-" right before or after it.
// (Character codes instead of a regex per letter - speed, 4 Dec 2026: this runs over every card's text at server start.)
const isWordCode = (c: number) =>
  (c >= 48 && c <= 57) || (c >= 65 && c <= 90) || (c >= 97 && c <= 122) || c === 95 || c === 45;
const isWordAt = (text: string, i: number) => i >= 0 && i < text.length && isWordCode(text.charCodeAt(i));

export type Segment = { text: string; slug?: string };

/** Split text into plain parts and linked names (each name linked once; never the card itself). */
export function linkNames(text: string, selfSlug?: string): Segment[] {
  if (!text || linkable.length === 0) return [{ text }];
  const out: Segment[] = [];
  const seen = new Set<string>();
  let last = 0;
  let i = 0;
  while (i < text.length) {
    const c = text.charCodeAt(i);
    // Every linkable name starts with a capital or a digit (see linkable above), so other letters are skipped at once.
    const canStart = ((c >= 65 && c <= 90) || (c >= 48 && c <= 57)) && !isWordAt(text, i - 1);
    const found = canStart
      ? byStart
          .get(text.slice(i, i + 2))
          ?.find((l) => text.startsWith(l.text, i) && !isWordAt(text, i + l.text.length))
      : undefined;
    if (!found) {
      i++;
      continue;
    }
    const { slug } = found;
    if (slug !== selfSlug && !seen.has(slug)) {
      seen.add(slug);
      if (i > last) out.push({ text: text.slice(last, i) });
      out.push({ text: found.text, slug });
      last = i + found.text.length;
    }
    i += found.text.length;
  }
  if (last < text.length) out.push({ text: text.slice(last) });
  return out;
}

// STORY BOXES (Lisa, 12 Dec 2026, baseline for all pages: "make the bold words in story on all pages clickable to their
// pages"): a story or story timeline is our own writing, so there a name that has a page links even when it is an everyday
// word elsewhere (Palladium, the Tunnel, Details, Paper, Area, Mother) or a short one (Xenon, Mars, CBGB, Paris, SoHo).
// Two guards keep ordinary words out: a name inside a longer name stays plain ("Creative Time", "Floral Park", "Love Shack"),
// and STORY_SKIP lists the words a story uses in another sense. A "The ..." name also matches "the ..." in a sentence.
const STORY_SKIP = new Set([
  "David", "Lee", "Gary", "Max", "X", "Out", "Vice", "Go", "Steps", "Ran", "Bad", "Smash", "ABC", "Oasis", "Glamour",
  "Downtown", "Time", "Love", "Wings", "Park", "Heaven", "Punk", "Disco", "House", "Pop", "Soul", "Jazz", "Funk", "Rock",
  "Club", "The Club", "Ones", "People", "Life", "Face", "Fashion", "Drag", "Mood", "Money", "Candy", "Boy", "The Boy",
  "Madame", "Nest", "America", "Paradise", "Saint", "The Kids", "Uptown", "Ballroom", "The Ballroom", "Gallery",
  "The Gallery", "Vogue", "Jennifer",
]);
const STORY_SHORT: Record<string, string> = {
  "The Pyramid": "pyramid-club",
  Pyramid: "pyramid-club",
  Interview: "interview-magazine",
  Roseland: "roseland-ballroom",
  Mugler: "thierry-mugler",
  "Pat Field": "patricia-field",
  "Daily News": "new-york-daily-news",
  Blitz: "blitz-club",
  "The Met": "metropolitan-museum-of-art",
  FIT: "fashion-institute-of-technology",
  Warhol: "andy-warhol",
  Basquiat: "jean-michel-basquiat",
  "Lincoln Palsgrove": "lincoln-palsgrove-iv",
  "Hattie Hathaway": "brian-butterick",
  "Luis Xtravaganza": "luis-camacho",
  "Billy Norwich": "william-norwich",
  "Pat Briggs": "patrick-briggs",
  "Arnie Baskin": "arnold-arnie-baskin",
  "Fat Tony": "dj-fat-tony",
  // Birth names that our stories use before the stage name (13 Dec 2026, story-name pages batch 1).
  "John McLoughlin": "john-sex",
  "Ming Vauze": "benjamin-liu",
  "Allan Solomon": "allan-carr",
  // Characters with no page of their own link to the person who plays them (Lisa, 16 Dec 2026, src/data/characters.ts):
  // added below from CHARACTERS.
  // Marlene Dietrich's songs (Lisa, 13 Dec 2026): the cards carry her name in front.
  "Falling in Love Again": "marlene-dietrich-falling-in-love-again",
  "Lili Marleen": "marlene-dietrich-lili-marleen",
  // The film keeps its year in its card name, so "a hustler" in a scene text stays plain (In memoriam catch-up, 19 Dec 2026).
  "The Hustler": "hustler-1961-film",
};
const linkableText = new Set(linkable.map((l) => l.text));
const storyLinkable: { text: string; slug: string; lower?: string }[] = (() => {
  const out = new Map<string, string>();
  for (const e of entities) {
    if (SKIP_CATS.has(e.category)) continue;
    if (/\(S\d{2}E\d{2}\)/i.test(e.name)) continue;
    if (OWN_CARD.has(e.name)) continue;
    const n = e.name.replace(/\s*\([^)]*\)/g, "").trim();
    if (!n || !/^[A-Z0-9]/.test(n) || /^[\d\s]+$/.test(n) || linkableText.has(n) || STORY_SKIP.has(n) || n.length < 2) continue;
    if (!out.has(n)) out.set(n, e.slug);
  }
  // Short forms a story uses for a page's name (the full name links by itself).
  for (const [text, slug] of Object.entries(STORY_SHORT)) if (!out.has(text) && entityFor(slug)) out.set(text, entityFor(slug)!.slug);
  for (const c of CHARACTERS) if (!out.has(c.name) && entityFor(c.by)) out.set(c.name, entityFor(c.by)!.slug);
  return [...out.entries()]
    .map(([text, slug]) => ({ text, slug, ...(text.startsWith("The ") ? { lower: `t${text.slice(1)}` } : {}) }))
    .sort((a, b) => b.text.length - a.text.length);
})();
// A capitalised word right next to a name makes it part of a longer name ("Creative Time"); "the", "The" and "A" don't.
// Small joining words inside a title count as part of it ("Works on Paper", "Café de Paris", "Charles of the Ritz").
const capWordBefore = (text: string, i: number) => {
  const before = text.slice(Math.max(0, i - 50), i);
  const m = /([A-Za-z\u00C0-\u024F'’.&-]+)\s+(?:(?:of|on|de|du|des|la|le)\s+(?:the\s+)?)?$/.exec(before);
  if (!m) return false;
  const joined = m[0].trim() !== m[1];
  return /^[A-Z\u00C0-\u00DE]/.test(m[1]!) && (joined || !/^(The|A|An)$/.test(m[1]!));
};
const capWordAfter = (text: string, i: number) => {
  const after = text.slice(i, i + 40);
  return /^\s+(?:of\s+(?:the\s+)?)?[A-Z\u00C0-\u00DE0-9]/.test(after) && !/^\s+(?:I|A)\s/.test(after);
};

/** linkNames for a story box: every name with a page links, everyday words included (see STORY_SKIP above). */
export function linkStoryNames(text: string, selfSlug?: string): Segment[] {
  const base = linkNames(text, selfSlug);
  const seen = new Set(base.filter((s) => s.slug).map((s) => s.slug!));
  if (selfSlug) seen.add(selfSlug);
  const out: Segment[] = [];
  let at = 0; // where this segment starts in the whole text (the guards look past the segment's own ends)
  for (const seg of base) {
    const start = at;
    at += seg.text.length;
    if (seg.slug) {
      out.push(seg);
      continue;
    }
    const t = seg.text;
    let last = 0;
    let i = 0;
    while (i < t.length) {
      const c = t.charCodeAt(i);
      const canStart = ((c >= 65 && c <= 90) || (c >= 48 && c <= 57) || c === 116) && !isWordAt(t, i - 1);
      const found = canStart
        ? storyLinkable.find((l) => {
            const w = t.startsWith(l.text, i) ? l.text : l.lower && t.startsWith(l.lower, i) ? l.lower : null;
            if (!w || isWordAt(t, i + w.length)) return false;
            return !capWordAfter(text, start + i + w.length) && !capWordBefore(text, start + i);
          })
        : undefined;
      // A name of two or more capitalised words that a card answers to under another name ("Chi Chi Valenti" -> the
      // joint guest page, "Mike Todd Room" -> Michael Todd Room): the whole run of capitals, found through entityFor.
      if (!found && canStart && c !== 116) {
        const run = /^[A-Z\u00C0-\u00DE][\w\u00C0-\u024F'’.-]*(?:\s+[A-Z\u00C0-\u00DE][\w\u00C0-\u024F'’.-]*)+/.exec(t.slice(i));
        let name = run?.[0].replace(/['’]s$/, "").replace(/\.$/, "");
        const e = name && !capWordBefore(text, start + i) ? entityFor(name) : undefined;
        // "The Paris designer": the card is Paris, so only "Paris" links (a card called "The ..." keeps its "The").
        let skip = 0;
        if (e && name!.startsWith("The ") && !e.name.startsWith("The ")) {
          skip = 4;
          name = name!.slice(4);
        }
        if (e && !seen.has(e.slug) && !SKIP_CATS.has(e.category)) {
          seen.add(e.slug);
          if (i + skip > last) out.push({ text: t.slice(last, i + skip) });
          out.push({ text: name!, slug: e.slug });
          last = i + skip + name!.length;
          i = last;
          continue;
        }
      }
      if (!found) {
        i++;
        continue;
      }
      const w = t.startsWith(found.text, i) ? found.text : found.lower!;
      if (!seen.has(found.slug)) {
        seen.add(found.slug);
        if (i > last) out.push({ text: t.slice(last, i) });
        out.push({ text: w, slug: found.slug });
        last = i + w.length;
      }
      i += w.length;
    }
    if (last < t.length) out.push({ text: t.slice(last) });
  }
  return out;
}

/** Every card whose text names this entity (other cards only). */
export type NamedOn = { entity: Entity; ref: Ref };
const namedOnIndex: Map<string, NamedOn[]> = (() => {
  const idx = new Map<string, NamedOn[]>();
  for (const e of entities) {
    for (const r of e.refs) {
      for (const seg of linkNames(`${r.context ?? ""} ${r.fashion ?? ""}`, e.slug)) {
        if (!seg.slug) continue;
        const list = idx.get(seg.slug) ?? [];
        if (!list.some((x) => x.entity.slug === e.slug && x.ref.episode === r.episode)) list.push({ entity: e, ref: r });
        idx.set(seg.slug, list);
      }
    }
  }
  return idx;
})();

export const namedOn = (e: Entity): NamedOn[] => namedOnIndex.get(e.slug) ?? [];
export const namedOnCount = (name: string): number => {
  const e = entityFor(name);
  return e ? (namedOnIndex.get(e.slug)?.length ?? 0) : 0;
};

// EntityText's name links on every page that loads the A–Z (src/lib/link-index.tsx).
registerFullLinks({ linkNames, linkStoryNames });
