// Search and share settings in one place: full addresses, share pictures (public/og/*.jpg, 1200x630)
// and structured data (schema.org JSON-LD) for Google. Episode pages call episodeHead(id).
import { ALTERNATE_NAMES, EPISODE_TITLE_NAME } from "@/data/alternate-names";
import { episodeById, episodeIdOf } from "@/data/episodes";
import { guests } from "@/data/guests";
import { GUEST_LINES } from "@/data/guest-lines";
import { THIN_PAGES } from "@/data/thin-pages";

export const SITE = "https://nightfever-afterparty.com";
// The site's name (Lisa, 4 Nov 2026): "Night Fever AFTERPARTY - a fan page". Page titles end in the short "| Night Fever AFTERPARTY".
export const SITE_NAME = "Night Fever AFTERPARTY - a fan page";

export const abs = (path: string) => (path.startsWith("http") ? path : `${SITE}${path.startsWith("/") ? "" : "/"}${path}`);

/** Title and share tags for an ordinary page. */
export function pageHead({
  path,
  title,
  description,
  image = "/og/home.jpg",
  type = "website",
  noindex = false,
  canonical,
}: {
  path: string;
  title: string;
  description: string;
  image?: string;
  type?: "website" | "article";
  noindex?: boolean;
  /** Another page that tells the same story and more (a designer's own person page, 17 Dec 2026): the canonical link
   *  points there instead of at this page. */
  canonical?: string | undefined;
}) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: type },
      { property: "og:url", content: abs(path) },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:image", content: abs(image) },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: abs(image) },
      // Thin pages stay out of Google (src/data/thin-pages.ts, 20 Dec 2026).
      ...(noindex || THIN_PAGES.has(path) ? [{ name: "robots", content: "noindex, follow" }] : []),
    ],
    links: [{ rel: "canonical", href: abs(canonical ?? path) }],
  };
}

/** "2026-10-11T12:00" -> "2026-10-11"; undefined for a date still to come (some AFTERPARTY dates are set ahead for
 *  ordering), so search engines never see a publish date in the future. */
export function publishedDay(date: string): string | undefined {
  const day = date.slice(0, 10);
  return day <= new Date().toISOString().slice(0, 10) ? day : undefined;
}

export const jsonLd = (data: unknown) => ({ type: "application/ld+json", children: JSON.stringify(data) });

/** Who writes the pages, in the page data too (SEO fix 3, Lisa 21 Dec 2026): the visible "By Lisa Lang" line in the footer and
 *  "How this site is made" on /about say the same. */
export const PAGE_AUTHOR = { "@type": "Person", name: "Lisa Lang", url: `${SITE}/about` } as const;

/** Page data for a Library item page (SEO check, 8 Dec 2026: the 945 film/TV, poster, designer and shop pages had none,
 *  while every A–Z card has it): a WebPage about the thing, as on the cards. */
export function libraryPageLd(path: string, title: string, description: string, about: Record<string, unknown>) {
  return jsonLd({
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    url: abs(path),
    description,
    isPartOf: { "@type": "WebSite", name: SITE_NAME, url: SITE },
    author: PAGE_AUTHOR,
    about,
  });
}

/** "Film" -> Movie, "TV show" -> TVSeries, the rest of the Moving Images shelf (music videos, Nelson Sullivan's tapes) a
 *  CreativeWork - no VideoObject, which Google checks for upload dates the site doesn't have. */
export const screenType = (kind: string) => (/^TV/.test(kind) ? "TVSeries" : /^(Film|Documentary)$/.test(kind) ? "Movie" : "CreativeWork");

/** A long Library poster/invite name ("WilliWear · Artventure · Artist T-Shirts · … · Folded Card + RSVP card, Area,
 *  16 May 1984") as shorter titles for siteTitle, longest first (SEO check, 8 Dec 2026: 158 poster titles ran past 65
 *  characters): drop the " · " parts from the end, keeping the club and date, then the first part cut at a word. */
export function pieceTitles(piece: string, max = 65): string[] {
  const dropDots = (name: string) => {
    const m = /^(.*?)((?:, [^,·]+){1,2})$/.exec(name);
    const [desc, tail] = m && m[1] ? [m[1], m[2]!] : [name, ""];
    const parts = desc.split(" · ");
    const out = [name];
    for (let n = parts.length - 1; n >= 1; n--) out.push(parts.slice(0, n).join(" · ") + tail);
    return out;
  };
  // Search pages, 13 Dec 2026: the "…" cut lost the names people search for on 190 of 711 pieces ("Benefit for "The
  // Long Island Four" starring Klaus…, flyer, 1980"), the way it did on the Club She card (12 Dec). So no more cutting:
  // first the kind of piece goes (", card", ", folded flyer" - the page says it), and when even that is too long the
  // title stays whole, as siteTitle does for the other long titles (6 Dec 2026) - Google trims what it shows by itself.
  const plain = piece
    .split(", ")
    .map((s) => s.split(" · ").filter((d, j) => j === 0 || !PIECE_KIND.test(d)).join(" · "))
    .filter((s, i) => i === 0 || !PIECE_KIND.test(s))
    .join(", ");
  const out = dropDots(piece);
  if (plain !== piece) out.push(...dropDots(plain).filter((t) => !out.includes(t)));
  const fits = out.filter((t) => t.length <= max);
  return fits.length ? out : [...out, plain];
}

/** The kind of a Library piece when it is its own ", "-part of the name: "card", "folded poster", "three-fold flyer". */
const PIECE_KIND =
  /^(?:(?:small|signed|folded|invitation|xerox|(?:two|three|tri|accordion|\d)[- ]fold)\s+)*(?:cards?|flyer|poster(?: flyer)?|press release|invitation(?: card)?|postcard|card and insert)$/i;

/** A club piece's name with its club in it (health check, 14 Dec 2026): 35 Mudd Club pieces never said "Mudd Club", so
 *  a search for "mudd club flyer 1981" could not match their title. The club goes in front of the kind and the year:
 *  '"Designered to Death", folded card, 1981' -> '"Designered to Death", Mudd Club, folded card, 1981'. */
export function pieceWithClub(piece: string, club: string): string {
  const bare = club.replace(/^the /i, "");
  if (piece.toLowerCase().includes(bare.toLowerCase())) return piece;
  const parts = piece.split(", ");
  let at = parts.length;
  while (at > 1 && (PIECE_KIND.test(parts[at - 1]!) || /^(?:c\. )?(?:\w+ )?\d{4}s?$/.test(parts[at - 1]!))) at--;
  parts.splice(at, 0, club);
  return parts.join(", ");
}

