import { episodes, episodeIdOf, episodePath } from "./episodes";
import { registerFullLinks, type LinkCard } from "../lib/link-index";
import { EPISODE_REFS } from "./episode-refs";
import { guests, type Guest } from "./guests";
import { sceneEvents, type SceneEvent } from "./scene";
import { INTRO_NAMES, NIGHT_PARTS } from "./club-parts";
import { WRITTEN_BY } from "./written-by";
import { OTHER_WORKS } from "./made-by";
import { PERSON_PROFILES } from "./person-profiles";
import { MEMORIAM } from "./memoriam";
import { ALSO_GUEST } from "./afterparty-of";
import { isScreenEntity } from "./screen-kinds";

// One overview card per name, place, book, song, look... Every page links here.

export type Ref = {
  rank: number;
  mentions: number;
  category: string;
  name: string;
  heard: string;
  time: string;
  context: string;
  link: string;
  status: string;
  fashion?: string;
  episode?: "s06e01" | "s01e01" | "s01e02" | "s01e03" | "s02e03" | "s03e01" | "s03e06" | "s04e08" | "s05e06" | "s01e07" | "s06e03" | "s05e04" | "s04e10" | "s02e08" | "s05e03" | "s06e08" | "s02e06" | "s01e04" | "s02e04" | "s06e07" | "s01e10" | "s03e08" | "s04e04" | "s02e01" | "s01e06" | "s02e07" | "s02e05" | "s03e10" | "s05e01" | "s02e11" | "s01e08" | "s03e04" | "s04e07" | "s05e10" | "s04e09" | "s01e05" | "s06e06" | "s02e09" | "s03e03" | "s04e03" | "s03e02" | "s02e02" | "s03e05" | "s06e02" | "s06e05" | "s05e07a" | "s05e07b" | "s01e09" | "s04e02" | "s04e06" | "s04e05" | "s02e10" | "s03e07" | "s03e09" | "s04e01" | "s04e11" | "s06e09" | "s05e02" | "s05e05" | "s05e08" | "s06e10" | "s05e09" | "s06e04";
};

export type Entity = {
  slug: string;
  name: string;
  category: string;
  link?: string;
  guest?: Guest;
  refs: Ref[]; // References across the indexed episodes
  events: SceneEvent[]; // scene timeline
  inGuestStories: Guest[]; // guests whose scenes/timeline mention it
};

const refs: Ref[] = EPISODE_REFS.flatMap(([episode, rows]) => rows.map((r) => ({ ...r, episode })));

// Bracketed asides are dropped so "Danceteria (probably)" joins "Danceteria", but an episode code such as
// "(S01E07)" is kept, so each episode's on-camera look keeps its own card.
// A few names share their plain words with another card of a different kind (the band Berlin and the city, the film
// Morocco and the country, the film Farinelli and the singer): those keep their bracket, so each gets its own card (S04E01).
export const OWN_CARD = new Set(["Berlin (band)", "Morocco (1930 film)", "Farinelli (1994 film)", "McQueen (2018 film)", "Gray (band)", "Basquiat (1996 film)", "The Hustler (1961 film)", "Dark Shadows (2012 film)", "All of Me (1984 film)", "Subway (1985 film)", "Nikita (1990 film)", "Alexander McQueen (label)"]);
const clean = (n: string) =>
  n
    .replace(/\s*\(([^)]*)\)/g, (m, inner: string) =>
      /^S\d{2}E\d{2}$/i.test(inner.trim()) || KEEP_BRACKET.has(n.trim().toLowerCase()) || OWN_CARD.has(n) ? ` ${inner}` : "")
    .replace(/&/g, "and")
    .replace(/^the\s+/i, "")
    .trim()
    .toLowerCase();

