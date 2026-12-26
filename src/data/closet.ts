import { entities, entityFor, type Entity, type Ref } from "./entities";
import { episodes } from "./episodes";
import { linkNames } from "../lib/name-links";
import { DESIGNERS, SLOTS, slotOf, type Slot } from "./fashion-words";
import { MEMORIAM } from "./memoriam";
import { GUEST_LOOKS } from "./guest-looks";
import { COLOUR_MOODS, type Mode, type Option, type WardrobePiece } from "./wardrobe-light";

export { DESIGNERS, SLOTS, type Slot };
export { COLOUR_MOODS, MODES, verdict, type Mode, type Option, type WardrobePiece } from "./wardrobe-light";

// The Wardrobe (/wardrobe): every garment, accessory and bit of hair or make-up named in the episodes' looks (Mood rows, with
// their colours sampled from the stories and screenshots) and fashion notes, sorted onto five rails. Each piece keeps
// its source - episode, timestamp, look card - and the cards its story names, so the closet can be filtered by
// episode, guest or host, club, location, event, music, film/TV or colour.

/** A Wardrobe piece with its story text and the cards it touches (the page itself gets WardrobePiece). */
export type Piece = WardrobePiece & {
  text: string; // the story text, for matching designers
  tags: string[]; // slugs of every card the story touches (episode guest, people, clubs, places...)
};