/** The same for its description: "the club's theme nights" -> "the Mudd Club's theme nights", else "Mudd Club: ...". */
export function forWhatWithClub(text: string, club: string): string {
  const bare = club.replace(/^the /i, "");
  if (text.toLowerCase().includes(bare.toLowerCase())) return text;
  if (/\bthe club\b/.test(text)) return text.replace(/\bthe club\b/, `the ${bare}`);
  return `${bare}: ${text}`;
}

/** Cut at a word with "…" when longer than `max`. */
export const wordCut = (text: string, max: number) =>
  text.length <= max ? text : text.slice(0, max - 1).replace(/[\s,;:–·&-]+\S*$/, "") + "…";

/** "1:10:35" / "57:09" / "54 min" -> ISO 8601 duration */
export function isoDuration(runtime: string): string | undefined {
  const min = runtime.match(/^(\d+)\s*min/);
  if (min) return `PT${min[1]}M`;
  const p = runtime.split(":").map(Number);
  if (p.some(Number.isNaN)) return undefined;
  const [h, m, s] = p.length === 3 ? p : [0, p[0], p[1]];
  return `PT${h ? `${h}H` : ""}${m}M${s}S`;
}

// What each conversation is about, in the words people search with.
const EPISODE_TOPICS: Record<string, string> = {
  s01e01: "Warhol, Mugler & Danceteria",
  s01e02: "Studio 54, the Village Voice & the Club Kids",
  s01e03: "NYU, the clubs & Warhol's memorial",
  s01e07: "Danceteria, the Tunnel & Palladium",
  s02e03: "the Blitz, Savage & the Love Balls",
  s03e01: "her 8th Street store, House of Field & Sex and the City",
  // Basquiat on Netflix (16 Dec 2026): Eric was with him the night he died (00:34:30) and Jennifer Goode, in the film, is his sister.
  s03e06: "Area, Basquiat, the Mudd Club & MK",
  s04e08: "Heatherette, the Club Kids & Susanne Bartsch",
  s05e06: "Andy Warhol, Man Ray & Tennessee Williams",
  s06e01: "Party Monster, Warhol & Michael Alig",
  s06e03: "the Mudd Club, Jackie 60 & Mother",
  s05e04: "Malcolm McLaren, Bow Wow Wow & MTV",
  s04e10: "Club 57, The Hunger & Bongwater",
  s02e08: "OutWeek, ACT UP & Suzygate",
  s05e03: "the Club Kids, Disco 2000 & David LaChapelle",
  s06e08: "Uptown society, Brooke Astor & the Daily News column",
  s02e06: "chain mail for Cher & Tina, Squeezebox & Area",
  s01e04: "the Limelight, the Tunnel & Club USA",
  s02e04: "Studio 54, Le Club & The Nikki Haskell Show",
  s06e07: "the Palladium door, Danceteria & Oprah",
  s01e10: "Klaus Nomi, Bowie & Fiorucci",
  s03e08: "Celebrity Club, RuPaul & Electroclash",
  s04e04: "RuPaul, Michael Jackson & the Love Ball",
  s02e01: "voguing, Seduction & RuPaul",
  s01e06: "the Limelight, Michael Alig & the club kids",
  s02e07: "Michael Alig, the club kids & Calvin Klein",
  s02e05: "Boy Bar, Mugler & New York's toughest door",
  s03e10: "Squeezebox, Boy Bar & Debbie Harry",
  s05e01: "Rocky Horror, Nell's & Kensington Market",
  s02e11: "the Mudd Club, Steve Mass & Basquiat",
  s01e08: "voguing, Madonna's Vogue & the House of Xtravaganza",
  s03e04: "Hip Hop, Be Bop, Studio 54 & the Cock",
  s04e07: "the Pyramid Club, Danceteria & 80s Polaroids",
  s05e10: "Manic Panic, Blondie & St. Marks Place punk",
  s04e09: "Desperately Seeking Susan, Smithereens & Madonna",
  s01e05: "Club Kids, Disco 2000 & Michael Alig",
  s06e06: "the Roxy, Red Zone & New York club doors",
  s02e09: "the Pyramid Club, My Comrade & The Drag Explosion",
  s03e03: "Cunty, the Sound Factory & Beyoncé's Renaissance",
  s04e03: "Max's Kansas City, Bowie, Iggy & Rebel Soul",
  s03e02: "It's Raining Men, Sylvester & Black Box",
  s02e02: "Max's Kansas City, Warhol's Pork & Stonewall",
  s03e05: "Bowie, Warhol's Pork & Max's Kansas City",
  s06e02: "the Sound Factory, Junior Vasquez & the Limelight",
  s06e05: "Studio 54, Candied Camera & downtown comedy",
  s05e07a: "Club Kids, the Limelight & Riverbank West",
  s05e07b: "the Tunnel, outlaw parties & Bainbridge mailboxes",
  s01e09: "Mars, the Limelight & DJing in 90s New York",
  s04e02: "Paper magazine, Break the Internet & downtown New York",
  s06e09: "Desi Monster, the Club Kids, Leigh Bowery & the band Boob",
  // Basquiat on Netflix (16 Dec 2026): Brad tells how Keith met SAMO (00:28:47) and of the Warhol-Basquiat show.
  s05e05: "Keith Haring, Radiant, Basquiat, Warhol, Mapplethorpe & Club 57",
  // Search pages, 19 Dec 2026: these three topic lines began with the guest's own name, so the title said it twice
  // ("Raja – Night Fever S6E4: Raja, Arena…", "…S5E9: Screamin' Rachael", "…S6E10: Lil' Kenny").
  s06e04: "Arena, Peanuts, Oz, RuPaul, Mathu Andersen & LA club kids in the 90s",
  s05e09: "Trax Records, Frankie Knuckles, the World & the Club Kids",
  s06e10: "Patricia Field, Björk, Jenny Talia & Party Monster",
  s05e08: "John Sex, Club 57, the Pyramid, Pulsallama & Wendy Wild",
  s05e02: "G-A-Y, Nag Nag Nag, electroclash, Amy Winehouse & getting sober",
  s04e11: "Drag history, Julian Eltinge, the Pansy Craze & Harlem drag balls",
  s03e09: "Condé Nast, xoJane & post-9/11 New York nightlife",
  s04e01: "Couture, Isabella Blow, McQueen, Dalí & records with Tony Visconti",
  s03e07: "San Francisco drag, New York nightlife & healing",
  // The guest's two names leave room for one topic only (search pages, 8 Dec 2026): his memoir, which people search
  // for ("transfigured brian belovich", 16 impressions 30 Nov-6 Dec).
  s02e10: "Trans Figured, the Gilded Grape & Studio 54",
  s04e05: "Max's Kansas City, the Factory & Studio 54",
  s04e06: "Behind the Velvet Ropes, Studio 54 & Le Jardin",
};