// The same thing named two ways in different episodes: one card, every episode's mentions kept on it
// (Lisa, 21 Nov 2026: "double ups in magazines eg paper"). The old address forwards to the card (card-view.server.ts).
export const SAME_AS: Record<string, string> = {
  "paper-magazine": "paper",
  // Google found /explore/mike-todd-room (a real 404, daily check 28 Nov 2026): guests say "Mike Todd room" too.
  "mike-todd-room": "michael-todd-room",
  "don-hills": "don-hill-s", // how people type it
  // Chi Chi and Johnny are one guest page (S06E03, a joint interview): either name alone opens it (Lisa, 28 Nov 2026 on Anita
  // Sarko's page: "john dyell needs a picture box and a page").
  "johnny-dynell": "chi-chi-valenti-and-johnny-dynell", // the guest card is filed under its name, "&" read as "and"
  "chi-chi-valenti": "chi-chi-valenti-and-johnny-dynell",
  // S06E01: the badger book James sang from is Russell Hoban's Frances book (found 21 Nov 2026) - old card URL redirects.
  "children-s-book-about-a-badger": "egg-thoughts-and-other-frances-songs",
  // Places (Lisa, 22 Nov 2026: "we have to make sure we have no double ups"). A club's street address is its club page,
  // the same place under two names is one card - so the map can never pin it twice.
  "la-palais-de-beaute": "la-palace-de-beaute", // guests say "Palace" (Lisa, 22 Nov 2026)
  "315-bowery": "cbgb",
  "254-west-54th-street": "studio-54",
  "77-white-street": "mudd-club",
  "30-west-21st-street": "danceteria",
  "101-avenue-a": "pyramid-club",
  "656-sixth-avenue": "limelight",
  "157-hudson-street": "area",
  "126-east-14th-street": "palladium",
  "28-30-tenth-avenue": "mars",
  "530-west-27th-street": "sound-factory",
  "220-twelfth-avenue": "tunnel",
  "218-west-47th-street": "club-usa",
  "33-st-marks-place": "manic-panic-store-st-marks-place",
  "save-the-robots": "robots",
  "christopher-street-piers": "piers",
  "downtown-manhattan": "lower-manhattan",
  // Egon von Furstenberg's book kept its first address when it got its own card (src/data/written-by.ts, 22 Nov 2026).
  "power-look": "the-power-look",
  // Homo Xtra is HX's full name (S03E09, James) - one card with HX Magazine (publication pages audit, 22 Nov 2026).
  "homo-xtra": "hx-magazine",
  // Cat Marnell's Audible book is "Self-Tanner for the Soul" (Audible, October 2019) - the S03E09 sheet had "Your".
  "self-tanner-for-your-soul": "self-tanner-for-the-soul",
  // S06E09: Desi Monster is Desi Santiago, the guest - the earlier episodes' "Desi Monster" rows join his one page.
  "desi-monster": "desi-santiago",
  // S06E10: Lil' Kenny from Desi's band Boob is the guest Kenneth Hash - the old card address forwards to his AFTERPARTY.
  "lil-kenny": "kenneth-hash-aka-lil-kenny",
  // S03E09 and S06E06 heard "Julie Jules": the club kid Julie Jewels (Lisa, 28 Nov 2026, Tunnel kids) - one page.
  "julie-jules": "julie-jewels",
  // He spells it Michael Tronn (his own site, Wikipedia's Club Kids); the transcripts heard "Tron" (Lisa, 28 Nov 2026: "spelling - check online").
  "michael-tron": "michael-tronn",
  // S02E05 heard "Eric Conrad" (Connie's roommate and first door, 1990); S04E02, S06E02 and S06E06 have Erich Conrad, the host of
  // Beige at B Bar - one man, who spells it Erich (New York magazine's Gay Power list 2001, The Standard 2014). Search pages,
  // 4 Dec 2026: /explore/erich-conrad had its first Google click while his polaroid sat on the other card.
  "eric-conrad": "erich-conrad",
  // John Sex was born John McLoughlin (Lisa, 13 Dec 2026: "merge John McLaughlin and John Sex page"): one man, one page;
  // both spellings forward to John Sex.
  "john-mcloughlin": "john-sex",
  "john-mclaughlin": "john-sex",
  // Fiorucci's New York store is the Fiorucci on the site (its shop facts are the 59th Street store): one page, not a label
  // card plus a store card (Lisa, 20 Dec 2026: "one item/place/name/etc should only have one page").
  "fiorucci-store-new-york": "fiorucci",
  // Stage and birth names our stories use (14 Dec 2026, story-name pages batch 2): Benjamin Liu performed in drag as Ming
  // Vauze; Allan Carr was born Allan Solomon.
  "ming-vauze": "benjamin-liu",
  "allan-solomon": "allan-carr",
  // 15 Dec 2026 (batch 3): the Pyramid DJ who started Channel 69 with Linda Simpson spells her name Dany (Document Journal
  // oral history, Segal Center bio); our Pyramid story had "Danny".
  "danny-johnson": "dany-johnson",
  // 16 Dec 2026 (batch 4): baseSlug reads the ñ in Quiñones as "n-"; the page lives at the plain spelling.
  "lee-quin-ones": "lee-quinones",
  // People data sheet clean-up (Lisa, 4 Dec 2026: "do it" - Fredrik's "start by cleaning up the data"): one person, two cards.
  "jackie-kennedy": "jacqueline-kennedy-onassis",
  "rudolph-giuliani": "rudy-giuliani",
  // The World's co-owner with Arthur Weinstein (S01E07, S05E09, S06E06); S03E06 and S01E07 heard "Rocchio". Spelling not
  // confirmed online (no source found 4 Dec 2026), the S05E09/S06E06 spelling kept.
  "frank-rocchio": "frank-roccio",
};