const NOT_WORN = /\b(wallpaper|library|bookshel(f|ves)|shelf|studio|backdrop|office|curtain|stage|wall|window|poster|canvas|paint(ing)?|mic|lamp|candle|door|floor|sky|night|street|club|room|logo|book|newsprint|paper|ink|marker|flag|neon sign|can|tin|bathtub|piano|engine|aquarium|hallway|brick|elevator|tunnel|bunker|diner|pool|seat|rail|video|screen|table|tablecloth|bedsheet|bedding|invite|cover)\b/i;

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
// Jobs, awards and shops that merely mention clothes.
const NOT_A_PIECE = /\b(designers?|nominations?|awards?|photographers?|shops?|stores?|boutiques?|brands?|labels?|collections?|magazines?|company|department|editor|line|business|museum|exhibition|shade|model|defined|scene)\b/i;
/** Colour labels read "garment colour" ("wig platinum"): say it the natural way round ("Platinum wig"). */
const naturalColour = (name: string) => {
  const w = name.split(/\s+/);
  if (w.length < 2) return cap(name);
  const head = w[0]!;
  return slotOf(head) ? cap(`${w.slice(1).join(" ")} ${head}`) : cap(name);
};
const hexes = (r: Ref & { colours?: string[] }) =>
  (r.colours ?? []).flatMap((c) => {
    const m = /^(.*?)\s+(#[0-9a-fA-F]{6})$/.exec(c);
    return m ? [{ name: m[1]!, hex: m[2]! }] : [];
  });

const HOSTS: Record<string, string> = { James: "James St. James", Fenton: "Fenton Bailey", Randy: "Randy Barbato" };
const guestOf = (ep: string) => episodes.find((e) => e.id === ep)?.guest ?? "";

/** Whose look it is: "<First>'s on-camera look" -> that host or the episode's guest. */
function wearer(r: Ref): string | undefined {
  const m = /^(Young )?([A-Z][\w.-]+)'s\b/.exec(r.name);
  if (!m) return undefined;
  const first = m[2]!;
  const guest = guestOf(r.episode!);
  if (guest.split(/[ &]+/).includes(first)) return guest.includes("&") ? guest : guest;
  return HOSTS[first] ?? entities.find((e) => e.category === "Person" && e.name.split(" ")[0] === first && e.refs.some((x) => x.episode === r.episode))?.name;
}

function tagsFor(r: Ref, who?: string): string[] {
  const out = new Set<string>();
  const self = entityFor(r.name);
  if (self && r.category !== "Mood") out.add(self.slug);
  for (const seg of linkNames(`${r.name} ${r.context} ${r.fashion ?? ""}`)) if (seg.slug) out.add(seg.slug);
  const g = entityFor(guestOf(r.episode!));
  if (g) out.add(g.slug);
  if (who) {
    const w = entityFor(who);
    if (w) out.add(w.slug);
  }
  return [...out];
}

const refs: (Ref & { colours?: string[] })[] = (() => {
  const seen = new Set<Ref>();
  const all: (Ref & { colours?: string[] })[] = [];
  for (const e of entities)
    for (const r of e.refs)
      if (!seen.has(r)) {
        seen.add(r);
        all.push(r);
      }
  return all;
})();

export const PIECES: Piece[] = (() => {
  const out: Piece[] = [];
  const keys = new Set<string>();
  const push = (p: Omit<Piece, "id">) => {
    const k = `${p.episode}|${p.slot}|${p.label.toLowerCase()}`;
    if (keys.has(k)) return;
    keys.add(k);
    out.push({ ...p, id: `p${out.length}` });
  };
  for (const r of refs) {
    const isLook = r.category === "Mood";
    if (!isLook && !r.fashion) continue;
    const pal = hexes(r);
    const who = isLook ? wearer(r) : r.category === "Person" ? entityFor(r.name)?.name : undefined;
    const tags = tagsFor(r, who);
    const lookSlug = entityFor(r.name)?.slug;
    const base = { palette: pal.map((c) => c.hex), look: r.name, lookSlug, episode: r.episode!, time: r.time, who, tags, text: `${r.name} ${r.heard} ${r.context} ${r.fashion ?? ""}` };
    // 1. colours named after the piece they belong to ("patent heel #0B0B0B")
    for (const c of pal) {
      if (NOT_WORN.test(c.name) && !slotOf(c.name.replace(NOT_WORN, ""))) continue;
      const s = slotOf(c.name);
      if (s && !NOT_A_PIECE.test(c.name)) push({ ...base, label: naturalColour(c.name), slot: s.slot, full: s.full, hex: c.hex });
    }
    // 2. garments named in the look itself or in a fashion note ("Military caps, braces and leather")
    const text = isLook ? `${r.name}, ${r.heard}` : (r.fashion ?? "");
    if (/^(Worn or shown in the episode|Fashion designer|Fashion photographer|Model|Supermodel|Style icon|Department store)$/i.test(text.trim())) continue;
    for (const chunk of text.split(/\s*(?:,|\/|;| and | with | over | under | plus )\s*/)) {
      const c = chunk.replace(/\(.*?\)/g, "").replace(/[.:]/g, "").replace(/^(from|a|an|the|her|his|their|young \w+'s)\s+/i, "").replace(/\s+/g, " ").trim();
      if (c.length < 3 || c.length > 48 || c.split(" ").length > 6 || NOT_WORN.test(c) || NOT_A_PIECE.test(c)) continue;
      const s = slotOf(c);
      if (!s) continue;
      const own = pal.find((p) => c.toLowerCase().includes(p.name.split(" ")[0]!.toLowerCase()));
      push({ ...base, label: cap(c), slot: s.slot, full: s.full, hex: own?.hex ?? pal[0]?.hex });
    }
  }
  // The lookbooks (Lisa, 13 Dec 2026, Leigh Bowery: "start building the wardrobe"): an In memoriam page's looks bring their
  // pieces, each with the look it comes from and its year instead of an episode.
  for (const [slug, m] of Object.entries(MEMORIAM))
    for (const l of m.looks ?? []) {
      const who = entities.find((e) => e.slug === slug)?.name ?? slug;
      const first = m.first ?? who.split(" ")[0]!;
      const palette = (l.pieces ?? []).flatMap((x) => (x.hex ? [x.hex] : []));
      for (const x of l.pieces ?? [])
        out.push({ id: `p${out.length}`, label: x.label, slot: x.slot, full: x.full, hex: x.hex, palette, look: l.name, episode: "", time: "", who, from: `${first}'s looks · ${l.year}`, book: slug, tags: [slug], text: `${l.name} ${l.text} ${l.made ?? ""} ${x.label}` });
    }
  // A guest who is also a designer (Lisa, 25 Dec 2026, Waltpaper): the looks they MADE (src/data/guest-looks.ts) go under
  // Lookbooks and Designer only - no guest tag, so Guests & hosts keeps just what they wore. `worn` looks
  // (Ernie Glam, 26 Dec 2026) are the guest's own outfits: tagged with the guest, no maker named.
  for (const [slug, g] of Object.entries(GUEST_LOOKS))
    for (const l of g.looks) {
      const who = entities.find((e) => e.slug === slug)?.name ?? slug;
      const palette = (l.pieces ?? []).flatMap((x) => (x.hex ? [x.hex] : []));
      for (const x of l.pieces ?? [])
        out.push({ id: `p${out.length}`, label: x.label, slot: x.slot, full: x.full, hex: x.hex, palette, look: l.name, episode: "", time: "", who, from: `${g.first}'s looks · ${l.year}`, book: slug, tags: g.worn ? [slug] : [], text: `${l.name} ${l.text} ${l.made ?? (g.worn ? "" : who)} ${x.label}` });
    }
  return out;
})();

// ---- "Dress me for..." filters -------------------------------------------------------------------------------------

const CAT_OF: Record<string, Mode> = { Club: "Club", Location: "Location", Event: "Event", Music: "Music", Film: "Screen", TV: "Screen" };
const bySlug = new Map(entities.map((e) => [e.slug, e] as [string, Entity]));
const hostSlugs = new Set(["fenton-bailey", "randy-barbato", "james-st-james"]);


export function options(mode: Mode): Option[] {
  const count = new Map<string, number>();
  const add = (id: string) => count.set(id, (count.get(id) ?? 0) + 1);
  if (mode === "episode") PIECES.forEach((p) => p.episode && add(p.episode));
  else if (mode === "lookbook") PIECES.forEach((p) => p.book && add(p.book));
  else if (mode === "colour") PIECES.forEach((p) => p.hex && COLOUR_MOODS.forEach((m) => m.test(p.hex!) && add(m.id)));
  else if (mode === "designer") PIECES.forEach((p) => DESIGNERS.forEach((d) => d.rx.test(p.text) && add(d.slug)));
  else if (mode === "people")
    PIECES.forEach((p) => p.tags.forEach((t) => { const e = bySlug.get(t); if (e && (e.guest || hostSlugs.has(t))) add(t); }));
  else if (mode !== "all") PIECES.forEach((p) => p.tags.forEach((t) => CAT_OF[bySlug.get(t)?.category ?? ""] === mode && add(t)));
  const label = (id: string) =>
    mode === "episode"
      ? (() => { const e = episodes.find((x) => x.id === id)!; return `S${String(e.season).padStart(2, "0")}E${String(e.episode).padStart(2, "0")}${e.part ?? ""} · ${e.guest}`; })()
      : mode === "colour"
        ? COLOUR_MOODS.find((m) => m.id === id)!.label
        : mode === "designer"
          ? DESIGNERS.find((d) => d.slug === id)!.name
        : (bySlug.get(id)?.name ?? id).replace(/\s*\((?!S\d\dE\d\d)[^)]*\)/g, "");
  return [...count.entries()]
    .filter(([, n]) => n >= (mode === "designer" ? 1 : 3))
    .map(([id, n]) => ({ id, label: label(id), count: n }))
    .sort((a, b) => (mode === "episode" ? a.id.localeCompare(b.id) : b.count - a.count || a.label.localeCompare(b.label)));
}

export function piecesFor(mode: Mode, id: string): Piece[] {
  if (mode === "all" || !id) return PIECES;
  if (mode === "episode") return PIECES.filter((p) => p.episode === id);
  if (mode === "lookbook") return PIECES.filter((p) => p.book === id);
  if (mode === "designer") {
    const d = DESIGNERS.find((x) => x.slug === id);
    return d ? PIECES.filter((p) => d.rx.test(p.text)) : PIECES;
  }
  if (mode === "colour") {
    const m = COLOUR_MOODS.find((c) => c.id === id);
    return m ? PIECES.filter((p) => p.hex && m.test(p.hex)) : PIECES;
  }
  return PIECES.filter((p) => p.tags.includes(id));
}