/** Hand-written episode titles, where who the guest is says more than the topics (search pages, 12 Dec 2026, Lisa "change
 *  both now": "lauren ezersky" 97 impressions in a week, no click, with "Lauren Ezersky – Night Fever S4E6: Behind the
 *  Velvet Ropes"). Within 65 characters; episodeHead uses it before episodeTitle(). */
export const EPISODE_SEARCH_TITLES: Record<string, string> = {
  // Search pages, 19 Dec 2026: S01E01 got its first click (Search Console 11-17 Dec). Her guest line and her card both
  // lead with Warhol's name for her, which the topics title left out.
  s01e01: "Dianne Brill, Warhol's Queen of the Night – Night Fever S1E1",
  s04e06: "Lauren Ezersky – Behind the Velvet Ropes host, Night Fever S4E6",
  // Search pages, 16 Dec 2026 (Search Console 8-14 Dec): "peter gatien" new, 16 impressions, no click. Club King is his
  // nickname and his 2020 memoir's title (his page's story), which people search with too.
  s01e04: "Peter Gatien, Club King – Limelight & Tunnel, Night Fever S1E4",
  // Search pages, 17 Dec 2026 (Netflix's Basquiat film): the topics line ends "& Basquiat" but the title had room only for
  // "the Mudd Club & Steve Mass". Richard tells of the teenage Basquiat at the club (00:23:52).
  s02e11: "Richard Boch – Night Fever S2E11: Mudd Club doorman & Basquiat",
};

/** Hand-written search descriptions for episode pages people find on Google without clicking (search pages, 8 Dec 2026),
 *  where the blurb was cut mid-sentence ("…on St.…") or never said who the guest is. Whole sentences, under 158. */
export const EPISODE_SEARCH_DESCRIPTIONS: Record<string, string> = {
  // Search pages, 19 Dec 2026 (first click on S01E01): the blurb opened on "Where it all started - the very first
  // episode!" and never named her book. Warhol + Mugler 00:01:00, the book 00:01:00, Danceteria 00:04:53, Madonna 00:04:58.
  s01e01:
    "Dianne Brill, the Queen of the Night Andy Warhol crowned, on Thierry Mugler, Danceteria, Madonna and her book Boobs, Boys and High Heels.",
  s05e10:
    "Tish & Snooky, the Bronx sisters behind Manic Panic: backing vocals in the first Blondie, the Sic F*cks and their St. Marks Place shop, opened in 1977.",
  s02e10:
    "Brian Belovitch, author of the memoir Trans Figured, on life as Tish Gervais, the Gilded Grape, Fellini's pink carpet, Antonio Lopez and army-wife days.",
  // Search pages, 16 Dec 2026: "lauren ezersky" 684 impressions in a week (557 the week before), still no click. Her show
  // came to WOW Presents Plus (src/data/on-wow.ts, checked 13 Dec) - news nobody else's result says yet.
  s04e06:
    "Lauren Ezersky, host of Behind the Velvet Ropes, now on WOW Presents Plus, on interviewing McQueen in bed, Studio 54's opening night and Le Jardin.",
  // "peter gatien" new (16 impressions, no click): the blurb was cut after "Whitney Houston singing." and never said which
  // clubs were his. All from his page's story (Rush in Cornwall, the church on Sixth Avenue, the Tunnel's Sunday hip-hop).
  s01e04:
    "Peter Gatien, Club King of the Limelight, the Tunnel, Palladium and Club USA, on booking Rush in Cornwall, a church turned club and hip-hop Sundays.",
  // Bing, 14 Dec 2026: "rudolf pieper danceteria" at position 10 - the other spelling of his name (Dangerous Minds, Red
  // Bull Music Academy). The old snippet was the "All 149 names" fallback. From his page's story and Danceteria's page.
  s01e07:
    "Rudolf Piper (or Pieper), who opened Danceteria with Jim Fouratt, on Berlin's 24-hour bunker club, Madonna, Keith Haring, the Tunnel, Palladium and Mars.",
  // Search pages, 11 Dec 2026 (Search Console 3-9 Dec): "zaldy" new with 8 impressions, no click - the blurb was cut after
  // "twin looks with Mathu Andersen." and never said what he is known for. Who he is first (his guest line and the
  // Emmy row, 00:00:28), then the episode's stories. Three Emmys: 2017, 2018, 2019 (Wikipedia "Zaldy").
  s04e04:
    "Zaldy, Club Kid turned RuPaul's designer, three Emmys for Drag Race: the Tunnel basement, Miss Boy Bar, the Love Ball alien and Michael Jackson's loafers.",
  // "richie rich club kid" 6 impressions, no click: the blurb opened on "Boom!" and the Ice Capades, never "club kid".
  // Style Summit 00:13:32, Club USA 00:21:53, Traver Rains 00:45:57.
  s04e08:
    "Richie Rich, the San Francisco club kid Michael Alig flew in for the Style Summit: the Ice Capades, Club USA, Hotel 17 and Heatherette with Traver Rains.",
  // Search pages, 15 Dec 2026 (Search Console 7-13 Dec): "michelle visage house of magnifique" 25 impressions, no click -
  // the blurb never named her ballroom house. House of Magnifique 00:13:08, Love Ball 00:31:00, Seduction 00:35:52,
  // RuPaul from 00:00:36.
  s02e01:
    "Michelle Visage, Drag Race judge, on the House of Magnifique and her first ball, voguing at the Love Ball, Seduction's hit and meeting RuPaul.",
  // Search pages, 17 Dec 2026: the blurb never named Basquiat or Richard's book. The Mudd Club, the book 00:01:19; Jean-Michel
  // Basquiat 00:23:52 (still SAMO, always on the dance floor).
  s02e11:
    "Richard Boch, the Mudd Club's doorman and author of The Mudd Club, on Steve Mass, 77 White Street and a teenage Jean-Michel Basquiat, still SAMO, dancing.",
};