// Brackets are dropped from names ("Heaven (London)" is the same Heaven), except where the bracket names a different
// place: the London Roxy is not the New York Roxy (Lisa, 22 Nov 2026). Films and plays that share a name with a place, a
// musical or a book keep theirs too (S04E11: the Victor/Victoria film, Mae West's plays The Drag and Sex).
// The 2026 Netflix film about Jean-Michel Basquiat keeps its year so it is not folded into his own page (16 Dec 2026).
const KEEP_BRACKET = new Set(["the roxy (london)", "jean-michel basquiat (2026 film)", "victor/victoria (1982 film)", "the drag (mae west play)", "sex (mae west play)", "circus (london club night)"]);

// A club's nights and parties (src/data/club-parts.ts): rows about the nights as a whole fold into the club's card (Lisa,
// 22 Nov 2026), and since 27 Nov 2026 every night has its own page again - its other rows forward to the first one, so
// "/explore/area-art-invitation-photo" opens "/explore/area-s-art-theme".
const baseSlug = (n: string) => clean(n).normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
for (const [name, club] of INTRO_NAMES) SAME_AS[baseSlug(name)] = club;
for (const n of NIGHT_PARTS) for (const name of n.names.slice(1)) SAME_AS[baseSlug(name)] = baseSlug(n.names[0]!);

// Remembered per name: the site slugifies the same few thousand names over and over while it starts up.
const slugCache = new Map<string, string>();
export const slugify = (n: string) => {
  let s = slugCache.get(n);
  if (s === undefined) {
    s = baseSlug(n);
    s = SAME_AS[s] ?? s;
    slugCache.set(n, s);
  }
  return s;
};

const byKey = new Map<string, Entity>();
const borrowedName = new Set<string>();

function add(name: string, category: string, extra: { guest?: Guest; link?: string | undefined } = {}) {
  const key = slugify(name);
  if (!key) return undefined;
  let e = byKey.get(key);
  if (!e) {
    e = { slug: key, name, category, refs: [], events: [], inGuestStories: [] };
    byKey.set(key, e);
    // Made from a row that folds into another card ("Area theme nights and invitations"): the card's own name wins later.
    if (baseSlug(name) !== key) borrowedName.add(key);
  } else if (borrowedName.has(key) && baseSlug(name) === key) {
    e.name = name;
    e.category = category;
    borrowedName.delete(key);
  }
  if (extra.guest) {
    e.guest = extra.guest;
    e.slug = extra.guest.slug;
    e.name = extra.guest.name;
    e.category = "Person";
  }
  if (extra.link && !e.link) e.link = extra.link;
  return e;
}

for (const g of guests) add(g.name, "Person", { guest: g });
for (const r of refs) {
  const e = add(r.name, r.category, { link: r.link || undefined });
  e?.refs.push(r);
}
// Lisa, 21 Nov 2026: diaries and journals the guests kept are Diaries, not Books - their card says Diary (on the A–Z
// list they join every other Library item under Publication, Lisa 22 Nov 2026). Only books: The Wall Street Journal stays a Publication, The Basketball Diaries stays a Film.
export const DIARY_NAME = /\b(diary|diaries|journals?)\b/i;
export const isDiary = (category: string, name: string) => category === "Book" && DIARY_NAME.test(name);
for (const e of byKey.values()) if (isDiary(e.category, e.name)) e.category = "Diary";
// Scene and guest-story labels that are not a place or a thing of their own - they get no card (the text still shows).
const NOT_A_CARD = new Set(
  ["Worldwide", "Cinemas worldwide", "US daytime television", "Music video era", "NYC dance floors",
   "Downtown celebutante scene", "East Village performance"].map((n) => n.toLowerCase()),
);
// Cards known only from the Timeline or guest stories, so no episode row sets their category.
const CARD_CATEGORY: Record<string, string> = {
  "sound-factory": "Club", "junior-vasquez-nights": "Event", bartschland: "Event", wigstock: "Event",
  "london-punk": "Music", "nyc-dance-music": "Music", "logo-tv": "Organisation", fox: "Organisation",
  "v2-records": "Organisation", "cirque-du-soleil": "Organisation",
};
const known = (n: string) => !NOT_A_CARD.has(n.trim().toLowerCase());

// Which card(s) a scene place points to. A place that already has its own card under its full name
// ("The Pants Pub, Washington Place") keeps it; otherwise the text before the first comma names the card
// ("Max's Kansas City, Park Avenue South"), and "London and New York" points to both London and New York.
const placesOf = (p: string): string[] => {
  if (!p.trim() || !known(p)) return [];
  if (byKey.has(slugify(p))) return [p];
  const head = p.split(",")[0]!.trim();
  if (/ and /i.test(head)) {
    const parts = head.split(/ and /i).map((x) => x.trim()).filter((x) => byKey.has(slugify(x)));
    if (parts.length) return parts;
  }
  return known(head) ? [head] : [];
};
for (const ev of sceneEvents) {
  for (const f of ev.figures) add(f, CARD_CATEGORY[slugify(f)] ?? "Person");
  for (const pl of placesOf(ev.place)) add(pl, CARD_CATEGORY[slugify(pl)] ?? "Location");
}
for (const g of guests) for (const s of g.scenes) if (known(s)) add(s, CARD_CATEGORY[slugify(s)] ?? "Location");
// Books by people on the site that no guest has dropped yet get a Book card and Library page of their own (Lisa, 22 Nov
// 2026, src/data/written-by.ts). A guest who drops one later adds their episode row to the same card.
for (const w of WRITTEN_BY) add(w.name, "Book");
// Records, films and nights a person made that no guest has dropped yet, when they get a page of their own (Lisa, 27 Nov
// 2026, Dean Johnson: "each item needs a page"; src/data/made-by.ts OTHER_WORKS `card`).
// The same for works no guest row carries a link for (search pages, 17 Dec 2026, Basquiat's band and record).
const WORK_LINKS: Record<string, string> = {
  "Gray (band)": "https://en.wikipedia.org/wiki/Gray_(band)",
  "Beat Bop": "https://en.wikipedia.org/wiki/Beat_Bop",
};
for (const works of Object.values(OTHER_WORKS)) for (const w of works) if (w.card) add(w.title, w.card, { link: WORK_LINKS[w.title] });
// People our own story boxes name who no guest names on the show (Lisa, 12 Dec 2026: "story names without pages should be
// moved to people list pages to do to be done"). Each gets a card and a page - In memoriam (src/data/memoriam.ts) or a
// living person page (src/data/person-profiles.ts) - built 10 a day from /mnt/project-files/person-profiles/queue.json
// (source "story-no-page"). The story boxes link to them by themselves (linkStoryNames).
export const STORY_PEOPLE = [
  // Batch 1, 13 Dec 2026
  "Ruth Polsky", "John Perona", "Michael Brody", "Joey Dee", "André Levasseur", "Dan Flavin", "Deborah Turbeville",
  "Frank Costello", "Jerome Zerbe", "Juan Ramos",
  // Lisa, 13 Dec 2026 ("do it already"): Jillian Jonas, held for her word as a living contact of hers.
  "Jillian Jonas",
  // Batch 2, 14 Dec 2026
  "Koshin Satoh", "Neneh Cherry", "Olivier Coquelin", "Victoria Tennant", "Amos Poe", "Anne Klein", "Aretha Franklin",
  "Arthur Rimbaud", "Bob Fosse", "Bob Marley",
  // Batch 3, 15 Dec 2026
  "C. Z. Guest", "Carine Roitfeld", "Chaka Khan", "Charles Wrightsman", "Chris Blackwell", "Christopher Scott",
  "David Fincher", "David Gwinnutt", "Helmut Newton", "Jackie Gleason",
  // Batch 4, 16 Dec 2026
  "Jean Stein", "Jesse Malin", "Jimmy De Sana", "John Jesurun", "Jonathan Larson", "Jonathan Newhouse", "Kathy Acker",
  "Kelly Klein", "Larry Gagosian", "Lee Quiñones",
  // Batch 5, 17 Dec 2026
  "Lindsey Buckingham", "Lola Rocknrolla", "Luc Besson", "Max Ernst", "Michael Todd", "Monte Proser", "Norton Simon",
  "Pat Hackett", "Paul Monroe", "Philippe Starck",
  // Batch 6, 18 Dec 2026
  "Princess Diana", "Ron Delsener", "Rusty Egan", "Sarah Burton", "Scarlett Cannon", "Shalom Harlow", "Sophie Fiennes",
  "Steven Venizelos", "Tim Burton", "Todd Smith",
  // Batch 7, 19 Dec 2026 (the first with the full roll-out at creation)
  "Tom Verlaine", "Tony Smith", "Vittorio Scarpati", "Willi Smith", "Ed Koch", "Rodney King", "Lucille Ball", "Wilson Cruz",
  "Nicola Bateman", "Michael Chow",
  // Batch 8, 20 Dec 2026
  "Desi Arnaz", "Thomas Lamb", "Ileana Sonnabend", "Bruno Bischofberger", "Vito Acconci", "Dennis Oppenheim",
  "Zwi Wasserstein", "Lisane Basquiat", "Jeanine Heriveaux", "Shirin Neshat",
  // Batch 9, 21 Dec 2026 (SEO pace: real content only)
  "Tamra Davis", "Jeffrey Wright",
  // Lisa, 16 Dec 2026 (Basquiat thread: "Amina nosei"): Basquiat's first New York dealer, named in his story.
  "Annina Nosei",
  // Basquiat thread, 16 Dec 2026 (Lisa: "check in all people ... mentioned in that documentary"): people the Netflix film
  // "Jean-Michel Basquiat" (2026) shows or talks about, who had no page.
  "Al Diaz", "Jennifer Goode", "Michael Stewart", "Rammellzee", "Glenn O'Brien",
];
// Their Wikipedia pages, for the page markup only (sameAs - never a visible link): story people have no episode row to
// carry one (search pages, 17 Dec 2026: the Netflix Basquiat film's people had none). Read 17 Dec 2026.
const STORY_LINKS: Record<string, string> = {
  "Al Diaz": "https://en.wikipedia.org/wiki/Al_Diaz_(artist)",
  Rammellzee: "https://en.wikipedia.org/wiki/Rammellzee",
  "Glenn O'Brien": "https://en.wikipedia.org/wiki/Glenn_O%27Brien",
  "Annina Nosei": "https://en.wikipedia.org/wiki/Annina_Nosei",
};
for (const n of STORY_PEOPLE) add(n, "Person", { link: STORY_LINKS[n] });