/** Library film/TV pages whose searchers ask a question the page answers (search pages, 9 Dec 2026: "when did rhony
 *  start" 16 and "when did real housewives of new york start" 10 impressions in a week, no click - the snippet never said
 *  when). The answer first, from the page itself; who brings it up after it when it fits. `alternateName` goes in the page
 *  data. Whole sentences, under 158. */
export const SCREEN_SEARCH: Record<string, { lead: string; alternateName?: string; title?: string }> = {
  "real-housewives-of-new-york-city": {
    lead: "The Real Housewives of New York City (RHONY) started on Bravo on 4 March 2008, with Bethenny Frankel, Luann de Lesseps, Ramona Singer and Jill Zarin.",
    alternateName: "RHONY",
  },
  // Search pages, 10 Dec 2026: "sweet charity" 22 impressions a week, no click (2-8 Dec). A film query, so the snippet
  // says what the film is first (the page's own cast and team), then how it comes up on the show (S4E9, 00:08:30).
  // Lisa, 13 Dec 2026: the show streams on WOW Presents Plus now - the snippet says so (src/data/on-wow.ts).
  "behind-the-velvet-ropes": {
    lead: "Behind the Velvet Ropes, the fashion TV show Lauren Ezersky hosted and produced, now streams on WOW Presents Plus. She tells its story on Night Fever S4E6.",
  },
  "sweet-charity": {
    lead: "Sweet Charity (1969), Bob Fosse's first film as director: Shirley MacLaine as a New York dance-hall hostess - and Smithereens ending on a Sweet Charity note.",
  },
  // Search pages, 17 Dec 2026 (Lisa, 16 Dec: Netflix's Jean-Michel Basquiat came out 11 Dec and people will search its
  // references). The films about him said only "– film" and "cast, team and what the Night Fever guests said about it".
  // `title` = the whole page title before " | Night Fever". Facts from each page's own story (src/data/item-stories.ts)
  // and credits; Netflix Tudum for the new film (read 17 Dec 2026).
  "jean-michel-basquiat-2026-film": {
    title: "Jean-Michel Basquiat (2026) – Netflix documentary",
    lead: "Netflix's Jean-Michel Basquiat (2026), made with his sisters, by Quinn Whitney Wilson and Viridiana Lieberman: who's who, from Michael Holman to Fab 5 Freddy.",
  },
  "basquiat-1996-film": {
    title: "Basquiat (1996) – Julian Schnabel's film, Jeffrey Wright",
    lead: "Basquiat (1996), Julian Schnabel's first film: Jeffrey Wright as Jean-Michel, David Bowie as Andy Warhol, Gary Oldman, Dennis Hopper - and Gray playing again.",
  },
  "jean-michel-basquiat-the-radiant-child": {
    lead: "Tamra Davis's 2010 film around her 1986 interview with Jean-Michel Basquiat, with Fab 5 Freddy, Glenn O'Brien, Kenny Scharf, Michael Holman and Annina Nosei.",
  },
  "boom-for-real-the-late-teenage-years-of-jean-michel-basquiat": {
    title: "Boom for Real (2017) – Sara Driver's film of teenage Basquiat",
    lead: "Sara Driver's 2017 film of Jean-Michel Basquiat's teenage years, 1978-81: SAMO, Gray, TV Party, told by Al Diaz, Fab 5 Freddy, Kenny Scharf, Patricia Field.",
  },
  "tv-party": {
    title: "TV Party (1978–1982) – Glenn O'Brien's show with Basquiat",
    lead: "Glenn O'Brien's public-access show (1978-1982) with Blondie's Chris Stein: Jean-Michel Basquiat typing SAMO lines, Debbie Harry, David Byrne, Klaus Nomi.",
  },
  "downtown-81": {
    title: "Downtown 81 (2001) – starring Jean-Michel Basquiat",
    lead: "Jean-Michel Basquiat stars in Glenn O'Brien's Downtown 81, shot 1980-81, out 2001, with Debbie Harry and Fab 5 Freddy. Nora Burns brings it up in S6E5.",
  },
};

/** A page title Google shows whole (SEO check, 29 Nov 2026: 521 titles were cut off): the first of `mains` that fits in
 *  about 65 characters with " | Night Fever AFTERPARTY", else with " | Night Fever", else on its own. Put the fullest
 *  wording first ("Peppo Vanini – co-owner of Xenon") and shorter ones after. When even the last one is too long, it stays
 *  whole (search pages, 6 Dec 2026): Google trims what it shows by itself, but a title we cut ourselves lost the words
 *  people search for - "Gabriel Rotello's Downtown Dukes & Divas Show at Limelight in…" dropped the year and the "…"
 *  replaced nothing a searcher types. 22 pages, mostly Nelson Sullivan's tapes and Studio 54 / Palladium cards. */
export function siteTitle(mains: string | string[], max = 65): string {
  const list = typeof mains === "string" ? [mains] : mains;
  for (const main of list)
    for (const end of [" | Night Fever AFTERPARTY", " | Night Fever", ""]) if (main.length + end.length <= max) return main + end;
  return list[list.length - 1]!;
}

/** Library art pages whose title lost the names people search for to the "…" cut (search pages, 12 Dec 2026: the Club She
 *  card had 22 impressions at position 5.6 in a week, no click, and read "Club She, with John Sex, Haoui Montaug and
 *  David…, Tunnel, 1987"). Page -> its title, within 65 characters, the piece and club first, then everyone on it. */
export const ART_TITLES: Record<string, string> = {
  "tunnel-club-she-with-john-sex-haoui-montaug-and-david-burns-card-tunnel-1987":
    "Club She card, Tunnel 1987 – John Sex, Haoui Montaug, David Burns",
  // Search pages, 15 Dec 2026: Google clicks 7-13 Dec, but the title read "Party for Werner Herzog's Where The Green Ants
  // Dream · Card with Envelope, Area, 5 Feb 1985" - the kind part in the middle, the year at the very end.
  "area-party-for-werner-herzog-s-where-the-green-ants-dream-card-with-envelope-are":
    "Werner Herzog party card, Area 1985 – Where the Green Ants Dream",
  // Search pages, 18 Dec 2026: first click (Search Console 10-16 Dec), but the title read "Details Magazine at AREA, Area,
  // 1 Nov 1983" - the dealer's name for the piece already says AREA, and the club went in again.
  "area-details-magazine-at-area-6-page-miniature-magazine-with-miniature-magnifyin":
    "Details magazine at Area, 1 Nov 1983 – miniature magazine",
  // Search pages, 19 Dec 2026: Google clicks two weeks running, but the 114-character title was cut ("The Stranger Than
  // Paradise screening party, with Jim Jarmusch, John Lurie and the Lounge Lizards, Danceteria, 1982"). It had no share
  // picture yet, so the 291 newer pieces without one got theirs in the same change (scripts/og-library.py --new).
  "danceteria-stranger-than-paradise-screening-party-with-jim-jarmusch-john-lurie-a":
    "Stranger Than Paradise party, Danceteria 1982 – Jarmusch, Lurie",
};