/** For src/data/entities-wiring.test.ts: the name and place rules the wiring below uses. */
export const wiringRules = { clean, placesOf };

// Wire events and guest stories to every entity.
// Each event's and guest's slugs and lower-case text are worked out once here, not once per entity:
// doing it inside the entity loop took seconds and made the server time out while starting up.
// Speed (4 Dec 2026): testing every entity (about 5,500) against every event (about 500) still took ~0.3 s on each server
// start. Now each event is filed under its people, its slugs and every 5-letter piece of its text, so an entity only
// checks the few events that can match. Same results, same order (src/data/entities-wiring.test.ts compares them).
const eventIndex = sceneEvents.map((ev) => ({
  ev,
  slugs: new Set([...ev.figures.map(slugify), ...placesOf(ev.place).map(slugify)]),
  text: (ev.title + " " + ev.text).toLowerCase(),
}));
const guestIndex = guests.map((g) => ({
  g,
  scenes: new Set(g.scenes.map(slugify)),
  text: [g.now, ...g.timeline.map((t) => t.text)].join(" ").toLowerCase(),
}));
// Positions (in eventIndex / guestIndex) filed under a key. A text match needs at least 5 letters (`loose` below), so a
// text that contains a name contains that name's first 5 letters: only texts filed under them need the full check.
const GRAM = 5;
const fileUnder = (index: Map<string, number[]>, key: string, i: number) => {
  const list = index.get(key);
  if (!list) index.set(key, [i]);
  else if (list[list.length - 1] !== i) list.push(i);
};
const gramIndex = (texts: string[]) => {
  const index = new Map<string, number[]>();
  texts.forEach((text, i) => {
    for (let k = 0; k + GRAM <= text.length; k++) fileUnder(index, text.slice(k, k + GRAM), i);
  });
  return index;
};
const eventsByGram = gramIndex(eventIndex.map((x) => x.text));
const guestsByGram = gramIndex(guestIndex.map((x) => x.text));
const eventsBySlug = new Map<string, number[]>();
const eventsByPerson = new Map<string, number[]>();
eventIndex.forEach(({ ev, slugs }, i) => {
  for (const s of slugs) fileUnder(eventsBySlug, s, i);
  for (const p of ev.people) fileUnder(eventsByPerson, p, i);
});
const guestsByScene = new Map<string, number[]>();
guestIndex.forEach(({ scenes }, i) => {
  for (const s of scenes) fileUnder(guestsByScene, s, i);
});
const NONE: number[] = [];
for (const e of byKey.values()) {
  const n = clean(e.name);
  const loose = n.length >= GRAM ? n : null;
  const self = slugify(e.name);
  const evHits = new Set<number>([
    ...(e.guest ? (eventsByPerson.get(e.guest.slug) ?? NONE) : NONE),
    ...(eventsBySlug.get(self) ?? NONE),
  ]);
  if (loose)
    for (const i of eventsByGram.get(loose.slice(0, GRAM)) ?? NONE)
      if (eventIndex[i]!.text.includes(loose)) evHits.add(i);
  e.events = [...evHits].sort((a, b) => a - b).map((i) => eventIndex[i]!.ev);
  const gHits = new Set<number>(guestsByScene.get(self) ?? NONE);
  if (loose)
    for (const i of guestsByGram.get(loose.slice(0, GRAM)) ?? NONE)
      if (guestIndex[i]!.text.includes(loose)) gHits.add(i);
  e.inGuestStories = [...gHits]
    .sort((a, b) => a - b)
    .map((i) => guestIndex[i]!.g)
    .filter((g) => g !== e.guest);
}

export const entities: Entity[] = [...byKey.values()].sort((a, b) =>
  a.name.localeCompare(b.name),
);
export const entityBySlug: Record<string, Entity> = Object.fromEntries(
  entities.map((e) => [e.slug, e]),
);
export const entityFor = (name: string): Entity | undefined =>
  // A card whose page address differs from its merge key (a guest's stage name: "Jenny Talia" -> /jenny-talia, card
  // "Jenny Dembrow aka Jenny Talia") is found by its address too, so its polaroid and link show (clean-up, 8 Dec 2026).
  byKey.get(slugify(name)) ?? entityBySlug[name] ?? entityBySlug[slugify(name)];

/** Other entities that share a night, a story or a guest with this one. */
export function relatedTo(e: Entity): Entity[] {
  const out = new Map<string, Entity>();
  const push = (x?: Entity) => x && x.slug !== e.slug && out.set(x.slug, x);
  for (const ev of e.events) {
    ev.people.forEach((p) => push(entityBySlug[p]));
    ev.figures.forEach((f) => push(entityFor(f)));
    placesOf(ev.place).forEach((pl) => push(entityFor(pl)));
  }
  e.inGuestStories.forEach((g) => push(entityBySlug[g.slug]));
  if (e.guest) {
    e.guest.scenes.forEach((s) => push(entityFor(s)));
    e.guest.linkedTo.forEach((s) => push(entityBySlug[s]));
  }
  return [...out.values()];
}

export { CATEGORIES, isPlace } from "./categories";
import { CATEGORIES } from "./categories";

/** Total mentions of one entity across all episode reference lists. */
export const totalMentions = (e: Entity): number =>
  e.refs.reduce((sum, r) => sum + r.mentions, 0);