/** Library art pages that Google sends visitors to, whose description only repeated the title ("Area: Party for Werner
 *  Herzog's Where The Green Ants Dream, Card with Envelope. Who made it and what the Night Fever guests said about it.").
 *  What the piece is and when, in whole sentences, under 158 (search pages, 15 Dec 2026). Only what the piece and its
 *  dealer listing say - no guess at who made it. */
export const ART_DESCRIPTIONS: Record<string, string> = {
  // Where the Green Ants Dream: Werner Herzog's 1984 film (Cannes 1984). Card + envelope, Gallery 98, 5 Feb 1985.
  "area-party-for-werner-herzog-s-where-the-green-ants-dream-card-with-envelope-are":
    "Area's invitation card, with its envelope, to the club's 5 February 1985 party for Werner Herzog's film Where the Green Ants Dream - and Area on Night Fever.",
  // Gallery 98's card, dated 1991; the page doesn't say more about the screening, so neither does this.
  "limelight-dancing-into-pride-weekend-with-the-one-nation-under-god-screening-car":
    "A 1991 Limelight club card: Dancing into Pride Weekend, with a screening of One Nation Under God - and what Night Fever guests remember of the Limelight.",
  // Gallery 98's listing (read 18 Dec 2026): "Details Magazine at AREA, 6-Page Miniature Magazine with Miniature Magnifying
  // glass for viewing", 1 Nov 1983, no maker named - so neither does this.
  "area-details-magazine-at-area-6-page-miniature-magazine-with-miniature-magnifyin":
    "Details Magazine at AREA, 1 November 1983: a 6-page miniature magazine with its own tiny magnifying glass for reading it - and Area on Night Fever.",
  // Gallery 98's listing (read 19 Dec 2026): "for the 30 minute version of Stranger Than Paradise, which was briefly screened
  // before the release of the feature length film in 1984" - so the card's 1982 is right; Ester (Eszter) Balint named too.
  "danceteria-stranger-than-paradise-screening-party-with-jim-jarmusch-john-lurie-a":
    "Danceteria's 1982 card for a screening party of the 30-minute Stranger Than Paradise, before Jim Jarmusch's 1984 feature, with John Lurie and Eszter Balint.",
};

/** "Sweet Charity (1969) – film", "The Real Housewives of New York City (2008) – TV show": longest first, for siteTitle. */
export function screenTitles(name: string, kind: string, line: string): string[] {
  const label = kind.startsWith("TV") ? kind : kind.toLowerCase();
  const found = /(?:^|· )(\d{4})(?:[–-]\d{0,4})?$/.exec(line)?.[1] ?? "";
  const year = found && !name.includes(found) ? found : "";
  const named = year ? `${name} (${year})` : name;
  return [`${named} – ${label}`, named, `${name} – ${label}`, name];
}

/** Library film/TV page description (search pages, 8 Dec 2026: "sweet charity" showed its page 21 times in a week without
 *  a click - every one of the 330 pages said the same "what the Night Fever guests said about it"). Names who brings it
 *  up and where, then the old wording as fallbacks, all within fitDescription's length. `said` = quote speakers and
 *  moment guests in page order, each with its episode code ("S4E9"). */
export function screenDescription(name: string, line: string, said: { who: string; code: string }[]): string {
  const lead = `${name} (${/\(\d{4}\)$/.test(name) ? line.replace(/ · \d{4}$/, "") : line})`;
  const who = [...new Set(said.map((s) => s.who))];
  const codes = [...new Set(said.map((s) => s.code))];
  const rest = ": everyone who was involved, cast and team, what the Night Fever guests said about it and its clip.";
  const named =
    who.length === 0
      ? []
      : who.length === 1
        ? [
            `: ${who[0]} brings it up in Night Fever ${codes.length <= 2 ? codes.join(" and ") : `(${codes.length} episodes)`} - with its cast, team and clip.`,
            `: ${who[0]} brings it up in Night Fever ${codes.length <= 2 ? codes.join(" and ") : `(${codes.length} episodes)`}.`,
          ]
        : who.length <= 3
          ? [
              `: ${who.slice(0, -1).join(", ")} and ${who[who.length - 1]} bring it up on Night Fever - with its cast, team and clip.`,
              `: ${who.slice(0, -1).join(", ")} and ${who[who.length - 1]} bring it up on Night Fever.`,
              ...(who.length === 3 ? [`: ${who[0]}, ${who[1]} and one more bring it up on Night Fever.`] : []),
            ]
          : [
              `: ${who[0]}, ${who[1]} and ${who.length - 2} more bring it up on Night Fever - with its cast, team and clip.`,
              `: ${who[0]}, ${who[1]} and ${who.length - 2} more bring it up on Night Fever.`,
            ];
  return fitDescription(lead, [...named, rest, ": cast, team and what the Night Fever guests said about it.", " - and what the Night Fever guests said about it.", "."]);
}

/** A search description within about 158 characters (SEO check, 29 Nov 2026: Library pages ran to 175): `lead` with the
 *  first of `tails` that still fits, else `lead` alone (cut at a sentence or word when even that is too long). */
/** The line plus `tail` when both fit in `max`, else the line alone. */
export const withTail = (line: string, tail: string, max = 158) => (!line.endsWith("…") && line.length + tail.length <= max ? line + tail : line);

export function fitDescription(lead: string, tails: string[], max = 158): string {
  for (const tail of tails) if (lead.length + tail.length <= max) return lead + tail;
  return clip(lead, max);
}

/** "Susanne Bartsch – Night Fever S2E3: the Blitz, Savage & the Love Balls", kept within about 65 characters so
 *  Google doesn't cut it: guest and show first, then as many topics as fit (SEO check, 4 Nov 2026). */