/** Total mentions per category across all episodes ("Fashion" counts entries with a fashion note). */
export const categoryMentions: Record<string, number> = (() => {
  const out: Record<string, number> = { All: 0, Fashion: 0 };
  for (const c of CATEGORIES) out[c] = 0;
  for (const r of refs) {
    out["All"] = (out["All"] ?? 0) + r.mentions;
    const c = isDiary(r.category, r.name) ? "Diary" : r.category;
    out[c] = (out[c] ?? 0) + r.mentions;
    if (r.fashion) out["Fashion"] = (out["Fashion"] ?? 0) + r.mentions;
  }
  return out;
})();

/** "S6E1" style short label for an episode id (lives in episodes.ts so light pages can use it without the A–Z). */
export { episodeShort } from "./episodes";

/** A card that appears in only one episode with nothing else around it: kept for visitors,
 * but left out of the sitemap and marked noindex so Google sees the rich cards instead. */
/** Sitemap (Lisa, 27 Oct 2026): thin cards stay out, so Google spends its visits on the strongest pages first.
 *  Every other card stays on the site, linked from its episodes. */
// Every card Google may index goes in the sitemap (SEO check, 4 Nov 2026): the same line as the noindex rule, so a
// one-episode card with timeline moments or guest stories (Voguing, Rocky Horror) is listed too. Thin cards stay out.
export const inSitemap = (e: Entity): boolean => !afterpartyOf(e) && !isThinCard(e);

// Cards people already find on Google are never thin either (search pages, 30 Nov 2026: "evening magazine" had 15
// impressions in Search Console 22-28 Nov while its card was noindex). Lisa's rule: searched pages get built first.
// Search pages, 17 Dec 2026: the pages built for people coming from Netflix's Basquiat film (16 Dec) were noindex - no
// guest drops them yet, but each has its own story, facts and people.
const SEARCHED_CARDS = new Set([
  "evening-magazine", "trans-figured-my-journey-from-boy-to-woman-to-man",
  "gray-band", "beat-bop", "new-york-new-wave",
]);

// A person with a full page (living people pages, In memoriam) is never thin, even from one episode (Lisa, 24 Nov 2026).
export const isThinCard = (e: Entity): boolean =>
  !SEARCHED_CARDS.has(e.slug) &&
  !e.guest &&
  !PERSON_PROFILES[e.slug] &&
  !MEMORIAM[e.slug] &&
  new Set(e.refs.map((r) => r.episode)).size < 2 &&
  e.events.length === 0 &&
  e.inGuestStories.length === 0;

// ALSO_GUEST (a guest's other name with its own card) lives in src/data/afterparty-of.ts, shared with the light name links.

/** One page per guest (Lisa, 1 Nov 2026): a guest whose AFTERPARTY is on the site has ONE page, the episode page.
 *  Their A–Z card address forwards there and every name link goes straight there. Guests without an AFTERPARTY
 *  yet keep their A–Z card until their episode is registered in episodes.ts. */
export function afterpartyOf(e: Entity | undefined): NonNullable<Ref["episode"]> | undefined {
  if (e && ALSO_GUEST[e.slug]) return ALSO_GUEST[e.slug];
  if (!e?.guest) return undefined;
  const id = episodeIdOf(e.guest.episode);
  if (!id) return undefined;
  return episodes.some((x) => x.id === id) ? (id as NonNullable<Ref["episode"]>) : undefined;
}

/** The guest card that belongs to an episode page (undefined for an episode without one). */
export const guestOfEpisode = (id: string): Entity | undefined => entities.find((e) => afterpartyOf(e) === id);

// The full name -> card lookups for EntityLink and EntityText on every page that loads the A–Z (src/lib/link-index.tsx).
export const linkCard = (e: Entity | undefined): LinkCard | undefined => {
  if (!e) return undefined;
  const ep = afterpartyOf(e);
  // A film or show has one page, its Moving Images page (Lisa, 20 Dec 2026): its card forwards there, so links go straight there.
  return { slug: e.slug, name: e.name, to: ep ? episodePath(ep) : isScreenEntity(e) ? `/library/moving-images/${e.slug}` : `/explore/${e.slug}` };
};
registerFullLinks({ cardForName: (name) => linkCard(entityFor(name)), cardForSlug: (slug) => linkCard(entityBySlug[slug]) });