export function episodeTitle(guest: string, code: string, topics?: string, max = 65): string {
  const base = `${guest} – Night Fever ${code}`;
  if (!topics) return base;
  const items = topics.split(/, | & /);
  for (let n = items.length; n > 0; n--) {
    const list = n === 1 ? items[0] : `${items.slice(0, n - 1).join(", ")} & ${items[n - 1]}`;
    const title = `${base}: ${list}`;
    if (title.length <= max) return title;
  }
  return base;
}

/** Head for an episode reference page: keyword title, share picture and PodcastEpisode structured data. */
/** The guest as a schema.org Person. Their A–Z card forwards to the episode page (one page per guest, Lisa 1 Nov 2026),
 *  so the fuller Person from the card (description, jobTitle, image) lives here now. */
function guestPerson(id: string, name: string) {
  const g = guests.find((x) => episodeIdOf(x.episode) === id);
  const person: Record<string, unknown> = { "@type": "Person", name: g?.name ?? name, image: abs(`/og/${id}.jpg`) };
  if (g?.tagline) person["description"] = g.tagline;
  if (GUEST_LINES[id]) person["jobTitle"] = GUEST_LINES[id];
  // Other names the guest is searched by (Lisa, 27 Nov 2026, "A3"): Tish Gervais, Desi Monster.
  const alt = ALTERNATE_NAMES[id];
  if (alt?.length) person["alternateName"] = alt.length === 1 ? alt[0] : alt;
  const same = GUEST_SAME_AS[id];
  if (same?.length) person["sameAs"] = same.length === 1 ? same[0] : same;
  return person;
}

/** The guest's own Wikipedia and Wikidata pages, for the episode page's markup only (never a visible link - outside-links
 *  rule). The guest's row links to the WOW episode, so Google had nothing tying the page to the person people search for
 *  (search pages, 13 Dec 2026: "lauren ezersky" 203 impressions in a week, the page at position 11, no click). Add a guest
 *  only with pages checked to be about them. */
export const GUEST_SAME_AS: Record<string, string[]> = {
  s04e06: ["https://en.wikipedia.org/wiki/Lauren_Ezersky", "https://www.wikidata.org/wiki/Q6500208"],
  // Search pages, 16 Dec 2026 ("peter gatien" new). Wikidata id from DBpedia's owl:sameAs for the Wikipedia page.
  s01e04: ["https://en.wikipedia.org/wiki/Peter_Gatien", "https://www.wikidata.org/wiki/Q7174188"],
  // Search pages, 19 Dec 2026: every other guest whose own Wikipedia article exists (Wikidata id read from the article page).
  // Each checked to be about the guest. Left out on purpose: Jenny Talia (the article is an Australian comedy singer of the
  // same name), Miss Guy (redirects to his band, Toilet Böys), Chi Chi Valenti & Johnny Dynell (two people, one page),
  // and the 18 guests with no article.
  s01e01: ["https://en.wikipedia.org/wiki/Dianne_Brill", "https://www.wikidata.org/wiki/Q106597725"],
  s01e02: ["https://en.wikipedia.org/wiki/Michael_Musto", "https://www.wikidata.org/wiki/Q13405921"],
  s01e03: ["https://en.wikipedia.org/wiki/Lisa_Edelstein", "https://www.wikidata.org/wiki/Q229197"],
  s01e08: ["https://en.wikipedia.org/wiki/Luis_Camacho_(dancer)", "https://www.wikidata.org/wiki/Q65030576"],
  s01e09: ["https://en.wikipedia.org/wiki/Moby", "https://www.wikidata.org/wiki/Q14045"],
  s01e10: ["https://en.wikipedia.org/wiki/Joey_Arias", "https://www.wikidata.org/wiki/Q6214266"],
  s02e01: ["https://en.wikipedia.org/wiki/Michelle_Visage", "https://www.wikidata.org/wiki/Q6837278"],
  s02e02: ["https://en.wikipedia.org/wiki/Jayne_County", "https://www.wikidata.org/wiki/Q920964"],
  s02e03: ["https://en.wikipedia.org/wiki/Susanne_Bartsch", "https://www.wikidata.org/wiki/Q7648747"],
  s02e04: ["https://en.wikipedia.org/wiki/Nikki_Haskell", "https://www.wikidata.org/wiki/Q51480227"],
  s02e05: ["https://en.wikipedia.org/wiki/Connie_Fleming", "https://www.wikidata.org/wiki/Q135834700"],
  s02e06: ["https://en.wikipedia.org/wiki/Michael_Schmidt_(designer)", "https://www.wikidata.org/wiki/Q6834187"],
  s02e08: ["https://en.wikipedia.org/wiki/Michelangelo_Signorile", "https://www.wikidata.org/wiki/Q1931006"],
  s02e09: ["https://en.wikipedia.org/wiki/Linda_Simpson", "https://www.wikidata.org/wiki/Q129016848"],
  s03e01: ["https://en.wikipedia.org/wiki/Patricia_Field", "https://www.wikidata.org/wiki/Q443470"],
  s03e02: ["https://en.wikipedia.org/wiki/Martha_Wash", "https://www.wikidata.org/wiki/Q465302"],
  s03e03: ["https://en.wikipedia.org/wiki/Kevin_Aviance", "https://www.wikidata.org/wiki/Q6395755"],
  s03e04: ["https://en.wikipedia.org/wiki/Man_Parrish", "https://www.wikidata.org/wiki/Q459920"],
  s03e05: ["https://en.wikipedia.org/wiki/Cherry_Vanilla", "https://www.wikidata.org/wiki/Q5092503"],
  s03e06: ["https://en.wikipedia.org/wiki/Eric_Goode", "https://www.wikidata.org/wiki/Q5386596"],
  s03e08: ["https://en.wikipedia.org/wiki/Larry_Tee", "https://www.wikidata.org/wiki/Q4993368"],
  s03e09: ["https://en.wikipedia.org/wiki/Cat_Marnell", "https://www.wikidata.org/wiki/Q5051047"],
  s04e01: ["https://en.wikipedia.org/wiki/Daphne_Guinness", "https://www.wikidata.org/wiki/Q798174"],
  s04e02: ["https://en.wikipedia.org/wiki/Mickey_Boardman", "https://www.wikidata.org/wiki/Q16987951"],
  s04e03: ["https://en.wikipedia.org/wiki/Bebe_Buell", "https://www.wikidata.org/wiki/Q275593"],
  s04e04: ["https://en.wikipedia.org/wiki/Zaldy", "https://www.wikidata.org/wiki/Q30305555"],
  s04e08: ["https://en.wikipedia.org/wiki/Richie_Rich_(designer)", "https://www.wikidata.org/wiki/Q7330568"],
  s04e09: ["https://en.wikipedia.org/wiki/Susan_Seidelman", "https://www.wikidata.org/wiki/Q270372"],
  s04e10: ["https://en.wikipedia.org/wiki/Ann_Magnuson", "https://www.wikidata.org/wiki/Q538546"],
  s05e01: ["https://en.wikipedia.org/wiki/Nell_Campbell", "https://www.wikidata.org/wiki/Q273092"],
  s05e02: ["https://en.wikipedia.org/wiki/Jodie_Harsh", "https://www.wikidata.org/wiki/Q6207970"],
  s05e03: ["https://en.wikipedia.org/wiki/Amanda_Lepore", "https://www.wikidata.org/wiki/Q242443"],
  s05e04: ["https://en.wikipedia.org/wiki/Nick_Egan", "https://www.wikidata.org/wiki/Q16189021"],
  s05e05: ["https://en.wikipedia.org/wiki/Brad_Gooch", "https://www.wikidata.org/wiki/Q4953956"],
  s05e06: ["https://en.wikipedia.org/wiki/Christopher_Makos", "https://www.wikidata.org/wiki/Q3675863"],
  s05e08: ["https://en.wikipedia.org/wiki/April_Palmieri", "https://www.wikidata.org/wiki/Q4782060"],
  s05e09: ["https://en.wikipedia.org/wiki/Screamin%27_Rachael", "https://www.wikidata.org/wiki/Q19663712"],
  s06e01: ["https://en.wikipedia.org/wiki/James_St._James", "https://www.wikidata.org/wiki/Q6143473"],
  s06e04: ["https://en.wikipedia.org/wiki/Raja_Gemini", "https://www.wikidata.org/wiki/Q7649891"],
  s06e08: ["https://en.wikipedia.org/wiki/William_Norwich", "https://www.wikidata.org/wiki/Q113162526"],
};

export function episodeHead(id: string, references: number) {
  const ep = episodeById(id);
  const code = `S${ep.season}E${ep.episode}${ep.part ?? ""}`;
  const topics = EPISODE_TOPICS[id];
  const title = EPISODE_SEARCH_TITLES[id] ?? episodeTitle(EPISODE_TITLE_NAME[id] ?? ep.guest, code, topics);
  // Each episode its own description (Lisa, 27 Nov 2026, "A2"): who the guest is and what they talk about, from the blurb,
  // then the AFTERPARTY line. Before, every episode said the same "All N names, clubs, places and looks…".
  const blurb = ep.blurb?.trim().replace(/[.!]$/, "");
  const description = EPISODE_SEARCH_DESCRIPTIONS[id]
    ? EPISODE_SEARCH_DESCRIPTIONS[id]
    : blurb
    ? withTail(clip(`${blurb}.`, 158), ` All ${references} names, clubs and looks from Night Fever ${code}, timestamped.`)
    : `All ${references} names, clubs, places and looks from ${ep.guest}'s Night Fever interview (${code}), each timestamped to play from that moment. Dive in!`;
  const path = `/episodes/${id}`;
  const head = pageHead({ path, title, description, image: `/og/${id}.jpg`, type: "article" });
  const episode = {
    "@type": "PodcastEpisode",
    name: `${ep.guest} - Night Fever`,
    episodeNumber: ep.episode,
    datePublished: ep.released,
    timeRequired: isoDuration(ep.runtime),
    description: ep.blurb,
    url: ep.watchUrl,
    associatedMedia: { "@type": "MediaObject", contentUrl: ep.audioUrl },
    actor: guestPerson(id, ep.guest),
    partOfSeason: { "@type": "PodcastSeason", seasonNumber: ep.season },
    partOfSeries: { "@type": "PodcastSeries", name: "Night Fever", url: "https://www.wowpresentsplus.com/night-fever" },
  };
  return {
    ...head,
    scripts: [
      jsonLd({
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: title,
        url: abs(path),
        description,
        image: abs(`/og/${id}.jpg`),
        // When the AFTERPARTY went up, so Google doesn't date the page by the podcast's air date (SEO check, 4 Nov 2026).
        // The real day (afterpartyLive), never the ordering date, which runs ahead of the calendar (clean-up, 28 Nov 2026).
        ...(publishedDay(ep.afterpartyLive) ? { datePublished: publishedDay(ep.afterpartyLive) } : {}),
        isPartOf: { "@type": "WebSite", name: SITE_NAME, url: SITE },
        author: PAGE_AUTHOR,
        about: episode,
        mainEntity: episode,
      }),
    ],
  };
}

// Research notes in a story line ("No Wikipedia page; links to WOW", "Article not found online") explain where a
// link goes - useful in the reference list, not in a search result. cardDescription() leaves them out.
// "covered on the WOW page" (search pages, 10 Dec 2026): the Pop Tarts' snippet read "Fenton and Randy's band. covered on
// the WOW page." once "No page of their own;" had gone.
const NOTE = /\b(source shows|wikipedia|links? (is )?to|link goes to|not (found|confirmed) online|no page|page of (its|his|her|their) own|has no page|covered (on|by) the [^.;]* page)\b/i;

/** Drop research notes and "Likewise"-style openers from a story line; "" when nothing readable is left. */
// A full stop after "St." (St. Marks Place), "Dr.", "Mr.", "No." or an initial ("J. Edgar") doesn't end a sentence - the
// split used to cut Boy Bar's line to "A gay bar on St." (clean-up, 28 Nov 2026).
const SHORT = String.raw`\b(?:St|Mt|Dr|Mr|Mrs|Ms|Jr|Sr|Ave|No|vs|Vol|Inc|Co|Bros|Ft|[A-Z])`;
/** The gap after a sentence (or a ";" clause), not after an abbreviation. */
const SENTENCE_GAP = new RegExp(String.raw`(?<=[.;!?])(?<!${SHORT}\.)\s+`);
const firstSentence = (text: string): string => text.split(new RegExp(String.raw`(?<=[.!?])(?<!${SHORT}\.)\s+`))[0]!;

export function cleanStory(story: string): string {
  const parts = story
    .replace(/^(likewise|ditto|same here|same)\b[\s.,:;–-]*/i, "")
    .split(SENTENCE_GAP)
    .filter((part) => part.trim() && !NOTE.test(part));
  const text = parts.join(" ").trim().replace(/[;,:\s–-]+$/, "");
  if (!text) return "";
  const sentence = text.charAt(0).toUpperCase() + text.slice(1);
  return /[.!?…]$/.test(sentence) ? sentence : `${sentence}.`;
}

/** Research notes out of a line, nothing else changed (no capital, no full stop added) - for card lines and "what was said"
 *  on the AFTERPARTY pages (hosts' pages, 12 Dec 2026: James's Filthy Mouth Contest card read "Source shows a 1987..."). */
export function dropNotes(line: string): string {
  return line.split(SENTENCE_GAP).filter((part) => part.trim() && !NOTE.test(part)).join(" ").trim().replace(/[;,:\s–-]+$/, "");
}

// Small words a cut must not end on ("…the Club Kids - and.").
const DANGLING = /(?:[\s,;:–-]+(?:and|or|but|nor|the|a|an|to|from|with|of|in|on|at|as|by|for|into|that|who|which|his|her|their|its))+$/i;

/** Cut to at most `max` characters, at the end of a sentence when one fits, then at a clause or a list item ("Studio 54,
 *  outlaw parties, ACT UP, the Club Kids."), and only when neither works at a word with "…" (SEO check, 8 Dec 2026: 51 of
 *  the 64 AFTERPARTY pages showed a description cut mid-list, "…and, as he tells it, the vodka…"). */
export function clip(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const ends = [...cut.matchAll(new RegExp(String.raw`(?<!${SHORT})[.!?] `, "g"))].map((m) => m.index!);
  const end = ends.length ? ends[ends.length - 1]! : -1;
  if (end >= max * 0.45) return cut.slice(0, end + 1);
  const clause = cut.lastIndexOf("; ");
  if (clause >= max * 0.5) return `${cut.slice(0, clause)}.`;
  // A list item, a clause or an aside ends at ", ", ": " or " - " / " – ": end the line there with a full stop.
  const cuts = [...cut.matchAll(/, |: | - | – /g)].map((m) => m.index!).sort((a, b) => b - a);
  for (const at of cuts) {
    if (at < max * 0.5) break;
    const head = cut.slice(0, at).replace(DANGLING, "").replace(/[\s,;:–-]+$/, "");
    // Not inside an open bracket or quote, not inside an aside that opened with " - and," ("the Club Kids - and, as he
    // tells it."), and long enough to say something.
    const open = (head.match(/\(/g) ?? []).length > (head.match(/\)/g) ?? []).length || (head.match(/"/g) ?? []).length % 2 === 1;
    const aside = /(?:^| [-–] )(?:and|or|but|as|so|then)\b[^-–]*$/i.test(head.slice(head.search(/ [-–] [^-–]*$/)));
    if (!open && !aside && head.length >= max * 0.45) return /[.!?]$/.test(head) ? head : `${head}.`;
  }
  return cut.slice(0, max - 1).replace(/[\s,;:–-]+\S*$/, "") + "…";
}

/** "S5E1, S2E2" -> "S2E2, S5E1": episode codes in the order of the show (clean-up, 28 Nov 2026). */
const showKey = (code: string) => {
  const m = /S(\d+)E(\d+)/i.exec(code);
  return m ? Number(m[1]) * 1000 + Number(m[2]) : 0;
};
const inShowOrder = (codes: string[]) => [...codes].sort((a, b) => showKey(a) - showKey(b) || a.localeCompare(b));

/** Search description for an A–Z card: a clean story line plus where it comes up, about 155 characters at most. */
export function cardDescription(name: string, story: string, episodeCodes: string[]): string {
  const n = episodeCodes.length;
  const where = n === 0 ? "" : n <= 3 ? ` Mentioned in Night Fever ${inShowOrder(episodeCodes).join(", ")}.` : ` Mentioned in ${n} Night Fever episodes.`;
  const clean = cleanStory(story);
  const lead = clean ? `${name}: ${clean}` : `${name} in the Night Fever podcast - every story, night and connection.`;
  const withWhere = clip(lead, 158 - where.length) + where;
  // A line cut mid-sentence ("…") reads worse in a search result than a whole sentence without the episode count
  // (SEO check, 16 Nov 2026), so drop the count when that lets the sentence end properly.
  // A very short line (22 cards, SEO check 29 Nov 2026: "ACT UP: Musto joined in 1987.") says what the page gives you too.
  if (!withWhere.includes("…")) return withWhere.length < 90 ? `${withWhere} Every moment it comes up, linked to the time in the episode.` : withWhere;
  const whole = clip(lead, 158);
  return whole.includes("…") ? withWhere : whole;
}

/** Search description for an In memoriam or club page (SEO check, 16 Nov 2026): the whole first sentence of its own story -
 *  these are written long, and a whole sentence that Google shortens itself reads better than one cut here with "…" -
 *  plus where it comes up when that still fits in about 158 characters. */
export function pageDescription(name: string, story: string, episodeCodes: string[]): string {
  const clean = cleanStory(story);
  if (!clean) return cardDescription(name, story, episodeCodes);
  let first = firstSentence(clean);
  // A very short first sentence ("Six foot six, bald and unafraid.") takes the next one along when it fits (search pages,
  // 29 Nov 2026: Dean Johnson's description never said Dean and the Weenies).
  if (first.length < 60) {
    const two = firstSentence(clean.slice(first.length).trim());
    if (two) {
      const both = clip(`${first} ${two}`, 158 - name.length - 2);
      // Cut at a comma rather than after a stray "and" when the second sentence doesn't fit whole.
      const comma = both.endsWith("…") ? both.lastIndexOf(", ") : -1;
      first = comma > first.length ? `${both.slice(0, comma)}…` : both;
    }
  }
  let lead = `${name}: ${first}`;
  // A long first sentence is cut at a clause or list item when that reads whole (SEO check, 8 Dec 2026: 42 In memoriam
  // and club descriptions ran past 160 characters, Aileen Mehle's to 226); otherwise the whole sentence stays.
  if (lead.length > 158) {
    const cut = clip(lead, 158);
    if (!cut.endsWith("…")) lead = cut;
  }
  if (lead.length > 230) return cardDescription(name, story, episodeCodes);
  const n = episodeCodes.length;
  const where = n === 0 ? "" : n <= 3 ? ` Mentioned in Night Fever ${inShowOrder(episodeCodes).join(", ")}.` : ` Mentioned in ${n} Night Fever episodes.`;
  return lead.length + where.length <= 158 ? lead + where : lead;
}
