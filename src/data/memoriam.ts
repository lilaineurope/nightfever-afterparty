// In memoriam pages (Lisa, 4 Nov 2026, "option C"): people the guests talk about who have died get a fuller A–Z page -
// dates, a short story, and a wall of what the guests said about them, each quote with its play-from timestamp.
// Quotes are cleaned-up lines from the episode transcripts; show Lisa new quotes before they go live.
// Facts: obituaries (Brian: Los Angeles Blade 31 Jan 2019, amNY Feb 2019, Howl! Arts 30 Jan 2019); daily batches: Wikipedia.

import type { MusicPicture } from "@/data/person-profiles";
import type { LookShow } from "@/components/dress-box";
import type { Slot } from "@/data/fashion-slots";

export type MemoriamQuote = {
  episode: string; // episode id, e.g. "s04e10"
  who: string; // who says it
  time: string; // hh:mm:ss in the episode
  quote: string;
  /** What was being talked about, in a few words, shown above the quote (Lisa, 27 Nov 2026: "for quotes give them more context"). */
  context?: string;
  /** Kept behind the wall's "more quotes" button so the three columns stay even (Lisa, 13 Dec 2026, RuPaul). */
  more?: boolean;
};

/** One look on an In memoriam page's lookbook (Lisa, 13 Dec 2026, Leigh Bowery: "collect all looks"): when and what it was,
 *  who made it and where it was worn, its story, and the film where it can be seen (start at hh:mm:ss). Typed cards only -
 *  no drawn pictures of a look. */
export type MemoriamLook = {
  year: string;
  name: string;
  made?: string;
  where?: string;
  text: string;
  video?: { id: string; title: string; start?: string };
  source?: string;
  /** The pieces by Wardrobe rail, only what the look's story names (Lisa, 13 Dec 2026, Leigh Bowery: "start building the
   *  wardrobe"; she picked "pieces per look + Wardrobe"). They show on the open look and dress the Wardrobe (src/data/closet.ts). */
  pieces?: { slot: Slot; label: string; hex?: string; full?: boolean }[];
  /** A real photo of the look behind its card (Lisa, 13 Dec 2026: "add pictures of looks in the background of the boxes"):
   *  a file in src/assets/music-pictures, free to use or used with the photographer's yes, credited on the open look; or a
   *  still from a video of the look (Lisa, 14 Dec 2026: "check all the videos for looks ... take screenshot of all of them").
   *  `focus` is the CSS background position (default "center 25%", the face and shoulders). The server fills `src`.
   *  `whole` shows the photo uncropped above the card's words instead of behind them (Lisa, 22 Dec 2026: Creative Commons
   *  photos that allow no changes may be used "with credit, uncropped"; Willi Smith's museum pieces first). */
  picture?: { file: string; credit: string; alt: string; focus?: string; whole?: true; src?: string | undefined };
};

export type Memoriam = {
  born: string; // "" when no source gives the year (the page then shows "Died <year>")
  died: string;
  diedLine: string; // "Died 30 January 2019 in New York, aged 62"
  convictedLine?: string; // on the name card between the dates and "died" (Michael Alig, Lisa 21 Nov 2026)
  aka?: string;
  first?: string; // name used in "<first>'s story" when the first name isn't what people call them (Angel Melendez)
  story: string;
  /** [year, line] - or [year, line, undefined, source] where a fact names where it comes from, printed small under the line
   *  (SEO fix 1, Lisa 21 Dec 2026: "dated facts with one outside source each"; Peppo Vanini kept his from his person page). */
  timeline: ([string, string] | [string, string, undefined, string])[];
  liftedUp: string[]; // people they gave a start
  rooms: string[]; // clubs, nights, places
  said: MemoriamQuote[];
  /** More links under the rooms (Lisa, 27 Nov 2026, top Google search pages): a heading and A–Z names. */
  also?: { heading: string; names: string[] };
  /** "On film" (Lisa, 27 Nov 2026): videos about them in the jukebox cabinet, like person pages; `playlist` once public. */
  videos?: { id: string; title: string }[];
  playlist?: string;
  /** No "In the episodes" list: the quote wall already shows every moment (Lisa, 13 Dec 2026, Marlene Dietrich: "that is a
   *  double, drop in the episodes, we have the quotes already"). */
  noEpisodeList?: boolean;
  /** A work card's ▶ (a video of On film): the work list sits next to On film under the story box on every In memoriam page
   *  with both (Lisa, 13 Dec 2026, Marlene Dietrich first, then "apply to all"). */
  workVideos?: Record<string, string>;
  /** "From @<account>" (Lisa, 14 Dec 2026, Leigh Bowery: "can we embeed the instagram account pictures somehow" - picked
   *  the click-to-load box): hand-picked public posts, shown through Instagram's own embed only after a visitor presses. */
  instagram?: { account: string; by?: string; posts: { id: string; label: string }[] };
  /** "Leave a note" moves to the foot of the page, right above the map (Lisa, 13 Dec 2026, Leigh Bowery: "move message leigh box to the bottom"). */
  noteAtBottom?: boolean;
  memorial?: { label: string; href: string };
  // "Read more" on the name card instead of the Google search, when there is no Wikipedia article (Lisa, 4 Nov 2026).
  readMore?: { label: string; href: string };
  wikidata?: string; // for the page markup (sameAs)
  watch?: { title: string; youtube: string; note?: string }[]; // YouTube links (Lisa, 6 Nov 2026)
  /** A designer look made for them, shown with REAL photos only (Lisa, 13 Dec 2026, Marlene Dietrich: "include elektrocouture
   *  marlene dress"): a heading, a few lines of its story (names link) and the pictures, each a file in src/assets/music-pictures
   *  with its caption and credit - the same prints and big view as "<first> in pictures" on music pages. */
  /** A new film about them (Lisa, 16 Dec 2026, Jean-Michel Basquiat: "there is a new basquiat documentary, I expect lots of
   *  people watching it on Netflix and then search for references"): its own box under the dates and story - what it is,
   *  the facts, who talks in it (their pages) and the trailer, loaded only on play - linking the film's Library page `slug`. */
  film?: { slug?: string; kicker: string; title: string; text: string; facts: [string, string][]; cast: string[]; trailer: { id: string; title: string } };
  /** "<first>'s looks" (Lisa, 13 Dec 2026, Leigh Bowery): the lookbook box, LooksBox in src/components/looks-box.tsx. */
  looks?: MemoriamLook[];
  /** "<first> in pictures" (Lisa, 17 Dec 2026, Basquiat: "can we do a picture gallery of basquiat"): free photos only (public
   *  domain or Creative Commons, each credited), files in src/assets/music-pictures; a press opens one big. */
  pictures?: MusicPicture[];
  /** "<first>'s paintings" (Lisa, 17 Dec 2026, Basquiat: "a gallery of his work"): typed museum wall labels, no pictures - the
   *  paintings are under copyright. `link` = the museum's own page for it (it shows the picture), only pages that load. */
  paintings?: { title: string; year: string; where: string; text: string; link?: [string, string] }[];
  look?: {
    heading: string;
    text: string;
    facts?: [string, string][];
    pictures: MusicPicture[];
    /** Words in the text and facts that link out, e.g. an exhibition to its page (Lisa, 13 Dec 2026, Marlene Dietrich: "set
     *  link to google arts, stuttgart and chicago exhibition"). Only pages that still load; first mention of each link only. */
    links?: [string, string][];
    /** Every place it was on show, each in its own box (Lisa, 13 Dec 2026: "boxes per exhibition"); with these the look is
     *  its own box (DressBox) with the prints as a slideshow. */
    shows?: LookShow[];
    layout?: "a" | "b" | "c";
    /** The film about it, in its own video box under the look (Lisa, 13 Dec 2026). Not repeated in On film. */
    film?: { id: string; title: string; note?: string };
  };
};

export const MEMORIAM: Record<string, Memoriam> = {
  // Peppo Vanini (coordinator 22 Dec 2026, under Lisa's standing rule that every In memoriam page gets the full roll-out):
  // moved here from person-profiles.ts once PR #584 put him in died.ts. He died in 2012 (Avenue Magazine, 4 Dec 2023; The
  // Eastern Terraces, 4 May 2017: complications of Parkinson's disease); no reliable source gives the day or the place
  // (Wikiobits contradicts itself), and none gives his birth year. The timeline keeps its sources (SEO fix 1, 21 Dec 2026).
  "peppo-vanini": {
    born: "",
    died: "2012",
    diedLine: "Died in 2012, after complications of Parkinson's disease",
    first: "Peppo",
    // On film (Lisa, 27 Nov 2026: "all"): his YouTube playlist PLd67fLFlUa14 is private for now - add playlist once it's public.
    videos: [
      { id: "RNQjstPreJ4", title: "Xenon's opening night, June 1978 - the club Peppo opened with Howard Stein" },
      { id: "nYEaDPuNOIo", title: "Xenon in 1979" },
      { id: "6dYWe1c3OyU", title: "Gloria Gaynor - I Will Survive (the 1979 video, filmed on Xenon's dance floor)" },
      { id: "fcZMEuytALY", title: "Régine's discotheque, New York" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLd67fLFlUa14",
    workVideos: { Xenon: "RNQjstPreJ4" },
    // SEO fix 1 (Lisa, 21 Dec 2026, "All five top fixes"; search pages 22 Dec 2026, peppo vanini 49 impressions in a week, no
    // click): a two-line answer first, then dated facts with one outside source each. His death: Avenue Magazine (Zachary
    // Weiss, "The Man Who Taught JFK Jr. About Disco", 4 Dec 2023: "Swiss restaurateur ... who died in 2012") and The Eastern
    // Terraces ("Great Clubs You Wish You'd Been To Part One: Xenon NYC", 4 May 2017: died in 2012 after complications of
    // Parkinson's disease). Read 22 Dec 2026. Left out under the unproven-claims rule: an accusation first published in 2018,
    // six years after his death (Avenue Magazine names it); it was never tested in court.
    story:
      "Peppo Vanini was the Swiss restaurateur and club man who opened Xenon, the one disco that could keep up with Studio 54, with Howard Stein in June 1978. He died in 2012. Before New York he had run some of Europe's best clubs, Régine's among them, and from 1969 to 1976 he was married to the actress Victoria Tennant. He met Howard Stein at Studio 54, and they turned the old Henry Miller's Theatre on West 43rd Street - by then a porn cinema - into Xenon: element 54, a wink at Studio. Silver walls, rays of light from a giant X over the dance floor, cannons that shot coloured feathers, the first go-go boxes for anyone who wanted to dance on one, and the fashion crowd where Studio had Hollywood. On Night Fever, Christina Visca remembers FIT students let in free on Thursdays, Nikki Haskell her Christmas party there, and Nora Burns reads her 1980 diary - night after night at Xenon, and a P.S. that ends at Peppo's window.",
    timeline: [
      ["1969–1976", "Married to the actress Victoria Tennant", undefined, "Wikipedia, Victoria Tennant (citing Contemporary Theatre, Film and Television, 2008)"],
      ["Before 1978", "Runs clubs in Europe, Régine's among them", undefined, "Wikipedia, Xenon (nightclub)"],
      ["Studio 54 days", "Meets Howard Stein at Studio 54, and they plan a club of their own", undefined, "The Bowery Boys, \"Xenon and the strange journey of a Broadway theater\", 16 Jul 2010"],
      ["Jun 1978", "Opens Xenon with Howard Stein at 124 West 43rd Street, in the old Henry Miller's Theatre (1918), lately the Avon-on-the-Hudson porn cinema", undefined, "Wikipedia, Stephen Sondheim Theatre"],
      ["Oct 1978", "Everybody Hates Punk night at Xenon - costume a must"],
      ["1979", "Gloria Gaynor films the I Will Survive video on Xenon's dance floor", undefined, "Wikipedia, Xenon (nightclub)"],
      ["1980", "Nora Burns's diary: the Kennedy party, five dollars and a limo to Magique, and the P.S. about Peppo's window"],
      ["1980", "New York magazine has Howard Stein at the door with his wife Tawn Christian, \"weeding out the detested middle class from the very rich and the colorful poor\"", undefined, "New York magazine, 1980, quoted in Avenue Magazine, 4 Dec 2023"],
      ["Early 80s", "Free for FIT students on Thursdays; Nikki Haskell's Christmas party"],
      ["Jan 1983", "Cornelia Guest sings and dances at Xenon until 3 am, at the after-party of the Gold and Silver Ball", undefined, "Avenue Magazine, 4 Dec 2023"],
      ["1984", "Xenon closes; in August 1985 the theatre reopens as the rock club Shout", undefined, "Wikipedia, Stephen Sondheim Theatre"],
      ["8 Dec 1987", "The theatre's front becomes a New York City landmark", undefined, "Wikipedia, Stephen Sondheim Theatre"],
      ["15 Sep 2010", "The new theatre built behind that front is renamed the Stephen Sondheim Theatre", undefined, "Wikipedia, Stephen Sondheim Theatre"],
      ["2012", "Peppo Vanini dies", undefined, "Avenue Magazine, 4 Dec 2023; The Eastern Terraces, 4 May 2017"],
    ],
    liftedUp: [],
    rooms: ["Xenon", "Studio 54", "Régine's"],
    // Lisa, 27 Nov 2026: "more context in quote" / "for quotes give them more context" - the diary passages in full, from
    // src/data/diaries.ts, and a line on what was being talked about. Max 2 per guest.
    said: [
      { episode: "s06e05", who: "Nora Burns", time: "00:08:49", context: "The last entry Nora reads from her 1980 diary, the year the scene already felt over", quote: "We all went to Xenon and Danceteria. Every place was sort of dull. No place has the energy it used to... P.S., Earl is dead. Davey told me last night he fell off the roof of the Navarro trying to climb into Peppo's window - that was the owner of Xenon. I feel sad about it. I wish I'd been nicer or seen him more or something." },
      { episode: "s06e02", who: "Christina Visca", time: "00:10:33", context: "Christina, a 19-year-old FIT student, on how she got into Peppo's club", quote: "When I came to FIT, I started going out right away. And I often mentioned this, Xenon was very smart. On Thursday nights, they would let FIT students in for free, which was a genius idea. We were fashioned out, we got in for free, so when the regular patrons came in, it was filled with good-looking people." },
      { episode: "s02e04", who: "Nikki Haskell", time: "00:47:38", context: "James asks about the other clubs of the time - Xenon, Hurrah - and Nikki remembers her parties there", quote: "We gave a party at Xenon. It was the first time anybody had ever given a party because of all the newspapers and everything... And I gave a very famous party - I don't know if you might have been on one of the tapes - the Xenon Christmas party." },
      { episode: "s06e05", who: "Nora Burns", time: "00:06:14", context: "Nora's diary, 2 May 1980, read on air", quote: "I took $5 and went to Xenon, and then got into a limo with... Brenda Vaccaro... and some other actors, and we went to Magique. Wednesday night was Bond's, Xenon, Magique, Xenon and Bond's again, all with different people. It seems like I don't live in sunshine hours." },
    ],
    also: { heading: "The Xenon crowd", names: ["Howard Stein", "Nikki Haskell", "Christina Visca", "Nora Burns", "Nora Burns's diaries (1980)", "Andy Warhol", "Brooke Shields", "Halston"] },
  },
  // Lisa, 28 Nov 2026 on the House of Xtravaganza page: "all the extravaganzas need a polaroid and a page". Facts: Wikipedia.
  "venus-xtravaganza": {
    born: "1965",
    died: "1988",
    diedLine: "Died 21 December 1988 in New York, aged 23",
    story:
      "The House of Xtravaganza daughter whose dream of a quiet life became the heart of Paris Is Burning. Hector Xtravaganza brought her into the house in 1983 and Mother Angie raised her. She was killed in a Times Square hotel in December 1988, before the film came out, and her murder has never been solved.",
    timeline: [
      ["1965", "Born Venus Pellagatti on 5 May in Jersey City, New Jersey"],
      ["1983", "Hector Xtravaganza brings her into the House of Xtravaganza"],
      ["1985", "After Hector dies, Mother Angie Xtravaganza takes her as her daughter"],
      ["1988", "Found dead on 21 December at the Fulton Hotel on West 46th Street; the case is never solved"],
      ["1990", "Paris Is Burning, by Jennie Livingston, comes out with her story at its heart"],
      ["2022", "The NYPD reopens the case"],
      ["2024", "I'm Your Venus, a documentary about her family and the house"],
    ],
    liftedUp: [],
    rooms: ["House of Xtravaganza", "Sound Factory", "Paris Is Burning"],
    // On film (Lisa, 13 Dec 2026: "combine 'xxx work' of people with a video box next to it, like we did with marlene. apply
    // to all"): work beside On film. Embeddable, checked with YouTube oEmbed 13 Dec 2026.
    videos: [
      { id: "N4ailV-B1jA", title: "Venus in Paris Is Burning" },
      { id: "9SqvD1-0odY", title: "Paris Is Burning - trailer" },
      { id: "Y0vHOIg6K40", title: "I'm Your Venus - trailer" },
      { id: "sn4l7_sibBc", title: "Honoring the legacy of Venus Xtravaganza (Jersey City Free Public Library)" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLWzWgS5PMGac",
    workVideos: {
      "Paris Is Burning": "9SqvD1-0odY",
    },
    said: [
      { episode: "s06e02", who: "James St. James", time: "00:27:03", context: "Talking to Christina Visca about who came to the Sound Factory in the Paris Is Burning years", quote: "You had like Mother Angie Xtravaganza who I would see there every week and Willie Ninja and Venus Xtravaganza." },
      { episode: "s06e02", who: "James St. James", time: "00:27:28", context: "James asks Christina to remember the ballroom legends who have died; she answers that they were family and the Sound Factory held balls too", quote: "I just wonder if you wanted to talk about like maybe Venus or Angie, or just some of those people that we've lost along the way, Willie." },
    ],
    also: { heading: "Her house", names: ["Angie Xtravaganza", "Hector Xtravaganza", "Willi Ninja", "Jennie Livingston"] },
  },
  "brian-butterick": {
    born: "1956",
    died: "2019",
    diedLine: "Died 30 January 2019 in New York, aged 62",
    aka: "Hattie Hathaway",
    story:
      "Ran the Pyramid Club on Avenue A, and as Hattie Hathaway was one of the Pyramid girls who turned drag into their own characters. Later the fourth Jackie 60 producer.",
    timeline: [
      ["1981", "Starts on the door at the Pyramid, then runs it with Bobby Bradley until 1986"],
      ["1980s", "Becomes Hattie Hathaway and gives early stages to Lypsinka and Ethyl Eichelberger"],
      ["1980s", "Sings in the band 3 Teens Kill 4"],
      ["1984", "Part of the small Pyramid crowd that dreams up Wigstock with Lady Bunny"],
      ["1990s", "Fourth producer of Jackie 60, after Richard Move"],
      ["2003", "Co-runs the Howl! Festival in Tompkins Square Park, until 2013"],
      ["2019", "Dies of lung cancer, aged 62"],
    ],
    liftedUp: ["Lypsinka", "Ethyl Eichelberger", "Lady Bunny", "Sister Dimension"],
    rooms: ["Pyramid Club", "Jackie 60", "Wigstock", "Howl! Happening"],
    // On film (Lisa, 13 Dec 2026: "combine 'xxx work' of people with a video box next to it, like we did with marlene. apply
    // to all"): work beside On film. Embeddable, checked with YouTube oEmbed 13 Dec 2026.
    videos: [
      { id: "gylGhU0j5D8", title: "The Pyramid Club on Night Flight (1983)" },
      { id: "iSmi0pGxY5o", title: "The history of the Pyramid Club, part 6: Kennan Raines and Brian Butterick" },
      { id: "qYX_EziH3-I", title: "Hattie Hathaway at the Pyramid Club's 7th birthday, Taboo on percussion" },
      { id: "tKGyJzJUi3I", title: "\"We Started a Nightclub\": the birth of the Pyramid (Village Preservation)" },
      { id: "kOyU3fZ5AxI", title: "Hattie Hathaway & Hapi Phace live at the Whitney (2015)" },
      { id: "i4kKhGn654E", title: "Celebrating Hattie Hathaway (Howl! Arts)" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLB7QIF-XVB50",
    workVideos: {
      "We Started a Nightclub (Pyramid book)": "tKGyJzJUi3I",
    },
    said: [
      { episode: "s04e10", who: "Ann Magnuson", time: "00:47:39", quote: "Bobby Bradley and Brian Butterick put it together, and Kestutis Nakas helped a lot." },
      { episode: "s04e07", who: "Trey Speegle", time: "00:17:47", quote: "I was friends with Bobby Bradley and with Brian Butterick. They were the managers and they ran the Pyramid." },
      { episode: "s06e03", who: "Johnny Dynell", time: "00:43:10", quote: "It wasn't until the Pyramid, these girls at the Pyramid became, you know, Hattie Hathaway…" },
      { episode: "s06e03", who: "Chi Chi Valenti", time: "00:50:15", quote: "Later, Richard left and was replaced by Hattie Hathaway as the fourth Jackie producer." },
      { episode: "s04e07", who: "Trey Speegle", time: "00:36:55", quote: "Brian Butterick did a whole Pyramid exhibit, and Sister performed. And it was as weird as hell." },
      { episode: "s02e03", who: "Fenton Bailey", time: "00:27:27", quote: "Bobby Bradley and Brian." },
    ],
    memorial: { label: "brianbutterick.org", href: "https://brianbutterick.org/" },
    // No Wikipedia article for him (checked 4 Nov 2026), so the name card links his memorial site.
    readMore: { label: "on his memorial site", href: "https://brianbutterick.org/" },
    wikidata: "https://www.wikidata.org/wiki/Q81233089",
  },
  // Batch 1 of the daily In memoriam run (Lisa, 4 Nov 2026). Facts checked against Wikipedia; Wikidata ids from
  // the "Died youngest" sheet. These names already have a Wikipedia link on the card, so no readMore is needed.
  "andy-warhol": {
    born: "1928",
    died: "1987",
    diedLine: "Died 22 February 1987 in New York, after gallbladder surgery, aged 58",
    story:
      "The Pop artist who ran the Factory, started Interview and was out in the clubs most nights with a camera and a tape recorder. For the guests he was the one who put uptown, downtown, Broadway and Hollywood in the same room.",
    timeline: [
      ["1949", "Moves from Pittsburgh to New York and works as a commercial illustrator"],
      ["1962", "Soup cans and Marilyns make him the face of Pop Art"],
      ["1964", "Opens the Factory on East 47th Street"],
      ["1969", "Starts Interview magazine"],
      ["1977", "A regular at Studio 54 from its first year"],
      ["1980s", "Works side by side with Jean-Michel Basquiat and turns up at Area, Palladium and Limelight"],
      ["1987", "Dies after routine gallbladder surgery, aged 58"],
    ],
    liftedUp: ["Jean-Michel Basquiat", "Christopher Makos", "Benjamin Liu", "Edie Sedgwick"],
    rooms: ["The Factory", "Studio 54", "Area", "Palladium", "Limelight"],
    // On film (Lisa, 13 Dec 2026: "combine 'xxx work' of people with a video box next to it, like we did with marlene. apply
    // to all"): work beside On film. Embeddable, checked with YouTube oEmbed 13 Dec 2026.
    videos: [
      { id: "n49ucyyTB34", title: "Andy Warhol interviewed in 1964" },
      { id: "NZkjWW-mENk", title: "Andy on his pets, Thames Television (1976)" },
      { id: "0aGt8lsTn98", title: "Andy Warhol's Fifteen Minutes on MTV" },
      { id: "nnEAFshOUxA", title: "Andy with Bianca Jagger, Christopher Reeve and Boy George at the Palladium (1985)" },
      { id: "xMpJswC4QXM", title: "Andy Warhol interviewed in 1986 (ITN)" },
      { id: "zEDmwUxndqI", title: "Trash (1970) with Joe Dallesandro" },
      { id: "qgifLGWfaH8", title: "Women in Revolt (1971) - trailer" },
      { id: "HBmklYn79i0", title: "Andy Warhol's Bad (1977) - a clip" },
      { id: "KR7Lv8XZtkk", title: "The Velvet Underground - Venus in Furs" },
      { id: "PEoYvy0qi6k", title: "The story of Interview magazine" },
      { id: "aeC76ncf66w", title: "The Andy Warhol Diaries (Netflix) - trailer" },
      { id: "xSpDX-m2Xz0", title: "Andy Warhol's memorial service (1987)" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLQcyFLKaPBkA",
    workVideos: {
      "The Andy Warhol Diaries": "aeC76ncf66w",
      "Interview magazine": "PEoYvy0qi6k",
      "Trash": "zEDmwUxndqI",
      "Women in Revolt": "qgifLGWfaH8",
      "Bad (Andy Warhol's)": "HBmklYn79i0",
      "Andy Warhol's Fifteen Minutes": "0aGt8lsTn98",
      "The Velvet Underground": "KR7Lv8XZtkk",
    },
    said: [
      { episode: "s05e06", who: "Christopher Makos", time: "00:44:40", quote: "Andy was like this sofa that was in New York City. It was a comfortable place to be, and he would never not be there." },
      { episode: "s05e06", who: "Christopher Makos", time: "00:28:45", quote: "In the end, just like everybody, Andy just wanted to be pretty." },
      { episode: "s04e07", who: "James St. James", time: "00:32:07", quote: "Yes, he had a mystique and he was a legend, but he was just one of the kids. He was just a club person and he hung out with people." },
      { episode: "s01e10", who: "Joey Arias", time: "00:00:50", quote: "After the show, Andy was downstairs, and he's like, that was the best show I ever saw in my life. It was better than Broadway." },
      { episode: "s01e10", who: "Joey Arias", time: "00:40:17", quote: "There were ten other people who looked like Andy. But Andy looked at me and went, you look more like me than anybody else." },
      { episode: "s04e07", who: "Trey Speegle", time: "00:56:14", quote: "Andy's brother gave it to the gravestone maker. So that poster was the template for his gravestone." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q5603",
  },
  "malcolm-mclaren": {
    born: "1946",
    died: "2010",
    diedLine: "Died 8 April 2010 in Bellinzona, Switzerland, of mesothelioma, aged 64",
    story:
      "Ran SEX on the King's Road with Vivienne Westwood, managed the Sex Pistols and Bow Wow Wow, then mixed hip-hop with square dancing on Duck Rock and put voguing in the charts with Deep in Vogue.",
    timeline: [
      ["1971", "Opens Let It Rock at 430 King's Road with Vivienne Westwood, later the shop SEX"],
      ["1975", "Looks after the New York Dolls, then puts together the Sex Pistols"],
      ["1980", "Starts Bow Wow Wow"],
      ["1983", "Duck Rock with Trevor Horn: Buffalo Gals and Double Dutch"],
      ["1984", "Fans, his opera album"],
      ["1989", "Deep in Vogue tops the US dance chart"],
      ["2010", "Dies of mesothelioma in Switzerland, aged 64"],
    ],
    liftedUp: ["Sex Pistols", "Bow Wow Wow", "Annabella Lwin", "Boy George", "Nick Egan"],
    rooms: ["SEX", "Area"],
    // On film (Lisa, 13 Dec 2026: "combine 'xxx work' of people with a video box next to it, like we did with marlene. apply
    // to all"): work beside On film. Embeddable, checked with YouTube oEmbed 13 Dec 2026.
    videos: [
      { id: "fa0utLMovg4", title: "The Sex Pistols' first gig in America (1978)" },
      { id: "zGqV89o0L18", title: "Bow Wow Wow - I Want Candy, live (1983)" },
      { id: "HCBN7lyLT4w", title: "Buffalo Gals" },
      { id: "IDL73P6Hess", title: "Duck Rock, the 1984 documentary with Trevor Horn" },
      { id: "4vRONkwLaDI", title: "Malcolm interviewed in 1984" },
      { id: "Og3Px_7pL6I", title: "Deep in Vogue" },
      { id: "1srOHylFkL4", title: "Malcolm McLaren - Renegades of Fashion" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLVtWR5b2jD58",
    workVideos: {
      "Sex Pistols": "fa0utLMovg4",
      "Bow Wow Wow": "zGqV89o0L18",
      "Buffalo Gals": "HCBN7lyLT4w",
      "Duck Rock": "IDL73P6Hess",
      "Deep in Vogue": "Og3Px_7pL6I",
    },
    said: [
      { episode: "s05e04", who: "Nick Egan", time: "00:17:57", quote: "If you spent any time in London, Malcolm was like a kind of a god. He was a cultural god." },
      { episode: "s05e04", who: "Nick Egan", time: "00:24:55", quote: "Trevor Horn asked him if he had a demo, and Malcolm didn't. He just gave him this Honduran merengue 78 and said, that's the demo." },
      { episode: "s03e06", who: "Eric Goode", time: "00:29:35", quote: "I loved Malcolm to the day he died." },
      { episode: "s06e03", who: "Johnny Dynell", time: "00:38:39", quote: "I wrote to him and said, you really got to come to New York. You got to see this scene. This whole ballroom thing, voguing. It's so you." },
      { episode: "s06e03", who: "Chi Chi Valenti", time: "00:40:03", quote: "I have deep respect for Malcolm's work. I think he's completely brilliant." },
      { episode: "s03e06", who: "James St. James", time: "00:29:24", quote: "Another one of my absolute favorite parties of all time is the Malcolm McLaren Fans party." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q325377",
  },
  "keith-haring": {
    born: "1958",
    died: "1990",
    diedLine: "Died 16 February 1990 in New York, of AIDS-related illness, aged 31",
    story:
      "Chalk drawings in the subway, murals over dance floors. He curated shows at Club 57 and the Mudd Club, bused tables at the first Danceteria, danced at the Paradise Garage and opened the Pop Shop so anyone could own his art.",
    timeline: [
      ["1978", "Moves to New York to study at the School of Visual Arts"],
      ["1980", "Curates shows at Club 57 and the Mudd Club, and starts drawing in the subway"],
      ["1980s", "A Saturday regular at the Paradise Garage"],
      ["1985", "Paints the huge backdrop behind Palladium's dance floor"],
      ["1986", "Opens the Pop Shop on Lafayette Street"],
      ["1989", "Starts the Keith Haring Foundation"],
      ["1990", "Dies of AIDS-related illness, aged 31"],
    ],
    liftedUp: ["LA II", "Juan Dubose"],
    rooms: ["Club 57", "Mudd Club", "Danceteria", "Paradise Garage", "Palladium", "Pop Shop"],
    said: [
      { episode: "s04e07", who: "Trey Speegle", time: "00:11:17", quote: "The first Danceteria was on 37th Street. It was illegal. Keith Haring was a busboy. And Keith had painted a mural over the staircase." },
      { episode: "s03e06", who: "Eric Goode", time: "00:05:49", quote: "This drawing show at the Mudd Club that Keith curated… it's funny when you think back, it felt like such a small community." },
      { episode: "s06e03", who: "Johnny Dynell", time: "00:29:42", quote: "Keith Haring, Kenny Scharf. There were a few of us that really went to both places, Mudd and 57." },
      { episode: "s06e07", who: "Sally Randall", time: "00:36:48", quote: "I had gone to school with Keith and Kenny, and that was sort of the flavor of things." },
      { episode: "s04e07", who: "Fenton Bailey", time: "01:01:26", quote: "I think Keith Haring is thrilled to be on every Uniqlo T-shirt." },
      { episode: "s04e07", who: "Trey Speegle", time: "01:01:32", quote: "He had the Pop Shop. That's where he and Andy really connected, because they both thought art should be everywhere. Keith wasn't apologizing for having a store." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q485635",
  },
  "klaus-nomi": {
    born: "1944",
    died: "1983",
    diedLine: "Died 6 August 1983 in New York, of AIDS-related illness, aged 39",
    aka: "Klaus Sperber",
    story:
      "A pastry chef by day and a countertenor by night. He stepped onto the New Wave Vaudeville stage in a plastic cape, sang Saint-Saëns, and a year later was singing behind David Bowie on Saturday Night Live.",
    timeline: [
      ["1972", "Moves from West Berlin to New York and runs a pastry shop"],
      ["1978", "Becomes Klaus Nomi and stops the show at New Wave Vaudeville, Irving Plaza"],
      ["1979", "Sings with Joey Arias behind David Bowie on Saturday Night Live"],
      ["Feb 1980", "Gives a forty-minute show on the stage of Xenon, the Times Square disco"],
      ["1981", "First album, Klaus Nomi"],
      ["1982", "Second album, Simple Man"],
      ["1983", "Dies of AIDS-related illness, aged 39, one of the first well-known people lost to it"],
    ],
    liftedUp: ["Joey Arias", "John Sex"],
    rooms: ["New Wave Vaudeville", "Irving Plaza", "Mudd Club", "Fiorucci", "Xenon"],
    // On film (Lisa, 13 Dec 2026: "combine 'xxx work' of people with a video box next to it, like we did with marlene. apply
    // to all"): work beside On film. Embeddable, checked with YouTube oEmbed 13 Dec 2026.
    videos: [
      { id: "I4sMKzT1uME", title: "His 1978 debut at New Wave Vaudeville, Irving Plaza" },
      { id: "PdlU8e9wBIE", title: "With David Bowie - The Man Who Sold the World (1979)" },
      { id: "wZceLGCWwWg", title: "Klaus Nomi interviewed + Total Eclipse on German TV" },
      { id: "9MhYI1DtCIo", title: "Simple Man (official video)" },
      { id: "g7ZAXtUfDm4", title: "The Cold Song, live" },
      { id: "3KiEP5Ctfk0", title: "The Nomi Song - trailer" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLdug_XF1u4DY",
    workVideos: {
      "The Nomi Song": "3KiEP5Ctfk0",
      "Klaus Nomi": "wZceLGCWwWg",
      "Simple Man": "9MhYI1DtCIo",
    },
    said: [
      { episode: "s01e10", who: "Joey Arias", context: "Joey on his first week in New York: coffee and cake, Callas and Elvis with his soul brother", time: "00:16:37", quote: "That first week, I met Klaus, who's a baker and an opera singer." },
      { episode: "s04e10", who: "Ann Magnuson", context: "Ann and Peter walk up to a stranger across the bar at Max's", time: "00:21:29", quote: "We went right up to this guy and said, who are you? Because you're the most interesting person here. And it was Klaus Nomi, Klaus Sperber." },
      { episode: "s04e10", who: "Ann Magnuson", context: "Walking back to the East Village that night", time: "00:22:00", quote: "He jumped up on this snow mound and started singing opera, lit by the street light." },
      { episode: "s03e04", who: "Man Parrish", context: "Man looking back on Klaus, who sang on his album", time: "00:37:09", quote: "Klaus was a sweetheart." },
      { episode: "s01e10", who: "Joey Arias", context: "Joey on looking after everything Klaus left", time: "01:00:08", quote: "I promised Klaus I would watch after the legacy. I have everything of Klaus." },
      { episode: "s03e04", who: "Man Parrish", context: "Man first sees Klaus sing the Samson and Delilah aria at Irving Plaza", time: "00:32:50", quote: "The curtain opens and there's Klaus. He couldn't even afford a smoke machine. He got a smoke bomb from the joke shop." },
      { episode: "s05e08", who: "James St. James", time: "00:31:22", context: "James to April Palmieri about where John Sex got his name", quote: "Joey Arias and Klaus Nomi were the ones who gave him the name John Sex." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q57774",
  },
  "ivana-trump": {
    born: "1949",
    died: "2022",
    diedLine: "Died 14 July 2022 in New York, after a fall at home, aged 73",
    story:
      "Came from Czechoslovakia by way of Montreal, and with Nikki Haskell at her side went from Le Club to Studio 54 in her first year in New York. Later ran a casino and the Plaza Hotel before building her own brand.",
    timeline: [
      ["1949", "Born Ivana Zelníčková in Zlín, Czechoslovakia"],
      ["1976", "Arrives in New York and meets Nikki Haskell, who becomes her best friend"],
      ["1977", "Marries in April, and goes to the opening night of Studio 54 with Nikki"],
      ["1980s", "Runs the Trump Castle casino in Atlantic City, then the Plaza Hotel"],
      ["1990s", "Launches her own clothing, jewelry and beauty lines"],
      ["2022", "Dies after a fall at home in Manhattan, aged 73"],
    ],
    liftedUp: [],
    rooms: ["Le Club", "Studio 54", "Plaza Hotel"],
    said: [
      { episode: "s02e04", who: "Nikki Haskell", time: "00:12:14", quote: "Ivana and I hit it off immediately. We became new best friends in like five seconds. Actually, we were wearing the same outfit." },
      { episode: "s02e04", who: "Nikki Haskell", time: "00:16:42", quote: "When Ivana first came to town, she didn't know anything or anyone, and I introduced her to everyone." },
      { episode: "s01e02", who: "Michael Musto", time: "00:37:40", quote: "I cottoned to Ivana. I thought she was interesting." },
      { episode: "s01e02", who: "James St. James", time: "00:37:45", quote: "I still have a soft spot for Ivana. She had terrible taste in men, but God bless her. I loved her to death." },
      { episode: "s06e08", who: "James St. James", time: "00:44:01", quote: "We loved Ivana, she was adorable." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q242351",
  },
  "aileen-mehle": {
    born: "1918",
    died: "2016",
    diedLine: "Died 11 November 2016 at home in Manhattan, aged 98",
    story:
      "As Suzy, the society columnist New York read for almost fifty years, from the Mirror and the Journal-American to the Daily News, Women's Wear Daily and W. In 1988 Suzygate made her front-page news herself.",
    timeline: [
      ["1918", "Born in El Paso, Texas"],
      ["1940s", "Starts writing society news in Miami"],
      ["1957", "Brings Suzy to New York's Mirror"],
      ["1963", "Becomes Suzy Knickerbocker at the Journal-American"],
      ["1985", "Starts writing for Women's Wear Daily and W, until she retires in 2005"],
      ["1988", "Suzygate: rival columnist James Revson says some of her parties came from press releases"],
      ["2016", "Dies at home in Manhattan, aged 98"],
    ],
    liftedUp: [],
    rooms: ["Women's Wear Daily", "W magazine", "New York Post"],
    // On film (Lisa, 13 Dec 2026: "combine 'xxx work' of people with a video box next to it, like we did with marlene. apply
    // to all"): work beside On film. Embeddable, checked with YouTube oEmbed 13 Dec 2026.
    videos: [
      { id: "3K7LL6wwIGw", title: "What's My Line? with Suzy Knickerbocker on the panel (1966)" },
      { id: "D52ks7-G0PA", title: "What's My Line? with Suzy Knickerbocker on the panel (1967)" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLcIuetXjsDFI",
    also: { heading: "On the same beat", names: ["Liz Smith", "Cindy Adams", "William Norwich", "Michael Musto", "Page Six (New York Post)", "Michelangelo Signorile"] },
    said: [
      { episode: "s02e08", who: "Michelangelo Signorile", time: "00:27:01", quote: "Suzy was Aileen Mehle, the columnist who wrote the column in the Daily News that was all high society. She liked celebrities, though, too." },
      { episode: "s02e08", who: "James St. James", time: "00:31:43", quote: "All of New York came to a standstill because Suzy did not write her own column. It became front-page news in every New York newspaper." },
      { episode: "s06e08", who: "William Norwich", time: "00:06:09", quote: "I grew up reading her. My mother took the Daily News and I would read my mother's Daily News, reading Aileen Mehle." },
      { episode: "s06e08", who: "William Norwich", time: "00:17:04", quote: "She had expressions like, catch me, I'm falling." },
      { episode: "s06e08", who: "James St. James", time: "00:17:24", quote: "Editing a book of Suzy columns would be the happiest I would ever be in my life." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q4697031",
  },
  "liz-smith": {
    born: "1923",
    died: "2017",
    diedLine: "Died 12 November 2017 at home in Manhattan, aged 94",
    aka: "The Grand Dame of Dish",
    story:
      "The Texan who made gossip a front-page business: her own column in the Daily News from 1976, then Newsday and the New York Post, and eleven years on TV with Live at Five. Suzy was her great rival.",
    timeline: [
      ["1923", "Born in Fort Worth, Texas"],
      ["1950s", "Moves to New York and ghostwrites the Cholly Knickerbocker column"],
      ["1976", "Starts her own column in the Daily News"],
      ["1978", "Joins Live at Five on WNBC for eleven years, and wins an Emmy in 1985"],
      ["1991", "Moves her column to Newsday, later also the New York Post"],
      ["2000", "Her memoir Natural Blonde"],
      ["2017", "Dies at home in Manhattan, aged 94"],
    ],
    liftedUp: [],
    rooms: ["Newsday", "Cosmopolitan"],
    // On film (Lisa, 13 Dec 2026: "combine 'xxx work' of people with a video box next to it, like we did with marlene. apply
    // to all"): work beside On film. Embeddable, checked with YouTube oEmbed 13 Dec 2026.
    videos: [
      { id: "v785nQaFrY0", title: "The scoop on Liz Smith (60 Minutes)" },
      { id: "-3go0m_zUPU", title: "Elaine Stritch and Liz Smith in conversation" },
      { id: "triKZZcLuO0", title: "Iris Love and Liz Smith (2011)" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLEH3qjaZzfpE",
    said: [
      { episode: "s01e02", who: "Michael Musto", time: "00:22:30", quote: "He would enlighten me to people like Liz Smith, who was the big syndicated gossip columnist, and how she would closet celebrities." },
      { episode: "s02e08", who: "Michelangelo Signorile", time: "00:12:11", quote: "Sometimes we'd send Liz a whole page of stuff and she'd use all this great gossip and only give us one plug." },
      { episode: "s02e08", who: "Michelangelo Signorile", time: "00:56:24", quote: "Liz always was kind of sore with me, but she came out and she acknowledged it." },
      { episode: "s06e08", who: "William Norwich", time: "00:12:13", quote: "The sister of my invention introduced me to Liz Smith, who was a very well-known columnist from Texas." },
      { episode: "s06e08", who: "William Norwich", time: "00:58:05", quote: "Liz Smith and Mrs. Mehle loathed each other, although they made up before Liz died." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q6660303",
  },
  "nelson-sullivan": {
    born: "1948",
    died: "1989",
    diedLine: "Died 4 July 1989 in New York, of a heart attack, aged 41",
    story:
      "The man with the video camera. From his house at 5 Ninth Avenue he filmed the downtown scene every day for six years, took in RuPaul, Larry Tee and Lahoma from Atlanta, and brought Ru to Fenton and Randy.",
    timeline: [
      ["1948", "Born in Kershaw, South Carolina"],
      ["1971", "Moves to Manhattan after Davidson College"],
      ["1981", "Rents 5 Ninth Avenue in the Meatpacking District"],
      ["1983", "Starts filming the clubs and daily life downtown"],
      ["1987", "RuPaul, Larry Tee and Lahoma Van Zandt move in with him from Atlanta"],
      ["1989", "Dies of a heart attack on the Fourth of July, aged 41"],
      ["1994", "Fenton and Randy make Nelson Sullivan's World of Wonder from his tapes"],
    ],
    liftedUp: ["RuPaul", "Larry Tee", "Lahoma Van Zandt"],
    rooms: ["Downtown Dukes and Divas", "Pyramid Club", "World of Wonder"],
    // On film (Lisa, 13 Dec 2026: "combine 'xxx work' of people with a video box next to it, like we did with marlene. apply
    // to all"): work beside On film. Embeddable, checked with YouTube oEmbed 13 Dec 2026.
    videos: [
      { id: "itg0gwvwWD8", title: "Going to the first World of Wonder headquarters (1988)" },
      { id: "duFc7g7TEzU", title: "Nelson Sullivan's World of Wonder: Pride (WOW Presents)" },
      { id: "N6HvEQW69BU", title: "Susanne Bartsch and Billy Beyond at the Pyramid Club" },
      { id: "6Mwl4r7FHKE", title: "The Tunnel in the 1980s" },
      { id: "sY9LW3Npw-A", title: "Voguing at the Love Ball (1989)" },
      { id: "SAhZBOh_mHI", title: "Nelson's BBC interview on Avenue A" },
      { id: "6t0kPyTeZps", title: "Nelson's last tape, 3 July 1989" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLSL8RLnQQf4g",
    workVideos: {
      "Nelson Sullivan's World of Wonder": "duFc7g7TEzU",
      "Nelson Sullivan's video diaries": "6t0kPyTeZps",
    },
    said: [
      { episode: "s01e02", who: "Michael Musto", time: "00:38:17", quote: "Nelson, of course, is the brilliant late videographer who documented the 1980s. He had access. I would bring him everywhere I went." },
      { episode: "s01e02", who: "Michael Musto", time: "00:38:35", quote: "Lahoma and RuPaul all moved to New York and lived with Nelson. And Lady Bunny was part of that." },
      { episode: "s03e08", who: "Larry Tee", time: "00:27:37", quote: "We didn't have any money. We were lucky that Nelson took us under his wing, and we met so many people through Nelson." },
      { episode: "s03e08", who: "Larry Tee", time: "00:18:35", quote: "Nelson was Michael Musto's running partner. And Michael gave Nelson access to Keith Haring's private parties, Andy Warhol's book signing, Stephen Sprouse backstage." },
      { episode: "s06e01", who: "James St. James", time: "00:19:00", quote: "I met you guys through Nelson as well. Backstage at the Downtown Dukes and Divas, and also just at Nelson's house." },
      { episode: "s06e03", who: "Johnny Dynell", time: "00:43:20", quote: "They had that whole house on the west side, that crazy house. Nelson's house." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q3337971",
  },
  // Jean-Michel Basquiat's special page (Lisa, 16 Dec 2026: "make a really good page for basquiat"; then "there is a new
  // basquiat documentary, I expect lots of people watching it on Netflix and then search for references"). Facts: Wikipedia
  // (Jean-Michel Basquiat, Gray (band), Michael Holman (filmmaker)); Netflix Tudum, Tribeca, The Art Newspaper, Wallpaper,
  // RogerEbert.com and Colossal on the 2026 film (Dec 2026); Interview magazine (Jennifer Goode, 2017; "Basquiat at Area" oral
  // history). Quotes from the episode transcripts; max 2 per person.
  "jean-michel-basquiat": {
    born: "1960",
    died: "1988",
    diedLine: "Died 12 August 1988 at 57 Great Jones Street, New York, aged 27",
    aka: "SAMO",
    // Typed labels only: the paintings are the estate's copyright. Owners from Wikipedia's list of his paintings and the
    // museums' own pages (read 17 Dec 2026).
    paintings: [
      { title: "Untitled", year: "1981", where: "The Broad, Los Angeles", text: "A huge head with its insides showing, from the year he went from SAMO on the walls to the galleries.", link: ["The Broad", "https://www.thebroad.org/art/jean-michel-basquiat/untitled"] },
      { title: "Irony of Negro Policeman", year: "1981", where: "Private collection", text: "A Black policeman boxed in by his own uniform: one of his first paintings about the police." },
      { title: "Untitled", year: "1982", where: "Yusaku Maezawa", text: "The skull on blue that sold for $110.5 million at Sotheby's in May 2017, then the most ever paid for a work by an American artist." },
      { title: "Obnoxious Liberals", year: "1982", where: "The Broad, Los Angeles", text: "Painted the year of his first New York solo show, in Annina Nosei's gallery.", link: ["The Broad", "https://www.thebroad.org/art/jean-michel-basquiat/obnoxious-liberals"] },
      { title: "Hollywood Africans", year: "1983", where: "Whitney Museum of American Art, New York", text: "Jean-Michel with his friends Rammellzee and Toxic, from the winter they spent in Los Angeles.", link: ["the Whitney", "https://whitney.org/collection/works/453"] },
      { title: "Horn Players", year: "1983", where: "The Broad, Los Angeles", text: "Charlie Parker and Dizzy Gillespie, the bebop players he loved.", link: ["The Broad", "https://www.thebroad.org/art/jean-michel-basquiat/horn-players"] },
      { title: "Defacement (The Death of Michael Stewart)", year: "1983", where: "Nina Clemente", text: "Painted on the wall of Keith Haring's studio after Michael Stewart died in police custody in September 1983." },
      { title: "Riding with Death", year: "1988", where: "Private collection", text: "One of his last paintings, from the year he died." },
    ],
    // Free photos only (Wikimedia Commons, licences read 17 Dec 2026): his paintings and most photos of him are under copyright.
    pictures: [
      { file: "jean-michel-basquiat-warhol-bischofberger-clemente-1984.webp", caption: "With Andy Warhol, his dealer Bruno Bischofberger and Francesco Clemente in New York, 15 September 1984, the year the three painters made the collaborations", credit: "Galerie Bruno Bischofberger, CC BY-SA 4.0, via Wikimedia Commons" },
      { file: "jean-michel-basquiat-1984.webp", caption: "Jean-Michel in New York, September 1984", credit: "Galerie Bruno Bischofberger, CC BY-SA 4.0, via Wikimedia Commons" },
      { file: "jean-michel-basquiat-passport-1986.webp", caption: "His passport, issued in March 1986, with his signature", credit: "public domain, via Wikimedia Commons" },
      { file: "jean-michel-basquiat-beat-bop-sleeve.webp", record: "Beat Bop", caption: "The sleeve he drew for the record he produced for Rammellzee and K-Rob, on his own label Tartown, 1983", credit: "Cover Art Archive (the record's sleeve)" },
      { file: "jean-michel-basquiat-57-great-jones-street.webp", caption: "57 Great Jones Street in NoHo, the former stable he rented from Andy Warhol and lived and worked in from 1983 until he died there in 1988", credit: "Flintmichigan, CC BY-SA 4.0, via Wikimedia Commons (2016)" },
      { file: "jean-michel-basquiat-great-jones-plaque.webp", caption: "The plaque on 57 Great Jones Street: he lived and worked here from 1983 to 1988", credit: "Kidfly182, CC BY-SA 4.0, via Wikimedia Commons (2021)" },
      { file: "jean-michel-basquiat-grave-green-wood.webp", caption: "His grave at Green-Wood Cemetery in Brooklyn, with what visitors leave on it", credit: "Lthomas2, CC BY-SA 4.0, via Wikimedia Commons (2015)" },
      { file: "jean-michel-basquiat-family-tribeca-2026.webp", caption: "His sister Jeanine Heriveaux with family at the Tribeca premiere of the Netflix film Jean-Michel Basquiat, June 2026", credit: "CaseyJNewell, CC BY-SA 4.0, via Wikimedia Commons" },
    ],
    story:
      "Brooklyn kid who sprayed SAMO lines across SoHo with Al Diaz, danced at the Mudd Club most nights and played in the noise band Gray with Michael Holman. By 21 he was in Documenta, by 25 he was painting side by side with Warhol, DJing his birthday at Area and hanging in Palladium's Michael Todd Room. He died at 27.",
    timeline: [
      ["1960", "Born 22 December in Park Slope, Brooklyn"],
      ["1978", "Starts SAMO with Al Diaz: cryptic lines sprayed on walls around SoHo and the Lower East Side"],
      ["1979", "Meets Michael Holman at the Canal Zone party in April; they start the band Gray. On Glenn O'Brien's TV Party"],
      ["1979", "A Mudd Club regular, always on the dance floor and at the DJ booth, as Richard Boch remembers"],
      ["1980", "Paints a wall at the first Danceteria, as Rudolf Piper tells it; in the Times Square Show; films Downtown 81"],
      ["1981", "In Diego Cortez's New York/New Wave show at MoMA PS1; SAMO is on the poster of the Beyond Words show at the Mudd Club in April, which Fab 5 Freddy curated; the DJ in Blondie's Rapture video"],
      ["1981", "Rene Ricard's essay about him in Artforum makes his name"],
      ["1982", "First New York solo show, in Annina Nosei's gallery, where he paints in the basement; Documenta in Kassel at 21, the Fun Gallery in November, then Larry Gagosian in Los Angeles"],
      ["1983", "Produces Beat Bop with Rammellzee and K-Rob and draws its sleeve; paints Defacement after the death of Michael Stewart"],
      ["1984", "First show with Mary Boone; meets Jennifer Goode, Eric Goode's sister, at Area"],
      ["1985", "Warhol and Basquiat's Paintings at Tony Shafrazi in September, the boxing-gloves poster; his 25th birthday at Area in December, where he DJs"],
      ["1985", "His paintings hang in Palladium's Michael Todd Room"],
      ["1988", "Dies 12 August at 57 Great Jones Street, aged 27; the memorial is at Saint Peter's Church on 3 November"],
      ["1996", "Julian Schnabel's film Basquiat, from a story by Michael Holman"],
      ["2010", "Tamra Davis's film about him, made from her own 1980s footage of him"],
      ["2017", "A 1982 skull painting sells for $110.5 million; Sara Driver's Boom for Real"],
      ["2022", "King Pleasure, the show his sisters made, opens in Chelsea"],
      ["2026", "Jean-Michel Basquiat, the film made with his sisters, on Netflix from 11 December"],
    ],
    liftedUp: [],
    rooms: ["Mudd Club", "Area", "Club 57", "Danceteria", "Palladium", "Michael Todd Room", "Fun Gallery", "Tony Shafrazi Gallery"],
    // The new film (Lisa, 16 Dec 2026): who talks in it and the trailer, so people coming from Netflix find their way round.
    film: {
      slug: "jean-michel-basquiat-2026-film",
      kicker: "New on Netflix · 11 December 2026",
      title: "Jean-Michel Basquiat (2026)",
      text: "The first film about Jean-Michel made with his sisters, Lisane Basquiat and Jeanine Heriveaux, who run his estate: his Brooklyn childhood, SAMO, Gray, the Mudd Club years and Warhol, told by family and friends, with notebooks and paintings never shown before.",
      facts: [
        ["Directed by", "Quinn Whitney Wilson and Viridiana Lieberman"],
        ["Made with", "his sisters, Lisane Basquiat and Jeanine Heriveaux"],
        ["Out", "Tribeca 2026, then Netflix on 11 December 2026"],
        ["Length", "99 minutes"],
        ["Also talking", "Al Diaz, his SAMO partner; Jennifer Goode, his girlfriend from Area; Jeffrey Wright, who played him in 1996"],
      ],
      cast: ["Kenny Scharf", "Michael Holman", "Fab 5 Freddy"],
      trailer: { id: "eLuySKwDvhM", title: "Jean-Michel Basquiat, official trailer (Netflix)" },
    },
    also: { heading: "In the AFTERPARTY", names: ["Eric Goode", "Richard Boch", "Brad Gooch", "Joey Arias"] },
    // On film (Lisa, 13 Dec 2026: "combine 'xxx work' of people with a video box next to it, like we did with marlene. apply
    // to all"): work beside On film. Embeddable, checked with YouTube oEmbed 13 Dec 2026; the Netflix trailer 16 Dec 2026.
    videos: [
      { id: "eLuySKwDvhM", title: "Jean-Michel Basquiat (Netflix, 2026) - the trailer" },
      { id: "WivuRBy2930", title: "Jean-Michel on graffiti (1983)" },
      { id: "5k0qMxpeUSI", title: "Jean-Michel interviewed in 1985" },
      { id: "ED1fL1YpPEs", title: "A rare Jean-Michel Basquiat interview (1986)" },
      { id: "pZ6qzDnQzGI", title: "Downtown 81 - trailer" },
      { id: "Z2ytkFDzdbk", title: "Jean-Michel Basquiat (1960-1988) by Paul Tschinkel" },
      { id: "1FTauL9vn4E", title: "Jeffrey Deitch on Jean-Michel (c. 1988)" },
      { id: "Ds8kJo25uZQ", title: "Inside King Pleasure, the family's Basquiat show" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLSC51DC86kLk",
    workVideos: {
      "Downtown 81": "pZ6qzDnQzGI",
      "Jean-Michel Basquiat (2026 film)": "eLuySKwDvhM",
    },
    said: [
      { episode: "s02e11", who: "Richard Boch", time: "00:24:16", context: "At the Mudd Club", quote: "He was another one of those kids. They were still teenagers then. He was a sweet kid. He was always on the dance floor, always at the DJ booth asking what they were playing." },
      { episode: "s05e05", who: "Brad Gooch", time: "00:28:47", context: "How Keith Haring found out who SAMO was", quote: "This kid comes up to him and says, can you get me in past the security guard? Because I'm not a student. When Keith comes out of class, all the halls have been covered with these crowns and cars and cryptic lines of poetry. And he realizes that was the guy who's doing SAMO." },
      { episode: "s01e10", who: "Joey Arias", time: "00:30:17", context: "Selling his cards on the street", quote: "I remember him walking around trying to sell the little cards he scribbled. I thought, $20 is like a week's worth of food, man. I did buy one eventually." },
      { episode: "s02e11", who: "Richard Boch", time: "00:24:38", quote: "We would bum-rush him out the door because he was spray painting the bathroom. He would come back the next day with a sad face with a little smirk attached to it. We would let him back in." },
      { episode: "s01e07", who: "Rudolf Piper", time: "00:20:17", context: "The first Danceteria", quote: "Jean-Michel Basquiat painted a wall inside the club. But I wanted him just to paint a wall, and it started to become artistic, and I fired him." },
      { episode: "s05e05", who: "James St. James", time: "00:49:26", context: "Warhol and Basquiat at Tony Shafrazi, 1985", quote: "This Tony Shafrazi show, where it's Warhol and Basquiat and they do the boxing thing - I was there. In my mind, it was the most fabulous thing I'd ever seen." },
      { episode: "s04e07", who: "Randy Barbato", time: "00:29:53", context: "Palladium", quote: "Andy was the bridge. As great as Area was, the Palladium took it to the nth degree, where you had the Michael Todd Room with those Jean-Michel Basquiats." },
      { episode: "s03e06", who: "Eric Goode", time: "00:34:30", context: "The end of the 80s", quote: "Everyone was dying. I was going to more funerals than I ever attended in my life. I was there with Jean-Michel the night he died, actually." },
      { episode: "s05e05", who: "Brad Gooch", time: "00:51:00", context: "Basquiat and Keith Haring", quote: "They become kind of frenemies. But they always have a feeling for each other. And Haring gave a eulogy at Jean-Michel's memorial that was really beautiful." },
      { episode: "s01e02", who: "Michael Musto", time: "00:49:32", more: true, quote: "The artists overnight were Keith Haring, Kenny Scharf, Jean-Michel Basquiat. I think Basquiat is going to eventually be the most famous artist who ever lived." },
      { episode: "s01e10", who: "Joey Arias", time: "00:30:59", more: true, quote: "He was very bold about it. He didn't care. Anybody who looked like they had money, he just walked up." },
      { episode: "s03e06", who: "Eric Goode", time: "00:06:04", more: true, context: "The Lower Manhattan Drawing Show at the Mudd Club", quote: "That show probably had 50 artists. The notable ones today were Jean-Michel Basquiat and Keith Haring and Kenny Scharf." },
      { episode: "s04e07", who: "Trey Speegle", time: "00:33:04", more: true, quote: "I remember I was going to the Jean-Michel Warhol show, their double show at Shafrazi, and I went with Ann Magnuson." },
      { episode: "s04e09", who: "Susan Seidelman", time: "00:03:20", more: true, context: "Tagging yourself", quote: "Even like Basquiat, when he would write SAMO on the sidewalks. That was a way of tagging yourself: here's my name or here's my symbol. I exist, pay attention." },
      { episode: "s01e06", who: "Waltpaper", time: "00:27:03", more: true, quote: "I was 18 years old. My idols were Robert Mapplethorpe and Jean-Michel Basquiat." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q155407",
  },
  // People the Netflix Basquiat film (2026) shows (Basquiat thread, 16 Dec 2026). No guest names them on the show (all 63
  // transcripts searched), so no quote walls.
  // Michael Stewart - Wikipedia "Death of Michael Stewart" (read 16 Dec 2026). Facts only, as the court record has them.
  "michael-stewart": {
    born: "1958",
    died: "1983",
    diedLine: "Died 28 September 1983 in New York, after 13 days in a coma that followed his arrest by transit police, aged 25",
    story:
      "A young artist and model, a Pratt student who worked at the Pyramid Club, as his girlfriend Suzanne Mallouk tells it. Transit police arrested him at the First Avenue subway station in September 1983, saying he was writing graffiti; he went into a coma and died 13 days later. Jean-Michel Basquiat painted Defacement for him, and Keith Haring painted him too.",
    timeline: [
      ["1958", "Born 9 May"],
      ["Early 1980s", "Studies at Pratt, models, makes art, and works at the Pyramid Club with Suzanne Mallouk, as she tells it"],
      ["1983", "Arrested at the First Avenue station early on 15 September; dies on 28 September without waking"],
      ["1983", "Basquiat paints Defacement (The Death of Michael Stewart) on a wall of Keith Haring's studio"],
      ["1985", "Keith Haring's painting Michael Stewart - USA for Africa"],
      ["1985", "On 24 November an all-white jury acquits the six officers"],
      ["2019", "The Guggenheim shows Basquiat's Defacement"],
      ["2026", "His story is in Netflix's Jean-Michel Basquiat film"],
    ],
    liftedUp: [],
    rooms: ["Pyramid Club", "Pratt Institute"],
    also: { heading: "Painted for him", names: ["Jean-Michel Basquiat", "Keith Haring"] },
    said: [],
  },
  // Rammellzee - Wikipedia "Rammellzee" and "Beat Bop" (read 16 Dec 2026).
  rammellzee: {
    born: "1960",
    died: "2010",
    diedLine: "Died 28 June 2010 in New York, of heart disease, aged 49",
    wikidata: "https://www.wikidata.org/wiki/Q327840", // via DBpedia's sameAs (search pages, 17 Dec 2026)
    story:
      "A graffiti writer, painter and rapper from Far Rockaway, Queens, who turned letters into armoured warriors and called it Gothic Futurism. Beat Bop, his 1983 record against K-Rob, was produced by Jean-Michel Basquiat in a sleeve Basquiat drew.",
    timeline: [
      ["1960", "Born 15 December in Far Rockaway, Queens"],
      ["Late 1970s", "Paints subway trains and works out Gothic Futurism, a war of letters against the alphabet"],
      ["1982", "In Charlie Ahearn's Wild Style"],
      ["1983", "Beat Bop with K-Rob, produced by Jean-Michel Basquiat; it becomes the theme of Style Wars"],
      ["1980s-1990s", "The Battle Station, his Tribeca loft at 46 Laight Street, full of his Letter Racers and suits"],
      ["2010", "Dies in New York on 28 June, aged 49"],
      ["2018", "Racing for Thunder, his retrospective at Red Bull Arts New York"],
    ],
    liftedUp: [],
    rooms: ["Tribeca", "Far Rockaway"],
    also: { heading: "Beat Bop with", names: ["Jean-Michel Basquiat", "Al Diaz"] },
    said: [],
  },
  // Glenn O'Brien - Wikipedia "Glenn O'Brien" and "TV Party" (read 16 Dec 2026).
  "glenn-o-brien": {
    born: "1947",
    died: "2017",
    diedLine: "Died 7 April 2017 in New York, of complications of pneumonia, aged 70",
    wikidata: "https://www.wikidata.org/wiki/Q5569032", // via DBpedia's sameAs (search pages, 17 Dec 2026)
    story:
      "A writer from Cleveland who was one of the first editors of Andy Warhol's Interview, made the public-access show TV Party with Chris Stein, and wrote Downtown 81 for Jean-Michel Basquiat to star in. Later he edited Madonna's Sex and was GQ's Style Guy.",
    timeline: [
      ["1947", "Born 2 March in Cleveland, Ohio"],
      ["1972", "Managing editor of Andy Warhol's Interview, until 1973; he comes back as editor more than once"],
      ["1978", "TV Party starts on public-access cable, with Chris Stein of Blondie; it runs to 1982"],
      ["1980", "Writes New York Beat for Jean-Michel Basquiat to star in; it comes out in 2000 as Downtown 81"],
      ["1992", "Edits Madonna's Sex"],
      ["2000s", "GQ's Style Guy, answering readers' questions on how to dress"],
      ["2010", "Co-writes a big book on Basquiat"],
      ["2017", "Dies in New York on 7 April, aged 70"],
    ],
    liftedUp: ["Jean-Michel Basquiat"],
    rooms: ["Interview magazine", "GQ"],
    also: { heading: "On TV Party", names: ["Chris Stein", "Debbie Harry", "David Byrne", "Klaus Nomi", "Fab 5 Freddy"] },
    said: [],
  },
  // Diego Cortez (Lisa, 16 Dec 2026, Basquiat thread: "Diego gortez"). Facts: Wikipedia "Diego Cortez" (born James Allan
  // Curtis 30 Sep 1946, Geneva IL; Mudd Club 1978 with Steve Mass and Anya Phillips; New York/New Wave at P.S. 1 1981; died
  // June 2021 in Burlington NC, kidney failure, 74 - the article gives 20 and 21 June, so the page says June), the Brooklyn
  // Rail tribute (Sept 2021: Colab, Times Square Show 1980, The Pressure to Paint 1982, New Orleans Museum of Art) and NOMA's
  // obituary. Quotes: S2E11 + S4E7 transcripts, the only two times a guest names him. Video = his own Jukebox pick (S4E7).
  "diego-cortez": {
    born: "1946",
    died: "2021",
    diedLine: "Died in June 2021 in Burlington, North Carolina, of kidney failure, aged 74",
    story:
      "An artist from Illinois who came to New York in 1973, took the name Diego Cortez and became one of downtown's great connectors: a founder of the Colab artists' group and, with Steve Mass and Anya Phillips, of the Mudd Club. In 1981 his New York/New Wave show at MoMA PS1 hung Jean-Michel Basquiat's paintings in front of the whole art world, and he stayed close to Basquiat's work for the rest of his life.",
    timeline: [
      ["1946", "Born James Allan Curtis on 30 September in Geneva, Illinois"],
      ["1973", "A master's from the School of the Art Institute of Chicago, then New York, as Diego Cortez; studio assistant to Vito Acconci and Dennis Oppenheim"],
      ["Late 1970s", "One of the young artists behind Colab"],
      ["1978", "Opens the Mudd Club with Steve Mass and Anya Phillips; Private Elvis, his book of Elvis photographs found in Germany; New York adviser on Brian Eno's No New York"],
      ["1980", "In Colab's Times Square Show"],
      ["1981", "Curates New York/New Wave at MoMA PS1, with Jean-Michel Basquiat's paintings at its heart"],
      ["1982", "The Pressure to Paint at the Marlborough Gallery; Madonna asks him to be her manager, and he says no"],
      ["1987", "Gets Trey Speegle's Andy Warhol memorial posters to Andy's brother, as Trey tells it; the poster becomes the model for Andy's grave"],
      ["Later years", "Curates photography at the New Orleans Museum of Art, then runs the Partobject gallery in North Carolina with his sister"],
      ["2014", "Traumdeutung, his own album"],
      ["2017", "Talks about Basquiat at the Barbican's Boom for Real show in London"],
      ["2021", "Dies in June in Burlington, North Carolina, aged 74"],
    ],
    liftedUp: ["Jean-Michel Basquiat"],
    rooms: ["Mudd Club", "MoMA PS1"],
    also: { heading: "The Mudd Club founders", names: ["Steve Mass", "Anya Phillips"] },
    said: [
      { episode: "s02e11", who: "Richard Boch", time: "00:22:39", context: "Richard on who signed the Mudd Club lease", quote: "He signed the lease with Steve Mass when they were looking for a space. He, Anya Phillips and Diego Cortez, his co-founders in the Mudd Club, and who really were just sort of muses to Steve. Steve's money opened up the Mudd Club and it was really Steve's club." },
      { episode: "s04e07", who: "Trey Speegle", time: "00:56:14", context: "Trey on the Andy Warhol memorial poster he made in 1987", quote: "So I found out later that Diego Cortez had been given some posters, and he gave them to Andy's brother, and Andy's brother gave it to the gravestone maker. So that poster was the template for his grave. And it's the same size." },
    ],
    videos: [{ id: "5pNTs2Yr4Vo", title: "Barbican Meets: Diego Cortez at Basquiat: Boom for Real" }],
  },
  // Leigh Bowery's special page (Lisa, 13 Dec 2026: "let's make a really good side for leigh bowery, collect all looks,
  // projects, parties everything you can find"). Facts: Wikipedia (Leigh Bowery); Tate Modern, Leigh Bowery! exhibition guide
  // and large-print guide (2025); Barbican, Michael Clark gallery guide (2020); Dazed, the Dazed guide to Leigh Bowery (2025)
  // and "That time Leigh Bowery and Amanda Lepore met Joan Rivers" (1993); Boiler Room 4:3 (Wigstock 1994); 10 Magazine (his
  // on-screen moments). Quotes from the episode transcripts; max 2 per person.
  "leigh-bowery": {
    noteAtBottom: true,
    playlist: "https://www.youtube.com/playlist?list=PLeO2eSFZU5bE",
    born: "1961",
    died: "1994",
    diedLine: "Died 31 December 1994 at the Middlesex Hospital in London, of AIDS-related illness, aged 33",
    story:
      "From Sunshine, a Melbourne suburb, to London's clubs: he cut and sewed every look himself, ran Taboo in Leicester Square, made costumes for the Michael Clark Company and danced in them, lived for five days behind a two-way mirror at the Anthony d'Offay Gallery and sat for Lucian Freud until the year he died. Susanne Bartsch brought his clothes to New York, and on his trips there he showed the club kids what they could be.",
    timeline: [
      ["1961", "Born on 26 March in Melbourne, and grows up in Sunshine, a suburb in the west of the city"],
      ["1980", "After a year of fashion at RMIT, arrives in London in October"],
      ["1981", "Yvette the Conqueror takes him to the Cha Cha Club in the back room of Heaven"],
      ["1983", "His first collection, Hard Times, made on unemployment benefit; he shows in London, New York and Tokyo"],
      ["1984", "Starts making costumes for the Michael Clark Company, first for New Puritans"],
      ["1985", "Opens Taboo with Tony Gordon at Maximus in Leicester Square; Marc Vaultier holds up a mirror at the door: Would you let yourself in?"],
      ["1986", "Hail the New Puritan, Charles Atlas's film with Michael Clark, shows Leigh and Trojan getting ready to go out"],
      ["1987", "At the Brooklyn Academy of Music with Michael Clark; his costumes for No Fire Escape in Hell win a Bessie Award"],
      ["1988", "Two hours a day for five days in October behind a two-way mirror at the Anthony d'Offay Gallery; then the photo sessions with Fergus Greer begin"],
      ["1988", "Meets Lucian Freud again through Cerith Wyn Evans and starts sitting for him"],
      ["1989", "Mr. Pearl makes a human bustle for his look at the first Love Ball in New York"],
      ["1990", "Gives birth on stage for the first time, at Kinky Gerlinky: Nicola Bateman comes out of his costume"],
      ["1991", "Hosts the second Love Ball in New York for Susanne Bartsch, and Freud paints the portrait now at Tate"],
      ["1993", "Forms the band Minty with Richard Torry, Nicola Bateman and Matthew Glamorre, and goes on The Joan Rivers Show with the New York club kids"],
      ["1994", "Marries Nicola Bateman on 13 May, gives birth again at Wigstock in New York, and in November Minty's run at the Freedom Cafe is shut after one night"],
      ["1994", "Dies on 31 December at the Middlesex Hospital in London, aged 33"],
      ["2002", "Taboo the Musical opens in London, with Boy George as Leigh, and Charles Atlas makes The Legend of Leigh Bowery"],
      ["2025", "Leigh Bowery! at Tate Modern, made with Nicola, his widow, who looks after his estate"],
    ],
    liftedUp: ["Trojan", "Nicola Bateman"],
    rooms: ["Taboo", "Heaven (London)", "Kinky Gerlinky", "Brooklyn Academy of Music", "Love Ball", "Limelight", "Desi's 20th birthday at the Limelight", "Bolido", "Wigstock"],
    also: { heading: "Who made the looks with him", names: ["Mr. Pearl", "Michael Schmidt", "Rachel Auburn", "BodyMap", "Charles Atlas", "Lucian Freud", "Matthew Glamorre", "Boy George"] },
    said: [
      { episode: "s02e03", who: "Susanne Bartsch", time: "00:17:06", quote: "Leigh was just really funny. He was very sarcastic, hysterical. His jokes were so dry." },
      { episode: "s02e03", who: "Susanne Bartsch", time: "00:17:40", quote: "Leigh was outrageous, really outrageous. And the more outrageous he could be, the happier he was." },
      { episode: "s01e10", who: "Joey Arias", time: "00:54:03", context: "Leigh was booked for a show and kept waiting in a little side room, so Joey went to find out why", quote: "Leigh Bowery, who's the godfather, the saint to all this world." },
      { episode: "s06e06", who: "James St. James", time: "00:52:41", context: "Leigh's first trips to New York", quote: "When he would come, he was the shrieking obelisk who gave us all of the knowledge of what club kids could be. When he had the light bulb, it was a light bulb moment for all of us." },
      { episode: "s06e06", who: "Lincoln Palsgrove IV", time: "00:51:58", context: "Bolido, Jessica Rosenblum's club with the restaurant upstairs", quote: "I just remember very vividly having a dinner party there for Leigh Bowery. When he came to New York, it was like, oh, let's have a dinner party for his arrival." },
      { episode: "s06e09", who: "Desi Santiago", time: "00:19:40", context: "Desi's 20th birthday party at the Limelight, where Leigh was flown in as the present", quote: "He got up on the bar, he sat in a chair, he screwed in the light bulb, and that was the performance." },
      { episode: "s04e07", who: "Randy Barbato", time: "00:38:06", context: "Downtown drag that took it all further", quote: "We had Leigh Bowery with a tiny person stuffed up under his dress at Wigstock that gave birth on stage." },
      { episode: "s02e05", who: "Connie Fleming", time: "00:32:08", context: "Living with Mr. Pearl, Connie saw what he made for Leigh", quote: "From a bolt of fabric, and then there's like this gorgeous, incredible thing for Leigh Bowery. It was insane." },
      { episode: "s02e06", who: "Michael Schmidt", time: "00:39:35", context: "James asks if there's a shortcut when someone orders a floor-length chain-mail dress", quote: "A month, like it did with Leigh Bowery? It depends. When I first started, I would hand link every link." },
      { episode: "s02e01", who: "Michelle Visage", time: "00:32:21", quote: "I would see Leigh Bowery all the time at Susanne's parties." },
      { episode: "s05e03", who: "James St. James", time: "00:32:41", context: "The Joan Rivers Show, with Michael, Ernie Glam, Amanda and Leigh", quote: "It's hard to imagine this, but you stole the show from Leigh Bowery." },
    ],
    // His looks, oldest first. Only looks a source dates and describes; the ones the guests remember say so. The films are the
    // uploads found 13 Dec 2026 (BBC Archive, Tate, the clips 10 Magazine and Boiler Room point to).
    looks: [
      { year: "1983", name: "Hard Times", made: "Leigh Bowery", where: "His first collection, shown in London, New York and Tokyo", text: "His first collection, made while he lived on unemployment benefit: the look of having nothing, cut and sewn by hand.", source: "Tate Modern, Leigh Bowery! exhibition guide" },
      { year: "1983", name: "White lace", made: "Leigh Bowery", where: "Shown at Tate Modern, 2025", text: "A white blazer and trousers trimmed with lace, from his first year of making clothes.", source: "Tate Modern, Leigh Bowery! exhibition guide", pieces: [{ slot: "top", label: "White blazer with lace", hex: "#F4F1EA" }, { slot: "bottom", label: "White trousers with lace", hex: "#F4F1EA" }] },
      { year: "1983–4", name: "Brown stars", made: "Leigh Bowery", where: "Shown at Tate Modern, 2025", text: "A brown cotton jacket printed with stars.", source: "Tate Modern, Leigh Bowery! exhibition guide", pieces: [{ slot: "top", label: "Brown jacket with stars", hex: "#6B4A2E" }] },
      { year: "1983–4", name: "Yellow and green kaftan", made: "Leigh Bowery", where: "Shown at Tate Modern, 2025", text: "A kaftan in yellow and green with double sleeves, one pair over the other.", source: "Tate Modern, Leigh Bowery! exhibition guide", pieces: [{ slot: "top", label: "Yellow and green kaftan with double sleeves", hex: "#C9C23A", full: true }] },
      { year: "1984", name: "Sequinned vinyl hats and platform boots", made: "Leigh Bowery", where: "His second collection", text: "A brighter collection: vinyl hats covered in sequins and platform boots, drawing on sci-fi, astrology, glam rock and Hindu gods.", source: "Tate Modern, Leigh Bowery! exhibition guide", pieces: [{ slot: "head", label: "Sequinned vinyl hat" }, { slot: "feet", label: "Platform boots" }] },
      { year: "1984", name: "Patchwork and bootlaces", made: "Leigh Bowery", where: "Shown at Tate Modern, 2025", text: "A brown patchwork jacket laced together with suede bootlaces.", source: "Tate Modern, Leigh Bowery! exhibition guide", pieces: [{ slot: "top", label: "Brown patchwork jacket with suede bootlaces", hex: "#7A5534" }] },
      { year: "1984", name: "Yellow jacket and frilly Y-fronts", made: "Leigh Bowery", where: "Shown at Tate Modern, 2025", text: "A yellow jacket worn with frilly Y-front underpants on show. Leigh called each outfit a Look.", source: "Tate Modern, Leigh Bowery! exhibition guide", pieces: [{ slot: "top", label: "Yellow jacket", hex: "#E8C931" }, { slot: "bottom", label: "Frilly Y-front underpants", hex: "#F4F1EA" }] },
      { year: "1985", name: "Spots for The Fall", made: "Leigh Bowery", where: "The Fall's video for Cruiser's Creek", text: "In The Fall's video for Cruiser's Creek he turns up with big brown spots painted on his face, under a black wig, in a spotted blouse.", source: "10 Magazine; seen in the video", video: { id: "pem02CWn4Do", title: "The Fall - Cruiser's Creek (1985)", start: "00:03:43" }, pieces: [{ slot: "head", label: "Black wig" }, { slot: "head", label: "Brown spots painted on the face" }, { slot: "top", label: "Spotted blouse" }], picture: { file: "leigh-bowery-look-cruisers-creek-1985.webp", credit: "Still from The Fall's Cruiser's Creek video, 1985 (Beggars Banquet, on YouTube)", alt: "Leigh Bowery's face painted with big brown spots under a black wig, in The Fall's Cruiser's Creek video", focus: "center 35%" } },
      { year: "1985", name: "Taboo, every week", made: "Leigh Bowery", where: "Taboo", text: "A new look every week at his own club, where the door asked: would you let yourself in? Painted faces, padding and gaffer tape, masks made to match.", source: "Tate Modern; Dazed guide to Leigh Bowery", video: { id: "riqLD6rtcbY", title: "Leigh, Trojan and Rachel Auburn get ready to go out" }, pieces: [{ slot: "head", label: "Painted face" }, { slot: "head", label: "Matching mask" }, { slot: "extra", label: "Padding" }, { slot: "extra", label: "Gaffer tape" }] },
      { year: "1985", name: "Pale green wings", made: "Leigh Bowery", where: "Shown at Tate Modern, 2025", text: "A pale green wool jacket built up on padded foam into wings at the shoulders.", source: "Tate Modern, Leigh Bowery! exhibition guide", pieces: [{ slot: "top", label: "Pale green jacket with wings", hex: "#BFD8B8" }] },
      { year: "1986", name: "On The Clothes Show", made: "Leigh Bowery", where: "BBC One, The Clothes Show", text: "Leigh shows the BBC what he wears and what he makes.", source: "BBC Archive", video: { id: "jvEqVbNoBwM", title: "1986: Leigh Bowery's outrageous fashion (BBC Archive)" }, picture: { file: "leigh-bowery-look-clothes-show-1986.webp", credit: "Still from The Clothes Show, 1986 (BBC Archive, on YouTube)", alt: "Leigh Bowery on The Clothes Show in a lime-green military jacket with gold sequins, a spiky white headdress and a painted face", focus: "center 30%" } },
      { year: "1986", name: "White frills", made: "Leigh Bowery", where: "BBC One, The Clothes Show", text: "A white dress, frill on frill down to the floor, with long sleeves, white gloves and a spiky white headdress.", source: "Seen in the video", video: { id: "jvEqVbNoBwM", title: "1986: Leigh Bowery's outrageous fashion (BBC Archive)", start: "00:01:40" }, pieces: [{ slot: "head", label: "Spiky white headdress" }, { slot: "top", label: "White tiered frilled dress" }], picture: { file: "leigh-bowery-look-white-frills-1986.webp", credit: "Still from The Clothes Show, 1986 (BBC Archive, on YouTube)", alt: "Leigh Bowery in a white tiered frilled dress and spiky white headdress, stepping through a doorway", focus: "center 30%" } },
      { year: "1986", name: "Red spikes", made: "Leigh Bowery", where: "BBC One, The Clothes Show", text: "A headdress of long red spikes around a painted black and white face, over a cloud of red tulle.", source: "Seen in the video", video: { id: "jvEqVbNoBwM", title: "1986: Leigh Bowery's outrageous fashion (BBC Archive)", start: "00:02:35" }, pieces: [{ slot: "head", label: "Red spiked headdress", hex: "#C8102E" }, { slot: "top", label: "Red tulle", hex: "#B0182A" }], picture: { file: "leigh-bowery-look-red-spikes-1986.webp", credit: "Still from The Clothes Show, 1986 (BBC Archive, on YouTube)", alt: "Leigh Bowery in a red spiked headdress and red tulle in a dark room", focus: "center 30%" } },
      { year: "1986", name: "Green pinstripe and sequins", made: "Leigh Bowery", where: "Alternative Miss World, London", text: "A blazer and shorts in green pinstripe wool, the sequins glued and sewn on one by one, made in 1984-5 and worn to the Alternative Miss World in 1986. Tate Modern showed it in 2025.", source: "Tate Modern, Leigh Bowery! exhibition guide", pieces: [{ slot: "top", label: "Green pinstripe blazer with sequins", hex: "#1E8A4C" }, { slot: "bottom", label: "Frilled pinstripe shorts", hex: "#1E8A4C" }], picture: { file: "leigh-bowery-pinstripe-sequins-tate.webp", credit: "jacquemart on Flickr, public domain (CC0), at Tate Modern, May 2025", alt: "Leigh Bowery's green pinstripe blazer covered in round sequins, with frilled shorts, on a mannequin at Tate Modern", focus: "center 35%" } },
      { year: "1986", name: "The New Puritan jackets", made: "Leigh Bowery", where: "Hail the New Puritan, with Michael Clark", text: "Oversized jackets lifted to show his underwear, in Charles Atlas's film of Michael Clark's company; the dancers' costumes were cut away to bare their bottoms.", source: "Barbican, Michael Clark gallery guide", pieces: [{ slot: "top", label: "Oversized jacket, lifted" }, { slot: "bottom", label: "Underwear on show" }], picture: { file: "leigh-bowery-look-new-puritan-1986.webp", credit: "Still from Hail the New Puritan (Charles Atlas, 1986), on YouTube", alt: "Michael Clark and two dancers in Leigh Bowery's costumes on the orange set of Hail the New Puritan", focus: "center 50%" } },
      { year: "1986", name: "Louis XIV heels", made: "Leigh Bowery", where: "Shown at Tate Modern, 2025", text: "Shoes with curved Louis XIV heels in leather and cork, one pair brown and one yellow.", source: "Tate Modern, Leigh Bowery! exhibition guide", pieces: [{ slot: "feet", label: "Louis XIV heel shoes, brown", hex: "#6B4A2E" }, { slot: "feet", label: "Louis XIV heel shoes, yellow", hex: "#E8C931" }] },
      { year: "c. 1986", name: "White drips", made: "Leigh Bowery", where: "South of Watford, LWT", text: "On LWT's South of Watford: his bald head painted with thick white drips running down to the brows, a white face, red cheeks and a drawn-on moustache, with a white suit and a lime-green silk scarf.", source: "Seen in the video", video: { id: "SRpaRXjL0wg", title: "Leigh Bowery on South of Watford, part 1", start: "00:03:21" }, pieces: [{ slot: "head", label: "Bald head painted with white drips", hex: "#F2EEE6" }, { slot: "top", label: "White suit", hex: "#F2EEE6" }, { slot: "extra", label: "Lime-green silk scarf", hex: "#B5D334" }], picture: { file: "leigh-bowery-look-white-drips-1986.webp", credit: "Still from South of Watford, LWT (on YouTube)", alt: "Leigh Bowery with white paint dripping from his bald head, white face, red cheeks and a drawn moustache", focus: "center 30%" } },
      { year: "c. 1986", name: "Green head", made: "Leigh Bowery", where: "South of Watford, LWT", text: "Back on South of Watford: his head painted bright green, a white face with red cheeks and lips, and a big fluffy green jacket.", source: "Seen in the video", video: { id: "nDWaW6p0unk", title: "Leigh Bowery on South of Watford, part 2", start: "00:03:14" }, pieces: [{ slot: "head", label: "Head painted bright green", hex: "#7CC243" }, { slot: "top", label: "Fluffy green jacket", hex: "#3FA34D" }], picture: { file: "leigh-bowery-look-green-head-1986.webp", credit: "Still from South of Watford, LWT (on YouTube)", alt: "Leigh Bowery with his head painted bright green, a white clown face and a fluffy green jacket", focus: "center 30%" } },
      { year: "1987", name: "Red jacket and false breasts", made: "Leigh Bowery", where: "Bains de minuit, La Cinq, Paris", text: "On Thierry Ardisson's French TV show: a white head and face, big red lips, red plugs in his ears, padded white breasts in a corset, a red military jacket with gold epaulettes, red tights, yellow gloves and a pink cape.", source: "Seen in the video", video: { id: "sFMCrCRYQ94", title: "Leigh Bowery on Bains de minuit, La Cinq, 13 November 1987", start: "00:01:37" }, pieces: [{ slot: "head", label: "White head and face, red ear plugs" }, { slot: "top", label: "Red military jacket with gold epaulettes", hex: "#B3202A" }, { slot: "top", label: "Padded white breasts in a corset", hex: "#F2EEE6" }, { slot: "bottom", label: "Red tights", hex: "#B3202A" }, { slot: "extra", label: "Yellow gloves and a pink cape", hex: "#E8C931" }], picture: { file: "leigh-bowery-look-red-jacket-1987.webp", credit: "Still from Bains de minuit, La Cinq, 1987 (on YouTube)", alt: "Leigh Bowery with a white head, red lips and red ear plugs, in a red military jacket over padded white breasts", focus: "center 30%" } },
      { year: "1988", name: "Behind the mirror", made: "Leigh Bowery, remade by Mr. Pearl", where: "Anthony d'Offay Gallery, London", text: "Five days in October, two hours a day, posing on a couch behind a two-way mirror: he only saw himself, the visitors saw him. A new look each day.", source: "Tate Modern, Leigh Bowery! exhibition guide", video: { id: "lfqHoDl638U", title: "Leigh Bowery live exhibition, October 1988, part 1" }, picture: { file: "leigh-bowery-look-behind-the-mirror-1988.webp", credit: "Still from Jeffrey Hinton's archive footage in Welcome to Leigh's Lounge (Tate, on YouTube)", alt: "Leigh Bowery's face painted white with orange spots and red lips, for his week behind the mirror at the Anthony d'Offay Gallery", focus: "center 35%" } },
      { year: "1988", name: "Blue face and grey fur", made: "Leigh Bowery", where: "Anthony d'Offay Gallery, London", text: "Another day behind the mirror: his face painted blue, gold jewels at the lips, long black hair and a grey shaggy fur over a long red dress.", source: "Seen in the video", video: { id: "lfqHoDl638U", title: "Leigh Bowery live exhibition, October 1988, part 1", start: "00:03:17" }, pieces: [{ slot: "head", label: "Blue face paint, gold jewels at the lips" }, { slot: "top", label: "Grey shaggy fur", hex: "#9A9A98" }, { slot: "bottom", label: "Long red dress", hex: "#B3202A" }], picture: { file: "leigh-bowery-look-blue-face-fur-1988.webp", credit: "Still from Leigh Bowery live exhibition, October 1988 (on YouTube)", alt: "Leigh Bowery's face painted blue with gold jewels at his red lips, in a grey fur", focus: "center 35%" } },
      { year: "1988", name: "Chrome helmet and checks", made: "Leigh Bowery", where: "Anthony d'Offay Gallery, London", text: "Another day behind the mirror: a chrome helmet, a white face with a black painted mouth, and a frilled dress in green and white checks.", source: "Seen in the video", video: { id: "UNlGKUP2F9w", title: "Leigh Bowery live exhibition, October 1988, part 2", start: "00:01:27" }, pieces: [{ slot: "head", label: "Chrome helmet", hex: "#B8BCC2" }, { slot: "top", label: "Frilled dress in green and white checks", hex: "#3FA38A", full: true }], picture: { file: "leigh-bowery-look-chrome-helmet-checks-1988.webp", credit: "Still from Leigh Bowery live exhibition, October 1988 (on YouTube)", alt: "Leigh Bowery in a chrome helmet with a white face and black painted mouth, in green and white checks", focus: "center 35%" } },
      { year: "1988", name: "Yellow face and black drips", made: "Leigh Bowery", where: "Anthony d'Offay Gallery, London", text: "Behind the mirror again: his face painted yellow with black lines dripping down from the head, red cheeks and red lips.", source: "Seen in the video", video: { id: "UNlGKUP2F9w", title: "Leigh Bowery live exhibition, October 1988, part 2", start: "00:02:09" }, pieces: [{ slot: "head", label: "Yellow face paint with black drips", hex: "#D9B43A" }], picture: { file: "leigh-bowery-look-yellow-drips-1988.webp", credit: "Still from Leigh Bowery live exhibition, October 1988 (on YouTube)", alt: "Close-up of Leigh Bowery's face painted yellow with black lines running down it and red lips", focus: "center 40%" } },
      { year: "1988", name: "Sequins and a long black wig", made: "Leigh Bowery", where: "Club X, Channel 4", text: "On the Club X panel: green and purple sequins over his whole face and body, a long black wig, white round the eyes, orange lips and white gloves.", source: "Seen in the video", video: { id: "0EfCDxsYxR8", title: "Leigh Bowery on Club X, Channel 4, 1988", start: "00:00:44" }, pieces: [{ slot: "head", label: "Sequin mask and long black wig", hex: "#1B1B1B" }, { slot: "top", label: "Green and purple sequin bodysuit", hex: "#2F6B3A", full: true }, { slot: "extra", label: "White gloves" }], picture: { file: "leigh-bowery-look-sequins-black-wig-1988.webp", credit: "Still from Club X, Channel 4, 1988 (on YouTube)", alt: "Leigh Bowery covered in green and purple sequins, with a long black wig and orange lips", focus: "center 30%" } },
      { year: "1988", name: "At Harrods", made: "Leigh Bowery", where: "The Clothes Show, at Harrods", text: "Back on The Clothes Show, this time in Harrods, talking about his designs and wearing them.", source: "10 Magazine", video: { id: "om0MrCOXPcE", title: "Leigh Bowery on The Clothes Show, 1988" }, picture: { file: "leigh-bowery-look-harrods-1988.webp", credit: "Still from The Clothes Show at Harrods, 1988 (on YouTube)", alt: "Leigh Bowery at Harrods in a dark green catsuit and hood covered in gold and purple sequins", focus: "center 30%" } },
      { year: "1988", name: "Silver shards", made: "Leigh Bowery", where: "The Clothes Show, at Harrods", text: "Outside Harrods in a bodysuit and hood covered in silver and blue shards, only the red lips showing. Tate calls it a masked A-line dress with trousers, in silver and pale blue sequins. He wore it again with a red and white cap and red boots on MTV Europe's The Show, with Bananarama.", source: "Seen in the video", video: { id: "om0MrCOXPcE", title: "Leigh Bowery on The Clothes Show, 1988", start: "00:00:34" }, pieces: [{ slot: "top", label: "Bodysuit and hood in silver and blue shards" }], picture: { file: "leigh-bowery-look-harrods-shards-1988.webp", credit: "Still from The Clothes Show at Harrods, 1988 (on YouTube)", alt: "Leigh Bowery in a hood and bodysuit covered in silver and blue shards, red lips, outside Harrods", focus: "center 30%" } },
      { year: "1988", name: "Red gingham", made: "Leigh Bowery", where: "The Clothes Show, at Harrods", text: "Red and white gingham from the hood to the frilled hem, with yellow tights, walking through the Harrods restaurant.", source: "Seen in the video", video: { id: "om0MrCOXPcE", title: "Leigh Bowery on The Clothes Show, 1988", start: "00:01:51" }, pieces: [{ slot: "head", label: "Gingham hood" }, { slot: "top", label: "Red and white gingham frilled dress", hex: "#D2465A" }, { slot: "bottom", label: "Yellow tights", hex: "#F2D21B" }], picture: { file: "leigh-bowery-look-harrods-gingham-1988.webp", credit: "Still from The Clothes Show at Harrods, 1988 (on YouTube)", alt: "Leigh Bowery in a red and white gingham dress and hood with yellow tights, in the Harrods restaurant", focus: "center 40%" } },
      { year: "1988", name: "Crewel and mirrors", made: "Leigh Bowery", where: "The Clothes Show, at Harrods", text: "A cream suit and hood of crewel-work flowers, sewn with little mirrors, the face painted white.", source: "Seen in the video", video: { id: "om0MrCOXPcE", title: "Leigh Bowery on The Clothes Show, 1988", start: "00:02:07" }, pieces: [{ slot: "head", label: "Crewel hood with mirrors" }, { slot: "top", label: "Cream crewel-work suit with little mirrors", hex: "#EDE3CC" }], picture: { file: "leigh-bowery-look-harrods-crewel-1988.webp", credit: "Still from The Clothes Show at Harrods, 1988 (on YouTube)", alt: "Leigh Bowery in a cream crewel-work hood and suit sewn with small mirrors, in the Harrods restaurant", focus: "center 30%" } },
      { year: "1988", name: "Black spots", made: "Leigh Bowery", where: "The Clothes Show, at Harrods", text: "White covered in black spots from the hood to the hem, white gloves and Harrods bags. Tate calls it the Dalmatian, a masked A-line dress in fake fur. The same piece hung in Fitzrovia Chapel in 2022.", source: "Seen in the video", video: { id: "om0MrCOXPcE", title: "Leigh Bowery on The Clothes Show, 1988", start: "00:02:53" }, pieces: [{ slot: "head", label: "Spotted hood" }, { slot: "top", label: "White dress with black spots" }, { slot: "extra", label: "White gloves" }], picture: { file: "leigh-bowery-look-harrods-spots-1988.webp", credit: "Still from The Clothes Show at Harrods, 1988 (on YouTube)", alt: "Leigh Bowery in a white dress and hood covered in black spots, carrying Harrods bags", focus: "center 30%" } },
      { year: "1988", name: "The orange shutters", made: "Leigh Bowery", where: "I Am Curious, Orange, Holland Festival, Amsterdam", text: "For Michael Clark's ballet with The Fall: an orange bolero jacket in hand-painted foam, shaped like wooden shutters.", source: "Barbican, Michael Clark gallery guide", pieces: [{ slot: "top", label: "Orange bolero jacket in hand-painted foam", hex: "#E8711C" }] },
      { year: "1988", name: "Pale green feathers", made: "Leigh Bowery", where: "Shown at Tate Modern, 2025", text: "A pale green satin blazer, its cuffs and skirt thick with ostrich feathers. He wore it behind the mirror at the Anthony d'Offay Gallery in October 1988.", source: "Tate Modern, Leigh Bowery! exhibition guide; seen in the video", video: { id: "UNlGKUP2F9w", title: "Leigh Bowery live exhibition, October 1988, part 2", start: "00:02:37" }, pieces: [{ slot: "top", label: "Pale green satin blazer", hex: "#B9D8B0" }, { slot: "bottom", label: "Ostrich feather skirt", hex: "#C9C27A" }], picture: { file: "leigh-bowery-green-feathers-tate.webp", credit: "jacquemart on Flickr, public domain (CC0), at Tate Modern, May 2025", alt: "Leigh Bowery's pale green satin blazer with ostrich feather cuffs and skirt on a mannequin at Tate Modern", focus: "center 40%" } },
      { year: "1988", name: "Crewel and orange sequins", made: "Leigh Bowery", where: "Shown at Tate Modern, 2025", text: "A crewel-embroidered jacket and matching mask over a puffball skirt of big orange sequins. Leigh first used crewel fabrics for Michael Clark's I Am Curious, Orange in 1988.", source: "Tate Modern, Leigh Bowery! exhibition guide", pieces: [{ slot: "head", label: "Crewel mask" }, { slot: "top", label: "Crewel-embroidered jacket", hex: "#EFE6D2" }, { slot: "bottom", label: "Orange sequin puffball skirt", hex: "#D2561E" }], picture: { file: "leigh-bowery-crewel-orange-tate.webp", credit: "jacquemart on Flickr, public domain (CC0), at Tate Modern, May 2025", alt: "Leigh Bowery's crewel-embroidered jacket and mask over an orange sequin puffball skirt on a mannequin at Tate Modern", focus: "center 20%" } },
      { year: "1988", name: "Three masked dresses", made: "Leigh Bowery", where: "Shown at Tate Modern, 2025", text: "Three more of his masked A-line dresses from 1988: one in flowers of sequins, one with orange diamonds on green, and one in sequins shading from silver to pink to red.", source: "Tate Modern, Leigh Bowery! exhibition guide; The Burlington Magazine", pieces: [{ slot: "top", label: "Masked A-line dress, sequin flowers", full: true }, { slot: "top", label: "Masked A-line dress, orange diamonds on green", hex: "#2F7A3A", full: true }, { slot: "top", label: "Masked A-line dress, silver to pink to red sequins", hex: "#D9466A", full: true }] },
      { year: "1988", name: "Fake fur and red satin", made: "Leigh Bowery", where: "Shown at Tate Modern, 2025", text: "A fake fur coat over a red satin playsuit, made in 1988 from his designs of 1984.", source: "Tate Modern, Leigh Bowery! exhibition guide", pieces: [{ slot: "top", label: "Fake fur coat" }, { slot: "bottom", label: "Red satin playsuit", hex: "#B3202A" }] },
      { year: "1989", name: "The human bustle", made: "Mr. Pearl", where: "Love Ball", text: "Mr. Pearl made a human bustle for Leigh's look at Susanne Bartsch's first Love Ball, at Roseland in New York. Leigh's own mask, jacket and cape for The Love Ball were shown at Tate Modern in 2025.", source: "Wikipedia, Mr. Pearl; Tate Modern, Leigh Bowery! exhibition guide", pieces: [{ slot: "extra", label: "Human bustle by Mr. Pearl" }] },
      { year: "1989", name: "Light bulbs", made: "Leigh Bowery", where: "New York", text: "In New York in 1989, filmed by Nelson Sullivan: a costume of lit-up light bulbs on his head and body. The clip is dark and short.", source: "Seen in the video", video: { id: "OufwbUStWAY", title: "Leigh Bowery in light bulbs, New York, 1989 (stock clip)" }, pieces: [{ slot: "extra", label: "Lit-up light bulbs" }] },
      { year: "Late 1980s", name: "Flowers on the street", made: "Leigh Bowery", where: "New York", text: "On a New York street: an off-the-shoulder flowered dress, a sequinned cap pulled down over the face and blue paint round the eyes.", source: "Seen in the video", video: { id: "NIS79ZQxYiw", title: "The Legend of Leigh Bowery (Charles Atlas)", start: "00:03:40" }, pieces: [{ slot: "head", label: "Sequinned cap" }, { slot: "top", label: "Off-the-shoulder flowered dress", hex: "#3A5BB8", full: true }], picture: { file: "leigh-bowery-look-floral-dress-new-york.webp", credit: "Still from The Legend of Leigh Bowery (Charles Atlas) (on YouTube)", alt: "Leigh Bowery on a New York street in an off-the-shoulder flowered dress and a sequinned cap", focus: "center 30%" } },
      { year: "1990", name: "The birth", made: "Leigh Bowery and Nicola Bateman", where: "Kinky Gerlinky, London, and later Wigstock, New York", text: "Leigh as a mother in labour, Nicola hidden in the costume, strapped upside down: at the end she comes out into the world, with fake blood and a string of sausages for a cord. His Birth Harness of 1992, in calico, foam and satin ribbon, was shown at Tate Modern in 2025.", source: "Wikipedia; Dazed guide to Leigh Bowery; Boiler Room; Tate Modern, Leigh Bowery! exhibition guide", video: { id: "u3yVBhVrltU", title: "Leigh Bowery at Wigstock, 1994" }, pieces: [{ slot: "top", label: "Mother-in-labour costume, Nicola hidden inside", full: true }, { slot: "extra", label: "String of sausages for a cord" }], picture: { file: "leigh-bowery-look-birth-wigstock.webp", credit: "Still from Leigh Bowery at Wigstock, 1994 (on YouTube)", alt: "Leigh Bowery on stage at Wigstock in a floral smock with neon grid lines, white face and floral head wrap", focus: "center 25%" } },
      { year: "1990", name: "Kirby grips", made: "Leigh Bowery", where: "Shown at Tate Modern, 2025", text: "A padded bra bodice covered in Kirby grips and plastic sequins.", source: "Tate Modern, Leigh Bowery! exhibition guide", pieces: [{ slot: "top", label: "Padded bra bodice of Kirby grips and sequins", hex: "#5A5A5E" }] },
      { year: "1990", name: "Yellow tulle", made: "Leigh Bowery", where: "Gilbert's Fridge, Tyne Tees", text: "On Gilbert's Fridge, next to Cynthia Payne: a huge yellow tulle gown with a gold sequin bodice, his head covered in purple and blue sequins with a silver fringe over the face.", source: "Seen in the video", video: { id: "pV3-YDQ2Zic", title: "Gilbert's Fridge, 1990", start: "00:17:12" }, pieces: [{ slot: "head", label: "Purple and blue sequin head with a silver fringe", hex: "#4B3AA0" }, { slot: "top", label: "Gold sequin bodice", hex: "#C9A23A" }, { slot: "bottom", label: "Huge yellow tulle gown", hex: "#F2E32E", full: true }], picture: { file: "leigh-bowery-look-yellow-tulle-1990.webp", credit: "Still from Gilbert's Fridge, 1990 (on YouTube)", alt: "Leigh Bowery on a TV sofa in a huge yellow tulle gown, his head covered in purple sequins", focus: "center 40%" } },
      { year: "Early 1990s", name: "The red-beaded cowboy", made: "Thierry Mugler", where: "The Mugler runway, worn by Connie Fleming", text: "Not one of Leigh's own: a red bugle-bead cowboy look by Thierry Mugler, first meant for Naomi Campbell. She couldn't make the fittings, so Mugler gave it to Connie Fleming, who stomped down the runway in it. It was fitted at Mr. Pearl's, right down the street from Connie, his former roommate, and she beaded a couple of the red beads herself. Connie tells it while remembering what Mr. Pearl made for Leigh.", source: "Night Fever S2E5, 00:30:35-00:33:33", pieces: [{ slot: "top", label: "Red bugle-bead cowboy look by Thierry Mugler", hex: "#B3122E" }] },
      { year: "Early 1990s", name: "Chain mail", made: "Michael Schmidt", where: "As Michael Schmidt remembers it", text: "Michael Schmidt linked a chain-mail piece for Leigh by hand, ring by ring: it took a month.", source: "Night Fever S2E6, 00:39:35", pieces: [{ slot: "top", label: "Hand-linked chain mail by Michael Schmidt", hex: "#A8A9AD" }] },
      { year: "1992", name: "The Dentist", made: "Leigh Bowery", where: "Mmm..., with Michael Clark", text: "He made the T-shirt dresses for Michael Clark's Mmm... and wore the slogan The Dentist himself.", source: "Barbican, Michael Clark gallery guide", pieces: [{ slot: "top", label: "T-shirt dress with the slogan The Dentist", full: true }] },
      { year: "1993", name: "The tulle pompom head", made: "Leigh Bowery", where: "The Joan Rivers Show", text: "First on stage at The Joan Rivers Show: a frilly tulle pompom over his whole head and a breastplate. Joan: \"That's incredible, I wish I'd known you in high school.\"", source: "Dazed, 2018", pieces: [{ slot: "head", label: "Frilly tulle pompom over the whole head" }, { slot: "top", label: "Breastplate" }] },
      { year: "Early 1990s", name: "The white pear and the light bulb", made: "Leigh Bowery", where: "Desi's 20th birthday at the Limelight", text: "Flown in for Desi Santiago's 20th birthday at the Limelight, he came as a white pear shape, got up on the bar, sat in a chair and screwed in a light bulb. That was the show.", source: "Night Fever S6E9, 00:19:22", pieces: [{ slot: "top", label: "White pear shape", hex: "#F4F2EC", full: true }, { slot: "extra", label: "Light bulb" }] },
      { year: "1990s", name: "Purple helmet", made: "Leigh Bowery", where: "Wigstock, New York", text: "At Wigstock, talking to Brandy Wine: a purple helmet over a black curly wig, white face and purple eyes, purple sleeves, a bare padded chest and a pale pink corset with a buckled belt.", source: "Seen in the video", video: { id: "Ef1uAOB483s", title: "Leigh talks to Brandy Wine at Wigstock", start: "00:00:52" }, pieces: [{ slot: "head", label: "Purple helmet over a black curly wig", hex: "#4B2A6B" }, { slot: "top", label: "Purple sleeves, bare padded chest", hex: "#5B3A8C" }, { slot: "bottom", label: "Pale pink corset, buckled belt", hex: "#E8C4C4" }], picture: { file: "leigh-bowery-look-wigstock-purple-helmet.webp", credit: "Still from Leigh Bowery speaks with Brandy Wine at Wigstock (On Patrol Television, on YouTube)", alt: "Leigh Bowery at Wigstock in a purple helmet, black curly wig and white face with purple eye make-up", focus: "center 35%" } },
      { year: "1990s", name: "Bucket hat and stripes", made: "Leigh Bowery", where: "The Fridge, Brixton", text: "At The Fridge in Brixton: a red bucket hat and a padded bodysuit in red, yellow, blue and purple stripes.", source: "Seen in the video", video: { id: "8LSDrc1FtW8", title: "Leigh Bowery at The Fridge, Brixton (stock clip)" }, pieces: [{ slot: "head", label: "Red bucket hat", hex: "#B3202A" }, { slot: "top", label: "Padded bodysuit in red, yellow, blue and purple stripes", full: true }] },
      { year: "1990s", name: "Sequin patchwork and a light-up mask", made: "Leigh Bowery", where: "On a TV talk show", text: "On a late-night TV talk show: a bodysuit of red, blue and white sequin patchwork, a mask with little red lights and pink tights.", source: "Seen in the video", video: { id: "NIS79ZQxYiw", title: "The Legend of Leigh Bowery (Charles Atlas)", start: "00:47:50" }, pieces: [{ slot: "head", label: "Light-up sequin mask" }, { slot: "top", label: "Sequin patchwork bodysuit", full: true }, { slot: "bottom", label: "Pink tights", hex: "#E8A0B4" }], picture: { file: "leigh-bowery-look-sequin-patchwork-talk-show.webp", credit: "Still from The Legend of Leigh Bowery (Charles Atlas) (on YouTube)", alt: "Leigh Bowery at a TV talk-show desk in a sequin patchwork bodysuit and mask", focus: "center 40%" } },
      { year: "1990s", name: "Yellow puff sleeves", made: "Leigh Bowery", where: "Filmed by Charles Atlas", text: "Huge puffed sleeves in yellow-green crewel work, a pale yellow mask over the whole head and pink lips.", source: "Seen in the video", video: { id: "NIS79ZQxYiw", title: "The Legend of Leigh Bowery (Charles Atlas)", start: "01:00:00" }, pieces: [{ slot: "head", label: "Pale yellow mask", hex: "#E8D98A" }, { slot: "top", label: "Yellow-green crewel jacket with huge puffed sleeves", hex: "#B8B23A" }], picture: { file: "leigh-bowery-look-yellow-puff-sleeves.webp", credit: "Still from The Legend of Leigh Bowery (Charles Atlas) (on YouTube)", alt: "Leigh Bowery in a pale yellow mask and huge puffed sleeves of yellow-green crewel work", focus: "center 35%" } },
      { year: "1990s", name: "Orange sequin face", made: "Leigh Bowery", where: "Filmed by Charles Atlas", text: "His face covered in orange and yellow sequins and rhinestones, under a curly blonde wig, over a jewelled top.", source: "Seen in the video", video: { id: "NIS79ZQxYiw", title: "The Legend of Leigh Bowery (Charles Atlas)", start: "01:03:00" }, pieces: [{ slot: "head", label: "Orange sequin and rhinestone face, curly blonde wig", hex: "#E07A2E" }, { slot: "top", label: "Jewelled top" }], picture: { file: "leigh-bowery-look-orange-sequin-face.webp", credit: "Still from The Legend of Leigh Bowery (Charles Atlas) (on YouTube)", alt: "Leigh Bowery's face covered in orange sequins and rhinestones under a curly blonde wig", focus: "center 35%" } },
      { year: "1993\u201394", name: "Spiked helmet and flowers", made: "Leigh Bowery", where: "Late and Live, Tyne Tees TV, with Minty", text: "On the Late and Live sofa with Minty: a purple spiked helmet, and his face covered in the same red and blue flower fabric as the full-skirted dress.", source: "Seen in the video", video: { id: "hfAdK2cO61E", title: "Late and Live: Leigh and Minty", start: "00:01:14" }, pieces: [{ slot: "head", label: "Purple spiked helmet", hex: "#5A3E8E" }, { slot: "head", label: "Face covered in flower fabric" }, { slot: "top", label: "Full-skirted dress in red and blue flowers" }], picture: { file: "leigh-bowery-look-late-and-live.webp", credit: "Still from Late and Live, Tyne Tees TV (on YouTube)", alt: "Leigh Bowery in a purple spiked helmet, his face covered in red and blue flower fabric", focus: "center 35%" } },
      { year: "1994", name: "Ginger curls and brocade", made: "Leigh Bowery", where: "Naked City, Channel 4, with Minty", text: "Singing with Minty on Naked City: a painted face, ginger curls and a flowered brocade coat trimmed with blue fluff.", source: "Seen in the video", video: { id: "yFsRAvbKuHw", title: "Leigh Bowery and Minty on Naked City, 1994", start: "00:00:21" }, pieces: [{ slot: "head", label: "Ginger curly wig", hex: "#B8562A" }, { slot: "top", label: "Flowered brocade coat with blue fluff" }], picture: { file: "leigh-bowery-look-ginger-curls-1994.webp", credit: "Still from Naked City, Channel 4, 1994 (on YouTube)", alt: "Leigh Bowery singing in a ginger curly wig and a flowered brocade coat", focus: "center 30%" } },
      { year: "1994", name: "Army helmet and purple satin", made: "Leigh Bowery", where: "Naked City, Channel 4, and Rapido", text: "An army helmet, wire glasses and a rhinestone choker, with a purple satin skirt and a black corset belt. He wore it again on Rapido.", source: "Seen in the video", video: { id: "yFsRAvbKuHw", title: "Leigh Bowery and Minty on Naked City, 1994", start: "00:01:00" }, pieces: [{ slot: "head", label: "Army helmet and wire glasses", hex: "#2E2E3A" }, { slot: "extra", label: "Rhinestone choker" }, { slot: "bottom", label: "Purple satin skirt, black corset belt", hex: "#5B2A8C" }], picture: { file: "leigh-bowery-look-army-helmet-1994.webp", credit: "Still from Naked City, Channel 4, 1994 (on YouTube)", alt: "Leigh Bowery in an army helmet, wire glasses and a big rhinestone choker", focus: "center 30%" } },
      { year: "1994", name: "Sequins and mirrors at Smashing", made: "Leigh Bowery", where: "Smashing, London, with Minty", text: "Singing with Minty at Smashing: a jacket of silver-pink sequins and round mirrors, dark glasses and a big hat. The film is dark and soft.", source: "Seen in the video", video: { id: "8mrh_sNLm3E", title: "Minty at Smashing", start: "00:01:11" }, pieces: [{ slot: "top", label: "Jacket of silver-pink sequins and round mirrors", hex: "#D9B8C4" }, { slot: "head", label: "Big hat and dark glasses" }] },
      { year: "1994", name: "Useless Man", made: "Leigh Bowery", where: "Minty", text: "His band's first single, sung by Leigh in the looks of his last year.", source: "Wikipedia", video: { id: "tqAOaNS1tqM", title: "Minty - Useless Man (2020 video)" } },
      { year: "1994", name: "Session VII, Look 38", made: "Leigh Bowery, photographed by Fergus Greer", where: "Fergus Greer's studio, June 1994", text: "From 1988 to 1994 Fergus Greer photographed his looks, one session at a time; the June 1994 session was one of the last. The photos are the book Leigh Bowery Looks.", source: "Tate Modern, Leigh Bowery! exhibition guide" },
      { year: "Shown 2022", name: "Pink sequins", made: "Leigh Bowery", where: "Tell Them I've Gone to Papua New Guinea, Fitzrovia Chapel, London", text: "A bodysuit and hood covered all over in pink sequins, with black holes for the eyes and a wide grin. Shown at Fitzrovia Chapel in 2022.", source: "Seen in the exhibition video", video: { id: "lDpht6SmeDc", title: "Tell Them I've Gone to Papua New Guinea, Fitzrovia Chapel (2022)", start: "00:00:25" }, pieces: [{ slot: "top", label: "Pink sequin bodysuit and hood", hex: "#E07AA8" }], picture: { file: "leigh-bowery-look-pink-sequins-fitzrovia.webp", credit: "Still from Tell Them I've Gone to Papua New Guinea, Fitzrovia Chapel, 2022 (on YouTube)", alt: "Leigh Bowery's pink sequin bodysuit and hood with black eye and grin holes, on a mannequin in Fitzrovia Chapel", focus: "center 30%" } },
      { year: "Shown 2022", name: "Sequin flowers", made: "Leigh Bowery", where: "Tell Them I've Gone to Papua New Guinea, Fitzrovia Chapel, London", text: "A white coat covered in big sequin flowers, pink, yellow and blue, with blue gloves. Shown at Fitzrovia Chapel in 2022.", source: "Seen in the exhibition video", video: { id: "lDpht6SmeDc", title: "Tell Them I've Gone to Papua New Guinea, Fitzrovia Chapel (2022)", start: "00:02:35" }, pieces: [{ slot: "top", label: "White coat with big sequin flowers" }, { slot: "extra", label: "Blue gloves", hex: "#3B6FD0" }], picture: { file: "leigh-bowery-look-sequin-flowers-fitzrovia.webp", credit: "Still from Tell Them I've Gone to Papua New Guinea, Fitzrovia Chapel, 2022 (on YouTube)", alt: "Leigh Bowery's white coat covered in pink, yellow and blue sequin flowers, on a mannequin in Fitzrovia Chapel", focus: "center 35%" } },
    ],
    // The work tiles' ▶ play these in "Leigh on film".
    workVideos: {
      "Leigh Bowery at the Anthony d'Offay Gallery": "lfqHoDl638U",
      "The Fall – 'Cruiser's Creek'": "pem02CWn4Do",
      "Lana Pellay – 'Pistol in My Pocket'": "CkV8kDWPoUs",
      "Jesus Loves You – 'Generations of Love'": "3-t7Dq682kc",
      "Minty – 'Useless Man'": "tqAOaNS1tqM",
      "Hail the New Puritan (Charles Atlas)": "SLy4kjM1N4o",
      "The Legend of Leigh Bowery (Charles Atlas)": "hwGq0U5X8jU",
      "Taboo the Musical": "pvvAg-tFibs",
      "A Smashing Night Out (Matthew Glamorre)": "Pl0pFiTqeb4",
      "Leigh Bowery!, at Tate Modern": "8r4GwWAQN8s",
      "Leigh Bowery: Tell Them I've Gone to Papua New Guinea": "lDpht6SmeDc",
    },
    // The fan account (bio: "page run by @daniellismore"; checked 14 Dec 2026). Posts picked from the account's own grid:
    // London with Sue Tilley and Michael Costiff, New York with Lady Bunny, Cornwall, Johnny Rozsa's photo, Tate's opening reel.
    instagram: {
      account: "leighbowery",
      by: "Run by Daniel Lismore, a fan",
      posts: [
        { id: "DYR5xrJjYNO", label: "London, with Sue Tilley and Michael Costiff" },
        { id: "DWlnDg2jVKk", label: "New York, with Lady Bunny" },
        { id: "DWlmvEbjQ9q", label: "Cornwall" },
        { id: "DYPR7d4Nzab", label: "London" },
        { id: "DSv_ngwiLPV", label: "Photographed by Johnny Rozsa" },
        { id: "DS8nA7gCAMh", label: "Posted 31 December, the day he died" },
        { id: "DTvgzvLDb_A", label: "From the account, January 2026" },
        { id: "DIUIFjhtYs9", label: "London" },
        { id: "DGlfuqUiqwF", label: "Open now at Tate Modern (with Tate)" },
        { id: "DGYumj_u8sj", label: "The Dalmatian look" },
        { id: "DGyQ2kfNzmC", label: "Mirror-disc helmet and green sequin coat" },
        { id: "CwL-4rDtD1T", label: "Red spiked head and red polka dots" },
        { id: "Cm1GjYxNWCH", label: "White starburst head with eyes" },
        { id: "Cmtcy7-Nrvt", label: "Gold Christmas tree head" },
        { id: "C7JtojNt7B6", label: "Rhinestones from head to toe" },
        { id: "CblriOatROQ", label: "Green hair and spotted sequins" },
        { id: "C_yZAwmtMF9", label: "Pink flowered padded suit" },
        { id: "C0gom5LNF88", label: "Brown fringed jacket" },
      ],
    },
    videos: [
      { id: "8r4GwWAQN8s", title: "Welcome to Leigh's Lounge: his best bits (Tate)" },
      { id: "jvEqVbNoBwM", title: "1986: Leigh Bowery's outrageous fashion (BBC Archive)" },
      { id: "riqLD6rtcbY", title: "Leigh, Trojan and Rachel Auburn get ready to go out" },
      { id: "SLy4kjM1N4o", title: "Hail the New Puritan (1986), Michael Clark and Charles Atlas" },
      { id: "pem02CWn4Do", title: "The Fall - Cruiser's Creek (1985), with Leigh in the video" },
      { id: "CkV8kDWPoUs", title: "Lana Pellay - Pistol in My Pocket (1986), filmed at Taboo" },
      { id: "lfqHoDl638U", title: "Behind the mirror at the Anthony d'Offay Gallery (1988)" },
      { id: "om0MrCOXPcE", title: "On The Clothes Show at Harrods (1988)" },
      { id: "3-t7Dq682kc", title: "Jesus Loves You - Generations of Love (1990)" },
      { id: "u3yVBhVrltU", title: "The birth, at Wigstock (1994)" },
      { id: "Ef1uAOB483s", title: "Leigh talks to Brandy Wine at Wigstock" },
      { id: "hfAdK2cO61E", title: "Late and Live: Leigh and Minty" },
      { id: "tqAOaNS1tqM", title: "Minty - Useless Man (1994 song, 2020 video)" },
      { id: "hwGq0U5X8jU", title: "The Legend of Leigh Bowery (Charles Atlas, 2002), trailer" },
      { id: "pvvAg-tFibs", title: "Taboo on Broadway, Boy George as Leigh (promo, 2003)" },
      { id: "nFw0Vy8F83Q", title: "Sue Tilley on Lucian Freud, Leigh and the portrait" },
      { id: "lDpht6SmeDc", title: "Tell Them I've Gone to Papua New Guinea, Fitzrovia Chapel (2022)" },
      { id: "wXBK5VNpHx4", title: "The Life and Death of Leigh Bowery" },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q1024044",
  },
  // Batch 2 of the daily In memoriam run (5 Nov 2026). Facts checked against Wikipedia; Wikidata ids from the sheet.
  "thierry-mugler": {
    born: "1948",
    died: "2022",
    diedLine: "Died 23 January 2022 in Vincennes, near Paris, aged 73",
    aka: "Manfred",
    story:
      "The Strasbourg ballet dancer turned couturier whose shows were theatre: power shoulders, chrome and corsets, and downtown faces like Dianne Brill and Connie Fleming on his runway.",
    timeline: [
      ["1948", "Born Manfred Thierry Mugler in Strasbourg"],
      ["1973", "First collection, Café de Paris"],
      ["1978", "Opens his first Paris boutique, on Place des Victoires"],
      ["1984", "Sells 4,000 seats for a fashion show at the Zénith"],
      ["1992", "Launches the perfume Angel, and designs a room at Peter Gatien's Club USA"],
      ["2002", "Leaves fashion and works with Cirque du Soleil on Zumanity, with Joey Arias"],
      ["2009", "Costumes for Beyoncé's I Am... tour"],
      ["2022", "Dies near Paris, aged 73"],
    ],
    liftedUp: ["Dianne Brill", "Connie Fleming", "Joey Arias"],
    rooms: ["Club USA", "Love Ball"],
    said: [
      { episode: "s01e01", who: "Dianne Brill", time: "00:27:56", quote: "I was sitting next to Mugler, and then Mugler started booking me for his shows. I was nine years one of the muses of his house." },
      { episode: "s04e04", who: "Zaldy", time: "00:39:30", quote: "He illustrated a drawing of me, in the vision that he wanted, with this outfit." },
      { episode: "s04e08", who: "Richie Rich", time: "00:22:21", quote: "From the top, the Mugler room, you went down to the bottom to the dance floor. And there was a giant slide." },
      { episode: "s01e10", who: "Joey Arias", time: "01:02:36", quote: "Mugler and myself were like ground zero of that show." },
      { episode: "s02e03", who: "James St. James", time: "00:43:44", quote: "Bernadette Peters running into Manfred Thierry Mugler. These people who would never meet otherwise, and they all got to experience what was happening up in Harlem." },
      { episode: "s02e05", who: "James St. James", time: "00:45:16", quote: "When people talk about fashion, they think Thierry Mugler, obviously a genius." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q862473",
  },
  "anita-sarko": {
    born: "1947",
    died: "2015",
    diedLine: "Died 18 October 2015, aged 68",
    story:
      "The DJ who would rather clear a dance floor than pander. From the Mudd Club to Danceteria and Palladium's Michael Todd Room, then a writer for Paper and Interview.",
    timeline: [
      ["1947", "Born, and grows up in Detroit"],
      ["1979", "Comes to New York from Atlanta and DJs at the Mudd Club"],
      ["1980s", "Teaches a young Johnny Dynell to DJ"],
      ["1983", "Spins at Danceteria"],
      ["1985", "The sound of Palladium's Michael Todd Room, for Steve Rubell"],
      ["1990s", "Writes for Paper, Interview and Playboy"],
      ["2015", "Dies in October, aged 68"],
    ],
    liftedUp: ["Johnny Dynell"],
    rooms: ["Mudd Club", "Danceteria", "Palladium"],
    // On film (Lisa, 13 Dec 2026: "combine 'xxx work' of people with a video box next to it, like we did with marlene. apply
    // to all"): work beside On film. Embeddable, checked with YouTube oEmbed 13 Dec 2026.
    videos: [
      { id: "iWa-hE8KeQk", title: "Haoui Montaug and Anita Sarko's No Entiendes at the Palladium" },
      { id: "VwQiUHQrth8", title: "Haoui Montaug, Anita Sarko and Kristi Rose" },
      { id: "Uhq5GqEdKwc", title: "Anita Sarko on being a DJ, a music management class" },
      { id: "AJ2-5e_N__U", title: "Anita Sarko farewell" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLIUir7TI8EDw",
    said: [
      { episode: "s01e02", who: "Michael Musto", time: "00:42:48", quote: "Anita, of course, was a legendary DJ as well as a writer. I loved her DJing because she wanted to elevate the crowd. She never pandered. She didn't care if they weren't dancing." },
      { episode: "s02e11", who: "Richard Boch", time: "00:35:46", quote: "No one could stop it like Anita. No one could clear a dance floor." },
      { episode: "s02e11", who: "James St. James", time: "00:36:29", quote: "At the Palladium she would play like 20 minutes of bird noises, then some Bach, then a speech from Martin Luther King, then James Brown. You never knew what you were getting." },
      { episode: "s02e11", who: "Richard Boch", time: "00:33:03", quote: "She would, as Anita liked to do, get in my face and wag a finger right in my face. She did it to me many times." },
      { episode: "s02e11", who: "James St. James", time: "00:37:22", quote: "Anita also mentored a very young Johnny Dynell. That's where he got his start." },
      { episode: "s06e07", who: "Sally Randall", time: "00:28:52", quote: "Anita Sarko was in a giant rocking chair, and she played God. You knew how fussy Anita was. She had to be something important." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q21997893",
  },
  "brooke-astor": {
    born: "1902",
    died: "2007",
    diedLine: "Died 13 August 2007 at home in Briarcliff Manor, New York, aged 105",
    story:
      "The queen bee of New York society, who gave the Astor fortune away to the city, from the Public Library to the Met, and made jokes about herself while she did it.",
    timeline: [
      ["1902", "Born Roberta Brooke Russell in Portsmouth, New Hampshire"],
      ["1953", "Marries Vincent Astor, her third husband"],
      ["1959", "Vincent dies, and she takes over the Vincent Astor Foundation"],
      ["1980", "Her memoir Footprints"],
      ["1997", "Closes the foundation after giving its money to New York"],
      ["1998", "Presidential Medal of Freedom"],
      ["2007", "Dies at home, aged 105"],
    ],
    liftedUp: [],
    rooms: ["Mortimer's", "Metropolitan Museum of Art"],
    // On film (Lisa, 13 Dec 2026: "combine 'xxx work' of people with a video box next to it, like we did with marlene. apply
    // to all"): work beside On film. Embeddable, checked with YouTube oEmbed 13 Dec 2026.
    videos: [
      { id: "GgtwdrfYwRg", title: "Brooke Astor: her life and jewels" },
      { id: "8JdUgZd8jHA", title: "The Last Mrs. Astor (Palm Beach Post)" },
      { id: "EdFjReKIH0U", title: "Mrs. Astor (Rancho Mirage Writers Festival)" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLEXIcg8ThNVY",
    said: [
      { episode: "s06e08", who: "James St. James", time: "00:22:46", quote: "When he died, he left her a hundred million and said, your job is to spread it around and be Glinda the Good Witch of New York City. Which she was." },
      { episode: "s06e08", who: "William Norwich", time: "00:22:05", quote: "The hierarchy, the beehive, has always existed, and there's always been the queen. And Mrs. Astor found herself at the top of it." },
      { episode: "s06e08", who: "William Norwich", time: "00:26:00", quote: "She never said call me Brooke. So I would say Mrs. Astor, Mrs. Astor." },
      { episode: "s01e02", who: "James St. James", time: "01:01:14", quote: "I got kicked out of Mortimer's, and Brooke Astor was there. She was my idol." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q437088",
  },
  "edie-sedgwick": {
    born: "1943",
    died: "1971",
    diedLine: "Died 16 November 1971 in Santa Barbara, California, aged 28",
    story:
      "Warhol's superstar of 1965, the Youthquaker in black tights and chandelier earrings. Years later she was the reason a teenage James St. James wanted to be an It Boy.",
    timeline: [
      ["1943", "Born in Santa Barbara, California"],
      ["1964", "Moves to New York"],
      ["1965", "Meets Andy Warhol in March and makes Poor Little Rich Girl, Kitchen and Beauty No. 2. Vogue calls her a Youthquaker"],
      ["1966", "Leaves the Factory"],
      ["1967", "Starts filming Ciao! Manhattan"],
      ["1971", "Marries Michael Post and dies in Santa Barbara, aged 28"],
      ["1982", "Jean Stein's book Edie comes out, James's holy grail"],
    ],
    liftedUp: [],
    rooms: ["The Factory", "Max's Kansas City"],
    // On film (Lisa, 13 Dec 2026: "combine 'xxx work' of people with a video box next to it, like we did with marlene. apply
    // to all"): work beside On film. Embeddable, checked with YouTube oEmbed 13 Dec 2026.
    videos: [
      { id: "OW69K9ZYtys", title: "Edie's Screen Test for Andy Warhol" },
      { id: "xe1qWteeEhk", title: "Edie Sedgwick interviewed" },
      { id: "Kd-I4vbz7ps", title: "Edie in the PBS American Masters Andy Warhol documentary" },
      { id: "ryLkY3bzSCg", title: "Ciao! Manhattan - trailer" },
      { id: "_ncizrSojkU", title: "Edie: Girl on Fire (2010)" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLT-6Tq-DYj80",
    workVideos: {
      "Ciao! Manhattan": "ryLkY3bzSCg",
      "Edie: An American Biography": "_ncizrSojkU",
    },
    said: [
      { episode: "s06e01", who: "James St. James", time: "00:03:44", quote: "I was obsessed with Edie Sedgwick. I was obsessed with the idea of It Girls. And I thought, well, why can't there be It Boys?" },
      { episode: "s01e03", who: "James St. James", time: "00:06:30", quote: "I was looking for someone to be Edie to my Andy." },
      { episode: "s01e03", who: "Lisa Edelstein", time: "00:00:06", quote: "I'm happy to be compared to Edie, because she was amazing." },
      { episode: "s01e10", who: "Joey Arias", time: "00:00:01", quote: "Ann looked at me and said, I should be Edie. Why don't we do the Andy and Edie show, based on Sonny and Cher?" },
      { episode: "s02e07", who: "Jenny Talia", time: "00:36:40", quote: "I think you called me like the modern-day Edie Sedgwick." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q232340",
  },
  "annie-flanders": {
    born: "1939",
    died: "2022",
    diedLine: "Died 10 March 2022 in Los Angeles, aged 82",
    story:
      "Started Details in 1982 with her own savings and made it the magazine of downtown nights, with Bill Cunningham's party pages and Stephen Saban's column. Before that she ran the style pages of the SoHo News.",
    timeline: [
      ["1939", "Born Marcia Weinraub in the Bronx"],
      ["1970s", "Runs the boutique Abracadabra, then the style pages of the SoHo News"],
      ["1982", "Launches Details with her own savings, 10,000 copies"],
      ["1980s", "Details covers the clubs every month, with Bill Cunningham, Stephen Saban and Michael Musto"],
      ["1988", "Sells Details to Advance, Condé Nast's owner, and leaves about two years later"],
      ["1989", "Helps Susanne Bartsch get the first Love Ball off the ground"],
      ["2022", "Dies in Los Angeles, aged 82"],
    ],
    liftedUp: ["Stephen Saban", "Michael Musto", "Michael Schmidt", "Bill Cunningham"],
    rooms: ["Details", "SoHo Weekly News", "Love Ball"],
    // On film (Lisa, 13 Dec 2026: "combine 'xxx work' of people with a video box next to it, like we did with marlene. apply
    // to all"): work beside On film. Embeddable, checked with YouTube oEmbed 13 Dec 2026.
    videos: [
      { id: "Bs3gsKkQfxI", title: "The rise and fall of Details magazine" },
    ],
    workVideos: {
      "Details": "Bs3gsKkQfxI",
    },
    said: [
      { episode: "s02e06", who: "Michael Schmidt", time: "00:08:47", quote: "The crowds part, and Annie saunters in, because Annie was the queen of us all, running Details Magazine." },
      { episode: "s02e06", who: "Michael Schmidt", time: "00:08:27", quote: "It was Annie Flanders. And she said, would you like to come inside? I was 19, 20, something like that. And she grabs me by the hand." },
      { episode: "s02e03", who: "Susanne Bartsch", time: "00:40:32", quote: "I called Annie Flanders. And I said, Annie, the fashion community hasn't done a thing about it. It's time we get up and do something. And I want to celebrate life." },
      { episode: "s01e02", who: "Michael Musto", time: "00:14:01", quote: "It was Annie Flanders' birthday, and we sang happy birthday to her. You see the picture in Details of Annie looking all glowing and happy." },
      { episode: "s06e03", who: "Chi Chi Valenti", time: "00:39:32", quote: "Because of Annie Flanders and the Condé Nast lawyers, I got to sue him over that one. So I got the last laugh." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q123511813",
  },
  "andre-angel-melendez": {
    born: "1971",
    died: "1996",
    diedLine: "Died 17 March 1996 in New York, aged 24",
    first: "Angel",
    story:
      "Came to New York from Colombia at eight and found a family in the clubs, where he became Angel, known for the white feathered wings he wore. He was killed at 24, and his brother Johnny kept asking until the city listened.",
    timeline: [
      ["1971", "Born in Colombia"],
      ["1979", "Moves to New York with his mother and brother, and learns English in one summer"],
      ["1990s", "Becomes Angel in the club kid scene at the Limelight, in his white feathered wings"],
      ["1996", "Killed in March, aged 24. Missing posters go up around the West Village"],
      ["1996", "His brother and father go to the press until the case is taken up"],
      ["2003", "Wilson Cruz plays him in Party Monster"],
    ],
    liftedUp: [],
    rooms: ["Limelight", "Club Kids"],
    // On film (Lisa, 29 Nov 2026: "angel can have a film box with party monster"): the two Party Monster films. Embeddable,
    // checked 29 Nov 2026.
    videos: [
      { id: "ZeNAT7leHnE", title: "Party Monster: The Shockumentary (1998) - trailer (WOW Presents)" },
      { id: "qV7MND4r0mY", title: "Party Monster (2003) - trailer" },
      { id: "-KkFVTX5fhs", title: "Party Monster: behind the scenes with James St. James and Fenton Bailey (WOW Presents)" },
    ],
    said: [
      { episode: "s06e03", who: "Johnny Dynell", time: "00:49:07", quote: "The one who was killed was one of our kids, you know, and he would come there." },
      { episode: "s01e02", who: "Michael Musto", time: "00:33:36", quote: "I asked around, I found out the buzz, and I put something about a missing person." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q4754838",
  },
  "sylvia-miles": {
    born: "1924",
    died: "2019",
    diedLine: "Died 12 June 2019 in New York, aged 94",
    story:
      "Twice nominated for an Oscar for a few minutes on screen, and so famous for going out that the joke was she'd go to the opening of an envelope. She took a young Michael Musto under her wing.",
    timeline: [
      ["1924", "Born in New York and grows up in Greenwich Village"],
      ["1969", "First Oscar nomination, for six minutes in Midnight Cowboy"],
      ["1972", "Stars in Warhol's Heat"],
      ["1973", "Throws a plate of food over the critic John Simon"],
      ["1975", "Second Oscar nomination, for Farewell, My Lovely"],
      ["1987", "Plays the estate agent in Wall Street"],
      ["2019", "Dies in New York, aged 94"],
    ],
    liftedUp: ["Michael Musto"],
    rooms: ["Studio 54", "Midnight Cowboy"],
    // On film (Lisa, 13 Dec 2026: "combine 'xxx work' of people with a video box next to it, like we did with marlene. apply
    // to all"): work beside On film. Embeddable, checked with YouTube oEmbed 13 Dec 2026.
    videos: [
      { id: "vS2IdfBkkj0", title: "Midnight Cowboy (1969) - trailer" },
      { id: "CqSZxCmxc5w", title: "Midnight Cowboy: controversy and acclaim (interviews)" },
      { id: "O_auMUZ0fxU", title: "Sylvia on Andy Warhol, Joe Dallesandro and Nico" },
      { id: "6WiIJQojm04", title: "Nelson Sullivan's friend, Sylvia Miles" },
      { id: "8qZw9CmdCdQ", title: "Wall Street (1987) - trailer" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLHlsZmQl1qak",
    workVideos: {
      "Wall Street": "8qZw9CmdCdQ",
    },
    said: [
      { episode: "s01e02", who: "Michael Musto", time: "00:09:07", quote: "Nobody worked a room like Sylvia, and she knew everyone. She introduced me to Bob Colacello. As a result, I started writing for Interview." },
      { episode: "s01e02", who: "Michael Musto", time: "00:48:57", quote: "She didn't like that he called her a gatecrasher in a review. She never crashed. She was invited to everything." },
      { episode: "s01e02", who: "James St. James", time: "00:48:09", quote: "Her whole life was about being in the press and going out. Put me in your movie, get me on your guest list." },
      { episode: "s01e02", who: "James St. James", time: "00:47:38", quote: "He said, I know, Sylvia, you didn't get the Oscar. And she said, all of that is gone. I just want to be happy again for one day." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q259434",
  },
  "vivienne-westwood": {
    born: "1941",
    died: "2022",
    diedLine: "Died 29 December 2022 in Clapham, London, aged 81",
    story:
      "Punk's designer. With Malcolm McLaren she dressed the Sex Pistols at 430 King's Road, then took pirates, buffalo girls and the mini-crini to the runways of London and Paris.",
    timeline: [
      ["1941", "Born in Hollingworth, Cheshire"],
      ["1971", "Opens Let It Rock at 430 King's Road with Malcolm McLaren"],
      ["1974", "The shop becomes SEX, then Seditionaries in 1976"],
      ["1981", "Pirate, her first catwalk collection"],
      ["1982", "Buffalo, also called Nostalgia of Mud"],
      ["1985", "The mini-crini"],
      ["2006", "Made a Dame"],
      ["2022", "Dies in London, aged 81"],
    ],
    liftedUp: ["Sex Pistols", "Nick Egan"],
    rooms: ["SEX", "Worlds End"],
    said: [
      { episode: "s05e01", who: "Nell Campbell", time: "00:14:38", quote: "While we were at the top of the King's Road at Sloane Square, Vivienne Westwood and Malcolm McLaren were down the road at World's End." },
      { episode: "s02e03", who: "James St. James", time: "00:37:56", quote: "I remember that Vivienne Westwood show. That was really spectacular. She had those little hoop mini skirts with the polka dots all over them. I loved those." },
      { episode: "s02e03", who: "Susanne Bartsch", time: "00:31:41", quote: "We ended up in the town square, in the snow, with the Vivienne Westwood heels." },
      { episode: "s05e04", who: "Nick Egan", time: "00:36:29", quote: "I would go with Vivienne. She kind of was an enigma of her own." },
      { episode: "s05e04", who: "Nick Egan", time: "00:36:49", quote: "She thought I should be the front person for the menswear of this collection. So she asked me to model, which I'd never done before." },
      { episode: "s04e04", who: "Zaldy", time: "00:39:20", quote: "I did these amazing shows, like incredible Mugler and Gaultier and Westwood." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q158067",
  },
  "haoui-montaug": {
    born: "1952",
    died: "1991",
    diedLine: "Died 7 June 1991 in New York, aged 39",
    // SEO fix 1 (Lisa, 21 Dec 2026, "All five top fixes"; search pages 24 Dec 2026: "haoui montaug" fell from 229 impressions
    // at position 5.3 (6-13 Dec) to 2 a week after the core update): a two-line answer first, then dated facts with one
    // outside source each. Interview Magazine oral history (Christopher Blackmon, 21 Aug 2024): his sister Carrie Goteiner
    // (East Flatbush, Boston University, England in the 70s, back on the Bowery in 1981), Daniel Minahan (Bonds), Ernie Glam
    // (May 1984), Cathy Underhill (I Don't Know), Eric Goode (Palladium door with Sally Randall), photo caption Oct 1986.
    // NYT obituary 12 Jun 1991 + NYT T Magazine 17 Apr 2018 + Billboard 30 May 1992 read through the Wikipedia article's
    // references (24 Dec 2026). Left out on purpose (care rules): how he died; the page keeps the date and his age.
    story:
      "Haoui Montaug (1952–1991) was the New York doorman everyone wanted to know, at Hurrah, the Mudd Club, Danceteria, Studio 54 and Palladium, and the host of No Entiendes, the roving cabaret that gave early stages to Madonna and the Beastie Boys. He died in June 1991, aged 39. He grew up in East Flatbush, studied early childhood education at Boston University, lived in England for a while in the 1970s and moved onto the Bowery in 1981. The cabaret began as a show called I Don't Know at the Peppermint Lounge, came back as No Entiendes at Danceteria, and later played the Palladium with the DJ Anita Sarko as his co-host. He wrote for Details, Paper and I.D., and when he died he was panel director of the New Music Seminar. On Night Fever, James St. James puts him at number one of the great door people, Trey Speegle remembers him as his first New York boyfriend, and Sally Randall as one of her closest friends.",
    timeline: [
      ["6 Mar 1952", "Born in East Flatbush, Brooklyn", undefined, "The New York Times, T Magazine, \"Those We Lost to the AIDS Epidemic\", 17 Apr 2018; Interview Magazine, 21 Aug 2024"],
      ["1970s", "Studies early childhood education at Boston University, then travels through Europe and lives in England for a while", undefined, "Interview Magazine, \"At Night Was When We Lived\", Christopher Blackmon, 21 Aug 2024 (his sister Carrie Goteiner)"],
      ["1981", "Back in New York, moves onto the Bowery and works the VIP door at Bonds International Casino in Times Square", undefined, "Interview Magazine, 21 Aug 2024 (Carrie Goteiner, Daniel Minahan)"],
      ["1980s", "On the door at Hurrah, the Mudd Club and Danceteria", undefined, "The New York Times, \"Haoui Montaug; Disco Doorman, 39\", 12 Jun 1991 (via Wikipedia)"],
      // Search pages, 21 Dec 2026 (Bing: three searches for his "No Entiendes" cabaret at positions 3-6).
      ["1980s", "Hosts I Don't Know at the Peppermint Lounge, the forerunner of No Entiendes", undefined, "Interview Magazine, 21 Aug 2024 (Cathy Underhill)"],
      ["1980s", "Relaunches the cabaret as No Entiendes at Danceteria", undefined, "Interview Magazine, 21 Aug 2024 (Cathy Underhill)"],
      ["18 Dec 1982", "Madonna sings Everybody live for the first time, at No Entiendes at Danceteria", undefined, "Wikipedia, Everybody (Madonna song), citing Katz and Kott (2018)"],
      ["May 1984", "Ernie Glam, just moved to New York, meets him at Danceteria", undefined, "Interview Magazine, 21 Aug 2024 (Ernie Glam)"],
      ["1985", "On the door of the new Palladium with Sally Randall", undefined, "Interview Magazine, 21 Aug 2024 (Eric Goode)"],
      ["Oct 1986", "No Entiendes at the Palladium, on stage with Anita Sarko", undefined, "Interview Magazine, 21 Aug 2024 (photo caption)"],
      ["1980s", "Turns up in the films Downtown 81, Krush Groove (1985) and Cookie (1989), and writes for Details, Paper and I.D.", undefined, "The New York Times, \"Haoui Montaug; Disco Doorman, 39\", 12 Jun 1991 (via Wikipedia)"],
      ["Late 1980s", "On the door at the Paradise Garage and the Tunnel", undefined, "Billboard, Thom Duffy, 30 May 1992 (via Wikipedia)"],
      ["7 Jun 1991", "Dies in New York, aged 39, panel director of the New Music Seminar", undefined, "The New York Times, \"Haoui Montaug; Disco Doorman, 39\", 12 Jun 1991 (via Wikipedia)"],
      ["1992", "The New Music Seminar starts the Haoui Montaug New Music Awards in his honour", undefined, "Billboard, Thom Duffy, 30 May 1992 (via Wikipedia)"],
    ],
    liftedUp: ["Madonna", "Beastie Boys", "Michael Schmidt"],
    rooms: ["Hurrah", "Mudd Club", "Danceteria", "No Entiendes", "Studio 54", "Palladium", "Paradise Garage", "Tunnel"],
    said: [
      { episode: "s04e07", who: "Trey Speegle", time: "00:06:56", context: "How to spell Haoui, if you wanted to get in", quote: "At a door, you would hear Howie, Howie, H-O-W-I-E. And if you ever spelled it that way, boy, you were out. It's H-A-O-U-I." },
      { episode: "s01e03", who: "Lisa Edelstein", time: "00:53:41", context: "Haoui and his chosen family took Lisa in", quote: "Haoui totally took me out." },
      { episode: "s01e03", who: "James St. James", time: "00:53:45", context: "James on who Haoui was", quote: "Haoui Montaug was a doorman at Studio 54, Palladium, Tunnel, Paradise Garage, Danceteria. He also was a writer for Paper and Details. And he really had like a chosen family around him." },
      { episode: "s02e06", who: "Michael Schmidt", time: "00:16:59", context: "How Michael got his start with Erickson Beamon", quote: "Haoui Montaug introduced me to Vicki Sarge and all these people, and they hired me." },
      { episode: "s06e01", who: "James St. James", time: "00:20:13", context: "James's dream dinner party", quote: "It would be Divine, Martha Graham, Andy Warhol, Philip Glass and Haoui Montaug. How did I even know who Haoui Montaug was?" },
      // Lisa, 27 Nov 2026 ("all" - fuller quotes for the top-searched pages), from the episode transcripts on her Mac.
      { episode: "s06e07", who: "Sally Randall", time: "00:12:52", context: "James asks Sally about working the Palladium door with Haoui", quote: "I adored it. As for working with him, he ended up becoming one of my closest friends. He was very inspirational too, and could be a real Jewish mother. He had his Jewish mother moments, especially when Jorge and I would come up with some ridiculous idea, like we come up with the celebrity cookbook, and how he just laughed and he was like, seriously, do you know how to do it?" },
      { episode: "s06e06", who: "Lincoln Palsgrove IV", time: "00:15:20", context: "James asks Lincoln if Haoui eased his way into clubs like Palladium", quote: "For sure, for sure. I think once Haoui recognized that I was friends with Jennifer, that made it a shoo-in." },
      // Search pages, 24 Dec 2026 (SEO fix 1: more of the guests' own time-coded words), from the episode transcripts.
      // S4E7 00:07:55 is Trey answering (the transcript labels the turn Randy, as at 00:06:56).
      { episode: "s06e06", who: "Lincoln Palsgrove IV", time: "00:02:37", context: "James names Haoui number one on his list of the greatest door people", quote: "Palladium. He was scary, but he was fabulous." },
      { episode: "s04e07", who: "Trey Speegle", time: "00:07:55", context: "Randy asks how Trey met his first New York boyfriend", quote: "He was like a super charming person. He was such a charming, interesting person." },
      { episode: "s06e07", who: "Sally Randall", time: "00:27:34", context: "Who played whom in Sally's Jesus Christ Superstar", quote: "Well, Haoui was Pontius Pilate. Michael was Simon Zealotes. Dean Johnson was Herod." },
    ],
    // "On film" (daily search pages, 28 Nov 2026).
    videos: [
      { id: "iWa-hE8KeQk", title: "Haoui Montaug and Anita Sarko's No Entiendes at the Palladium (Nelson Sullivan's tape)" },
      { id: "yNcEggr_xwc", title: "No Entiendes, 14 January 1987, with Haoui Montaug and Anita Sarko" },
      { id: "UAubqBL1i18", title: "Haoui talks about Anita" },
      { id: "ag_mK2uqERw", title: "No Entiendes on The Bad Music Video Show: Haoui's introduction" },
      { id: "ZtY2rV6yWZc", title: "Madonna sings Everybody at Haoui Montaug's No Entiendes, 1982" },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q14946791",
  },
  "john-sex": {
    born: "1956",
    died: "1990",
    diedLine: "Died 24 October 1990, of AIDS-related illness, aged 34",
    aka: "John McLoughlin",
    story:
      "A Las Vegas lounge act gone downtown, with blond hair standing straight up. He left painting at the School of Visual Arts for the stage, and was a star of Club 57 and the Pyramid.",
    timeline: [
      ["1956", "Born John McLoughlin on Long Island"],
      ["1970s", "Starts performing in New York"],
      ["1980s", "At the School of Visual Arts with Keith Haring and Kenny Scharf, then gives up painting for the stage"],
      ["1981", "Word art in Beyond Words at the Mudd Club and New York/New Wave at P.S. 1"],
      ["1984", "Cameo in The Cars' Hello Again video"],
      ["1988", "Sings Hustle with My Muscle in Mondo New York"],
      ["1989", "Last show, at Club Mars"],
      ["1990", "Dies of AIDS-related illness, aged 34"],
    ],
    liftedUp: [],
    rooms: ["Club 57", "Pyramid Club", "Mudd Club", "Palladium", "Mondo New York"],
    // On film (Lisa, 13 Dec 2026: "combine 'xxx work' of people with a video box next to it, like we did with marlene. apply
    // to all"): work beside On film. Embeddable, checked with YouTube oEmbed 13 Dec 2026.
    videos: [
      { id: "EZUKkaNsBLI", title: "The amazing John Sex, interviewed in 1986" },
      { id: "Yw0wBPnjpp8", title: "Hustle with My Muscle (1986)" },
      { id: "3BEEA2-LSkQ", title: "Rock Your Body" },
      { id: "KXpJ0bM5zbM", title: "The Cars - Hello Again (John Sex in the video)" },
      { id: "WBgFK83tysU", title: "Mondo New York - trailer" },
      { id: "e4zDaWVtdnk", title: "Kestutis Nakas, John Sex and Wendy Wild" },
      { id: "N4b5fY2-bpU", title: "John Sex, a profile" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLFNgq_nY7KXo",
    workVideos: {
      "John Sex – 'Hustle with My Muscle'": "Yw0wBPnjpp8",
      "John Sex – 'Rock Your Body'": "3BEEA2-LSkQ",
      "The Cars – 'Hello Again' video": "KXpJ0bM5zbM",
      "Mondo New York": "WBgFK83tysU",
    },
    said: [
      { episode: "s04e07", who: "James St. James", time: "00:40:51", quote: "There needs to be a John Sex retrospective or documentary, because he was the king of downtown with that hair, and he was such a nice, friendly, fun guy." },
      { episode: "s04e07", who: "Trey Speegle", time: "00:40:32", quote: "John was really fun and really funny." },
      { episode: "s04e07", who: "Trey Speegle", time: "00:16:14", quote: "One of my Polaroids of John Sex ran in Vanity Fair." },
      { episode: "s01e02", who: "Michael Musto", time: "00:58:35", quote: "The Barnum and Bailey unicorn posing with John Sex, a Las Vegas lounge singer parodist who had like a unicorn hairdo. That was the photo of the century." },
      { episode: "s01e07", who: "Rudolf Piper", time: "01:05:14", quote: "I always wanted to do a party for Liberace. And finally John Sex made the introduction, and we talked Liberace into going to this party at the Palladium." },
      { episode: "s04e10", who: "Ann Magnuson", time: "00:48:55", quote: "John Sex and Wendy Wild performed a lot at the Pyramid." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q6257352",
  },
  // Lisa, 10 Dec 2026 ("merge it with the in memoriam baseline, keep the items which are currently on its page"): his A–Z
  // page (work box, episodes, Connections, polaroid) becomes an In memoriam page. Facts: Wikipedia (born 2 April 1956 in
  // Chicago, died 12 August 1992 in New York, AIDS-related illness; Kansas City Art Institute; Phyllis Kind Gallery;
  // Art Against AIDS PSA 1987; Pickle Surprise + Strawberry Shortcut 1989; Love Shack bartender; Listen to This 1992 with
  // David Wojnarowicz, at MoMA's Club 57 show 2017-18) and Visual AIDS (Artists Space 1980, SoHo studio, the Pyramid
  // crowd). Quotes: S4E7 transcript (speakers redone 4 Dec 2026) and the S5E8 transcript.
  "tom-rubnitz": {
    born: "1956",
    died: "1992",
    diedLine: "Died 12 August 1992 in New York, of an AIDS-related illness, aged 36",
    story:
      "A video artist from Chicago who filmed the East Village queer scene of the 1980s in short, wild videos shaped like cooking shows, music videos and kids' TV, with Ann Magnuson, RuPaul, Lady Bunny, Hapi Phace and John Sex. Pickle Surprise is the one most people know today.",
    timeline: [
      ["1956", "Born Thomas Block Rubnitz on 2 April in Chicago"],
      ["1970s", "Studies art at the Kansas City Art Institute"],
      ["1980", "In a three-person show at Artists Space in New York"],
      ["1980s", "Works at the Phyllis Kind Gallery in SoHo and keeps a studio there"],
      ["1984", "Made for TV, with Ann Magnuson playing every character on the dial"],
      ["1980s", "Films John Sex's videos, Hustle with My Muscle among them, as April Palmieri tells it"],
      ["1987", "A public service announcement with The B-52's for Art Against AIDS, the Sgt. Pepper cover as a living picture"],
      ["1989", "Strawberry Shortcut and Pickle Surprise, his spoof cooking shows"],
      ["1989", "The bartender in The B-52's Love Shack video"],
      ["1992", "Works on Listen to This with David Wojnarowicz; dies of an AIDS-related illness on 12 August, aged 36, before it is finished"],
      ["2017", "Made for TV plays on a loop at MoMA's Club 57 show, as Trey Speegle tells it; Listen to This is shown there too"],
    ],
    liftedUp: [],
    rooms: ["Pyramid Club", "Club 57"],
    also: { heading: "In his videos", names: ["Ann Magnuson", "John Sex", "RuPaul", "Lady Bunny", "Hapi Phace", "The B-52's"] },
    said: [
      { episode: "s04e07", who: "Trey Speegle", time: "00:42:51", context: "Randy asks Trey to tell people who Tom was", quote: "He was a videographer and he made quite a famous documentary-style TV show called Made for TV with Ann Magnuson, where she performs as all of these different characters. When they did the Club 57 show at MoMA, they had it on a loop." },
      { episode: "s04e07", who: "James St. James", time: "00:43:12", context: "James on the videos people know him for now", quote: "Also very famous for the Strawberry Shortcut and the Pickle Surprise, which is what most people today know." },
      { episode: "s05e08", who: "April Palmieri", time: "00:32:26", context: "James asks April if she was in the John Sex videos Tom made, like Hustle with My Muscle", quote: "Yes, I was in a lot of those videos, not exclusively, because he would mix it up and it was really fun. He did different mixes and did some with me." },
      { episode: "s04e07", who: "Trey Speegle", time: "00:42:35", context: "Trey on Tom, and the friends AIDS took", quote: "Tom and I dated for a little while. The sad thing about having these conversations is John died of AIDS and Tom died of AIDS, and so many of these..." },
      { episode: "s05e08", who: "April Palmieri", time: "00:32:32", context: "On tour with John Sex, the last time April saw Tom", quote: "We played in Chicago, we visited Tom at home, but he wasn't well. Tom was not well at all at that point. His father was a doctor and they had this really amazing house on the shore. We walked down to the beach, it was really neat." },
    ],
    // On film: the four videos his Jukebox picks already play (S4E7 / S5E8 episode-videos).
    videos: [
      { id: "VUIN33WzEq8", title: "Pickle Surprise (1989)" },
      { id: "awIwWCHK5n8", title: "Strawberry Shortcut (1989)" },
      { id: "uutggCGatMQ", title: "Made for TV, with Ann Magnuson (1984)" },
      { id: "P-S-JsJFKKk", title: "Listen to This (1992), from the David Wojnarowicz Foundation" },
    ],
  },
  // In memoriam round 2, batch 1 (12 Dec 2026, Lisa 12 Dec: "check all other in memorian pages if this change can be applied.
  // Then setup a daily batch flow"). A–Z pages turned into In memoriam pages, keeping what was on them. Facts: Wikipedia, read
  // 12 Dec 2026. Quotes: the episode transcripts, max 2 per person.
  "david-bowie": {
    born: "1947",
    died: "2016",
    diedLine: "Died 10 January 2016 in New York, of cancer, aged 69",
    first: "Bowie",
    story:
      "The London singer who turned himself into Ziggy Stardust and a dozen other characters, and took the Pork cast, Cherry Vanilla, Jayne County and Leee Black Childers along for the ride. He met Klaus Nomi and Joey Arias in New York and put them on Saturday Night Live with him, and he made New York his home for his last twenty years.",
    timeline: [
      ["1947", "Born David Robert Jones on 8 January in Brixton, London"],
      ["1969", "Space Oddity, his first hit"],
      ["1971", "Sees Andy Warhol's play Pork in London with Angie, more than once, as Jayne County tells it; the Pork cast come to his Country Club gig"],
      ["1972", "Ziggy Stardust; Cherry Vanilla does his publicity at MainMan"],
      ["1972", "Walks into Max's Kansas City with orange hair and a baby-blue suit, as Bebe Buell tells it"],
      ["1976", "Moves to Berlin; Low and \"Heroes\" follow"],
      ["1979", "Sings on Saturday Night Live with Klaus Nomi and Joey Arias"],
      ["1983", "Let's Dance, his biggest record"],
      ["1990s", "Moves to New York with Iman"],
      ["2016", "Blackstar comes out on his 69th birthday; dies two days later in New York, on 10 January"],
    ],
    liftedUp: ["Klaus Nomi", "Joey Arias", "Cherry Vanilla", "Jayne County", "Daphne Guinness"],
    rooms: ["Max's Kansas City", "Mudd Club", "Country Club", "El Sombrero"],
    also: { heading: "Around him", names: ["Angie Bowie", "Leee Black Childers", "Tony Zanetta", "Tony DeFries", "Iggy Pop", "Tony Visconti", "Gail Ann Dorsey"] },
    said: [
      { episode: "s04e03", who: "Bebe Buell", time: "00:23:14", context: "James asks about the first time Bebe saw David and Angie at Max's", quote: "He had never appeared with bright orange hair and a baby blue suit. So he sort of came in that night with a new look that nobody had seen yet. His Ziggy Stardust look, I guess you'd call that. That was a night when everybody was there, but nobody knew he was coming. He came in with Leee Childers." },
      { episode: "s01e10", who: "Joey Arias", time: "00:22:50", context: "Joey and Klaus Nomi finally get past the bodyguards to David", quote: "Klaus and I went right there, tapped David on the shoulder, and David turned around. He goes, I just got back from Berlin, everyone's talking about you. I'm dying to meet you. He got this eyeliner from the girl, and on a piece of toilet paper wrote his name and a phone number. He said, call me tomorrow." },
      { episode: "s01e10", who: "Joey Arias", time: "00:24:20", context: "The first day of rehearsals for Saturday Night Live", quote: "We sat for that first day for like four hours in a little tiny room, our faces this close. David told about his life, Klaus talked about his life, I talked about my life, and David was all ears." },
      { episode: "s03e05", who: "Cherry Vanilla", time: "00:54:05", context: "Cherry on doing David's publicity at MainMan", quote: "I found this gem called David Bowie. And I found him, along with my friends doing Pork, before a lot of people in America had found him, before a lot of people anywhere had found him." },
      { episode: "s02e02", who: "Jayne County", time: "00:28:34", context: "Fenton asks if Bowie first met the Warhol crowd through Pork", quote: "David and Angie came to see Pork, and they came more than one time. They came quite a few times to see Pork and would come and hang out backstage. And then we got to know them pretty well. And we used to go to the Sombrero with them, to hang out and to dance and carry on." },
      { episode: "s04e01", who: "Daphne Guinness", time: "00:11:14", context: "Daphne on making her record", quote: "David was extremely generous. Gail Ann Dorsey, who was his bass player, he made that whole thing happen. I wouldn't have this music if it wasn't for David." },
    ],
    videos: [
      { id: "oOKWF3IHu0I", title: "Starman, live on Top of the Pops (1972)" },
      { id: "_ZtHxP4EMV0", title: "An interview from 1973" },
      { id: "iYYRH4apXDo", title: "Space Oddity (1969)" },
      { id: "lXgkuM2NhYI", title: "\"Heroes\" (1977)" },
      { id: "HyMm4rJemtI", title: "Ashes to Ashes (1980), with Steve Strange and the Blitz Kids" },
    ],
    workVideos: {
      "David Bowie – 'Space Oddity'": "iYYRH4apXDo",
      "David Bowie – 'Heroes'": "lXgkuM2NhYI",
      "David Bowie – 'Ashes to Ashes'": "HyMm4rJemtI",
    },
  },
  "leee-black-childers": {
    born: "1945",
    died: "2014",
    diedLine: "Died 6 April 2014 in Los Angeles, aged 68",
    first: "Leee",
    story:
      "The Kentucky boy who became the Factory crowd's photographer and the stage manager of Andy Warhol's play Pork, then worked for Bowie's company MainMan and managed Johnny Thunders and the Heartbreakers in London. His door was always open, Jayne County says, to anyone who needed a bed.",
    timeline: [
      ["1945", "Born on 24 July in Louisville, Kentucky"],
      ["Late 1960s", "In New York, photographing Jackie Curtis, Candy Darling, Holly Woodlawn and the Factory crowd"],
      ["1971", "Stage manager of Andy Warhol's play Pork in London, with Jayne County and Cherry Vanilla; they see David Bowie at the Country Club"],
      ["1972", "Joins David Bowie's company MainMan and photographs the Ziggy Stardust tour"],
      ["1976", "Moves to London to manage Johnny Thunders and the Heartbreakers, and calls Cherry Vanilla over: \"it's history\""],
      ["2012", "His photo book Drag Queens, Rent Boys, Pick Pockets, Junkies, Rockstars and Punks"],
      ["2014", "Dies in Los Angeles on 6 April, aged 68"],
    ],
    liftedUp: ["Jayne County", "Cherry Vanilla"],
    rooms: ["Max's Kansas City", "Pork", "Country Club"],
    also: { heading: "In his pictures", names: ["David Bowie", "Iggy Pop", "Jackie Curtis", "Andy Warhol", "Johnny Thunders and the Heartbreakers"] },
    said: [
      { episode: "s02e02", who: "Jayne County", time: "00:17:41", context: "Jackie Curtis needs a place to stay", quote: "Leee was the kind of person that, if he needed a place to stay, it wouldn't matter if there were 30 people staying there already. He would just open his arms and say, yes, of course, come and stay." },
      { episode: "s02e02", who: "Jayne County", time: "00:38:41", context: "James asks how Jayne got to know Andy Warhol", quote: "I got to know him through Leee basically. Leee was a great photographer and he was always taking pictures and going up the Factory and showing Andy the photographs. He took a lot of pictures of Jackie and Candy and Holly and people like that." },
      { episode: "s03e05", who: "Cherry Vanilla", time: "00:46:47", context: "In London for Pork, Leee and Cherry see a poster for David Bowie", quote: "Leee had heard of him, I never had. Leee already knew and was curious about him. When we saw this poster, we said, we have to go see this guy. He's so interesting, he's so beautiful." },
      { episode: "s03e05", who: "Cherry Vanilla", time: "01:08:33", context: "Why Cherry left New York for London", quote: "Leee Childers was already over there managing the Heartbreakers, and he kept calling me and saying, you gotta get over here, this is a scene, it's happening, it's history." },
      { episode: "s04e03", who: "Bebe Buell", time: "00:23:14", context: "The night Bowie first came to Max's as Ziggy", quote: "That was a night when everybody was there, but nobody knew he was coming. He came in with Leee Childers." },
    ],
    videos: [
      { id: "Dcg1LRLdj9g", title: "The Vinyl Factory presents Leee Black Childers" },
      { id: "RV-cXCpFkp4", title: "Punk rock in the 1970s, as Leee tells it (Paul Tschinkel)" },
      { id: "y39juQaCizw", title: "Leee and Angela Bowie on Videowave (1994)" },
      { id: "z7z0olymCsI", title: "Leee on Jackie Curtis's grandmother Slugger Ann (Craig Highberger)" },
    ],
  },
  "salvador-dali": {
    born: "1904",
    died: "1989",
    diedLine: "Died 23 January 1989 in Figueres, Spain, aged 84",
    first: "Dalí",
    story:
      "The Spanish surrealist of the melting clocks and the waxed moustache, who spent his winters at the St. Regis in New York with his wife Gala and held court there over tea and at dinners at the Plaza. Bebe Buell, Joey Arias, Daphne Guinness and Christopher Makos all sat at his table.",
    timeline: [
      ["1904", "Born on 11 May in Figueres, Catalonia"],
      ["1929", "Joins the surrealists in Paris and meets Gala"],
      ["1931", "The Persistence of Memory, the melting clocks"],
      ["1934", "Marries Gala; his first trip to New York"],
      ["1940s", "Begins his New York winters at the St. Regis, a habit that lasts decades"],
      ["1965", "Meets Amanda Lear, his muse for the next fifteen years"],
      ["1970s", "Tea with Bebe Buell at the St. Regis, with Truman Capote and Amanda Lear, as Bebe tells it"],
      ["1974", "Opens his Theatre-Museum in Figueres"],
      ["1982", "Gala dies"],
      ["1989", "Dies in Figueres on 23 January, aged 84"],
    ],
    liftedUp: [],
    rooms: ["St. Regis New York", "Plaza Hotel"],
    also: { heading: "At his table", names: ["Gala Dalí", "Amanda Lear", "Truman Capote", "Bebe Buell", "Joey Arias"] },
    said: [
      { episode: "s04e03", who: "Bebe Buell", time: "00:17:07", context: "James asks Bebe about meeting Salvador Dalí", quote: "It was at the St. Regis magazine stand. I was in there perusing, and he was in there. Salvador. He was also perusing the magazines. We kept looking at each other. And then finally he came over to me and asked me if I wanted to join him for tea. A girl should never accept an invitation from a stranger, but I knew exactly who he was. I said yes." },
      { episode: "s04e03", who: "Bebe Buell", time: "00:19:40", context: "What Dalí was like up close", quote: "His moustache was very oily. In that shape, yes, the walrus. But he smelled delicious. He wore nice cologne. He was just enchanting. You can't take your eyes off somebody like him." },
      { episode: "s04e01", who: "Daphne Guinness", time: "00:17:42", context: "Daphne's childhood summers near Dalí in Spain", quote: "I do remember Dalí because he was so nice to me as a young child. When I was crying about my mother cooking snails, he said, well, you've got to save the snails. So I had lots of societies to save lots of different molluscs." },
      { episode: "s05e06", who: "Christopher Makos", time: "00:31:02", context: "Makos on drag as surrealism", quote: "Salvador Dalí used to host these dinners at the Plaza Hotel, and there was always the most exquisite drag queen. Dalí, who was a surrealist at heart, used to have these beautiful creatures sitting there always. For me, there is nothing more surreal than a drag queen." },
      { episode: "s01e10", who: "Joey Arias", time: "00:34:39", context: "Joey's New York years", quote: "And then I've had dinner with Dalí and Gala." },
    ],
    videos: [
      { id: "-qyuJI-_LAs", title: "An interview on art and dreams (1965)" },
      { id: "iXT2E9Ccc8A", title: "On What's My Line?" },
      { id: "A3FAy0teMNo", title: "On The Dick Cavett Show" },
      { id: "MwNpYVcEC7o", title: "A Soft Self-Portrait (1969)" },
      { id: "JyPe1Jahyfo", title: "His dream sequence for Hitchcock's Spellbound (1945)" },
      { id: "F1eLeIocAcU", title: "Dreams of Dalí, a 360° video (The Dalí Museum)" },
    ],
    workVideos: {
      "Spellbound": "JyPe1Jahyfo",
    },
  },
  "federico-fellini": {
    born: "1920",
    died: "1993",
    diedLine: "Died 31 October 1993 in Rome, aged 73",
    first: "Fellini",
    story:
      "The Italian director of La Dolce Vita and 8½, famous for filling his films with faces nobody else would cast. When he came to New York in 1986 for Ginger and Fred, the whole downtown crowd dressed up for him, walked a pink carpet up Fifth Avenue and hoped to be asked to Rome.",
    timeline: [
      ["1920", "Born on 20 January in Rimini, Italy"],
      ["1943", "Marries the actress Giulietta Masina"],
      ["1954", "La Strada, with Masina; it wins the first Oscar for a foreign-language film"],
      ["1960", "La Dolce Vita"],
      ["1963", "8½"],
      ["1986", "Ginger and Fred opens in New York: a screening at the Museum of Modern Art, a pink carpet up Fifth Avenue and a party at Trump Tower, with Tish (Brian Belovitch) asked to Rome"],
      ["1980s", "Area throws a Fellini party, as Eric Goode remembers it"],
      ["1993", "An honorary Oscar in March; dies in Rome on 31 October, aged 73"],
    ],
    liftedUp: [],
    rooms: ["Museum of Modern Art", "Trump Tower", "Area"],
    also: { heading: "On the pink carpet", names: ["Giulietta Masina", "Dinah Prince", "Dianne Brill", "John Sex", "Patrick McMullan", "Annie Flanders"] },
    said: [
      { episode: "s02e10", who: "Brian Belovitch", time: "00:02:58", context: "The night of the Ginger and Fred premiere, 1986", quote: "All of his movies had people like us in them. He was famous for just casting freaks. And this was our chance to be part of the Fellini story, if we could just get to him. If we could just have five minutes alone with him, we could become Fellini stars." },
      { episode: "s02e10", who: "Brian Belovitch", time: "00:04:43", context: "Dinah Prince takes Tish to meet him at the after-party", quote: "He's sitting there with Giulietta, by his side. And everything started to feel like it was in slow motion. And he stands up and he looks me up and down, and he says, amore, come to Rome. I'm going to Rome. I'm going to be a Fellini star. It's happening. And then it didn't." },
      { episode: "s02e10", who: "James St. James", time: "00:05:44", context: "Walking out of the Museum of Modern Art", quote: "There was a pink carpet going down 53rd Street that we all walked with Fellini. Every single one of us was done to the T because we all wanted to be in a Fellini movie. And then they had roped off Fifth Avenue, and there was a pink carpet walking us up Fifth Avenue, with the paparazzi going bananas." },
      { episode: "s03e06", who: "Eric Goode", time: "00:29:35", context: "Area's theme parties", quote: "We had a Fellini party that I remember more than the Malcolm McLaren party." },
    ],
    videos: [
      { id: "K1NmsEUqf0I", title: "Federico Fellini: Don't interrupt an emotion" },
      { id: "CucHyXsxCU8", title: "La Strada (1954), trailer" },
      { id: "OO6EmDhi2X0", title: "Nights of Cabiria (1957), trailer" },
      { id: "BtG9ZM-ZHnY", title: "Amarcord (1973), trailer" },
    ],
    workVideos: {
      "La Strada": "CucHyXsxCU8",
      "Nights of Cabiria": "OO6EmDhi2X0",
      "Amarcord": "BtG9ZM-ZHnY",
    },
  },
  liberace: {
    born: "1919",
    died: "1987",
    diedLine: "Died 4 February 1987 in Palm Springs, California, of an AIDS-related illness, aged 67",
    story:
      "Mr. Showmanship: the pianist with the candelabra, the rings and the furs, who sold out Radio City Music Hall in his last years. Rudolf Piper threw him a party at Palladium with white grand pianos, and John Sex, James says, would have been the next Liberace.",
    timeline: [
      ["1919", "Born Władziu Valentino Liberace on 16 May in West Allis, Wisconsin"],
      ["1930s", "Starts out as a young classical pianist in Wisconsin, then turns to pop and show tunes"],
      ["1952", "The Liberace Show on television, the candelabra on the piano"],
      ["1950s", "The highest-paid entertainer in the world, in Las Vegas and on TV"],
      ["1984", "The first of his record-breaking runs at Radio City Music Hall"],
      ["1980s", "John Sex meets him at Radio City, as James tells it; Rudolf Piper throws him a party at Palladium, with white pianos all over the club"],
      ["1986", "His last shows, at Radio City in November"],
      ["1987", "Dies in Palm Springs on 4 February, aged 67"],
    ],
    liftedUp: [],
    rooms: ["Radio City Music Hall", "Palladium"],
    also: { heading: "Around him", names: ["John Sex", "Rudolf Piper"] },
    said: [
      { episode: "s01e07", who: "Rudolf Piper", time: "01:05:14", context: "Rudolf on his parties at Palladium", quote: "I always wanted to do a party for Liberace. And finally, through John Sex, we talked Liberace into going to this party at the Palladium on a Sunday night. We rented some eight or ten white pianos, with the pianists dressed in white tuxes, playing all over the club. And only two thousand people came. I expected like ten thousand. Would you not go to a Liberace party?" },
      { episode: "s05e08", who: "James St. James", time: "00:04:48", context: "James on the pictures he thinks of when he thinks of John Sex", quote: "It was John meeting Liberace, when Liberace was at Radio City. And they both had their hands up with their rings, everything." },
      { episode: "s05e08", who: "Randy Barbato", time: "00:05:19", context: "Randy chimes in", quote: "I do have to chime in about the Liberace, because I remember those Liberace Radio City Music Hall sold-out shows." },
      { episode: "s05e08", who: "James St. James", time: "00:06:14", context: "If John Sex were still here", quote: "I'd like to think that if John was still around, he would be the Liberace, he would be doing the candelabras and he'd have the salt and pepper hair, sky high of course." },
    ],
    videos: [
      { id: "laiML0Evfzk", title: "Liberace on his love for soap operas, The Tonight Show" },
      { id: "0tlafm4lxC4", title: "The Liberace Show, opening (1952)" },
      { id: "q9nO9Ro_kd4", title: "Boogie Woogie on his show (1969)" },
      { id: "dioRwB4RvrQ", title: "His stage entrance (1981)" },
    ],
    workVideos: {
      "The Liberace Show": "0tlafm4lxC4",
    },
  },
  "michael-jackson": {
    born: "1958",
    died: "2009",
    diedLine: "Died 25 June 2009 in Los Angeles, aged 50",
    story:
      "The boy from the Jackson 5 who became the King of Pop with Off the Wall, Thriller and Bad. Man Parrish met him after a show and was asked to remix Speed Demon; Zaldy designed the clothes for This Is It, the tour he was rehearsing when he died, and still designs for his shows today.",
    timeline: [
      ["1958", "Born on 29 August in Gary, Indiana"],
      ["1969", "The Jackson 5 sign to Motown"],
      ["1977", "Plays the Scarecrow in The Wiz, filmed in New York; meets Quincy Jones on set"],
      ["1979", "Off the Wall"],
      ["1982", "Thriller, the best-selling album of all time"],
      ["1987", "Bad; Man Parrish makes a remix of Speed Demon for him, as Man Parrish tells it"],
      ["2009", "Rehearses This Is It in Los Angeles, in clothes by Zaldy; dies on 25 June, aged 50"],
    ],
    liftedUp: ["Zaldy"],
    rooms: [],
    also: { heading: "Around him", names: ["Quincy Jones", "Zaldy", "Man Parrish"] },
    said: [
      { episode: "s04e04", who: "Zaldy", time: "00:55:55", context: "James asks about Michael as a person", quote: "They led me to the green room, and he kind of turned and then looked at me, looked down at my shoes, and was like, I love the shoes already. Because I was wearing these amazing gold-studded Comme des Garçons shoes. That was it, that was the opening. And when he's looking right into you, his eyes are so soulful and calming." },
      { episode: "s04e04", who: "Zaldy", time: "00:53:15", context: "Designing for Michael's shows after he passed", quote: "He really is the guiding light, because nothing makes sense unless I think, he would be so into this if he was alive right now. This would be that extension of his studded straps that he loves so much." },
      { episode: "s03e04", who: "Man Parrish", time: "00:53:40", context: "Michael's bodyguards bring Man Parrish down to meet him after a show", quote: "He said, would you like to do a remix? I'm doing a new album. He wanted to change his sound and he was experimenting with electro and hip hop. He said, I have a new album and a track on it called Speed Demon. Would you like to do it? And I said, yes." },
      { episode: "s03e04", who: "Man Parrish", time: "00:54:10", context: "What happened next", quote: "I thought, this is never going to happen. About two weeks later, I got a call from Quincy Jones, and they sent the tracks over." },
    ],
    videos: [
      { id: "GySTdFb4K-w", title: "A look inside the This Is It costumes" },
      { id: "5X-Mrc2l1d0", title: "Rock with You (1979)" },
      { id: "Zi_XLOBDo_Y", title: "Billie Jean (1983)" },
      { id: "sOnqjkJTMaA", title: "Thriller (1983)" },
    ],
    workVideos: {
      "Michael Jackson – 'Rock with You'": "5X-Mrc2l1d0",
      "Michael Jackson – 'Billie Jean'": "Zi_XLOBDo_Y",
      "Michael Jackson – 'Thriller'": "sOnqjkJTMaA",
    },
  },
  // Donna Summer (Lisa, 19 Dec 2026: "that page looks totally scrambled ... afterparty related context aka the episodes, quotes
  // in the top"). Facts from Wikipedia (Donna Summer, Love to Love You Baby, I Feel Love, Last Dance, Thank God It's Friday,
  // Hot Stuff, No More Tears (Enough Is Enough), She Works Hard for the Money). Quotes from the S02E09, S03E02, S03E08 and
  // S05E02 transcripts; Jodie Harsh's line is cleaned up from a garbled transcript turn (the S05E02 row names Donna Summer).
  "donna-summer": {
    born: "1948",
    died: "2012",
    diedLine: "Died 17 May 2012 at home in Naples, Florida, of lung cancer, aged 63",
    story:
      "The disco queen from Boston. She went to Munich to sing in Hair, made Love to Love You Baby and I Feel Love there with Giorgio Moroder and Pete Bellotte, and sang Paul Jabara's Last Dance in Thank God It's Friday. Her records played at Studio 54, the Paradise Garage, Danceteria and the Pyramid Club.",
    timeline: [
      ["1948", "Born Donna Gaines on 31 December in Boston"],
      ["1968", "Moves to Munich to play Sheila in the German production of Hair"],
      ["1975", "Love to Love You Baby, made with Giorgio Moroder and Pete Bellotte"],
      ["1977", "I Feel Love"],
      ["1978", "Her first film, Thank God It's Friday, where she sings Paul Jabara's Last Dance; it wins the Oscar"],
      ["1979", "Hot Stuff, Bad Girls, and No More Tears (Enough Is Enough) with Barbra Streisand"],
      ["Late 1970s", "Linda Simpson and her high-school friends in St. Paul bond over her records"],
      ["1980s", "RuPaul's first lady drag in Atlanta is a Donna Summer white flowing dress, as Larry Tee tells it"],
      ["1983", "She Works Hard for the Money"],
      ["2012", "Dies on 17 May in Naples, Florida, aged 63"],
    ],
    liftedUp: [],
    rooms: [],
    also: { heading: "Around her", names: ["Giorgio Moroder", "Barbra Streisand", "RuPaul", "Weather Girls", "Diana Ross", "Cher"] },
    said: [
      { episode: "s02e09", who: "Linda Simpson", time: "00:04:03", context: "Growing up in St. Paul", quote: "In high school, I managed to strike up some really good relationships. And I'm still friends with most of them to this day. And our common bond in many ways was disco. And so we were sneaking off to the clubs, even at a very early age, and really bonded over the music of Donna Summer." },
      { episode: "s03e02", who: "Martha Wash", time: "00:17:35", context: "Paul Jabara begs her to sing It's Raining Men", quote: "He said, this song is going to be a hit. I know it. And he said that Barbra Streisand turned it down. Donna Summer turned it down, Diana Ross turned it down. Cher turned it down. And so now, thinking about it, 40 years later, stop and think about Barbra Streisand singing It's Raining Men. Okay, just use your imagination, right?" },
      { episode: "s03e08", who: "Larry Tee", time: "00:37:42", context: "RuPaul's first lady drag in Atlanta", quote: "I remember the first time she did lady drag in Atlanta was at a Now Explosion show, and we had a wedding. In her Donna Summer white flowing dress and her big hat, Sunday hat, and heels. Literally, she stood a foot taller than everybody in the whole wedding party." },
      { episode: "s05e02", who: "Jodie Harsh", time: "00:50:30", context: "Jodie on what she plays as a DJ", quote: "I do love a remix of something completely classic, like a Sylvester or a Donna Summer, if you really need a moment that's going to unify a dance floor, and everyone knows it." },
    ],
    videos: [
      { id: "yEbaeLv-aOo", title: "I Feel Love (1977)" },
      { id: "kyxKSEOg2iQ", title: "Love to Love You Baby (1975)" },
      { id: "bAWsXo3sewY", title: "Last Dance, in Thank God It's Friday (1978)" },
      { id: "UnbHlLRvtmg", title: "Hot Stuff, live" },
      { id: "d24XpO-Cn7E", title: "Bad Girls, live" },
      { id: "N8EkGUm9q_A", title: "She Works Hard for the Money (1983)" },
      { id: "BOsUZq-SZq0", title: "Talking to Merv Griffin (1978)" },
      { id: "xQXInltKe8E", title: "Love to Love You, Donna Summer: the HBO film's trailer (2023)" },
    ],
    workVideos: {
      "Donna Summer – 'Love to Love You Baby'": "kyxKSEOg2iQ",
      "Donna Summer – 'I Feel Love'": "yEbaeLv-aOo",
      "Thank God It's Friday": "bAWsXo3sewY",
      "Donna Summer – 'Last Dance'": "v22YbORzDD0",
      "Donna Summer – 'Hot Stuff'": "UnbHlLRvtmg",
      "Donna Summer & Barbra Streisand – 'No More Tears (Enough Is Enough)'": "MUA7ylTmrmA",
      "Donna Summer – 'She Works Hard for the Money'": "N8EkGUm9q_A",
    },
  },
  sylvester: {
    born: "1947",
    died: "1988",
    diedLine: "Died 16 December 1988 in San Francisco, of an AIDS-related illness, aged 41",
    story:
      "The falsetto queen of San Francisco disco. He came up through the Cockettes, hired Martha Wash and Izora Armstead as his backing singers, and with Patrick Cowley made You Make Me Feel (Mighty Real), still one of the great dance-floor songs.",
    timeline: [
      ["1947", "Born Sylvester James Jr. on 6 September in Los Angeles"],
      ["1970", "Moves to San Francisco and joins the Cockettes"],
      ["1976", "Auditions Martha Wash, who brings in Izora Armstead: Two Tons o' Fun"],
      ["1978", "You Make Me Feel (Mighty Real) and Dance (Disco Heat)"],
      ["1979", "Live at the War Memorial Opera House in San Francisco"],
      ["1980", "Two Tons o' Fun record their own album and still open his shows"],
      ["1982", "Patrick Cowley dies; Man Parrish is asked to make his next record, as Man Parrish tells it"],
      ["1980s", "April Palmieri meets him in the dressing room at Club DV8"],
      ["1988", "Dies in San Francisco on 16 December, aged 41"],
    ],
    liftedUp: ["Martha Wash", "Izora Armstead"],
    rooms: ["Club DV8"],
    also: { heading: "Around him", names: ["Patrick Cowley", "Harvey Fuqua", "Two Tons o' Fun", "Cockettes"] },
    said: [
      { episode: "s03e02", who: "Martha Wash", time: "00:05:10", context: "James asks about her audition for Sylvester", quote: "I auditioned for him and I finished and went to the restroom. And when I came out of the restroom, the girls were gone. And Sylvester and I talked some more. And he said, can you find somebody else that's as large as you are and that can sing? And I said, yeah, and brought in Izora, because we had sung together in a gospel group." },
      { episode: "s03e02", who: "Martha Wash", time: "00:14:10", context: "When Two Tons o' Fun made their own record", quote: "I think he was happy, but I think he wasn't happy as well. Only because I think he thought we were leaving him. But he got over it. He got over it." },
      { episode: "s03e04", who: "Man Parrish", time: "00:05:15", context: "After Patrick Cowley's death", quote: "Patrick Cowley had died and they wanted me to do Sylvester's next record. I gave demos, but Sylvester didn't want to do electronic music." },
      { episode: "s05e08", who: "April Palmieri", time: "00:03:54", context: "On tour with John Sex in San Francisco", quote: "We played Club DV8, the opening of DV8, and Sylvester was there. So I got to meet Sylvester in the dressing room." },
    ],
    videos: [
      { id: "gD6cPE2BHic", title: "You Make Me Feel (Mighty Real)" },
      { id: "P7TMZlGBAPs", title: "Dance (Disco Heat), live with Two Tons o' Fun (1978)" },
      { id: "O5dhV_EQy4Y", title: "Do Ya Wanna Funk, with Patrick Cowley (1982)" },
      { id: "VKKsI2seeTM", title: "Dick Clark talks to him on American Bandstand (1978)" },
      { id: "KUW53d3U-4k", title: "On Joan Rivers's show" },
    ],
    workVideos: {
      "Sylvester – 'Dance (Disco Heat)'": "P7TMZlGBAPs",
      "Patrick Cowley – 'Do Ya Wanna Funk'": "O5dhV_EQy4Y",
      "Sylvester – 'You Make Me Feel (Mighty Real)'": "gD6cPE2BHic",
    },
  },
  "truman-capote": {
    born: "1924",
    died: "1984",
    diedLine: "Died 25 August 1984 in Los Angeles, aged 59",
    story:
      "The tiny writer from New Orleans who wrote Breakfast at Tiffany's and In Cold Blood, threw the Black and White Ball, and then spent his last years dancing at Studio 54. William Norwich saw him at his first New York club, Bebe Buell had tea with him at Dalí's, and Joey Arias got his autograph with Andy Warhol's.",
    timeline: [
      ["1924", "Born Truman Streckfus Persons on 30 September in New Orleans"],
      ["1948", "Other Voices, Other Rooms, his first novel"],
      ["1958", "Breakfast at Tiffany's"],
      ["1966", "In Cold Blood; throws the Black and White Ball at the Plaza Hotel"],
      ["1970s", "A regular at Studio 54, and on the dance floor at New York, New York, as William Norwich tells it"],
      ["1970s", "At Dalí's tea at the St. Regis with Bebe Buell: \"Truman did all the talking\""],
      ["Late 1970s", "Meets Joey Arias at Fiorucci with Andy Warhol, and signs for him too"],
      ["1984", "Dies in Los Angeles on 25 August, aged 59"],
    ],
    liftedUp: [],
    rooms: ["Studio 54", "New York, New York", "Fiorucci", "St. Regis New York", "Plaza Hotel"],
    also: { heading: "Around him", names: ["Andy Warhol", "Salvador Dalí"] },
    said: [
      { episode: "s06e08", who: "William Norwich", time: "00:03:11", context: "William's first New York club, New York, New York, just off the bus", quote: "My first impression of disco in New York was Truman Capote wiping out on the dance floor." },
      { episode: "s04e03", who: "Bebe Buell", time: "00:20:29", context: "Tea with Dalí and Amanda Lear at the St. Regis", quote: "Truman did all the talking, as you would expect. This was a Truman show." },
      { episode: "s04e03", who: "Bebe Buell", time: "00:19:40", context: "At the same tea", quote: "I never forget Truman, because he sort of got mad at him, and he said, I told you to stop inviting all these Amazons to tea. Because he was so tiny compared to the rest of us." },
      { episode: "s01e10", who: "Joey Arias", time: "00:32:09", context: "Andy Warhol introduces Joey to his friend Truman Capote at Fiorucci", quote: "They're like, wow, you look great. And Andy signed them, To Red, with all my love, and so did Truman Capote." },
      { episode: "s03e10", who: "James St. James", time: "00:09:35", context: "James at 16", quote: "My idols were all Truman Capote and Andy Warhol and John Waters." },
    ],
    videos: [
      { id: "qbKYVWC5Gts", title: "On natural stage talent, The Dick Cavett Show" },
      { id: "atPaVIilEqk", title: "On In Cold Blood, The Tonight Show" },
      { id: "mFAWdvloFlE", title: "Truman and Groucho talk about animals" },
      { id: "4LHTtJuF9i4", title: "Candice Bergen on his Black and White Ball (CBS Sunday Morning)" },
      { id: "ad_b70UgYsc", title: "Truman Capote Tells All, with David Susskind" },
    ],
    workVideos: {
      "Black and White Ball": "4LHTtJuF9i4",
    },
  },
  "bert-savoy": {
    born: "c. 1888",
    died: "1923",
    diedLine: "Died 26 June 1923 at Long Beach, New York, struck by lightning",
    story:
      "The drag comic of the 1920s, half of Savoy and Brennan, who played a loud, gossiping woman in towering feather hats and was openly queer at a time when almost nobody was. Mae West took her \"come up and see me\" from his \"you must come over\".",
    timeline: [
      ["c. 1888", "Born Everett McKenzie in Boston"],
      ["1913", "Meets Jay Brennan on a Boston streetcar: Savoy and Brennan"],
      ["1918", "In the Ziegfeld Follies"],
      ["1920", "The Greenwich Village Follies, the height of their fame, in 1920 and again in 1922"],
      ["1923", "Struck by lightning on the beach at Long Beach, New York, on 26 June; the New York Times runs a big obituary"],
      ["1924", "The Gershwins' Lady, Be Good! has The Half of It, Dearie, Blues, from his catchphrase"],
    ],
    liftedUp: [],
    rooms: ["Greenwich Village Follies"],
    also: { heading: "Around him", names: ["Jay Brennan", "Mae West", "Julian Eltinge", "Lady, Be Good!"] },
    said: [
      { episode: "s04e11", who: "Elyssa Maxx Goodman", time: "00:19:28", context: "How Bert took over the 1920s", quote: "The rise of Bert Savoy is very much tied to Prohibition and people developing a taste for the verboten. But what's also interesting is that Bert Savoy was openly queer in his time and was among very few people to do that." },
      { episode: "s04e11", who: "Elyssa Maxx Goodman", time: "00:22:50", context: "James asks about his strange death", quote: "He was walking on the beach during a thunder and lightning storm, with a key to his locker hanging from his bathing suit. And he was looking up at the sky and he said, oh, mercy, ain't Miss God cutting up something awful. And then he was struck by lightning on the key on his bathing suit, and he died." },
      { episode: "s04e11", who: "James St. James", time: "00:18:18", context: "James on Bert next to Julian Eltinge", quote: "Bert knows he's a parody of a woman, and he has all these catchphrases. You must come over. You don't know the half of it, dearie. He would say these things over and over in his stage shows. And he was as camp as Christmas." },
      { episode: "s04e11", who: "James St. James", time: "00:42:11", context: "How drag has been passed down", quote: "Mae West sort of got a lot of it from Bert Savoy, got a lot of who she was and the way she presented herself." },
    ],
    videos: [{ id: "l7X0MPxmJSw", title: "Bert Savoy and Jay Brennan, from the Vaudeville Museum" }],
  },
  "malcolm-forbes": {
    born: "1919",
    died: "1990",
    diedLine: "Died 24 February 1990 at Far Hills, New Jersey, aged 70",
    story:
      "The publisher of Forbes magazine, balloonist and motorcyclist, who flew some 800 guests to Tangier for his 70th birthday. Weeks after his death, OutWeek ran Michelangelo Signorile's cover story on his secret gay life, the story that started the fight over outing.",
    timeline: [
      ["1919", "Born on 19 August in Englewood, New Jersey"],
      ["1957", "Works full time at Forbes, the magazine his father founded; sole control from 1964"],
      ["1970s", "Collects Fabergé eggs, flies hot-air balloons and rides motorcycles with his Capitalist Tools club"],
      ["1989", "His 70th birthday party in Tangier, with Elizabeth Taylor and some 800 guests"],
      ["1990", "Dies at home in Far Hills, New Jersey, on 24 February, aged 70"],
      ["1990", "OutWeek puts him on its cover in March: Michelangelo Signorile's story of his secret gay life"],
    ],
    liftedUp: [],
    rooms: [],
    also: { heading: "Around him", names: ["Elizabeth Taylor", "Michelangelo Signorile", "OutWeek"] },
    said: [
      { episode: "s02e08", who: "Michelangelo Signorile", time: "00:50:41", context: "Why Michelangelo wrote the OutWeek story", quote: "I was working on the Malcolm Forbes story for a few weeks, because what really enraged me was, after he died, he was being held up by William F. Buckley Jr. and these other conservatives as this icon of capitalism and conservatism. And that's where my gasket exploded." },
      { episode: "s02e08", who: "Michelangelo Signorile", time: "00:54:22", context: "How the story got out", quote: "It took a period of weeks for it to actually get reported on. At first, the Daily News had said, we heard you're doing this story, and we would like to be the first ones to run it after. We gave them the exclusive. And then they chickened out at the last minute." },
    ],
    videos: [
      { id: "jx0VMU4pglY", title: "The Forbes 70th birthday party in Tangier (1989)" },
      { id: "mvCuwKHtFMM", title: "Interview at Ball State University (1980)" },
    ],
    workVideos: {
      "Malcolm Forbes's 70th birthday party": "jx0VMU4pglY",
    },
  },
  // In memoriam round 2, batch 2 (13 Dec 2026, daily run). A–Z pages turned into In memoriam pages, keeping what was on
  // them. Facts: Wikipedia and obituaries, read 13 Dec 2026. Quotes: the episode transcripts, max 2 per person.
  "isabella-blow": {
    born: "1958",
    died: "2007",
    diedLine: "Died 7 May 2007 in Gloucester, aged 48",
    story:
      "The London fashion editor in the Philip Treacy hats who bought Alexander McQueen's whole graduate collection, paying it off a hundred pounds a week, and lifted up the young designers and models nobody else had seen yet. Daphne Guinness calls her the friend who changed her life and introduced her to David LaChapelle.",
    timeline: [
      ["1958", "Born on 19 November in Marylebone, London"],
      ["1980s", "In New York, assistant to Anna Wintour at Vogue, then to André Leon Talley"],
      ["1986", "Back in London, working for Michael Roberts at Tatler and The Sunday Times Style"],
      ["1989", "Philip Treacy makes her wedding headdress; his hats become her signature"],
      ["1992", "Buys Alexander McQueen's entire graduate collection"],
      ["Late 1990s", "Walks up to Daphne Guinness at Claridge's in a beautiful hat, as Daphne tells it"],
      ["2002", "The exhibition When Philip Met Isabella"],
      ["2007", "Dies on 7 May in Gloucester, aged 48"],
    ],
    liftedUp: ["Alexander McQueen", "Daphne Guinness", "David LaChapelle"],
    rooms: [],
    also: { heading: "Around her", names: ["Anna Wintour", "André Leon Talley", "Lauren Ezersky"] },
    said: [
      { episode: "s04e01", who: "Daphne Guinness", time: "00:48:35", context: "James asks Daphne to tell him more about Isabella", quote: "Oh my god, she was so funny. Much more outrageous than me. I'm a prude compared to Isabella. I mean, my goodness. She was so adventurous." },
      { episode: "s04e01", who: "Daphne Guinness", time: "00:51:20", context: "James asks when Daphne first met David LaChapelle", quote: "That is Isabella's biggest gift to me. Isabella called me up one day and said, Where are you? I said, Well, I'm in Los Angeles. She said, What are you doing in Los Angeles? It's absolutely ghastly. And if you're in LA, there is one person that you should meet." },
      { episode: "s04e06", who: "Lauren Ezersky", time: "00:11:59", context: "Lauren and James on the great dressers who are gone", quote: "Isabella Blow with the hats. Like, who do we have now?" },
    ],
    videos: [
      { id: "zhbRjfqKCYE", title: "Isabella Blow: The Woman Who Discovered Alexander McQueen" },
      { id: "xs1AcpWZQ4I", title: "Isabella Blow: Fashion Galore! Isabella and her ship hat" },
      { id: "nj-rHFA41H0", title: "From the Vault: Isabella Blow (Videofashion)" },
      { id: "C-NzB-rt2Qg", title: "Philip Treacy on Isabella, for Fashion Galore! (SHOWstudio)" },
    ],
    workVideos: {
      "Isabella Blow: Fashion Galore!": "xs1AcpWZQ4I",
    },
  },
  "william-s-burroughs": {
    born: "1914",
    died: "1997",
    diedLine: "Died 2 August 1997 in Lawrence, Kansas, aged 83",
    first: "Burroughs",
    story:
      "The St. Louis writer of Naked Lunch who came back to New York in 1974 and lived in the Bunker, an old YMCA gym on the Bowery, reading at CBGB and the Mudd Club to kids who knew exactly who he was. Brad Gooch's boyfriend Howard Brookner filmed him for Burroughs: The Movie.",
    timeline: [
      ["1914", "Born on 5 February in St. Louis, Missouri"],
      ["1959", "Naked Lunch comes out in Paris"],
      ["1974", "Moves back to New York, to the Bunker at 222 Bowery"],
      ["1978", "The Nova Convention, three nights in his honour in New York"],
      ["Late 1970s", "Reads at the Mudd Club, early in the night before the DJs, with Allen Ginsberg and Peter Orlovsky there, as Richard Boch tells it"],
      ["1981", "Moves to Lawrence, Kansas, where he lives for the rest of his life"],
      ["1983", "Burroughs: The Movie, by Howard Brookner"],
      ["1997", "Dies on 2 August in Lawrence, Kansas, aged 83"],
    ],
    liftedUp: ["Allen Ginsberg", "James Grauerholz", "Howard Brookner"],
    rooms: ["Mudd Club", "CBGB"],
    also: { heading: "Around him", names: ["Peter Orlovsky", "Gregory Corso", "Kenneth Anger", "Brad Gooch", "Richard Boch"] },
    said: [
      { episode: "s02e11", who: "Richard Boch", time: "00:31:03", context: "James asks about the readings at the Mudd Club", quote: "William Burroughs did a reading at the Mudd Club and Ginsberg and Peter Orlovsky, his boyfriend, were there to see that. And Allen had come to the Mudd Club several other times, as did Gregory Corso, one of the other Beats. Yeah, William, that was a big deal." },
      { episode: "s02e11", who: "Richard Boch", time: "00:31:58", context: "Did the kids know who he was?", quote: "Today, sadly, you'll say to a young person, William Burroughs, and they don't even know who it is. But back then, William Burroughs was still like, you know, a 19 or 20 or 25 year old." },
      { episode: "s05e05", who: "Brad Gooch", time: "00:23:17", context: "James asks how Brad's boyfriend Howard came to make a film with him", quote: "He was friends with James Grauerholz, who was Burroughs' young boyfriend, assistant guy. And I think James got Howard in, for a student thing at NYU, to do a short interview kind of with Burroughs. And then Burroughs liked it. And so it kind of expanded." },
    ],
    videos: [
      { id: "yQIsRj36mkw", title: "Junky by William S. Burroughs, read by the author" },
      { id: "ye0Zp9J6Z30", title: "Reading on Saturday Night Live (1981)" },
      { id: "CEzMoM7r68s", title: "With Andy Warhol, talking about chicken fried steak" },
      { id: "sLSveRGmpIE", title: "A Thanksgiving Prayer" },
      { id: "CIqvbHvEyLg", title: "The Black Rider, the title song (Tom Waits)" },
    ],
    workVideos: {
      "The Black Rider": "CIqvbHvEyLg",
    },
  },
  "man-ray": {
    born: "1890",
    died: "1976",
    diedLine: "Died 18 November 1976 in Paris, aged 86",
    aka: "Emmanuel Radnitzky",
    first: "Man Ray",
    story:
      "The Philadelphia-born painter and photographer who went to Paris in 1921 and made the Surrealists' pictures, with Marcel Duchamp as his partner in crime. Christopher Makos spent a weekend with him through the dealer Luciano Anselmino, and Andy Warhol named Man Parrish after him.",
    timeline: [
      ["1890", "Born Emmanuel Radnitzky on 27 August in Philadelphia"],
      ["1915", "Meets Marcel Duchamp in New York; they become lifelong friends"],
      ["1921", "Moves to Paris and becomes the Surrealists' photographer"],
      ["1920s", "Photographs Duchamp as Rrose Sélavy, his female alter ego"],
      ["1940", "Flees the war to Hollywood, then back to Paris in 1951"],
      ["1970s", "Christopher Makos spends a long weekend with him in Paris through Luciano Anselmino, his and Andy Warhol's Italian dealer"],
      ["1976", "Dies on 18 November in Paris, aged 86"],
    ],
    liftedUp: ["Christopher Makos", "Marcel Duchamp"],
    rooms: [],
    also: { heading: "Around him", names: ["Luciano Anselmino", "Andy Warhol", "Man Parrish", "Salvador Dalí"] },
    said: [
      { episode: "s05e06", who: "Christopher Makos", time: "00:22:53", context: "James asks how Chris got to Paris and Man Ray", quote: "The Man Ray story comes about because of Andy Warhol. Luciano Anselmino, who took me under his wing, was the dealer for Man Ray and the Italian dealer for Andy Warhol. And that's how we met." },
      { episode: "s05e06", who: "Christopher Makos", time: "00:23:32", context: "The story that he was Man Ray's apprentice", quote: "I was just there for a long weekend and hung out. And everybody thinks that I apprenticed with Man Ray. I spent a weekend with him. He gave me some tips. And then journalists think that I apprenticed with Man Ray." },
      { episode: "s03e04", who: "Man Parrish", time: "00:10:56", context: "Andy Warhol hears that Manny Parrish is going in the paper", quote: "He goes, what's going on? And Chris said, oh, we're putting Manny Parrish in the paper. And he said, Manny Parrish. He goes, Manny, that's too common. He says, you work with Man Ray. Man Parrish. And I thought, okay." },
      { episode: "s03e06", who: "Eric Goode", time: "00:18:59", context: "Eric on the Art invitation photo with every artist in New York", quote: "It did, you know, have kind of similarities to the Surrealist photos with Duchamp and Man Ray from the French period." },
    ],
    videos: [
      { id: "aEaldosICdI", title: "Man Ray interviewed by Keith Dewhurst (1972)" },
      { id: "jb56PMEzUFI", title: "Man Ray: Prophet of the Avant-Garde (1999 documentary)" },
      { id: "YRpQAVE3FP4", title: "Le Retour à la raison (1923)" },
      { id: "NN5Buams-74", title: "Emak-Bakia (1926), restored in 2023" },
    ],
    workVideos: {
      "Le Retour à la raison": "YRpQAVE3FP4",
      "Emak-Bakia": "NN5Buams-74",
    },
  },
  "taylor-mead": {
    born: "1924",
    died: "2013",
    diedLine: "Died 8 May 2013 in Denver, aged 88",
    story:
      "The Detroit poet J. Hoberman called the first underground movie star: The Flower Thief in Beat San Francisco, then Andy Warhol's Tarzan and Lonesome Cowboys. Dustin Pittman went out with him every night and made films with him, and he read his poems at the Bowery Poetry Club into his eighties.",
    timeline: [
      ["1924", "Born on 31 December in Detroit, raised in Grosse Pointe, Michigan"],
      ["1960", "The Flower Thief by Ron Rice, the Beat film that makes him an underground star"],
      ["1963", "Tarzan and Jane Regained... Sort of, the first of his Andy Warhol films; Lonesome Cowboys follows in 1967"],
      ["1972", "Sells four signed Warhol Mick Jagger prints for $100 and spends it with Dustin Pittman at the Ninth Circle, as Dustin tells it"],
      ["1980s", "Among the first weeks of guests at Straight to Hell Night at the Pyramid, Randy Barbato remembers"],
      ["2003", "In Jim Jarmusch's Coffee and Cigarettes"],
      ["2013", "Leaves his Ludlow Street apartment in April; dies on 8 May in Denver, aged 88"],
    ],
    liftedUp: ["Dustin Pittman", "Andy Warhol", "Ron Rice"],
    rooms: ["Ninth Circle", "Max's Kansas City", "Pyramid Club", "Mudd Club"],
    also: { heading: "Around him", names: ["Sylvia Miles", "Jim Jarmusch", "Randy Barbato", "Victor Hugo"] },
    said: [
      { episode: "s04e05", who: "Dustin Pittman", time: "00:42:40", context: "Dustin on how little Andy Warhol's pictures were worth then", quote: "Taylor Mead was a very, very good friend of mine. We hung out every night. In '72 Taylor was walking down 6th Avenue and 8th Street and I'm walking toward him and he's waving a $100 bill. Taylor was given by Andy four signed Mick Jagger silk screen paintings. And I said, Taylor, where'd you get the $100 bill? And he said, I just sold my four Andy Warhol Mick Jaggers for a hundred dollars. Let's go to the Ninth Circle for drinks." },
      { episode: "s04e05", who: "Dustin Pittman", time: "00:27:51", context: "Summers in Bridgehampton in the early 1970s", quote: "I would pick up a camera and I said, Taylor, let's do a movie. And that's how easy it was. They had a beautiful pond with a boat. So I had Taylor get in the boat and we just improvised this film called Washington Crossing the Delaware. And Taylor just went to town with this film." },
      { episode: "s04e07", who: "Randy Barbato", time: "00:20:01", context: "Randy on starting Straight to Hell Night at the Pyramid", quote: "On Sunday nights. And the first six weeks we booked to talk or to do whatever they wanted to do: John Waters, Fran Lebowitz, Quentin Crisp, Cookie Mueller, Taylor Mead, Jackie Curtis, Kenneth Anger, and on and on." },
    ],
    videos: [
      { id: "OCDxAvq3eCw", title: "Taylor Mead | Artifacts" },
      { id: "loSNu-GPPFI", title: "Taylor remembers Jackie, Candy and Holly (Craig Highberger)" },
      { id: "b_ldFk0MNNw", title: "In The Flower Thief by Ron Rice (1960)" },
      { id: "KHYGnXEIFfM", title: "Champagne, with Bill Rice, in Coffee and Cigarettes (2003)" },
    ],
    workVideos: {
      "The Flower Thief": "b_ldFk0MNNw",
      "Coffee and Cigarettes": "KHYGnXEIFfM",
    },
  },
  "tina-l-hotsky": {
    born: "1951",
    died: "2008",
    diedLine: "Died 16 August 2008 in Pasadena, California, aged 56",
    first: "Tina",
    story:
      "The Cleveland-born filmmaker who was the self-proclaimed queen of the Mudd Club from its first night, ran its theme nights and had Steve Mass's ear. She made the short film Barbie, lived on East 3rd Street's \"little Hollywood\" block, and was writing a memoir called Queen of the Mudd when she died.",
    timeline: [
      ["1951", "Born on 3 November in Cleveland, Ohio"],
      ["1977", "Writes, produces and directs the short film Barbie, where a Barbie doll is sautéed in a frying pan, as Richard Boch remembers it"],
      ["1978", "Her photo-fiction book Muchachas Espanola Loca"],
      ["1978", "The Mudd Club opens; she is there from the start, the self-proclaimed queen, and organises theme nights"],
      ["1981", "Plays Sportster Debbie in The Loveless, opposite Willem Dafoe"],
      ["2008", "Dies on 16 August in Pasadena, California, aged 56, working on her memoir Queen of the Mudd"],
    ],
    liftedUp: ["Steve Mass", "Richard Boch"],
    rooms: ["Mudd Club"],
    also: { heading: "Around her", names: ["Haoui Montaug", "Eric Mitchell", "John Lurie", "Dianne Brill"] },
    said: [
      { episode: "s02e11", who: "Richard Boch", time: "00:49:06", context: "James asks how Tina was crowned queen of the Mudd Club", quote: "Tina L'Hotsky was very East Village in the days when the East Village really was the East Village. Tina was rough around the edges, but still gorgeous. She was the self-proclaimed queen of the Mudd Club, but there was no denying that she was a very important part of the equation there. She had Steve's ear. Steve adored her. Steve respected her. Steve listened to her." },
      { episode: "s02e11", who: "Richard Boch", time: "00:49:47", context: "Richard on working at the door with Tina around", quote: "I always got along with Tina. I mean, Tina was helpful to me. Tina was great to know. She was not vindictive though. She was a sweetheart." },
      { episode: "s02e11", who: "James St. James", time: "00:50:46", context: "James on the book she was writing", quote: "I remember hearing that Tina L'Hotsky was living in California and she was working on her memoirs called Queen of the Mudd, right before she died. And I remember saying to Steve all the time, we've got to find Tina and do an interview with her." },
    ],
    videos: [
      { id: "Z8lQF7Rz-bA", title: "Tina L'Hotsky: Hollywood Past & Future, C-Update (1980)" },
      { id: "ms8_r2qJ-do", title: "Tina L'Hotsky on Jean-Michel Basquiat" },
      { id: "LJmU9KUJxGA", title: "The Loveless (1981), trailer" },
    ],
    workVideos: {
      "The Loveless": "LJmU9KUJxGA",
    },
  },
  "avis-pendavis": {
    born: "1940s",
    died: "1990s",
    diedLine: "Died in the 1990s; the date is not on record",
    story:
      "The mother of the House of Pendavis and one of the old-school ball queens of pearls, feathers and big costumes, with Dorian Corey, Pepper LaBeija and Paris Dupree. She is in Paris Is Burning, and James St. James still remembers a whole ballroom stomping and chanting her name.",
    timeline: [
      ["Before voguing", "Mother of the House of Pendavis, in the era of showgirl categories before voguing, as Luis Xtravaganza Camacho tells it"],
      ["1980s", "A ball crowd stomps and chants \"Avis Pendavis\" until the walls shake, as James St. James remembers it"],
      ["Late 1980s", "Walks the Omni Ball at the Red Zone in New York"],
      ["1990", "Paris Is Burning comes out, with Avis among the legends in it"],
      ["1990s", "Dies; Jerome Pendavis of her house goes on to the House of Magnifique, Michelle Visage says"],
    ],
    liftedUp: ["Dorian Corey", "Pepper LaBeija", "Paris Dupree"],
    rooms: [],
    also: { heading: "Around her", names: ["House of Pendavis", "House of Magnifique", "Paris Is Burning", "Michelle Visage"] },
    said: [
      { episode: "s01e08", who: "James St. James", time: "00:20:19", context: "James remembers one of his first balls", quote: "I remember there was like, people started clapping and then stomping. And then they were chanting very low, Avis Pendavis. Avis Pendavis came louder and louder until they were screaming it and stomping it and chanting, and the walls were shaking. And there she was, she was like a goddess in the arena." },
      { episode: "s01e08", who: "Luis Xtravaganza Camacho", time: "00:21:46", context: "James asks why she was so beloved", quote: "Avis Pendavis of course was the mother of the House of Pendavis. And she exuded mother, right? You looked at her, you didn't see man at all, you saw mom. And she was of that class that Dorian Corey was from, and Pepper LaBeija was from, and Paris Dupree, all those girls. They were the old school, like pearls and feathers and big costumes." },
      { episode: "s02e01", who: "Michelle Visage", time: "00:17:52", context: "James asks if Michelle ever met Dorian Corey or Avis", quote: "I believe I got to meet Avis Pendavis, not Dorian, but Jerome Pendavis was one of our kids. Jerome, after Avis passed, became a Magnifique." },
    ],
    videos: [
      { id: "FpW4eXIwKdY", title: "Avis Pendavis at the Omni Ball, Red Zone, NYC" },
      { id: "HaDQ3MJDtNA", title: "Avis Pendavis, my mother, my hero! (Transitional Spaces)" },
      { id: "t012Metm93g", title: "RR Chanel on meeting his mother Avis Pendavis" },
    ],
  },
  "julian-eltinge": {
    born: "1881",
    died: "1941",
    diedLine: "Died 7 March 1941 in New York, aged 59",
    aka: "William Julian Dalton",
    story:
      "The female impersonator from Massachusetts who became one of the biggest stars on Broadway and in silent films, with a Broadway theatre named after him in 1912. Elyssa Maxx Goodman calls him the RuPaul of his day: his own magazine, his own cold cream, a line of cigars, and a boxer's image offstage that his publicists worked hard on.",
    timeline: [
      ["1881", "Born William Julian Dalton on 14 May in Newtonville, Massachusetts"],
      ["1906", "Performs for King Edward VII in London, who gives him a white bulldog"],
      ["1911", "The Fascinating Widow, the Broadway show that makes him a star"],
      ["1912", "The Eltinge Theatre opens on 42nd Street, named after him"],
      ["1917", "The Countess Charming, his first feature film"],
      ["1941", "Falls ill on stage at Billy Rose's Diamond Horseshoe; dies on 7 March in New York, aged 59"],
    ],
    liftedUp: ["Elyssa Maxx Goodman", "Bert Savoy"],
    rooms: [],
    also: { heading: "After him", names: ["RuPaul", "Some Like It Hot", "Tootsie"] },
    said: [
      { episode: "s04e11", who: "Elyssa Maxx Goodman", time: "00:17:15", context: "Elyssa on how big a star he was", quote: "When I talk about Julian Eltinge, I say that he was the RuPaul of his day. I mean, he had a theater named after him. He had his own magazine. He had his own cold cream. He had a line of cigars. I mean, he performed for the King of England. He was as big a star at the time, not just as like a Tom Cruise today, but as like a Mary Pickford or Douglas Fairbanks." },
      { episode: "s04e11", who: "Elyssa Maxx Goodman", time: "00:07:44", context: "Why performers pulled off the wig at the end of the act", quote: "His publicists worked really hard at that, to make sure he participated in stage boxing matches, and he was professed to have been stabbed by a marlin, you know. He would greet reporters in his dressing room after the show with a cigar." },
      { episode: "s04e11", who: "James St. James", time: "00:15:36", context: "James on Julian's Broadway shows", quote: "He had a billboard that was five stories tall of him in drag. He would dress up as this sort of gorgeous Gibson girl, and it would take him an hour and a half to get dressed." },
    ],
    videos: [
      { id: "L4e-n_BI8os", title: "Julian Eltinge on The Voice of Hollywood (1929)" },
      { id: "Hz4N1rKfa0U", title: "The most famous drag queen ever (American Masters, PBS)" },
      { id: "W5S02odr7Uk", title: "Madame Behave (1925)" },
    ],
    workVideos: {
      "Madame Behave": "W5S02odr7Uk",
    },
  },
  "paul-jabara": {
    born: "1948",
    died: "1992",
    diedLine: "Died 29 September 1992 in Los Angeles, of AIDS, aged 44",
    story:
      "The Brooklyn actor and songwriter who was in the first Broadway cast of Hair, wrote Last Dance for Donna Summer and won an Oscar for it, and co-wrote It's Raining Men with Paul Shaffer. Streisand, Summer, Ross and Cher turned it down, so he begged Martha Wash and Izora Armstead to sing it.",
    timeline: [
      ["1948", "Born on 31 January in Brooklyn, New York"],
      ["1968", "In the original Broadway cast of Hair"],
      ["1970s", "King Herod in Jesus Christ Superstar in London; Frank-N-Furter in The Rocky Horror Show in Los Angeles"],
      ["1978", "Plays Carl in Thank God It's Friday and writes Last Dance for Donna Summer; it wins the Oscar"],
      ["1979", "No More Tears (Enough Is Enough), Barbra Streisand and Donna Summer's duet"],
      ["1982", "Begs Martha Wash and Izora Armstead to record It's Raining Men, and brings the acetates to Club Heaven, as Martha tells it"],
      ["1992", "Dies on 29 September in Los Angeles, of AIDS, aged 44"],
    ],
    liftedUp: ["Martha Wash", "Izora Armstead", "Weather Girls", "Donna Summer"],
    rooms: ["Club Heaven"],
    also: { heading: "Around him", names: ["Barbra Streisand", "Thank God It's Friday"] },
    said: [
      { episode: "s03e02", who: "Martha Wash", time: "00:16:06", context: "When Martha knew It's Raining Men would be a hit", quote: "Paul Jabara came to, one time in particular, Club Heaven in New York City. He came to our show. We had just finished our show, and he had acetates under his arm, and it was copies of Raining Men, and he went to the DJ and asked the DJ to please play the song. And when the song started, there was just all this screaming and hollering and yelling. So that was kind of a clue for us." },
      { episode: "s03e02", who: "Martha Wash", time: "00:17:35", context: "Martha on being asked to record the song", quote: "He said, yes, I need you to record this song. And he literally begged us to do it. He said, this song is going to be a hit. I know it. And he said that Barbra Streisand turned it down. Donna Summer turned it down, Diana Ross turned it down. Cher turned it down." },
      { episode: "s03e02", who: "James St. James", time: "00:18:46", context: "James on who else might have sung it", quote: "Cher, I mean, each one would put a whole different spin on it, but thank God you did it and thank God that Paul Jabara had the sense to push it, right?" },
    ],
    videos: [
      { id: "cG-T5aejxy8", title: "\"Last Dance\" wins Best Original Song at the Oscars" },
      { id: "neBXVJ0WJr0", title: "Interviewed on American Bandstand (1976)" },
      { id: "l5aZJBLAu1E", title: "It's Raining Men, his song, by the Weather Girls" },
    ],
    workVideos: {
      "Donna Summer – 'Last Dance'": "cG-T5aejxy8",
      "The Weather Girls – 'It's Raining Men'": "l5aZJBLAu1E",
      "Donna Summer & Barbra Streisand – 'No More Tears (Enough Is Enough)'": "MUA7ylTmrmA",
    },
  },
  "arthur-weinstein": {
    born: "1947",
    died: "2008",
    diedLine: "Died in July 2008 in Manhattan, of cancer, aged 60",
    first: "Arthur",
    story:
      "The Manhattan fashion photographer who opened Hurrah in 1976, then ran the after-hours clubs the Jefferson and the Continental, then the World, and lit the Limelight and the Tunnel. Peter Gatien loved him to death, and Eric Goode says they all thought the police would shoot him for wearing a wire.",
    timeline: [
      ["1947", "Born on 15 December in Manhattan"],
      ["1976", "Opens Hurrah on Broadway at 62nd Street with his partners"],
      ["1980", "The Jefferson, an after-hours club on 14th Street; Susanne Bartsch goes there when she arrives in 1981"],
      ["1981", "The Continental on West 25th Street, in the loading bay of Eric Goode's building, with Colleen's decor"],
      ["1980s", "Wears a wire to bust corrupt police, as Eric Goode tells it"],
      ["Late 1980s", "Runs the World with Frank Roccio and Steve Lewis; they want Jimmy Clark at the door, not James St. James"],
      ["1990s", "Designs the lighting for the Limelight, the Tunnel and Club USA"],
      ["2008", "Dies in July in Manhattan, aged 60"],
    ],
    liftedUp: ["Colleen Weinstein", "Frank Roccio", "Steve Lewis"],
    rooms: ["Hurrah", "Jefferson", "Continental", "World", "Hotel Chelsea"],
    also: { heading: "Around him", names: ["Eric Goode", "Peter Gatien", "Susanne Bartsch", "Limelight", "Tunnel", "Club USA"] },
    said: [
      { episode: "s03e06", who: "Eric Goode", time: "00:13:32", context: "James asks about the Continental", quote: "The Continental was in the same building as my club with no name. And I gave Arthur that space, in the loading bay. So Arthur did the Jefferson, then the Continental. And we all thought Arthur was going to get shot by the police, because he brought down the ninth and tenth precincts, basically wearing a wire and busting corrupt cops." },
      { episode: "s01e04", who: "Peter Gatien", time: "00:50:12", context: "Peter on the friends who were never going to grow old", quote: "Arthur Weinstein, I love to death, okay?" },
      { episode: "s06e06", who: "James St. James", time: "00:23:25", context: "James on getting the door job at the World", quote: "Frank Roccio, Arthur Weinstein and Steve Lewis all sat me down and said, we do not want James St. James at the door. We want Jimmy Clark is what we want. We don't want any of the Club Kid shenanigans." },
    ],
  },
  "john-lennon": {
    born: "1940",
    died: "1980",
    diedLine: "Died 8 December 1980 in New York, aged 40",
    first: "Lennon",
    story:
      "The Beatle who made New York his home in the 1970s. Mick Jagger took Bebe Buell to his and May Pang's flat for her 21st birthday, where he took their Polaroid on the stairs and sang Happy Birthday, and the night he was shot outside the Dakota, Michael Musto's band was making its debut at Hurrah.",
    timeline: [
      ["1940", "Born on 9 October in Liverpool"],
      ["1960s", "The Beatles"],
      ["1971", "Moves to New York with Yoko Ono"],
      ["1974", "Lives with May Pang; Mick Jagger brings Bebe Buell up for her 21st birthday, and John tells them about his UFO sighting"],
      ["1974", "Whatever Gets You thru the Night, his first solo number one in America"],
      ["1980", "Shot outside the Dakota on 8 December, aged 40, while Michael Musto's band plays its first show at Hurrah"],
    ],
    liftedUp: ["Bebe Buell", "May Pang", "Mick Jagger"],
    rooms: ["Dakota", "Hurrah"],
    also: { heading: "Around him", names: ["Yoko Ono", "Todd Rundgren", "Michael Musto", "Moby"] },
    said: [
      { episode: "s04e03", who: "Bebe Buell", time: "00:55:55", context: "Mick Jagger takes Bebe to visit \"a friend\" for her 21st birthday", quote: "As you're walking up the stairs, John would stand at the top of the stairs and take a Polaroid. I didn't realize that it was actually John until I was halfway up the stairs and he had taken the Polaroid camera away from his face. And I saw that it was John Lennon. And I just sort of turned to Mick and I said, Mick. He said, well, happy birthday." },
      { episode: "s04e03", who: "Bebe Buell", time: "00:58:19", context: "And then he sang to her", quote: "He sang Happy Birthday to me. It was really, I cried. I mean, please, I think about it and I cry." },
      { episode: "s01e02", who: "Michael Musto", time: "00:09:55", context: "Michael's band the Must makes its debut at Hurrah", quote: "Halfway through, I noticed people started looking kind of over it. They started streaming for the exit. I was like, what happened? It turned out John Lennon had just been shot dead at the Dakota a few blocks away, and people were streaming there for a candlelit vigil. That was my debut." },
    ],
    videos: [
      { id: "vjWebKavfuI", title: "Whatever Gets You thru the Night (Ultimate Mix, 2020)" },
      { id: "C3_0GqPvr4U", title: "Give Peace a Chance (1969)" },
      { id: "YkgkThdzX-8", title: "Imagine (1971)" },
      { id: "pZCxyOcvp5A", title: "(Just Like) Starting Over (1980)" },
    ],
    workVideos: {
      "Plastic Ono Band – 'Give Peace a Chance'": "C3_0GqPvr4U",
      "John Lennon – 'Imagine'": "YkgkThdzX-8",
      "John Lennon – '(Just Like) Starting Over'": "pZCxyOcvp5A",
    },
  },
  // In memoriam round 2, batch 3 (14 Dec 2026, daily run). A–Z pages turned into In memoriam pages, keeping what was on
  // them. Facts: Wikipedia, read 14 Dec 2026; Fred Rothbell-Mista: Village Voice, 25 Feb 2009. Roy Cohn: Lisa 13 Dec 2026
  // "yes he should" (was ask-lisa). Quotes: the episode transcripts, max 2 per person.
  "roy-cohn": {
    born: "1927",
    died: "1986",
    diedLine: "Died 2 August 1986 in Bethesda, Maryland, of AIDS, aged 59",
    first: "Cohn",
    story:
      "The Bronx-born lawyer who prosecuted the Rosenbergs, was Senator McCarthy's chief counsel in the Red and Lavender Scares, and later worked for Donald Trump, Steve Rubell and Ian Schrager. Nikki Haskell interviewed him about five times and was scared to death of him, she says, but he was always nice to her. He was disbarred weeks before he died, still saying he had liver cancer.",
    timeline: [
      ["1927", "Born on 20 February in the Bronx, New York"],
      ["1951", "Prosecutes Julius and Ethel Rosenberg for espionage"],
      ["1953", "Chief counsel to Senator Joseph McCarthy's subcommittee; gay men are driven out of government jobs in the Lavender Scare"],
      ["1954", "The Army–McCarthy hearings"],
      ["1973", "Starts working for Donald Trump"],
      ["Late 1970s", "Comes down to the Mudd Club with Halston and Steve Rubell for Victor Hugo's play, James remembers"],
      ["1986", "Disbarred in June; dies on 2 August in Bethesda, Maryland, of AIDS, aged 59, still saying it was liver cancer"],
    ],
    liftedUp: ["Donald Trump", "Steve Rubell"],
    rooms: ["Studio 54", "Mudd Club"],
    also: { heading: "Around him", names: ["Nikki Haskell", "Halston", "Victor Hugo", "J. Edgar Hoover"] },
    said: [
      { episode: "s02e04", who: "Nikki Haskell", time: "00:31:49", context: "James says history doesn't think highly of him", quote: "I was scared to death of him, but he was always so nice to me. I have about five interviews with him." },
      { episode: "s02e04", who: "Nikki Haskell", time: "00:32:15", context: "Nikki on what he was like", quote: "He was a brilliant attorney. He defended a lot of very important people, everybody from the mafia to the president. As things are happening, it's different than when you reflect upon them 20 years later. They always look worse or better." },
      { episode: "s02e04", who: "James St. James", time: "00:31:57", context: "James on watching Nikki's interviews with him", quote: "He was so intelligent, and the things that he was saying made such sense that I found myself very conflicted, thinking I'm agreeing with Roy Cohn. I'm agreeing with the things that he's saying. He was a very sharp cookie." },
      { episode: "s05e05", who: "Brad Gooch", time: "01:08:08", context: "Brad on Keith Haring speaking openly about having AIDS", quote: "Rock Hudson was dying, and Roy Cohn practically came back from the grave to say that he had, I don't know, kidney cancer, all these things." },
    ],
    videos: [
      { id: "xOymRzA6I_o", title: "Roy Cohn | 60 Minutes Archive" },
      { id: "lTrHL7Vo_SQ", title: "Where's My Roy Cohn? (2019 documentary trailer)" },
      { id: "svUyYzzv6VI", title: "\"Have You No Decency?\", the Army–McCarthy hearings (American Experience, PBS)" },
      { id: "W4bsQ6nsEZ8", title: "Angels in America (HBO, 2003), trailer" },
      { id: "oXHj4AYxpvw", title: "Bully. Coward. Victim. The Story of Roy Cohn (HBO), trailer" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLYrThhBXpxzA",
    workVideos: {
      "Army–McCarthy hearings": "svUyYzzv6VI",
      "Angels in America": "W4bsQ6nsEZ8",
      "Where's My Roy Cohn?": "lTrHL7Vo_SQ",
      "Bully. Coward. Victim. The Story of Roy Cohn": "oXHj4AYxpvw",
    },
  },
  "marilyn-monroe": {
    born: "1926",
    died: "1962",
    diedLine: "Died 4 August 1962 in Los Angeles, aged 36",
    aka: "Norma Jeane Mortenson",
    first: "Marilyn",
    story:
      "The Hollywood star who moved to New York in 1955 to study at the Actors Studio, and the face every drag queen and club kid grew up imitating. Bernard Zette played her for twelve hours straight at Area, Miss Guy loved Blondie because Debbie Harry looked Marilyn-ish, and Brian Belovitch walked away from his old life like Marilyn in Niagara.",
    timeline: [
      ["1926", "Born Norma Jeane Mortenson on 1 June in Los Angeles"],
      ["1953", "Niagara, Gentlemen Prefer Blondes and How to Marry a Millionaire"],
      ["1954", "Her white dress blows up over a subway grate on Lexington Avenue for The Seven Year Itch"],
      ["1955", "Moves to New York and studies at the Actors Studio"],
      ["1959", "Some Like It Hot"],
      ["1962", "Sings Happy Birthday to President Kennedy at Madison Square Garden in May; dies on 4 August in Los Angeles, aged 36"],
      ["1980s", "Bernard Zette plays her for twelve hours at Area; drag still imitates her until the Pyramid changes it"],
    ],
    liftedUp: ["Bernard Zette", "Jimmy James"],
    rooms: ["Area", "Pyramid Club"],
    also: { heading: "Who loved her", names: ["Jayne Mansfield", "Brian Belovitch", "Miss Guy", "Debbie Harry", "Amanda Lepore", "Cat Marnell", "Some Like It Hot", "Niagara"] },
    said: [
      { episode: "s03e06", who: "Eric Goode", time: "00:24:52", context: "Eric on Bernard Zette, Area's in-house performer", quote: "He would come up with an idea and he would perform that, whatever the subject was that he transformed himself into. You mentioned Marilyn Monroe, he would be Marilyn Monroe, you know, for 12 hours and never break out of character." },
      { episode: "s03e10", who: "Miss Guy", time: "00:05:51", context: "Why Miss Guy became a Blondie super fan", quote: "I also was obsessed with Marilyn Monroe. So to see this beautiful woman who looked Marilyn-ish, but also looked sort of like an alien." },
      { episode: "s02e10", who: "Brian Belovitch", time: "00:47:37", context: "Brian walks away from his old life", quote: "And I was like Marilyn Monroe in Niagara, clicking along in my little heels, not looking back." },
      { episode: "s05e03", who: "Amanda Lepore", time: "00:29:56", context: "Stephen Saban asks Amanda what she wants to do", quote: "I said, oh, I want to be a movie star. I was just like, liked Marilyn Monroe and Jayne Mansfield, and they were all movie stars. So I would watch like The Girl Can't Help It and movies like that." },
    ],
    videos: [
      { id: "m9uzW_N01QI", title: "Marilyn Monroe in New York, 1956, and her 1955 radio interview" },
      { id: "H69qXOHVS04", title: "Marilyn Monroe sings Diamonds Are a Girl's Best Friend" },
      { id: "UgjzHp4TVtk", title: "Sugar Kane in Some Like It Hot (1959)" },
      { id: "60CM2-mFJWQ", title: "Gentlemen Prefer Blondes (1953), trailer" },
      { id: "okYdnldx3rc", title: "The Misfits (1961), trailer" },
      { id: "mqsikkkyy_s", title: "Happy Birthday, Mr. President (1962)" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLb982EKQ_zHU",
    workVideos: {
      "Some Like It Hot": "UgjzHp4TVtk",
      "Gentlemen Prefer Blondes": "H69qXOHVS04",
      "The Misfits": "okYdnldx3rc",
      "Happy Birthday, Mr. President": "mqsikkkyy_s",
    },
  },
  "lou-reed": {
    born: "1942",
    died: "2013",
    diedLine: "Died 27 October 2013 in Southampton, New York, aged 71",
    first: "Lou",
    story:
      "The Brooklyn songwriter of the Velvet Underground, Andy Warhol's house band, and of Walk on the Wild Side, which put Candy Darling, Holly Woodlawn and Jackie Curtis on the radio. Dustin Pittman photographed his last Velvets residency upstairs at Max's in 1970, and he and his girlfriend Rachel were the first people to talk to Bebe Buell in Max's back room.",
    timeline: [
      ["1942", "Born on 2 March in Brooklyn, New York"],
      ["1964", "Starts the Velvet Underground with John Cale"],
      ["1967", "The Velvet Underground & Nico, with Andy Warhol's banana on the cover"],
      ["1970", "The Velvets' summer residency upstairs at Max's Kansas City, photographed by Dustin Pittman"],
      ["1972", "Transformer, produced by David Bowie, with Walk on the Wild Side"],
      ["Early 1970s", "With Rachel in Max's back room, the first people to talk to Bebe Buell there"],
      ["1987", "At Andy Warhol's memorial"],
      ["2013", "Dies on 27 October in Southampton, New York, aged 71"],
    ],
    liftedUp: ["Andy Warhol", "Nico", "Velvet Underground"],
    rooms: ["Max's Kansas City"],
    also: { heading: "Around him", names: ["Rachel", "Dustin Pittman", "Bebe Buell", "David Bowie", "Iggy Pop", "Ann Magnuson"] },
    said: [
      { episode: "s04e05", who: "Dustin Pittman", time: "00:31:34", context: "James asks about Dustin's famous photo of Lou", quote: "I photographed Lou when he did upstairs at Max's, a residency in August of '70, and it was amazing because it was so intimate. There was like 30 people there, and Lou would be there with the Velvet Underground and they would play two shows a night, and they would improvise with the songs. You didn't sit there. You danced next to Lou Reed and the Velvet Underground." },
      { episode: "s04e03", who: "Bebe Buell", time: "00:11:54", context: "Bebe's first night in Max's back room", quote: "The first person to speak to me was Lou Reed, and well, it was actually Rachel. He had a girlfriend at the time, this beautiful girl Rachel, and they spoke to me and asked me what was I doing. It was just very sweet." },
      { episode: "s04e10", who: "Ann Magnuson", time: "00:33:44", context: "What made Ann want to go to New York", quote: "Lou Reed, you go further back, it's the New York Dolls. Once I got that record in my hands in West Virginia, there was no going back. It's like, gotta go to New York. Lou Reed, too, you know." },
    ],
    videos: [
      { id: "oG6fayQBm9w", title: "Walk on the Wild Side" },
      { id: "IeMIWCxHgQk", title: "Lou Reed meets the press (1974)" },
      { id: "9wxI4KK9ZYo", title: "Perfect Day (1972)" },
      { id: "ZH96BsL1R3U", title: "Dirty Blvd. (1989)" },
      { id: "uyZJww8GD14", title: "With John Cale on Sunday Night (1989)" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLbyt360bJhGc",
    workVideos: {
      "Transformer": "9wxI4KK9ZYo",
      "New York – Lou Reed": "ZH96BsL1R3U",
      "Songs for Drella": "uyZJww8GD14",
    },
  },
  "michael-hutchence": {
    born: "1960",
    died: "1997",
    diedLine: "Died 22 November 1997 in Sydney, aged 37",
    first: "Michael",
    story:
      "The Sydney singer of INXS who moved like Jim Morrison and Mick Jagger, as Nick Egan puts it. Nick saw him at Madison Square Garden and knew he was a born rock star, designed the band's Kick cover to sell him without losing the band, became a close friend and made the last video INXS did with him.",
    timeline: [
      ["1960", "Born on 22 January in Sydney"],
      ["1977", "INXS starts in Sydney"],
      ["1987", "Kick, with Nick Egan's gatefold cover shot against white; Need You Tonight"],
      ["1990s", "Nick Egan's friend; the band's last video with him is Searching, made by Nick in San Francisco"],
      ["1997", "Dies on 22 November in Sydney, aged 37"],
    ],
    liftedUp: ["Nick Egan", "INXS"],
    rooms: [],
    also: { heading: "Around him", names: ["Kylie Minogue", "Duran Duran"] },
    said: [
      { episode: "s05e04", who: "Nick Egan", time: "00:56:12", context: "Nick goes to see INXS at Madison Square Garden", quote: "When I saw Michael Hutchence, I was like, oh my God, this guy is a rock star. He's a rock star. Why don't we know this?" },
      { episode: "s05e04", who: "Nick Egan", time: "00:59:54", context: "After the Kick cover", quote: "A strong friendship between myself and Michael. And tragically lost him, you know. The last video they ever did was a video I did with them up in San Francisco, for Searching." },
      { episode: "s05e04", who: "James St. James", time: "00:56:54", context: "James on Michael on camera", quote: "The way Michael moved, though. The way he slithered like a snake the minute the camera went on him, it's hard not to realize what a star he is." },
    ],
    videos: [
      { id: "5ziLMLpyUlc", title: "Michael Hutchence, a full interview from 1986" },
      { id: "AIBv2GEnXlc", title: "Never Tear Us Apart (INXS, 1988)" },
      { id: "PTULqzrhBWA", title: "Original Sin (INXS, 1983)" },
      { id: "8nCdnuolfgo", title: "Dogs in Space (1986), trailer" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLY7ty-56LSXI",
    workVideos: {
      "Kick": "AIBv2GEnXlc",
      "INXS": "PTULqzrhBWA",
      "Dogs in Space": "8nCdnuolfgo",
    },
  },
  "ray-bourbon": {
    born: "1902",
    died: "1971",
    diedLine: "Died 19 July 1971 in Brownwood, Texas, aged 68, while in prison",
    aka: "Rae Bourbon",
    first: "Ray",
    story:
      "The drag comedian from Texas who played cabarets from San Francisco to New York, toured in Mae West's shows on Broadway and sold risqué party records from the trunk of their car. In 1956 Ray announced a sex change in Mexico, then ended up convicted over a murder in Texas and died in prison. James once pitched World of Wonder a documentary about it all.",
    timeline: [
      ["1902", "Born Hallie Board Waddell on 11 August in Texarkana, Texas (Ray sometimes said 1892)"],
      ["1933", "Boys Will Be Girls in San Francisco; the film short Hip Zip Hooray"],
      ["1944", "In Mae West's Catherine Was Great on Broadway, then her Diamond Lil on tour until 1950"],
      ["1950s", "Party records, sold from the trunk of the car on the road, as James and Elyssa Maxx Goodman tell it"],
      ["1956", "Says a sex change operation took place in Mexico, and makes it the joke of the next records"],
      ["1968", "Accused over the killing of a Texas kennel owner who was looking after Ray's dogs; convicted, sentenced to 99 years"],
      ["1971", "Dies on 19 July in Brownwood, Texas, aged 68, while in prison"],
    ],
    liftedUp: ["Mae West"],
    rooms: ["Carnegie Hall"],
    also: { heading: "Who tells the story", names: ["Elyssa Maxx Goodman", "James St. James"] },
    said: [
      { episode: "s04e11", who: "James St. James", time: "00:37:25", context: "James on the documentary he once pitched to World of Wonder", quote: "Ray Bourbon is a fascinating, fascinating character. Sometimes it's R-A-E. Sometimes it's R-A-Y. I'm hesitant to even use pronouns because I don't know whether they were trans, drag, straight, gay. I can't quite pinpoint anything about this character." },
      { episode: "s04e11", who: "Elyssa Maxx Goodman", time: "00:37:48", context: "Elyssa on Ray's act", quote: "Ray Bourbon is another very interesting person and was, at least at the beginning of their career, performing in drag across the country at different cabarets, places like San Francisco, places like Chicago, places like New York. It was very much a comedy act, and at one point had comedy records, or party records as they were known at the time." },
      { episode: "s04e11", who: "Elyssa Maxx Goodman", time: "00:38:28", context: "What came later", quote: "Ray at one point either transitioned or said they transitioned, and would then make comedy albums with their transition as the butt of the joke. But was a working and established performer for many, many years." },
    ],
    videos: [
      { id: "titaAYupDJQ", title: "Hip Zip Hooray (1933) with Ray Bourbon" },
      { id: "vWsdz3po9oo", title: "Trombone Trixie, a 78 rpm record" },
    ],
    workVideos: {
      "Hip Zip Hooray": "titaAYupDJQ",
    },
  },
  "diana-mitford": {
    born: "1910",
    died: "2003",
    diedLine: "Died 11 August 2003 in Paris, aged 93",
    aka: "Diana Mosley",
    first: "Diana",
    story:
      "One of the six Mitford sisters and Daphne Guinness's grandmother. She married Bryan Guinness, then in 1936 the British fascist leader Oswald Mosley, in Joseph Goebbels's drawing room with Hitler there, and was locked up in Holloway in the war. Daphne was with her for her last four days and calls her the voice of reason in her childhood.",
    timeline: [
      ["1910", "Born on 17 June in London, one of the six Mitford sisters"],
      ["1929", "Marries Bryan Guinness; their son Jonathan is Daphne Guinness's father"],
      ["1936", "Marries Oswald Mosley in Berlin, in Joseph Goebbels's drawing room, with Hitler there"],
      ["1940", "Interned in Holloway Prison until 1943"],
      ["1950", "Settles in France, at the Temple de la Gloire in Orsay"],
      ["1980", "Her book The Duchess of Windsor"],
      ["2003", "Dies on 11 August in Paris, aged 93, with Daphne at her side"],
    ],
    liftedUp: ["Daphne Guinness", "Jonathan Guinness"],
    rooms: [],
    also: { heading: "Around her", names: ["Nancy Mitford", "Oswald Mosley", "Duchess of Windsor"] },
    said: [
      { episode: "s04e01", who: "Daphne Guinness", time: "00:20:52", context: "James asks Daphne about her grandmother", quote: "I was with her when she died. I was the only person with her for four days." },
      { episode: "s04e01", who: "Daphne Guinness", time: "00:21:12", context: "Daphne on her childhood", quote: "My grandmother was probably the only person, I mean, she was sort of the voice of reason in my bizarre life that I was leading, because there were so many children and cousins and whatever, but I was rather a sort of latchkey kid from a young age." },
      { episode: "s04e01", who: "James St. James", time: "00:20:58", context: "James holds up her book", quote: "It's funny. I see your face in hers. I have her book right here, the one she wrote." },
    ],
    videos: [
      { id: "lzkbouKG830", title: "Diana Mosley interviewed on Good Afternoon (Thames Television)" },
      { id: "us_3hoWfrfQ", title: "Diana Mosley on Wallis Simpson (1980)" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLKY1pXOSav6I",
    workVideos: {
      "The Duchess of Windsor (Diana Mosley)": "us_3hoWfrfQ",
    },
  },
  "joan-rivers": {
    born: "1933",
    died: "2014",
    diedLine: "Died 4 September 2014 in New York, aged 81",
    first: "Joan",
    story:
      "The Brooklyn comedian who started in the Greenwich Village clubs, became the first woman to host a late-night network talk show, and had the club kids on her daytime show, where Michael Alig sent Richie Rich to compere a club kid fashion show. Michael Musto says she hated an empty calendar page, and James waved her straight in on the World's opening night.",
    timeline: [
      ["1933", "Born Joan Alexandra Molinsky on 8 June in Brooklyn"],
      ["Early 1960s", "Comedy in Greenwich Village clubs; the Bon Soir is one of the places she starts, Brian Belovitch says"],
      ["1965", "First Tonight Show with Johnny Carson"],
      ["1986", "The Late Show on Fox, the first late-night network talk show hosted by a woman"],
      ["Late 1980s", "James waves her in at the door on the World's opening night"],
      ["1989", "The Joan Rivers Show; the club kids come on with Michael Alig, Leigh Bowery and Amanda Lepore"],
      ["2010", "Fashion Police on E!"],
      ["2014", "Dies on 4 September in New York, aged 81"],
    ],
    liftedUp: ["Leigh Bowery", "Richie Rich", "Amanda Lepore"],
    rooms: ["Bon Soir", "World"],
    also: { heading: "Around her", names: ["Michael Alig", "Michael Musto", "Brian Belovitch", "James St. James", "Ernie Glam"] },
    said: [
      { episode: "s01e02", who: "Michael Musto", time: "00:50:26", context: "Michael on his crazed schedule", quote: "I thrived on it and I always thought I could never stand downtime. Joan Rivers was the same way. She hated an empty calendar page." },
      { episode: "s02e08", who: "James St. James", time: "00:23:23", context: "James at the door on the World's opening night", quote: "I'm standing on the apple box, and there's a huge sea of people. I mean, a thousand people out there trying to get in. And Joan Rivers comes, oh, Joan, darling, come in. And Brooke Shields, Brooke, darling, yes, yes, yes." },
      { episode: "s04e08", who: "Richie Rich", time: "00:27:09", context: "Richie's first talk show", quote: "Michael thrust me onto the Joan Rivers show. Like, of course, I know who she is. And he's like, you're gonna emcee a fashion show with all the club kids." },
      { episode: "s02e10", who: "Brian Belovitch", time: "00:11:33", context: "Brian on the Bon Soir", quote: "The Bon Soir was a tiny little club on 8th Street. You would go down the stairs and there was a little postage-size dance floor and a little stage. It was in the basement. And Barbra Streisand, Woody Allen, Joan Rivers, all got their start there." },
    ],
    videos: [
      { id: "srtES-HebG0", title: "Joan Rivers returns to The Tonight Show" },
      { id: "MckrtLdSIxs", title: "The Late Show Starring Joan Rivers, the first night (1986)" },
      { id: "tEDp8M3gSQk", title: "Rabbit Test (1978), trailer" },
      { id: "eM4zqYR_lKg", title: "Joan Rivers: A Piece of Work (2010), trailer" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLOTq_ov0irDg",
    workVideos: {
      "Rabbit Test": "tEDp8M3gSQk",
      "The Late Show Starring Joan Rivers": "MckrtLdSIxs",
      "Joan Rivers: A Piece of Work": "eM4zqYR_lKg",
    },
  },
  "quentin-crisp": {
    born: "1908",
    died: "1999",
    diedLine: "Died 21 November 1999 in Manchester, England, aged 90",
    aka: "Denis Charles Pratt",
    first: "Quentin",
    story:
      "The English writer of The Naked Civil Servant who moved to a tiny room on East 3rd Street in 1981 and never turned down an invitation. Sting wrote Englishman in New York about Quentin; Trey Speegle called Quentin a great aunt and threw the 90th birthday party, with John Waters at Quentin's feet.",
    timeline: [
      ["1908", "Born Denis Charles Pratt on 25 December in Sutton, Surrey"],
      ["1968", "The Naked Civil Servant, the memoir; the television film follows in 1975"],
      ["1978", "The one-man show sells out the Duke of York's Theatre in London"],
      ["1981", "Moves to New York, to a small room at 46 East 3rd Street"],
      ["1980s", "Talks at Straight to Hell on Sunday nights at the Pyramid Club"],
      ["1987", "Sting's Englishman in New York"],
      ["1992", "Plays Queen Elizabeth I in Orlando"],
      ["1998", "Trey Speegle throws the 90th birthday party; John Waters sits at Quentin's feet"],
      ["1999", "Dies on 21 November in Manchester, on tour in England, aged 90"],
    ],
    liftedUp: ["Trey Speegle", "Sting"],
    rooms: ["Pyramid Club", "Phoebe's"],
    also: { heading: "Around Quentin", names: ["John Waters", "Fran Lebowitz", "Rufus Wainwright", "Straight to Hell", "Manhattan Cable", "Orlando"] },
    said: [
      { episode: "s04e07", who: "Trey Speegle", time: "00:44:41", context: "Trey on calling Quentin", quote: "You would call him on the phone, it was always the same introduction. Hello? Oh, hello, how are you? I'm fine. How are you? Oh, I've gone on living in spite of everything." },
      { episode: "s04e07", who: "Trey Speegle", time: "00:50:39", context: "The 90th birthday party", quote: "He was really from a different time in so many different ways. And I remember at that party, his 90th birthday party, John Waters sitting at his feet. He was on a chaise lounge and talking, and there were people kind of surrounding him as though Oscar Wilde had just come back." },
      { episode: "s04e07", who: "Fenton Bailey", time: "00:45:41", context: "Fenton and Randy's first Manhattan Cable pieces", quote: "Randy and I, we have an interview with him from '91 when we started doing Manhattan Cable. He was in that diner on the Bowery, Phoebe's. And he was like, New York is always burning down." },
    ],
    videos: [
      { id: "34GW5edcyy4", title: "Quentin Crisp interviewed on Good Afternoon (1975)" },
      { id: "SaXPFuIXpk4", title: "Quentin Crisp on Letterman, 1982–83" },
      { id: "d27gTrPPAyk", title: "Sting, Englishman in New York (1987)" },
      { id: "auaDgrLzUW0", title: "Resident Alien (1990), excerpts" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLRSrjjTuJng8",
    workVideos: {
      "Sting – 'Englishman in New York'": "d27gTrPPAyk",
      "Resident Alien": "auaDgrLzUW0",
    },
  },
  "fred-rothbell-mista": {
    born: "?",
    died: "2009",
    diedLine: "Died 25 February 2009, after a long AIDS-related illness",
    first: "Fred",
    story:
      "The host of the Limelight's upstairs library, the VIP room where everybody ended up every night, from Billy Idol to Drew Barrymore. Peter Gatien says that by the end of the night Fred had art dealers, Wall Street guys and rockers sharing couches. Fred also sang as Rocco Primavera with Tish & Snooky as his New Jersey Nightingales, and later opened the Apocalypse Lounge in the East Village.",
    timeline: [
      ["1983", "Gives parties at the Limelight with Christina Visca, who still has the 1983 invitation"],
      ["1980s", "Runs the upstairs library, the Limelight's VIP room, for many years"],
      ["1980s", "Sings as Rocco Primavera, a lounge-singer spoof, with Tish & Snooky as his New Jersey Nightingales"],
      ["1980s", "Helps Gabriel Rotello with Downtown Dukes and Divas"],
      ["2000s", "Opens the Apocalypse Lounge, an East Village artists' bar"],
      ["2009", "Dies on 25 February"],
    ],
    liftedUp: ["Tish and Snooky", "Christina Visca"],
    rooms: ["Limelight"],
    also: { heading: "In the library", names: ["Peter Gatien", "Billy Idol", "Drew Barrymore", "Gabriel Rotello", "Downtown Dukes and Divas"] },
    said: [
      { episode: "s01e04", who: "Peter Gatien", time: "00:28:23", context: "Peter on the crowd in the library", quote: "You have some business Wall Street guys, and then you'd have some rock and roll people. And Fred was so good, by the end of the night, a lot of these people would actually be talking to each other, sitting in each other's couches. Fred was really good." },
      { episode: "s01e04", who: "James St. James", time: "00:28:36", context: "James on Fred", quote: "Fred was a character. Fred was somebody who would talk to a prince and a busboy. He treated everybody the same and everybody loved him." },
      { episode: "s05e10", who: "Tish & Snooky", time: "00:13:19", context: "Singing with Fred as his New Jersey Nightingales", quote: "Sometimes we would get so mad at him, too. But then he'd charm his way back into our hearts, and he was so funny." },
    ],
    videos: [{ id: "C65QmVzBE5Q", title: "With Fred Rothbell-Mista in the Limelight dressing room (1986)" }],
  },
  "gala-dali": {
    born: "1894",
    died: "1982",
    diedLine: "Died 10 June 1982 in Port Lligat, Catalonia, aged 87",
    aka: "Elena Ivanovna Diakonova",
    first: "Gala",
    story:
      "The Russian-born muse who left the poet Paul Éluard for Salvador Dalí and ran his life and business for fifty years, the Madonna in his paintings. Guests who met them at the St. Regis remember a wonderful Dalí and a standoffish Gala: she said hello to Bebe Buell and went off to another room, and Joey Arias found her cutting a man's moustache with big scissors.",
    timeline: [
      ["1894", "Born Elena Ivanovna Diakonova on 7 September in Kazan, Russia"],
      ["1917", "Marries the poet Paul Éluard"],
      ["1929", "Meets Salvador Dalí in Cadaqués and stays with him"],
      ["1934", "Marries Dalí; again in church in 1958"],
      ["1949", "The Madonna of Port Lligat, with Gala as the Madonna"],
      ["1968", "Dalí buys her the castle of Púbol"],
      ["1970s", "With Dalí at the St. Regis in New York when Bebe Buell comes up; Joey Arias has dinner with them"],
      ["1982", "Dies on 10 June in Port Lligat, aged 87, and is buried at Púbol"],
    ],
    liftedUp: ["Salvador Dalí"],
    rooms: ["Plaza Hotel"],
    also: { heading: "Who met her", names: ["Joey Arias", "Bebe Buell", "Daphne Guinness", "Truman Capote", "Amanda Lear"] },
    said: [
      { episode: "s01e10", who: "Joey Arias", time: "00:35:00", context: "Joey's dinner with Dalí and Gala", quote: "We went to the Palm Court, and there was Gala with the big pair of scissors cutting this man's mustache, and Dalí's sitting in a big chair." },
      { episode: "s04e03", who: "Bebe Buell", time: "00:20:29", context: "Bebe's afternoon at the St. Regis", quote: "Dalí was very obsessed with her. I mean, I think he was in love with her or something. Gala didn't even really hang out. She sort of said hello and then went off to another room." },
      { episode: "s04e01", who: "Daphne Guinness", time: "00:18:58", context: "Daphne's childhood summers near Cadaqués", quote: "She didn't like children. Dalí was good, he was actually more approachable. But Gala did not like children." },
      { episode: "s04e01", who: "James St. James", time: "00:19:45", context: "James on what every guest says", quote: "It's funny because Dalí and Gala come up time and again on our show, and everybody says sort of the same thing. Dalí was wonderful, but Gala was very standoffish and very unapproachable." },
    ],
    videos: [
      { id: "FaQ6ZlGR11U", title: "Salvador and Gala Dalí interviewed" },
      { id: "klkUiEQ4bb0", title: "The strangest love story in the history of art: Gala and Dalí" },
      { id: "lfJjj7pHvQc", title: "Púbol, Gala Dalí's castle" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLLKwa2PhzgxA",
    workVideos: {
      "Púbol": "lfJjj7pHvQc",
    },
  },
  // In memoriam round 2, batch 4 (15 Dec 2026, daily run). A–Z pages turned into In memoriam pages, keeping what was on
  // them. Facts: Wikipedia, read 15 Dec 2026; Gabriel Trupin: San Francisco Chronicle, 23 Jun 2016, and IMDb.
  // Quotes: the episode transcripts, max 2 per person.
  "tina-turner": {
    born: "1939",
    died: "2023",
    diedLine: "Died 24 May 2023 at home in Küsnacht, Switzerland, aged 83",
    aka: "Anna Mae Bullock",
    first: "Tina",
    story:
      "The singer born Anna Mae Bullock in Tennessee, who left Ike in 1976 and came back on her own with Private Dancer. Michael Schmidt made her a crystal dress she first turned down, until Herb Ritts said he would pay for it, and then she loved it. His love for her goes back to Kansas City, where at 16 he put up posters all over town for her Topeka show in exchange for two tickets.",
    timeline: [
      ["1939", "Born Anna Mae Bullock on 26 November in Brownsville, Tennessee"],
      ["1960s", "Lead singer of the Ike & Tina Turner Revue"],
      ["1971", "Proud Mary"],
      ["1976", "Leaves Ike in July"],
      ["Early 1980s", "On a small tour after leaving Ike; 16-year-old Michael Schmidt makes posters for her Topeka show and gets two tickets"],
      ["1984", "Private Dancer and What's Love Got to Do with It"],
      ["1990s", "Michael Schmidt's crystal dress, photographed by Herb Ritts"],
      ["2013", "Becomes a Swiss citizen"],
      ["2023", "Dies on 24 May at home in Küsnacht, Switzerland, aged 83"],
    ],
    liftedUp: ["Michael Schmidt", "Herb Ritts"],
    rooms: [],
    also: { heading: "Around her", names: ["Cher", "Ike Turner", "Larry Tee", "Nelson Sullivan"] },
    said: [
      { episode: "s02e06", who: "Michael Schmidt", time: "00:30:36", context: "Michael on the Herb Ritts picture she signed for him", quote: "She signed it. She said, Michael, a great body deserves a great dress. Love Tina. And she's so right." },
      { episode: "s02e06", who: "Michael Schmidt", time: "00:29:37", context: "The crystal dress she didn't want at first", quote: "We told Tina about it and she said, oh, no, I don't want to do that. I've done a million of those. So Herb took me aside and he said, listen, just do it. I will pay for it. I believe in you." },
    ],
    videos: [
      { id: "VthniDxdNNM", title: "From the archives: Tina Turner on a life of suffering and triumph" },
      { id: "d4QnalIHlVc", title: "Private Dancer (1984)" },
      { id: "uj0wPrN_Y_4", title: "Ike & Tina Turner, River Deep – Mountain High (1966)" },
      { id: "oGpFcHTxjZs", title: "What's Love Got to Do with It (1984)" },
      { id: "w9IkVtLvflU", title: "TINA (HBO, 2021), trailer" },
      { id: "XTGAUceXotA", title: "Tina – The Tina Turner Musical, West End trailer" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLLTMHlX7CHSc",
    workVideos: {
      "Private Dancer": "d4QnalIHlVc",
      "River Deep – Mountain High": "uj0wPrN_Y_4",
      "TINA – the HBO documentary": "w9IkVtLvflU",
      "Tina: The Tina Turner Musical": "XTGAUceXotA",
    },
  },
  "brigid-berlin": {
    born: "1939",
    died: "2020",
    diedLine: "Died 17 July 2020 in Manhattan, aged 80",
    aka: "Brigid Polk",
    first: "Brigid",
    story:
      "The daughter of Hearst chairman Richard E. Berlin who became one of Andy Warhol's closest superstars, and who taped and photographed everything. Her phone calls with Andy became the play Pork, with Cherry Vanilla in the part based on her; Jayne County says she was furious that her private talks about her mother were used. Years later Cherry met her doing needlepoint at a charity event, a fine Upper East Side lady.",
    timeline: [
      ["1939", "Born on 6 September in Manhattan, daughter of Hearst chairman Richard E. Berlin"],
      ["1966", "Chelsea Girls"],
      ["1971", "Pork, made from her taped phone calls with Andy, plays La MaMa and then London"],
      ["1972", "Her tape of the Velvet Underground comes out as Live at Max's Kansas City"],
      ["1975", "Starts at Interview magazine, transcribing tapes, until long after Andy's death"],
      ["1987", "In the front pew at Andy Warhol's memorial"],
      ["1998", "A small part in John Waters's Pecker"],
      ["2020", "Dies on 17 July in Manhattan, aged 80"],
    ],
    liftedUp: ["Andy Warhol"],
    rooms: ["Max's Kansas City"],
    also: { heading: "Around her", names: ["Pork", "Cherry Vanilla", "Jayne County", "Tony Ingrassia", "Viva", "Interview magazine"] },
    said: [
      { episode: "s03e05", who: "Cherry Vanilla", time: "00:41:15", context: "Cherry played the Pork part based on her", quote: "When I met her years later and she was doing her needlepoint at a charity event, I was like, my God, she's a fine Upper East Side lady. But she had been wild, of course, in the Warhol days." },
      { episode: "s02e02", who: "Jayne County", time: "00:25:39", context: "Fenton asks if Brigid was angry about Pork", quote: "She was furious. He'd taken a whole bunch of conversations with her talking about her mother. He'd taken all her private conversations." },
    ],
    videos: [
      { id: "sM7irUBlP3s", title: "Brigid Berlin | Artifacts" },
      { id: "_d7KNUnJF4o", title: "Pie in the Sky: The Brigid Berlin Story (trailer)" },
      { id: "4sKGmIKctVA", title: "Brigid Berlin on her Polaroids (Strand Book Store)" },
      { id: "i17g3wPDfa4", title: "Bob Colacello, Brigid Berlin and Vincent Fremont on Andy Warhol (Strand Book Store)" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLNy0-mIxwTfI",
    workVideos: {
      "Pie in the Sky: The Brigid Berlin Story": "_d7KNUnJF4o",
      "Brigid Berlin: Polaroids": "4sKGmIKctVA",
    },
  },
  "gabriel-trupin": {
    born: "1969",
    died: "1995",
    diedLine: "Died in 1995 of AIDS, aged 26",
    first: "Gabriel",
    story:
      "The San Francisco dancer on Madonna's Blond Ambition tour. In Truth or Dare, Luis Xtravaganza Camacho dared Slam to kiss him, and that kiss became, as Luis puts it, a watershed moment and the bane of Gabriel's existence. He had asked Madonna not to use it; he and two other dancers later sued over the film and settled. He died before the dancers told their story again in Strike a Pose.",
    timeline: [
      ["1969", "Born"],
      ["1990", "Dances on Madonna's Blond Ambition World Tour"],
      ["1990", "On tour, Luis Xtravaganza Camacho dares Slam to kiss him in a game of truth or dare, filmed for the documentary"],
      ["1991", "Truth or Dare comes out with his kiss with Slam, which he had asked her not to use"],
      ["1992", "Sues over the film with two other dancers; the case is settled"],
      ["1995", "Dies of AIDS, aged 26"],
      ["2016", "Strike a Pose tells the dancers' story; his mother takes part"],
    ],
    liftedUp: ['Luis "Xtravaganza" Camacho', 'Salim "Slam" Gauwloos'],
    rooms: [],
    also: { heading: "Around him", names: ["Madonna", "Truth or Dare", "Strike a Pose", "Blond Ambition World Tour"] },
    said: [
      { episode: "s01e08", who: "Luis Xtravaganza Camacho", time: "00:47:05", context: "Luis on the kiss in Truth or Dare", quote: "The thing that became Gabriel's, you know, the bane of his existence was really this watershed moment where you see these two beautiful humans, just beautiful, beautiful boys." },
      { episode: "s01e08", who: "Luis Xtravaganza Camacho", time: "00:48:11", context: "Luis on Gabriel's mother", quote: "Even his mom today was like, as much as I hate that moment for my son, I now acknowledge that that moment was a really important moment. And I only hope that Gabriel saw that and realized that before he passed." },
      { episode: "s01e08", who: "James St. James", time: "00:45:51", context: "James on what the kiss meant in pop culture", quote: "It was one of the first times you saw two men just kissing and having fun." },
    ],
    videos: [
      { id: "MuIFqNu9mgQ", title: "Strike a Pose (2016), trailer" },
      { id: "jI4IkU7VMKM", title: "Madonna: Truth or Dare (1991), trailer" },
      { id: "Dvn20lamOzM", title: "Lawsuit against Madonna by dancers for Truth or Dare (Entertainment Tonight, January 1992)" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLIS81SUSV8l0",
    workVideos: {
      "Strike a Pose": "MuIFqNu9mgQ",
      "Truth or Dare": "jI4IkU7VMKM",
    },
  },
  "ethel-merman": {
    born: "1908",
    died: "1984",
    diedLine: "Died 15 February 1984 at home in Manhattan, aged 76",
    aka: "Ethel Agnes Zimmermann",
    first: "Ethel",
    story:
      "The Broadway belter from Astoria, Queens, star of Anything Goes, Annie Get Your Gun and Gypsy, who made a disco album at 71. Richard Boch saw her at the Ballroom on West Broadway, his first bartending job: a bar, a restaurant and a cabaret, SoHo's own Reno Sweeney, where, he says, it just seemed natural that Ethel would walk in.",
    timeline: [
      ["1908", "Born Ethel Agnes Zimmermann on 16 January in Astoria, Queens"],
      ["1934", "Reno Sweeney in Cole Porter's Anything Goes"],
      ["1946", "Annie Oakley in Annie Get Your Gun"],
      ["1959", "Rose in Gypsy"],
      ["1979", "The Ethel Merman Disco Album"],
      ["Late 1970s", "Comes to see shows at the Ballroom on West Broadway, where Richard Boch tends bar"],
      ["1984", "Dies on 15 February at home in Manhattan, aged 76"],
    ],
    liftedUp: ["Richard Boch"],
    rooms: ["The Ballroom (SoHo)", "Reno Sweeney"],
    said: [
      { episode: "s02e11", who: "Richard Boch", time: "00:10:35", context: "Richard on the Ballroom", quote: "So we're talking about an anything goes kind of time. So Ethel Merman being loud or even Ethel Merman being there, it just seemed natural that Ethel would walk into the bar. She was supposed to be there." },
      { episode: "s02e11", who: "Richard Boch", time: "00:11:00", context: "Not a regular, Richard adds", quote: "But yes, Ethel Merman made appearances at the Ballroom to see different shows or different revues, whatever was happening there." },
      { episode: "s02e11", who: "James St. James", time: "00:08:58", context: "James on Richard's first job", quote: "I can't believe I'm two degrees of separation from someone who saw Ethel Merman." },
    ],
    videos: [
      { id: "TFLM1z4v1pI", title: "Ethel Merman: There's No Business Like Show Business (The Ed Sullivan Show)" },
      { id: "oCGwPtw-bug", title: "There's No Business Like Show Business, from The Ethel Merman Disco Album (1979)" },
      { id: "whmTaCmjcU8", title: "Everything's Coming Up Roses, from Gypsy (1960)" },
      { id: "K0OYC61K-o8", title: "An Annie Get Your Gun medley (The Ed Sullivan Show)" },
      { id: "5D1LhV7GTmQ", title: "Call Me Madam (1953), trailer" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLDVvmjYwi770",
    workVideos: {
      "The Ethel Merman Disco Album": "oCGwPtw-bug",
      "Gypsy: A Musical Fable": "whmTaCmjcU8",
      "Annie Get Your Gun": "K0OYC61K-o8",
      "Call Me Madam": "5D1LhV7GTmQ",
    },
  },
  "jayne-mansfield": {
    born: "1933",
    died: "1967",
    diedLine: "Died 29 June 1967 in a car crash in Louisiana, aged 34",
    aka: "Vera Jayne Palmer",
    first: "Jayne",
    story:
      "The Hollywood blonde of The Girl Can't Help It, who lived in a pink palace on Sunset Boulevard. Downtown loved her for being trashier than Marilyn: John Sex preferred her, Club 57 ran her movies, Keni Valenti was obsessed with her and saw her in the young Amanda Lepore, and Rudolf and Michael Musto both compared Dianne Brill to her.",
    timeline: [
      ["1933", "Born Vera Jayne Palmer on 19 April in Bryn Mawr, Pennsylvania"],
      ["1955", "Rita Marlowe in Will Success Spoil Rock Hunter? on Broadway"],
      ["1956", "The Girl Can't Help It"],
      ["1957", "Buys the Pink Palace on Sunset Boulevard"],
      ["1964", "Her daughter Mariska Hargitay is born"],
      ["1967", "Dies on 29 June in a car crash on the way to New Orleans, aged 34"],
      ["Late 1970s", "Her movies run in Tom Scully's film programme at Club 57"],
    ],
    liftedUp: ["Dianne Brill", "Amanda Lepore"],
    rooms: ["Club 57"],
    also: { heading: "Who loved her", names: ["John Sex", "April Palmieri", "Keni Valenti", "Chi Chi Valenti & Johnny Dynell", "Tom Scully", "Ann Magnuson", "Michael Musto", "Rudolf Piper", "Marilyn Monroe", "The Girl Can't Help It"] },
    said: [
      { episode: "s05e08", who: "April Palmieri", time: "00:14:07", context: "April on John Sex's platinum look", quote: "So I said to him, do you like Marilyn Monroe? And he said, I prefer Jayne Mansfield. She's so much trashier. So he was more of a campy person." },
      { episode: "s06e03", who: "Chi Chi Valenti", time: "00:17:29", context: "Chi Chi on Keni Valenti and the young Amanda Lepore", quote: "I remember that Keni was obsessed by Jayne Mansfield, and he saw in Amanda the seeds of what she would later become." },
      { episode: "s04e10", who: "Ann Magnuson", time: "00:36:09", context: "Ann on Tom Scully's film nights at Club 57", quote: "That moved into Jayne Mansfield movies and Russ Meyer and also the Monster Movie Club, which was every Tuesday." },
    ],
    videos: [
      { id: "O7RmQbzhfcI", title: "Jayne Mansfield interview clip, 1960" },
      { id: "6iSFyixvNps", title: "Will Success Spoil Rock Hunter? (1957), trailer" },
      { id: "mW2YW6yV5nU", title: "The Wayward Bus (1957), trailer" },
      { id: "uce9xJS8Q_Q", title: "Jayne Mansfield plays Malagueña (The Ed Sullivan Show)" },
      { id: "-7j7LkPR5Yc", title: "Shakespeare, Tchaikovsky & Me (1964)" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLdpf4VB7X4xs",
    workVideos: {
      "Will Success Spoil Rock Hunter?": "6iSFyixvNps",
      "The Wayward Bus": "mW2YW6yV5nU",
      "Shakespeare, Tchaikovsky & Me": "-7j7LkPR5Yc",
    },
  },
  "anthony-perkins": {
    born: "1932",
    died: "1992",
    diedLine: "Died 12 September 1992 in Los Angeles, of AIDS-related causes, aged 60",
    first: "Perkins",
    story:
      "The Manhattan-born actor who played Norman Bates in Hitchcock's Psycho. When Christopher Makos first came to New York he dated him for four or five years, while Tony's partner was the dancer Grover Dale, and started travelling to Paris with him, which Makos calls a wonderful education about life. In 1973 Perkins married the photographer Berry Berenson.",
    timeline: [
      ["1932", "Born on 4 April in Manhattan"],
      ["1958", "Tony nomination for Look Homeward, Angel"],
      ["1960", "Norman Bates in Psycho"],
      ["1964", "Starts a seven-year relationship with the dancer Grover Dale"],
      ["1973", "Marries the photographer Berry Berenson"],
      ["1983", "Psycho II"],
      ["1992", "Dies on 12 September in Los Angeles, of AIDS-related causes, aged 60"],
    ],
    liftedUp: ["Christopher Makos"],
    rooms: [],
    also: { heading: "Around him", names: ["Grover Dale"] },
    said: [
      { episode: "s05e06", who: "Christopher Makos", time: "00:19:35", context: "Makos on moving from the literary crowd to the art crowd", quote: "There's a big transition there too, because I dated Tony Perkins, the actor, for like four or five years. And that's when I first came to New York." },
      { episode: "s05e06", who: "Christopher Makos", time: "00:20:07", context: "What those years gave him", quote: "That's how I had this wonderful education about life, 'cause that's when I really started traveling to Paris, 'cause he was a movie star." },
    ],
    videos: [
      { id: "NCeVBIEPZDQ", title: "Anthony Perkins on playing Norman Bates in Psycho (The Tonight Show)" },
      { id: "gZvExs15jMM", title: "Friendly Persuasion (1956), trailer" },
      { id: "BwVKSGu8wEA", title: "Psycho (1960), trailer" },
      { id: "pRIYpLDjcjg", title: "Goodbye Again (1961), trailer" },
      { id: "ae3-01zSQOs", title: "The Trial (1962), trailer" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLYzwnRcTXues",
    workVideos: {
      "Friendly Persuasion": "gZvExs15jMM",
      "Psycho": "BwVKSGu8wEA",
      "Goodbye Again": "pRIYpLDjcjg",
      "The Trial": "ae3-01zSQOs",
    },
  },
  "billie-holiday": {
    born: "1915",
    died: "1959",
    diedLine: "Died 17 July 1959 in New York City, aged 44",
    aka: "Eleanora Fagan",
    first: "Billie",
    story:
      "Lady Day, the Philadelphia-born jazz singer of Strange Fruit. Patricia Field sat on the floor at her feet when she was the guest on a friend's mother's Harlem radio show. Joey Arias sang like her in private as a kid, Andy Warhol was told he had to hear it, and in 1986 Joey came out as Billie at the Limelight.",
    timeline: [
      ["1915", "Born Eleanora Fagan on 7 April in Philadelphia"],
      ["1939", "Records Strange Fruit"],
      ["1948", "Sold-out comeback concert at Carnegie Hall"],
      ["1950s", "A guest on a Harlem radio show, with the young Patricia Field sitting at her feet"],
      ["1956", "Her autobiography, Lady Sings the Blues"],
      ["1959", "Dies on 17 July in New York, aged 44"],
    ],
    liftedUp: ["Joey Arias", "Patricia Field"],
    rooms: ["Limelight", "Carnegie Hall"],
    also: { heading: "Who carried her on", names: ["Andy Warhol", "Wigstock"] },
    said: [
      { episode: "s03e01", who: "Patricia Field", time: "00:06:18", context: "Pat on going up to Harlem as a teenager", quote: "The mother of one of these friends had a radio show that she broadcasted out of Harlem. One time her guest was Billie Holiday. I was sitting on the floor at her feet. It was unbelievable. I could never forget that." },
      { episode: "s01e10", who: "Joey Arias", time: "00:42:46", context: "James asks how Joey knew Billie was inside him", quote: "That voice, I want that voice. I want that sound. So I used to listen to the way she carried on." },
      { episode: "s01e10", who: "Joey Arias", time: "00:42:57", context: "Joey's first years in New York", quote: "It was very private. That was when I was a kid, and I come to New York and I remember somebody said to Andy, Andy, you should hear Joey sing like Billie Holiday." },
    ],
    videos: [
      { id: "88x5vdh8nQY", title: "Rare Billie Holiday interview, part 1" },
      { id: "mp349H8G0XQ", title: "God Bless the Child (1941)" },
      { id: "rQyM7FFwAwE", title: "Fine and Mellow, with Lester Young, on The Sound of Jazz (CBS, 1957)" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLOBUzQjFPxQA",
    workVideos: {
      "God Bless the Child": "mp349H8G0XQ",
      "The Sound of Jazz": "rQyM7FFwAwE",
    },
  },
  "jacqueline-kennedy-onassis": {
    born: "1929",
    died: "1994",
    diedLine: "Died 19 May 1994 at home in Manhattan, aged 64",
    aka: "Jacqueline Lee Bouvier",
    first: "Jackie",
    story:
      "The First Lady who came back to New York, married Aristotle Onassis, became a book editor and led the fight to save Grand Central Terminal. Joey Arias was her stylist at Fiorucci, James St. James says a Garbo sighting at Bloomingdale's was like seeing her, and to William Norwich she was always Mrs. Onassis: she never said call me Jackie.",
    timeline: [
      ["1929", "Born Jacqueline Lee Bouvier on 28 July in Southampton, New York"],
      ["1953", "Marries John F. Kennedy"],
      ["1961", "First Lady, until November 1963"],
      ["1968", "Marries Aristotle Onassis on Skorpios"],
      ["1970s", "Leads the campaign to save Grand Central Terminal"],
      ["Late 1970s", "A book editor at Viking, then Doubleday; Joey Arias styles her at Fiorucci"],
      ["1994", "Dies on 19 May at home in Manhattan, aged 64"],
    ],
    liftedUp: ["Joey Arias", "William Norwich"],
    rooms: ["Fiorucci"],
    also: { heading: "Around her", names: ["Brooke Astor", "Greta Garbo", "Bloomingdale's", "Calvin Klein", "Gloria Vanderbilt"] },
    said: [
      { episode: "s01e10", who: "Joey Arias", time: "00:12:10", context: "Joey's job at Fiorucci", quote: "And so I became a stylist to Jackie Onassis. And I remember like Calvin Klein coming in there looking what the hip jeans were, because he was looking for jeans." },
      { episode: "s06e08", who: "William Norwich", time: "00:26:00", context: "William on the grand ladies of New York society", quote: "Mrs. Astor never said call me Brooke. And same thing with Mrs. Onassis. Mrs. Onassis never said call me Jackie." },
    ],
    videos: [
      { id: "NS9ZfsjjN6I", title: "Jackie Kennedy interview (24 March 1961)" },
      { id: "Iabms-SJZlU", title: "Biography: Jacqueline Kennedy Onassis" },
      { id: "9a09VxtwWIw", title: "A Tour of the White House with Mrs. John F. Kennedy (CBS, 1962)" },
      { id: "ro3EiPhbjTA", title: "At a news conference to save Grand Central Terminal (30 January 1975)" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLKI16oV93j74",
    workVideos: {
      "A Tour of the White House with Mrs. John F. Kennedy": "9a09VxtwWIw",
    },
  },
  "janis-joplin": {
    born: "1943",
    died: "1970",
    diedLine: "Died 4 October 1970 in Los Angeles, aged 27",
    first: "Janis",
    story:
      "The Port Arthur, Texas singer who came out of San Francisco with Big Brother and the Holding Company and broke through at Monterey in 1967. In New York she sat at the round table in the back room at Max's Kansas City, where Jayne County watched her sign for everyone's food and drinks, and she once lived in the middle one of the Hotel Chelsea rooms that are now Susanne Bartsch's home.",
    timeline: [
      ["1943", "Born on 19 January in Port Arthur, Texas"],
      ["1966", "Joins Big Brother and the Holding Company in San Francisco"],
      ["1967", "Monterey Pop Festival"],
      ["1968", "Cheap Thrills goes to number one"],
      ["Late 1960s", "At the round table in the back room of Max's Kansas City, Jayne County remembers"],
      ["1969", "Woodstock"],
      ["1970", "Dies on 4 October in Los Angeles, aged 27"],
      ["1971", "Pearl and Me and Bobby McGee go to number one"],
    ],
    liftedUp: ["Susanne Bartsch", "Jayne County"],
    rooms: ["Max's Kansas City", "Hotel Chelsea", "Ninth Circle"],
    also: { heading: "Around her", names: ["Dustin Pittman", "Jim Morrison", "Lou Reed"] },
    said: [
      { episode: "s02e03", who: "Susanne Bartsch", time: "00:02:47", context: "James asks if Bailey's bedroom was once Janis's", quote: "Janis Joplin lived in the middle room. I have four apartments. And a nurse used to live next to her, which is now Bailey's bedroom. And the nurse used to complain because Janis was so loud and had loads of parties." },
      { episode: "s02e02", who: "Jayne County", time: "00:31:49", context: "Jayne on the round table at Max's", quote: "I sat at the table one night when Janis Joplin was there and people kept ordering food and drinks and everything. And then when the check came, the table was practically empty, and Janis just reached out and signed a piece of paper and that was it." },
    ],
    videos: [
      { id: "SCngPse1iiI", title: "Big Brother & The Holding Company, Janis Joplin: Piece of My Heart" },
      { id: "bdrw59bILVE", title: "Dreaming Walls: Inside the Chelsea Hotel, Janis Joplin's apartment" },
      { id: "gCB2eDF3jBM", title: "Ball and Chain, live at Monterey Pop (1967)" },
      { id: "5Cg-j0X09Ag", title: "Me and Bobby McGee, from Pearl (1971)" },
      { id: "V71B5fFSg1E", title: "On her high school reunion (The Dick Cavett Show, 1970)" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLRsL2646611c",
    workVideos: {
      "Monterey Pop": "gCB2eDF3jBM",
      "Pearl – Janis Joplin": "5Cg-j0X09Ag",
    },
  },
  "karl-lagerfeld": {
    born: "1933",
    died: "2019",
    diedLine: "Died 19 February 2019 in Neuilly-sur-Seine, near Paris, aged 85",
    first: "Lagerfeld",
    story:
      "The Hamburg-born designer who ran Fendi from 1965 and Chanel from 1983 until he died. At the Brooklyn Academy of Music he sniffed at James St. James and Lisa Edelstein's outfits, James says, then put a laced dress and a white fur bolero in his next Chanel collection. Lauren Ezersky found him a naturally nice person once they hit it off, Chi Chi Valenti went to Studio 54 for his party, and Lincoln Palsgrove IV ran into him at Beige.",
    timeline: [
      ["1933", "Born on 10 September in Hamburg"],
      ["1965", "Starts at Fendi, where he stays the rest of his life"],
      ["Late 1970s", "His party at Studio 54, one of the two nights Chi Chi Valenti ever went"],
      ["1983", "Creative director of Chanel"],
      ["1984", "Launches his own label"],
      ["1980s", "Sniffs at James and Lisa Edelstein at the Brooklyn Academy of Music, then puts their look in his next Chanel collection, James says"],
      ["1990s", "Lincoln Palsgrove IV meets him at Beige, Erich Conrad's Tuesday night at B Bar"],
      ["2019", "Dies on 19 February in Neuilly-sur-Seine, aged 85"],
    ],
    liftedUp: ["James St. James", "Lisa Edelstein"],
    rooms: ["Studio 54", "Beige"],
    also: { heading: "Around him", names: ["Chanel", "Lauren Ezersky", "Paper", "Visionaire", "Zaldy", "Thierry Mugler", "Chi Chi Valenti & Johnny Dynell", "Lincoln Palsgrove IV", "Vivienne Westwood", "Nick Egan"] },
    said: [
      { episode: "s01e03", who: "James St. James", time: "00:28:45", context: "James and Lisa Edelstein scandalize the Brooklyn Academy of Music", quote: "He took one look at us and he sort of sniffed in the air. What in the hell is this? But then, by God, his next collection had a dress that was cut down to there, laced up, and he had a white fur bolero in the next Chanel collection. He might have been nasty to us, but he stole our damn look." },
      { episode: "s04e06", who: "Lauren Ezersky", time: "00:42:31", context: "James asks if he was hard to talk to", quote: "I had an interview with him for Paper Magazine, and when he got in there, there was this energy and you can just tell, don't ask stupid questions. But then we just kind of hit it off. He was just like a naturally nice person." },
      { episode: "s06e06", who: "Lincoln Palsgrove IV", time: "01:08:04", context: "Lincoln on Tuesday nights at Beige", quote: "It would always be a mix of people. I remember meeting Karl Lagerfeld there and thinking like, what's he doing here? And it just was a really fun night." },
    ],
    videos: [
      { id: "wjVCBewCOgg", title: "The Big Interview: Karl Lagerfeld" },
      { id: "N1ZKSo7-Df0", title: "His first Chanel show, spring 1983 (Videofashion)" },
      { id: "APhpAM2qKOg", title: "Lagerfeld Confidential (2007), trailer" },
      { id: "61SVhw_bDj4", title: "Karl Lagerfeld: A Line of Beauty, a tour with Andrew Bolton (The Met, 2023)" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLBUXmRJZCSTc",
    workVideos: {
      "Lagerfeld Confidential": "APhpAM2qKOg",
      "Karl Lagerfeld: A Line of Beauty": "61SVhw_bDj4",
    },
  },
  // Batch 2-5 (18 Dec 2026). Facts: Wikipedia (Lou Maletta, Carrie Donovan, Eartha Kitt, Elizabeth Taylor, Eugenia Sheppard,
  // Gladys Bentley, Martin Burgoyne, Tennessee Williams, Bettie Page); Lou Maletta also Gay City News + Queerty obituaries
  // (Nov 2011); Jeffrey Strouth: encyclopedia.com "American Fabulous" (died of AIDS in 1992, aged 33) + Jonathan Rosenbaum
  // review (1993). Quotes from the episode transcripts.
  "lou-maletta": {
    born: "1936",
    died: "2011",
    diedLine: "Died 2 November 2011 in Kingston, New York, aged 74",
    first: "Lou",
    story:
      "The Brooklyn-born founder of the Gay Cable Network, who filmed gay New York for decades, from Pride marches to ACT UP meetings, and took his cameras to the party conventions from 1984 to 2000. Nora Burns calls him an amazing leather queen; he let her make her public-access show Candied Camera in his studio for free. In 2009 his 6,100 tapes went to NYU's Fales Library, and Nora found her own episodes among them.",
    timeline: [
      ["1936", "Born on 14 December in Brooklyn"],
      ["1980s", "Hosts Men and Films on Manhattan Cable's Channel J, then founds the Gay Cable Network"],
      ["1984", "GCN covers the Democratic and Republican conventions, and keeps doing so until 2000"],
      ["2001", "GCN closes when he retires"],
      ["2009", "The 6,100-tape GCN archive goes to NYU's Fales Library"],
      ["2011", "Dies on 2 November in Kingston, New York, aged 74"],
    ],
    liftedUp: ["Nora Burns"],
    rooms: ["Fales Library", "Manhattan public-access cable"],
    said: [
      { episode: "s06e05", who: "Nora Burns", time: "00:44:05", context: "Nora on how she got her public-access show", quote: "I was friends with Lou Maletta. He was this amazing leather queen. He walked around New York in leather chaps and a harness just all the time. And then he just started recording everything. He would be at gay pride parades and ACT UP meetings and all that." },
      { episode: "s06e05", who: "Nora Burns", time: "00:47:02", context: "Nora on what happened to the tapes", quote: "When Lou died, because he'd been recording all this amazing stuff in New York, the Fales Library at NYU got his archives. And I just assumed my show was gone, because every week I'd just put it in, I would never even watch it." },
    ],
    videos: [
      { id: "8h0bGyfVxyQ", title: "Lou Maletta, national producer, Gay Cable Network (25 December 1985)" },
      { id: "T8Ie7EJwPQI", title: "Interview with Lou Maletta, the gay television pioneer (Jeffrey Schwarz)" },
      { id: "yZ0XKmEX-Sc", title: "The New York Pride March on the Gay Cable Network (1986)" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLYENAjchdzKk",
    workVideos: {
      "Gay Cable Network": "yZ0XKmEX-Sc",
    },
  },
  "carrie-donovan": {
    born: "1928",
    died: "2001",
    diedLine: "Died 12 November 2001 in New York City, aged 73",
    first: "Carrie",
    story:
      "The fashion editor from Lake Placid who worked at Vogue under Diana Vreeland, at Harper's Bazaar and at The New York Times Magazine, and in her seventies became famous all over again in big black glasses in Old Navy's TV ads. Dustin Pittman, who worked with her at the Times, says they were so tight, and he remembers how she handled a designer after a bad show: go backstage and say you loved the red dress.",
    timeline: [
      ["1928", "Born on 22 March in Lake Placid, New York"],
      ["1950", "Graduates from Parsons School of Design; first job at Saks Fifth Avenue"],
      ["1955", "Joins The New York Times Magazine"],
      ["1960s", "Fashion editor at Vogue under Diana Vreeland"],
      ["1972", "Senior fashion editor at Harper's Bazaar, until 1977"],
      ["1977", "Back at The New York Times Magazine as style editor"],
      ["1990s", "The face of Old Navy's TV ads"],
      ["2001", "Dies on 12 November in New York City, aged 73"],
    ],
    liftedUp: ["Dustin Pittman"],
    rooms: [],
    also: { heading: "Her world", names: ["The New York Times", "Diana Vreeland", "Vogue", "Harper's Bazaar"] },
    said: [
      { episode: "s04e05", who: "Dustin Pittman", time: "00:44:07", context: "Dustin on working with her at The New York Times", quote: "Carrie and I were so tight. I remember one time Carrie and I were at a fashion show, and I'm not gonna mention a designer, but the fashion show was atrocious." },
      { episode: "s04e05", who: "Dustin Pittman", time: "00:44:12", context: "What she would say backstage", quote: "So Carrie said, look, I'm gonna walk backstage, I'm gonna go to this designer and I'm gonna say I love the red dress. That's how you do it." },
    ],
    videos: [
      { id: "CH9DNxomXPQ", title: "Old Navy commercial with Morgan Fairchild, Joan Collins and Carrie Donovan (1998)" },
      { id: "xNxeDLqMgPg", title: "Old Navy Performance Fleece commercial with Carrie Donovan (1997)" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLQgvc4Lu8-Sc",
    workVideos: {
      "Old Navy commercials": "xNxeDLqMgPg",
    },
  },
  "eartha-kitt": {
    born: "1927",
    died: "2008",
    diedLine: "Died 25 December 2008 in Weston, Connecticut, of colon cancer, aged 81",
    first: "Eartha",
    story:
      "The singer, dancer and actress from South Carolina of C'est si bon and Santa Baby, who purred her way through nightclubs like the Copa and played Catwoman on TV. Michael Schmidt met her at a party and told her he'd never forgive himself if he didn't say hello; she asked him for a gown, and he made her a floor-length chain-mail dress with big dolman sleeves, the first of several. She walked from the Carlyle down to his studio on Ninth Avenue and 14th Street for fittings. Bebe Buell says her heart was racing when she met her.",
    timeline: [
      ["1927", "Born Eartha Mae Keith on 17 January in North, South Carolina"],
      ["1950s", "Plays the Copacabana in New York"],
      ["1953", "Records C'est si bon and Santa Baby"],
      ["1967", "Catwoman in the Batman TV series"],
      ["1986", "On Wogan in London"],
      ["2008", "Dies on 25 December in Weston, Connecticut, aged 81"],
    ],
    liftedUp: ["Michael Schmidt", "Bebe Buell"],
    rooms: ["The Carlyle", "Copacabana"],
    also: { heading: "Who loved her", names: ["Cherry Vanilla", "Michelle Visage"] },
    said: [
      { episode: "s02e06", who: "Michael Schmidt", time: "00:37:11", context: "Michael meets her at a party", quote: "Excuse me, Miss Kitt. I would never be able to forgive myself if I didn't say hello to you. I'm a fan of yours. And she was so sweet and so lovely. And we just kind of hit it off." },
      { episode: "s02e06", who: "Michael Schmidt", time: "00:37:40", context: "The gown she asked him for", quote: "I do chainmail clothing, you know? And she's like, oh, that sounds so interesting. And she had me do her a floor-length gown with these big dolman sleeves and the whole thing. And we ended up doing quite a few together." },
      { episode: "s04e03", who: "Bebe Buell", time: "00:16:35", context: "Bebe on the few people who ever awed her", quote: "The only time I've ever truly been in awe was when I met Groucho Marx, Salvador Dalí, and... oh, Eartha Kitt. My heart was racing when I met her." },
    ],
    videos: [
      { id: "NWCo5ex40IQ", title: "Eartha Kitt: C'est si bon" },
      { id: "HTCFi4l3nkY", title: "Eartha Kitt: Santa Baby" },
      { id: "KjX7pUM_qs0", title: "Eartha Kitt on Wogan (1986)" },
      { id: "EOmuhIobVmU", title: "Monotonous, from New Faces (1954)" },
      { id: "atZS2PNi0pU", title: "Where Is My Man (1983)" },
      { id: "JX6btxoFhI8", title: "The Emperor's New Groove (2000), trailer" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLSAA5fLx2gDg",
    workVideos: {
      "New Faces of 1952": "EOmuhIobVmU",
      "C'est si bon": "NWCo5ex40IQ",
      "Santa Baby": "HTCFi4l3nkY",
      "Where Is My Man": "atZS2PNi0pU",
      "The Emperor's New Groove": "JX6btxoFhI8",
    },
  },
  "elizabeth-taylor": {
    born: "1932",
    died: "2011",
    diedLine: "Died 23 March 2011 in Los Angeles, of heart failure, aged 79",
    first: "Elizabeth",
    story:
      "The London-born Hollywood star of National Velvet, Cleopatra and Who's Afraid of Virginia Woolf?, married eight times, twice to Richard Burton, who from 1985 raised money for AIDS research as founding chair of amfAR. James St. James and Michael Musto knew every line of The Mirror Crack'd and quoted it back and forth. Michelangelo Signorile says the press wrote her up as Malcolm Forbes's girlfriend when everyone knew that wasn't true, and Brian Belovitch took her as his model for talking openly about his exes.",
    timeline: [
      ["1932", "Born on 27 February in London"],
      ["1944", "National Velvet"],
      ["1957", "Marries the producer Mike Todd"],
      ["1963", "Cleopatra, where she meets Richard Burton"],
      ["1964", "Marries Richard Burton, the first of two times"],
      ["1966", "Who's Afraid of Virginia Woolf?, her second Oscar"],
      ["1980", "The Mirror Crack'd, with Kim Novak"],
      ["1985", "Founding chair of amfAR, the AIDS research foundation"],
      ["2011", "Dies on 23 March in Los Angeles, aged 79"],
    ],
    liftedUp: ["Michael Musto", "Michelangelo Signorile", "Brian Belovitch", "Dustin Pittman"],
    rooms: [],
    also: { heading: "Around her", names: ["Richard Burton", "Michael Todd", "Malcolm Forbes", "Kim Novak", "Way Bandy"] },
    said: [
      { episode: "s01e02", who: "James St. James", time: "00:03:47", context: "James on Michael Musto's movie nights", quote: "And I remember we would do The Mirror Crack'd with Kim Novak and Elizabeth Taylor. We knew every line from that and we would quote it back and forth to each other." },
      { episode: "s02e08", who: "Michelangelo Signorile", time: "00:49:00", context: "Michelangelo on the closet and the press", quote: "We would write about Malcolm Forbes with Elizabeth Taylor as his girlfriend when we knew that wasn't true." },
      { episode: "s02e10", who: "Brian Belovitch", time: "00:51:12", context: "Brian on telling his own story in his documentary", quote: "If Elizabeth Taylor can talk about all her ex-husbands, why couldn't I? You know, that's my thinking." },
      { episode: "s04e05", who: "Dustin Pittman", time: "00:06:12", context: "Dustin on the days before phones", quote: "In the early days there was no iPhones, there was nothing like that. So you could sit down with Liza, you could sit down with Halston, you could sit down with First Lady Betty Ford or Liz Taylor and just have a conversation." },
    ],
    videos: [
      { id: "mA5fPA97VJI", title: "Elizabeth Taylor and Richard Burton on 60 Minutes, introduced by Mike Wallace" },
      { id: "jlYYnTDFlHM", title: "National Velvet (1944), trailer" },
      { id: "SGvJZLJi9sU", title: "Cat on a Hot Tin Roof (1958), trailer" },
      { id: "nFFGphgtI0A", title: "Cleopatra (1963), 50th anniversary trailer" },
      { id: "ppeMfoKdbAY", title: "Who's Afraid of Virginia Woolf? (1966), trailer" },
      { id: "4xyPNIdPgV0", title: "White Diamonds commercial" },
      { id: "vrsHv9eCCk0", title: "Elizabeth Taylor on HIV/AIDS (The Elizabeth Taylor AIDS Foundation)" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLIfrtKIan9so",
    workVideos: {
      "National Velvet": "jlYYnTDFlHM",
      "Cat on a Hot Tin Roof": "SGvJZLJi9sU",
      "Cleopatra": "nFFGphgtI0A",
      "Who's Afraid of Virginia Woolf?": "ppeMfoKdbAY",
      "White Diamonds": "4xyPNIdPgV0",
      "The Elizabeth Taylor AIDS Foundation": "vrsHv9eCCk0",
    },
  },
  "eugenia-sheppard": {
    born: "1899",
    died: "1984",
    diedLine: "Died 11 November 1984 in New York City, of cancer, aged 85",
    first: "Eugenia",
    story:
      "The fashion writer from Ohio who, at the New York Herald Tribune and in her syndicated column Inside Fashion, mixed fashion news with society news. William Norwich says she and her best friend John Fairchild went to Paris for the New Look and decided the people who made the clothes were more interesting than the people who bought them. William Norwich, then a fiction and poetry student at Columbia, became her assistant and helped her get out six columns a week of 1,200 words: his start in journalism. She kept writing, he says, until she died in her mid-80s, practically at her desk.",
    timeline: [
      ["1899", "Born on 24 July in Nelsonville, Ohio"],
      ["1921", "Graduates from Bryn Mawr College"],
      ["1940", "Joins the New York Herald Tribune as a fashion reporter"],
      ["1950s", "Her syndicated column Inside Fashion makes her one of the most powerful voices in fashion"],
      ["1978", "Writes the novel Crystal Clear with Earl Blackwell"],
      ["1984", "Dies on 11 November in New York City, aged 85"],
    ],
    liftedUp: ["William Norwich"],
    rooms: ["Paris"],
    also: { heading: "Her world", names: ["John Fairchild"] },
    said: [
      { episode: "s06e08", who: "William Norwich", time: "00:07:58", context: "William on how her kind of column began", quote: "Eugenia Sheppard, after World War II, and her best friend John Fairchild went off to Paris, France to cover the New Look. And they decided that the people who made the clothing were more interesting than the people who bought it." },
      { episode: "s06e08", who: "William Norwich", time: "00:08:43", context: "William on becoming her assistant", quote: "Ms. Sheppard went on and on and on and died in her mid-80s, at her desk practically. She had a series of assistants. And when I was in grad school in fiction and poetry at Columbia, her assistant was taking a break, and I replaced the assistant." },
    ],
    videos: [
      { id: "X2s9moOyzrA", title: "Hamish Bowles receives the CFDA's award in honor of Eugenia Sheppard (2024)" },
    ],
    workVideos: {
      "The Eugenia Sheppard Award": "X2s9moOyzrA",
    },
  },
  "gladys-bentley": {
    born: "1907",
    died: "1960",
    diedLine: "Died 18 January 1960 in Los Angeles, of pneumonia, aged 52",
    first: "Gladys",
    story:
      "The blues singer and pianist from Philadelphia who, in a tuxedo and top hat, was one of the biggest draws in Harlem: at Harry Hansberry's Clam House on 133rd Street and later the Ubangi Club. Elyssa Maxx Goodman says she was not a male impersonator or a drag king but someone who wore gender non-conforming clothes on stage, and that made room for others to be themselves. Langston Hughes wrote about her in The Big Sea, and her records are still on YouTube.",
    timeline: [
      ["1907", "Born on 12 August in Philadelphia"],
      ["1925", "Moves to Harlem at 16 and plays rent parties"],
      ["1928", "Signs with Okeh Records"],
      ["Late 1920s", "Star of Harry Hansberry's Clam House on 133rd Street, in men's clothes"],
      ["1934", "Headlines the Ubangi Club, until it closes in 1937"],
      ["Late 1930s", "Moves to California; plays Mona's 440 Club in San Francisco"],
      ["1940", "Langston Hughes writes about her in The Big Sea"],
      ["1958", "Guest on Groucho Marx's You Bet Your Life"],
      ["1960", "Dies on 18 January in Los Angeles, aged 52"],
    ],
    liftedUp: ["Elyssa Maxx Goodman"],
    rooms: ["Harry Hansberry's Clam House"],
    also: { heading: "Around her", names: ["Langston Hughes", "The Big Sea"] },
    said: [
      { episode: "s04e11", who: "Elyssa Maxx Goodman", time: "00:59:29", context: "Elyssa on who Gladys was", quote: "She was not a male impersonator and she was not a drag king. She was a person who wore gender non-conforming clothes on stage, and that created more space for people who were also gender non-conforming, either on stage or off, to exist as themselves. And she was wildly popular." },
      { episode: "s04e11", who: "Elyssa Maxx Goodman", time: "01:00:01", context: "Why she still matters", quote: "There are recordings of her and you can listen to some of them on YouTube, and they're beautiful. She had a beautiful voice. Langston Hughes wrote about her also in his autobiography, of the phenomenon of seeing her." },
    ],
    videos: [
      { id: "j-LTJNasTMc", title: "Gladys Bentley on You Bet Your Life (1958)" },
      { id: "cA17aCJsKdQ", title: "Worried Blues, with J. C. Johnson (Okeh, 1928)" },
      { id: "1R7Mp6xcIa4", title: "How Long, How Long Blues (1928)" },
      { id: "Dyktg6G-0xg", title: "Wild Geese Blues, with Eddie Lang on guitar (Okeh, 1928)" },
      { id: "Yrv8gWkuxO0", title: "Washboards Get Together, with the Washboard Serenaders (1930)" },
      { id: "jS_VpAWsQjA", title: "Meet Gladys Bentley (American Masters, PBS)" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLdgcqZDnO6Eo",
    workVideos: {
      "Worried Blues": "cA17aCJsKdQ",
      "How Long, How Long Blues": "1R7Mp6xcIa4",
      "Wild Geese Blues": "Dyktg6G-0xg",
      "Washboards Get Together": "Yrv8gWkuxO0",
      "You Bet Your Life": "j-LTJNasTMc",
    },
  },
  "martin-burgoyne": {
    born: "1963",
    died: "1986",
    diedLine: "Died 30 November 1986, of AIDS-related illness, aged 23",
    first: "Martin",
    story:
      "The English-born artist who bartended at Studio 54 and Lucky Strike, danced for the young Madonna and drew the cover of her single Burning Up. He was one of the beauties of Area, James St. James says, and Andy Warhol was his date at Madonna's wedding in 1985. When he fell ill the next year, the Pyramid held a benefit for him with an invitation by Warhol and Keith Haring; he died at 23, and Madonna dedicated Live to Tell to him.",
    timeline: [
      ["1963", "Born in England"],
      ["Early 1980s", "Studies at Pratt; Steve Rubell hires him to tend bar at Studio 54, then Lucky Strike"],
      ["1982", "Dances for Madonna and becomes road manager of her first club tour"],
      ["1983", "Designs the cover of Madonna's Burning Up"],
      ["1985", "Brings Andy Warhol as his date to Madonna's wedding"],
      ["1986", "Benefit for him at the Pyramid; invitation by Warhol and Keith Haring"],
      ["1986", "Dies on 30 November, aged 23"],
      ["1987", "Madonna dedicates Live to Tell to him at an amfAR benefit at Madison Square Garden"],
    ],
    liftedUp: ["Trey Speegle", "James St. James"],
    rooms: ["Area", "Danceteria", "Pyramid Club", "Studio 54"],
    also: { heading: "Around him", names: ["Madonna", "Andy Warhol", "Keith Haring", "Steve Rubell", "Madonna – 'Burning Up'"] },
    said: [
      { episode: "s04e07", who: "Trey Speegle", time: "00:32:41", context: "James says Andy would rather have hung out with Martin; Trey agrees", quote: "And did. He went with Keith, and Martin went to Madonna's wedding. And I remember in the Pyramid dressing room, when we were having a benefit for Martin when he was very sick, Keith had these pictures from Madonna's wedding." },
      { episode: "s06e05", who: "James St. James", time: "00:14:26", context: "James on the boys of Area", quote: "There were a bunch of boys in Area who were just unbelievably beautiful. They were the beauties. It was Martin Burgoyne." },
    ],
    videos: [
      { id: "pufec0Hps00", title: "Madonna, Burning Up (1983): he drew the cover" },
      { id: "dxqyKuJYr1A", title: "NV, It's Alright (1983)" },
      { id: "9PqEnlrlJv4", title: "Jellybean, The Mexican (1984)" },
      { id: "W_eteXgf7qs", title: "Madonna, Live to Tell, on the Celebration Tour, with his photo" },
      { id: "KX79HlZW0rk", title: "Madonna, In This Life (1992)" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLZGx4LYIXxoc",
    workVideos: {
      "Madonna – 'Burning Up'": "pufec0Hps00",
      "It's Alright – NV": "dxqyKuJYr1A",
      "The Mexican – Jellybean": "9PqEnlrlJv4",
      "Live to Tell – Madonna": "W_eteXgf7qs",
      "In This Life – Madonna": "KX79HlZW0rk",
    },
  },
  "tennessee-williams": {
    born: "1911",
    died: "1983",
    diedLine: "Died 25 February 1983 at the Hotel Elysée in New York, aged 71",
    first: "Tennessee",
    story:
      "The playwright from Mississippi of The Glass Menagerie, A Streetcar Named Desire and Cat on a Hot Tin Roof, who stayed at the Hotel Elysée whenever he was in New York. Christopher Makos, just arrived in the city, fell into his literary circle with Dotson Rader and Gore Vidal. Tennessee took him to San Francisco to look after him and carry his typewriter; as Makos tells it, he left the typewriter on the bus and shut Tennessee's dog Madam in a closet. Candy Darling acted in his play Small Craft Warnings.",
    timeline: [
      ["1911", "Born Thomas Lanier Williams on 26 March in Columbus, Mississippi"],
      ["1945", "The Glass Menagerie on Broadway"],
      ["1947", "A Streetcar Named Desire; his first Pulitzer Prize"],
      ["1955", "Cat on a Hot Tin Roof; his second Pulitzer"],
      ["1972", "Small Craft Warnings, with Candy Darling in the cast"],
      ["1970s", "Christopher Makos carries his typewriter on a trip to San Francisco"],
      ["1983", "Dies on 25 February at the Hotel Elysée, aged 71"],
    ],
    liftedUp: ["Christopher Makos"],
    rooms: ["Hotel Elysée"],
    also: { heading: "Around him", names: ["Dotson Rader", "Gore Vidal", "Candy Darling"] },
    said: [
      { episode: "s05e06", who: "Christopher Makos", time: "00:11:00", context: "Makos on travelling with him", quote: "He asked me to go to San Francisco on a trip with him, to take care of him, like to carry his typewriter. We get to San Francisco, I'm taking care of his typewriter, we're in a rental car, and I realize we don't have the typewriter. I left the typewriter in the bus." },
      { episode: "s05e06", who: "Christopher Makos", time: "00:11:52", context: "Makos on how he wrote", quote: "He would incorporate it into his writings. Sort of the way Taylor Swift takes every relationship and turns it into a song, Tennessee Williams would take things and turn it into a character." },
    ],
    videos: [
      { id: "p74dfCILTvw", title: "Tennessee Williams interview (1981)" },
      { id: "CGQlQFCRqnk", title: "Tennessee Williams on his life as a writer (The Dick Cavett Show)" },
      { id: "JW_xv4COTOk", title: "Ship's Reporter interview (1950)" },
      { id: "K0YN2aJ7NjI", title: "The Glass Menagerie (1950 film), trailer" },
      { id: "qA4uJdyWU3I", title: "A Streetcar Named Desire (1951 film), trailer" },
      { id: "xMRhojy1EUc", title: "The Rose Tattoo (1955 film), trailer" },
      { id: "edTOpGBylNI", title: "The Night of the Iguana (1964 film), trailer" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLNWW3XlHoe1s",
    workVideos: {
      "The Glass Menagerie": "K0YN2aJ7NjI",
      "A Streetcar Named Desire": "qA4uJdyWU3I",
      "The Rose Tattoo": "xMRhojy1EUc",
      "The Night of the Iguana": "edTOpGBylNI",
    },
  },
  "jeffrey-strouth": {
    born: "",
    died: "1992",
    diedLine: "Died in 1992 of AIDS, aged 33",
    first: "Jeffrey",
    story:
      "One of Area's living works of art: he played John Travolta on the dance floor for the Disco theme and was the club's caterpillar, the best caterpillar, Eric Goode says. As James St. James tells it, he was homeless then and slept in James's car in the caterpillar suit. Reno Dakota, one of Area's art directors, filmed him telling his life story in the back seat of a 1957 Cadillac; American Fabulous came out after Jeffrey died.",
    timeline: [
      ["Mid-1980s", "John Travolta for Area's Disco theme, and the club's caterpillar"],
      ["1992", "Dies of AIDS, aged 33"],
      ["1992", "American Fabulous, Reno Dakota's film of his monologue, comes out"],
    ],
    liftedUp: ["Eric Goode", "James St. James"],
    rooms: ["Area"],
    also: { heading: "Around him", names: ["Reno Dakota", "Bernard Zette"] },
    said: [
      { episode: "s03e06", who: "James St. James", time: "00:27:29", context: "James on the caterpillar in his car", quote: "He would troll up and down 4th Street in his caterpillar outfit, looking for my car to sleep in. And I didn't know this. There was a snowstorm one night. I went to the car, it was covered in snow. I took the snow off and opened up the door, and there's a caterpillar in my car." },
      { episode: "s03e06", who: "Eric Goode", time: "00:28:04", context: "Eric on his Area roles", quote: "He was John Travolta for the disco theme on the dance floor, and he was a fabulous caterpillar. He was just the best caterpillar." },
      { episode: "s03e06", who: "Eric Goode", time: "00:28:58", context: "Eric on American Fabulous", quote: "He's another incredible talent, and later was the subject of a film called American Fabulous that Reno Dakota directed. I miss people like Jeffrey Strouth and Bernard Zette. Very different people, but both so important to the success of Area." },
    ],
    videos: [
      { id: "l4wJSOLgiyU", title: "American Fabulous: opening titles" },
    ],
    workVideos: {
      "American Fabulous": "l4wJSOLgiyU",
    },
  },
  "bettie-page": {
    born: "1923",
    died: "2008",
    diedLine: "Died 11 December 2008 in Los Angeles, aged 85",
    first: "Bettie",
    story:
      "The pin-up from Nashville with the black bangs who was the most photographed model of the 1950s, quit in 1957 and was rediscovered in the 1980s. At Bar d'O Joey Arias threw on a Bettie Page wig over his short haircut; people kept saying he looked like her, so it became a whole look, put him in her book and finally got him to meet her in LA, where she told him she couldn't believe he liked to dress up like her.",
    timeline: [
      ["1923", "Born on 22 April in Nashville, Tennessee"],
      ["1950", "Starts modelling for New York camera clubs"],
      ["1955", "Playboy's Playmate for January"],
      ["1957", "Quits modelling"],
      ["1980s", "Rediscovered by a new generation of fans"],
      ["1990s", "Joey Arias wears her look at Bar d'O"],
      ["2008", "Dies on 11 December in Los Angeles, aged 85"],
    ],
    liftedUp: ["Joey Arias"],
    rooms: ["Bar d'O"],
    said: [
      { episode: "s01e10", who: "Joey Arias", time: "00:48:33", context: "Joey on the wig at Bar d'O", quote: "I threw on the Bettie Page wig 'cause I had a real short haircut. And then people kept saying, wow, you look like Bettie Page. So then I started doing more Bettie Page, and then I wound up being in Bettie Page's book and meeting Bettie Page in LA, before she passed away." },
      { episode: "s01e10", who: "Joey Arias", time: "00:49:09", context: "What she told him", quote: "I can't believe you like to dress up like me. She was so sweet, this little old lady. But she looked like Bettie Page, you know, with my hair." },
    ],
    videos: [
      { id: "j0Ynlp7sxZs", title: "Bettie Page TV interview: her life in her own words" },
      { id: "V8ZJsDgIM7g", title: "Bettie Page Reveals All (2012), trailer" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLTuzfwWffFCc",
    workVideos: {
      "Bettie Page Reveals All": "V8ZJsDgIM7g",
    },
  },
  // Batch 3 (6 Nov 2026). Facts: Wikipedia; Dean Johnson also NYU Fales finding aid MSS.335; James Revson: NYT obituary 12 Jul 1991.
  "steve-rubell": {
    born: "1943",
    died: "1989",
    diedLine: "Died 25 July 1989 in New York, aged 45",
    story:
      "The man at the door of Studio 54. With Ian Schrager he made the most famous club in the world, went to prison for it, then came back with the Morgans hotel and Palladium. If he liked you, you were in.",
    timeline: [
      ["1943", "Born in Brooklyn"],
      ["1975", "Opens the Enchanted Garden in Queens with Ian Schrager"],
      ["1977", "Opens Studio 54 in April"],
      ["1978", "Studio 54 is raided in December"],
      ["1980", "Goes to prison for tax evasion with Schrager"],
      ["1981", "Released in April"],
      ["1984", "Opens the Morgans hotel"],
      ["1985", "Opens Palladium, and hires a young Lisa Edelstein"],
      ["1989", "Dies in New York, aged 45"],
    ],
    liftedUp: ["Michael Musto", "Lisa Edelstein"],
    rooms: ["Studio 54", "Palladium", "Enchanted Garden", "Morgans Hotel", "Area", "Mudd Club"],
    said: [
      { episode: "s01e02", who: "Michael Musto", time: "00:07:03", quote: "Every time after that, when Steve Rubell saw me at the door, he would pull me in." },
      { episode: "s01e03", who: "James St. James", time: "00:22:28", quote: "We ran into Steve Rubell and you said, I'm trying to get a job at Palladium and I didn't get it. And he said, you're hired, I'll take care of it. And the next day you got it." },
      { episode: "s01e07", who: "Rudolf Piper", time: "01:06:34", quote: "He was fabulous. Fabulous guy. Every Tuesday there was this big meeting with a big table of everybody sitting there and discussing what was next." },
      { episode: "s03e06", who: "Eric Goode", time: "00:22:05", quote: "I felt like Steve Rubell was my head of PR, because he brought everyone down to Area: Farrah Fawcett and Andy Warhol and Ryan O'Neal." },
      { episode: "s02e11", who: "Richard Boch", time: "00:44:05", quote: "Steve Rubell and the doorman both told me whenever I wanted to come, to just come up there." },
      { episode: "s06e07", who: "James St. James", time: "00:08:29", quote: "When Steve Rubell and Ian Schrager got out of prison, they said, we're going to do the biggest club you've ever seen, and it is going to be art." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q267081",
  },
  "jayne-wrightsman": {
    born: "1919",
    died: "2019",
    diedLine: "Died 20 April 2019 in New York, aged 99",
    story:
      "The one person Brooke Astor was said to be in awe of. With her husband Charles she built the finest collection of 18th-century French rooms in America, gave it to the Met, and then stayed out of the papers, which only made the legend bigger.",
    timeline: [
      ["1919", "Born Jane Larkin in Flint, Michigan"],
      ["1944", "Marries the oil man Charles Wrightsman"],
      ["1952", "The two start collecting French furniture and paintings"],
      ["1965", "In the Best Dressed Hall of Fame"],
      ["1975", "Joins the board of the Metropolitan Museum of Art, home of the Wrightsman Galleries"],
      ["2004", "Gives William Norwich her last interview, for Vogue, at Dangerous Liaisons in her own rooms at the Met"],
      ["2019", "Dies in New York, aged 99"],
    ],
    liftedUp: [],
    rooms: ["Metropolitan Museum of Art", "Wrightsman Galleries"],
    said: [
      { episode: "s06e08", who: "James St. James", time: "00:25:30", quote: "There was an article in Vanity Fair about Brooke Astor, and it said that the only person who intimidated her was Jayne Wrightsman. She was the real deal, old, old money, the pinnacle of what you would aspire to." },
      { episode: "s06e08", who: "William Norwich", time: "00:27:13", quote: "When her husband died and she was older and the world was changing, she wasn't going to try and keep up with the youthquake." },
      { episode: "s06e08", who: "James St. James", time: "00:26:18", quote: "The others have books about them, but Jayne just seems to be too good to have a book written about her. That would seem vulgar." },
      { episode: "s06e08", who: "William Norwich", time: "00:28:43", quote: "I'd met her before, but really, truly beguiling. And funny as funny as fuck." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q6167922",
  },
  // Lisa, 28 Nov 2026 (polaroid thread): "alexander mcqueen needs a better poloaroid, show me more options - also add a libarry and a
  // movie box to his page". Facts: Wikipedia (Alexander McQueen, McQueen (film)), read 28 Nov 2026. Quotes: the transcripts.
  "alexander-mcqueen": {
    born: "1969",
    died: "2010",
    diedLine: "Died 11 February 2010 in London, aged 40",
    aka: "Lee Alexander McQueen",
    first: "McQueen",
    story:
      "The Savile Row-trained tailor from London who made fashion shows into theatre. Isabella Blow bought his whole graduate collection, Givenchy made him its head designer at 27, Daphne Guinness wore him, and Lauren Ezersky interviewed him in bed.",
    timeline: [
      ["1969", "Born Lee Alexander McQueen on 17 March in Lewisham, London"],
      ["Late 1980s", "Two years learning coat-making with the Savile Row tailors Anderson & Sheppard, then pattern cutter at Gieves & Hawkes"],
      ["Early 1990s", "Works for Romeo Gigli in Milan"],
      ["1992", "His Central Saint Martins MA collection, Jack the Ripper Stalks His Victims, is bought whole by Isabella Blow"],
      ["1995", "Highland Rape (Autumn/Winter 1995) makes his name"],
      ["1996", "Head designer of Givenchy, after John Galliano moves to Dior; the first of his four British Designer of the Year awards"],
      ["1999", "No. 13: Shalom Harlow in a white dress spray-painted by two robot arms on the runway"],
      ["2000", "Sells 51% of his company to the Gucci Group"],
      ["2009", "Plato's Atlantis, his last full collection, shown in Paris on 6 October"],
      ["2010", "Dies in London on 11 February, aged 40. Sarah Burton takes over his label"],
      ["2011", "Alexander McQueen: Savage Beauty at the Metropolitan Museum in New York, and in London in 2015"],
      ["2018", "The documentary McQueen, by Ian Bonhôte and Peter Ettedgui"],
    ],
    liftedUp: [],
    rooms: ["Nag Nag Nag", "Drama", "The Mercer Hotel", "Givenchy"],
    said: [
      { episode: "s04e06", who: "Lauren Ezersky", time: "00:03:53", context: "Her legendary Behind the Velvet Ropes interview: she called his hotel every hour until he answered", quote: "I called him up every hour on the hour at the hotel. Finally, he answered the phone, because he was out partying the night before. And I said, I'm coming over with a camera... He got out of the tub. I said, go into bed, I'll come in here with you, order your breakfast. And we just did a really great interview." },
      { episode: "s04e06", who: "Lauren Ezersky", time: "00:05:04", context: "Where he was staying, and under what name", quote: "He was staying at the Mercer Hotel, and he wasn't staying under Alexander McQueen, because everybody would be calling. So he gave me some secret name... He was getting invitations for more parties for that night and for the next night. Everybody wanted him." },
      { episode: "s04e01", who: "Daphne Guinness", time: "00:50:05", context: "The only designer who ever gave her clothes", quote: "He would come to my house and he would go through my closets and he would take away lots and lots of clothes. He'd say, I'll send them back. And then he'd send them back in plastic bags, and they were all in pieces... So then he would sort of make me something." },
      { episode: "s04e01", who: "Daphne Guinness", time: "00:50:51", context: "Why she didn't mind getting her clothes back in pieces", quote: "It's fashion at its best, and art at its best is a conversation with the artist. It's give and take. And who am I to get in the way of that?" },
      { episode: "s05e02", who: "Jodie Harsh", time: "00:15:56", context: "Who you'd see on a night at Nag Nag Nag, around 2003 and 2004", quote: "You'd get Boy George... You'd get Alexander McQueen, Galliano. It was really quite fabulous." },
      { episode: "s03e01", who: "James St. James", time: "00:42:10", context: "James's favourite Sex and the City outfits. Patricia Field puts him right: Carrie's wedding dress in the movie was Vivienne Westwood", quote: "When I think of my favorite outfits from the show, it's the tutu in the opening that always stands out. I think it's the Alexander McQueen, the wedding dress in the movie." },
    ],
    also: { heading: "McQueen in the Library", names: ["McQueen (2018 film)", "Isabella Blow: Fashion Galore!", "McQueen's clothes in pieces", "Interviewing McQueen in bed"] },
    // All five checked embeddable on YouTube, 28 Nov 2026.
    videos: [
      { id: "4OjX3ZbsfbU", title: "McQueen (2018) - official trailer" },
      { id: "542vMeyma4g", title: "Cutting Up Rough - Alexander McQueen on BBC's The Works, 1997" },
      { id: "roTTmuZXDqs", title: "Alexander McQueen and Nick Knight - The White Interview (SHOWstudio)" },
      { id: "zhbRjfqKCYE", title: "Isabella Blow: the woman who discovered Alexander McQueen" },
      { id: "Tr5WZzm1I7Y", title: "Isabella Blow: Fashion Galore! - Jack the Ripper Stalks His Victims (Somerset House)" },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q207939",
  },
  "halston": {
    born: "1932",
    died: "1990",
    diedLine: "Died 26 March 1990 in San Francisco, aged 57",
    aka: "Roy Halston Frowick",
    story:
      "The designer who dressed Liza, Bianca and Jackie and made the 70s look easy: Ultrasuede, cashmere and jersey. His all-white rooms were where the Studio 54 crowd ended up, sitting on that long couch.",
    timeline: [
      ["1932", "Born Roy Halston Frowick in Des Moines, Iowa"],
      ["1961", "Makes the pillbox hat Jackie Kennedy wears to the inauguration"],
      ["1968", "Opens his own shop on Madison Avenue"],
      ["1972", "The Ultrasuede shirtdress"],
      ["1973", "Sells his company and his name to Norton Simon"],
      ["1977", "Dresses Liza for The Act, and Studio 54 opens"],
      ["1983", "Signs with J.C. Penney"],
      ["1984", "Loses control of his own name"],
      ["1990", "Dies in San Francisco, aged 57"],
    ],
    liftedUp: ["Elsa Peretti"],
    rooms: ["Studio 54", "Mudd Club", "Olympic Tower"],
    said: [
      { episode: "s03e04", who: "Man Parrish", time: "00:13:09", quote: "Somebody would say, take us to West 60-something street. We get out. It's a really cool apartment. And it's Halston's, and we wind up sitting on that long couch, and there's Liza Minnelli, Andy Warhol, Diane von Furstenberg." },
      { episode: "s02e08", who: "Michelangelo Signorile", time: "01:00:02", quote: "It was a luncheon for Martha Graham at Halston's apartment, that fabulous white apartment. The doorbell rings, and it's Natalie Schafer, who played Lovey Howell on Gilligan's Island. And Bianca and Liza and Andy lose their shit." },
      { episode: "s02e08", who: "Michelangelo Signorile", time: "01:00:49", quote: "Of course, it wasn't a real luncheon. It was for them to sit on that couch and make believe they were having lunch." },
      { episode: "s05e06", who: "Christopher Makos", time: "00:18:52", quote: "The art crowd was really the fashion crowd and the music crowd. The confluence of Halston hooking up with Warhol, Halston hooking up with Liza Minnelli, the punk scene with Debbie Harry." },
      { episode: "s04e08", who: "Richie Rich", time: "00:52:06", quote: "She sent us an original Halston to our studio in the East Village. Her publicist called and said, can you replicate this? It was burgundy, but she wanted it in black." },
      { episode: "s03e06", who: "James St. James", time: "00:16:07", quote: "I had never seen a crowd like that. It was Andy and Liza and Bianca and Halston. It was Grace Jones." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q456243",
  },
  "international-chrysis": {
    born: "1951",
    died: "1990",
    diedLine: "Died 26 March 1990 in New York, aged 38",
    story:
      "A showgirl from her teens, Salvador Dalí's protégée and the star of her own revues. Even at rehearsal in plain clothes she was a glamour goddess, and she taught a young Connie Fleming what a performance was.",
    timeline: [
      ["1951", "Born in New York"],
      ["1968", "Turns up in the documentary The Queen"],
      ["1970s", "With the Hot Peaches troupe, and a protégée of Salvador Dalí"],
      ["1980s", "Her own nightclub revues, Jesus Chrysis Superstar and The Last Temptation of Chrysis"],
      ["1980s", "Judges Miss Boy Bar"],
      ["1990", "In Sidney Lumet's Q&A. Dies in New York in March, aged 38"],
      ["1993", "The documentary Split: Portrait of a Drag Queen"],
    ],
    liftedUp: ["Connie Fleming", "Zaldy"],
    rooms: ["Boy Bar", "Hot Peaches"],
    // On film (Lisa, 13 Dec 2026: "combine 'xxx work' of people with a video box next to it, like we did with marlene. apply
    // to all"): work beside On film. Embeddable, checked with YouTube oEmbed 13 Dec 2026.
    videos: [
      { id: "zdGv0iaNO9s", title: "Her nightclub show at Boy Bar" },
      { id: "6ZFqVySCCVs", title: "At the Wigstock benefit (1987)" },
      { id: "P5Ju3ZjOk8I", title: "International Chrysis - Rebel Rebel" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLPo7qNIX9620",
    said: [
      { episode: "s02e05", who: "Connie Fleming", time: "00:21:04", quote: "She started to perform and it was a complete lesson. A glamour goddess and a star. At rehearsal, in plain clothes, nothing, and it was still there." },
      { episode: "s02e05", who: "Connie Fleming", time: "00:20:16", quote: "She was a judge for the second Miss Boy Bar. And I didn't know of her. I didn't know who she was." },
      { episode: "s02e05", who: "James St. James", time: "00:19:35", quote: "I was living on Thompson Street and they lived across the hall: Perfidia and International Chrysis. And when I tell you that stairwell was bugle beads and feathers and sequins, all day, every day, all night, every night." },
      { episode: "s04e04", who: "Zaldy", time: "00:24:11", quote: "Backstage there was this amazing person who I did know, International Chrysis, who I loved. And Chrysis was like, as the new Miss Boy Bar, your duties are on." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q6049250",
  },
  "angie-xtravaganza": {
    born: "1964",
    died: "1993",
    diedLine: "Died 31 March 1993 in New York, aged 28",
    story:
      "Mother of the House of Xtravaganza. She ran away at 14, walked her first ball at 16, and led her children with her chest up, proud and unabashed. The world met her in Paris Is Burning.",
    timeline: [
      ["1964", "Born in New York and grows up in the South Bronx"],
      ["1980", "Starts walking the balls, aged 16"],
      ["1982", "Founds the House of Xtravaganza with Hector Xtravaganza and becomes its mother"],
      ["1990", "In Jennie Livingston's Paris Is Burning"],
      ["1993", "Dies in New York, aged 28. More than 100 people come to her funeral"],
      ["1994", "Junior Vasquez dedicates his single X to her"],
    ],
    liftedUp: ["Luis Xtravaganza Camacho", "Jose Xtravaganza"],
    rooms: ["House of Xtravaganza", "Sound Factory", "Vogue balls / ballroom scene", "Voguing"],
    also: { heading: "Her house and her look", names: ["Hector Xtravaganza", "Paris Is Burning", "Angie Xtravaganza's laddered black stockings", "Patricia Field", "Michelle Visage"] },
    said: [
      { episode: "s01e08", who: "Luis Xtravaganza Camacho", time: "00:10:06", context: "Mother Angie leading the House of Xtravaganza", quote: "She was honestly like a mother, literally. She was like, come, children. And we would follow her around, like mama duck and her baby ducks. She led with her chestbone. It was up and proud and unabashed. And so we all followed suit." },
      { episode: "s02e01", who: "Michelle Visage", time: "00:16:24", context: "What Mother Angie was like with Michelle", quote: "She could look shady. She could read you, she could cut you down. But she was always very lovely to me and very loving." },
      { episode: "s02e01", who: "Michelle Visage", time: "00:17:30", context: "The Xtravaganzas Michelle knew", quote: "Angie was just wonderful. Angie, Danny, Jose, Luis, I knew all of them, and none of them were ever shady or mean." },
      { episode: "s01e08", who: "James St. James", time: "00:09:39", context: "James remembers Mother Angie at the Sound Factory", quote: "Mother Angie, oh God, what a character. I knew her a little bit when we would go to Sound Factory." },
      // Lisa, 27 Nov 2026 ("all" - fuller quotes for the top-searched pages), from the episode transcripts on her Mac.
      { episode: "s03e01", who: "Patricia Field", time: "00:28:00", context: "Pat was judging a ball when Mother Angie walked with a ladder in her stocking - and marked her down", quote: "There were a few different episodes at that ball. One was Angie Xtravaganza with the hose with the big run in it, the black hose with the big run in it. Walked down the runway with a big run on her black stocking, and I was like... Yeah, I copped her." },
      { episode: "s06e02", who: "James St. James", time: "00:27:03", context: "James to Christina Visca about the Sound Factory regulars of the Paris Is Burning years", quote: "So many of the people who went to Sound Factory have gone on to become just legendary legends in gay culture and everything. This is around the time of Paris Is Burning in the 80s. You had like Mother Angie Xtravaganza who I would see there every week and Willie Ninja and Venus Xtravaganza." },
    ],
    // "On film" (daily search pages, 28 Nov 2026). Paris Is Burning clips on YouTube are unofficial uploads, left out.
    videos: [
      { id: "BpRSk_knBec", title: "Remembering Mother Angie Xtravaganza" },
      { id: "-YrP3Ajf6qM", title: "Angie Xtravaganza at the Xtravaganza Spring Affair Ball, Tracks, 1992" },
      { id: "8ej86oHMJ8o", title: "Welcome to the House of Xtravaganza" },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q4763232",
  },
  "dean-johnson": {
    born: "1961",
    died: "2007",
    diedLine: "Died September 2007 in Washington, D.C., aged 46",
    story:
      "Six foot six, bald and unafraid. He came to study film and stayed to front Dean and the Weenies, sang songs about the people in the room, and gave gay rock its own nights at the World and CBGB.",
    timeline: [
      ["1961", "Born the son of a preacher in Massachusetts"],
      ["1979", "Moves to New York to study film at NYU"],
      ["1980s", "Fronts Dean and the Weenies at the Pyramid, Danceteria, Area and the Cat Club; their first record, 'Chicken', comes out in 1987"],
      ["1980s", "Plays Herod in Sally Randall's Jesus Christ Superstar"],
      ["1987", "Starts Rock 'n' Roll Fag Bar, Tuesdays at the World"],
      ["1988", "Sings 'F*ck You' in the film Mondo New York"],
      ["1990s", "Fronts the Velvet Mafia and starts HomoCorps, a night of gay and trans rock bands at CBGB"],
      ["2007", "Dies in Washington, D.C., aged 46"],
      ["2025", "The documentary The Big Johnson, by Lola Rocknrolla"],
    ],
    liftedUp: [],
    rooms: ["Pyramid Club", "Danceteria", "Area", "Cat Club", "The World", "CBGB", "Pizza a Go Go"],
    said: [
      { episode: "s01e02", who: "Michael Musto", context: "Musto's birthday, when Dean sang songs about the people in the room", time: "00:12:51", quote: "I asked him to sing a song about me, because he did a song about Teri Toye and Dianne Brill. He goes, oh, I can't possibly do that. He gets up and does a song about you, James." },
      { episode: "s01e02", who: "James St. James", context: "James after the song Dean made up about him", time: "00:13:47", quote: "Dean was his own sort of special genius." },
      { episode: "s06e03", who: "Chi Chi Valenti", context: "Chi Chi at her first Stevie Nicks concert", time: "00:55:57", quote: "I ran into Dean Johnson, Joey Arias and several other people from the whole drag performance scene, and they were all Stevie fans. And Dean had already started performing as her." },
      { episode: "s06e07", who: "Sally Randall", context: "Sally on the rickety balcony at Pizza a Go Go", time: "00:20:11", quote: "My favorite being when Dean Johnson and I were dancing on this balcony held up by two rather thin iron rods. It was definitely a death trap." },
      { episode: "s06e07", who: "Sally Randall", context: "Sally's Jesus Christ Superstar, with Haoui as Pontius Pilate", time: "00:27:34", quote: "Dean Johnson was Herod, with his headpiece that was made for him. He was about seven feet tall." },
      { episode: "s04e07", who: "James St. James", context: "Trey Speegle asks who remembers the weird drag at the Pyramid", time: "00:36:23", quote: "Remember drag at the Pyramid? Oh my God. John Kelly. I remember Disco Frieda, Dean Johnson and the Weenies when they first started. I mean, it was every night there was something that would just blow your mind." },
    ],
    // On film (Lisa, 27 Nov 2026, "run these with /explore/dean-johnson"): Nelson Sullivan's own camcorder tapes from the
    // Pyramid, Limelight and Wigstock, the Velvet Mafia, and the trailer of the documentary about him. No playlist yet.
    videos: [
      { id: "BswrxwRpoz8", title: "Dean and the Weenies - Bourgeois Boys, Pyramid Club, 1985" },
      { id: "P0Vhuyv_Ecg", title: "Dean and the Weenies - Andy Warhol, Limelight, 1985" },
      { id: "Uzs3J-bTeRQ", title: "Dean Johnson sings Teri Toye at the Pyramid" },
      { id: "scKgI2W8sM8", title: "Dean Johnson at Wigstock, 1986" },
      { id: "Nz2xXVzQ98M", title: "Dean and the Weenies - Attitude (music video)" },
      { id: "iIUGQ8_6Jh0", title: "Dean Johnson - Velvet Mafia (music video)" },
      { id: "YzytrTlWKQI", title: "Velvet Mafia - live, 1998" },
      { id: "bwa1ttQbXJ8", title: "The Big Johnson - trailer" },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q5246255",
  },
  "egon-von-furstenberg": {
    born: "1946",
    died: "2004",
    diedLine: "Died 11 June 2004 in Rome, aged 57",
    aka: "Prince Eduard Egon von und zu Fürstenberg",
    story:
      "A prince who worked as a buyer at Macy's, married Diane and then dressed men in the Power Look. He was going to host a cable show about New York at night, then handed it to Nikki Haskell and became her co-host.",
    timeline: [
      ["1946", "Born in Lausanne, Switzerland"],
      ["1969", "Marries Diane Halfin, soon Diane von Furstenberg"],
      ["1970s", "Buyer at Macy's, then designs his own menswear"],
      ["1978", "Writes The Power Look"],
      ["1981", "Opens his interior design firm"],
      ["2004", "Dies in Rome, aged 57"],
    ],
    liftedUp: ["Nikki Haskell"],
    rooms: ["Studio 54", "The Underground", "The Nikki Haskell Show"],
    // On film (Lisa, 13 Dec 2026: "combine 'xxx work' of people with a video box next to it, like we did with marlene. apply
    // to all"): work beside On film. Embeddable, checked with YouTube oEmbed 13 Dec 2026.
    videos: [
      { id: "5aaiI8osupg", title: "Egon von Furstenberg interviewed in 1996" },
      { id: "6Uc_lVCd6cc", title: "His haute couture show, Rome, fall 2004" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLIsxHIAbta3A",
    said: [
      { episode: "s02e04", who: "Nikki Haskell", time: "00:08:02", quote: "Egon von Furstenberg came to me and he said, listen, I would like for you to be my co-host of this TV show. They wanted to shoot it in a studio. I said, I want to shoot it at Studio 54. So we shot the first show at Studio 54." },
      { episode: "s02e04", who: "Nikki Haskell", time: "00:23:58", quote: "Egon and I gave a party every Friday night at the Underground, and it would either be for a movie premiere or I gave a party for Erik Estrada." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q117329",
  },
  "james-revson": {
    born: "1953",
    died: "1991",
    diedLine: "Died 11 July 1991 in New York, aged 38",
    story:
      "A Revlon heir who wrote hard news and then society. His Newsday column Social Studies reported that guests Suzy had placed at a Met gala were not there, and Suzygate made him the most talked-about columnist in town.",
    timeline: [
      ["1953", "Born into the Revlon family, son of co-founder Joseph Revson"],
      ["Before 1984", "Columbia Journalism School, then arts editor at the Stamford Advocate and Greenwich Time"],
      ["1984", "Joins Newsday as its architecture and design writer"],
      ["1988", "Starts the society column Social Studies, and Suzygate breaks"],
      ["1990", "Goes on leave from Newsday in the autumn and works for AIDS charities"],
      ["1991", "Dies in New York, aged 38"],
    ],
    liftedUp: [],
    rooms: ["New York Newsday", "Social Studies"],
    said: [
      { episode: "s02e08", who: "Michelangelo Signorile", time: "00:29:14", quote: "He had come from writing hard news and focusing on AIDS and writing about AIDS, and now wanted to write about parties and get away from that." },
      { episode: "s02e08", who: "Michelangelo Signorile", time: "00:32:14", quote: "James Revson just soared. His name just blew up. This made his career." },
      { episode: "s02e08", who: "James St. James", time: "00:31:43", quote: "All of New York came to a standstill because Suzy did not write her own column. It became front page news in every New York newspaper, from the New York Times to the Daily News." },
      { episode: "s06e08", who: "William Norwich", time: "00:56:21", quote: "They hired James Revson, who was an heir to Revlon. So he was the first columnist that didn't have to work to pay his own rent." },
    ],
    readMore: { label: "in his 1991 obituary", href: "https://columbia.edu/cu/gables/hiv/mem/revson_james.html" },
  },
  "azzedine-alai-a": {
    born: "1935",
    died: "2017",
    diedLine: "Died 18 November 2017 in Paris, aged 82",
    story:
      "The tiny Tunisian couturier who cut clothes so close to the body he was called the King of Cling. He showed when he was ready, not when the calendar said, and downtown wore him to the parties that mattered, even backwards.",
    timeline: [
      ["1935", "Born in Tunis"],
      ["1956", "Moves to Paris"],
      ["1979", "Works from his own atelier on the rue de Bellechasse"],
      ["1982", "First show in New York, at Bergdorf Goodman"],
      ["1980s", "Called the King of Cling, worn by Grace Jones and Naomi Campbell"],
      ["2000", "Goes into business with Prada, then buys his house back in 2007"],
      ["2017", "Dies in Paris, aged 82, and is buried in Sidi Bou Said"],
    ],
    liftedUp: ["Naomi Campbell"],
    rooms: ["Love Ball", "rue de Bellechasse"],
    said: [
      { episode: "s01e03", who: "James St. James", time: "00:27:53", quote: "You had just bought an Azzedine Alaïa dress that was high and then cut down in the back, and it was laced up. But in your infinite innocence, you wore it backwards." },
      { episode: "s01e03", who: "Lisa Edelstein", time: "00:28:15", quote: "I remember the dress, and I didn't know I was wearing it backwards. Until later." },
      { episode: "s02e03", who: "Susanne Bartsch", time: "00:46:35", quote: "Azzedine Alaïa was carrying Jean-Paul Goude on his back." },
      { episode: "s02e05", who: "Connie Fleming", time: "00:28:50", quote: "He [Steven Meisel] was shooting the Azzedine Alaïa and he hated the pictures, because they were boys in his clothes. So that was my first shoot." },
      { episode: "s05e03", who: "Amanda Lepore", time: "00:50:08", quote: "Azzedine didn't lend me a dress, so I didn't want to offend him. His dresses celebrate the shape of the woman's body." },
      { episode: "s05e03", who: "Amanda Lepore", time: "00:50:56", quote: "People that worked with him said, oh, Azzedine always talks about you, and how great that night was." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q2553832",
  },
  "lance-loud": {
    born: "1951",
    died: "2001",
    diedLine: "Died 22 December 2001 in Los Angeles, aged 50",
    story:
      "The first openly gay man on American TV, in the 1973 PBS series An American Family. He moved to New York, sang with his band Mumps at Max's and CBGB, and wrote for Interview, Details and The Advocate.",
    timeline: [
      ["1951", "Born in La Jolla, California, and grows up in Santa Barbara"],
      ["1973", "An American Family airs on PBS"],
      ["1970s", "Lives at the Chelsea Hotel with Kristian Hoffman"],
      ["1970s", "Forms the band Mumps with Hoffman, playing Max's Kansas City and CBGB"],
      ["1978", "In the New Wave Vaudeville show, and brings Man Parrish in"],
      ["1980s", "Writes for Interview, Details and The Advocate"],
      ["2001", "Dies in Los Angeles, aged 50"],
      ["2003", "PBS shows Lance Loud! A Death in an American Family"],
    ],
    liftedUp: ["Man Parrish"],
    rooms: ["Max's Kansas City", "CBGB", "New Wave Vaudeville", "Hotel Chelsea"],
    // On film (Lisa, 13 Dec 2026: "combine 'xxx work' of people with a video box next to it, like we did with marlene. apply
    // to all"): work beside On film. Embeddable, checked with YouTube oEmbed 13 Dec 2026.
    videos: [
      { id: "af5-9sYpdJY", title: "An American Family, episode 1 (PBS, 1973)" },
      { id: "3958r7GC2ao", title: "Lance Loud with Dick Cavett" },
      { id: "0AKoeyfjBRQ", title: "The Mumps - Anyone But You" },
      { id: "NZ6e1fbtp1E", title: "The Mumps live at CBGB" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLRyoaJpYZEvk",
    workVideos: {
      "An American Family": "af5-9sYpdJY",
      "Mumps (band)": "0AKoeyfjBRQ",
    },
    said: [
      { episode: "s04e10", who: "Ann Magnuson", time: "00:12:44", quote: "You couldn't help but love the guy. He was so charismatic, so much fun." },
      { episode: "s04e10", who: "Ann Magnuson", time: "00:13:10", quote: "Lance seemed like a kindred spirit, as well as his friend Kristian Hoffman." },
      { episode: "s03e04", who: "Man Parrish", time: "00:30:45", quote: "So Lance calls me up and says, they're doing the New Wave Vaudeville, put on a show at Irving Plaza. And I said, disco is dead. Why don't we do a disco version of Anarchy in the UK?" },
      { episode: "s03e04", who: "Man Parrish", time: "00:29:14", quote: "With Lance, it was also a cuddle. Somebody a broken person could hold and hug, because as fucked up as we were, we still needed a touch." },
      { episode: "s05e06", who: "Christopher Makos", time: "00:06:37", quote: "And then, of course, I met Lance Loud in New York. I took his sister Michele to her prom." },
    ],
    watch: [
      { title: "Lance Loud! A Death in An American Family", youtube: "p7Qums4VOUw", note: "PBS documentary, 2003" },
      { title: "Anton Perich Presents: Lance Loud and the Mumps", youtube: "NAqQvpjhe2I", note: "1978, downtown cable TV" },
      { title: "Mumps - Anyone But You", youtube: "0AKoeyfjBRQ", note: "Lance sings" },
      { title: "Lance Loud on The Dick Cavett Show", youtube: "3958r7GC2ao", note: "after An American Family" },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q6483460",
  },
  // Batch 4 (7 Nov 2026). Facts: Wikipedia; Patrick McCarthy also WWD obituary (Feb 2019). Antonio Lopez's Fiorucci windows
  // and Studio 54 opening: Joey Arias in S01E10.
  "robert-mapplethorpe": {
    born: "1946",
    died: "1989",
    diedLine: "Died 9 March 1989 in Boston, of AIDS, aged 42",
    story:
      "The photographer who made flowers, faces and the leather underground look equally classical. Young artists arriving in New York had him up there with Basquiat as an idol, and he was at the first big AIDS benefits before the disease took him too.",
    timeline: [
      ["1946", "Born in Floral Park, Queens"],
      ["1967", "Moves in with Patti Smith, who works in bookshops to keep them both going"],
      ["1972", "Meets Sam Wagstaff, his mentor and patron, and is shooting Polaroids"],
      ["1973", "First solo show, of Polaroids, at Light Gallery"],
      ["1975", "His photo of Patti Smith is the cover of Horses"],
      ["1977", "Portraits at Holly Solomon Gallery and the erotic pictures at The Kitchen, in the same month"],
      ["1988", "Retrospective at the Whitney; sets up the Robert Mapplethorpe Foundation"],
      ["1989", "Dies in Boston, aged 42. That summer The Perfect Moment is cancelled in Washington"],
    ],
    liftedUp: ["Patti Smith"],
    rooms: ["The Mineshaft", "The Kitchen", "Holly Solomon Gallery", "Nell's"],
    // On film (Lisa, 13 Dec 2026: "combine 'xxx work' of people with a video box next to it, like we did with marlene. apply
    // to all"): work beside On film. Embeddable, checked with YouTube oEmbed 13 Dec 2026.
    videos: [
      { id: "Gv0kKbfwPpI", title: "Patti Smith on meeting Robert (Louisiana Channel)" },
      { id: "oh8HMqkgZ0g", title: "Robert Mapplethorpe at the Guggenheim, by Paul Tschinkel" },
      { id: "KrVYqB0geMo", title: "Mapplethorpe: Look at the Pictures - trailer" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLDYwsp86Fdsc",
    workVideos: {
      "Mapplethorpe: Look at the Pictures": "KrVYqB0geMo",
    },
    said: [
      { episode: "s01e06", who: "Waltpaper", time: "00:15:01", quote: "I was pretty green and pretty dumb when it came to nightlife culture in New York. I knew about Robert Mapplethorpe and I knew about Jean-Michel Basquiat, and I was an artist and I liked dancing and I loved culture." },
      { episode: "s01e06", who: "Waltpaper", time: "00:27:03", quote: "I was 18 years old. My idols were Robert Mapplethorpe and Jean-Michel Basquiat. I was like, I'm 18, I have an art studio in the hottest club in town." },
      { episode: "s03e06", who: "James St. James", time: "00:18:33", quote: "That invitation was one of those all-time amazing photos: Julian Schnabel, Robert Mapplethorpe, Andy Warhol, David Hockney, Greer Lankton, Keith Haring. You had everybody in the art scene in one photo." },
      { episode: "s05e06", who: "Christopher Makos", time: "00:34:28", quote: "Bruce had a highly romanticized version of the male, holding footballs and all that, and Mapplethorpe was very sexualized. But my thing is, I just wanted to see the guy that was in front of me." },
      { episode: "s05e01", who: "James St. James", time: "00:39:44", quote: "One of the first big AIDS benefits was with Mapplethorpe and Susan Sarandon at Nell's." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q312786",
  },
  "cynthia-heimel": {
    born: "1947",
    died: "2018",
    diedLine: "Died 25 February 2018 in Los Angeles, aged 70",
    story:
      "The funniest woman in downtown print. At the SoHo Weekly News she wrote Ms. Lonely Hearts with no byline and gave Michael Musto his first assignments. Then Sex Tips for Girls and twenty years of Playboy columns made her the first great sex columnist, long before Sex and the City.",
    timeline: [
      ["1947", "Born Cynthia Glick in Philadelphia"],
      ["1970s", "At the SoHo Weekly News, from ad assistant to features editor; writes Ms. Lonely Hearts without a byline"],
      ["1970s", "Hires the Brooklyn Kid, Michael Musto, and sends him to Studio 54 to interview Steve Rubell"],
      ["1980", "On to New York magazine, the Daily News and then the Village Voice"],
      ["1983", "Sex Tips for Girls comes out, and her Playboy column starts. It runs for about twenty years"],
      ["1986", "Writes the play A Girl's Guide to Chaos"],
      ["Late 1980s", "Writes for Kate & Allie and Dear John on TV"],
      ["2018", "Dies in Los Angeles, aged 70"],
    ],
    liftedUp: ["Michael Musto"],
    rooms: ["SoHo Weekly News", "Village Voice", "Studio 54"],
    said: [
      { episode: "s01e02", who: "Michael Musto", time: "00:06:19", quote: "Cynthia Heimel did a column called Ms. Lonely Hearts. She didn't put her byline on it. I didn't know who wrote it. I assumed it was a gay man because it was such a campy column." },
      { episode: "s01e02", who: "Michael Musto", time: "00:06:38", quote: "And then she told me, guess what? Ms. Lonely Hearts is me, Cynthia Heimel. I'm the features editor. And she started giving me feature assignments. And that's how I started." },
      { episode: "s01e02", who: "James St. James", time: "00:41:57", quote: "I don't think Sex and the City is based on Candace Bushnell. I think it's based on Cynthia Heimel's columns. She was the first sex columnist. It devastated Stephen Saban when she died." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q5200076",
  },
  "diana-vreeland": {
    born: "1903",
    died: "1989",
    diedLine: "Died 22 August 1989 in New York, aged 85",
    story:
      "The empress of fashion: the Why Don't You…? column at Harper's Bazaar, eight years running Vogue, then the Costume Institute shows that made fashion a museum event. In the club years her name was still the last word in style, and she still rang new columnists with advice.",
    timeline: [
      ["1903", "Born Diana Dalziel in Paris"],
      ["1936", "Starts at Harper's Bazaar and writes the column Why Don't You…?"],
      ["1943", "Puts a young Lauren Bacall on the cover of the Bazaar"],
      ["1963", "Editor-in-chief of Vogue, until 1971"],
      ["1965", "Names the moment: youthquake"],
      ["1971", "Leaves Vogue and joins the Met's Costume Institute as consultant"],
      ["1984", "Publishes her memoir, D.V."],
      ["1989", "Dies in New York, aged 85"],
    ],
    liftedUp: ["Lauren Bacall", "Edie Sedgwick", "André Leon Talley"],
    rooms: ["Harper's Bazaar", "Vogue", "Metropolitan Museum of Art"],
    // On film (Lisa, 13 Dec 2026: "combine 'xxx work' of people with a video box next to it, like we did with marlene. apply
    // to all"): work beside On film. Embeddable, checked with YouTube oEmbed 13 Dec 2026.
    videos: [
      { id: "AG1DlfEeJCo", title: "Diana Vreeland interviewed by Bill Boggs" },
      { id: "f4Zxvsnwm_c", title: "Diana Vreeland: The Eye Has to Travel - trailer" },
      { id: "0pAxljBdL-M", title: "André Leon Talley on Diana Vreeland (The Gospel According to André)" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLIIsX-t0EGcA",
    said: [
      { episode: "s04e07", who: "Trey Speegle", time: "00:05:39", quote: "Kezia told me about working for Mrs. Vreeland at Vogue, and I sort of got the bug in my head. They were like, you have to get out of here, you have to come to New York if you want to work in publishing." },
      { episode: "s06e08", who: "William Norwich", time: "00:38:42", quote: "When I got my column, Diana Vreeland's grandson had her call me. One day I answered the phone, and it was: Is this Mr. Norwich? It's Mrs. Vreeland." },
      { episode: "s06e08", who: "William Norwich", time: "00:38:57", quote: "She said, very happy to have you. New York is like a merry-go-round. You might catch the gold ring if you have a good posture and stay on the horse." },
      { episode: "s02e08", who: "James St. James", time: "00:59:31", quote: "Liza, Bianca, Martha Graham, Diana Vreeland, all the Warhol people, everybody's there. It's this fabulous party and everyone's acting blasé." },
      { episode: "s02e04", who: "James St. James", time: "00:19:34", quote: "You're at ground zero at every party, every night. You're talking to people like Liza Minnelli, Diana Vreeland, you're talking to everybody." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q450619",
  },
  divine: {
    born: "1945",
    died: "1988",
    diedLine: "Died 7 March 1988 in Los Angeles, in his sleep, aged 42",
    aka: "Harris Glenn Milstead",
    story:
      "John Waters' leading lady from Baltimore, the filthiest person alive in Pink Flamingos, then a hi-NRG disco star in the clubs. For the club generation Divine was the proof that a drag queen could be a star and a brand, not just an impersonation.",
    timeline: [
      ["1945", "Born Harris Glenn Milstead in Baltimore"],
      ["1960s", "Meets John Waters, who names him Divine"],
      ["1972", "Pink Flamingos, with Edith Massey as the Egg Lady, becomes a midnight-movie hit"],
      ["1974", "Female Trouble"],
      ["Late 1970s", "On stage in New York in Women Behind Bars, then The Neon Woman at Hurrah"],
      ["1984", "You Think You're a Man and I'm So Beautiful are club hits"],
      ["1988", "Hairspray opens in February. He dies in his sleep in Los Angeles in March, aged 42"],
    ],
    liftedUp: [],
    rooms: ["Hurrah", "Heaven (London)", "Studio 54"],
    said: [
      { episode: "s06e01", who: "James St. James", time: "00:20:09", quote: "I had fantasy dinner parties I wanted to have someday. And it would be like Divine, Martha Graham, Andy Warhol, Philip Glass and Haoui Montaug." },
      { episode: "s01e06", who: "James St. James", time: "00:22:33", quote: "Boy Bar was taking on the idea of self-branding, the drag queen as a personality, in the vein of Divine and Holly Woodlawn. It wasn't just female impersonation." },
      { episode: "s03e10", who: "Miss Guy", time: "00:25:19", quote: "The stars were the stars were the stars. I felt that way about Divine. To me, it was all the same." },
      { episode: "s04e08", who: "Richie Rich", time: "00:18:35", quote: "My art teacher in high school, after school, would teach me about Divine and Andy Warhol, Basquiat, Haring. And he's like, you are a sliver of New York. You have to go." },
      { episode: "s06e08", who: "William Norwich", time: "00:04:07", quote: "Hurrah, seeing Divine and a pig in the crib. More eggs, more eggs, more eggs! The Egg Lady and Divine herself." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q357786",
  },
  "stephen-sprouse": {
    born: "1953",
    died: "2004",
    diedLine: "Died 4 March 2004 in New York, of heart failure, aged 50",
    story:
      "The designer who put graffiti and day-glo on the runway. He learned at Halston, dressed Debbie Harry from their Bowery loft, printed Warhol and Haring onto cloth, and did the graffiti Louis Vuitton bags. The guests went to his SoHo shop every night.",
    timeline: [
      ["1953", "Born in Dayton, Ohio"],
      ["1970s", "Assistant to Halston"],
      ["1975", "Shares a Bowery loft with Debbie Harry and makes her stage clothes"],
      ["1983", "First runway collection, in a silver-painted showroom. The next year he is the CFDA's best new designer"],
      ["1987", "Opens his shop on Wooster Street in SoHo"],
      ["1988", "Prints with Warhol's camouflage and with Keith Haring"],
      ["2001", "Graffiti bags for Louis Vuitton with Marc Jacobs"],
      ["2004", "Dies in New York, aged 50"],
    ],
    liftedUp: ["Teri Toye"],
    rooms: ["Area", "Limelight"],
    // On film (search pages, 29 Nov 2026): from the AFTERPARTY playlists; embeddable, checked 29 Nov 2026.
    videos: [
      { id: "GWipIT8JRdM", title: "Stephen Sprouse: Rock, Art, Fashion (Videofashion)" },
      { id: "hDweup6paVw", title: "Stephen Sprouse's shop opening on Wooster Street, 1987" },
      { id: "QisgcW5cuGI", title: "In Bed With Marc Jacobs and Stephen Sprouse (New York Magazine)" },
    ],
    also: { heading: "Sprouse moments", names: ["Stephen Sprouse's SoHo shop opening", "Stephen Sprouse's window at Area", "Debbie Harry", "Miss Guy"] },
    said: [
      { episode: "s01e01", who: "Dianne Brill", time: "00:38:42", quote: "I didn't really get to say goodbye to Stephen Sprouse. And that's a shame." },
      { episode: "s03e06", who: "Eric Goode", time: "00:16:32", quote: "We did Fashion, and we had some wonderful people contribute. Stephen Sprouse did a great window in the entrance." },
      { episode: "s03e10", who: "Miss Guy", time: "00:04:27", quote: "I first met Debbie in the late 80s, when Stephen Sprouse opened his shop in SoHo. I went there every night. That was like '87 or '88." },
      { episode: "s02e06", who: "Michael Schmidt", time: "00:44:24", quote: "She had this dress in the 70s, a little black Stephen Sprouse dress. And it had little razor blade trim along the bottom." },
      { episode: "s04e07", who: "Trey Speegle", time: "00:33:50", quote: "I think he's in a white leather jacket. So he got sprousified. He became a model. He was hanging out with all of us." },
      { episode: "s03e08", who: "Larry Tee", time: "00:18:35", quote: "Michael Musto gave Nelson access he wouldn't normally have had: Keith Haring's private parties, Andy Warhol's book signing, Stephen Sprouse's backstage at Limelight." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q7610582",
  },
  "andre-leon-talley": {
    born: "1948",
    died: "2022",
    diedLine: "Died 18 January 2022 in White Plains, New York, aged 73",
    story:
      "Six foot six of capes and opinions. He started as Diana Vreeland's unpaid helper at the Met, went on to Warhol's Interview, and became Vogue's first Black creative director. When the fashion world first came to the voguing balls, he was on the judges' panel.",
    timeline: [
      ["1948", "Born in Washington, D.C., and raised by his grandmother in Durham, North Carolina"],
      ["1974", "Unpaid apprentice to Diana Vreeland at the Met's Costume Institute; she sends him to Warhol's Interview"],
      ["1975", "Writes for W and runs the Paris bureau of Women's Wear Daily"],
      ["1983", "Fashion news director at Vogue"],
      ["1988", "Vogue's creative director, until 1995"],
      ["1988–89", "Judges Patricia Field's House of Field ball and Susanne Bartsch's Love Ball"],
      ["1998", "Editor-at-large at Vogue, until 2013"],
      ["2022", "Dies in White Plains, aged 73"],
    ],
    liftedUp: ["Naomi Campbell", "John Galliano"],
    rooms: ["Love Ball", "House of Field ball", "Interview magazine", "Savannah College of Art and Design"],
    // On film (Lisa, 13 Dec 2026: "combine 'xxx work' of people with a video box next to it, like we did with marlene. apply
    // to all"): work beside On film. Embeddable, checked with YouTube oEmbed 13 Dec 2026.
    videos: [
      { id: "vVlmI3hZAwQ", title: "André on why dressing well is a moral code" },
      { id: "KzZkVGCY5rY", title: "The Gospel According to André - trailer" },
      { id: "EFbHZ0fi328", title: "The Gospel According to André - New York society" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLQPkSTef8Pzo",
    said: [
      { episode: "s02e01", who: "Michelle Visage", time: "00:32:21", quote: "The judges were like Marc Jacobs and people like that, judging this Love Ball. And I remember André Leon Talley and Leigh Bowery." },
      { episode: "s02e03", who: "Susanne Bartsch", time: "00:42:39", quote: "The panel of judges was all celebs: Cindy Crawford, Jean-Paul Gaultier, Iman, André Leon Talley. They were all notable people." },
      { episode: "s03e01", who: "James St. James", time: "00:36:11", quote: "André Leon Talley and Dianne Brill and Malcolm McLaren and Mary McFadden, you brought in a lot of fashion people to be judges. And the fashion community was meeting the voguing community for the first time." },
      { episode: "s04e04", who: "Zaldy", time: "00:33:52", quote: "SCAD, Savannah College of Art, where André Leon Talley was. They've asked me to do a full one-man show." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q1139415",
  },
  "antonio-lopez": {
    born: "1943",
    died: "1987",
    diedLine: "Died 17 March 1987 in Los Angeles, of AIDS, aged 44",
    story:
      "The illustrator whose drawings made the 70s look the way they did. With Juan Ramos he found Jerry Hall, Grace Jones, Jessica Lange, Pat Cleveland and Tina Chow, and at Fiorucci he turned the shop windows into a live show.",
    timeline: [
      ["1943", "Born in Utuado, Puerto Rico; the family moves to New York when he is seven"],
      ["1962", "Starts at Women's Wear Daily while still at FIT"],
      ["1969", "Moves to Paris with Juan Ramos and works alongside Karl Lagerfeld"],
      ["1970s", "Draws for Vogue, Harper's Bazaar, Elle, Interview and The New York Times"],
      ["1976", "Puts live models in the Fiorucci windows in New York, as Joey Arias remembers"],
      ["1977", "One of the art directors for the opening of Studio 54"],
      ["1985", "Antonio's Tales from the Thousand and One Nights comes out"],
      ["1987", "Dies in Los Angeles, aged 44"],
    ],
    liftedUp: ["Jerry Hall", "Grace Jones", "Pat Cleveland", "Tina Chow", "Jessica Lange"],
    rooms: ["Fiorucci", "Studio 54"],
    // On film (Lisa, 13 Dec 2026: "combine 'xxx work' of people with a video box next to it, like we did with marlene. apply
    // to all"): work beside On film. Embeddable, checked with YouTube oEmbed 13 Dec 2026.
    videos: [
      { id: "uwq_zQQ2BgU", title: "Antonio Lopez in 1986 (Videofashion)" },
      { id: "aVd8Kgxy4io", title: "Antonio Lopez 1970: Sex Fashion & Disco - trailer" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLJiPgJr1TElo",
    said: [
      { episode: "s01e10", who: "Joey Arias", time: "00:13:13", quote: "It was Antonio Lopez who became the artistic director in '76, '77, and he would put Pat Cleveland, Jerry Hall, in the window to model the look. So that became the first windows of Fiorucci with live mannequins. No one ever saw that before." },
      { episode: "s01e10", who: "Joey Arias", time: "00:57:56", quote: "I remember Antonio Lopez was one of the art directors for the opening. We were in the front, with Fiorucci, all the Italians, squashing with Antonio trying to get in. And when they opened the velvet rope, we were the first ones walking in. It was like the Palace of Versailles." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q602865",
  },
  "edith-massey": {
    born: "1918",
    died: "1984",
    diedLine: "Died 24 October 1984 in Los Angeles, aged 66",
    aka: "the Egg Lady",
    story:
      "A Baltimore barmaid John Waters found at Pete's Hotel, who became the Egg Lady of Pink Flamingos, crying for more eggs from her playpen. She ran a thrift shop in Fell's Point and, in her sixties, fronted a punk band, Edie and the Eggs.",
    timeline: [
      ["1918", "Born in New York"],
      ["1969", "Tending bar at Pete's Hotel in Fell's Point, Baltimore, when John Waters casts her in Multiple Maniacs"],
      ["1972", "The Egg Lady in Pink Flamingos, with Divine"],
      ["1974", "Aunt Ida in Female Trouble"],
      ["1977", "Queen Carlotta in Desperate Living"],
      ["Late 1970s", "Sings with her punk band, Edie and the Eggs"],
      ["1981", "Cuddles in Polyester, her last Waters film"],
      ["1984", "Dies in Los Angeles, aged 66"],
    ],
    liftedUp: [],
    rooms: ["Pete's Hotel", "Edith's Shopping Bag"],
    // On film (Lisa, 13 Dec 2026: "combine 'xxx work' of people with a video box next to it, like we did with marlene. apply
    // to all"): work beside On film. Embeddable, checked with YouTube oEmbed 13 Dec 2026.
    videos: [
      { id: "z1DU0Vs2pq0", title: "Pink Flamingos (1972) - trailer" },
      { id: "b1f9NXNPwsQ", title: "Polyester (1981) - trailer" },
      { id: "E-lJjOY48hk", title: "Edith Massey interviewed, and a song" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLO25s_dXYApU",
    workVideos: {
      "Pink Flamingos": "z1DU0Vs2pq0",
      "Polyester": "b1f9NXNPwsQ",
    },
    said: [
      { episode: "s06e08", who: "William Norwich", time: "00:04:07", quote: "Hurrah, seeing Divine and a pig in the crib. More eggs, more eggs, more eggs! The Egg Lady and Divine herself." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q2734027",
  },
  "holly-woodlawn": {
    born: "1946",
    died: "2015",
    diedLine: "Died 6 December 2015 in Los Angeles, aged 69",
    story:
      "The Warhol superstar Lou Reed sang about in Walk on the Wild Side. With Candy Darling and Jackie Curtis she showed a generation what a drag star could be, on screen in Trash and Women in Revolt and later on the cabaret and downtown stage.",
    timeline: [
      ["1946", "Born in Juana Díaz, Puerto Rico"],
      ["1969", "Takes the name Woodlawn and makes her stage debut in Jackie Curtis's Heaven Grand in Amber Orbit"],
      ["1970", "Stars in Warhol and Paul Morrissey's Trash"],
      ["1971", "Women in Revolt, with Candy Darling and Jackie Curtis"],
      ["1972", "Lou Reed puts her in Walk on the Wild Side"],
      ["1973", "Solo cabaret debut at Reno Sweeney"],
      ["1978", "Co-stars with Divine in The Neon Woman"],
      ["1991", "Her memoir, A Low Life in High Heels"],
      ["2015", "Dies in Los Angeles, aged 69"],
    ],
    liftedUp: [],
    rooms: ["The Factory", "Reno Sweeney", "Club 57"],
    // On film (Lisa, 13 Dec 2026: "combine 'xxx work' of people with a video box next to it, like we did with marlene. apply
    // to all"): work beside On film. Embeddable, checked with YouTube oEmbed 13 Dec 2026.
    videos: [
      { id: "zEDmwUxndqI", title: "Trash (1970) with Joe Dallesandro" },
      { id: "qgifLGWfaH8", title: "Women in Revolt (1971) - trailer" },
      { id: "U5wuwngAXGA", title: "Holly Woodlawn interviewed" },
      { id: "je9_7Mjs4IA", title: "Holly on The Joan Rivers Show (1993)" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLGtnYFECVpA8",
    workVideos: {
      "Trash": "zEDmwUxndqI",
      "Women in Revolt": "qgifLGWfaH8",
    },
    said: [
      { episode: "s01e02", who: "Michael Musto", time: "00:55:24", quote: "I was in A Sound of Muzak by Marc Shaiman and Scott Wittman. Holly Woodlawn was Maria von Trapp at Club 57." },
      { episode: "s01e06", who: "James St. James", time: "00:22:33", quote: "Boy Bar was taking on the idea of self-branding, the drag queen as a personality, in the vein of Divine and Holly Woodlawn. It wasn't just female impersonation." },
      { episode: "s04e10", who: "Ann Magnuson", time: "00:19:23", quote: "The first time I saw men in drag, it was one of the pages for a film you could rent: Women in Revolt. With Candy Darling, Jackie Curtis and Holly Woodlawn. And I remember so clearly: what are those?" },
      { episode: "s05e06", who: "Christopher Makos", time: "00:38:26", quote: "Andy was showing it to the New York group, whether it was Candy Darling or Holly Woodlawn or the other creatures that inhabited the landscape Andy was surrounded with." },
      { episode: "s06e03", who: "Chi Chi Valenti", time: "00:02:00", quote: "I remember you at the Roosevelt Hotel Hollywood Gothic party, in LA, ages ago, and I think you were with Holly Woodlawn." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q1091285",
  },
  "patrick-mccarthy": {
    born: "1951",
    died: "2019",
    diedLine: "Died 24 February 2019 in New York, aged 67",
    story:
      "John Fairchild's number two and then his successor, who ran Women's Wear Daily and W, the papers the fashion world read first. He wanted Billy Norwich for WWD's Eye column, and never let him forget the newspaper strike.",
    timeline: [
      ["1951", "Born in Dedham, Massachusetts"],
      ["1970s", "Joins Fairchild in London, then runs the WWD Paris bureau"],
      ["1985", "Moves to New York to edit Women's Wear Daily"],
      ["1993", "Leads W after its relaunch"],
      ["1997", "Succeeds John Fairchild as chairman and editorial director of Fairchild Publications"],
      ["1998", "Co-chairs the Met Gala with Anna Wintour"],
      ["2010", "Steps down from Fairchild"],
      ["2019", "Dies in New York, aged 67"],
    ],
    liftedUp: [],
    rooms: ["Women's Wear Daily", "W magazine", "Metropolitan Museum of Art"],
    said: [
      { episode: "s06e08", who: "William Norwich", time: "00:14:23", quote: "Patrick McCarthy, who was John Fairchild's number two at Women's Wear Daily, called me. And Patrick said, we'd like to talk to you about the Eye column. And I said, I can't, because I think I'm going to be the new Suzy." },
      { episode: "s06e08", who: "William Norwich", time: "00:53:25", quote: "A little while later, Patrick McCarthy called, who was the head of W and Women's Wear Daily. And he said, well, what's it like being on strike? You fucking scab. And I said, don't worry about it, Patrick. The phone's not ringing." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q7147129",
  },
  // Batch 5 (8 Nov 2026). Facts: Wikipedia; Trojan: ICA (Trojan, Works on Paper, 2012) and The Face (Jan 1987).
  // Search pages 2 Dec 2026 ("gary barnes trojan" got a click): born 1966 as the ICA show and the National Portrait Gallery
  // give it (was 1964); the V&A says aged 22 - the ICA's 20 is kept. Photo, poster and circle: NPG x131399, V&A E.310-2011,
  // the ICA show text (artmap.com/icalondon/exhibition/trojan-2012).
  trojan: {
    born: "1966",
    died: "1986",
    diedLine: "Died in 1986 of a drug overdose, aged 20",
    story:
      "Leigh Bowery's flatmate and partner in looks: a self-taught painter and make-up artist from Croydon whose painted faces were some of the most copied in London's clubs. Susanne Bartsch calls the two of them pure magic.",
    timeline: [
      ["1966", "Born Gary Barnes in Croydon, South London"],
      ["Early 1980s", "Shares a flat with Leigh Bowery; the two make their looks together"],
      ["1983", "David Gwinnutt photographs him and Leigh at their flat in Whitechapel, Trojan in his painted 'Picasso face' - the print is now in the National Portrait Gallery"],
      ["1985", "One of the faces at Leigh's club Taboo"],
      ["1986", "John Maybury's poster Even to Spark Out Now Would Be No Pain carries his face (now in the V&A)"],
      ["1986", "Dies of a drug overdose, aged 20"],
      ["1987", "The Face runs The Trojan Story"],
      ["2012", "The ICA in London shows his drawings in Trojan, Works on Paper"],
    ],
    liftedUp: [],
    rooms: ["Taboo"],
    // His circle as the ICA show names it (2012): filmmaker John Maybury, designer and Taboo DJ Rachel Auburn.
    also: { heading: "His Taboo crowd", names: ["John Maybury", "Rachel Auburn"] },
    said: [
      { episode: "s02e03", who: "Susanne Bartsch", time: "00:17:12", quote: "Lee had a lofty apartment with Trojan. And him and Trojan were the ultimate magic to me. I wish Trojan didn't pass away. He was such a genius. And the two together, it doesn't get any better. Everything about them was just magical." },
      { episode: "s02e03", who: "Susanne Bartsch", time: "00:17:30", quote: "And they were just guys, and they weren't difficult. Lee was outrageous, really outrageous, and the more outrageous he could be, the happier he was. But they were really good friends." },
    ],
    // No Wikipedia article (checked 8 Nov 2026), so the name card links the ICA show page.
    readMore: { label: "on the ICA's Trojan show", href: "https://archive.ica.art/node/36044" },
  },
  "allan-carr": {
    born: "1937",
    died: "1999",
    diedLine: "Died 29 June 1999 in Beverly Hills, aged 62",
    story:
      "The producer behind Grease and La Cage aux Folles, and one of Hollywood's great party-givers. Nikki Haskell went to Swifty Lazar's parties on his arm, gave him lots of parties of her own, and still misses him to death.",
    timeline: [
      ["1937", "Born Allan Solomon in Chicago"],
      ["1966", "Starts his own management company"],
      ["1970s", "Manages Ann-Margret and produces her TV specials"],
      ["1978", "Co-produces Grease, the biggest film of the year"],
      ["1980", "Can't Stop the Music, with the Village People, flops"],
      ["1983", "La Cage aux Folles opens on Broadway and wins six Tonys"],
      ["1989", "Produces the Oscars, the year of the Snow White number"],
      ["1999", "Dies in Beverly Hills, aged 62"],
    ],
    liftedUp: [],
    rooms: [],
    // On film (Lisa, 13 Dec 2026: "combine 'xxx work' of people with a video box next to it, like we did with marlene. apply
    // to all"): work beside On film. Embeddable, checked with YouTube oEmbed 13 Dec 2026.
    videos: [
      { id: "PszLxP38Sjc", title: "Grease (1978) - trailer" },
      { id: "wBqsMnKUP6A", title: "Allan Carr in one of his last interviews" },
      { id: "6jC7ltHHsek", title: "The Fabulous Allan Carr (2018) - trailer" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLOIj_hVowvfA",
    workVideos: {
      "Grease": "PszLxP38Sjc",
    },
    said: [
      { episode: "s02e04", who: "Nikki Haskell", time: "00:42:31", quote: "I very rarely went back to LA. But when I did go back, I was very close to Allan Carr." },
      { episode: "s02e04", who: "James St. James", time: "00:42:41", quote: "He was fun. He was a fun one." },
      { episode: "s02e04", who: "Nikki Haskell", time: "00:42:48", quote: "I miss him to death. I used to go with him to Swifty's party. I'm not saying I went to every party with him, but I went to a lot of them. I gave Allan a lot of parties." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q2837687",
  },
  "howie-pyro": {
    born: "1960",
    died: "2022",
    diedLine: "Died 4 May 2022 in Los Angeles, aged 61",
    aka: "Howard Kusten",
    story:
      "A Mudd Club kid whose ideas Steve Mass ran with, then a punk bass player who started D Generation and played in Danzig, and the first DJ at Squeezebox. Legendary, as Michael Schmidt and James both say.",
    timeline: [
      ["1960", "Born Howard Kusten in New York, 28 June"],
      ["Late 1970s", "A teenager with his band The Blessed at Club 57, and a Mudd Club regular and early DJ"],
      ["1979", "The Blessed put out their single 'Deep Frenzy' on Daven Records, Howie on bass"],
      ["1991", "Co-founds D Generation in New York with Jesse Malin, on bass"],
      ["1993", "D Generation's first singles, 'No Way Out' and 'Wasted Years'"],
      ["1994", "D Generation's first album; DJs at Squeezebox at Don Hill's from its first nights"],
      ["1996", "D Generation's No Lunch on Columbia"],
      ["1999", "D Generation's third album, Through the Darkness, with his idea for the cover"],
      ["2000", "Plays bass in Danzig, until 2003: on Live on the Black Hand Side and 777: I Luciferi"],
      ["Later", "DJ and host of Intoxica Radio, a web radio show of 1950s and 60s rock'n'roll, garage, surf and rockabilly, and Howie Pyro's Sick Sick World"],
      ["2022", "Dies in Los Angeles, aged 61, after a liver transplant"],
    ],
    liftedUp: [],
    rooms: ["Mudd Club", "Club 57", "Squeezebox", "Don Hill's", "CBGB", "Max's Kansas City"],
    said: [
      { episode: "s02e06", who: "Michael Schmidt", time: "00:52:33", context: "Starting Squeezebox at Don Hill's: who played the records", quote: "In the very beginning, Howie Pyro DJed. Legendary. Howie was there from the beginning." },
      { episode: "s02e11", who: "Richard Boch", time: "00:18:33", context: "Steve Mass said yes to the Mudd Club kids' ideas", quote: "One of these kids, Howie Pyro, Phoebe Fitch, any of these people, if they presented Steve with an idea, Steve would go, oh, yeah, let's do that." },
      { episode: "s02e11", who: "Richard Boch", time: "00:34:49", context: "The Mudd Club's first DJs", quote: "There were other early DJs like Howie Pyro and people like that. But David's always considered the original DJ." },
      { episode: "s04e10", who: "Ann Magnuson", time: "00:35:08", context: "The first days of Club 57, in 1978", quote: "It tells you a lot about the beginnings in 1978, and Howie Pyro used to go there when he was a teenager, and he was in his band The Blessed." },
    ],
    // "On film" (Lisa, 28 Nov 2026, "do all 1-5": Howie needed his work and an On film box). Found on Lisa's Mac; all embed.
    videos: [
      { id: "5owZfoGwdAs", title: "D Generation - No Way Out (the video)" },
      { id: "iKCWkGIIAz8", title: "D Generation - No Way Out, live on TV" },
      { id: "sWKjJsXddlI", title: "D Generation live at Tower Records, West Village, 15 July 1996" },
      { id: "73BWPho7Qa8", title: "D Generation at The Abyss, Houston, 22 November 1996" },
      { id: "Hqzm_q-9gu8", title: "Walter Lure and Howie Pyro - The Blessed, live" },
      { id: "b5ryldUFjuc", title: "The Blessed - Deep Frenzy (the 1979 single)" },
      { id: "FET9y2RmzCI", title: "Howie Pyro tells how punk rock started for him" },
      { id: "ZKo8xIFjOw4", title: "Howie Pyro's Sick Sick World - Spook Shows" },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q5922098",
  },
  "iris-love": {
    born: "1933",
    died: "2020",
    diedLine: "Died 17 April 2020 in New York, of COVID-19, aged 86",
    story:
      "The archaeologist who found the Temple of Aphrodite at Knidos, a Guggenheim on her mother's side, and for fifteen years Liz Smith's partner. Liz loved to put her in the column as world famous archaeologist Iris Love.",
    timeline: [
      ["1933", "Born in New York"],
      ["1967", "Starts digging every summer at Knidos, Turkey"],
      ["1969", "Finds what she believes is the Temple of Aphrodite; inscriptions prove her right the next year"],
      ["1977", "Finds a Minoan settlement at Knidos"],
      ["2012", "Her Pekingese Malachy wins Best in Show at Westminster"],
      ["2020", "Dies in New York, aged 86"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e08", who: "James St. James", time: "00:56:33", quote: "Liz Smith was with Iris Love. That was her longtime companion. And she would write about Iris and she'd say, world famous archaeologist Iris Love. No such thing as a world famous archaeologist." },
      { episode: "s02e08", who: "Fenton Bailey", time: "00:56:50", quote: "She'd write about her own girlfriend. And at the party was world famous archaeologist Iris Love." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q17322473",
  },
  "steve-strange": {
    born: "1959",
    died: "2015",
    diedLine: "Died 12 February 2015 in Sharm el-Sheikh, Egypt, of a heart attack, aged 55",
    aka: "Stephen Harrington",
    story:
      "The face of the New Romantics. With Rusty Egan he ran Bowie nights at Billy's and then the Blitz, where everyone came in a new look every week, and Visage's Fade to Grey took the club sound into the charts.",
    timeline: [
      ["1959", "Born Stephen Harrington in Newbridge, Wales"],
      ["1978", "Starts Bowie nights at Billy's in Soho with Rusty Egan"],
      ["1979", "Takes over a weeknight at the Blitz in Covent Garden, where Spandau Ballet start out"],
      ["1980", "Fade to Grey is a top 10 hit, and he's in Bowie's Ashes to Ashes video"],
      ["1982", "Moves on to the Camden Palace with Egan"],
      ["2002", "His memoir, Blitzed!"],
      ["2015", "Dies in Egypt, aged 55"],
    ],
    liftedUp: ["Spandau Ballet"],
    rooms: ["Blitz Club", "Billy's", "Camden Palace"],
    // On film (Lisa, 13 Dec 2026: "combine 'xxx work' of people with a video box next to it, like we did with marlene. apply
    // to all"): work beside On film. Embeddable, checked with YouTube oEmbed 13 Dec 2026.
    videos: [
      { id: "UMPC8QJF6sI", title: "Visage - Fade to Grey" },
      { id: "uS9hfBF1Gb8", title: "Steve Strange and the Blitz Club (Soul Boys of the Western World)" },
      { id: "uJZ5iB42o7Y", title: "Steve Strange on Good Morning Britain (1983)" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLOJH73SUlCfQ",
    workVideos: {
      "Fade to Grey": "UMPC8QJF6sI",
    },
    said: [
      { episode: "s02e03", who: "Susanne Bartsch", time: "00:15:30", quote: "The Blitz was in Covent Garden, on a Monday of all nights. And then Steve took that, it was just incredible. The movement was called the New Romantics. And every week people had a completely new look." },
      { episode: "s02e03", who: "Fenton Bailey", time: "00:16:13", quote: "To this day, Steve Strange's Fade to Grey is one of my favorite singles. It's so good." },
      { episode: "s02e03", who: "Susanne Bartsch", time: "00:16:21", quote: "He was so charismatic. He had a crush on my boyfriend. I mean, he was such a character. What a lovely guy. I loved him." },
      { episode: "s01e01", who: "Dianne Brill", time: "00:10:27", quote: "I'm here from Tampa, where are my people? I'm looking for my tribesmen, and I was looking all over the place, but I didn't know about Steve Strange and I didn't know about the post-punk and new wave." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q2005601",
  },
  "candy-darling": {
    born: "1944",
    died: "1974",
    diedLine: "Died 21 March 1974 in New York, of lymphoma, aged 29",
    story:
      "The Warhol superstar Lou Reed gave the second verse of Walk on the Wild Side. Jackie Curtis put her on stage, Tennessee Williams wrote her into his play, and Peter Hujar photographed her in her hospital bed.",
    timeline: [
      ["1944", "Born in Forest Hills, Queens"],
      ["1967", "Stars in Jackie Curtis's play Glamour, Glory and Gold"],
      ["1968", "In Warhol's Flesh"],
      ["1971", "Women in Revolt, with Holly Woodlawn and Jackie Curtis"],
      ["1972", "Walk on the Wild Side; Tennessee Williams casts her in Small Craft Warnings"],
      ["1973", "Peter Hujar photographs her in her hospital bed"],
      ["1974", "Dies in New York, aged 29"],
    ],
    liftedUp: [],
    rooms: ["The Factory"],
    // On film (Lisa, 13 Dec 2026: "combine 'xxx work' of people with a video box next to it, like we did with marlene. apply
    // to all"): work beside On film. Embeddable, checked with YouTube oEmbed 13 Dec 2026.
    videos: [
      { id: "g0g6jEUSxhw", title: "Candy Darling on happiness (1970)" },
      { id: "OAfgnzGSU-8", title: "Jackie Curtis and Candy Darling rehearse Vain Victory (1971)" },
      { id: "qgifLGWfaH8", title: "Women in Revolt (1971) - trailer" },
      { id: "jkSeQ_xCKzU", title: "Beautiful Darling (2010) - trailer" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLe4jIuTM2MrI",
    workVideos: {
      "Women in Revolt": "qgifLGWfaH8",
    },
    said: [
      { episode: "s04e10", who: "Ann Magnuson", time: "00:13:10", quote: "They went to this play that I think Candy Darling was in. It might have been Vain Victories, that Jackie Curtis wrote. We saw footage of this crazy, exciting, thrilling, very hip and very unsquare world of alternative theater, with these drag performers." },
      { episode: "s04e10", who: "Ann Magnuson", time: "00:19:23", quote: "The first time I saw men in drag, it was one of the pages for a film you could rent: Women in Revolt. With Candy Darling, Jackie Curtis and Holly Woodlawn. And I remember so clearly: what are those?" },
      { episode: "s05e06", who: "Christopher Makos", time: "00:38:26", quote: "Andy was showing it to the New York group, whether it was Candy Darling or Holly Woodlawn or the other creatures that inhabited the landscape Andy was surrounded with." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q550202",
  },
  "david-wojnarowicz": {
    born: "1954",
    died: "1992",
    diedLine: "Died 22 July 1992 in New York, of AIDS, aged 37",
    story:
      "Painter, photographer, writer and the angriest voice of the AIDS years. He put Rimbaud on the streets of New York, made art in the empty Hudson piers, and wrote Close to the Knives before the disease took him.",
    timeline: [
      ["1954", "Born in Red Bank, New Jersey"],
      ["1978", "Rimbaud in New York: photos of a friend in an Arthur Rimbaud mask around the city"],
      ["1981", "Meets Peter Hujar, his lover, then mentor and friend"],
      ["1982", "Works with the band 3 Teens Kill 4"],
      ["Early 1980s", "Artists take over the empty piers on the Hudson; his pier is where Jenny Talia's mother makes her Warhol piece"],
      ["1987", "Hujar dies of AIDS. David moves into his loft and soon has the diagnosis himself"],
      ["1991", "Publishes Close to the Knives"],
      ["1992", "Dies in New York, aged 37"],
    ],
    liftedUp: [],
    rooms: ["Christopher Street Piers"],
    // On film (Lisa, 13 Dec 2026: "combine 'xxx work' of people with a video box next to it, like we did with marlene. apply
    // to all"): work beside On film. Embeddable, checked with YouTube oEmbed 13 Dec 2026.
    videos: [
      { id: "18X5dBp06Qs", title: "Art, AIDS and New York in the 80s (VICE, full film)" },
      // 14 Dec 2026: the official Kino Lorber trailer (was a fan upload).
      { id: "PJWIylD7xqA", title: "Wojnarowicz (2020) - official trailer" },
      { id: "ZvWBZjOZyio", title: "History Keeps Me Awake at Night, Whitney Museum" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLaAb3Mi0VQu4",
    said: [
      { episode: "s02e07", who: "Jenny Talia", time: "00:13:29", quote: "My mother worked with one of her friends. I think it was Pier 30, I'm going to forget which pier it was, David Wojnarowicz, the pier that he had. Artists kind of just took it over. My mother did a whole project there and created Andy Warhol in a casket with an IV of Campbell Soup." },
      { episode: "s01e10", who: "Fenton Bailey", time: "01:07:41", quote: "Have you seen the Wojnarowicz film? We need to send you the David Wojnarowicz film. I would really like for you to see it." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q952233",
  },
  "fabrice-simon": {
    born: "1951",
    died: "1998",
    diedLine: "Died 29 July 1998 in New York, of AIDS, aged 47",
    story:
      "The Haitian-born designer of the hand-beaded party dresses of the 80s. Cornelia Guest and Whitney Houston wore him, and one night at Area so did Linda Evans and James St. James, in the same look.",
    timeline: [
      ["1951", "Born in Port-au-Prince, Haiti"],
      ["1964", "Moves to America"],
      ["1981", "Wins a special Coty Award"],
      ["1980s", "His beaded dresses are at every party"],
      ["1980s", "James and Linda Evans dance at Area in the same Fabrice dress"],
      ["1998", "Dies in New York, aged 47"],
    ],
    liftedUp: [],
    rooms: ["Area"],
    said: [
      { episode: "s03e06", who: "James St. James", time: "00:30:22", quote: "I turned around and I saw Linda Evans, Krystle Carrington from Dynasty. And we had the same haircut and we were both wearing Fabrice beaded dresses, and we looked at each other and pointed and started dancing. And that attracted all the paparazzi." },
      { episode: "s03e06", who: "Eric Goode", time: "00:30:57", quote: "Oh my God, that is a funny story. And I do remember your blonde hair, reminiscent of Linda Evans' blow-dried blonde hair, and the Fabrice, those sequinned ones." },
      { episode: "s03e06", who: "James St. James", time: "00:31:08", quote: "Oh, those awful, awful Fabrices that we just loved because they were so beaded. Oh, they were terrible." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q5428163",
  },
  "frankie-knuckles": {
    born: "1955",
    died: "2014",
    diedLine: "Died 31 March 2014 in Chicago, aged 59",
    story:
      "The godfather of house music. A Bronx kid who learned at the Continental Baths after Larry Levan, took the sound to Chicago's Warehouse, and made Your Love and Baby Wants to Ride. For Larry Tee, he was the DJ generation that finally got paid.",
    timeline: [
      ["1955", "Born in the Bronx"],
      ["1974", "Resident DJ at the Continental Baths after Larry Levan leaves"],
      ["1977", "Resident DJ at the new Warehouse in Chicago"],
      ["1982", "Opens the Power Plant"],
      ["1987", "Your Love and Baby Wants to Ride come out on vinyl"],
      ["1997", "Grammy for Remixer of the Year"],
      ["2004", "Chicago names a street Frankie Knuckles Way"],
      ["2014", "Dies in Chicago, aged 59"],
    ],
    liftedUp: [],
    rooms: ["Continental Baths", "The World"],
    // On film (Lisa, 13 Dec 2026: "combine 'xxx work' of people with a video box next to it, like we did with marlene. apply
    // to all"): work beside On film. Embeddable, checked with YouTube oEmbed 13 Dec 2026.
    videos: [
      { id: "jOg4TxWUiQA", title: "Frankie on the Warehouse and Def Mix (Red Bull Music Academy)" },
      { id: "CAUryfrRtPU", title: "Frankie Knuckles tells it like it is" },
      { id: "SCE57bwb27M", title: "Frankie Knuckles - Your Love" },
      { id: "GSkr53xfFwg", title: "Frankie Knuckles - The Whistle Song" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLScFGf6cV_SY",
    workVideos: {
      "Frankie Knuckles – 'Your Love'": "SCE57bwb27M",
      "Frankie Knuckles – 'The Whistle Song'": "GSkr53xfFwg",
    },
    said: [
      { episode: "s03e08", who: "Larry Tee", time: "00:29:32", quote: "I thought since all the DJs went on to make $2 million, I had missed the boat somehow with Frankie Knuckles and David Morales and all that." },
      { episode: "s03e08", who: "James St. James", time: "00:53:15", quote: "The whole idea of being famous for being a DJ as a persona, as opposed to just the beats, because you had Frankie Knuckles, you had Larry Levan, you had David DePino and David Morales." },
      { episode: "s03e08", who: "Larry Tee", time: "00:56:31", quote: "I had a couple of number one dance records. So it was only then that I realized, oh, Frankie Knuckles and that generation, this new generation is really getting paid." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q205322",
  },
  "fred-hughes": {
    born: "1943",
    died: "2001",
    diedLine: "Died 14 January 2001 in New York, of multiple sclerosis, aged 57",
    story:
      "Andy Warhol's business manager and right-hand man, the dandy who ran the money side of the Factory and Interview and then Andy's estate. After Andy died he took Andy's place as Eric Goode's partner at MK.",
    timeline: [
      ["1943", "Born in Dallas"],
      ["1967", "Meets Warhol and soon runs his business"],
      ["1968", "At the Factory the day Valerie Solanas shoots Andy"],
      ["1974", "Moves into Andy's old house on Lexington Avenue"],
      ["1980s", "Publisher of Interview"],
      ["1987", "Executor of Andy's estate; sets up the Andy Warhol Foundation"],
      ["1988", "Becomes Eric Goode's partner at MK in Andy's place, as Eric tells it"],
      ["2001", "Dies in New York, aged 57"],
    ],
    liftedUp: [],
    rooms: ["The Factory", "Interview magazine", "MK"],
    said: [
      { episode: "s03e06", who: "Eric Goode", time: "00:34:30", quote: "Andy wanted to invest in MK and be a partner. And of course, he died in 1987. And then Fred Hughes, in lieu of Andy, became a partner of mine, who took over at the Factory after Andy died. And then, very sadly, Fred Hughes got MS and he died." },
      { episode: "s04e07", who: "Trey Speegle", time: "00:57:38", quote: "Those posters have come up for auctions. Sometimes they're credited to me, and in Fred Hughes' auction, who was Andy's right-hand man, in his estate auction, it was credited to McDermott and McGough." },
      { episode: "s05e06", who: "Christopher Makos", time: "00:41:23", quote: "Everybody has their personal Andy. Bob has his Andy. Fred Hughes had his Andy. Paige Powell has hers." },
    ],
    // The A–Z card links a Wikipedia list of several Fred Hughes (8 Nov 2026), so the name card links his own article.
    readMore: { label: "on Wikipedia", href: "https://en.wikipedia.org/wiki/Frederick_W._Hughes" },
  },  // Batch 6 (10 Nov 2026). Facts: Wikipedia; John Duka: New York Times obituary (23 Jan 1989) and wendybrandes.com.
  "john-duka": {
    born: "1949",
    died: "1989",
    diedLine: "Died in January 1989, of AIDS, aged 39",
    story:
      "The New York Times fashion writer who gave Susanne Bartsch's London shop in SoHo a full page before it even opened, and put a name to street fashion. He left the paper to start the styling firm Keeble Cavaco & Duka, today's KCD.",
    timeline: [
      ["1949", "Born"],
      ["1980", "Starts as a fashion reporter at The New York Times, with the column Notes on Fashion"],
      ["Early 1980s", "Writes up Susanne Bartsch's shop of young London designers before it opens"],
      ["1985", "Leaves the Times; marries Kezia Keeble, and with her and Paul Cavaco starts Keeble Cavaco & Duka"],
      ["1989", "Dies of AIDS, aged 39"],
      ["1996", "The firm is renamed KCD"],
    ],
    liftedUp: ["Susanne Bartsch"],
    rooms: ["The New York Times"],
    // Search pages 2 Dec 2026 ("john duka" got impressions): his partners in the firm, both on the site from S04E07.
    also: { heading: "Keeble Cavaco & Duka", names: ["Kezia Keeble", "Paul Cavaco"] },
    said: [
      { episode: "s02e03", who: "Susanne Bartsch", time: "00:10:37", quote: "When I started this whole movement, it was John Duka. Do you remember John Duka? He was Keeble, Cavaco and Duka. He labelled it street fashion. And he did a story on my store, which was a full page in the New York Times before I opened." },
      { episode: "s02e03", who: "Susanne Bartsch", time: "00:10:51", quote: "And it really got everyone focused on London. Saks, Barneys, Bergdorf, Browns… everyone was going to London." },
    ],
    // No Wikipedia article (checked 10 Nov 2026); the A–Z card only has a Google search, so the name card links his obituary.
    readMore: { label: "in his New York Times obituary", href: "https://www.nytimes.com/1989/01/23/obituaries/john-duka-39-former-times-writer-on-fashion-and-art.html" },
  },
  "judy-blame": {
    born: "1960",
    died: "2018",
    diedLine: "Died 19 February 2018, aged 58",
    aka: "Christopher Barnes",
    story:
      "London's punk stylist and jewellery maker, who turned safety pins, buttons and found junk into looks for Boy George, Neneh Cherry and Björk and helped shape The Face and i-D. Zaldy stayed with him on his first modelling trip to London.",
    timeline: [
      ["1960", "Born Christopher Barnes in Leatherhead, Surrey"],
      ["Late 1970s", "Leaves home at 17 to be a punk in London"],
      ["1981", "Back in London as Judy Blame; runs the Cha-Cha night at Heaven with Scarlett Cannon"],
      ["Mid 1980s", "Part of the House of Beauty and Culture with John Moore and Christopher Nemeth"],
      ["1980s–90s", "Styles for The Face and i-D, Neneh Cherry, Boy George and Björk"],
      ["Mid 1990s", "Styles the Levi's ad Zaldy models in"],
      ["2016", "The ICA in London gives him a retrospective, Never Again"],
      ["2018", "Dies, aged 58"],
    ],
    liftedUp: ["Zaldy"],
    rooms: ["Heaven (London)", "The Face", "i-D"],
    said: [
      { episode: "s04e04", who: "Zaldy", time: "00:45:29", quote: "Judy Blame was like, oh, you know, Glen Luchford, you got to shoot him for The Face. I fucking love Judy Blame. He took such great care of me the first time I went as a model in London. I stayed with him." },
      { episode: "s04e04", who: "Zaldy", time: "00:45:49", quote: "He's like, here, have some money. Some pocket money. He was just the most amazing person. Legendary." },
      { episode: "s04e04", who: "James St. James", time: "00:45:59", quote: "Legend. We lost a true legend when we lost Judy." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q6304344",
  },
  "pepper-labeija": {
    born: "1948",
    died: "2003",
    diedLine: "Died 14 May 2003 in New York, aged 54",
    story:
      "Mother of the House of LaBeija for more than twenty years and one of the queens of Paris Is Burning, famous for her Egyptian runway looks. Michelle Visage calls her legendary; Kevin Aviance met her when she was brought down to a ball in D.C.",
    timeline: [
      ["1948", "Born in the Bronx"],
      ["Late 1960s", "Arrives on New York's ballroom scene; in the 1968 film The Queen"],
      ["1976", "Starts walking her Egyptian looks, and goes on to win about 250 trophies"],
      ["1981", "Becomes Mother of the House of LaBeija, and stays until her death"],
      ["1989", "Named in Malcolm McLaren's Deep in Vogue"],
      ["1990", "Paris Is Burning comes out"],
      ["2003", "Dies of a heart attack in New York, aged 54"],
    ],
    liftedUp: [],
    rooms: ["House of LaBeija", "Paris Is Burning"],
    // On film (Lisa, 13 Dec 2026: "combine 'xxx work' of people with a video box next to it, like we did with marlene. apply
    // to all"): work beside On film. Embeddable, checked with YouTube oEmbed 13 Dec 2026.
    videos: [
      { id: "PD3mLQkm624", title: "T.V. Transvestite (1982), the first ballroom film, with Pepper LaBeija" },
      { id: "kcebUCQBmpQ", title: "Pepper LaBeija, legendary drag queen and house mother" },
      { id: "buZMcwlpSPs", title: "The Queen (1968): Crystal LaBeija blasts the judges" },
      { id: "9SqvD1-0odY", title: "Paris Is Burning - trailer" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLIDnYP2AXVxg",
    workVideos: {
      "The Queen (1968 film)": "buZMcwlpSPs",
      "Paris Is Burning": "9SqvD1-0odY",
    },
    said: [
      { episode: "s02e01", who: "Michelle Visage", time: "00:18:21", quote: "You also got that with Pepper LaBeija. Pepper's move. Pepper LaBeija was legendary. And I learned about all these pioneers when I came in. This was all kind of: here is your education." },
      { episode: "s01e08", who: "Luis Xtravaganza Camacho", time: "00:25:43", quote: "There was that reverence of, oh, there is Dorian Corey. Just like Avis Pendavis, just like Pepper LaBeija. I knew Pepper LaBeija a little bit more than I knew the others." },
      { episode: "s03e03", who: "Kevin Aviance", time: "00:05:58", quote: "I met Pepper and Dorian Corey and all those guys. They brought them to D.C., to me, and they were just so amazing." },
      { episode: "s03e03", who: "James St. James", time: "00:48:00", quote: "You are the Dorian Corey, the Pepper LaBeija of our times." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q7166361",
  },
  "cookie-mueller": {
    born: "1949",
    died: "1989",
    diedLine: "Died 10 November 1989 in New York, aged 40",
    aka: "Dorothy Karen Mueller",
    story:
      "One of John Waters' Dreamlanders, from Pink Flamingos to Desperate Living, then a downtown writer with the Ask Dr. Mueller column in the East Village Eye and art reviews in Details. Michael Musto adored her.",
    timeline: [
      ["1949", "Born Dorothy Karen Mueller in Baltimore"],
      ["1969", "Meets John Waters at the premiere of Mondo Trasho"],
      ["1972", "Cookie the spy in Pink Flamingos"],
      ["1974", "Female Trouble; Waters credits her with the title"],
      ["1980s", "Writes Ask Dr. Mueller for the East Village Eye and art reviews for Details"],
      ["1986", "Marries the Italian artist Vittorio Scarpati; Nan Goldin photographs the wedding"],
      ["1989", "Dies of AIDS-related pneumonia, aged 40"],
      ["1990", "Her book Walking Through Clear Water in a Pool Painted Black comes out"],
    ],
    liftedUp: [],
    rooms: ["East Village Eye", "Details", "Club 57", "Straight to Hell"],
    // On film (Lisa, 13 Dec 2026: "combine 'xxx work' of people with a video box next to it, like we did with marlene. apply
    // to all"): work beside On film. Embeddable, checked with YouTube oEmbed 13 Dec 2026.
    videos: [
      { id: "dJeKK2kqn1A", title: "Cookie Mueller: Art Hag" },
      { id: "GKmuAWU5muM", title: "Sylvia Miles, Ronee Blakley and Cookie Mueller at the Chelsea Hotel" },
      { id: "8zRYtizZ498", title: "Stumbling Onto Wildness: Cookie Mueller on Film (Metrograph)" },
      { id: "cwv8R20eBbQ", title: "A Cookie Mueller tribute interview (2018)" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLR75nChi1wSY",
    said: [
      { episode: "s01e02", who: "Michael Musto", time: "00:42:19", quote: "And I adored Cookie Mueller, who was another sort of diarist. She was like a downtown Candace Bushnell. She would have been bigger and bigger." },
      { episode: "s04e10", who: "Ann Magnuson", time: "00:39:05", quote: "There were also theater troupes that would rent the space out. Cookie Mueller's girlfriend, Sharon Niesp, was in a production of Tooth of Crime by Sam Shepard." },
      { episode: "s04e07", who: "Trey Speegle", time: "00:20:01", quote: "The first six weeks we booked to talk or to do whatever they wanted to do: John Waters, Fran Lebowitz, Quentin Crisp, Cookie Mueller, Taylor Mead, Jackie Curtis, Kenneth Anger, and on and on." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q5167087",
  },
  "david-cole": {
    born: "1962",
    died: "1995",
    diedLine: "Died 24 January 1995 in New York, aged 32",
    story:
      "Half of C+C Music Factory with Robert Clivillés, and the music man who gave Michelle Visage her start: she sang for him, hit the high note and was told to pack for Virginia Beach as one of Seduction.",
    timeline: [
      ["1962", "Born in Johnson City, Tennessee"],
      ["1980s", "Plays at the New York club Better Days, where Clivillés is the DJ"],
      ["Late 1980s", "With Clivillés, puts together the girl group Seduction"],
      ["1989", "Starts C+C Music Factory with Clivillés"],
      ["1990", "Gonna Make You Sweat goes to No. 2 in the US"],
      ["Early 1990s", "Produces hits for Mariah Carey, Aretha Franklin and Whitney Houston"],
      ["1995", "Dies in New York, aged 32; Mariah Carey and Boyz II Men write One Sweet Day in his memory"],
    ],
    liftedUp: ["Michelle Visage"],
    rooms: ["Seduction"],
    // On film (Lisa, 13 Dec 2026: "combine 'xxx work' of people with a video box next to it, like we did with marlene. apply
    // to all"): work beside On film. Embeddable, checked with YouTube oEmbed 13 Dec 2026.
    videos: [
      { id: "LaTGrV58wec", title: "C+C Music Factory - Gonna Make You Sweat (Everybody Dance Now)" },
      { id: "Rsndn_LxpAI", title: "C+C Music Factory - Takin' Over, with Martha Wash" },
      { id: "m6WMOzXIoQA", title: "David Cole interviewed in 1992" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLGVZIm_lKQ1o",
    workVideos: {
      "C+C Music Factory": "Rsndn_LxpAI",
      "C+C Music Factory – 'Gonna Make You Sweat (Everybody Dance Now)'": "LaTGrV58wec",
    },
    said: [
      { episode: "s02e01", who: "Michelle Visage", time: "00:43:38", quote: "David Cole, rest in peace, said, what are you going to sing? And I was like, oh, Déjà Vu by Teena Marie. So I sang Déjà Vu, and David was like, nice. And David was the music guy, you know." },
      { episode: "s02e01", who: "Michelle Visage", time: "00:44:13", quote: "And David Cole said, if you sing that high, you've got the job. … And he's like, pack your panties. You're going to Virginia Beach." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q1174042",
  },
  "dorian-corey": {
    born: "1937",
    died: "1993",
    diedLine: "Died 29 August 1993 in New York, aged 56",
    aka: "Frederick Legg",
    story:
      "Drag performer, designer and mother of the House of Corey, whose talk at her make-up table in Paris Is Burning made her a legend. After her death a mummified body turned up in her closet, and as Luis says, those queens know how to keep a secret.",
    timeline: [
      ["1937", "Born Frederick Legg in Buffalo, New York"],
      ["1950s", "Window dresser in Buffalo, then Parsons School of Design in New York"],
      ["1960s", "Tours as a snake dancer with the Pearl Box Revue"],
      ["1972", "On the Pearl Box Revue album Call Me MISSter"],
      ["1990", "Paris Is Burning comes out"],
      ["1993", "Dies in New York, aged 56; the body of Robert Worley is found among her things"],
    ],
    liftedUp: [],
    rooms: ["Paris Is Burning"],
    // On film (Lisa, 13 Dec 2026: "combine 'xxx work' of people with a video box next to it, like we did with marlene. apply
    // to all"): work beside On film. Embeddable, checked with YouTube oEmbed 13 Dec 2026.
    videos: [
      { id: "T3CXj9_Z_mk", title: "Dorian Corey in Paris Is Burning" },
      { id: "Gtg1B28hTTk", title: "Dorian Corey on shade" },
      { id: "9SqvD1-0odY", title: "Paris Is Burning - trailer" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLBz_AjtYGJqA",
    workVideos: {
      "Paris Is Burning": "9SqvD1-0odY",
    },
    said: [
      { episode: "s01e08", who: "James St. James", time: "00:24:37", quote: "Dorian Corey has that great moment in Paris Is Burning where she's putting the makeup on… It's such an iconic moment in film." },
      { episode: "s01e08", who: "Luis Xtravaganza Camacho", time: "00:25:12", quote: "I found out like everybody else. Those queens know how to keep a secret." },
      { episode: "s01e08", who: "Luis Xtravaganza Camacho", time: "00:25:43", quote: "I knew her in the ballrooms. It wasn't like she was saying, what's up, Luis? But there was that reverence of, oh, there is Dorian Corey." },
      { episode: "s03e03", who: "Kevin Aviance", time: "00:06:18", quote: "Dorian Corey reminded me of my dad's family. All this blonde hair and this eyeliner. She didn't feel well that night. And then they called her to the stage and she came to life. These feathers started popping up everywhere, and she just shook herself, and she was such a glamorous girl." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q5297781",
  },
  "herb-ritts": {
    born: "1952",
    died: "2002",
    diedLine: "Died 26 December 2002 in Los Angeles, aged 50",
    story:
      "The Los Angeles photographer of the supermodel years, behind Madonna's True Blue cover and the Wicked Game video. He believed in Michael Schmidt early enough to pay for a dress himself so he could shoot Tina Turner in it.",
    timeline: [
      ["1952", "Born in Brentwood, Los Angeles"],
      ["Late 1970s", "A picture of his friend Richard Gere by an old Buick gets him noticed"],
      ["1986", "Shoots Madonna for True Blue and Tina Turner for Break Every Rule"],
      ["1989", "The Rolling Stone supermodel group portrait; directs Madonna's Cherish video"],
      ["1991", "Directs Chris Isaak's Wicked Game video"],
      ["Early 1990s", "Pays for Michael Schmidt's crystal dress for a Tina Turner shoot"],
      ["1996", "His Boston Museum of Fine Arts show draws more than 250,000 people"],
      ["2002", "Dies of pneumonia in Los Angeles, aged 50"],
    ],
    liftedUp: ["Michael Schmidt"],
    rooms: ["Interview magazine", "Vanity Fair", "Rolling Stone"],
    // On film (Lisa, 13 Dec 2026: "combine 'xxx work' of people with a video box next to it, like we did with marlene. apply
    // to all"): work beside On film. Embeddable, checked with YouTube oEmbed 13 Dec 2026.
    videos: [
      { id: "0cG38GFbflI", title: "Herb Ritts interviewed by Jeanne Beker (Fashion TV, 1992)" },
      { id: "8q2WS6ahCnY", title: "Madonna - Cherish, directed by Herb Ritts" },
      { id: "z1mobMNFM-w", title: "Herb Ritts on making the Cherish video (MTV)" },
      { id: "JoQPMxEdSzs", title: "Chris Isaak - Wicked Game, directed by Herb Ritts" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLLHdZfwDWCBo",
    workVideos: {
      "Madonna, 'Cherish' video": "8q2WS6ahCnY",
      "Chris Isaak, 'Wicked Game' video": "JoQPMxEdSzs",
    },
    said: [
      { episode: "s02e06", who: "Michael Schmidt", time: "00:29:17", quote: "Herb Ritts asked me to make a dress for a photo shoot. And I said, of course. And so I designed this crystal linked dress." },
      { episode: "s02e06", who: "Michael Schmidt", time: "00:29:41", quote: "So Herb took me aside and he said, listen, just do it. I will pay for it. I want to shoot her in something like this. I believe in you." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q384866",
  },
  "jackie-curtis": {
    born: "1947",
    died: "1985",
    diedLine: "Died 15 May 1985 in New York, aged 38",
    aka: "John Curtis Holder Jr.",
    story:
      "Warhol superstar, playwright and poet who wrote Glamour, Glory and Gold and Vain Victory, and starred in Flesh and Women in Revolt with Candy Darling and Holly Woodlawn. Ann Magnuson first met that world on film, long before she got to New York.",
    timeline: [
      ["1947", "Born John Curtis Holder Jr. in New York"],
      ["1965", "First stage role at La MaMa, with Bette Midler"],
      ["1967", "Glamour, Glory and Gold, with Candy Darling and Robert De Niro"],
      ["1968", "In Warhol's Flesh"],
      ["1971", "Vain Victory at La MaMa; stars in Women in Revolt"],
      ["1972", "Lou Reed sings about Jackie in Walk on the Wild Side"],
      ["1985", "Dies of a heroin overdose in New York, aged 38"],
      ["2004", "The documentary Superstar in a Housedress"],
    ],
    liftedUp: [],
    rooms: ["La MaMa", "Women in Revolt", "Straight to Hell"],
    // On film (Lisa, 13 Dec 2026: "combine 'xxx work' of people with a video box next to it, like we did with marlene. apply
    // to all"): work beside On film. Embeddable, checked with YouTube oEmbed 13 Dec 2026.
    videos: [
      { id: "QX0o0zKn4xg", title: "Superstar in a Housedress - trailer" },
      { id: "dmWpkUkJWTE", title: "Superstar in a Housedress - an excerpt" },
      { id: "OAfgnzGSU-8", title: "Jackie Curtis and Candy Darling rehearse Vain Victory (1971)" },
      { id: "aqDLXW6RVJs", title: "Vain Victory - highlights" },
      { id: "qgifLGWfaH8", title: "Women in Revolt (1971) - trailer" },
      { id: "LPdZyMQKsE4", title: "Paul Morrissey on Jackie Curtis, Candy Darling and Holly Woodlawn" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLLHIfkuePxWA",
    workVideos: {
      "Women in Revolt": "qgifLGWfaH8",
    },
    said: [
      { episode: "s04e10", who: "Ann Magnuson", time: "00:13:10", quote: "They went to this play that I think Candy Darling was in. It might have been Vain Victory that Jackie Curtis wrote. But anyway, we saw footage of this crazy, exciting, thrilling, very hip and very unsquare world of alternative theater with these drag performers." },
      { episode: "s04e10", who: "Ann Magnuson", time: "00:19:47", quote: "Women in Revolt, with Candy Darling, Jackie Curtis and Holly Woodlawn. And I remember so clearly…" },
      { episode: "s02e11", who: "James St. James", time: "00:42:53", quote: "Every time she was on stage, she just stole it from Jackie Curtis and Taylor Mead and whoever else was in the play." },
      { episode: "s04e07", who: "Trey Speegle", time: "00:20:01", quote: "The first six weeks we booked to talk or to do whatever they wanted to do: John Waters, Fran Lebowitz, Quentin Crisp, Cookie Mueller, Taylor Mead, Jackie Curtis, Kenneth Anger, and on and on." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q1276110",
  },
  "larry-levan": {
    born: "1954",
    died: "1992",
    diedLine: "Died 8 November 1992 in New York, aged 38",
    aka: "Lawrence Philpot",
    story:
      "The DJ of the Paradise Garage, where his Saturday nights from 1977 to 1987 became legend. He started out sewing dresses for the Harlem balls and playing records at the Continental Baths with his best friend Frankie Knuckles.",
    timeline: [
      ["1954", "Born Lawrence Philpot in Brooklyn"],
      ["Early 1970s", "Makes dresses for the Harlem balls; DJs at the Continental Baths, then SoHo Place"],
      ["1976", "Plays Michael Brody's Reade Street club"],
      ["1977", "Brody opens the Paradise Garage, with Larry in the booth"],
      ["Early 1980s", "The Peech Boys' Don't Make Me Wait; remixes for Gwen Guthrie, Inner Life and Taana Gardner"],
      ["1987", "The Garage closes with a 48-hour party"],
      ["1992", "Tours Japan, then dies of heart failure in New York, aged 38"],
      ["2004", "Dance Music Hall of Fame"],
    ],
    liftedUp: [],
    rooms: ["Paradise Garage", "Continental Baths"],
    // On film (Lisa, 13 Dec 2026: "combine 'xxx work' of people with a video box next to it, like we did with marlene. apply
    // to all"): work beside On film. Embeddable, checked with YouTube oEmbed 13 Dec 2026.
    videos: [
      { id: "9s8pP63l6nk", title: "Maestro (2003) - trailer" },
      { id: "JuLaAA6lHes", title: "Larry's Garage, a documentary about Larry Levan and the Paradise Garage - trailer" },
      { id: "C5L4OI8dOOM", title: "DJ pioneers: Larry Levan" },
      { id: "39JerMg2IQE", title: "Larry Levan live at the Paradise Garage (1979)" },
      { id: "B3cGe4GwZR8", title: "Larry Levan - the final night of the Paradise Garage, 26 September 1987" },
      { id: "aLZdv0BrSZE", title: "Peech Boys - Don't Make Me Wait" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLNQN2Y4aVVlk",
    workVideos: {
      "Paradise Garage": "JuLaAA6lHes",
      "Peech Boys – 'Don't Make Me Wait'": "aLZdv0BrSZE",
    },
    said: [
      { episode: "s03e01", who: "Patricia Field", time: "00:15:13", quote: "But also, you know, the Paradise Garage with Larry Levan. I love that place. … You go in there like, I don't know, 2 a.m. You go out there like at 8 a.m. And it was daytime." },
      { episode: "s03e08", who: "James St. James", time: "00:53:15", quote: "The idea of celebrity DJ in the 80s… as opposed to just the beats, you know, because you had Frankie Knuckles, you had Larry Levan, you had David DePino and David Morales." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q1341804",
  },
  "marcus-leatherdale": {
    born: "1952",
    died: "2022",
    diedLine: "Died 22 April 2022 in McCluskieganj, India, aged 69",
    story:
      "Canadian photographer who ran Robert Mapplethorpe's office and then shot the downtown crowd for Details. His first show hung on the second floor of the first Danceteria in 1980, the summer of Trey Speegle's first night out in New York.",
    timeline: [
      ["1952", "Born in Montreal"],
      ["1978", "Moves to New York; Robert Mapplethorpe's office manager, then assistant curator to Sam Wagstaff"],
      ["1980", "First shows, at Danceteria; photographs Danceteria and Club 57"],
      ["1982", "Starts shooting for Details, until 1990"],
      ["1983", "The book New York 1983, with Kathy Acker"],
      ["1993", "Starts spending half of each year in Banaras, India"],
      ["1999", "Moves to Jharkhand to photograph Adivasi communities"],
      ["2022", "Dies at home in India, aged 69"],
    ],
    liftedUp: [],
    rooms: ["Danceteria", "Club 57", "Details"],
    // On film (Lisa, 13 Dec 2026: "combine 'xxx work' of people with a video box next to it, like we did with marlene. apply
    // to all"): work beside On film. Embeddable, checked with YouTube oEmbed 13 Dec 2026.
    videos: [
      { id: "2lVSn4RVv8A", title: "Marcus Leatherdale at the Meisel Art Gallery (WOW Presents)" },
      { id: "ERId285VZ9o", title: "Marcus Leatherdale on modern photography" },
      { id: "WivHVG4fAcU", title: "A Marcus Leatherdale photo exhibition" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLf0TaDG25_SY",
    said: [
      { episode: "s04e07", who: "Trey Speegle", time: "00:11:39", quote: "Marcus Leatherdale did have his first photography show on the second floor. There was like a kind of TV lounge. And Keith had painted a mural over the staircase." },
      { episode: "s04e10", who: "James St. James", time: "00:42:04", quote: "I see there were art shows by Nan Goldin, Marcus Leatherdale, Jenny Holzer, Barbara Kruger." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q16151820",
  },  // Batch 7 (11 Nov 2026). Facts: Wikipedia; Don Hill: WNYC (1 Apr 2011).
  nico: {
    born: "1938",
    died: "1988",
    diedLine: "Died 18 July 1988 in Ibiza, aged 49",
    aka: "Christa Päffgen",
    story:
      "German model, singer and Warhol superstar who sang on The Velvet Underground & Nico, then made the dark harmonium albums that gave goth its sound. For Johnny Dynell she stands for the Mudd Club's dark side.",
    timeline: [
      ["1938", "Born Christa Päffgen in Cologne"],
      ["1959", "Plays herself in Fellini's La Dolce Vita"],
      ["1966", "In Warhol's Chelsea Girls"],
      ["1967", "The Velvet Underground & Nico, and her own first album, Chelsea Girl"],
      ["1968", "The Marble Index, her harmonium album with John Cale"],
      ["1979", "Comeback concert at CBGB"],
      ["1988", "Dies in Ibiza after a fall from her bicycle, aged 49"],
    ],
    liftedUp: [],
    rooms: ["The Factory", "CBGB", "Mudd Club"],
    said: [
      { episode: "s06e03", who: "Johnny Dynell", time: "00:29:54", quote: "Mudd was like heroin, it was black. It was dark, and you'd get your bag stolen. Mudd Club was kind of dark, a little bit scary. You know, Marianne Faithfull and, like, Nico." },
      { episode: "s02e11", who: "James St. James", time: "00:27:11", quote: "People have such a soft spot for her. They love her. It was sort of like maybe a Nico situation, where she's just always off, but you love her nonetheless." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q44634",
  },
  "richard-frank": {
    born: "1953",
    died: "1995",
    diedLine: "Died 27 August 1995 in Los Angeles, aged 42",
    story:
      "Juilliard-trained actor, Father Vogler in Amadeus, and Ann Magnuson's assistant Jules on Anything but Love. They became very close, and when he was dying of AIDS the cast took turns at his hospital bed.",
    timeline: [
      ["1953", "Born in Boston"],
      ["1970s", "Trains as an actor at Juilliard"],
      ["1984", "Father Vogler in Amadeus"],
      ["1989", "Starts as Jules Bennett on Anything but Love, until 1992"],
      ["Early 1990s", "The first Roy Cohn in Tony Kushner's Angels in America"],
      ["1995", "Last role, in Mad About You; dies of AIDS in Los Angeles, aged 42"],
    ],
    liftedUp: [],
    rooms: ["Anything but Love"],
    // On film (Lisa, 13 Dec 2026: "combine 'xxx work' of people with a video box next to it, like we did with marlene. apply
    // to all"): work beside On film. Embeddable, checked with YouTube oEmbed 13 Dec 2026.
    videos: [
      { id: "3yKE9gEkFWg", title: "Anything But Love - opening credits" },
      { id: "hCOCNPN2TsE", title: "Ann Magnuson on Anything But Love (Later with Bob Costas, 1990)" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLInPIHw0UzKQ",
    workVideos: {
      "Anything But Love": "3yKE9gEkFWg",
    },
    said: [
      { episode: "s04e10", who: "Ann Magnuson", time: "00:59:58", quote: "Richard Frank, who played my assistant, he was Juilliard trained. He was a wonderful actor. We became very close, and he died of AIDS. And we all were taking turns at the hospital." },
      { episode: "s04e10", who: "Ann Magnuson", time: "01:00:22", quote: "Richard Lewis was there more than anybody, sitting there through the night. He was so devoted to Rick Frank as a friend." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q7325768",
  },
  "way-bandy": {
    born: "1941",
    died: "1986",
    diedLine: "Died 13 August 1986 in New York, aged 45",
    aka: "Ronald Duane Wright",
    story:
      "The make-up artist of the disco years, for Elizabeth Taylor, Cher and Diana Ross, and the author of Designing Your Face. James St. James's diaries say he and Lisa Edelstein spent nearly every night with him for a year, and at Area a young Michael Schmidt helped him make the Fashion theme.",
    timeline: [
      ["1941", "Born Ronald Duane Wright in Birmingham, Alabama"],
      ["1966", "Moves to New York and goes to beauty school"],
      ["1969", "Make-up director at Charles of the Ritz, where he meets Francesco Scavullo"],
      ["1976", "Does Margaux Hemingway's make-up for Lipstick"],
      ["1977", "Designing Your Face comes out and becomes a best seller"],
      ["1980s", "Makes Area's Fashion theme, with Michael Schmidt helping"],
      ["1986", "His make-up on Nancy Reagan runs in Harper's Bazaar; dies of AIDS, aged 45"],
    ],
    liftedUp: ["Michael Schmidt"],
    rooms: ["Area"],
    said: [
      { episode: "s01e03", who: "James St. James", time: "00:08:03", quote: "I thought that I only met, like, Way Bandy, the famous makeup artist. I only thought I met him once. We spent every night with him for like a year." },
      { episode: "s03e06", who: "Eric Goode", time: "00:15:58", quote: "Michael Schmidt helped Way Bandy. That's when Michael Schmidt was just a child and he was just starting out. He helped in Fashion." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q14949982",
  },
  "wendy-wild": {
    born: "1956",
    died: "1996",
    diedLine: "Died 26 October 1996, of breast cancer, aged 40",
    story:
      "Singer with Pulsallama and the Mad Violets, who came to Manhattan with John Sex and performed with him for years. A Pyramid girl who go-go danced on the bar, she helped start Wigstock.",
    timeline: [
      ["1956", "Born; grows up in Northport, Long Island"],
      ["Late 1970s", "Moves to Manhattan with John McLoughlin, soon John Sex"],
      ["1981", "In The Sound of Muzak at Club 57"],
      ["1982", "Tours England with Pulsallama"],
      ["1983", "In Peter Pan at Danceteria"],
      ["1980s", "Go-go dances on the bar at the Pyramid; helps start Wigstock"],
      ["1988", "Plays Tokyo with John Sex; in Mondo New York"],
      ["1996", "Dies of breast cancer, aged 40"],
    ],
    liftedUp: [],
    rooms: ["Club 57", "Pyramid Club", "Danceteria", "Wigstock"],
    // On film (Lisa, 13 Dec 2026: "combine 'xxx work' of people with a video box next to it, like we did with marlene. apply
    // to all"): work beside On film. Embeddable, checked with YouTube oEmbed 13 Dec 2026.
    videos: [
      { id: "VezFhcdAAo0", title: "Wendy Wild performs at the Pyramid Club" },
      { id: "0CBK18YhNWY", title: "Wendy Wild - Fever" },
      { id: "joaz_sKrNgQ", title: "Das Furlines live in Toronto (1986)" },
      { id: "e4zDaWVtdnk", title: "Kestutis Nakas, John Sex and Wendy Wild" },
      { id: "WBgFK83tysU", title: "Mondo New York - trailer" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLdxqUnWOrGbs",
    workVideos: {
      "Mondo New York": "WBgFK83tysU",
    },
    said: [
      { episode: "s04e10", who: "James St. James", time: "00:38:22", quote: "John Sex, Wendy Wild, Lypsinka, Peter Kwaloff." },
      { episode: "s04e10", who: "Ann Magnuson", time: "00:48:55", quote: "Yes, John Sex and Wendy Wild performed a lot at the Pyramid." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q7982824",
  },
  "willi-ninja": {
    born: "1961",
    died: "2006",
    diedLine: "Died 2 September 2006 in New York, aged 45",
    aka: "William Roscoe Leake",
    story:
      "The godfather of voguing and Mother of the House of Ninja, who taught models and pop stars how to walk. Michelle Visage met him on the Christopher Street piers, and he opened Susanne Bartsch's first Love Ball.",
    timeline: [
      ["1961", "Born William Roscoe Leake in New Hyde Park, New York"],
      ["1982", "Starts the House of Ninja"],
      ["1989", "Stars in Malcolm McLaren's Deep in Vogue video; opens the first Love Ball"],
      ["1990", "Paris Is Burning comes out"],
      ["Early 1990s", "Dances in Janet Jackson's videos; walks for Jean-Paul Gaultier"],
      ["2004", "Opens his modelling agency, Elements of Ninja"],
      ["2006", "Dies of AIDS-related heart failure, aged 45"],
      ["2023", "Google gives him a Doodle"],
    ],
    liftedUp: [],
    rooms: ["House of Ninja", "Love Ball", "Paris Is Burning"],
    // On film (Lisa, 13 Dec 2026: "combine 'xxx work' of people with a video box next to it, like we did with marlene. apply
    // to all"): work beside On film. Embeddable, checked with YouTube oEmbed 13 Dec 2026.
    videos: [
      { id: "PpRG5_VyZKM", title: "Willi Ninja interviewed and voguing on a talk show (2005)" },
      { id: "7vgY2QVTeAM", title: "Willi Ninja voguing (1998)" },
      { id: "Og3Px_7pL6I", title: "Malcolm McLaren - Deep in Vogue, with Willi Ninja" },
      { id: "PX_28LNGZj0", title: "Willi Ninja at the How Do I Look screening" },
      { id: "9SqvD1-0odY", title: "Paris Is Burning - trailer" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLFqS_kD-ZQDU",
    workVideos: {
      "Paris Is Burning": "9SqvD1-0odY",
    },
    said: [
      { episode: "s02e01", who: "Michelle Visage", time: "00:13:02", quote: "And then I went to the piers with them, and that's where I met Willi Ninja and Cesar Ninja." },
      { episode: "s02e03", who: "Susanne Bartsch", time: "00:43:08", quote: "It's important to have the house ball community be part of it. I never forget, we opened with Willi Ninja and the Xtravaganzas opening a ball, and people were crazy. They'd never seen anything like it." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q718111",
  },
  "anya-phillips": {
    born: "1955",
    died: "1981",
    diedLine: "Died 19 June 1981 in Valhalla, New York, of cancer, aged 26",
    story:
      "Taiwan-born punk stylist, photographer and manager of James Chance and the Contortions, and one of the three people behind the Mudd Club with Steve Mass and Diego Cortez. She made the dress Debbie Harry wears on the Plastic Letters cover.",
    timeline: [
      ["1955", "Born in Taipei County, Taiwan"],
      ["1974", "Wins a scholarship to Parsons, and soon drops out"],
      ["Late 1970s", "Photographs for New York Rocker and Punk; a dominatrix act at CBGB with Terence Sellers"],
      ["1978", "Co-founds the Mudd Club; starts managing James Chance and the Contortions; makes Debbie Harry's Plastic Letters dress"],
      ["1979", "Diagnosed with cancer"],
      ["1981", "A benefit at Bond's raises money for her treatment; dies aged 26"],
    ],
    liftedUp: [],
    rooms: ["Mudd Club", "CBGB"],
    // On film (Lisa, 13 Dec 2026: "combine 'xxx work' of people with a video box next to it, like we did with marlene. apply
    // to all"): work beside On film. Embeddable, checked with YouTube oEmbed 13 Dec 2026.
    videos: [
      { id: "RckPj9PVv7o", title: "Intro by Anya Phillips (James Chance)" },
      { id: "uCI24Lt9aNQ", title: "James Chance and the Contortions - Contort Yourself" },
      { id: "kmRRCUTaoMU", title: "Anya Phillips in The Foreigner (1978), scene 1" },
      { id: "-BMUPVfMKbg", title: "Anya Phillips in The Foreigner (1978), scene 2" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLP2AS7E28oVI",
    workVideos: {
      "James Chance and the Contortions": "uCI24Lt9aNQ",
    },
    said: [
      { episode: "s02e11", who: "Richard Boch", time: "00:22:39", quote: "He signed the lease with Steve Mass when they were looking for a space. Him, Anya Phillips and Diego Cortez, his co-founders in the Mudd Club, who really were just sort of muses to Steve." },
      { episode: "s02e11", who: "Richard Boch", time: "00:18:33", quote: "He used to hang out at CBGB's. He was part of that whole Contortions, James Chance, Anya Phillips entourage." },
      { episode: "s06e03", who: "Johnny Dynell", time: "00:18:21", quote: "Like at the Mudd Club with Anya and Terence Sellers. Very, very dark. Leathery S&M." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q4778209",
  },
  "arthur-bell": {
    born: "1939",
    died: "1984",
    diedLine: "Died 2 June 1984, aged 44",
    story:
      "Gay activist and the Village Voice's gay gossip columnist, whose reporting on unsolved killings of gay men helped lead to an arrest. Michael Musto, who took over his column, calls him brilliant.",
    timeline: [
      ["1939", "Born in Brooklyn"],
      ["1960s", "Publicity director for children's books at Viking, then Random House"],
      ["Around 1970", "Early member of the Gay Liberation Front and a founder of the Gay Activists Alliance"],
      ["1970", "First Village Voice article, Gay Is Political and Democrats Agree"],
      ["1971", "His book Dancing the Gay Lib Blues"],
      ["1977", "Writes on unsolved killings of gay men, which helps lead to an arrest"],
      ["1978", "His book Kings Don't Mean a Thing"],
      ["1984", "Dies of diabetes complications, aged 44; Michael Musto takes over the column"],
    ],
    liftedUp: [],
    rooms: ["Village Voice"],
    said: [
      { episode: "s01e02", who: "Michael Musto", time: "00:20:18", quote: "It was in 1984, and my predecessor was a brilliant gay gossip columnist named Arthur Bell. He had passed. I had already done a few pieces for the Village Voice, so I waited a respectable amount of time, and then I submitted my interest." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q4797969",
  },
  "david-schneiderman": {
    born: "1947",
    died: "2025",
    diedLine: "Died 17 January 2025, aged 77",
    story:
      "Editor and then publisher of the Village Voice, who gave Michael Musto his column after Musto rattled off every club in town, and later chaired Village Voice Media.",
    timeline: [
      ["1947", "Born"],
      ["1980s", "Editor, then publisher, of the Village Voice"],
      ["1984", "Hires Michael Musto as the Voice's nightlife columnist"],
      ["2000s", "Chairman of Village Voice Media after its merger with New Times Media"],
      ["2025", "Dies of pneumonia, aged 77"],
    ],
    liftedUp: ["Michael Musto"],
    rooms: ["Village Voice"],
    said: [
      { episode: "s01e02", who: "Michael Musto", time: "00:20:39", quote: "When I met with David Schneiderman, the publisher, he said, what are the clubs? And I rattled them off. There's Limelight, Area, Danceteria, Pyramid. There was an East Village scene. There was an uptown scene. And I was in on all of it." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q131837615",
  },
  "don-hill": {
    born: "c. 1945",
    died: "2011",
    diedLine: "Died in March 2011, aged 66",
    aka: "Donald Mulvihill",
    story:
      "The rock club owner behind the Cat Club in the 1980s and Don Hill's on Greenwich Street, who handed Michael Schmidt and Miss Guy his room for Squeezebox and let them do whatever they wanted.",
    timeline: [
      ["c. 1945", "Born Donald Mulvihill"],
      ["1980s", "Runs the Cat Club in the East Village, with its Wednesday rock night"],
      ["1993", "Takes over the old restaurant at Greenwich and Spring: Don Hill's"],
      ["1994", "Squeezebox starts on Fridays, and runs for the rest of the 90s"],
      ["2000s", "Tiswas and Misshapes parties keep Don Hill's busy"],
      ["2011", "Dies, aged 66"],
    ],
    liftedUp: ["Michael Schmidt", "Miss Guy"],
    rooms: ["Cat Club", "Don Hill's", "Squeezebox"],
    said: [
      { episode: "s02e06", who: "Michael Schmidt", time: "00:52:42", quote: "This is on Greenwich and Spring, and you couldn't get a cab there. It was a no-man's land, which worked in our favor because there was nobody to complain about the noise. And Don Hill was so wonderful, and he just let me do whatever the hell I wanted." },
      { episode: "s03e10", who: "Miss Guy", time: "00:37:29", quote: "Don would often be at the door. So if he saw that guy giving me a hassle, Don would always say, come on in, and buy me a drink at the bar. So he was always very sweet to me." },
      { episode: "s03e10", who: "Miss Guy", time: "00:39:25", quote: "He gave us full freedom to do whatever we wanted, and full support. And so we started Squeezebox in April of '94." },
    ],
    // No Wikipedia article (checked 11 Nov 2026); the A–Z card only has a Google search, so the name card links WNYC's obituary.
    readMore: { label: "in WNYC's obituary", href: "https://wnyc.org/story/121584-club-owner-nightlife-legend-don-hill-dies/" },
  },
  "donald-baechler": {
    born: "1956",
    died: "2022",
    diedLine: "Died 4 April 2022 in New York, aged 65",
    story:
      "Painter of childlike, cut-out images, shown downtown at Tony Shafrazi's gallery with Keith Haring and Kenny Scharf. Eric Goode names him among the stars of the Mudd Club drawing show.",
    timeline: [
      ["1956", "Born in Hartford, Connecticut"],
      ["1974", "Studies painting at the Maryland Institute College of Art, until 1977"],
      ["1977", "Cooper Union, then a year at the Städelschule in Frankfurt"],
      ["1980", "Back in New York; works as a guard at Walter De Maria's Earth Room"],
      ["Early 1980s", "In the Mudd Club drawing show; shows at Artists Space, the Drawing Center and Tony Shafrazi's gallery"],
      ["2022", "Dies of a heart attack in New York, aged 65"],
    ],
    liftedUp: [],
    rooms: ["Mudd Club"],
    said: [
      { episode: "s03e06", who: "Eric Goode", time: "00:06:04", quote: "That show probably had 50 artists, which, you know, the notable ones today were Jean-Michel Basquiat and Donald Baechler and Keith Haring and Kenny Scharf. And I was in there." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q1239698",
  },
  // Lisa, 14 Nov 2026: Whitney Houston gets an In memoriam page too. Facts: Wikipedia.
  "whitney-houston": {
    born: "1963",
    died: "2012",
    diedLine: "Died 11 February 2012 in Beverly Hills, aged 48",
    story:
      "The voice of the 80s and 90s, from I Wanna Dance with Somebody to I Will Always Love You. James St. James remembers her singing at the Limelight in its first days, with Clive Davis telling everyone she was the greatest thing they would ever see.",
    timeline: [
      ["1963", "Born in Newark, New Jersey, to the gospel singer Cissy Houston; Dionne Warwick is her cousin"],
      ["Late 1970s", "Sings backing vocals for Chaka Khan and others, and starts modelling"],
      ["1983", "Clive Davis signs her to Arista"],
      ["1985", "Her first album, Whitney Houston, with Saving All My Love for You and Greatest Love of All"],
      ["1987", "Whitney, and I Wanna Dance with Somebody"],
      ["1992", "The Bodyguard, and I Will Always Love You"],
      ["2012", "Dies in Beverly Hills, aged 48, the night before the Grammys"],
    ],
    liftedUp: [],
    rooms: ["Limelight"],
    // On film (Lisa, 13 Dec 2026: "combine 'xxx work' of people with a video box next to it, like we did with marlene. apply
    // to all"): work beside On film. Embeddable, checked with YouTube oEmbed 13 Dec 2026.
    videos: [
      { id: "ewxmv2tyeRs", title: "Whitney Houston - Saving All My Love for You" },
      { id: "eH3giaIzONA", title: "Whitney Houston - I Wanna Dance with Somebody (Who Loves Me)" },
      { id: "4JFRdJTszRM", title: "The Bodyguard (1992) - trailer" },
      { id: "3JWTaaS7LdU", title: "Whitney Houston - I Will Always Love You" },
      { id: "9tfemzaMkoU", title: "I Wanna Dance with Somebody (2022) - trailer" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLFZTA_KWrwUQ",
    workVideos: {
      "The Bodyguard": "4JFRdJTszRM",
      "Whitney Houston – 'I Wanna Dance with Somebody'": "eH3giaIzONA",
      "Whitney Houston": "ewxmv2tyeRs",
    },
    said: [
      { episode: "s01e04", who: "James St. James", time: "00:26:59", quote: "It was Whitney Houston. The first time she ever performed in public was at the Limelight. Do you remember that night?" },
      { episode: "s01e04", who: "Peter Gatien", time: "00:27:34", quote: "Her performance... I remember talking to Clive Davis about it. You can see this girl tonight, she's the greatest thing you'll ever see. She was really great." },
      { episode: "s02e06", who: "Michael Schmidt", time: "00:16:39", quote: "Necklaces and earrings, crystals strung on strips of suede. They were quite popular. Whitney Houston wears them in her biggest video, I Wanna Dance with Somebody." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q34389",
  },
  // Batch 8 (13 Nov 2026). Facts: Wikipedia; Luciano Anselmino: Revolver Warhol Gallery.
  "ethyl-eichelberger": {
    born: "1945",
    died: "1990",
    diedLine: "Died 12 August 1990 on Staten Island, aged 45",
    story:
      "Drag performance artist who played the great women of history and myth, from Medea to Lucrezia Borgia, belting and playing the accordion. A Pyramid Club favourite, and Trey Speegle's co-host for the wet underwear contests.",
    timeline: [
      ["1945", "Born in Pekin, Illinois, to Amish Mennonite parents"],
      ["1967", "Graduates from the American Academy of Dramatic Arts in New York"],
      ["Late 1960s", "Seven years as a lead character actor at Trinity Repertory Company in Providence"],
      ["1970s", "Joins Charles Ludlam's Ridiculous Theatrical Company, acting and making the wigs"],
      ["1980s", "Plays the Pyramid Club, 8BC and Club 57; his solo shows tour to Europe and Australia"],
      ["1984", "Writes Leer, King Lear cut down to three characters, all played by him"],
      ["1989", "On Broadway with Sting in The Threepenny Opera"],
      ["1990", "Dies on Staten Island, aged 45"],
    ],
    liftedUp: [],
    rooms: ["Pyramid Club", "Club 57", "8BC", "La MaMa"],
    // On film (Lisa, 13 Dec 2026: "combine 'xxx work' of people with a video box next to it, like we did with marlene. apply
    // to all"): work beside On film. Embeddable, checked with YouTube oEmbed 13 Dec 2026.
    videos: [
      { id: "3UgBYr-VsBQ", title: "Ethyl Eichelberger at the Pyramid Club's 6th anniversary" },
      { id: "oXGXAgbsx4s", title: "Ethyl Eichelberger prepares for her show at the Pyramid Club" },
      { id: "ISy7eRhUsmU", title: "Ethyl Eichelberger at Wigstock (1986)" },
      { id: "rlqblA2BlVw", title: "Ethyl Eichelberger - The Miserable World Song" },
      { id: "d6g291m4z1E", title: "Ethyl Eichelberger at the piano at PS122" },
      { id: "KXfx_T4_eNI", title: "Ethyl Eichelberger speaks out (Performance Space New York)" },
      { id: "Gd1KWXrajsI", title: "Coffeehouse Chronicles: Ethyl Eichelberger (La MaMa)" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLM4pHyGMSwEk",
    said: [
      { episode: "s04e07", who: "Trey Speegle", time: "00:21:10", quote: "We kind of shifted into having, like, wet underwear contests. I would MC with Ethyl Eichelberger, who was a famous drag queen performance artist who would play the accordion." },
      { episode: "s02e09", who: "Fenton Bailey", time: "00:16:28", quote: "It was make the audience laugh. Comedy ruled. I think of Dean Johnson, Ethyl Eichelberger, John Kelly, Sister Dimension, Hapi Phace. So many of those people, I remember every single show, the off-kilter nuttiness of it all." },
      { episode: "s04e10", who: "Ann Magnuson", time: "00:39:29", quote: "John Heys and Ethyl Eichelberger did performances there." },
      { episode: "s04e07", who: "Trey Speegle", time: "01:00:50", quote: "I think about that now. Keith Haring and Jean-Michel and all of these people, Ethyl Eichelberger, all these incredible artists. And, you know, Nelson." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q15527336",
  },
  "flawless-sabrina": {
    born: "1939",
    died: "2017",
    diedLine: "Died 18 November 2017 in New York, aged 78",
    aka: "Jack Doroshow",
    story:
      "Drag pageant pioneer who ran beauty contests for queens across America in the 1960s, the star of the 1968 film The Queen, and later a mother figure to a new generation of trans and queer artists. One of the ones who \"go forever\", Michael Musto says.",
    timeline: [
      ["1939", "Born Jack Doroshow in South Philadelphia"],
      ["1959", "Puts on a first drag pageant in Philadelphia, and turns it into a national business"],
      ["1960s", "Runs pageants all over America and is arrested more than 100 times"],
      ["1967", "Hosts the Miss All-America Camp Beauty Contest in New York"],
      ["1968", "The film of it, The Queen, shows at Cannes; Andy Warhol helped get it funded"],
      ["1969", "Last pageant, on Fire Island"],
      ["2014", "She Gone Rogue, made with Zackary Drucker and Rhys Ernst, at the Whitney Biennial"],
      ["2017", "Dies in New York, aged 78"],
    ],
    liftedUp: ["Zackary Drucker"],
    rooms: ["The Queen"],
    said: [
      { episode: "s01e02", who: "Michael Musto", time: "00:45:41", context: "Musto on the queens who hang up the wig, and the ones who go on forever", quote: "The ones that go forever, I love them too. I love Flawless Sabrina, you know." },
      { episode: "s04e11", who: "Elyssa Maxx Goodman", time: "01:03:38", context: "Why Elyssa wrote Glitter and Concrete, her history of New York drag", quote: "The idea for the book came actually after the passing of Flawless Sabrina in November 2017. And I said to myself, I don't want her stories to get lost. I don't want anyone else's stories to get lost. How do I make sure that doesn't happen?" },
    ],
    // "On film" (daily search pages, 28 Nov 2026). All embed; full uploads of The Queen left out.
    videos: [
      { id: "-SLB6vYWKJ0", title: "Flawless Sabrina, queer icon and star of The Queen (American Masters, PBS)" },
      { id: "ki3fUvhRqrk", title: "James St. James and Mother Flawless Sabrina: an interview and a tarot reading" },
      { id: "SeXrIZqMAfY", title: "The Queen (1968) - the re-release trailer" },
      { id: "e0TojIcruRk", title: "A tarot reading with Flawless Sabrina at the 2014 Whitney Biennial" },
      { id: "C62XptOyKfk", title: "Bruno Wizard talks to Jack, Mother Flawless Sabrina" },
      { id: "e8MuNmbMEC8", title: "Tribute to a Queen: Flawless Sabrina at the Leslie-Lohman Museum, 2011" },
      { id: "Yxx93IjoClc", title: "Flawless Sabrina, Kelly Webb and Dean Johnson" },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q28134914",
  },
  "gary-austin": {
    born: "1941",
    died: "2017",
    diedLine: "Died 1 April 2017 in Los Angeles, aged 75",
    story:
      "Founder of the Groundlings, the Los Angeles improv company, and a dear friend of Joey Arias, who told him to drop his group, come and see the show, and start classes the next day.",
    timeline: [
      ["1941", "Born Gary Moore in Duncan, Oklahoma"],
      ["1969", "Joins The Committee, the improv troupe in San Francisco"],
      ["1972", "Starts the Gary Austin Workshops"],
      ["1974", "Founds the Groundlings in Los Angeles"],
      ["1975", "Directs parts of Lily Tomlin's Emmy-winning special, and says no to directing Saturday Night Live"],
      ["1979", "Steps down as the Groundlings' artistic director; keeps teaching for decades"],
      ["2016", "Last Groundlings show, Gary Austin in Word and Song"],
      ["2017", "Dies of cancer in Los Angeles, aged 75"],
    ],
    liftedUp: ["Joey Arias", "Lisa Kudrow", "Paul Feig", "Helen Hunt"],
    rooms: ["Groundlings"],
    said: [
      { episode: "s01e10", who: "Joey Arias", time: "00:06:58", quote: "Gary Austin, the founder, was a dear friend of mine before the Groundlings. He called me and said, get rid of that fucking group. What the fuck are you doing with this funky kid shit? Come and see the show." },
      { episode: "s01e10", who: "Joey Arias", time: "00:07:18", quote: "Afterwards, he just said, I know you loved it. Tomorrow you start classes. That's all he said. And there I was, joining the Groundlings." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q3494311",
  },
  "greer-lankton": {
    born: "1958",
    died: "1996",
    diedLine: "Died 18 November 1996 in Chicago, aged 38",
    story:
      "East Village artist who made life-size, hand-sewn dolls, and dressed the windows of Einstein's boutique. Eric Goode got her into the Area invitation photo with Warhol, Mapplethorpe and Hockney.",
    timeline: [
      ["1958", "Born in Flint, Michigan"],
      ["1978", "Starts at Pratt Institute in New York"],
      ["1981", "In the New York/New Wave show at P.S.1"],
      ["1983", "Solo shows at Civilian Warfare gallery in the East Village, until 1985"],
      ["1986", "Opens The Doll Club gallery inside Einstein's, the boutique of her husband-to-be Paul Monroe"],
      ["1995", "In the Whitney Biennial and the Venice Biennale, and in Nan Goldin's film I'll Be Your Mirror"],
      ["1996", "Finishes It's All About ME, Not You, now at the Mattress Factory in Pittsburgh"],
      ["1996", "Dies of an overdose in Chicago, aged 38"],
    ],
    liftedUp: [],
    rooms: ["Area"],
    // On film (search pages, 29 Nov 2026): from the AFTERPARTY playlists; embeddable, checked 29 Nov 2026.
    videos: [
      { id: "d6PM3YAko2Y", title: "Greer Lankton at the 1995 Whitney Biennial" },
    ],
    said: [
      { episode: "s03e06", who: "James St. James", time: "00:18:33", quote: "When I think about Art, I remember very much the invitation for that. One of those all-time amazing photos: Julian Schnabel, Robert Mapplethorpe, Andy Warhol, David Hockney, Greer Lankton, Keith Haring. You had everybody in the art scene in one photo." },
    ],
    // Search pages, 30 Nov 2026: Greer had no Connections box - the people James names with her in the Area invitation photo.
    also: { heading: "In the Area invitation photo", names: ["Eric Goode", "Andy Warhol", "Robert Mapplethorpe", "David Hockney", "Julian Schnabel", "Keith Haring"] },
    wikidata: "https://www.wikidata.org/wiki/Q5605139",
  },
  "hector-xtravaganza": {
    born: "1965",
    died: "2018",
    diedLine: "Died 30 December 2018 in New York, aged 53",
    aka: "Hector Crespo",
    story:
      "Father, and later Grandfather, of the House of Xtravaganza, who walked in Paris Is Burning and kept the house going after Mother Angie died. Decades later he was a consultant on Pose.",
    timeline: [
      ["1965", "Born Hector Crespo in Mayagüez, Puerto Rico"],
      ["1982", "Joins the new House of Xtravaganza"],
      ["1990", "Walks in Paris Is Burning"],
      ["1993", "Becomes Father of the house the year Angie Xtravaganza dies, until 2003"],
      ["2004", "Takes the title of House Grandfather"],
      ["2018", "Consultant on Pose; dies of lymphoma in New York, aged 53"],
    ],
    liftedUp: [],
    rooms: ["House of Xtravaganza", "Paris Is Burning", "Pose"],
    said: [
      { episode: "s01e08", who: "James St. James", time: "00:09:39", quote: "Mother Angie was such a great, great... Oh God, what a character. Angie, some of the greats, you know, Hector. I mean, there are a lot of really fantastic Xtravaganzas out there." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q60482316",
  },
  "henry-geldzahler": {
    born: "1935",
    died: "1994",
    diedLine: "Died 16 August 1994 in Southampton, New York, aged 59",
    story:
      "The Met's first curator of 20th-century art and a close friend of Andy Warhol and David Hockney, who both painted him. James St. James spotted him at the party after Warhol's memorial.",
    timeline: [
      ["1935", "Born in Antwerp, Belgium"],
      ["1960", "Joins the Metropolitan Museum of Art"],
      ["1964", "The star of Warhol's film Henry Geldzahler"],
      ["1966", "Picks the American artists for the Venice Biennale"],
      ["1969", "His big Met show, New York Painting and Sculpture: 1940-1970; Hockney paints him with Christopher Scott"],
      ["Late 1970s", "New York City's Commissioner of Cultural Affairs under Mayor Ed Koch"],
      ["1987", "At Warhol's memorial and the party after it"],
      ["1994", "Dies of liver cancer in Southampton, aged 59"],
    ],
    liftedUp: ["Andy Warhol", "David Hockney", "Keith Haring"],
    rooms: ["Metropolitan Museum of Art", "The Factory"],
    // On film (Lisa, 13 Dec 2026: "combine 'xxx work' of people with a video box next to it, like we did with marlene. apply
    // to all"): work beside On film. Embeddable, checked with YouTube oEmbed 13 Dec 2026.
    videos: [
      { id: "c8b_hVpN55Q", title: "Henry Geldzahler: curator and influencer (Christie's)" },
      { id: "0ptMY3nGTAg", title: "Henry Geldzahler, undated (Duke University Libraries)" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLXBqdk1XoEmk",
    said: [
      { episode: "s01e03", who: "James St. James", time: "00:43:47", quote: "Other people who were there: George Plimpton, Lou Reed, Beverly Johnson, Stephen Sprouse, Henry Geldzahler, Robert Mapplethorpe, Lynn Wyatt, Carolina Herrera, Tina Chow. It just goes on and on and on." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q1152592",
  },
  "lara-parker": {
    born: "1938",
    died: "2023",
    diedLine: "Died 12 October 2023 in Los Angeles, aged 84",
    aka: "Mary Lamar Rickey",
    story:
      "The witch Angelique in the TV soap Dark Shadows, who later taught drama and wrote Dark Shadows novels. James St. James had her as a teacher at NYU, and was obsessed with her.",
    timeline: [
      ["1938", "Born Mary Lamar Rickey in Knoxville, Tennessee"],
      ["1967", "Joins Dark Shadows as Angelique, until 1971"],
      ["1968", "Broadway debut in Woman Is My Idea"],
      ["1973", "In Save the Tiger with Jack Lemmon"],
      ["1980s", "Teaches; James St. James is her student at NYU"],
      ["1998", "First of her Dark Shadows novels, Angelique's Descent"],
      ["2012", "A cameo in Tim Burton's Dark Shadows film"],
      ["2023", "Dies of cancer in Los Angeles, aged 84"],
    ],
    liftedUp: ["James St. James"],
    rooms: ["Dark Shadows"],
    // On film (Lisa, 13 Dec 2026: "combine 'xxx work' ... apply
    // to all"): work beside On film. Embeddable, checked with YouTube oEmbed 15 Dec 2026.
    videos: [
      { id: "QaN32QTuK2Y", title: "Lara Parker explains the Dark Shadows acting style" },
      { id: "kmZ5NWY7H60", title: "Lara Parker, Angelique in Dark Shadows, remembers Jonathan Frid (Geek Radio America)" },
      { id: "JRrHMj1LMSo", title: "Lara Parker on Sci-Fi Trader, 1995" },
      { id: "onnbpAC_JOA", title: "Lara Parker radio interview, 2013 (DuFoeNet)" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLSW9eZQmeXOk",
    workVideos: { "Dark Shadows": "QaN32QTuK2Y" },
    said: [
      { episode: "s06e01", who: "James St. James", time: "00:14:31", quote: "I did have some amazing professors. One was Jayne Houdyshell, who has won the Tony. And the other was Lara Parker, who was on Dark Shadows. She was Angelique on Dark Shadows. She was my teacher and I was just obsessed with her." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q6488571",
  },
  "luciano-anselmino": {
    born: "1943",
    died: "1979",
    diedLine: "Died in 1979, aged about 36",
    story:
      "Italian art dealer for Man Ray and for Andy Warhol, who commissioned Warhol's Ladies and Gentlemen portraits of drag queens. He took Christopher Makos under his wing and introduced him to Man Ray.",
    timeline: [
      ["1943", "Born in Italy"],
      ["1968", "Opens Galleria Il Fauno in Turin, showing Surrealism and Pop: Max Ernst, Duchamp, Warhol"],
      ["1970s", "Man Ray's dealer; introduces Warhol to Man Ray"],
      ["1974", "Commissions Warhol's Ladies and Gentlemen, and closes Il Fauno"],
      ["1975", "Opens a gallery in Milan"],
      ["1976", "Ladies and Gentlemen opens in Milan"],
      ["1979", "Found dead at home, aged about 36"],
    ],
    liftedUp: ["Christopher Makos"],
    rooms: [],
    said: [
      { episode: "s05e06", who: "Christopher Makos", time: "00:22:53", quote: "The Man Ray story comes about because of Andy Warhol. Luciano Anselmino, who took me under his wing, was the dealer for Man Ray and the Italian dealer for Andy Warhol. And that's how we met. And I went to a birthday party with him and Pasolini." },
    ],
    // No Wikipedia article (checked 13 Nov 2026); the A–Z card only has a Google search.
    readMore: { label: "at Revolver Warhol Gallery", href: "https://revolverwarholgallery.com/affiliates/luciano-anselmino/" },
  },
  "octavia-st-laurent": {
    born: "1964",
    died: "2009",
    diedLine: "Died 17 May 2009 in Syracuse, New York, aged 45",
    story:
      "Ballroom star and model who dreamed out loud of fame in Paris Is Burning, and later spoke up about HIV. Michelle Visage remembers her in the crowd that shared everything, even a McDonald's.",
    timeline: [
      ["1964", "Born in Brooklyn"],
      ["1982", "Starts walking the balls in New York"],
      ["1990", "Paris Is Burning makes her known far beyond the ballroom"],
      ["1993", "The subject of the short documentary Queen of the Underground"],
      ["2006", "Stars in Wolfgang Busch's ballroom film How Do I Look"],
      ["2008", "Learns she has cancer; starts a one-woman show in Syracuse"],
      ["2009", "Dies in Syracuse, aged 45"],
    ],
    liftedUp: [],
    rooms: ["Paris Is Burning", "Christopher Street Piers"],
    // On film (Lisa, 13 Dec 2026: "combine 'xxx work' ... apply
    // to all"): work beside On film. Embeddable, checked with YouTube oEmbed 15 Dec 2026.
    videos: [
      { id: "eRMrDqo9a0E", title: "Getting to Know Octavia: an honest interview (The Callback Project)" },
      { id: "MM-wQi3Wlt0", title: "Octavia St. Laurent, 'Queen of the Underground', at the 2010 Pill Awards" },
      { id: "chX69btOBzY", title: "I Am Octavia (feat. Octavia St. Laurent)" },
      { id: "9SqvD1-0odY", title: "Paris Is Burning (1990) - trailer" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLd29r2tl21U0",
    workVideos: { "Paris Is Burning": "9SqvD1-0odY" },
    said: [
      { episode: "s02e01", who: "Michelle Visage", time: "00:15:54", quote: "It was like, come on over, we've got food here. Even if we went to McDonald's, we'd all share. It's just kind of the way it was. Mother Angie Xtravaganza, Octavia St. Laurent, they were all there." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q7076783",
  },
  "pat-ast": {
    born: "1941",
    died: "2001",
    diedLine: "Died 2 October 2001 in West Hollywood, aged 59",
    story:
      "Halston's larger-than-life saleswoman and model, one of his Halstonettes, who popped out of a cake at his 1972 show and played the landlady in Warhol's Heat. James St. James spotted her at the party after Warhol's memorial.",
    timeline: [
      ["1941", "Born in Flatbush, Brooklyn"],
      ["1969", "First film part, a party guest in Midnight Cowboy"],
      ["Early 1970s", "Works in Halston's boutique and models for him"],
      ["1972", "Closes Halston's Coty Awards show by jumping out of a cake; plays Lydia in Warhol's Heat"],
      ["1975", "Moves to Hollywood"],
      ["1986", "Plays Edna in Reform School Girls"],
      ["1987", "At the party after Warhol's memorial"],
      ["2001", "Dies at home in West Hollywood, aged 59"],
    ],
    liftedUp: [],
    rooms: ["Halston", "Midnight Cowboy"],
    // On film (search pages, 30 Nov 2026): from the S1E3 AFTERPARTY playlist; embeddable, checked 30 Nov 2026.
    videos: [
      { id: "kmGV46lErmo", title: "Pat Ast serenading Andy Warhol at Halston's atelier (1972)" },
    ],
    said: [
      { episode: "s01e03", who: "James St. James", time: "00:43:17", quote: "John Waters, David Hockney, Pat Ast, Mary McFadden, Tama Janowitz, who said, come over some night and I'll cook beef for you." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q19365744",
  },  // Batch 9, the last (14 Nov 2026). Facts: Wikipedia.
  "patti-astor": {
    born: "1950",
    died: "2024",
    diedLine: "Died 9 April 2024 in Hermosa Beach, California, aged 74",
    aka: "Patricia Titchener",
    story:
      "No Wave film star and the reporter in Wild Style, who ran the Fun Gallery in the East Village and gave graffiti artists, Basquiat and Haring their downtown shows. Michael Musto calls it the most fun gallery.",
    timeline: [
      ["1950", "Born Patricia Titchener in Cincinnati, Ohio"],
      ["1976", "First of more than a dozen No Wave films, Unmade Beds"],
      ["1980", "Stars in Underground U.S.A."],
      ["1981", "Opens the Fun Gallery in the East Village with Bill Stelling; Kenny Scharf has the first show"],
      ["1982", "Plays the reporter Virginia in Wild Style; Basquiat shows at the Fun Gallery"],
      ["1983", "Keith Haring shows there, after Fab 5 Freddy, Lee Quiñones, Lady Pink and Futura 2000"],
      ["1985", "Closes the gallery and moves to Hollywood"],
      ["2024", "Dies in Hermosa Beach, aged 74"],
    ],
    liftedUp: ["Fab 5 Freddy", "Futura 2000", "Kenny Scharf", "Jean-Michel Basquiat", "Keith Haring"],
    rooms: ["Fun Gallery", "Wild Style"],
    // On film (Lisa, 13 Dec 2026: "combine 'xxx work' ... apply
    // to all"): work beside On film. Embeddable, checked with YouTube oEmbed 15 Dec 2026.
    videos: [
      { id: "vMDTy8QFy4Y", title: "Patti Astor: Charlie Ahearn wanted Debbie Harry for her Wild Style role" },
      { id: "TaRdX-xL9EI", title: "Patti Astor on Fab 5 Freddy, and how the Fun Gallery began by accident" },
      { id: "kSEAyxs6MEQ", title: "Patti Astor, Fab 5 Freddy and Jean-Michel Basquiat: Art in the Streets (MOCAtv)" },
      { id: "wf9HfC32nzw", title: "Patti Astor's Fun Gallery" },
      { id: "pa8LBtaOsxs", title: "Patti Astor and Fab 5 Freddy on the Fun Gallery (Paul Tschinkel)" },
      { id: "tI-1PSTw9AU", title: "Patti Astor reads from her Fun Gallery book" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLIRVSp9ZT13g",
    workVideos: { "Wild Style": "vMDTy8QFy4Y" },
    said: [
      { episode: "s01e02", who: "Michael Musto", time: "00:50:26", quote: "I think the Fun Gallery that Patti Astor had in the East Village, that was the most fun gallery. It really was. She brought together the money people and the graffiti artists, and everything was incredible." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q3370158",
  },
  "terence-sellers": {
    born: "1952",
    died: "2016",
    diedLine: "Died 25 January 2016, aged 63",
    aka: "Mistress Angel Stern",
    story:
      "Writer and professional dominatrix whose book The Correct Sadist became a downtown cult classic. Johnny Dynell puts her in the dark, leathery Mudd Club scene with Anya Phillips.",
    timeline: [
      ["1952", "Born in Washington, D.C."],
      ["1973", "Moves to New York to write and dance"],
      ["1978", "Works on Amos Poe's film The Foreigner"],
      ["Late 1970s", "The Dungeon Series of photographs with Jimmy De Sana"],
      ["1980", "In the Times Square Show"],
      ["1983", "Publishes The Correct Sadist herself; Grove Press takes it on in 1985"],
      ["1986", "A degree in forensic psychology from John Jay College"],
      ["2016", "Dies of leukaemia, aged 63; her papers go to NYU's Fales Library"],
    ],
    liftedUp: [],
    rooms: ["Mudd Club"],
    // On film (Lisa, 13 Dec 2026: "combine 'xxx work' ... apply
    // to all"): work beside On film. Embeddable, checked with YouTube oEmbed 15 Dec 2026.
    videos: [
      { id: "snK3uyf_RW4", title: "Psychic TV - Thee Degenerate (For Terence Sellers)" },
    ],
    said: [
      { episode: "s06e03", who: "Johnny Dynell", time: "00:18:21", quote: "Like at the Mudd Club with Anya and Terence Sellers. I mean, there was a whole... very, very dark. Leathery S&M." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q7702007",
  },
  "tina-chow": {
    born: "1950",
    died: "1992",
    diedLine: "Died 24 January 1992 in Pacific Palisades, California, aged 41",
    aka: "Bettina Lutz",
    story:
      "Model, style icon and jewellery designer, the face of Shiseido and the hostess of Mr Chow, drawn by Antonio Lopez and painted by Andy Warhol. She went public about having AIDS in 1989.",
    timeline: [
      ["1950", "Born Bettina Lutz in Lakewood, Ohio; grows up partly in Japan"],
      ["Early 1970s", "With her sister, the face of Shiseido's ads"],
      ["1972", "Marries Michael Chow of the Mr Chow restaurants"],
      ["1970s-80s", "Photographed by Helmut Newton and Cecil Beaton, drawn by Antonio Lopez, painted by Warhol"],
      ["1985", "On the International Best Dressed List"],
      ["1987", "Her first jewellery collection, at Bergdorf Goodman"],
      ["1989", "Tells the world she has AIDS, and speaks up for others"],
      ["1992", "Dies in Pacific Palisades, aged 41"],
    ],
    liftedUp: [],
    rooms: ["Mr Chow"],
    said: [
      { episode: "s04e07", who: "Trey Speegle", time: "00:33:50", quote: "Andy was hanging out with all of us. And, you know, obviously he still had Interview and he was still going to uptown dinners at Mr Chow with Tina Chow or whoever. But it did seem like a more accessible time." },
      { episode: "s01e03", who: "James St. James", time: "00:43:47", quote: "Other people who were there: George Plimpton, Lou Reed, Beverly Johnson, Stephen Sprouse, Henry Geldzahler, Robert Mapplethorpe, Lynn Wyatt, Carolina Herrera, Tina Chow. It just goes on and on and on." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q1090631",
  },
  "william-a-henry-iii": {
    born: "1950",
    died: "1994",
    diedLine: "Died 28 June 1994 in Maidenhead, England, aged 44",
    story:
      "Time magazine's culture critic and a two-time Pulitzer winner. Michelangelo Signorile credits him with the word \"outing\", made to sound violent.",
    timeline: [
      ["1950", "Born in South Orange, New Jersey"],
      ["1971", "Graduates from Yale"],
      ["1975", "Shares a Pulitzer at the Boston Globe for covering school desegregation"],
      ["1980", "A second Pulitzer, for his TV criticism"],
      ["1980s", "Arts critic at Time"],
      ["1990", "Steam Heat, his documentary on Bob Fosse"],
      ["1992", "The Great One, his life of Jackie Gleason"],
      ["1994", "Dies of a heart attack in England, aged 44, as In Defense of Elitism goes to press"],
    ],
    liftedUp: [],
    rooms: ["Time"],
    said: [
      { episode: "s02e08", who: "Michelangelo Signorile", time: "00:51:30", quote: "It was this man, William Henry III, who was a cultural critic, quite prominent and quite well known. He created the word because, think about it, he created a violent, active verb, to make this thing sound terrible." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q8003973",
  },
  "hilly-kristal": {
    born: "1931",
    died: "2007",
    diedLine: "Died 28 August 2007 in New York, aged 75",
    story:
      "Founder of CBGB on the Bowery, the country and bluegrass bar that became the home of American punk. Bebe Buell says she owes him her life.",
    timeline: [
      ["1931", "Born in New York City"],
      ["1960s", "Manages the Village Vanguard jazz club, booking Miles Davis"],
      ["1966", "Starts the Rheingold Central Park Music Festival with Ron Delsener"],
      ["1970", "Opens Hilly's on the Bowery"],
      ["1973", "Opens CBGB & OMFUG at 315 Bowery"],
      ["1970s", "CBGB launches the Ramones, Television, Patti Smith, Blondie and Talking Heads"],
      ["2006", "CBGB closes when the lease runs out"],
      ["2007", "Dies of lung cancer in New York, aged 75"],
    ],
    liftedUp: ["Ramones", "Television", "Patti Smith", "Blondie", "Talking Heads"],
    rooms: ["CBGB", "Village Vanguard"],
    said: [
      { episode: "s04e03", who: "Bebe Buell", time: "01:09:20", quote: "They repaired me, put me back together again, gave me my soul back. I owe my life to those guys. I owe my life to Don Hill, Hilly Kristal, my New York community, my friends, my musicians, the people that have loved me and welcomed me back." },
    ],
  },
  "mark-kamins": {
    born: "1955",
    died: "2013",
    diedLine: "Died 14 February 2013 in Guadalajara, Mexico, aged 57",
    story:
      "The Danceteria DJ who took Madonna's demo of Everybody to Seymour Stein at Sire, then produced the single. He also recorded the Beastie Boys, and later taught music in Mexico.",
    timeline: [
      ["1955", "Born on 11 April"],
      ["1979", "A&R at Island Records for Chris Blackwell; signs the Waitresses and Was (Not Was)"],
      ["1980", "Resident DJ at the first Danceteria"],
      ["1982", "Madonna hands him her demo at Danceteria; he takes it to Sire and produces Everybody"],
      ["1984", "Records the Beastie Boys"],
      ["1985", "Produces Quando Quango's Pigs and Battleships"],
      ["2013", "Dies of a heart attack in Guadalajara, where he teaches, aged 57"],
    ],
    liftedUp: ["Madonna", "Beastie Boys"],
    rooms: ["Danceteria"],
    // On film (Lisa, 13 Dec 2026: "combine 'xxx work' ... apply
    // to all"): work beside On film. Embeddable, checked with YouTube oEmbed 15 Dec 2026.
    videos: [
      { id: "3Qms4Xl-mvA", title: "Mark Kamins, Madonna's first producer, interviewed" },
      { id: "ttJBJTcnroc", title: "Madonna - Everybody, live at Danceteria" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLV6JmY2SQc64",
    workVideos: { "Madonna – 'Everybody'": "ttJBJTcnroc" },
    said: [],
    // Not named by a guest; his A–Z card comes from the Danceteria timeline and has no link, so point the name card at Wikipedia.
    readMore: { label: "on Wikipedia", href: "https://en.wikipedia.org/wiki/Mark_Kamins" },
  },
  "paris-dupree": {
    born: "1950",
    died: "2011",
    diedLine: "Died in August 2011 in New York, aged 61",
    story:
      "Founder of the House of Dupree, whose ball gave Paris Is Burning its name. Often named as one of the inventors of voguing, and one of the old-school class of Dorian Corey and Pepper LaBeija.",
    timeline: [
      ["1950", "Born"],
      ["1970s", "Founds the House of Dupree"],
      ["1981", "The first House of Dupree ball, said to set the categories still walked today"],
      ["1980s", "Her annual ball is called Paris Is Burning"],
      ["1988", "A Dupree ball at Club Zanzibar"],
      ["1990", "Appears in Jennie Livingston's film, named after her ball"],
      ["2011", "Dies in New York, aged 61"],
    ],
    liftedUp: [],
    rooms: ["House of Dupree", "Paris Is Burning"],
    // On film (Lisa, 13 Dec 2026: "combine 'xxx work' ... apply
    // to all"): work beside On film. Embeddable, checked with YouTube oEmbed 15 Dec 2026.
    videos: [
      { id: "yMggFxR3YaM", title: "Paris Dupree explains the history of the Harlem drag ball scene" },
      { id: "2gEi8XvRTBI", title: "Paris Dupree creates house and ball culture (Black Gay History Channel)" },
      { id: "I1bodznA4nY", title: "Paris Dupree's Paris Is Burning ball, 1991" },
      { id: "npvwlomrQr8", title: "The Paris Dupree ball, around 2000" },
      { id: "Rv3DzPt4mkk", title: "Paris Dupree's 30th anniversary ball, 2010 - trailer" },
      { id: "9SqvD1-0odY", title: "Paris Is Burning (1990) - trailer" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLepjb5350FbI",
    workVideos: { "Paris Is Burning": "9SqvD1-0odY" },
    said: [
      { episode: "s01e08", who: "Luis Xtravaganza Camacho", time: "00:21:46", quote: "She was of that class that Dorian Corey was from, and Pepper LaBeija was from, and, you know, Paris Dupree, all those girls. They were the old school, like pearls and feathers and big costumes, before butch queens started coming to the balls." },
    ],
    wikidata: "https://www.wikidata.org/wiki/Q22004135",
  },
  // Lisa, 21 Nov 2026: "there has to be a page for him also, we just have to face the reality" (before: no page).
  // The page says plainly what he did. His own quotes wall keeps the usual rules; he stays out of the Hall of Fame.
  "michael-alig": {
    born: "1966",
    died: "2020",
    diedLine: "Died 24 December 2020 in New York, of a drug overdose, aged 54",
    convictedLine: "convicted of first-degree manslaughter in 1997 for killing Angel Melendez",
    story:
      "Came from Indiana to bus tables at Danceteria and Area, and turned a gang of dressed-up kids into the Club Kids: outlaw parties, Disco 2000 at the Limelight, the talk-show circuit. In March 1996 he killed Andre 'Angel' Melendez, and the next year he pleaded guilty to first-degree manslaughter.",
    timeline: [
      ["1966", "Born in South Bend, Indiana"],
      ["1984", "Moves to New York for college, drops out, and buses tables at Danceteria, then at Area"],
      ["1980s", "Starts the Club Kids with outlaw parties in a McDonald's and on the L train, and Disco 2000 at the Limelight for Peter Gatien"],
      ["1990s", "Takes the Club Kids onto Geraldo, Donahue and Joan Rivers, and runs the Tunnel basement and Club USA nights"],
      ["1996", "Kills Angel Melendez in his apartment in March, with his roommate Robert 'Freeze' Riggs; they throw his body in the Hudson"],
      ["1997", "Pleads guilty to first-degree manslaughter and is sentenced to 10 to 20 years"],
      ["2014", "Released from prison on parole"],
      ["2020", "Dies of a heroin overdose on Christmas Eve, aged 54"],
    ],
    liftedUp: ["Waltpaper", "Jenny Dembrow aka Jenny Talia", "Richie Rich", "Ernie Glam", "Christopher Comp", "Amanda Lepore"],
    rooms: ["Danceteria", "Area", "Limelight", "Disco 2000", "The Tunnel", "Club USA", "Project X"],
    // On film (Lisa, 13 Dec 2026: "combine 'xxx work' ... apply
    // to all"): work beside On film. Embeddable, checked with YouTube oEmbed 15 Dec 2026.
    videos: [
      { id: "ZeNAT7leHnE", title: "Party Monster: The Shockumentary - trailer (World of Wonder)" },
      { id: "-KkFVTX5fhs", title: "Party Monster: behind the scenes with James St. James and Fenton Bailey (World of Wonder)" },
      { id: "z5gxjvYDPJQ", title: "Party Monster (2003) - trailer" },
      { id: "7qTJ10Tz9eY", title: "Michael Alig and the club kids on Geraldo, 1992" },
      { id: "NYucs0tLAlw", title: "Michael Alig and DJ Keoki interviewed, December 1988" },
      { id: "eI9gXWKOkIo", title: "Michael Alig's outlaw party at McDonald's, Times Square" },
    ],
    workVideos: { "Party Monster (2003)": "z5gxjvYDPJQ", "Party Monster: The Shockumentary": "ZeNAT7leHnE" },
    said: [
      { episode: "s01e02", who: "Michael Musto", time: "00:32:51", quote: "To me, Michael Alig was amoral in many ways, but there were things we were all attracted to. The fact that he liked to shake things up, the fact that he wouldn't tolerate boredom." },
      { episode: "s01e09", who: "Moby", time: "00:15:34", quote: "At that time it was just this sort of celebratory, everything felt weirdly exciting and joyful, and he was the architect of it." },
      { episode: "s05e07b", who: "Really Denise", time: "00:49:34", quote: "There's two different Michael Aligs. There's the one that I knew and loved, who was still fun and hadn't gone off the deep end yet. And I really didn't know the other one." },
      { episode: "s01e03", who: "Lisa Edelstein", time: "01:07:32", quote: "He was a powerful guy, even though it was in a really dark, sick way. But it was, to me, just danger, pure danger." },
      { episode: "s06e03", who: "Chi Chi Valenti", time: "00:48:46", quote: "I've been immersed in true crime culture my entire adult life. And nothing that I picked up from Michael would have let me think that he would have done that." },
      { episode: "s06e03", who: "Johnny Dynell", time: "00:49:07", quote: "I remember saying to Michael when it happened, Michael, did you kill him? And he's like, no, I didn't do it, I didn't kill him. But he did." },
      { episode: "s02e07", who: "Jenny Talia", time: "00:03:30", quote: "Soon, though, the highest of the highs turned into the lowest of the lows. The Michael that I loved died the day that Angel was murdered." },
      { episode: "s01e05", who: "Ernie Glam", time: "00:33:08", quote: "Michael said terrible things about Angel, and the things that Michael said were not true." },
      { episode: "s03e06", who: "Eric Goode", time: "00:40:22", quote: "I think it's a cautionary tale, Michael. All of us probably have had tendencies to go down that rabbit hole, but Michael went deeper than most. And it's a sad tale." },
    ],
  },
  // Lisa, 21 Nov 2026: "i think stephen saban is dead, check". He died on 26 June 2018. Facts: New York Times obituary
  // (Alex Williams, 20 Jul 2018, "Stephen Saban, Chronicler of New York Night Life, Dies at 72"). No Wikipedia article.
  // Lisa, 13 Dec 2026 (thread "Build a standout Marlene Dietrich page"): "special attention on marlene dietrich - include
  // elektrocouture marlene dress and add arte documentary to the playlist". Facts: Wikipedia "Marlene Dietrich" (dates, films,
  // war work, stage years, death and burial); the dress: elektrocouture.com/collections/marlene.html, Google Arts & Culture
  // "The dress Marlene Dietrich dreamed of" (VDMD with ElektroCouture: the 1958 letters to Jean Louis, 151 LEDs, 2,371
  // crystals, ARTE film 7 May 2017), fashionweek.berlin "The Marlene Dietrich Dress" (Anja Dragan, Forster Rohner, Osram).
  // Where the dress was on show (Lisa, 13 Dec 2026: "check where else the marlene dress was on display"): I Heart Berlin
  // 6 Jul 2017 (ElektroCouture's exhibition at Bikini Berlin, Fashion Week, to 8 Jul 2017); elektrocouture.com press posts
  // 20 Jan 2019 (Google Berlin office), 12 Feb 2019 (Google Arts & Culture), 16 Jun 2019 (Wired to Wear, MSI Chicago; WTTW
  // 30 Apr 2019, Blooloop 25 Mar 2019: through May 2020), 11 Nov 2020 (Fashion?!, Landesmuseum Württemberg; ETN: 24 Oct
  // 2020 - 25 Apr 2021).
  // Two guest moments, both James St. James (S04E01 Daphne Guinness, S04E11 Elyssa Maxx Goodman). Wikidata Q4612.
  // Story text never says "Morocco" or "The Blue Angel" on its own: those words link the country and the Blue Angel club.
  "marlene-dietrich": {
    born: "1901",
    died: "1992",
    diedLine: "Died 6 May 1992 in her flat on Avenue Montaigne in Paris, aged 90",
    first: "Marlene",
    story:
      "The Berlin actress and singer who became Lola Lola in Der blaue Engel, went to Hollywood with Josef von Sternberg and, in her first film there, walked through a nightclub crowd in top hat and tails and kissed a woman on the mouth. She said no to the Nazis, sang for the Allied troops, then spent twenty years on stage from Las Vegas to Broadway. On Night Fever she is James St. James's picture of cool: the tuxedo, the walk, the crowd at her feet.",
    timeline: [
      ["1901", "Born Marie Magdalene Dietrich on 27 December in Schöneberg, Berlin"],
      ["1920s", "On the stage and in films in Berlin, and out at the city's gay bars and drag balls"],
      ["1930", "Lola Lola in Der blaue Engel sings Falling in Love Again; Paramount takes her to Hollywood"],
      ["1930", "Her first Hollywood film, with Gary Cooper: she sings in white tie and tails, kisses a woman, and gets her only Oscar nomination"],
      ["1939", "Destry Rides Again brings her back; she becomes an American citizen"],
      ["1944", "Sings for the Allied troops with the USO in Italy, France and Germany, and records Lili Marleen"],
      ["1947", "The Medal of Freedom, and later the French Légion d'honneur, for her war work"],
      ["1953", "Opens her stage show at the Sahara in Las Vegas in Jean Louis's beaded \"nude\" dress"],
      ["1957", "Witness for the Prosecution, for Billy Wilder"],
      ["1958", "Writes to Jean Louis about a dress that should glow, lit from a plate on the sole of her shoe - nobody can make it yet"],
      ["1968", "A special Tony Award for her Broadway show"],
      ["1978", "Her last film, Just a Gigolo, with David Bowie"],
      ["1984", "Maximilian Schell's documentary Marlene: she lets him tape her voice, never her face"],
      ["1992", "Dies on 6 May in Paris, aged 90, and is buried in Schöneberg, Berlin, near her mother"],
      ["2017", "ElektroCouture makes the glowing dress from her letters, 25 years after her death"],
      ["2019", "Her dress goes on show in Chicago, in Wired to Wear at the Museum of Science and Industry"],
    ],
    liftedUp: [],
    rooms: ["Berlin", "Hollywood", "Las Vegas", "Paris"],
    also: { heading: "Around her on the show", names: ["Daphne Guinness", "David LaChapelle", "Robert Preston", "Gene Malin", "Pansy Craze", "David Bowie"] },
    said: [
      { episode: "s04e11", who: "James St. James", time: "00:26:53", context: "Elyssa describes a pansy performance: a tuxedo, catty, elegant and poised, swishing a handkerchief", quote: "Marlene Dietrich in Morocco, where she's working the crowd in her tuxedo." },
      { episode: "s04e01", who: "James St. James", time: "00:45:05", context: "Fenton calls Daphne Guinness's work bold and full of references", quote: "Well, when you look at Time, the video for it that came out, you see Marlene Dietrich, you see some Morocco, you see also so many things that are going on there." },
    ],
    look: {
      heading: "The dress Marlene dreamed of",
      text: "In 1958 Marlene wrote to her designer Jean Louis: \"The most important thing is effect. We have to find a way to make the dress glow.\" She wanted lights hidden under the petals and a wire to a plate on the sole of her shoe, so she could switch them on from the stage floor. Nobody could make it then. In 2017, 25 years after her death, the Berlin fashion-tech studio ElektroCouture, founded by Lisa Lang, found the letters in the Deutsche Kinemathek's Marlene Dietrich Collection and built the dress, with the designer Anja Dragan: tulle embroidered with LEDs by Forster Rohner, crystals made for it by Swarovski, and light patterns that change with the mood of her songs. ARTE showed the film of how it was made on 7 May 2017.",
      facts: [
        ["Made by", "ElektroCouture (founder Lisa Lang), Berlin, 2017"],
        ["After", "Marlene's letters to Jean Louis, 1958"],
        ["Light", "151 LEDs, 2,371 crystals, 313 flowers"],
      ],
      // Where it was on show. Links checked live 13 Dec 2026 in the browser: MSI's own Wired to Wear page is gone (404), so
      // Chicago links ElektroCouture's post about it; the Landesmuseum's review page points at its Fashion?! story on Google
      // Arts & Culture. Sources in the comment above the entry.
      shows: [
        { year: "2017", title: "ElektroCouture at Bikini Berlin", venue: "Bikini Berlin", city: "Berlin", dates: "Berlin Fashion Week, until 8 July 2017", note: "ElektroCouture's own exhibition in the concept mall by the Zoo." },
        { year: "2019", title: "Google Arts & Culture", venue: "Google's Berlin office, then online", city: "Berlin", dates: "January 2019; online since February 2019", note: "Taken into the collection with the story The dress Marlene Dietrich dreamed of.", href: "https://artsandculture.google.com/story/the-dress-marlene-dietrich-dreamed-of/ugJSD_ILhUGPIg" },
        { year: "2019", title: "Wired to Wear", venue: "Museum of Science and Industry", city: "Chicago", dates: "Spring 2019 – May 2020", note: "The museum's first exhibition of wearable technology.", href: "https://elektrocouture.com/marlene-dress-in-wide-to-wear-msi-chicago/" },
        { year: "2020", title: "Fashion?! The Elements of Style", venue: "Landesmuseum Württemberg", city: "Stuttgart", dates: "24 October 2020 – 25 April 2021", note: "Baden-Württemberg's big state exhibition on what makes fashion fashion.", href: "https://artsandculture.google.com/story/kAVRnuxkrH3RPw" },
      ],
      layout: "c",
      film: { id: "Icj_PfyvwSU", title: "Das letzte Kleid der Marlene Dietrich", note: "The film of how the dress was made, shown on ARTE on 7 May 2017 (in German; this upload is Deutsche Welle's, 26 minutes)." },
      pictures: [
        { file: "marlene-dress-curtain.webp", caption: "The Marlene dress lit from behind, on a stage in front of a curtain", credit: "Andreas Waldschütz for ElektroCouture" },
        { file: "marlene-dress-glow.webp", caption: "The lights on, in the dark: the LEDs under the petals", credit: "ElektroCouture" },
        { file: "marlene-dress-full.webp", caption: "The whole dress: tulle, flowers and crystals", credit: "ElektroCouture" },
        { file: "marlene-dress-flowers.webp", caption: "Close up: the 3D-printed and laser-cut flowers and the crystals", credit: "ElektroCouture" },
      ],
    },
    videos: [
      { id: "DBbW8WTLgxU", title: "Morocco (1930): the tuxedo scene James talks about" },
      { id: "GYXg7LlzyO8", title: "Falling in Love Again (Der blaue Engel, 1930)" },
      { id: "dLlDUhRTTe0", title: "Morocco (1930), her Hollywood debut - the whole film" },
      { id: "Vu3bd6e815k", title: "Destry Rides Again (1939), trailer" },
      { id: "zPxEstCY0Ps", title: "Lili Marleen" },
      { id: "kveooWmqqr8", title: "Where Have All the Flowers Gone? (live TV, 1963)" },
      { id: "GMlJfiA2u7Y", title: "Witness for the Prosecution (1957), trailer" },
      { id: "aJXrtpq5OF0", title: "Her London TV show (1972)" },
      { id: "yyvECYtrhDM", title: "Just a Gigolo (1978) with David Bowie" },
      { id: "Aka-E16zDvE", title: "Marlene (1984), Maximilian Schell's film, trailer" },
      { id: "zPcOdXmMNcQ", title: "Marlene on her costumes" },
      { id: "qrNeTjVvRdA", title: "Marlene on sex symbols (Blank on Blank)" },
    ],
    noEpisodeList: true,
    workVideos: {
      "Der blaue Engel": "GYXg7LlzyO8",
      "Marlene Dietrich – 'Falling in Love Again'": "GYXg7LlzyO8",
      "Morocco (1930 film)": "DBbW8WTLgxU",
      "Destry Rides Again": "Vu3bd6e815k",
      "Marlene Dietrich – 'Lili Marleen'": "zPxEstCY0Ps",
      "Witness for the Prosecution": "GMlJfiA2u7Y",
      "Just a Gigolo": "yyvECYtrhDM",
      "Marlene (1984 film)": "Aka-E16zDvE",
    },
    playlist: "https://www.youtube.com/playlist?list=PLWNQEz4H5YgQ",
    wikidata: "https://www.wikidata.org/wiki/Q4612",
  },
  "stephen-saban": {
    born: "1945",
    died: "2018",
    diedLine: "Died 26 June 2018 in Rhinebeck, New York, of pancreatic cancer, aged 72",
    story:
      "The nightlife columnist of the SoHo News and then of Details, which he helped Annie Flanders start in 1982. He was out every night, and getting into his column took a while: Michael Musto calls him his mentor, and Moby felt he was meeting the biggest movie star on the planet. In his later years he wrote the World of Wonder blog.",
    timeline: [
      ["1945", "Born on 17 December in Hertfordshire, England; the family later moves to Savannah, Georgia, and Fort Lauderdale"],
      ["1970s", "Studies painting in Atlanta and Philadelphia, moves to New York and works as a graphic designer"],
      ["1970s", "His nightlife column in the SoHo News becomes a must-read downtown"],
      ["1981", "Writes up Eric Goode's illegal Club with No Name in The Night of the Iguana"],
      ["1982", "The SoHo News closes, and he helps Annie Flanders start Details"],
      ["1980s", "Writes the Details nightlife column; New York magazine calls him the Boswell of the night"],
      ["1990s", "Leaves Details as it turns into a men's style magazine"],
      ["Later", "Writes the blog for World of Wonder"],
      ["2014", "Learns he has pancreatic cancer; RuPaul, Karen Finley and Dianne Brill raise money for him"],
      ["2018", "Dies in a hospice in Rhinebeck, New York, aged 72"],
    ],
    liftedUp: ["Michael Musto", "Eric Goode", "Lisa Edelstein"],
    rooms: ["Limelight", "The Library (Limelight)", "Mudd Club", "Palladium", "Club with No Name"],
    // On film (Lisa, 13 Dec 2026: "combine 'xxx work' ... apply
    // to all"): work beside On film. Embeddable, checked with YouTube oEmbed 15 Dec 2026.
    videos: [
      { id: "IBz4IWUsOoI", title: "Nelson Sullivan talks with Stephen Saban" },
      { id: "x-Xuk1WtLCw", title: "When columnists collide: Stephen Saban, Michael Musto and Beauregard Houston-Montgomery (Nelson Sullivan)" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLCBgGXPsIKwo",
    said: [
      { episode: "s01e02", who: "Michael Musto", time: "00:42:27", quote: "Stephen Saban was a mentor to me, starting at the SoHo News." },
      { episode: "s06e01", who: "James St. James", time: "00:28:51", quote: "Before Michael Musto and Stephen Saban, I thought that writers were sort of like mousy little boring people scribbling away in back rooms." },
      { episode: "s01e09", who: "Moby", time: "00:51:13", quote: "My other heroes from back then, like Stephen Saban. I first met him at Indochine in '88 or '89, and I felt like I was meeting the biggest movie star on the planet." },
      { episode: "s03e06", who: "Eric Goode", time: "00:11:10", quote: "Thank God there was a guy named Stephen Saban who loved me and wrote about me in Details Magazine and the SoHo News. He wrote a story called The Night of the Iguana about that club." },
      { episode: "s02e08", who: "Michelangelo Signorile", time: "00:18:09", quote: "Stephen Saban is never going to talk to you for a while, a long while, before you're even going to get in his column." },
      { episode: "s02e10", who: "Brian Belovitch", time: "00:10:03", quote: "Stephen Saban wrote in Details about that moment. They were screaming at Fellini, Mr. Fellini, look up, look up! And he goes, look up? I prefer to look down." },
      { episode: "s05e03", who: "Amanda Lepore", time: "00:29:56", quote: "I remember Stephen Saban talked to me and he said, What do you want to do? And I said, Oh, I want to be a movie star." },
      { episode: "s06e02", who: "Christina Visca", time: "00:14:29", quote: "That VIP room upstairs... You could always find Saban there, and Musto. Sylvia Miles, all of those people were there mixing with the A-listers." },
      { episode: "s01e03", who: "Lisa Edelstein", time: "00:48:08", quote: "Maureen Dowd had called Stephen Saban. She wanted to do a piece about the club scene and who was the it girl, and they had all recommended me." },
    ],
  },
  // Story names without a page, batch 1 (13 Dec 2026; Lisa 12 Dec 2026: "story names without pages should be moved to
  // people list pages to do to be done"). Our own story boxes name them; no guest names them on the show, so no quote
  // wall (the transcripts of all 63 episodes were searched for each name and nickname, 13 Dec 2026).
  // Ruth Polsky - Wikipedia (read 13 Dec 2026); the Nelson Sullivan tape is on the Danceteria club night.
  "ruth-polsky": {
    born: "1954",
    died: "1986",
    diedLine: "Died 7 September 1986 outside the Limelight in New York, hit by a taxi, aged 31",
    story:
      "The booker who brought British new wave to New York. At Hurrah and then Danceteria she gave New Order, the Smiths, the Cocteau Twins and Echo & the Bunnymen their first American shows.",
    timeline: [
      ["1954", "Born on 5 December in Toms River, New Jersey"],
      ["1979", "Becomes the talent buyer at Hurrah; books Simple Minds there in October, filmed for The Old Grey Whistle Test"],
      ["1980", "Books Joy Division's first American tour, called off when Ian Curtis dies in May"],
      ["1981", "Brings Big Star to New York, and takes New York bands to London for the Taking Liberties show"],
      ["1980s", "Books the bands at Danceteria and promotes shows at the Ritz: New Order, the Smiths, the Cocteau Twins, the Slits, the Raincoats"],
      ["1983", "Pays for Sonic Youth's Kill Yr Idols recording session"],
      ["1986", "Starts her own label, S.U.S.S., to bring British bands to America"],
      ["1986", "Killed on 7 September outside the Limelight, when a taxi spins out of control after a crash, aged 31"],
    ],
    liftedUp: ["Sonic Youth", "The Slits"],
    rooms: ["Hurrah", "Danceteria", "The Ritz", "Limelight"],
    also: { heading: "At Danceteria with her", names: ["Jim Fouratt", "Rudolf Piper", "Haoui Montaug", "RuPaul"] },
    said: [],
    videos: [{ id: "ILVyrsjequY", title: "RuPaul and Ruth Polsky at Danceteria, filmed by Nelson Sullivan" }],
  },
  // John Perona - Wikipedia "El Morocco" (read 13 Dec 2026: born Enrione Giovanni Perona in Chiaverano near Turin, opened
  // the club 5 October 1931 with Martín de Alzaga, moved it in January 1961, died June 1961; NYT obituary 11 June 1961) and
  // Jerome Zerbe's 1937 book. No source found gives his birth year.
  "john-perona": {
    born: "",
    died: "1961",
    diedLine: "Died in June 1961 in New York",
    story:
      "The Italian who opened El Morocco as a speakeasy in 1931 and ran it for thirty years as the room for café society: blue zebra-stripe banquettes, and Jerome Zerbe's camera catching who sat on them.",
    timeline: [
      ["Early life", "Born Enrione Giovanni Perona in Chiaverano, near Turin; comes to New York"],
      ["1931", "Opens El Morocco as a speakeasy at 154 East 54th Street on 5 October, with Martín de Alzaga"],
      ["1930s", "Vernon MacFarlane gives the room its blue zebra stripes; Jerome Zerbe photographs the crowd for the papers"],
      ["1937", "Jerome Zerbe's book John Perona's El Morocco Family Album comes out"],
      ["1961", "Moves the club to 307 East 54th Street in January"],
      ["1961", "Dies in June; his son Edwin takes over, then sells El Morocco to John Mills"],
    ],
    liftedUp: ["Jerome Zerbe"],
    rooms: ["El Morocco"],
    said: [],
  },
  // Michael Brody - Wikipedia "Paradise Garage" and NYC LGBT Historic Sites (read 13 Dec 2026: sole owner, 84 King Street
  // Garage 1977, renamed 28 January 1978, Mel Cheren's backing, rooftop 1984, last party 26 September 1987, died about two
  // months later after an AIDS diagnosis). Not the Michael Brody who died in 2014 (EV Grieve). Birth year not found.
  "michael-brody": {
    born: "",
    died: "1987",
    diedLine: "Died in late 1987, about two months after the Paradise Garage closed, after an AIDS diagnosis",
    story:
      "The man who built the Paradise Garage in an old SoHo parking garage around Richard Long's sound system and gave Larry Levan the booth for ten years. Members only, mostly Black and gay, and open to everyone who came to dance.",
    timeline: [
      ["1977", "Opens the 84 King Street Garage, with Mel Cheren's backing; construction parties while the work goes on"],
      ["1978", "Opens it as the Paradise Garage on 28 January"],
      ["1978", "Grows the room to 1,400 people"],
      ["1982", "GMHC holds its first fundraiser, Showers, at the Garage in April"],
      ["1984", "Adds a rooftop lounge modelled on Fire Island Pines, where he has a summer house"],
      ["1987", "The lease runs out; the last party is on 26 September"],
      ["1987", "Dies about two months later"],
    ],
    liftedUp: ["Larry Levan"],
    rooms: ["Paradise Garage", "Fire Island"],
    also: { heading: "At the Garage", names: ["Larry Levan", "Richard Long", "Frankie Knuckles"] },
    said: [],
  },
  // André Levasseur - Monte-Carlo SBM "L'histoire du Jimmy'z" (the 1971 decor, blue night and silver light), Opéra de Paris
  // and Artcena (born Paris 1927, Dior 1949-56, sets and costumes for more than fifty ballets, over a hundred theatre
  // sets, revues and galas) and IMDb (died 31 January 2006 in Nanterre), read 13 Dec 2026.
  "andre-levasseur": {
    born: "1927",
    died: "2006",
    diedLine: "Died 31 January 2006 in Nanterre, near Paris, aged 78",
    story:
      "A Paris designer who went from Christian Dior's studio to the stage, drawing sets and costumes for ballets, operas and revues. In 1971 he did the decor of Régine's first Jimmy'z in Monte Carlo, all blue night and silver light.",
    timeline: [
      ["1927", "Born on 18 August in Paris; grows up in Toulouse and Cannes"],
      ["1949", "Joins the house of Christian Dior at 22, first drawing, then cutting patterns"],
      ["1952", "Costumes for Piège de lumière, the Grand Ballet du Marquis de Cuevas"],
      ["1955", "Sets and costumes for Les Noces fantastiques at the Paris Opera"],
      ["1956", "Leaves Dior after running the Boutique Couture line for the opening of the Dior boutique"],
      ["1971", "Designs the decor of Régine's Jimmy'z in Monte Carlo, blue night and silver light"],
      ["Later", "More than fifty ballets and a hundred theatre sets, with work at La Scala, Covent Garden and the Met"],
      ["2006", "Dies on 31 January in Nanterre"],
    ],
    liftedUp: [],
    rooms: ["Jimmy'z", "Monte Carlo", "Paris"],
    also: { heading: "Who he worked for", names: ["Régine", "Dior"] },
    said: [],
  },
  // Dan Flavin - Wikipedia (read 13 Dec 2026); the red light in Max's back room is from our Max's Kansas City page.
  "dan-flavin": {
    born: "1933",
    died: "1996",
    diedLine: "Died 29 November 1996 in Riverhead, New York, of complications of diabetes, aged 63",
    story:
      "The artist who made art out of shop-bought fluorescent tubes. His red light hung over the back room of Max's Kansas City, where Andy Warhol's crowd sat every night.",
    timeline: [
      ["1933", "Born on 1 April in Jamaica, Queens"],
      ["1950s", "In the Air Force, studies art in Korea; then works at the Guggenheim and MoMA"],
      ["1963", "The diagonal of May 25, 1963: one yellow fluorescent tube on the wall, his first light work"],
      ["1964", "First show of fluorescent light, at the Green Gallery"],
      ["1960s", "His red light fills the back room at Max's Kansas City, Mickey Ruskin's place"],
      ["1969", "First big retrospective, at the National Gallery of Canada"],
      ["1983", "The Dan Flavin Art Institute opens in Bridgehampton"],
      ["1992", "Lights the Guggenheim rotunda"],
      ["1996", "Finishes his designs for the Menil in Houston and a church in Milan two days before he dies, on 29 November"],
    ],
    liftedUp: [],
    rooms: ["Max's Kansas City"],
    also: { heading: "In the back room", names: ["Mickey Ruskin", "Andy Warhol"] },
    said: [],
  },
  // Deborah Turbeville - Wikipedia (read 13 Dec 2026); Stephan Lupino's first camera is from his page (our source there),
  // the 1985 Details party from the Gallery 98 invitation on the Area page.
  "deborah-turbeville": {
    born: "1932",
    died: "2013",
    diedLine: "Died 24 October 2013 in New York, of lung cancer, aged 81",
    story:
      "A fashion editor at Harper's Bazaar who turned photographer and gave fashion pictures their dark, dreamy, faded look. She lent Stephan Lupino his first camera.",
    timeline: [
      ["1932", "Born on 6 July in Stoneham, Massachusetts"],
      ["1960s", "Fashion editor at Harper's Bazaar"],
      ["1970s", "Turns photographer; her pictures bring a darker mood into fashion"],
      ["1981", "Unseen Versailles, her book of the palace's forgotten rooms"],
      ["Early 1980s", "Lends Stephan Lupino his first camera"],
      ["1985", "Hosts the Details party for Stephan Lupino's work with Annie Flanders at Area, 10 April"],
      ["2013", "Dies on 24 October in New York"],
    ],
    liftedUp: ["Stephan Lupino"],
    rooms: ["Area", "Harper's Bazaar", "Details"],
    also: { heading: "Around her", names: ["Annie Flanders"] },
    said: [],
  },
  // Frank Costello - Wikipedia (read 13 Dec 2026); the Copacabana money is from our Copacabana page. Neutral facts only.
  "frank-costello": {
    born: "1891",
    died: "1973",
    diedLine: "Died 18 February 1973 in New York, after a heart attack, aged 82",
    first: "Costello",
    story:
      "The mob boss the papers called the Prime Minister of the Underworld. His money stood behind the Copacabana when it opened by Central Park in 1940, with Monte Proser out front.",
    timeline: [
      ["1891", "Born Francesco Castiglia on 26 January in Calabria"],
      ["1895", "Comes to East Harlem with his mother and brother"],
      ["1920s", "In the bootleg business with Lucky Luciano"],
      ["1934", "Mayor La Guardia has his slot machines dumped in the river"],
      ["1940", "The Copacabana opens on 10 November at 10 East 60th Street, his money behind it"],
      ["1951", "Testifies at the Kefauver hearings; the TV cameras show only his hands"],
      ["1957", "Survives a shooting outside his building on 2 May, and retires"],
      ["1973", "Dies on 18 February in New York"],
    ],
    liftedUp: [],
    rooms: ["Copacabana"],
    also: { heading: "At the Copa", names: ["Frank Sinatra", "Martin and Lewis"] },
    said: [],
  },
  // Jerome Zerbe - Wikipedia (read 13 Dec 2026).
  "jerome-zerbe": {
    born: "1904",
    died: "1988",
    diedLine: "Died 19 August 1988 at home in Manhattan, aged 85",
    story:
      "One of the first society photographers: night after night at El Morocco in the 1930s, he shot who sat on the zebra-stripe banquettes, and the papers ran it the next morning.",
    timeline: [
      ["1904", "Born on 24 July in Euclid, Ohio; grows up in Cleveland"],
      ["1928", "Graduates from Yale"],
      ["Late 1920s", "Paints film stars' portraits in Hollywood, then picks up a camera"],
      ["1930s", "Art director of Parade in Cleveland; Town & Country sends him to New York"],
      ["1930s", "Staff photographer at El Morocco and the Rainbow Room; by his own account most nights at El Morocco from 1933 to 1938"],
      ["1934", "People on Parade, his first book"],
      ["1937", "John Perona's El Morocco Family Album"],
      ["1940s", "Navy photographer in the war; then a Sunday column in the Mirror"],
      ["1949", "Society editor of Town & Country until 1974"],
      ["1988", "Dies on 19 August at home on Sutton Place"],
    ],
    liftedUp: [],
    rooms: ["El Morocco"],
    also: { heading: "Behind the camera for", names: ["John Perona"] },
    said: [],
  },
  // Juan Ramos - Wikipedia "Antonio Lopez (illustrator)" (read 13 Dec 2026: close collaborator, partners for some years,
  // Paris from 1969, found Pat Cleveland, Grace Jones and Tina Chow with Antonio, Antonio's Girls 1982, Antonio 60 70 80
  // in 1995, died of AIDS in 1995) and the NYT obituary headline "Juan Ramos, 53, Devised Concepts For Fashion Ads".
  "juan-ramos": {
    born: "c. 1942",
    died: "1995",
    diedLine: "Died in 1995, of AIDS, aged 53",
    story:
      "Antonio Lopez's partner in work and for some years in life: the one who thought up the ideas behind Antonio's drawings and fashion ads. Together they found Pat Cleveland, Grace Jones and Tina Chow.",
    timeline: [
      ["1960s", "Starts working with Antonio Lopez; the two are a couple for some years"],
      ["1969", "Moves to Paris with Antonio"],
      ["1970s", "The two find Pat Cleveland, Grace Jones and Tina Chow"],
      ["1982", "Antonio's Girls, the book, with Antonio"],
      ["1987", "Antonio dies"],
      ["1995", "Antonio 60, 70, 80, the book of Antonio's work, with Juan as co-author; dies the same year, aged 53"],
    ],
    liftedUp: ["Grace Jones", "Tina Chow"],
    rooms: ["Paris"],
    also: { heading: "With Antonio", names: ["Antonio Lopez", "Jerry Hall", "Karl Lagerfeld"] },
    said: [],
  },
  // Story-name pages batch 2 (daily run 14 Dec 2026; Lisa 12 Dec 2026: story names with no page get one). No guest names any
  // of them on the show (all 63 transcripts searched), so no quote walls.
  // Olivier Coquelin - Wikipedia "Olivier Coquelin" (read 14 Dec 2026) and DJ History "Slim Hyatt and the birth of New York
  // DJing" (Le Club's first night). Named in our Le Club story.
  "olivier-coquelin": {
    born: "1937",
    died: "2010",
    diedLine: "Died 12 January 2010 in Haiti, aged 72",
    story:
      "The young Frenchman who opened Le Club on New Year's Eve 1960 in a garage on East 55th Street - New York's first discotheque, where the New York Times found its examples of the jet set. Then came Cheetah on Broadway and Hippopotamus.",
    timeline: [
      ["1937", "Born in Paris"],
      ["1960", "Opens Le Club on New Year's Eve at 416 East 55th Street, with Slim Hyatt at the turntables"],
      ["1962", "The New York Times uses him and Le Club's members to explain the new word jet set"],
      ["1966", "Opens Cheetah, a three-floor discotheque on Broadway near 53rd Street, with Borden Stevenson"],
      ["1970", "Opens Hippopotamus on East 54th Street"],
      ["1977", "Hippopotamus moves to East 62nd Street, with the Brazilian club Cachaça upstairs"],
      ["2010", "Dies in Haiti on 12 January, aged 72"],
    ],
    liftedUp: [],
    rooms: ["Le Club"],
    also: { heading: "At Le Club", names: ["Nikki Haskell", "Cherry Vanilla", "Oleg Cassini"] },
    said: [],
  },
  // Amos Poe - Wikipedia "Amos Poe" (read 14 Dec 2026; died 25 Dec 2025, TheWrap and Artlyst obituaries). Named in our
  // Terence Sellers story (she worked on The Foreigner).
  "amos-poe": {
    born: "1949",
    died: "2025",
    diedLine: "Died 25 December 2025 in New York, of colon cancer, aged 76",
    aka: "Amos Porges",
    story:
      "The filmmaker who caught New York punk as it happened. The Blank Generation filmed Patti Smith, Television and the Ramones at CBGB, and The Foreigner put Debbie Harry and Terence Sellers in his downtown noir.",
    timeline: [
      ["1949", "Born Amos Porges in Tel Aviv on 30 September"],
      ["1976", "The Blank Generation, with Ivan Kral: Patti Smith, Television and the bands of the Bowery on silent film with their records laid over it"],
      ["1978", "The Foreigner, with Debbie Harry; Terence Sellers works on it"],
      ["1981", "Subway Riders"],
      ["1985", "Alphabet City"],
      ["1990s", "Triple Bogey on a Par Five Hole (1991) and Frogs for Snakes (1998)"],
      ["Later", "Teaches film at NYU's Tisch School and Brooklyn College"],
      ["2025", "Dies in New York on 25 December, aged 76"],
    ],
    liftedUp: [],
    rooms: ["CBGB", "New York"],
    also: { heading: "In his films", names: ["Debbie Harry", "Patti Smith", "Television", "Terence Sellers"] },
    said: [],
    // Videos: full roll-out catch-up, 19 Dec 2026 (Lisa 19 Dec: roll-out for every new page); oEmbed-checked embeddable.
    videos: [
      { id: "opXVzfgaI8s", title: "The Blank Generation (1976), by Amos Poe and Ivan Kral" },
      { id: "PxnsT6cYDYk", title: "The Foreigner (1978), by Amos Poe" },
      { id: "oXuFKiHX4DA", title: "Amos Poe picks film posters at Posteritati, for MUBI" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLQb5kjenfWME",
    workVideos: { "The Blank Generation": "opXVzfgaI8s", "The Foreigner (1978 film)": "PxnsT6cYDYk" },
  },
  // Anne Klein - Wikipedia "Anne Klein (fashion designer)" (read 14 Dec 2026). Named in our Donna Karan story.
  "anne-klein": {
    born: "1923",
    died: "1974",
    diedLine: "Died 19 March 1974 in New York, of breast cancer, aged 50",
    aka: "Hannah Golofsky",
    story:
      "The Brooklyn designer who dressed American women in sportswear they could mix and match. When she died in 1974, her young assistant Donna Karan took over the design of her company.",
    timeline: [
      ["1923", "Born Hannah Golofsky in Brooklyn on 3 August"],
      ["1937", "Wins a scholarship to the Traphagen School of Fashion"],
      ["1948", "Starts the Junior Sophisticates line with her husband Ben Klein"],
      ["1954", "Mademoiselle Merit Award and the Coty Award"],
      ["1968", "Founds Anne Klein & Company with Gunther Oppenheim"],
      ["1971", "Into the Coty Fashion Hall of Fame"],
      ["1973", "One of five American designers at the Battle of Versailles, with Halston, Bill Blass, Stephen Burrows and Oscar de la Renta"],
      ["1974", "Dies on 19 March, aged 50; Donna Karan and Louis Dell'Olio take over the design"],
    ],
    liftedUp: ["Donna Karan"],
    rooms: ["Seventh Avenue"],
    also: { heading: "At Versailles with her", names: ["Halston", "Bill Blass", "Stephen Burrows"] },
    said: [],
    // Videos: full roll-out catch-up, 19 Dec 2026 (Lisa 19 Dec: roll-out for every new page); oEmbed-checked embeddable.
    videos: [{ id: "ZCJfyBBHClo", title: "Versailles '73: American Runway Revolution - trailer" }],
    workVideos: { "Battle of Versailles": "ZCJfyBBHClo" },
  },
  // Aretha Franklin - Wikipedia "Aretha Franklin" (read 14 Dec 2026). Named in our David Cole story; A Deeper Love is on the
  // Boy Bar Jukebox (Jillian Jonas's 1994 songs), video id from there.
  "aretha-franklin": {
    born: "1942",
    died: "2018",
    diedLine: "Died 16 August 2018 at home in Detroit, of pancreatic cancer, aged 76",
    story:
      "The Queen of Soul. In the house-music years David Cole and Robert Clivillés produced her A Deeper Love, a dance-floor number one that was still one of Boy Bar's songs in 1994.",
    timeline: [
      ["1942", "Born in Memphis on 25 March"],
      ["1967", "Respect goes to number one"],
      ["1960s", "Crowned the Queen of Soul on stage at the Regal Theater in Chicago"],
      ["1987", "The first woman in the Rock and Roll Hall of Fame"],
      ["1993", "A Deeper Love, produced by Clivillés and Cole, tops the Billboard dance chart"],
      ["2009", "Sings My Country, 'Tis of Thee at Barack Obama's inauguration"],
      ["2015", "(You Make Me Feel Like) A Natural Woman for Carole King at the Kennedy Center Honors"],
      ["2018", "Dies in Detroit on 16 August, aged 76"],
    ],
    liftedUp: [],
    rooms: ["Boy Bar"],
    also: { heading: "Her house-music producers", names: ["David Cole", "Robert Clivillés"] },
    said: [],
    videos: [{ id: "P7wCrjuTIyo", title: "Aretha Franklin - A Deeper Love" }],
  },
  // Arthur Rimbaud - Wikipedia "Arthur Rimbaud" (read 14 Dec 2026). A historic figure, so a short page on what ties him to
  // the AFTERPARTY story (runbook rule 7): David Wojnarowicz's Rimbaud in New York photographs.
  "arthur-rimbaud": {
    born: "1854",
    died: "1891",
    diedLine: "Died 10 November 1891 in Marseille, of bone cancer, aged 37",
    story:
      "The French boy poet who wrote everything before he was 21 and then left for Africa. A century later David Wojnarowicz put his face on a friend as a paper mask and photographed him around New York: Rimbaud in New York.",
    timeline: [
      ["1854", "Born in Charleville, France, on 20 October"],
      ["1871", "The Drunken Boat; goes to Paris and Paul Verlaine"],
      ["1873", "Verlaine shoots him in the wrist in Brussels; A Season in Hell is printed there"],
      ["1875", "Stops writing, aged 20; the Illuminations come out in 1886"],
      ["1880", "Trades coffee and guns from Aden and Harar"],
      ["1891", "Dies in Marseille on 10 November, aged 37"],
      ["1978", "David Wojnarowicz's Rimbaud in New York: the mask on the streets, the subway and the piers"],
    ],
    liftedUp: [],
    rooms: [],
    also: { heading: "Wore his face in New York", names: ["David Wojnarowicz"] },
    said: [],
  },
  // Bob Fosse - Wikipedia "Bob Fosse" (read 14 Dec 2026). Named in our William A. Henry III story (Steam Heat, 1990).
  "bob-fosse": {
    born: "1927",
    died: "1987",
    diedLine: "Died 23 September 1987 in Washington, D.C., of a heart attack, aged 60",
    story:
      "Broadway's choreographer of bowler hats, turned-in knees and jazz hands, who won an Oscar, Tonys and an Emmy in the same year. William A. Henry III wrote his life, Steam Heat.",
    timeline: [
      ["1927", "Born in Chicago on 23 June"],
      ["1954", "The Pajama Game, his first Broadway choreography, and a Tony"],
      ["1955", "Damn Yankees, where he meets Gwen Verdon"],
      ["1969", "Directs his first film, Sweet Charity"],
      ["1973", "Oscar for Cabaret, Tonys for Pippin and Emmys for Liza with a Z - all in one year"],
      ["1975", "Chicago on Broadway"],
      ["1979", "All That Jazz, Palme d'Or at Cannes"],
      ["1987", "Dies in Washington, D.C., on 23 September, aged 60"],
      ["1990", "William A. Henry III's Steam Heat"],
    ],
    liftedUp: [],
    rooms: ["Sweet Charity"],
    also: { heading: "Wrote about him", names: ["William A. Henry III", "Liza Minnelli"] },
    said: [],
    // Videos: full roll-out catch-up, 19 Dec 2026 (Lisa 19 Dec: roll-out for every new page); oEmbed-checked embeddable.
    videos: [
      { id: "8_aIhkKlrwk", title: "All That Jazz (1979) - trailer" },
      { id: "DVefT5RYM4A", title: "Bob Fosse on Liza Minnelli, Gwen Verdon and more, with Eileen Prose" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLQgl0E6bIONQ",
    workVideos: { "All That Jazz": "8_aIhkKlrwk" },
  },
  // Bob Marley - Wikipedia "Bob Marley" (read 14 Dec 2026); the 1973 Max's shows from our Max's Kansas City Jukebox (source
  // A there), video id from there. Named in our Max's Kansas City story.
  "bob-marley": {
    born: "1945",
    died: "1981",
    diedLine: "Died 11 May 1981 in Miami, of cancer, aged 36",
    story:
      "Jamaica's reggae prophet. In 1973, the year of Catch a Fire, Bob Marley and the Wailers opened for Bruce Springsteen at Max's Kansas City.",
    timeline: [
      ["1945", "Born in Nine Mile, Jamaica, on 6 February"],
      ["1963", "Starts the Wailers"],
      ["1973", "Catch a Fire on Chris Blackwell's Island Records; the Wailers open for Springsteen at Max's Kansas City"],
      ["1977", "Exodus, recorded in London"],
      ["1978", "The One Love Peace Concert in Kingston"],
      ["1981", "Dies in Miami on 11 May, aged 36"],
      ["1994", "Into the Rock and Roll Hall of Fame"],
    ],
    liftedUp: [],
    rooms: ["Max's Kansas City"],
    also: { heading: "On the bill at Max's", names: ["Bruce Springsteen"] },
    said: [],
    videos: [{ id: "1hwL3S3Gtzs", title: "Bob Marley & the Wailers - Stir It Up" }],
  },
  // Story-name pages batch 3 (daily run 15 Dec 2026). No guest names them on the show except C. Z. Guest (William Norwich,
  // S06E08), so only her page has a quote.
  // C. Z. Guest - Wikipedia "C. Z. Guest" (read 15 Dec 2026). Named in our Cornelia Guest story (her mother).
  "c-z-guest": {
    born: "1920",
    died: "2003",
    diedLine: "Died 8 November 2003 in Old Westbury, New York, aged 83",
    aka: "Lucy Douglas Cochrane",
    first: "C. Z.",
    story:
      "The Boston debutante who married Winston Guest and became a picture of American style, then wrote about gardens for thirty years. Cornelia Guest, the debutante of the decade, is her daughter.",
    timeline: [
      ["1920", "Born Lucy Douglas Cochrane in Boston on 19 February"],
      ["1947", "Marries the polo player Winston Guest"],
      ["1959", "Into the International Best Dressed Hall of Fame"],
      ["1963", "Her daughter Cornelia is born"],
      ["1976", "After a riding accident, starts a gardening column for the New York Post; First Garden, drawn by Cecil Beaton"],
      ["1985", "Her own cashmere sweaters, shown at Adolfo"],
      ["2003", "Dies at home in Old Westbury on 8 November, aged 83"],
    ],
    liftedUp: [],
    rooms: [],
    also: { heading: "Her daughter", names: ["Cornelia Guest"] },
    said: [
      { episode: "s06e08", who: "William Norwich", time: "00:39:35", context: "On the women of the fashion books whose style lasted", quote: "So every one of these, we look back on in the fashion books, you know, these books of people's style, CZ Guest, great style." },
    ],
    // Videos: full roll-out catch-up, 19 Dec 2026 (Lisa 19 Dec: roll-out for every new page); oEmbed-checked embeddable.
    videos: [{ id: "qLWpw1Z-Q0g", title: "Susanna Salk on her book C. Z. Guest: American Style Icon (Rizzoli)" }],
    workVideos: { "C. Z. Guest: American Style Icon": "qLWpw1Z-Q0g" },
  },
  // Charles Wrightsman - Wikipedia "Charles Wrightsman" (read 15 Dec 2026). Named in our Jayne Wrightsman story (her husband).
  "charles-wrightsman": {
    born: "1895",
    died: "1986",
    diedLine: "Died 27 May 1986 at home on Fifth Avenue, aged 90",
    story:
      "The Oklahoma oil man who, with his wife Jayne, built the great collection of 18th-century French rooms and furniture at the Metropolitan Museum of Art, and had John F. Kennedy to stay in Palm Beach.",
    timeline: [
      ["1895", "Born in Pawnee, Oklahoma, on 13 June, son of an oil man"],
      ["Oil years", "President of Standard Oil of Kansas"],
      ["1944", "Marries Jayne Larkin"],
      ["1952", "The two start collecting French furniture and paintings"],
      ["1960s", "John F. Kennedy is often his guest in Palm Beach"],
      ["Later", "Pays for the Wrightsman Rooms at the Met and gives it Vermeer's Portrait of a Young Woman"],
      ["1986", "Dies at home on Fifth Avenue on 27 May, aged 90"],
    ],
    liftedUp: [],
    rooms: ["Metropolitan Museum of Art", "Palm Beach"],
    also: { heading: "His wife", names: ["Jayne Wrightsman"] },
    said: [],
    // Videos: full roll-out catch-up, 19 Dec 2026 (Lisa 19 Dec: roll-out for every new page); oEmbed-checked embeddable.
    videos: [{ id: "dRTfk3DxaAU", title: "The Wrightsmans and European Paintings, a scholars' day at the Met" }],
  },
  // Christopher Scott - Smithsonian Magazine, "Who were the couples that posed for David Hockney's famed double portraits"
  // (read 15 Dec 2026: an artist, central to the Ridiculous Theatrical Company, with Geldzahler more than a decade, died 2002,
  // as a cousin of his says there); Art Dependence on the painting; The Art Newspaper, 7 Mar 2019 (sold for £37.7m). Birth
  // year not found. Named in our Henry Geldzahler story.
  "christopher-scott": {
    born: "",
    died: "2002",
    diedLine: "Died in 2002",
    story:
      "Henry Geldzahler's partner for more than ten years: an artist of the Ridiculous Theatrical Company, and the young man standing in a raincoat in David Hockney's Henry Geldzahler and Christopher Scott.",
    timeline: [
      ["Late 1960s", "With Henry Geldzahler, curator at the Met; the two stay together for more than a decade"],
      ["Dec 1968", "Hockney draws the two of them in Geldzahler's New York apartment"],
      ["1969", "Hockney paints Henry Geldzahler and Christopher Scott in London; he likens Christopher to an angel"],
      ["1970s", "Part of the Ridiculous Theatrical Company downtown"],
      ["2002", "Dies"],
      ["2019", "The painting sells at Christie's in London for £37.7 million"],
    ],
    liftedUp: [],
    rooms: [],
    also: { heading: "In the painting", names: ["Henry Geldzahler", "David Hockney"] },
    said: [],
    // Videos: full roll-out catch-up, 19 Dec 2026 (Lisa 19 Dec: roll-out for every new page); oEmbed-checked embeddable.
    videos: [{ id: "AbO7wmhKA9U", title: "Hockney's Henry Geldzahler and Christopher Scott goes to auction (AP Archive)" }],
    workVideos: { "Henry Geldzahler and Christopher Scott": "AbO7wmhKA9U" },
  },
  // Helmut Newton - Wikipedia "Helmut Newton" (read 15 Dec 2026). Named in our Tina Chow story (he photographed her).
  "helmut-newton": {
    born: "1920",
    died: "2004",
    diedLine: "Died 23 January 2004 in Los Angeles, after a heart attack at the wheel, aged 83",
    aka: "Helmut Neustädter",
    story:
      "The Berlin-born fashion photographer whose black-and-white pictures of tall, commanding women were a staple of Vogue for forty years. Tina Chow was one of the faces in front of his camera.",
    timeline: [
      ["1920", "Born Helmut Neustädter in Berlin on 31 October"],
      ["1938", "Leaves Nazi Germany; ends up in Australia"],
      ["1948", "Marries the actress June Browne, later the photographer Alice Springs"],
      ["1957", "A year's contract with British Vogue"],
      ["1960s-80s", "Mostly for French Vogue, from Paris"],
      ["1970s-80s", "Photographs Tina Chow"],
      ["2004", "Dies in Los Angeles on 23 January, aged 83, after a heart attack driving out of the Chateau Marmont"],
    ],
    liftedUp: [],
    rooms: ["Vogue"],
    also: { heading: "In front of his camera", names: ["Tina Chow"] },
    said: [],
    // Videos: full roll-out catch-up, 19 Dec 2026 (Lisa 19 Dec: roll-out for every new page); oEmbed-checked embeddable.
    videos: [{ id: "mWTZbT_cebY", title: "Helmut Newton: The Bad and the Beautiful - trailer" }],
    workVideos: { "Helmut Newton: The Bad and the Beautiful": "mWTZbT_cebY" },
  },
  // Jackie Gleason - Wikipedia "Jackie Gleason" (read 15 Dec 2026). Named in our William A. Henry III story (The Great One,
  // his 1992 life of Gleason).
  "jackie-gleason": {
    born: "1916",
    died: "1987",
    diedLine: "Died 24 June 1987 in Florida, of cancer, aged 71",
    story:
      "The Brooklyn comic everyone called the Great One: Ralph Kramden, the bus driver of The Honeymooners, and the pool shark Paul Newman takes on in The Hustler. William A. Henry III wrote his life, The Great One.",
    timeline: [
      ["1916", "Born in Brooklyn on 26 February"],
      ["1952", "The Jackie Gleason Show on CBS"],
      ["1955", "The Honeymooners, as the bus driver Ralph Kramden"],
      ["1961", "The pool shark Paul Newman takes on in The Hustler, and an Oscar nomination"],
      ["1977", "Sheriff Buford T. Justice in Smokey and the Bandit"],
      ["1987", "Dies in Florida on 24 June, aged 71"],
      ["1992", "William A. Henry III's The Great One"],
    ],
    liftedUp: [],
    rooms: [],
    also: { heading: "Wrote about him", names: ["William A. Henry III"] },
    said: [],
    // Videos: full roll-out catch-up, 19 Dec 2026 (Lisa 19 Dec: roll-out for every new page); oEmbed-checked embeddable.
    videos: [
      { id: "KND8JCBtkbY", title: "The Hustler (1961) - trailer" },
      { id: "IzMpOvKxXdM", title: "Smokey and the Bandit (1977) - trailer" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLNaDLveNp2xE",
    workVideos: { "The Hustler (1961 film)": "KND8JCBtkbY", "Smokey and the Bandit": "IzMpOvKxXdM" },
  },
  // Story-name pages batch 4 (daily run 16 Dec 2026). Only Jean Stein is named on the show (Cat Marnell, S03E09); the quote is
  // the same cleaned line our Edie book page uses (src/data/item-quotes.ts).
  // Jean Stein - Wikipedia "Jean Stein" (read 16 Dec 2026). Named in our Edie Sedgwick story (Edie, 1982).
  "jean-stein": {
    born: "1934",
    died: "2017",
    diedLine: "Died 30 April 2017 in New York, aged 83",
    story:
      "The oral historian who let everyone talk at once. Edie, her 1982 book with George Plimpton, told Edie Sedgwick's life in the voices of the people who knew her, and became the downtown bible.",
    timeline: [
      ["1934", "Born in Chicago on 9 February, daughter of Jules Stein, who founded MCA"],
      ["1950s", "In Paris, interviews William Faulkner for The Paris Review"],
      ["1970", "American Journey, her oral history of Robert Kennedy, with George Plimpton"],
      ["1982", "Edie: An American Biography, with George Plimpton"],
      ["1990-2004", "Edits the magazine Grand Street"],
      ["2016", "West of Eden, an oral history of Los Angeles"],
      ["2017", "Dies in New York on 30 April, aged 83"],
    ],
    liftedUp: [],
    rooms: [],
    also: { heading: "Her book about", names: ["Edie Sedgwick"] },
    said: [
      { episode: "s03e09", who: "Cat Marnell", time: "00:03:27", context: "Cat on the books she bought with her first pocket money", quote: "When I was 12 years old, with my first pocket money, I went to a used bookstore in Bethesda, Maryland, where I grew up, and I got Edie, the Jean Stein book, and the Norman Mailer Marilyn. And I still have my copy here." },
    ],
  },
  // Jimmy De Sana - Wikipedia "Jimmy De Sana" (read 16 Dec 2026). Named in our Terence Sellers story (the Dungeon Series).
  "jimmy-de-sana": {
    born: "1949",
    died: "1990",
    diedLine: "Died 27 July 1990 in New York, of an AIDS-related illness, aged 40",
    aka: "Jimmy DeSana",
    story:
      "The downtown photographer of bodies in strange, bright light. He shot the cover of Talking Heads' More Songs About Buildings and Food, made Submission with an introduction by William S. Burroughs, and the Dungeon Series with Terence Sellers.",
    timeline: [
      ["1949", "Born in Detroit on 12 November"],
      ["1972", "101 Nudes"],
      ["1978", "The cover of Talking Heads' More Songs About Buildings and Food"],
      ["Late 1970s", "The Dungeon Series of photographs with Terence Sellers"],
      ["1979", "Submission, his book, introduced by William S. Burroughs"],
      ["1980", "Starts the Suburban series, in colour"],
      ["1985", "Learns he has HIV; starts the Remainders series"],
      ["1990", "Dies in New York on 27 July, aged 40"],
      ["2022", "His first museum retrospective, Submission, at the Brooklyn Museum"],
    ],
    liftedUp: [],
    rooms: [],
    also: { heading: "Made pictures with", names: ["Terence Sellers", "Talking Heads", "William S. Burroughs"] },
    said: [],
    // Videos: full roll-out catch-up, 19 Dec 2026 (Lisa 19 Dec: roll-out for every new page); oEmbed-checked embeddable.
    videos: [{ id: "x3GvXzLMWUc", title: "Inside Jimmy DeSana: Submission, at the Brooklyn Museum" }],
    workVideos: { "Submission": "x3GvXzLMWUc" },
  },
  // Jonathan Larson - Wikipedia "Jonathan Larson" (read 16 Dec 2026). Named in our Area story (Superbia in Area's
  // projection booth, Feb 1985).
  "jonathan-larson": {
    born: "1960",
    died: "1996",
    diedLine: "Died 25 January 1996 in New York, of an aortic dissection, aged 35",
    story:
      "The composer of Rent, who worked on his rock musical Superbia in Area's projection booth while waiting tables at the Moondance Diner. He died the night before Rent's first preview, and never saw it win the Pulitzer.",
    timeline: [
      ["1960", "Born in Mount Vernon, New York, on 4 February"],
      ["1983", "Starts Superbia, a rock musical about a future without feelings"],
      ["1985", "Works on Superbia in Area's projection booth, and waits tables at the Moondance Diner"],
      ["1989", "Superbia as a rock concert at the Village Gate"],
      ["1991", "tick, tick... BOOM!, his rock monologue"],
      ["1996", "Dies on 25 January, the morning of Rent's first preview, aged 35"],
      ["1996", "Rent on Broadway, the Pulitzer Prize for Drama and three Tonys"],
    ],
    liftedUp: [],
    rooms: ["Area"],
    said: [],
    // Videos: full roll-out catch-up, 19 Dec 2026 (Lisa 19 Dec: roll-out for every new page); oEmbed-checked embeddable.
    videos: [{ id: "NhR-AWlYiLM", title: "Rent at the 1996 Tony Awards" }],
    workVideos: { "Rent": "NhR-AWlYiLM" },
  },
  // Kathy Acker - Wikipedia "Kathy Acker" (read 16 Dec 2026; birth year disputed, 1947 most cited). Named in our Marcus
  // Leatherdale story (New York 1983, her text on him).
  "kathy-acker": {
    born: "1947",
    died: "1997",
    diedLine: "Died 30 November 1997 in Tijuana, Mexico, of cancer, aged 50",
    aka: "Karen Lehman",
    story:
      "The punk novelist of the East Village, who cut up other people's books into her own. She wrote the text for Marcus Leatherdale's New York 1983, and Blood and Guts in High School made her an icon.",
    timeline: [
      ["1947", "Born Karen Lehman in New York on 18 April"],
      ["1972", "Politics, poems and essays that make her name in the punk scene"],
      ["1973", "The Childlike Life of the Black Tarantula, her first novel"],
      ["1979", "New York City in 1979, a Pushcart Prize story"],
      ["1982", "Great Expectations"],
      ["1983", "Writes on Marcus Leatherdale for New York 1983, and the script of the film Variety"],
      ["1984", "Blood and Guts in High School"],
      ["1988", "Empire of the Senseless"],
      ["1997", "Dies in Tijuana on 30 November, aged 50"],
    ],
    liftedUp: [],
    rooms: ["East Village"],
    also: { heading: "Wrote about", names: ["Marcus Leatherdale"] },
    said: [],
    // Videos: full roll-out catch-up, 19 Dec 2026 (Lisa 19 Dec: roll-out for every new page); oEmbed-checked embeddable.
    videos: [
      { id: "Pxu85kiqkg0", title: "Kathy Acker at the ICA, London, 1986" },
      { id: "rZAPH7DdxJA", title: "Kathy Acker reads Eat Your Heart Out, San Francisco, 1977 (the Poetry Center)" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLB0JQUoMpQX8",
  },
  // Story-name pages batch 5 (daily run 17 Dec 2026). No guest names any of them on the show (all 63 transcripts searched;
  // the "Michael Todd room" the guests talk about is the Palladium room, its own page), so no quote walls.
  // Max Ernst - Wikipedia "Max Ernst" (read 17 Dec 2026). Named in our Luciano Anselmino story (shown at Il Fauno).
  "max-ernst": {
    born: "1891",
    died: "1976",
    diedLine: "Died 1 April 1976 in Paris, aged 84",
    story:
      "The German painter who started Dada in Cologne and went on to be one of the first Surrealists. Luciano Anselmino showed him at his gallery in Turin, alongside Duchamp and Warhol.",
    timeline: [
      ["1891", "Born in Brühl, near Cologne, on 2 April"],
      ["1919", "Starts the Cologne Dada group"],
      ["1925", "Invents frottage, pictures made from pencil rubbings"],
      ["1942", "Married to Peggy Guggenheim in New York, until 1946"],
      ["1946", "Marries the painter Dorothea Tanning"],
      ["1954", "The Grand Prize for painting at the Venice Biennale"],
      ["1968", "Luciano Anselmino shows him at Galleria Il Fauno in Turin"],
      ["1976", "Dies in Paris on 1 April, the day before his 85th birthday"],
    ],
    liftedUp: [],
    rooms: ["Paris"],
    also: { heading: "Shown with", names: ["Luciano Anselmino", "Marcel Duchamp", "Man Ray"] },
    said: [],
    // Videos: full roll-out catch-up, 19 Dec 2026 (Lisa 19 Dec: roll-out for every new page); oEmbed-checked embeddable.
    videos: [{ id: "sWAzhHQKX5c", title: "How to see Max Ernst, with MoMA curator Anne Umland" }],
  },
  // Michael Todd - Wikipedia "Mike Todd" (read 17 Dec 2026). Named in our Colleen Weinstein story (the Michael Todd Room at
  // Palladium, named after his seal).
  "michael-todd": {
    born: "1907",
    died: "1958",
    diedLine: "Died 22 March 1958 in a plane crash near Grants, New Mexico, aged 50",
    aka: "Avrom Hirsch Goldbogen",
    story:
      "The Broadway showman who made Around the World in 80 Days and married Elizabeth Taylor. Palladium's VIP room upstairs is named after him: Colleen Weinstein found his seal in a desk drawer in the old Academy of Music.",
    timeline: [
      ["1907", "Born Avrom Hirsch Goldbogen in Minneapolis on 22 June"],
      ["1939", "The Hot Mikado on Broadway"],
      ["1943-45", "Something for the Boys, Mexican Hayride and Up in Central Park"],
      ["1955", "His widescreen Todd-AO process opens with Oklahoma!"],
      ["1956", "Around the World in 80 Days, Best Picture at the Oscars"],
      ["1957", "Marries Elizabeth Taylor"],
      ["1958", "Dies when his plane crashes in New Mexico on 22 March, aged 50"],
      ["1985", "Palladium opens with the Michael Todd Room upstairs, named after his seal"],
    ],
    liftedUp: [],
    rooms: ["Michael Todd Room", "Broadway"],
    also: { heading: "Married to", names: ["Elizabeth Taylor"] },
    said: [],
    // Videos: full roll-out catch-up, 19 Dec 2026 (Lisa 19 Dec: roll-out for every new page); oEmbed-checked embeddable.
    videos: [{ id: "vjiCO8k6Jhg", title: "Around the World in 80 Days (1956) - trailer" }],
    workVideos: { "Around the World in 80 Days (1956 film)": "vjiCO8k6Jhg" },
  },
  // Monte Proser - IMDb biography (read 17 Dec 2026); Find a Grave "Monte Proser (1904-1973)"; the death in October 1973 from
  // IMDb's marriage dates. Named in our Copacabana story.
  "monte-proser": {
    born: "1904",
    died: "1973",
    diedLine: "Died in October 1973",
    story:
      "The press agent turned nightclub man who opened the Copacabana by Central Park in 1940. He stood out front; Frank Costello's money stood behind him.",
    timeline: [
      ["1904", "Born in England"],
      ["1930s", "Press agent for Mary Pickford, Walt Disney and Flo Ziegfeld; opens the Beachcomber clubs"],
      ["10 Nov 1940", "Opens the Copacabana at 10 East 60th Street, with Frank Costello's money behind it"],
      ["1945", "Marries Jane Ball, a Copacabana dancer"],
      ["1958", "Produces Jayne Mansfield's Tropicana Holiday in Las Vegas"],
      ["1973", "Dies in October"],
    ],
    liftedUp: [],
    rooms: ["Copacabana"],
    also: { heading: "Behind the Copa", names: ["Frank Costello", "Jayne Mansfield"] },
    said: [],
  },
  // Norton Simon - Wikipedia "Norton Simon" (read 17 Dec 2026); the 1973 Halston sale from our Halston page. Named in our
  // Halston story.
  "norton-simon": {
    born: "1907",
    died: "1993",
    diedLine: "Died 2 June 1993 in Los Angeles, of pneumonia, aged 86",
    story:
      "The Californian tycoon who built Hunt Foods into Norton Simon Inc., bought Halston's company and his name in 1973, and left one of America's great art collections to a museum in Pasadena.",
    timeline: [
      ["1907", "Born in Portland, Oregon, on 5 February"],
      ["1927", "Buys a bankrupt orange-juice bottler, the start of Hunt Foods"],
      ["1968", "Merges Hunt, McCall's and Canada Dry into Norton Simon Inc."],
      ["1971", "Marries the actress Jennifer Jones"],
      ["1973", "Buys Halston's company and his name"],
      ["1974", "The Pasadena Art Museum becomes the Norton Simon Museum"],
      ["1993", "Dies in Los Angeles on 2 June, aged 86"],
    ],
    liftedUp: [],
    rooms: ["Pasadena"],
    also: { heading: "Bought the name", names: ["Halston"] },
    said: [],
  },
  // Princess Diana - historic tie-in page (runbook: outside figures get a short page). Dates from Wikipedia "Diana, Princess
  // of Wales"; the Testino sitting from our Mario Testino page and made-by.ts (Vanity Fair, 1997). Named in our Mario Testino story.
  "princess-diana": {
    born: "1961",
    died: "1997",
    diedLine: "Died 31 August 1997 in Paris, after a car crash, aged 36",
    first: "Diana",
    story:
      "The Princess of Wales, the most photographed woman in the world. Her last portraits were Mario Testino's, for Vanity Fair in 1997, months before the crash in Paris.",
    timeline: [
      ["1961", "Born Diana Spencer at Park House, Sandringham, on 1 July"],
      ["1981", "Marries Charles, heir to the throne, at St Paul's Cathedral on 29 July"],
      ["1996", "The divorce becomes final"],
      ["1997", "Mario Testino photographs her for Vanity Fair"],
      ["1997", "Dies in Paris on 31 August after a car crash in a tunnel by the Seine, aged 36"],
    ],
    liftedUp: [],
    rooms: ["London", "Paris"],
    also: { heading: "Her last portraits", names: ["Mario Testino"] },
    said: [],
  },
  // Steven Venizelos - Wikipedia "The World (nightclub)" (read 18 Dec 2026): co-owner, found shot three times in the balcony on
  // 27 June 1991, never solved; no birth year in any source. Named in our World story.
  "steven-venizelos": {
    born: "",
    died: "1991",
    diedLine: "Found shot dead in the World's balcony on 27 June 1991; the killing was never solved",
    story:
      "Co-owner of the World, the old catering hall on East 2nd Street where house music, the voguing houses and the first Club Kids came together. He was found shot in its balcony in June 1991, and the club never opened again.",
    timeline: [
      ["1980s", "Co-owner of the World at 254 East 2nd Street"],
      ["27 Jun 1991", "Found shot three times in the balcony; the World closes for good"],
    ],
    liftedUp: [],
    rooms: ["The World", "East Village"],
    also: { heading: "At the World", names: ["Frankie Knuckles", "Madonna", "Prince"] },
    said: [],
  },
  // Todd Smith - Far Out Magazine, "The moment Sid Vicious assaulted Patti Smith's brother, Todd"; Rolling Stone, "The Rolling
  // Stone Interview: Patti Smith" (1996): her road manager, died of a stroke a few weeks after Fred Smith (4 Nov 1994). Birth year
  // and exact death date not found. Named in our Hurrah story.
  "todd-smith": {
    born: "",
    died: "1994",
    diedLine: "Died of a stroke in late 1994, a few weeks after his sister Patti lost her husband",
    story:
      "Patti Smith's younger brother and road manager. At Hurrah in December 1978 Sid Vicious smashed a beer bottle in his face, and Sid went to Rikers Island for it.",
    timeline: [
      ["1970s", "Road manager for his sister Patti Smith"],
      ["9 Dec 1978", "Working a Skafish show at Hurrah, Sid Vicious smashes a bottle in his face; Sid is arrested and spends 55 days on Rikers Island"],
      ["1994", "Dies of a stroke, a few weeks after Patti's husband Fred Smith"],
    ],
    liftedUp: [],
    rooms: ["Hurrah"],
    also: { heading: "Family and that night", names: ["Patti Smith", "Sid Vicious"] },
    said: [],
  },
  // Story names without a page, batch 7 (19 Dec 2026), the first with the full roll-out at creation (Lisa, 19 Dec 2026: "do
  // the roll out for new people by default. real people and in memoriam"). Tom Verlaine - Wikipedia "Tom Verlaine" (read 19 Dec
  // 2026). Videos oEmbed-checked 19 Dec 2026. Named in our Richard Hell story.
  "tom-verlaine": {
    born: "1949",
    died: "2023",
    diedLine: "Died 28 January 2023 in New York, aged 73",
    aka: "Thomas Joseph Miller",
    story:
      "The singer and guitarist of Television, the band he started with Richard Hell that made CBGB a rock club. Marquee Moon, its first album, is still the one guitarists talk about.",
    timeline: [
      ["1949", "Born Thomas Joseph Miller in Denville, New Jersey, on 13 December"],
      ["1973", "The Neon Boys become Television, with Richard Hell"],
      ["1974", "Television plays CBGB"],
      ["1976", "The Night, a poetry book with Patti Smith"],
      ["1977", "Marquee Moon"],
      ["1978", "Adventure"],
      ["1979", "His first solo album, Tom Verlaine"],
      ["1992", "Television's reunion album"],
      ["2023", "Dies in New York on 28 January, aged 73"],
    ],
    liftedUp: [],
    rooms: ["CBGB"],
    also: { heading: "In the band and the books with", names: ["Richard Hell", "Patti Smith"] },
    said: [],
    videos: [
      { id: "avXG_euFZkA", title: "Television - Marquee Moon, live at CBGB, 18 February 1976" },
      { id: "gDP968V68z0", title: "Tom Verlaine's first interview, BBC, 1977" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLfklqInLzsFY",
    workVideos: { "Television – Marquee Moon": "avXG_euFZkA" },
  },
  // Tony Smith - Red Bull Music Academy, "Tony Smith interview" (2019) and DJ History, "Tony Smith walked barefoot through
  // disco" (Bill Brewster, 3 Jul 2024: "Tony passed away in May 2021, having caught pneumonia during the pandemic"). Birth year
  // not given (20 in 1974). No video of him found on YouTube (19 Dec 2026). Named in our Xenon story.
  "tony-smith": {
    born: "",
    died: "2021",
    diedLine: "Died in May 2021, of pneumonia caught during the pandemic",
    story:
      "The Lower East Side DJ who got Xenon's booth with one audition mix, Pattie Brooks into the Supremes, and slipped new wave into the disco there from 1979.",
    timeline: [
      ["1974", "Answers a Village Voice ad: seven nights a week at the Barefoot Boy, $25 a night"],
      ["1979", "His audition mix wins him Xenon's booth the next day; resident to 1982"],
      ["1980s", "Plays the Limelight, the Palace, the Funhouse with Jellybean Benitez and the Palladium"],
      ["2021", "Dies in May, of pneumonia"],
    ],
    liftedUp: [],
    rooms: ["Xenon", "Limelight", "Palladium"],
    also: { heading: "In the booth with", names: ["Gloria Gaynor"] },
    said: [],
  },
  // Vittorio Scarpati - Wikipedia "Vittorio Scarpati" and "Putti's Pudding" (read 19 Dec 2026). No birth year in any source. No
  // video of him found on YouTube. Named in our Cookie Mueller story.
  "vittorio-scarpati": {
    born: "",
    died: "1989",
    diedLine: "Died in September 1989 in New York, of AIDS, weeks before Cookie Mueller",
    story:
      "The Neapolitan artist Cookie Mueller married. In his hospital bed he filled notebooks with drawings of cherubs, lungs and wings; Cookie wrote the words for Putti's Pudding, the book of them.",
    timeline: [
      ["1982", "Meets Cookie Mueller in Positano"],
      ["1986", "Marries Cookie; Nan Goldin photographs the wedding"],
      ["1989", "His drawings at 56 Bleecker Gallery, then in Witnesses: Against Our Vanishing at Artists Space"],
      ["1989", "Dies in New York in September"],
      ["2017", "His drawings shown in London for the first time, at Studio Voltaire"],
    ],
    liftedUp: [],
    rooms: ["New York"],
    also: { heading: "Married to", names: ["Cookie Mueller", "Nan Goldin"] },
    said: [],
  },
  // Willi Smith - Wikipedia "Willi Smith" (read 19 Dec 2026); the Limelight show from our Limelight page (poster, Gallery 98).
  // Videos oEmbed-checked 19 Dec 2026: Cooper Hewitt's own upload of the Expedition film; Paul Tschinkel's ART/new york tape.
  // Named in our Limelight story.
  "willi-smith": {
    born: "1948",
    died: "1987",
    diedLine: "Died 17 April 1987 in New York, of AIDS-related illness, aged 39",
    story:
      "The Philadelphia designer whose WilliWear put downtown street clothes on everyone. He showed his Fashionable Fast-Food Uniforms at the Limelight in 1984 and dressed Christo's crew on the Pont Neuf.",
    timeline: [
      ["1948", "Born in Philadelphia on 29 February"],
      ["1976", "Starts WilliWear with Laurie Mallet, after a trip to Mumbai"],
      ["1984", "Fashionable Fast-Food Uniforms, a show at the Limelight"],
      ["1985", "Uniforms for the workers on Christo and Jeanne-Claude's Pont Neuf Wrapped; the film Expedition, shot in Senegal"],
      ["1986", "The suits at Caroline Kennedy's wedding"],
      ["1987", "Costumes for Spike Lee's School Daze; dies in New York on 17 April, aged 39"],
      ["2020", "Willi Smith: Street Couture at the Cooper Hewitt"],
    ],
    liftedUp: [],
    rooms: ["Limelight"],
    also: { heading: "Worked with", names: ["Spike Lee"] },
    said: [],
    videos: [
      { id: "0H7Kqhc5KVQ", title: "Expedition, the WilliWear film of Spring 1986 (Cooper Hewitt)" },
      { id: "Q-fv-pKT4F0", title: "Willi Smith and Nam June Paik, by Paul Tschinkel" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLIJpvhKd_OYQ",
    workVideos: { "Expedition (WilliWear film)": "0H7Kqhc5KVQ" },
    // His looks (Lisa, 22 Dec 2026: "build a libary of looks of all fashion designers in the afterparty network", Willi first):
    // free museum photos, sellers' photos of his sewing-pattern envelopes (Lisa, 22 Dec 2026: yes, with a credit), and the
    // WilliWear shows on Cooper Hewitt's YouTube channel. Oldest first; the Smithsonian dates its pieces 1969-1987.
    looks: [
      { year: "1969–87", name: "The ikat suit", made: "Willi Smith for WilliWear", text: "A boxy jacket with big patch pockets and a full pleated skirt, cut from the same brushstroke ikat in blocks of red and green, blue and grey, purple and black. A mauve short-sleeved shirt goes underneath.", source: "Smithsonian National Museum of African American History and Culture, 2007.3.154abc", pieces: [{ slot: "top", label: "Ikat block-stripe jacket", hex: "#6a5a6e" }, { slot: "top", label: "Mauve short-sleeved shirt", hex: "#8a5f68" }, { slot: "bottom", label: "Pleated ikat skirt", hex: "#6a5a6e" }], picture: { file: "willi-smith-look-ikat-suit.webp", credit: "Smithsonian National Museum of African American History and Culture, gift of the Black Fashion Museum founded by Lois K. Alexander-Lane, public domain (CC0). Two museum photos side by side", alt: "Willi Smith's ikat jacket and matching pleated skirt in blocks of orange, green, purple and blue", whole: true } },
      { year: "1969–87", name: "The red jumpsuit", made: "Willi Smith for WilliWear", text: "Red cotton from collar to hem: a notched collar, short cuffed sleeves, one breast pocket, six red buttons and a cinched waist.", source: "Smithsonian National Museum of African American History and Culture, 2007.3.155", pieces: [{ slot: "top", label: "Red cotton jumpsuit", hex: "#b3202b", full: true }], picture: { file: "willi-smith-look-red-jumpsuit.webp", credit: "Smithsonian National Museum of African American History and Culture, gift of the Black Fashion Museum founded by Lois K. Alexander-Lane, public domain (CC0)", alt: "Willi Smith's red cotton jumpsuit with short sleeves and a notched collar", whole: true } },
      { year: "1969–87", name: "The mint and yellow stripes", made: "Willi Smith for WilliWear", text: "A wide-legged jumpsuit with loose dolman sleeves to the elbow, striped top to toe in mint green, yellow and grey.", source: "Smithsonian National Museum of African American History and Culture, 2007.3.157", pieces: [{ slot: "top", label: "Mint, yellow and grey striped jumpsuit", hex: "#8fbf98", full: true }], picture: { file: "willi-smith-look-mint-stripe-jumpsuit.webp", credit: "Smithsonian National Museum of African American History and Culture, gift of the Black Fashion Museum founded by Lois K. Alexander-Lane, public domain (CC0)", alt: "Willi Smith's wide-legged jumpsuit in mint green, yellow and grey stripes", whole: true } },
      { year: "1969–87", name: "The cheetah jacket", made: "Willi Smith for WilliWear", text: "A long, single-breasted grey jacket printed all over with green and black cheetah spots.", source: "Smithsonian National Museum of African American History and Culture, 2007.3.153", pieces: [{ slot: "top", label: "Green and black cheetah print jacket", hex: "#7c856f" }], picture: { file: "willi-smith-look-cheetah-jacket.webp", credit: "Smithsonian National Museum of African American History and Culture, gift of the Black Fashion Museum founded by Lois K. Alexander-Lane, public domain (CC0)", alt: "Willi Smith's long jacket in green and black cheetah print", whole: true } },
      { year: "1969–87", name: "The yellow jumpsuit", made: "Willi Smith for WilliWear", text: "The red jumpsuit again, this time in yellow cotton with yellow buttons.", source: "Smithsonian National Museum of African American History and Culture, 2007.3.156", pieces: [{ slot: "top", label: "Yellow cotton jumpsuit", hex: "#d9a11f", full: true }], picture: { file: "willi-smith-look-yellow-jumpsuit.webp", credit: "Smithsonian National Museum of African American History and Culture, gift of the Black Fashion Museum founded by Lois K. Alexander-Lane, public domain (CC0)", alt: "Willi Smith's yellow cotton jumpsuit with short sleeves and a notched collar", whole: true } },
      { year: "1969–87", name: "The striped shift dress", made: "Willi Smith for WilliWear", text: "A straight cotton dress in heather grey with navy and yellow stripes, running down the body and across the wide short sleeves.", source: "Smithsonian National Museum of African American History and Culture, 2007.3.158", pieces: [{ slot: "top", label: "Grey, navy and yellow striped shift dress", hex: "#7d726a", full: true }], picture: { file: "willi-smith-look-striped-dress.webp", credit: "Smithsonian National Museum of African American History and Culture, gift of the Black Fashion Museum founded by Lois K. Alexander-Lane, public domain (CC0)", alt: "Willi Smith's straight cotton dress in grey, navy and yellow stripes", whole: true } },
      { year: "1975", name: "Belted coats and flared checks", made: "Willi Smith for Butterick", text: "Before WilliWear he drew sewing patterns, so anyone could make a Willi Smith at home. This one is for men: belted coats and jackets over wide, cuffed trousers.", source: "Butterick pattern envelope; year from the seller", pieces: [{ slot: "top", label: "Belted camel coat", hex: "#b58a4e" }, { slot: "top", label: "Belted checked jacket", hex: "#5b3a4a" }, { slot: "bottom", label: "Wide cuffed checked trousers", hex: "#5b3a4a" }], picture: { file: "willi-smith-look-butterick-mens-1975.webp", credit: "bvr4080 on Poshmark", alt: "Butterick sewing pattern envelope with four men in Willi Smith belted coats and wide checked trousers", whole: true } },
      { year: "1981", name: "Easy shirts", made: "Willi Smith for McCall's", text: "WilliWear as a sewing pattern: loose shirts in a red check, a small print and plain red.", source: "McCall's pattern 7723; year from the seller", pieces: [{ slot: "top", label: "Loose red checked shirt", hex: "#a8453c" }, { slot: "top", label: "Small-print shirt", hex: "#8b8a6a" }], picture: { file: "willi-smith-look-mccalls-7723.webp", credit: "slatessupplies on Poshmark", alt: "McCall's sewing pattern envelope 7723 with three WilliWear shirts", whole: true } },
      { year: "1983", name: "City Island", made: "Willi Smith for WilliWear", where: "The Puck Building, New York, 31 October 1983", text: "The Spring 1984 show, with video art by Nam June Paik: white overalls and rompers, headscarves, bikini tops tied in a twist, white pinstripe suits with porkpie hats, then neon yellow, powder blue, mustard and burgundy.", source: "Cooper Hewitt, Willi Smith: Street Couture", video: { id: "LINgkpsxYL8", title: "City Island, the WilliWear show of Spring 1984 (Cooper Hewitt, with audio description)" }, pieces: [{ slot: "head", label: "Headscarf" }, { slot: "head", label: "Porkpie hat" }, { slot: "top", label: "White pinstripe suit", hex: "#f1eee6" }, { slot: "top", label: "White overalls", hex: "#f1eee6", full: true }] },
      { year: "1984", name: "Sightseeing", made: "Willi Smith for WilliWear", text: "The Spring 1985 show: browns, tans and creams, gingham, a striped jumpsuit, plaid trousers with white socks and loafers, an oversized peach suit, and all-white looks.", source: "Cooper Hewitt, Willi Smith: Street Couture", video: { id: "F4Y62suDCcA", title: "Sightseeing, the WilliWear show of Spring 1985 (Cooper Hewitt, with audio description)" }, pieces: [{ slot: "top", label: "Oversized peach suit", hex: "#f0b591" }, { slot: "top", label: "Striped jumpsuit", full: true }, { slot: "bottom", label: "Plaid trousers" }, { slot: "feet", label: "White socks and loafers" }] },
      { year: "c. 1984", name: "The striped suit", made: "Willi Smith for WilliWear", text: "A collarless jacket in thin bright stripes on black, buttoned down the front, over narrow striped trousers. It was in the Museum at FIT exhibition Black Fashion Designers.", source: "The Museum at FIT, 2013.52.4, gift of the Council of Fashion Designers of America", pieces: [{ slot: "top", label: "Collarless jacket in bright stripes", hex: "#312f3a" }, { slot: "bottom", label: "Narrow striped trousers", hex: "#4a3a40" }], picture: { file: "willi-smith-look-striped-suit-fit.webp", credit: "Eileen Costa, © The Museum at FIT (CC BY-NC-ND 2.0), shown whole", alt: "Willi Smith's striped collarless jacket and narrow striped trousers on a mannequin at the Museum at FIT", whole: true } },
      { year: "1985", name: "Expedition", made: "Willi Smith for WilliWear", where: "Dakar, Senegal", text: "The Spring 1986 collection as a film, shot in Dakar by Max Vadukul: striped shorts with a white T-shirt, white socks and loafers, patterned dresses and mud-cloth prints.", source: "Cooper Hewitt, Willi Smith: Street Couture", video: { id: "H8WGO_CWsd0", title: "Expedition, the WilliWear film of Spring 1986 (Cooper Hewitt, with audio description)" }, pieces: [{ slot: "top", label: "White T-shirt", hex: "#f1eee6" }, { slot: "top", label: "Patterned dress", full: true }, { slot: "bottom", label: "Striped shorts" }, { slot: "feet", label: "White socks and loafers" }] },
      { year: "1987", name: "City tweeds", made: "Willi Smith for McCall's", text: "A belted tweed jacket and skirt, a plaid skirt with a rust blouse, and a plaid jacket over cream trousers, on a WilliWear pattern sold in the year he died.", source: "McCall's pattern 3336; year from the seller", pieces: [{ slot: "top", label: "Belted tweed jacket", hex: "#a08c74" }, { slot: "top", label: "Rust blouse", hex: "#b5532f" }, { slot: "bottom", label: "Plaid skirt", hex: "#8a5a3a" }], picture: { file: "willi-smith-look-mccalls-3336.webp", credit: "elisesmommy on Poshmark", alt: "McCall's sewing pattern envelope 3336 with three women in WilliWear tweeds and plaids", whole: true } },
      { year: "Undated", name: "Plaid and big white vests", made: "Willi Smith for McCall's", text: "A yellow and grey plaid dress and skirt, long white vests, a yellow T-shirt and cropped trousers, with visors and flat shoes.", source: "McCall's pattern 9029; no year given", pieces: [{ slot: "head", label: "Visor" }, { slot: "top", label: "Long white vest", hex: "#efece6" }, { slot: "top", label: "Yellow and grey plaid dress", hex: "#c9b04a", full: true }, { slot: "bottom", label: "Cropped white trousers", hex: "#efece6" }], picture: { file: "willi-smith-look-mccalls-9029.webp", credit: "rancherswife11 on Poshmark", alt: "McCall's sewing pattern envelope 9029 with five women in WilliWear plaid, white vests and visors", whole: true } },
      { year: "Undated", name: "Drawstring dresses", made: "Willi Smith for Butterick", text: "Three easy dresses tied at the waist: one in a small check, one in green, one with a cream top and a green skirt.", source: "Butterick pattern 5989; no year given", pieces: [{ slot: "top", label: "Green dress tied at the waist", hex: "#6fae5f", full: true }, { slot: "top", label: "Checked dress tied at the waist", hex: "#b9a48c", full: true }], picture: { file: "willi-smith-look-butterick-5989.webp", credit: "alexisscott380 on Poshmark", alt: "Butterick sewing pattern envelope 5989 with three women in Willi Smith dresses", whole: true } },
      { year: "Undated", name: "The black pantsuit", made: "Willi Smith for WilliWear", text: "A black jacket with a small stand-up collar and a curved hem, buttoned down the front, over slim black trousers.", source: "Missouri Historical Society, 1990-002-0002; no year given", pieces: [{ slot: "top", label: "Black jacket with a curved hem", hex: "#1d1d1f" }, { slot: "bottom", label: "Slim black trousers", hex: "#1d1d1f" }], picture: { file: "willi-smith-look-black-pantsuit.webp", credit: "Missouri Historical Society, no known copyright restrictions", alt: "Willi Smith's black pantsuit on a mannequin", whole: true } },
    ],
  },
  // Ed Koch - historic tie-in page (runbook: outside figures). Wikipedia "Ed Koch" (read 19 Dec 2026). Named in our Henry
  // Geldzahler story. Video oEmbed-checked 19 Dec 2026: Zeitgeist Films' trailer of Koch.
  "ed-koch": {
    born: "1924",
    died: "2013",
    diedLine: "Died 1 February 2013 in New York, of heart failure, aged 88",
    story:
      "New York's mayor from 1978 to 1989, the years of this story's clubs. Henry Geldzahler was his Commissioner of Cultural Affairs; his city shut the bathhouses in 1985 and Plato's Retreat after them.",
    timeline: [
      ["1924", "Born in the Bronx on 12 December"],
      ["1978", "Mayor of New York, to 1989; Henry Geldzahler runs Cultural Affairs"],
      ["1985", "Backs the Health Department when it closes the gay bathhouses"],
      ["1986", "Signs the gay rights bill; Plato's Retreat is closed too"],
      ["2009", "Reviews films online as Mayor at the Movies"],
      ["2013", "Dies on 1 February, the day the film Koch opens"],
    ],
    liftedUp: [],
    rooms: ["New York"],
    also: { heading: "In his city", names: ["Henry Geldzahler", "Larry Kramer", "Plato's Retreat"] },
    said: [],
    videos: [{ id: "z-rgezvFzhA", title: "Koch (2012) - trailer, Zeitgeist Films" }],
    workVideos: { "Koch (2012 film)": "z-rgezvFzhA" },
  },
  // Rodney King - historic tie-in page. Wikipedia "Rodney King" (read 19 Dec 2026). No video: the footage is of the beating. Named
  // in our Nick Cave story (the first Soundsuit).
  "rodney-king": {
    born: "1965",
    died: "2012",
    diedLine: "Died 17 June 2012 in Rialto, California, aged 47",
    story:
      "The Los Angeles man whose beating by police, filmed by a neighbour in March 1991, went round the world. After it, Nick Cave made his first Soundsuit, a suit that hides who is inside.",
    timeline: [
      ["1965", "Born in Sacramento on 2 April"],
      ["1991", "Beaten by Los Angeles police officers on 3 March; George Holliday films it"],
      ["1992", "The officers are acquitted on 29 April and the city burns for six days; on 1 May he asks on TV: can we all get along?"],
      ["1992", "Nick Cave makes his first Soundsuit"],
      ["2012", "Dies in Rialto on 17 June, aged 47"],
    ],
    liftedUp: [],
    rooms: ["Los Angeles"],
    also: { heading: "Made after it", names: ["Nick Cave"] },
    said: [],
  },
  // Lucille Ball - Wikipedia "Lucille Ball" (read 19 Dec 2026); the reception from our El Morocco page. Video oEmbed-checked 19
  // Dec 2026: the I Love Lucy channel's own clip. Named in our El Morocco story.
  "lucille-ball": {
    born: "1911",
    died: "1989",
    diedLine: "Died 26 April 1989 in Los Angeles, after heart surgery, aged 77",
    first: "Lucy",
    story:
      "The star of I Love Lucy. She and Desi Arnaz eloped in 1940 and had their wedding reception at El Morocco; in 1962 she became the first woman to run a major television studio.",
    timeline: [
      ["1911", "Born in Jamestown, New York, on 6 August"],
      ["1940", "Elopes with Desi Arnaz on 30 November; the reception is at El Morocco"],
      ["1951", "I Love Lucy starts on CBS, to 1957"],
      ["1957", "With Desi buys the old RKO studios: Desilu"],
      ["1962", "Runs Desilu herself, the first woman to run a major TV studio; it makes Star Trek and Mission: Impossible"],
      ["1968", "Here's Lucy, to 1974"],
      ["1989", "Dies in Los Angeles on 26 April, aged 77"],
    ],
    liftedUp: [],
    rooms: ["El Morocco"],
    also: { heading: "Married to", names: ["Desi Arnaz"] },
    said: [],
    videos: [{ id: "lW0WHc8ZJwo", title: "I Love Lucy - Lucy and Ethel order 700 pounds of beef" }],
    workVideos: { "I Love Lucy": "lW0WHc8ZJwo" },
  },
  // nancy-reagan - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Nancy Reagan" (read 19 Dec 2026); quotes from the episode transcripts.
  "nancy-reagan": {
    born: "1921",
    died: "2016",
    diedLine: "Died 6 March 2016 in Los Angeles, aged 94",
    story:
      "The actress who became First Lady while her husband Ronald Reagan was president, 1981 to 1989. On the show she comes up through Jerry Zipkin, her walker, and through William Norwich, who says society women got her to listen on AIDS.",
    timeline: [
      ["1921", "Born Anne Frances Robbins on 6 July in New York"],
      ["1952", "Marries Ronald Reagan"],
      ["1981", "First Lady, to 1989; Jerry Zipkin is her walker, as James tells it"],
      ["2016", "Dies on 6 March in Los Angeles, aged 94"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e01", who: "James St. James", time: "00:33:49", context: "James on Jerry Zipkin", quote: "Jerry Zipkin was Nancy Reagan's great walker, if I recall, and Betsy Bloomingdale's. A lot of times, women of a certain age, their husbands did not want to go to these fancy balls. So it was safe to call someone like Jerry Zipkin." },
      { episode: "s06e08", who: "William Norwich", time: "00:34:18", context: "Society women and AIDS work", quote: "Judy Peabody got through to Mrs. Reagan." },
    ],
  },
  // sharon-tate - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Sharon Tate" (read 19 Dec 2026); quotes from the episode transcripts.
  "sharon-tate": {
    born: "1943",
    died: "1969",
    diedLine: "Killed on 9 August 1969 in Los Angeles, aged 26",
    story:
      "The actress and model from Dallas, in Valley of the Dolls, killed in Los Angeles in 1969. On the show she comes up through Miss Guy, who came to a ball as her ghost, as James remembers it.",
    timeline: [
      ["1943", "Born on 24 January in Dallas"],
      ["1967", "Valley of the Dolls"],
      ["1969", "Killed on 9 August in Los Angeles, aged 26"],
      ["1980s", "Miss Guy comes to a ball as her ghost, as James remembers it"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // fiorello-la-guardia - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Fiorello La Guardia" (read 19 Dec 2026); quotes from the episode transcripts.
  "fiorello-la-guardia": {
    born: "1882",
    died: "1947",
    diedLine: "Died 20 September 1947, aged 64",
    story:
      "The mayor of New York from 1934 to 1945. Rudolf Piper calls him the most repressive of them all, and Elyssa Maxx Goodman tells how he banned drag between 14th and 72nd Street.",
    timeline: [
      ["1882", "Born on 11 December in New York"],
      ["1934", "Becomes mayor of New York, to 1945"],
      ["1930s", "Bans drag between 14th Street and 72nd Street, as Elyssa Maxx Goodman tells it"],
      ["1947", "Dies on 20 September in New York, aged 64"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e11", who: "Elyssa Maxx Goodman", time: "00:51:23", context: "Drag in the 1930s", quote: "In the mid-1930s, Mayor Fiorello LaGuardia banned drag between 14th Street and 72nd Street. So drag could be above 72nd Street or it could be below 14th Street. So you could still get permits in those locations." },
    ],
  },
  // ruby-lynn-reyner - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Ruby Lynn Reyner" (read 19 Dec 2026); quotes from the episode transcripts.
  "ruby-lynn-reyner": {
    born: "1948",
    died: "2024",
    diedLine: "Died 10 March 2024, aged 76",
    story:
      "The star of the Playhouse of the Ridiculous who led the glam rock band Ruby and the Rednecks at Max's Kansas City and CBGB. Jayne County remembers her keeping Burgess Meredith's party guests entertained.",
    timeline: [
      ["1948", "Born on 27 January"],
      ["1970s", "Leads Ruby and the Rednecks at Max's Kansas City and CBGB"],
      ["1970s", "Keeps Burgess Meredith's party guests busy while Jayne, Jackie and Patti hide in a closet, as Jayne County tells it"],
      ["2024", "Dies on 10 March, aged 76"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // mickey-ruskin - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Mickey Ruskin" (read 19 Dec 2026); quotes from the episode transcripts.
  "mickey-ruskin": {
    born: "1933",
    died: "1983",
    diedLine: "Died 16 May 1983, aged 50",
    first: "Mickey",
    story:
      "The man who opened Max's Kansas City in 1965 and stood at its door. Jayne County DJed in its first run under him, Dustin Pittman says you had to be accepted by Mickey, and Richard Boch ran the dining room at his last restaurant.",
    timeline: [
      ["1933", "Born on 8 May"],
      ["1965", "Opens Max's Kansas City"],
      ["1975", "Sells Max's and opens the Lower Manhattan Ocean Club"],
      ["Early 1980s", "One University Place, his last restaurant; Richard Boch runs the dining room"],
      ["1983", "Dies on 16 May, aged 50"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e05", who: "Dustin Pittman", time: "00:03:46", context: "The door at Max's", quote: "Usually Mickey Ruskin, who was the owner, was at the door. And in the beginning, you had to really be accepted, entrance by Mickey. And especially the back room." },
      { episode: "s02e11", who: "Richard Boch", time: "00:52:59", context: "After the Mudd Club", quote: "I was working as the dining room manager at One University Place, Mickey Ruskin's last restaurant. Mickey Ruskin was the founder of Max's Kansas City in 1965. And then in '75, when he sold Max's, he opened the Lower Manhattan Ocean Club on Chambers Street, way ahead of his time." },
      { episode: "s02e02", who: "Jayne County", time: "00:34:41", context: "DJing at Max's", quote: "I was the DJ there during the first run of Max's and the second run of Max's. The first run under Mickey Ruskin and the second run under Tommy Dean. It was kind of a rock and roll DJ. It was a rock disco kind of atmosphere." },
    ],
  },
  // greta-garbo - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Greta Garbo" (read 19 Dec 2026); quotes from the episode transcripts.
  "greta-garbo": {
    born: "1905",
    died: "1990",
    diedLine: "Died 15 April 1990, aged 84",
    story:
      "The Swedish film star who left Hollywood at 36 and spent fifty years walking New York alone. James remembers spotting her at the Bloomingdale's perfume counter with Connie Girl.",
    timeline: [
      ["1905", "Born Greta Gustafsson on 18 September in Stockholm"],
      ["1925", "Moves to Hollywood"],
      ["1941", "Makes her last film, then lives quietly in New York"],
      ["1980s", "Spotted at the Bloomingdale's perfume counter, as James remembers it"],
      ["1990", "Dies on 15 April in New York, aged 84"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e05", who: "James St. James", time: "00:43:07", context: "James to Connie, on their day at Bloomingdale's", quote: "Don't remember Garbo? Yeah, Garbo was there." },
      { episode: "s02e06", who: "Michael Schmidt", time: "00:38:58", context: "On Eartha Kitt's love of walking the city", quote: "She really liked it. She was very Garbo-esque in that way." },
    ],
  },
  // richard-lewis - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Richard Lewis (comedian)" (read 19 Dec 2026); quotes from the episode transcripts.
  "richard-lewis": {
    born: "1947",
    died: "2024",
    diedLine: "Died 27 February 2024, aged 76",
    story:
      "The comedian of the neurotic 1980s stand-up, and Ann Magnuson's co-star in Anything but Love. Ann says he was at their friend Richard Frank's hospital bed more than anybody.",
    timeline: [
      ["1947", "Born on 29 June in Brooklyn"],
      ["1989", "Anything but Love with Jamie Lee Curtis and Ann Magnuson, to 1992"],
      ["2024", "Dies on 27 February, aged 76"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e10", who: "Ann Magnuson", time: "00:59:58", context: "On Anything but Love", quote: "We laughed so much. And Richard Frank, who played my assistant, he was Juilliard trained. He was a wonderful actor. We became very close, and he died of AIDS, and we all were taking turns at the hospital. And Richard Lewis was there more than anybody sitting there." },
    ],
  },
  // martha-graham - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Martha Graham" (read 19 Dec 2026); quotes from the episode transcripts.
  "martha-graham": {
    born: "1894",
    died: "1991",
    diedLine: "Died 1 April 1991, aged 96",
    story:
      "The mother of modern dance, who danced and taught for seventy years. Michelangelo Signorile covered the luncheon for her at Halston's, and she is on James's fantasy dinner-party list.",
    timeline: [
      ["1894", "Born on 11 May in Pennsylvania"],
      ["1926", "Starts her own dance company in New York"],
      ["1980s", "Guest of honour at a Halston luncheon, as Michelangelo Signorile tells it"],
      ["1991", "Dies on 1 April in New York, aged 96"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e08", who: "Michelangelo Signorile", time: "01:00:02", context: "His column days", quote: "I was covering this, it was a luncheon for Martha Graham at Halston's apartment." },
    ],
  },
  // james-brown - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "James Brown" (read 19 Dec 2026); quotes from the episode transcripts.
  "james-brown": {
    born: "1933",
    died: "2006",
    diedLine: "Died 25 December 2006, aged 73",
    story:
      "The Godfather of Soul. His records were in every downtown DJ's box, from David Azarch to Anita Sarko, and Richard Boch went uptown to Studio 54 to see him play.",
    timeline: [
      ["1933", "Born on 3 May in South Carolina"],
      ["1965", "Papa's Got a Brand New Bag"],
      ["1970s", "Plays Studio 54; Richard Boch goes uptown to see him"],
      ["2006", "Dies on 25 December in Atlanta, aged 73"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s06e03", who: "Johnny Dynell", time: "00:07:21", context: "DJing at the Mudd Club", quote: "Back then, we would play maybe a reggae song followed by James Brown, followed by a disco song, and then Ian Dury and the Blockheads." },
      { episode: "s02e11", who: "Richard Boch", time: "00:44:13", context: "Going up to Studio 54", quote: "Unless there was like one night James Brown played there, I went for that. But basically I stayed downtown." },
    ],
  },
  // robert-rauschenberg - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Robert Rauschenberg" (read 19 Dec 2026); quotes from the episode transcripts.
  "robert-rauschenberg": {
    born: "1925",
    died: "2008",
    diedLine: "Died 12 May 2008, aged 82",
    story:
      "The painter of the Combines, who mixed paint with everyday things. He hung out at One University Place and the Mudd Club, and Nick Egan used his collage style for a Duran Duran cover.",
    timeline: [
      ["1925", "Born on 22 October in Texas"],
      ["1954", "Starts his Combines, to 1964"],
      ["Late 1970s", "At One University Place and the Mudd Club, as Richard Boch remembers it"],
      ["2008", "Dies on 12 May in Florida, aged 82"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s05e04", who: "Nick Egan", time: "00:51:48", context: "Designing Duran Duran's cover", quote: "Wedding pictures tend to be kitsch, and so I used the influence of Robert Rauschenberg, the great American pop artist, to sort of put these colours, these things into making them so art." },
    ],
  },
  // francis-renault - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Francis Renault" (read 19 Dec 2026); quotes from the episode transcripts.
  "francis-renault": {
    born: "1893",
    died: "1955",
    diedLine: "Died 29 May 1955 in New York",
    story:
      "A drag artist with a career of several decades, one of the first to play Carnegie Hall, in one of its smaller rooms. Elyssa Maxx Goodman says he was influenced by Julian Eltinge and got a two-line New York Times obituary.",
    timeline: [
      ["1893", "Born Antonio Auriemma, around 1893"],
      ["1910s", "Starts performing as a female impersonator in vaudeville"],
      ["1955", "Dies on 29 May in New York"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e11", who: "Elyssa Maxx Goodman", time: "00:23:27", context: "Drag history", quote: "Renault was very much influenced by Julian Eltinge. And Francis Renault is a very interesting person because he had a career in drag for several decades. He was one of the first drag artists to perform at Carnegie Hall, not in the main room, but in one of its smaller theaters." },
    ],
  },
  // mae-west - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Mae West" (read 19 Dec 2026); quotes from the episode transcripts.
  "mae-west": {
    born: "1893",
    died: "1980",
    diedLine: "Died 22 November 1980, aged 87",
    story:
      "The actress and playwright of the double entendre. Elyssa Maxx Goodman tells how she started as a male impersonator on Coney Island, borrowed from Bert Savoy and cast Village men in her play The Drag.",
    timeline: [
      ["1893", "Born on 17 August in Brooklyn"],
      ["1900s", "Starts out as a male impersonator on Coney Island, as Elyssa Maxx Goodman tells it"],
      ["1927", "Her play The Drag"],
      ["1933", "She Done Him Wrong"],
      ["1980", "Dies on 22 November in Los Angeles, aged 87"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e11", who: "Elyssa Maxx Goodman", time: "00:43:26", context: "Where Mae West came from", quote: "One of the things she did early in her career was she was a male impersonator. One of the first places she performed was on Coney Island, and she performed with these drag artists in dive bar saloon cabaret situations with a young performer named Jimmy Durante. So these were her people. This is what she knew." },
      { episode: "s04e11", who: "James St. James", time: "00:42:11", context: "James on Bert Savoy", quote: "I think we talked about how Mae West sort of got a lot of it from Bert Savoy, got a lot of who she was and the way she presented herself." },
    ],
  },
  // tomata-du-plenty - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Tomata du Plenty" (read 19 Dec 2026); quotes from the episode transcripts.
  "tomata-du-plenty": {
    born: "1948",
    died: "2000",
    diedLine: "Died 21 August 2000, aged 52",
    story:
      "The singer of the Los Angeles electropunk band the Screamers and founder of Seattle's Ze Whiz Kidz. With Gorilla Rose he got Debbie Harry and Chris Stein to come and see Tish & Snooky, which is how the sisters joined Blondie.",
    timeline: [
      ["1948", "Born David Harrigan on 28 May"],
      ["1970s", "Brings Debbie Harry and Chris Stein to see Tish & Snooky, as the sisters tell it"],
      ["1977", "The Screamers in Los Angeles"],
      ["2000", "Dies on 21 August, aged 52"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // peter-allen - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Peter Allen (musician)" (read 19 Dec 2026); quotes from the episode transcripts.
  "peter-allen": {
    born: "1944",
    died: "1992",
    diedLine: "Died 18 June 1992 in San Diego, aged 48",
    story:
      "The Australian songwriter and showman, Liza Minnelli's first husband. Michael Musto saw him dancing shirtless at the Roxy, though he wouldn't come out on the record.",
    timeline: [
      ["1944", "Born on 10 February in Australia"],
      ["1967", "Marries Liza Minnelli"],
      ["1980s", "Dances shirtless at the Roxy, as Michael Musto remembers it"],
      ["1992", "Dies on 18 June in San Diego, aged 48"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s01e02", who: "Michael Musto", time: "00:25:54", context: "Coming out in the columns", quote: "I would see Peter Allen... He would be at the Roxy dancing around with his shirt off. And then it became like dominoes once the first person came out." },
    ],
  },
  // tom-of-finland - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Tom of Finland" (read 19 Dec 2026); quotes from the episode transcripts.
  "tom-of-finland": {
    born: "1920",
    died: "1991",
    diedLine: "Died 7 November 1991, aged 71",
    story:
      "The Finnish artist whose drawings of leathermen and truckers shaped gay culture. On the show his name stands for the hardcore Chelsea crowd and for the trucker look.",
    timeline: [
      ["1920", "Born Touko Laaksonen on 8 May in Finland"],
      ["1957", "First drawings published in the US as Tom of Finland"],
      ["1991", "Dies on 7 November in Helsinki, aged 71"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s06e05", who: "Nora Burns", time: "00:13:37", context: "On David's looks", quote: "He cosplayed, you know, like a trucker. He was a Tom of Finland." },
    ],
  },
  // derek-jarman - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Derek Jarman" (read 19 Dec 2026); quotes from the episode transcripts.
  "derek-jarman": {
    born: "1942",
    died: "1994",
    diedLine: "Died 19 February 1994, aged 52",
    story:
      "The English painter and film-maker of new queer cinema and the punk film Jubilee, which Jayne County is in.",
    timeline: [
      ["1942", "Born on 31 January in England"],
      ["1978", "Jubilee, with Jayne County"],
      ["1986", "Caravaggio"],
      ["1994", "Dies on 19 February in London, aged 52"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e02", who: "Jayne County", time: "00:51:08", context: "Being in Jubilee", quote: "Derek Jarman. Yeah, Derek Jarman's Jubilee. Very punk rock, a very famous punk rock movie." },
    ],
  },
  // pete-burns - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Pete Burns" (read 19 Dec 2026); quotes from the episode transcripts.
  "pete-burns": {
    born: "1959",
    died: "2016",
    diedLine: "Died 23 October 2016, aged 57",
    story:
      "The Liverpool singer of Dead or Alive. As a teenager he sat in the front row whenever Jayne County played Liverpool, and James met him at the Party Monster premiere party.",
    timeline: [
      ["1959", "Born on 5 August in England"],
      ["1970s", "In the front row whenever Jayne County plays Liverpool, as she tells it"],
      ["1980", "Forms Dead or Alive"],
      ["1985", "You Spin Me Round (Like a Record)"],
      ["2016", "Dies on 23 October in London, aged 57"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e02", who: "Jayne County", time: "00:53:20", context: "Her fans in Liverpool", quote: "In Liverpool, there was a bunch of teenagers. Pete Burns was a big fan. And he hung out. And he sat on the front row. Every time I played Liverpool, Pete Burns came to see me. And Holly Johnson too." },
    ],
  },
  // re-gine - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Regine" (read 19 Dec 2026); Wikipedia "Régine (singer)"; quotes from the episode transcripts.
  "re-gine": {
    born: "1929",
    died: "2022",
    diedLine: "Died 1 May 2022 in Paris, aged 92",
    story:
      "The queen of the night, with clubs from Paris to Rio and Régine's in New York. Nikki Haskell says their friendship was on and off, more on than off.",
    timeline: [
      ["1929", "Born Regina Zylberberg on 26 December in Belgium"],
      ["1950s", "Runs her first clubs in Paris"],
      ["1976", "Opens Régine's in New York"],
      ["2022", "Dies on 1 May in Paris, aged 92"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e04", who: "Nikki Haskell", time: "00:45:32", context: "Nikki on Régine", quote: "I had sort of a strange relationship with Regine. When she first opened, I was there every night. I used to go to Paris all the time. Jimmy'z was one of my favorite in Monte Carlo. I mean, that's one of the great discotheques of all times." },
      { episode: "s02e04", who: "James St. James", time: "00:44:48", context: "James's first job", quote: "My first job as a student, out of school, was working in Régine's in London." },
    ],
  },
  // john-f-kennedy-jr - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "John F. Kennedy Jr." (read 19 Dec 2026); quotes from the episode transcripts.
  "john-f-kennedy-jr": {
    born: "1960",
    died: "1999",
    diedLine: "Died 16 July 1999 in a plane crash off Martha's Vineyard, aged 38",
    story:
      "The son of President Kennedy and Jacqueline Kennedy Onassis, a lawyer who started the magazine George. On the show he turns up at Squeezebox, at the Palladium and at Patricia Field's shop.",
    timeline: [
      ["1960", "Born on 25 November in Washington"],
      ["1990s", "Comes to Squeezebox one night, as Miss Guy and Michael Schmidt remember it"],
      ["1995", "Starts George magazine"],
      ["1999", "Dies on 16 July in a plane crash, aged 38"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e06", who: "Michael Schmidt", time: "00:57:36", context: "Squeezebox", quote: "One night I was standing there and I'd turn around, I'd bump into this guy. I look up and I say, excuse me, and it was John Kennedy Jr. You would just turn around and there would be like, oh, there's Veruschka." },
      { episode: "s03e10", who: "Miss Guy", time: "00:40:53", context: "Squeezebox", quote: "Crazy celebrities started coming, like Mick Jagger. Well, he only came once. But Veruschka came. JFK Jr. came one night." },
    ],
  },
  // phil-donahue - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Phil Donahue" (read 19 Dec 2026); quotes from the episode transcripts.
  "phil-donahue": {
    born: "1935",
    died: "2024",
    diedLine: "Died 18 August 2024, aged 88",
    story:
      "The talk-show host who gave the studio audience the microphone. The Club Kids did his show, and James says he refused to speak to them afterwards.",
    timeline: [
      ["1935", "Born on 21 December in Cleveland"],
      ["1967", "The Phil Donahue Show starts"],
      ["1990s", "The Club Kids on Donahue, with Jenny Talia and Michael Alig"],
      ["2024", "Dies on 18 August, aged 88"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e07", who: "James St. James", time: "00:11:26", context: "The Club Kids on Donahue", quote: "One of the highlights of the Phil Donahue show, when the audience started turning against us, was when Phil said to you, Jenny, are you drug free? And Michael said, yes, all of Jenny's drugs are for free. And the audience started booing. And from that moment on, we lost everybody." },
      { episode: "s02e07", who: "James St. James", time: "00:11:57", context: "After the show", quote: "The director came backstage afterwards and said it was the first time in the 30-year history of Phil Donahue that he did not go backstage and thank everybody for coming. He hated us that much." },
    ],
  },
  // allen-ginsberg - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Allen Ginsberg" (read 19 Dec 2026); quotes from the episode transcripts.
  "allen-ginsberg": {
    born: "1926",
    died: "1997",
    diedLine: "Died 5 April 1997, aged 70",
    story:
      "The Beat poet of Howl. He came to the Mudd Club to see William Burroughs read, and several other times, as Richard Boch remembers it.",
    timeline: [
      ["1926", "Born on 3 June in New Jersey"],
      ["1956", "Howl"],
      ["Late 1970s", "At the Mudd Club for Burroughs's reading, with Peter Orlovsky"],
      ["1997", "Dies on 5 April in New York, aged 70"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e11", who: "Richard Boch", time: "00:31:03", context: "Readings at the Mudd Club", quote: "William Burroughs did a reading at the Mudd Club and Ginsberg and Peter Orlovsky, his boyfriend, were there to see that. And Allen had come to the Mudd Club several other times, as did Gregory Corso, one of the other beats." },
    ],
  },
  // nancy-mitford - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Nancy Mitford" (read 19 Dec 2026); quotes from the episode transcripts.
  "nancy-mitford": {
    born: "1904",
    died: "1973",
    diedLine: "Died 30 June 1973, aged 68",
    story:
      "The novelist of The Pursuit of Love and Love in a Cold Climate, eldest of the six Mitford sisters and Daphne Guinness's great-aunt.",
    timeline: [
      ["1904", "Born on 28 November in London"],
      ["1945", "The Pursuit of Love"],
      ["1949", "Love in a Cold Climate"],
      ["1973", "Dies on 30 June in Versailles, aged 68"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e01", who: "Daphne Guinness", time: "00:24:10", context: "Her great-aunt", quote: "She was an extraordinary woman. Nancy died in, I think, 1973, so I probably only met her as a very tiny person." },
    ],
  },
  // jerry-zipkin - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Jerry Zipkin" (read 19 Dec 2026); quotes from the episode transcripts.
  "jerry-zipkin": {
    born: "1914",
    died: "1995",
    diedLine: "Died 8 June 1995, aged 80",
    story:
      "The society walker who escorted Nancy Reagan and Betsy Bloomingdale to the balls. Daphne Guinness thinks he got her onto the Best Dressed list.",
    timeline: [
      ["1914", "Born on 18 December in New York"],
      ["1980s", "Nancy Reagan's walker"],
      ["1995", "Dies on 8 June, aged 80"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e01", who: "James St. James", time: "00:33:29", context: "Daphne names him", quote: "Oh my god, Jerry Zipkin, I have not heard that name in twenty five years." },
      { episode: "s04e01", who: "James St. James", time: "00:33:49", context: "What a walker was", quote: "Jerry Zipkin was Nancy Reagan's great walker, if I recall, and Betsy Bloomingdale's. A lot of times, women of a certain age, their husbands did not want to go to these fancy balls. So it was safe to call someone like Jerry Zipkin." },
    ],
  },
  // eileen-ford - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Eileen Ford" (read 19 Dec 2026); quotes from the episode transcripts.
  "eileen-ford": {
    born: "1922",
    died: "2014",
    diedLine: "Died 9 July 2014, aged 92",
    story:
      "The founder, with her husband Jerry, of Ford Models. She saw Bebe Buell's pictures and brought her to New York.",
    timeline: [
      ["1922", "Born on 25 March in New York"],
      ["1946", "Starts Ford Models with Jerry Ford"],
      ["1970s", "Brings Bebe Buell to New York, as Bebe tells it"],
      ["2014", "Dies on 9 July, aged 92"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e03", who: "Bebe Buell", time: "00:09:54", context: "Coming to New York", quote: "I got to New York because Eileen responded to the photographs and she wanted to meet me immediately." },
    ],
  },
  // gene-malin - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Gene Malin" (read 19 Dec 2026); quotes from the episode transcripts.
  "gene-malin": {
    born: "1908",
    died: "1933",
    diedLine: "Died 10 August 1933, aged 25",
    story:
      "One of the kings of the pansy craze, among the first openly gay performers of the speakeasy years. Elyssa Maxx Goodman tells how he went from drag to a tuxedo and was brought uptown.",
    timeline: [
      ["1908", "Born on 30 June in New York"],
      ["1930", "King of the pansy craze in the speakeasies"],
      ["1933", "Dies on 10 August, aged 25"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e11", who: "Elyssa Maxx Goodman", time: "00:25:14", context: "The pansy craze", quote: "The pansy craze was born in queer spaces and then was carried uptown, to the high society mainstream straight spaces. And one of the kings of the pansy craze was a performer named Gene Malin. And Gene had actually started doing drag, but then transitioned into what became known as pansy performance." },
    ],
  },
  // prince - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Prince (musician)" (read 19 Dec 2026); quotes from the episode transcripts.
  "prince": {
    born: "1958",
    died: "2016",
    diedLine: "Died 21 April 2016, aged 57",
    story:
      "The singer, songwriter and guitarist from Minneapolis. A regular at Nell's, he performed at Peter Gatien's clubs and came to the World the night Screamin' Rachael sang there.",
    timeline: [
      ["1958", "Born on 7 June in Minneapolis"],
      ["1984", "Purple Rain"],
      ["1980s", "A regular at Nell's, as James tells it; he plays there once"],
      ["2016", "Dies on 21 April in Minnesota, aged 57"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s01e04", who: "James St. James", time: "00:55:42", context: "Who performed at Peter's clubs", quote: "Prince performed, Red Hot Chili Peppers..." },
    ],
  },
  // gloria-vanderbilt - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Gloria Vanderbilt" (read 19 Dec 2026); quotes from the episode transcripts.
  "gloria-vanderbilt": {
    born: "1924",
    died: "2019",
    diedLine: "Died 17 June 2019, aged 95",
    story:
      "The heiress, artist and designer of the jeans. Joey Arias sold her stretch jeans at Fiorucci, and months later came her own.",
    timeline: [
      ["1924", "Born on 20 February in New York"],
      ["1934", "The custody trial over her"],
      ["1970s", "Joey Arias sells her stretch jeans at Fiorucci, as he tells it"],
      ["1976", "Her own designer jeans"],
      ["2019", "Dies on 17 June in New York, aged 95"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s01e10", who: "Joey Arias", time: "00:12:10", context: "Working at Fiorucci", quote: "And also Gloria Vanderbilt. I showed her the stretch jeans that were brand new. And she was like, oh, stretch jeans? So I sold her 15 pairs of them. But six months later, Gloria Vanderbilt in her new stretch jeans." },
    ],
  },
  // elvis-presley - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Elvis Presley" (read 19 Dec 2026); quotes from the episode transcripts.
  "elvis-presley": {
    born: "1935",
    died: "1977",
    diedLine: "Died 16 August 1977, aged 42",
    story:
      "The King of Rock and Roll. Joey Arias and Klaus Nomi bonded over him and Maria Callas the day they met.",
    timeline: [
      ["1935", "Born on 8 January in Mississippi"],
      ["1956", "Heartbreak Hotel"],
      ["1977", "Dies on 16 August in Memphis, aged 42"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s01e10", who: "Joey Arias", time: "00:17:52", context: "Meeting Klaus Nomi", quote: "He was talking about opera and what he was doing. I love Maria Callas and Elvis Presley. And it was that day that we literally bonded and never stopped talking." },
    ],
  },
  // burgess-meredith - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Burgess Meredith" (read 19 Dec 2026); quotes from the episode transcripts.
  "burgess-meredith": {
    born: "1907",
    died: "1997",
    diedLine: "Died 9 September 1997, aged 89",
    story:
      "The actor who was the Penguin on Batman and Mickey in Rocky. In the late 1960s he threw a party that wanted freaks to entertain the guests, and Jayne County went.",
    timeline: [
      ["1907", "Born on 16 November in Cleveland"],
      ["1966", "The Penguin on Batman"],
      ["Late 1960s", "Jayne County and friends go to his party, as she tells it"],
      ["1976", "Mickey in Rocky"],
      ["1997", "Dies on 9 September in California, aged 89"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e02", who: "Jayne County", time: "00:02:42", context: "James asks about the party", quote: "We heard about this party that Burgess Meredith threw. They knew we were coming. Basically, they wanted a bunch of freaks to come and entertain them. So we were the freaks and we accepted that." },
    ],
  },
  // mick-ronson - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Mick Ronson" (read 19 Dec 2026); quotes from the episode transcripts.
  "mick-ronson": {
    born: "1946",
    died: "1993",
    diedLine: "Died 29 April 1993, aged 46",
    story:
      "David Bowie's guitarist in the Spiders from Mars, and a producer. He was meant to produce Jayne County in London, and his wife Suzi Ronson styled Bowie, as Bebe Buell points out.",
    timeline: [
      ["1946", "Born on 26 May in Hull"],
      ["1972", "The Spiders from Mars with David Bowie"],
      ["1970s", "Set to produce Jayne County in London after Wayne at the Trucks; it is called off"],
      ["1993", "Dies on 29 April in London, aged 46"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e03", who: "Bebe Buell", time: "00:25:15", context: "Who made Bowie's look", quote: "There's a lot of people that get overlooked when it comes to his look, like Suzi Ronson, for instance, who was Mick Ronson's wife, but she was also his stylist." },
    ],
  },
  // ferdinand-marcos - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Ferdinand Marcos" (read 19 Dec 2026); quotes from the episode transcripts.
  "ferdinand-marcos": {
    born: "1917",
    died: "1989",
    diedLine: "Died 28 September 1989, aged 72",
    story:
      "The president of the Philippines from 1965 to 1986, who ruled under martial law. Nikki Haskell, who became close to his wife Imelda, says he asked why she only ever wanted to interview Imelda.",
    timeline: [
      ["1917", "Born on 11 September in the Philippines"],
      ["1965", "Becomes president of the Philippines"],
      ["1972", "Martial law, to 1981"],
      ["1986", "Leaves the country after the People Power revolution"],
      ["1989", "Dies on 28 September in Honolulu, aged 72"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // margaux-hemingway - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Margaux Hemingway" (read 19 Dec 2026); quotes from the episode transcripts.
  "margaux-hemingway": {
    born: "1954",
    died: "1996",
    diedLine: "Died 1 July 1996, aged 42",
    story:
      "The supermodel and actress, granddaughter of Ernest Hemingway. She was at Studio 54's opening night, at the Hurrah party and at Nikki Haskell's Stringfellows birthday.",
    timeline: [
      ["1954", "Born on 16 February in Portland, Oregon"],
      ["1975", "The first million-dollar model contract, for Fabergé's Babe"],
      ["1977", "At Studio 54's opening night, as Nikki Haskell remembers it"],
      ["1996", "Dies on 1 July in Santa Monica, aged 42"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e04", who: "Nikki Haskell", time: "00:14:48", context: "Studio 54's opening night", quote: "And Margaux Hemingway and maybe another hundred people. And I was there when they dropped the first record." },
    ],
  },
  // swifty-lazar - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Irving Paul Lazar" (read 19 Dec 2026); quotes from the episode transcripts.
  "swifty-lazar": {
    born: "1907",
    died: "1993",
    diedLine: "Died 30 December 1993, aged 86",
    story:
      "The Hollywood agent and dealmaker whose Oscar parties were the place to be. Nikki Haskell went with Allan Carr, and Larry Tee jokes that Los Angeles needs a new Swifty Lazar: him.",
    timeline: [
      ["1907", "Born Samuel Lazar on 28 March in New York"],
      ["1960s", "His Oscar-night parties start"],
      ["1993", "Dies on 30 December in Beverly Hills, aged 86"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e04", who: "Nikki Haskell", time: "00:42:48", context: "On Allan Carr", quote: "I miss him to death. And I used to go with him to Swifty's party. I'm not saying I went to every party with him, but I went to a lot of them." },
      { episode: "s03e08", who: "Larry Tee", time: "00:01:26", context: "Larry on living in Los Angeles", quote: "Swifty Lazar passed away, and I just thought there must be an opening for a Swifty Lazar in Los Angeles. Me, I am the one. Me." },
    ],
  },
  // larry-kramer - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Larry Kramer" (read 19 Dec 2026); quotes from the episode transcripts.
  "larry-kramer": {
    born: "1935",
    died: "2020",
    diedLine: "Died 27 May 2020, aged 84",
    story:
      "The playwright of The Normal Heart, who started Gay Men's Health Crisis and ACT UP. Michelangelo Signorile says even Larry wouldn't go on the record for one of his outing stories.",
    timeline: [
      ["1935", "Born on 25 June in Connecticut"],
      ["1982", "Starts Gay Men's Health Crisis with friends"],
      ["1985", "The Normal Heart"],
      ["1987", "Starts ACT UP"],
      ["2020", "Dies on 27 May in New York, aged 84"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // natalie-schafer - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Natalie Schafer" (read 19 Dec 2026); quotes from the episode transcripts.
  "natalie-schafer": {
    born: "1900",
    died: "1991",
    diedLine: "Died 10 April 1991, aged 90",
    story:
      "The actress who played Lovey Howell on Gilligan's Island. As James tells it, everyone at a Halston luncheon lost it when she rang the doorbell.",
    timeline: [
      ["1900", "Born on 5 November in New Jersey"],
      ["1964", "Lovey Howell on Gilligan's Island, to 1967"],
      ["1980s", "Rings the doorbell at Halston's luncheon, as James tells it"],
      ["1991", "Dies on 10 April in Los Angeles, aged 90"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e08", who: "James St. James", time: "01:00:07", context: "The Halston luncheon", quote: "That fabulous white apartment. The doorbell rings, and it's Natalie Schafer, who played Lovey Howell on Gilligan's Island. And Bianca and Liza and Andy lose their shit because Lovey Howell has joined them." },
    ],
  },
  // sid-vicious - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Sid Vicious" (read 19 Dec 2026); quotes from the episode transcripts.
  "sid-vicious": {
    born: "1957",
    died: "1979",
    diedLine: "Died 2 February 1979, aged 21",
    story:
      "The second bassist of the Sex Pistols, who died in New York at 21. Man Parrish says Sid showed him chords in the hotel, and he ended up wherever Iggy Pop and Mick Jagger did.",
    timeline: [
      ["1957", "Born on 10 May in London"],
      ["1977", "Joins the Sex Pistols"],
      ["1978", "Moves to New York with Nancy Spungen"],
      ["1979", "Dies on 2 February in New York, aged 21"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // marianne-faithfull - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Marianne Faithfull" (read 19 Dec 2026); quotes from the episode transcripts.
  "marianne-faithfull": {
    born: "1946",
    died: "2025",
    diedLine: "Died 30 January 2025, aged 78",
    story:
      "The singer of As Tears Go By and Broken English. Her Mudd Club night after Broken English drew crowds from nine; as James and Richard Boch tell it, she didn't last the set.",
    timeline: [
      ["1946", "Born on 29 December in London"],
      ["1964", "As Tears Go By"],
      ["1979", "Broken English; her Mudd Club night"],
      ["2025", "Dies on 30 January in London, aged 78"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s06e03", who: "Johnny Dynell", time: "00:30:07", context: "The Mudd Club crowd", quote: "Mudd Club was kind of dark, a little bit scary. You know, Marianne Faithfull, Nico." },
      { episode: "s04e03", who: "James St. James", time: "00:03:36", context: "James to Bebe Buell", quote: "There were other women of the time like Anita Pallenberg, Marianne Faithfull, Jerry Hall, Pattie Boyd, that maybe you fit in more with." },
    ],
  },
  // kenneth-anger - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Kenneth Anger" (read 19 Dec 2026); quotes from the episode transcripts.
  "kenneth-anger": {
    born: "1927",
    died: "2023",
    diedLine: "Died 11 May 2023, aged 96",
    story:
      "The underground film-maker of Scorpio Rising and Hollywood Babylon. He gave a film show at the Mudd Club, and at the Pyramid he wanted the dance floor silenced for Scorpio Rising, as Trey Speegle tells it.",
    timeline: [
      ["1927", "Born on 3 February in California"],
      ["1963", "Scorpio Rising"],
      ["1980s", "Shows Scorpio Rising at Straight to Hell Night at the Pyramid"],
      ["2023", "Dies on 11 May, aged 96"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e07", who: "Trey Speegle", time: "00:20:31", context: "Straight to Hell Night at the Pyramid", quote: "So Kenneth Anger brought Scorpio Rising. He wanted to show Scorpio Rising, which is 45 minutes. So he wanted to turn the music off on the dance floor and show a movie for 45 minutes. And I was like, it's not my club, but we kind of can't do that. So I think we compromised and we showed the movie." },
      { episode: "s02e11", who: "Richard Boch", time: "00:55:51", context: "The Mudd Club", quote: "We had William Burroughs there, we had Kenneth Anger do a film presentation there. We had serious people. We had artists that I studied when I was in school." },
    ],
  },
  // kansai-yamamoto - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Kansai Yamamoto"; quotes from the episode transcripts.
  "kansai-yamamoto": {
    born: "1944",
    died: "2020",
    diedLine: "Died 21 July 2020 in Tokyo, aged 76",
    story:
      "The Japanese designer who dressed David Bowie as Ziggy Stardust. Man Parrish's dancers wore his graffiti jackets, and Man wore his corduroy jumpsuit.",
    timeline: [
      ["1944", "Born on 8 February in Yokohama"],
      ["1971", "His first show in London"],
      ["1973", "Costumes for David Bowie's Ziggy Stardust tour"],
      ["1980s", "Man Parrish's dancers wear his graffiti jackets"],
      ["2020", "Dies on 21 July in Tokyo, aged 76"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s03e04", who: "Man Parrish", time: "00:49:41", context: "Watching his old video", quote: "I had a Kansai Yamamoto jumpsuit, which is thick corduroy. We were into Star Wars and Dark Crystal." },
    ],
  },
  // farrah-fawcett - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Farrah Fawcett"; quotes from the episode transcripts.
  "farrah-fawcett": {
    born: "1947",
    died: "2009",
    diedLine: "Died 25 June 2009 in Santa Monica, aged 62",
    story:
      "The star of Charlie's Angels and its poster. Steve Rubell brought her to Area, and Lil' Kenny says she signed his bootleg Charlie's Angels T-shirts in the back of Pat Field's store.",
    timeline: [
      ["1947", "Born on 2 February in Texas"],
      ["1976", "Charlie's Angels and the red swimsuit poster"],
      ["1980s", "At Area with Steve Rubell, as Eric Goode tells it"],
      ["2009", "Dies on 25 June in Santa Monica, aged 62"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s06e10", who: "Kenneth Hash aka Lil' Kenny", time: "00:17:00", context: "Working at Patricia Field's", quote: "One day, Farrah Fawcett came into Pat's store and I had bootleg T-shirts, little tiny T-shirts from Charlie's Angels, and she told me that I own the rights to that and I'm not getting paid. So I gave her a Sharpie. And she went into the hair salon in the back and signed all the T-shirts, and we went through two dozen T-shirts in this store." },
      { episode: "s03e06", who: "Eric Goode", time: "00:22:05", context: "Steve Rubell at Area", quote: "I felt like Steve Rubell was my head of PR, because he brought everyone down to Area: Farrah Fawcett and Andy Warhol and Ryan O'Neal." },
    ],
  },
  // francesco-scavullo - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Francesco Scavullo"; quotes from the episode transcripts.
  "francesco-scavullo": {
    born: "1921",
    died: "2004",
    diedLine: "Died 6 January 2004 in New York, aged 82",
    story:
      "The fashion photographer of decades of Cosmopolitan covers. Lauren Ezersky's first Behind the Velvet Ropes interview was with him, and Mickey Boardman applied to intern at his studio.",
    timeline: [
      ["1921", "Born on 16 January in Staten Island"],
      ["1965", "Starts shooting the Cosmopolitan covers"],
      ["1990s", "Lauren Ezersky's first Behind the Velvet Ropes interview"],
      ["2004", "Dies on 6 January in New York, aged 82"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // marcel-duchamp - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Marcel Duchamp" (read 19 Dec 2026); quotes from the episode transcripts.
  "marcel-duchamp": {
    born: "1887",
    died: "1968",
    diedLine: "Died 2 October 1968, aged 81",
    story:
      "The artist of the readymades, who spent his last 25 years in New York. His Rrose Sélavy pictures with Man Ray inspired Christopher Makos's pictures of Andy Warhol in drag.",
    timeline: [
      ["1887", "Born on 28 July in France"],
      ["1917", "Fountain"],
      ["1921", "Rrose Sélavy, photographed by Man Ray"],
      ["1968", "Dies on 2 October in France, aged 81"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s05e06", who: "Christopher Makos", time: "00:30:36", context: "His Altered Image pictures of Andy", quote: "They're based on the collaboration of Marcel Duchamp and Man Ray from 1921, which was called Rrose Sélavy. There's nothing more surreal than a drag queen." },
    ],
  },
  // george-michael - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "George Michael" (read 19 Dec 2026); quotes from the episode transcripts.
  "george-michael": {
    born: "1963",
    died: "2016",
    diedLine: "Died 25 December 2016, aged 53",
    story:
      "The singer of Wham! and Faith. Larry Tee saw him in the Limelight chapel, and Richie Rich turned down three days on his Too Funky video to keep his salon job.",
    timeline: [
      ["1963", "Born on 25 June in London"],
      ["1987", "Faith"],
      ["1992", "Too Funky; Richie Rich turns down the video shoot, as he tells it"],
      ["2016", "Dies on 25 December in England, aged 53"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // deborah-cavendish-duchess-of-devonshire - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Deborah Cavendish, Duchess of Devonshire" (read 19 Dec 2026); quotes from the episode transcripts.
  "deborah-cavendish-duchess-of-devonshire": {
    born: "1920",
    died: "2014",
    diedLine: "Died 24 September 2014, aged 94",
    first: "Debo",
    story:
      "The youngest of the six Mitford sisters, Duchess of Devonshire and mistress of Chatsworth, and Daphne Guinness's great-aunt Debo.",
    timeline: [
      ["1920", "Born on 31 March in England"],
      ["1950", "Becomes Duchess of Devonshire; later opens Chatsworth to the public"],
      ["2014", "Dies on 24 September, aged 94"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e01", who: "James St. James", time: "00:23:58", context: "James to Daphne", quote: "Did you know your other aunt, Debo, the Duchess of Devonshire? And you went to Chatsworth and fed the chickens? Because she's an extraordinary woman." },
    ],
  },
  // jessica-mitford - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Jessica Mitford" (read 19 Dec 2026); quotes from the episode transcripts.
  "jessica-mitford": {
    born: "1917",
    died: "1996",
    diedLine: "Died 23 July 1996, aged 78",
    first: "Decca",
    story:
      "The Mitford sister who became a communist and moved to America, author of Hons and Rebels and The American Way of Death. Daphne Guinness met her aunt Decca once.",
    timeline: [
      ["1917", "Born on 11 September in England"],
      ["1960", "Hons and Rebels"],
      ["1963", "The American Way of Death"],
      ["1996", "Dies on 23 July in California, aged 78"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e01", who: "James St. James", time: "00:29:31", context: "The Mitford sisters", quote: "There was Diana who was fascist, Jessica who became communist, Debo, who was the duchess, Nancy the writer, Pamela, the sort of homebody, and then Unity." },
    ],
  },
  // walter-guinness-1st-baron-moyne - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Walter Guinness, 1st Baron Moyne" (read 19 Dec 2026); quotes from the episode transcripts.
  "walter-guinness-1st-baron-moyne": {
    born: "1880",
    died: "1944",
    diedLine: "Killed on 6 November 1944 in Cairo, aged 64",
    first: "Lord Moyne",
    story:
      "The British politician and businessman, Daphne Guinness's great-grandfather. He was the British minister in the Middle East when he was killed in Cairo in 1944.",
    timeline: [
      ["1880", "Born on 29 March in Dublin"],
      ["1932", "Becomes Lord Moyne"],
      ["1944", "Killed on 6 November in Cairo, aged 64"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // anna-piaggi - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Anna Piaggi" (read 19 Dec 2026); quotes from the episode transcripts.
  "anna-piaggi": {
    born: "1931",
    died: "2012",
    diedLine: "Died 7 August 2012, aged 81",
    story:
      "The Italian fashion writer of the blue hair and the hats, one of the great characters Lauren Ezersky misses and James always looked up to.",
    timeline: [
      ["1931", "Born on 22 March in Milan"],
      ["1988", "Her Doppie Pagine pages in Vogue Italia start"],
      ["2012", "Dies on 7 August in Milan, aged 81"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e01", who: "James St. James", time: "00:45:39", context: "Fashion independents", quote: "There's so many fashion independents out there. We've lost Anna Piaggi, who was someone that I always used to love. And Isabella Blow, so many people like that." },
      { episode: "s04e06", who: "Lauren Ezersky", time: "00:11:50", context: "James asks where the characters are", quote: "Oh, Anna Piaggi. Oh, gosh, I miss it." },
    ],
  },
  // levon-helm - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Levon Helm" (read 19 Dec 2026); quotes from the episode transcripts.
  "levon-helm": {
    born: "1940",
    died: "2012",
    diedLine: "Died 19 April 2012, aged 71",
    story:
      "The drummer and one of the singers of The Band. Bebe Buell says that when she was stranded at the Riot House in Los Angeles in 1974, it was Levon Helm who paid for her room.",
    timeline: [
      ["1940", "Born on 26 May in Arkansas"],
      ["1968", "Music from Big Pink with The Band"],
      ["1974", "Pays for Bebe Buell's room at the Riot House, as she tells it"],
      ["2012", "Dies on 19 April in New York, aged 71"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e03", who: "Bebe Buell", time: "00:52:09", context: "Stranded at the Riot House in 1974", quote: "No, Levon Helm paid for my room." },
    ],
  },
  // annie-hindle - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Annie Hindle" (read 19 Dec 2026); quotes from the episode transcripts.
  "annie-hindle": {
    born: "1840s",
    died: "1904",
    diedLine: "Died 1904",
    story:
      "One of the first male impersonators on the American stage. She came to New York from England in 1868 and played in solo acts and minstrel shows until 1886. Elyssa Maxx Goodman names her with Ella Wesner as the drag kings of the 19th century.",
    timeline: [
      ["1840s", "Born in England"],
      ["1868", "Arrives in New York and goes on stage as a male impersonator"],
      ["1886", "Leaves the stage"],
      ["1904", "Dies"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // william-dorsey-swann - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "William Dorsey Swann" (read 19 Dec 2026); quotes from the episode transcripts.
  "william-dorsey-swann": {
    born: "1860",
    died: "1925",
    diedLine: "Died around 23 December 1925, aged 65",
    story:
      "Born into slavery in Maryland, he threw drag balls in his Washington houses in the 1880s and 1890s and called himself the queen of drag, the first person known to do so. The police raided his balls again and again.",
    timeline: [
      ["1860", "Born on 4 November in Maryland"],
      ["1880s", "Throws drag balls in Washington"],
      ["1888", "Arrested at one of his balls; he stands up to the police"],
      ["1925", "Dies around 23 December, aged 65"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // lillyn-brown - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Lillyn Brown" (read 19 Dec 2026); quotes from the episode transcripts.
  "lillyn-brown": {
    born: "1885",
    died: "1969",
    diedLine: "Died 8 June 1969, aged 84",
    story:
      "A blues singer and male impersonator with a career of some 70 years. She started as a child in minstrel shows and then toured with her husband as Brown and DeMont, in top hats and tails, as Elyssa Maxx Goodman tells it.",
    timeline: [
      ["1885", "Born Lillian Thomas on 24 April"],
      ["1908", "Says she is the first to sing the blues on stage"],
      ["1910s", "Brown and DeMont, with her husband William DeMont Evans"],
      ["1969", "Dies on 8 June, aged 84"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e11", who: "Elyssa Maxx Goodman", time: "00:56:21", context: "How Lillyn Brown started", quote: "So she started in minstrelsy. She was known as I think the world's youngest interlocutor with the Queen City Minstrels when she was very, very young. She was then able to transition out of that, but her performance was with her husband, William DeMont Evans, and they were known as Brown and DeMont." },
    ],
  },
  // issey-miyake - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); obituaries Aug 2022; quotes from the episode transcripts.
  "issey-miyake": {
    born: "1938",
    died: "2022",
    diedLine: "Died 5 August 2022 in Tokyo, aged 84",
    story:
      "The Japanese designer of pleated clothes and Pleats Please. Nell Campbell bought his clothes at the sales, and on the show his suits are part of how a fashionable New Yorker dressed in the 1980s.",
    timeline: [
      ["1938", "Born on 22 April in Hiroshima"],
      ["1971", "Starts his own label"],
      ["1993", "Pleats Please"],
      ["2022", "Dies on 5 August in Tokyo, aged 84"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // afrika-bambaataa - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); NPR obituary 10 Apr 2026; quotes from the episode transcripts.
  "afrika-bambaataa": {
    born: "1957",
    died: "2026",
    diedLine: "Died 9 April 2026",
    story:
      "The DJ from the South Bronx behind Planet Rock and the Universal Zulu Nation. Nick Egan remembers that Manhattan didn't know his name yet, and Christina Visca went to the Roxy when he played there.",
    timeline: [
      ["1957", "Born in New York"],
      ["1973", "Starts the Universal Zulu Nation in the Bronx"],
      ["1982", "Planet Rock"],
      ["1980s", "Plays the Roxy"],
      ["2026", "Dies on 9 April"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // jay-b-ross - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Reel Chicago tribute, 6 Mar 2018; quotes from the episode transcripts.
  "jay-b-ross": {
    born: "",
    died: "2018",
    diedLine: "Died 1 March 2018",
    first: "Jay",
    story:
      "The Chicago entertainment lawyer for James Brown, Ray Charles and Muddy Waters. He was Screamin' Rachael's first manager and sent her to sing Fantasy.",
    timeline: [
      ["1969", "Starts his law firm in Chicago"],
      ["1984", "Manages Screamin' Rachael when she sings Fantasy"],
      ["2018", "Dies on 1 March"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s05e09", who: "Screamin' Rachael Cain", time: "00:15:50", context: "Her first manager", quote: "For that, my manager was J.B. Ross, who was the attorney for James Brown." },
    ],
  },
  // phyllis-diller - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); obituaries Aug 2012; quotes from the episode transcripts.
  "phyllis-diller": {
    born: "1917",
    died: "2012",
    diedLine: "Died 20 August 2012 in Los Angeles, aged 95",
    story:
      "The stand-up comedian with the wild hair and the cackle. She was one of Lil' Kenny's childhood icons, and he says his own look was more Phyllis Diller than futuristic.",
    timeline: [
      ["1917", "Born on 17 July in Ohio"],
      ["1955", "First stand-up shows in San Francisco"],
      ["1960s", "On television and in films with Bob Hope"],
      ["2012", "Dies on 20 August in Los Angeles, aged 95"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // doris-day - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Doris Day" (read 19 Dec 2026); quotes from the episode transcripts.
  "doris-day": {
    born: "1922",
    died: "2019",
    diedLine: "Died 13 May 2019 in California, aged 97",
    story:
      "The singer and Hollywood star of the 1950s. Rudolf compared Dianne Brill to her, and Miss Guy's first lip sync at Boy Bar was her Hooray for Hollywood.",
    timeline: [
      ["1922", "Born on 3 April in Cincinnati"],
      ["1945", "Sentimental Journey"],
      ["1956", "Que Sera, Sera"],
      ["1959", "Pillow Talk"],
      ["2019", "Dies on 13 May in California, aged 97"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // dolly-parton - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Dolly Parton" (read 19 Dec 2026); obituaries 25 Aug 2026; quotes from the episode transcripts.
  "dolly-parton": {
    born: "1946",
    died: "2026",
    diedLine: "Died August 2026, aged 80",
    story:
      "The Queen of Country. She came to Dianne Brill's New Millionaires Club party, and someone told Michael Schmidt she came through Squeezebox one night.",
    timeline: [
      ["1946", "Born on 19 January in Tennessee"],
      ["1974", "Jolene and I Will Always Love You"],
      ["1980", "9 to 5"],
      ["1980s", "At Dianne Brill's New Millionaires Club party"],
      ["2026", "Dies in August, aged 80"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s01e01", who: "Dianne Brill", time: "00:39:26", context: "The New Millionaires Club party", quote: "Oh my God. That was so incredible. I mean, Dolly Parton was there." },
      { episode: "s02e06", who: "Michael Schmidt", time: "00:57:56", context: "At Squeezebox?", quote: "You know, somebody told me Dolly Parton came through there one night. I don't believe it because I never saw it." },
    ],
  },
  // anne-heche - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Anne Heche" (read 19 Dec 2026); quotes from the episode transcripts.
  "anne-heche": {
    born: "1969",
    died: "2022",
    diedLine: "Died 11 August 2022 in Los Angeles, aged 53",
    story:
      "The actor in Donnie Brasco, Volcano and Six Days, Seven Nights. Michael Musto remembers how the press called her and Ellen DeGeneres good friends.",
    timeline: [
      ["1969", "Born on 25 May in Ohio"],
      ["1997", "Comes to a premiere hand in hand with Ellen DeGeneres"],
      ["1998", "Six Days, Seven Nights"],
      ["2022", "Dies on 11 August after a car crash, aged 53"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s01e02", who: "Michael Musto", time: "00:24:14", context: "Coming out in the press", quote: "Remember Ellen DeGeneres and Anne [Heche], they showed up hand in hand at a premiere and the media just wrote, oh, good friends, Ellen and Anne." },
    ],
  },
  // raquel-welch - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Raquel Welch" (read 19 Dec 2026); quotes from the episode transcripts.
  "raquel-welch": {
    born: "1940",
    died: "2023",
    diedLine: "Died 15 February 2023 in Los Angeles, aged 82",
    story:
      "The film star of Fantastic Voyage and One Million Years B.C. She made a fabulous exit from Andy Warhol's memorial, and Sally Randall let her in at the Palladium door.",
    timeline: [
      ["1940", "Born on 5 September in Chicago"],
      ["1966", "One Million Years B.C."],
      ["1987", "At Andy Warhol's memorial"],
      ["1997", "Victor/Victoria on Broadway"],
      ["2023", "Dies on 15 February, aged 82"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s06e07", who: "Sally Randall", time: "00:40:44", context: "The Palladium door", quote: "You were letting in, you know, Raquel Welch and you were letting in JFK Jr." },
    ],
  },
  // jocelyn-wildenstein - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); obituaries Jan 2025; quotes from the episode transcripts.
  "jocelyn-wildenstein": {
    born: "",
    died: "2024",
    diedLine: "Died 31 December 2024 in Paris",
    story:
      "The New York socialite. Michael Musto lists her among the self-made creatures he loves, and James St. James remembers her as a sweet woman and a close friend of Amanda Lepore.",
    timeline: [
      ["1978", "Marries Alec Wildenstein"],
      ["1990s", "A fixture of New York society"],
      ["2024", "Dies on 31 December in Paris"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s01e02", who: "Michael Musto", time: "00:37:53", context: "Self-made creatures", quote: "I like those self-made creatures. I like Jocelyn Wildenstein." },
      { episode: "s05e03", who: "James St. James", time: "00:55:43", context: "Remembering her", quote: "The world lost a gorgeous soul recently, and one of your friends, Jocelyn Wildenstein. And she was such a sweet, sweet woman." },
    ],
  },
  // claus-von-bu-low - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); obituaries May 2019; quotes from the episode transcripts.
  "claus-von-bu-low": {
    born: "1926",
    died: "2019",
    diedLine: "Died 25 May 2019 in London, aged 92",
    story:
      "The Danish-born British socialite. He was tried twice in the 1980s over his wife's coma and acquitted at the second trial. James St. James saw him take communion at Andy Warhol's memorial in 1987.",
    timeline: [
      ["1926", "Born on 11 August in Copenhagen"],
      ["1982", "Found guilty at his first trial"],
      ["1985", "Acquitted at the retrial"],
      ["1987", "At Andy Warhol's memorial"],
      ["2019", "Dies on 25 May in London, aged 92"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // mary-mcfadden - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Philadelphia Inquirer obituary 17 Sep 2024; CFDA; quotes from the episode transcripts.
  "mary-mcfadden": {
    born: "1938",
    died: "2024",
    diedLine: "Died September 2024, aged 85",
    story:
      "The New York designer of pleated, shimmering gowns. She was a judge at the Grand Street ball, came to the party after Andy Warhol's memorial, and is the mother of Justine Harari.",
    timeline: [
      ["1938", "Born on 1 October in New York"],
      ["1976", "Starts her own label"],
      ["1987", "At the party after Andy Warhol's memorial"],
      ["1989", "Judges the Grand Street ball"],
      ["2024", "Dies in September, aged 85"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s03e01", who: "James St. James", time: "00:36:11", context: "The Grand Street ball judges", quote: "André Leon Talley and Dianne Brill and Malcolm McLaren and Mary McFadden, you brought in a lot of fashion people to be judges. And the fashion community was meeting the voguing community for the first time." },
    ],
  },
  // george-plimpton - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "George Plimpton" (read 19 Dec 2026); quotes from the episode transcripts.
  "george-plimpton": {
    born: "1927",
    died: "2003",
    diedLine: "Died 25 September 2003, aged 76",
    story:
      "The writer who started The Paris Review and put together the book Edie with Jean Stein. He came to Andy Warhol's memorial, and James St. James tells how Plimpton said Edie was meant to be a cautionary tale.",
    timeline: [
      ["1927", "Born on 18 March in New York"],
      ["1953", "Starts The Paris Review"],
      ["1982", "Edie: An American Biography, with Jean Stein"],
      ["1987", "At Andy Warhol's memorial"],
      ["2003", "Dies on 25 September in New York, aged 76"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s03e09", who: "Fenton Bailey", time: "00:09:10", context: "Wanting to be Edie", quote: "James, you were telling the Plimpton story about how he was horrified that people found Edie, wanted to be Edie from his book." },
    ],
  },
  // clive-davis - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Clive Davis" (read 19 Dec 2026); quotes from the episode transcripts.
  "clive-davis": {
    born: "1932",
    died: "2026",
    diedLine: "Died 22 June 2026, aged 94",
    story:
      "The record man who ran Columbia and started Arista and J Records, and who signed Whitney Houston. Peter Gatien remembers talking to him the night she sang at the Limelight, and Nikki Haskell counts him among her best friends.",
    timeline: [
      ["1932", "Born on 4 April in Brooklyn"],
      ["1967", "President of Columbia Records"],
      ["1974", "Starts Arista Records"],
      ["1983", "Signs Whitney Houston"],
      ["2026", "Dies on 22 June, aged 94"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e04", who: "Nikki Haskell", time: "00:38:34", context: "The Abraham Lincoln award", quote: "Okay, I was with Clive Davis and he received the Abraham Lincoln Award. It was given at the Ford Theater, which was sort of cool. I'd never been to the Ford Theater." },
    ],
  },
  // diahann-carroll - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Diahann Carroll" (read 19 Dec 2026); quotes from the episode transcripts.
  "diahann-carroll": {
    born: "1935",
    died: "2019",
    diedLine: "Died 4 October 2019, aged 84",
    story:
      "The singer and actor who won a Tony for No Strings, starred in Julia and played Dominique Deveraux in Dynasty. Waltpaper thought RuPaul was her the first time he saw Ru at Wigstock.",
    timeline: [
      ["1935", "Born on 17 July in the Bronx"],
      ["1962", "Tony award for No Strings"],
      ["1968", "Julia on television"],
      ["1984", "Dominique Deveraux in Dynasty"],
      ["2019", "Dies on 4 October in Los Angeles, aged 84"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s01e06", who: "Waltpaper", time: "00:18:32", context: "Seeing RuPaul at Wigstock", quote: "Diahann Carroll from Dynasty. And we were like, oh my God, Diahann Carroll's here. And we were so excited. And it took me a while after I met Linda Simpson and saw Ru perform at Pyramid. I was like, oh, it's not Diahann Carroll." },
    ],
  },
  // mark-fleischman - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Mark Fleischman" (read 19 Dec 2026); quotes from the episode transcripts.
  "mark-fleischman": {
    born: "1940",
    died: "2022",
    diedLine: "Died 13 July 2022 in Switzerland, aged 82",
    story:
      "The hotel man who owned Studio 54 after Steve Rubell and Ian Schrager. Later he and Rudolf Piper ran Tatou, the club for the uptown crowd, in New York, Beverly Hills and Aspen.",
    timeline: [
      ["1940", "Born on 1 February"],
      ["1981", "Takes over Studio 54"],
      ["1990s", "Tatou with Rudolf Piper"],
      ["2022", "Dies on 13 July, aged 82"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s01e07", who: "Rudolf Piper", time: "00:05:46", context: "After New York changed", quote: "I just felt that my time, my stint in New York was over. And I became partners with Mark Fleischman at Tatou, which was that club for yuppies and uptowners." },
    ],
  },
  // seymour-stein - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Seymour Stein" (read 19 Dec 2026); quotes from the episode transcripts.
  "seymour-stein": {
    born: "1942",
    died: "2023",
    diedLine: "Died 2 April 2023, aged 80",
    story:
      "The man behind Sire Records, who signed the Ramones, Talking Heads and the Pretenders. Rudolf Piper remembers him coming to Madonna's third show at Danceteria and signing her first record deal.",
    timeline: [
      ["1942", "Born on 18 April in Brooklyn"],
      ["1966", "Starts Sire Records"],
      ["1975", "Signs the Ramones"],
      ["1982", "Signs Madonna after seeing her at Danceteria"],
      ["2023", "Dies on 2 April in Los Angeles, aged 80"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // howard-stein - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Xenon (nightclub)" (read 19 Dec 2026); Avenue magazine "Notorious: Howard Stein"; quotes from the episode transcripts.
  "howard-stein": {
    born: "",
    died: "2007",
    diedLine: "Died 2007, aged 62",
    first: "Howard",
    story:
      "The promoter who opened Xenon on West 43rd Street in 1978, the club with the spaceship. Nikki Haskell liked him a lot and did many of her shows from Xenon.",
    timeline: [
      ["1978", "Opens Xenon in the old Henry Miller's Theatre"],
      ["1980s", "Nikki Haskell films her show at Xenon"],
      ["1984", "Xenon closes"],
      ["2007", "Dies, aged 62"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // paul-reubens - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Paul Reubens" (read 19 Dec 2026); quotes from the episode transcripts.
  "paul-reubens": {
    born: "1952",
    died: "2023",
    diedLine: "Died 30 July 2023, aged 70",
    story:
      "The comedian who made Pee-wee Herman. He came up at the Groundlings in Los Angeles, where they told Joey Arias he was the new Joey.",
    timeline: [
      ["1952", "Born on 27 August in Peekskill, New York"],
      ["1970s", "The Groundlings in Los Angeles"],
      ["1985", "Pee-wee's Big Adventure"],
      ["1986", "Pee-wee's Playhouse"],
      ["2023", "Dies on 30 July in Los Angeles, aged 70"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s01e10", who: "Joey Arias", time: "00:08:03", context: "At the Groundlings", quote: "And then all of a sudden they would say, he's got this character named Pee Wee." },
    ],
  },
  // teena-marie - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Teena Marie" (read 19 Dec 2026); quotes from the episode transcripts.
  "teena-marie": {
    born: "1956",
    died: "2010",
    diedLine: "Died 26 December 2010, aged 54",
    story:
      "The soul singer Lady T, signed to Motown. She is Michelle Visage's favourite singer, and Michelle sang her Déjà Vu at the audition.",
    timeline: [
      ["1956", "Born Mary Christine Brockert on 5 March in Santa Monica"],
      ["1979", "Wild and Peaceful, her first album on Motown"],
      ["1984", "Lovergirl"],
      ["2010", "Dies on 26 December in Pasadena, aged 54"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e01", who: "Michelle Visage", time: "00:43:38", context: "The audition", quote: "Oh, Deja Vu by Teena Marie. Teena Marie has been my favorite artist for such a long time, vocally, still. I'm such a huge Lady T fan." },
    ],
  },
  // gary-collins - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Gary Collins (actor)" (read 19 Dec 2026); quotes from the episode transcripts.
  "gary-collins": {
    born: "1938",
    died: "2012",
    diedLine: "Died 13 October 2012, aged 74",
    story:
      "The actor and television host who presented Miss America and Hour Magazine. James St. James says he was the hardest working man in showbiz, and that Michelle Visage has taken his crown.",
    timeline: [
      ["1938", "Born on 30 April in Venice, California"],
      ["1980", "Hour Magazine"],
      ["1982", "Hosts Miss America, to 1990"],
      ["2012", "Dies on 13 October, aged 74"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e01", who: "James St. James", time: "00:49:47", context: "The hardest working man", quote: "If there was like a rose parade, he was the head of it. He would judge every Miss America contest. And I think that you have replaced Gary Collins as the hardest working man." },
    ],
  },
  // jim-morrison - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Jim Morrison" (read 19 Dec 2026); quotes from the episode transcripts.
  "jim-morrison": {
    born: "1943",
    died: "1971",
    diedLine: "Died 3 July 1971, aged 27",
    story:
      "The singer of the Doors. He was one of the stars at Max's Kansas City, and Nick Egan puts Michael Hutchence in his league.",
    timeline: [
      ["1943", "Born on 8 December in Melbourne, Florida"],
      ["1967", "The Doors' first album"],
      ["Late 1960s", "At Max's Kansas City"],
      ["1971", "Dies on 3 July in Paris, aged 27"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e02", who: "James St. James", time: "00:33:12", context: "Signing the check at Max's", quote: "And a lot of times like people like Jim Morrison and stuff, they would sign the check knowing they were so famous that nobody would ever cash the check." },
    ],
  },
  // jimi-hendrix - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Jimi Hendrix" (read 19 Dec 2026); quotes from the episode transcripts.
  "jimi-hendrix": {
    born: "1942",
    died: "1970",
    diedLine: "Died 18 September 1970, aged 27",
    story:
      "The guitarist. He was part of the Max's Kansas City crowd, and Dustin Pittman remembers him at Nobody's on Bleecker Street before Electric Lady was built.",
    timeline: [
      ["1942", "Born on 27 November in Seattle"],
      ["1967", "Are You Experienced"],
      ["1970", "Electric Lady Studios opens in Greenwich Village"],
      ["1970", "Dies on 18 September in London, aged 27"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e05", who: "Dustin Pittman", time: "00:05:07", context: "Nobody's on Bleecker Street", quote: "Hendrix would hang out there, Jimmy Page would hang out there, all the musicians hang out there, and absolutely no boundaries whatsoever." },
    ],
  },
  // poly-styrene - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Poly Styrene" (read 19 Dec 2026); quotes from the episode transcripts.
  "poly-styrene": {
    born: "1957",
    died: "2011",
    diedLine: "Died 25 April 2011, aged 53",
    story:
      "The singer of X-Ray Spex, one of the first women at the front of a punk band. She came to Patricia Field's shop right at the start; Jayne County remembers her as unfriendly.",
    timeline: [
      ["1957", "Born on 3 July in Bromley"],
      ["1977", "Oh Bondage Up Yours! with X-Ray Spex"],
      ["1978", "Germfree Adolescents"],
      ["2011", "Dies on 25 April, aged 53"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // robert-evans - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Robert Evans" (read 19 Dec 2026); quotes from the episode transcripts.
  "robert-evans": {
    born: "1930",
    died: "2019",
    diedLine: "Died 26 October 2019, aged 89",
    story:
      "The producer who ran Paramount in the years of Rosemary's Baby, The Godfather and Chinatown. Nikki Haskell is putting her hour-long interview with him back on the air.",
    timeline: [
      ["1930", "Born on 29 June in New York"],
      ["1966", "Head of production at Paramount"],
      ["1974", "Produces Chinatown"],
      ["2002", "The Kid Stays in the Picture"],
      ["2019", "Dies on 26 October in Los Angeles, aged 89"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e04", who: "Nikki Haskell", time: "00:43:21", context: "Her old interview", quote: "Except on my show on Bob Evans, and now Bob Evans is really hot again." },
    ],
  },
  // tony-bennett - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Tony Bennett" (read 19 Dec 2026); quotes from the episode transcripts.
  "tony-bennett": {
    born: "1926",
    died: "2023",
    diedLine: "Died 21 July 2023, aged 96",
    story:
      "The singer of I Left My Heart in San Francisco. Nikki Haskell met him at the Cloister, and he is one of the Copacabana acts James St. James lists.",
    timeline: [
      ["1926", "Born on 3 August in Queens"],
      ["1950s", "Sings at the Copacabana"],
      ["1962", "I Left My Heart in San Francisco"],
      ["2023", "Dies on 21 July in New York, aged 96"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e04", who: "Nikki Haskell", time: "00:05:05", context: "Where they met", quote: "That's where I met Tony Bennett. It was Tony Bennett's birthday yesterday. I met him at the Cloister." },
    ],
  },
  // mr-blackwell - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Richard Blackwell" (read 19 Dec 2026); quotes from the episode transcripts.
  "mr-blackwell": {
    born: "1922",
    died: "2008",
    diedLine: "Died 19 October 2008, aged 86",
    story:
      "The fashion critic of the Ten Worst Dressed Women list, who started out as a designer. His label on a 1950s party dress at the Antique Boutique made Connie Fleming and David answer in unison and become friends.",
    timeline: [
      ["1922", "Born Richard Selzer on 29 August in Brooklyn"],
      ["1958", "Starts his own label"],
      ["1960", "His first Worst Dressed list"],
      ["2008", "Dies on 19 October in Los Angeles, aged 86"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e05", who: "Connie Fleming", time: "00:08:03", context: "The dress at the Antique Boutique", quote: "She looked at the label and it said Mr. Blackwell. And she said, oh, I wonder if it's the Mr. Blackwell. And we both in unison turned around and said, yes, Mr. Blackwell used to be a designer." },
    ],
  },
  // william-f-buckley-jr - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "William F. Buckley Jr." (read 19 Dec 2026); quotes from the episode transcripts.
  "william-f-buckley-jr": {
    born: "1925",
    died: "2008",
    diedLine: "Died 27 February 2008, aged 82",
    story:
      "The conservative writer who started National Review and hosted Firing Line, Pat Buckley's husband. Michelangelo Signorile says Buckley held up Malcolm Forbes as an icon after he died, and William Norwich remembers his remark about tattooing people with AIDS.",
    timeline: [
      ["1925", "Born on 24 November in New York"],
      ["1955", "Starts National Review"],
      ["1966", "Firing Line"],
      ["1986", "His column on tattooing people with AIDS"],
      ["2008", "Dies on 27 February in Stamford, aged 82"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e08", who: "Michelangelo Signorile", time: "00:50:41", context: "Why he wrote about Forbes", quote: "After he died, he was being held up by William F. Buckley Jr. and these other conservatives as this icon of capitalism and conservatism." },
    ],
  },
  // juan-botas - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Juan Suárez Botas" via WebFetch; quotes from the episode transcripts.
  "juan-botas": {
    born: "1958",
    died: "1992",
    diedLine: "Died 24 August 1992 in New York, aged 34",
    first: "Juan",
    story:
      "The Spanish illustrator whose drawings were on the covers of Time and in Vogue. His illness was a big part of why his friend Jonathan Demme made Philadelphia. He is in Linda Simpson's photos, and Trey Speegle made his memorial poster.",
    timeline: [
      ["1958", "Born on 3 April in Gijón, Spain"],
      ["1977", "Moves to the United States"],
      ["1980s", "Covers for Time and Fortune"],
      ["1992", "Dies of AIDS on 24 August in New York, aged 34, while making a film about his treatment group"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e09", who: "James St. James", time: "00:50:22", context: "Linda's photos", quote: "There's a couple pictures of Juan Suárez Botas, I think, who was the Antonio Banderas character in Philadelphia. It was based on him. Such a beautiful, beautiful boy." },
      { episode: "s04e07", who: "Trey Speegle", time: "00:58:00", context: "His posters", quote: "I did a Dalí poster as well as a Juan Botas poster." },
    ],
  },
  // marsha-p-johnson - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Marsha P. Johnson" (read 19 Dec 2026); quotes from the episode transcripts.
  "marsha-p-johnson": {
    born: "1945",
    died: "1992",
    diedLine: "Died 3 July 1992, aged 46",
    story:
      "The activist and performer called the saint of Christopher Street, at the front of the fight after Stonewall and a founder of STAR with Sylvia Rivera. Brian Belovitch knew her, mostly in the Village.",
    timeline: [
      ["1945", "Born on 24 August in New Jersey"],
      ["1969", "At the Stonewall uprising"],
      ["1970", "Starts STAR with Sylvia Rivera"],
      ["1992", "Dies in early July in New York, aged 46; she is found in the Hudson River on 6 July"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // stormy-delarverie - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Stormé DeLarverie" (read 19 Dec 2026); quotes from the episode transcripts.
  "stormy-delarverie": {
    born: "1920",
    died: "2014",
    diedLine: "Died 24 May 2014 in Brooklyn, aged 93",
    story:
      "The singer and male impersonator of the Jewel Box Revue, often named as the one who started the fight at Stonewall. She worked the coat check at the 220 and was Brian Belovitch's good friend.",
    timeline: [
      ["1920", "Born around 24 December in New Orleans"],
      ["1955", "The Jewel Box Revue"],
      ["1969", "At the Stonewall uprising"],
      ["1980s", "Coat check and bouncer at the 220"],
      ["2014", "Dies on 24 May in Brooklyn, aged 93"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e10", who: "Brian Belovitch", time: "00:28:20", context: "At the 220", quote: "But Stormy, she was sort of the coat check person, but also ... you went to her and she would just toss them right out ... I mean, she was a tough, tough woman." },
    ],
  },
  // victor-hugo - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Victor Hugo (artist and window dresser)" (read 19 Dec 2026); Wikipedia "Victor Hugo (artist and window dresser)" via WebFetch; quotes from the episode transcripts.
  "victor-hugo": {
    born: "1948",
    died: "1994",
    diedLine: "Died 1994 in New York",
    first: "Victor",
    story:
      "The Venezuelan-born artist who made the windows of Halston's Madison Avenue shop, and Halston's partner. He staged a play at the Mudd Club that brought Halston, Steve Rubell and Roy Cohn downtown, James St. James says.",
    timeline: [
      ["1948", "Born Victor Rojas in Caracas"],
      ["1970s", "Windows for Halston's Madison Avenue shop"],
      ["Late 1970s", "A play at the Mudd Club"],
      ["1994", "Dies of AIDS in New York"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e11", who: "James St. James", time: "00:42:33", context: "The play at the Mudd Club", quote: "I think Victor Hugo was doing a play at the Mudd Club. And that was the time that Halston and Steve Rubell and Roy Cohn came." },
    ],
  },
  // john-belushi - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "John Belushi" (read 19 Dec 2026); quotes from the episode transcripts.
  "john-belushi": {
    born: "1949",
    died: "1982",
    diedLine: "Died 5 March 1982, aged 33",
    story:
      "The comedian of Saturday Night Live and The Blues Brothers. With Dan Aykroyd he ran a hole-in-the-wall Blues Brothers bar near Canal Street, and he was a fan of the Sic F*cks, Tish and Snooky's band.",
    timeline: [
      ["1949", "Born on 24 January in Chicago"],
      ["1975", "The first season of Saturday Night Live"],
      ["1978", "Animal House; the Blues Brothers bar downtown"],
      ["1980", "The Blues Brothers film"],
      ["1982", "Dies on 5 March in Los Angeles, aged 33"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e11", who: "Richard Boch", time: "00:28:24", context: "The Blues Brothers bar", quote: "And we went down to the Blues Brothers Bar on Varick or Hudson Street, wherever the hell it was, right above Canal Street. They had that hole in the wall bar for a while, Belushi and Dan." },
    ],
  },
  // johann-sebastian-bach - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Johann Sebastian Bach" (read 19 Dec 2026); quotes from the episode transcripts.
  "johann-sebastian-bach": {
    born: "1685",
    died: "1750",
    diedLine: "Died 28 July 1750 in Leipzig, aged 65",
    first: "Bach",
    story:
      "The German composer of the Baroque. Anita Sarko would follow twenty minutes of bird noises with Bach at the Palladium, and Daphne Guinness names Bach and Beethoven as her real influences.",
    timeline: [
      ["1685", "Born on 31 March in Eisenach"],
      ["1721", "The Brandenburg Concertos"],
      ["1723", "Moves to Leipzig"],
      ["1750", "Dies on 28 July in Leipzig, aged 65"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e11", who: "James St. James", time: "00:36:29", context: "Anita Sarko's DJ sets", quote: "I remember at the Palladium that she would play like 20 minutes of bird noises and then there'd be like some Bach and then there'd be like a speech from like Martin Luther King. And then there would be like James Brown." },
      { episode: "s04e01", who: "Daphne Guinness", time: "00:11:42", context: "Her influences", quote: "My influence is Beethoven and Bach and I'm a sort of Baroque person." },
    ],
  },
  // harvey-milk - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Harvey Milk"; quotes from the episode transcripts.
  "harvey-milk": {
    born: "1930",
    died: "1978",
    diedLine: "Died 27 November 1978 in San Francisco, aged 48",
    story:
      "The first openly gay man elected to office in California, on the San Francisco Board of Supervisors. Martha Wash knew of him in San Francisco but not personally.",
    timeline: [
      ["1930", "Born on 22 May in New York"],
      ["1972", "Moves to the Castro in San Francisco"],
      ["1977", "Elected to the Board of Supervisors"],
      ["1978", "Killed on 27 November at City Hall, aged 48"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s03e02", who: "Martha Wash", time: "00:08:34", context: "Did she know him?", quote: "I didn't know Harvey personally. Naturally, I knew of him." },
    ],
  },
  // nancy-spungen - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Nancy Spungen"; quotes from the episode transcripts.
  "nancy-spungen": {
    born: "1958",
    died: "1978",
    diedLine: "Died 12 October 1978 at the Chelsea Hotel, aged 20",
    first: "Nancy",
    story:
      "Sid Vicious's girlfriend, from Philadelphia. Susan Seidelman says she partly based Wren in Smithereens on her, a girl from near her hometown who was not a survivor.",
    timeline: [
      ["1958", "Born on 27 February in Philadelphia"],
      ["1977", "With Sid Vicious in London"],
      ["1978", "Moves into the Chelsea Hotel with Sid"],
      ["1978", "Dies on 12 October at the Chelsea Hotel, aged 20"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e09", who: "Fenton Bailey", time: "00:09:29", context: "Smithereens and Desperately Seeking Susan", quote: "I sort of suppose I see a continuity between Smithereens and Desperately Seeking Susan because Wren is kind of Madonna, you know?" },
    ],
  },
  // carmen-miranda - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Carmen Miranda"; quotes from the episode transcripts.
  "carmen-miranda": {
    born: "1909",
    died: "1955",
    diedLine: "Died 5 August 1955 in Beverly Hills, aged 46",
    story:
      "The Brazilian singer with the fruit turbans. Cherry Vanilla has flashes of seeing her at the Copacabana as a child, her head wrapped in a turban, something exotic for a girl from Queens.",
    timeline: [
      ["1909", "Born on 9 February in Portugal; grows up in Rio"],
      ["1939", "Comes to Broadway"],
      ["1943", "The Gang's All Here"],
      ["1950s", "Sings at the Copacabana in New York"],
      ["1955", "Dies on 5 August, aged 46"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // yul-brynner - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Yul Brynner"; quotes from the episode transcripts.
  "yul-brynner": {
    born: "1920",
    died: "1985",
    diedLine: "Died 10 October 1985 in New York, aged 65",
    first: "Yul",
    story:
      "The star of The King and I. He was at the opening of Area's fashion night, and Eric Goode remembers his advice: if he had one regret, it was smoking.",
    timeline: [
      ["1920", "Born on 11 July in Vladivostok"],
      ["1951", "The King and I on Broadway"],
      ["1956", "Oscar for The King and I"],
      ["1980s", "Meets Eric Goode at Area"],
      ["1985", "Dies on 10 October in New York, aged 65"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s03e06", who: "Eric Goode", time: "00:16:32", context: "His advice", quote: "He gave me some advice. He said, if I had one regret, I would never have smoked. And I remember just smoking. We all smoked back then." },
    ],
  },
  // dee-dee-ramone - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Dee Dee Ramone" (read 19 Dec 2026); quotes from the episode transcripts.
  "dee-dee-ramone": {
    born: "1951",
    died: "2002",
    diedLine: "Died 5 June 2002, aged 50",
    story:
      "The bass player and songwriter of the Ramones. He came to Squeezebox to see the Toilet Boys and wrote about them in his book, Miss Guy says.",
    timeline: [
      ["1951", "Born Douglas Colvin on 18 September in Virginia"],
      ["1974", "Starts the Ramones"],
      ["1989", "Leaves the Ramones"],
      ["1990s", "Comes to Squeezebox to see the Toilet Boys"],
      ["2002", "Dies on 5 June in Los Angeles, aged 50"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s03e10", who: "Miss Guy", time: "00:42:41", context: "The Toilet Boys' fans", quote: "People started coming to see us play, like Debbie and Joey Ramone and Dee Dee Ramone. And Dee Dee Ramone wrote about us in his book." },
    ],
  },
  // charles-james - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Charles James (designer)" (read 19 Dec 2026); quotes from the episode transcripts.
  "charles-james": {
    born: "1906",
    died: "1978",
    diedLine: "Died 23 September 1978, aged 72",
    story:
      "The English-American designer of sculpted ballgowns. James St. James thinks John Galliano is Charles James reborn, and Christopher Makos saw his gowns in R. Couri Hay's townhouse.",
    timeline: [
      ["1906", "Born on 18 July in England"],
      ["1940s", "His ballgowns in New York"],
      ["1978", "Dies on 23 September in New York, aged 72"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // wallis-simpson - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Wallis Simpson" (read 19 Dec 2026); quotes from the episode transcripts.
  "wallis-simpson": {
    born: "1896",
    died: "1986",
    diedLine: "Died 24 April 1986, aged 89",
    first: "Wallis",
    story:
      "The American who married King Edward VIII after he gave up the throne. Daphne Guinness met the Duchess of Windsor once, near the end of her life; Mickey Boardman finds her chic but is not a big fan.",
    timeline: [
      ["1896", "Born on 19 June in Pennsylvania"],
      ["1936", "Edward VIII gives up the throne to marry her"],
      ["1937", "Marries him in France"],
      ["1986", "Dies on 24 April in Paris, aged 89"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e01", who: "Daphne Guinness", time: "00:21:05", context: "Meeting her", quote: "I met the Duchess of Windsor once." },
    ],
  },
  // oscar-wilde - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Oscar Wilde" (read 19 Dec 2026); quotes from the episode transcripts.
  "oscar-wilde": {
    born: "1854",
    died: "1900",
    diedLine: "Died 30 November 1900, aged 46",
    story:
      "The Irish writer of The Picture of Dorian Gray and The Importance of Being Earnest. He was Bebe Buell's first pick of people to meet, Quentin Crisp held court at his birthday as if Wilde had come back, and Napoleon Sarony took the famous photos of him.",
    timeline: [
      ["1854", "Born on 16 October in Dublin"],
      ["1882", "Photographed by Napoleon Sarony in New York"],
      ["1890", "The Picture of Dorian Gray"],
      ["1895", "The Importance of Being Earnest; sent to prison"],
      ["1900", "Dies on 30 November in Paris, aged 46"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // barney-rosset - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Barney Rosset" (read 19 Dec 2026); quotes from the episode transcripts.
  "barney-rosset": {
    born: "1922",
    died: "2012",
    diedLine: "Died 21 February 2012, aged 89",
    story:
      "The publisher of Grove Press and the Evergreen Review, who fought the censors. Dustin Pittman says he loved experimental film and put a screening room in his building at Bleecker and Mercer.",
    timeline: [
      ["1922", "Born on 28 May in Chicago"],
      ["1951", "Buys Grove Press"],
      ["1957", "Starts the Evergreen Review"],
      ["1960s", "Brings I Am Curious (Yellow) to America"],
      ["2012", "Dies on 21 February in New York, aged 89"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // elsa-klensch - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Elsa Klensch" (read 19 Dec 2026); quotes from the episode transcripts.
  "elsa-klensch": {
    born: "1930",
    died: "2022",
    diedLine: "Died 4 March 2022, aged 92",
    story:
      "CNN's fashion reporter, with Style with Elsa Klensch. Back in the day it was Elsa and Lauren Ezersky covering the shows, as James St. James says.",
    timeline: [
      ["1930", "Born on 21 February in Sydney"],
      ["1980", "Style with Elsa Klensch on CNN"],
      ["2001", "The show ends"],
      ["2022", "Dies on 4 March, aged 92"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e06", who: "Lauren Ezersky", time: "00:08:40", context: "Fashion on TV", quote: "There was me. There was Elsa Klensch, Jeannie Becker, and then there was Fashion File." },
    ],
  },
  // al-goldstein - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Al Goldstein" (read 19 Dec 2026); quotes from the episode transcripts.
  "al-goldstein": {
    born: "1936",
    died: "2013",
    diedLine: "Died 19 December 2013, aged 77",
    story:
      "The publisher of Screw and host of Midnight Blue, one of the late-night faces of Manhattan Cable. Susan Seidelman and Nora Burns name him with Robin Byrd.",
    timeline: [
      ["1936", "Born on 10 January in Brooklyn"],
      ["1968", "Starts Screw"],
      ["1974", "Midnight Blue on Manhattan Cable"],
      ["2013", "Dies on 19 December in Brooklyn, aged 77"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // polly-bergen - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Polly Bergen" (read 19 Dec 2026); quotes from the episode transcripts.
  "polly-bergen": {
    born: "1930",
    died: "2014",
    diedLine: "Died 20 September 2014, aged 84",
    story:
      "The actor and singer who won an Emmy as Helen Morgan. She plays Ann Magnuson's mother in Making Mr. Right, and James St. James calls her crazy and fun in it.",
    timeline: [
      ["1930", "Born on 14 July in Tennessee"],
      ["1958", "Emmy for Helen Morgan"],
      ["1962", "Cape Fear"],
      ["1987", "Making Mr. Right"],
      ["2014", "Dies on 20 September, aged 84"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e10", who: "James St. James", time: "00:59:23", context: "Making Mr. Right", quote: "And Polly Bergen. Polly Bergen is so crazy in it too. She's very fun." },
    ],
  },
  // sergio-leone - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Sergio Leone" (read 19 Dec 2026); quotes from the episode transcripts.
  "sergio-leone": {
    born: "1929",
    died: "1989",
    diedLine: "Died 30 April 1989, aged 60",
    story:
      "The Italian director of the spaghetti westerns. Ann Magnuson met him when he was casting Once Upon a Time in America; she didn't get the part.",
    timeline: [
      ["1929", "Born on 3 January in Rome"],
      ["1964", "A Fistful of Dollars"],
      ["1966", "The Good, the Bad and the Ugly"],
      ["1984", "Once Upon a Time in America"],
      ["1989", "Dies on 30 April in Rome, aged 60"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e10", who: "Ann Magnuson", time: "00:53:36", context: "The casting", quote: "I didn't get the part, but it was exciting to meet Sergio Leone." },
    ],
  },
  // tallulah-bankhead - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Tallulah Bankhead" (read 19 Dec 2026); quotes from the episode transcripts.
  "tallulah-bankhead": {
    born: "1902",
    died: "1968",
    diedLine: "Died 12 December 1968, aged 66",
    story:
      "The stage star with the deep voice and a big camp following. She judged the Harlem drag balls, and James St. James compares Bert Savoy's following to hers.",
    timeline: [
      ["1902", "Born on 31 January in Alabama"],
      ["1939", "The Little Foxes on Broadway"],
      ["1944", "Lifeboat"],
      ["1968", "Dies on 12 December in New York, aged 66"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e11", who: "James St. James", time: "00:48:56", context: "Judges at the balls", quote: "There are people like Beatrice Lillie and Tallulah Bankhead, who were judges at these things. And at one point, there's 6,000 people at one of them." },
    ],
  },
  // anne-bancroft - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Anne Bancroft" (read 19 Dec 2026); quotes from the episode transcripts.
  "anne-bancroft": {
    born: "1931",
    died: "2005",
    diedLine: "Died 6 June 2005, aged 73",
    story:
      "The actor of The Miracle Worker and The Graduate. She was in Great Expectations with Nell Campbell.",
    timeline: [
      ["1931", "Born on 17 September in the Bronx"],
      ["1962", "Oscar for The Miracle Worker"],
      ["1967", "Mrs. Robinson in The Graduate"],
      ["1998", "Great Expectations"],
      ["2005", "Dies on 6 June in New York, aged 73"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // rainer-werner-fassbinder - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Rainer Werner Fassbinder"; quotes from the episode transcripts.
  "rainer-werner-fassbinder": {
    born: "1945",
    died: "1982",
    diedLine: "Died 10 June 1982 in Munich, aged 37",
    first: "Fassbinder",
    story:
      "The German director of The Marriage of Maria Braun and Querelle. He came to New York's downtown night places, and Brad Gooch wrote an homage to one of his films that a friend handed to him.",
    timeline: [
      ["1945", "Born on 31 May in Bavaria"],
      ["1974", "Ali: Fear Eats the Soul"],
      ["1979", "The Marriage of Maria Braun"],
      ["1982", "Dies on 10 June in Munich, aged 37"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // juan-dubose - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); POZ "Remembering legendary artist Keith Haring"; quotes from the episode transcripts.
  "juan-dubose": {
    born: "",
    died: "1980s",
    diedLine: "Died of AIDS in the late 1980s",
    first: "Juan",
    story:
      "The DJ who was Keith Haring's boyfriend in the early 1980s. He played in the basement at Keith's first show at Tony Shafrazi's gallery, and Christopher Makos photographed him and Keith at the piers.",
    timeline: [
      ["1980s", "With Keith Haring"],
      ["1982", "DJs at Keith's opening at Tony Shafrazi"],
      ["1980s", "Dies of AIDS, before Keith"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // rock-hudson - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Rock Hudson" (read 19 Dec 2026); quotes from the episode transcripts.
  "rock-hudson": {
    born: "1925",
    died: "1985",
    diedLine: "Died 2 October 1985, aged 59",
    story:
      "The Hollywood star of Giant and Pillow Talk, the first big star known to have AIDS. Brad Gooch remembers the time he was dying, and Christopher Makos names him and Roddy McDowall as Hollywood pals.",
    timeline: [
      ["1925", "Born on 17 November in Illinois"],
      ["1956", "Giant"],
      ["1959", "Pillow Talk with Doris Day"],
      ["1985", "Says he has AIDS in July"],
      ["1985", "Dies on 2 October in Beverly Hills, aged 59"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // roddy-mcdowall - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Roddy McDowall" (read 19 Dec 2026); quotes from the episode transcripts.
  "roddy-mcdowall": {
    born: "1928",
    died: "1998",
    diedLine: "Died 3 October 1998, aged 70",
    story:
      "The child star of How Green Was My Valley who became Cornelius in Planet of the Apes, and a photographer too. Christopher Makos names him and Rock Hudson as Hollywood pals.",
    timeline: [
      ["1928", "Born on 17 September in London"],
      ["1941", "How Green Was My Valley"],
      ["1968", "Planet of the Apes"],
      ["1998", "Dies on 3 October in Los Angeles, aged 70"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // larry-sherman - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Larry Sherman" (read 19 Dec 2026); quotes from the episode transcripts.
  "larry-sherman": {
    born: "",
    died: "2020",
    diedLine: "Died 8 April 2020",
    first: "Larry",
    story:
      "The Chicago businessman who owned the Precision record pressing plant and started Trax Records, the label of early house music. Screamin' Rachael says she named the label, and years later, in Cannes, he asked her back and made her president of Trax.",
    timeline: [
      ["1980s", "Owns Precision Record Pressing in Chicago"],
      ["1984", "Starts Trax Records"],
      ["Later", "Meets Screamin' Rachael again in Cannes and makes her president of Trax"],
      ["2020", "Dies on 8 April"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // judy-tenuta - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Judy Tenuta" (read 19 Dec 2026); quotes from the episode transcripts.
  "judy-tenuta": {
    born: "1949",
    died: "2022",
    diedLine: "Died 6 October 2022, aged 72",
    story:
      "The comedian who called herself the Love Goddess and played the accordion. She performed with Tish and Snooky.",
    timeline: [
      ["1949", "Born on 7 November in Illinois"],
      ["1980s", "The Love Goddess on stage and TV"],
      ["1987", "Wins a Comedy Award"],
      ["2022", "Dies on 6 October, aged 72"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // arnold-arnie-baskin - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); amNY obituary, 22 Oct 2019; quotes from the episode transcripts.
  "arnold-arnie-baskin": {
    born: "",
    died: "2019",
    diedLine: "Died 24 September 2019",
    first: "Arnie",
    story:
      "The NYU film teacher who taught Sight and Sound to every first-year student for some 40 years. He moved Randy Barbato into Fenton Bailey's class, and that is how the two became friends.",
    timeline: [
      ["1980s", "Teaches film at NYU's Tisch School of the Arts"],
      ["1980s", "Moves Randy into Fenton's class"],
      ["1998", "NYU's distinguished teaching medal"],
      ["2019", "Dies on 24 September"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s06e01", who: "Fenton Bailey", time: "00:45:06", context: "How Fenton and Randy met", quote: "And really we owe it to Arnie Baskin that we even really sort of became friends because we were initially in different film classes." },
    ],
  },
  // meat-loaf - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Meat Loaf" (read 19 Dec 2026); quotes from the episode transcripts.
  "meat-loaf": {
    born: "1947",
    died: "2022",
    diedLine: "Died 20 January 2022, aged 74",
    story:
      "The singer of Bat Out of Hell, and Eddie in The Rocky Horror Picture Show. Johnny Dynell jokes that he was the one exception to Steve Mass's door rules.",
    timeline: [
      ["1947", "Born on 27 September in Dallas"],
      ["1975", "Eddie in The Rocky Horror Picture Show"],
      ["1977", "Bat Out of Hell"],
      ["2022", "Dies on 20 January, aged 74"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // joseph-cornell - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Joseph Cornell"; quotes from the episode transcripts.
  "joseph-cornell": {
    born: "1903",
    died: "1972",
    diedLine: "Died 29 December 1972 in Queens, aged 69",
    story:
      "The artist who made boxes of found things from his house in Queens. Sally Randall saw new work that looked like a giant Cornell, by someone who had never heard of him.",
    timeline: [
      ["1903", "Born on 24 December in New York"],
      ["1936", "In MoMA's Fantastic Art, Dada, Surrealism show"],
      ["1940s", "His shadow boxes"],
      ["1972", "Dies on 29 December in Queens, aged 69"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s06e07", who: "Sally Randall", time: "00:59:57", context: "Lost history", quote: "It looked like a giant Joseph Cornell. I don't think the person had any idea who Joseph Cornell was." },
    ],
  },
  // p-t-barnum - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "P. T. Barnum"; quotes from the episode transcripts.
  "p-t-barnum": {
    born: "1810",
    died: "1891",
    diedLine: "Died 7 April 1891 in Connecticut, aged 80",
    first: "Barnum",
    story:
      "The showman of the American Museum and the circus. William Norwich uses his name for Donald Trump's showmanship in the 1980s.",
    timeline: [
      ["1810", "Born on 5 July in Connecticut"],
      ["1841", "Barnum's American Museum in New York"],
      ["1871", "Starts his circus"],
      ["1891", "Dies on 7 April, aged 80"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s06e08", who: "William Norwich", time: "00:31:42", context: "Donald Trump in the 1980s", quote: "He was a P.T. Barnum." },
    ],
  },
  // timothy-leary - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Timothy Leary" (read 19 Dec 2026); quotes from the episode transcripts.
  "timothy-leary": {
    born: "1920",
    died: "1996",
    diedLine: "Died 31 May 1996 in Los Angeles, aged 75",
    story:
      "The Harvard psychologist of the 1960s counterculture. Dianne Brill gives her older friend as an example of how age didn't matter in the scene, and he came to the party after Andy Warhol's memorial.",
    timeline: [
      ["1920", "Born on 22 October in Massachusetts"],
      ["1960s", "Harvard and the counterculture"],
      ["1987", "At the party after Andy Warhol's memorial"],
      ["1996", "Dies on 31 May in Los Angeles, aged 75"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // diana-dors - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Diana Dors"; quotes from the episode transcripts.
  "diana-dors": {
    born: "1931",
    died: "1984",
    diedLine: "Died 4 May 1984 in England, aged 52",
    story:
      "The English blonde film star of the 1950s. Rudolf Piper compared Dianne Brill to her, and Amanda Lepore names her among her screen idols.",
    timeline: [
      ["1931", "Born on 23 October in Swindon"],
      ["1956", "Yield to the Night"],
      ["1984", "Dies on 4 May, aged 52"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // sidney-lumet - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Sidney Lumet"; quotes from the episode transcripts.
  "sidney-lumet": {
    born: "1924",
    died: "2011",
    diedLine: "Died 9 April 2011 in New York, aged 86",
    story:
      "The director of 12 Angry Men, Dog Day Afternoon, Network and The Wiz. Michael Musto tells how he was thrown out of Lumet's Hamptons house.",
    timeline: [
      ["1924", "Born on 25 June in Philadelphia"],
      ["1957", "12 Angry Men"],
      ["1975", "Dog Day Afternoon"],
      ["1978", "The Wiz"],
      ["2011", "Dies on 9 April in New York, aged 86"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s01e02", who: "Michael Musto", time: "00:19:09", context: "Thrown out", quote: "I was thrown out of Sidney Lumet's Hamptons estate. I was hanging with Jenny and Amy, the daughters, and word came that Sidney Lumet wants me and my other gay friend out of there." },
    ],
  },
  // anne-bass - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Anne Hendricks Bass" (read 19 Dec 2026); quotes from the episode transcripts.
  "anne-bass": {
    born: "1941",
    died: "2020",
    diedLine: "Died 2 April 2020, aged 78",
    story:
      "The Texas collector and patron of the arts, and of ballet. She was at Keith Haring's memorial, and James St. James loves her.",
    timeline: [
      ["1941", "Born in Indiana"],
      ["1990", "At Keith Haring's memorial"],
      ["2010", "Dancing Across Borders, her film"],
      ["2020", "Dies on 2 April, aged 78"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // pat-buckley - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Patricia Buckley" (read 19 Dec 2026); Wikipedia "Pat Buckley"; quotes from the episode transcripts.
  "pat-buckley": {
    born: "1926",
    died: "2007",
    diedLine: "Died 15 April 2007, aged 80",
    first: "Pat",
    story:
      "The New York society fundraiser, married to William F. Buckley Jr. James St. James calls her a princess of uptown society, and William Norwich tells how she stood against her husband's remark about people with AIDS.",
    timeline: [
      ["1926", "Born on 1 July in Vancouver"],
      ["1950", "Marries William F. Buckley Jr."],
      ["1980s", "Raises money for the Met and for AIDS research"],
      ["2007", "Dies on 15 April, aged 80"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // tammy-faye-bakker - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Tammy Faye Messner"; quotes from the episode transcripts.
  "tammy-faye-bakker": {
    born: "1942",
    died: "2007",
    diedLine: "Died 20 July 2007 in Kansas, aged 65",
    first: "Tammy Faye",
    story:
      "The TV evangelist of the PTL Club, with Heritage USA, the park she ran with Jim Bakker. World of Wonder later made The Eyes of Tammy Faye about her.",
    timeline: [
      ["1942", "Born on 7 March in Minnesota"],
      ["1974", "The PTL Club with Jim Bakker"],
      ["1978", "Heritage USA opens"],
      ["2000", "The Eyes of Tammy Faye, by World of Wonder"],
      ["2007", "Dies on 20 July, aged 65"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s01e02", who: "James St. James", time: "01:00:30", context: "Heritage USA", quote: "This was Tammy Faye and Jim Bakker's amusement park." },
    ],
  },
  // andrew-wyeth - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Andrew Wyeth"; quotes from the episode transcripts.
  "andrew-wyeth": {
    born: "1917",
    died: "2009",
    diedLine: "Died 16 January 2009 in Pennsylvania, aged 91",
    story:
      "The painter of Christina's World. To James St. James's surprise, he was at Andy Warhol's memorial.",
    timeline: [
      ["1917", "Born on 12 July in Pennsylvania"],
      ["1948", "Christina's World"],
      ["1987", "At Andy Warhol's memorial"],
      ["2009", "Dies on 16 January, aged 91"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // elizabeth-swados - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Elizabeth Swados"; quotes from the episode transcripts.
  "elizabeth-swados": {
    born: "1951",
    died: "2016",
    diedLine: "Died 5 January 2016 in New York, aged 64",
    first: "Liz",
    story:
      "The composer and theatre maker of Runaways. Her class made Lisa Edelstein realise she had something to say.",
    timeline: [
      ["1951", "Born on 5 February in Buffalo"],
      ["1978", "Runaways on Broadway"],
      ["1980s", "Teaches young actors in New York"],
      ["2016", "Dies on 5 January, aged 64"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // derek-khan - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Derek Khan" via WebFetch; quotes from the episode transcripts.
  "derek-khan": {
    born: "1957",
    died: "2021",
    diedLine: "Died 15 February 2021 in Dubai, aged 63",
    first: "Derek",
    story:
      "The stylist from Trinidad who dressed hip-hop stars in the 1990s. He came to World of Wonder's office on Varick Street with Luis and José Xtravaganza, as Fenton Bailey remembers.",
    timeline: [
      ["1957", "Born on 21 August in Trinidad"],
      ["1990s", "Styles hip-hop stars"],
      ["1990s", "At World of Wonder's office with the Xtravaganzas"],
      ["2021", "Dies on 15 February in Dubai, aged 63"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s01e08", who: "Fenton Bailey", time: "00:49:55", context: "At World of Wonder", quote: "It was at our office. It was at Eighty Varick Street and we were doing this film about Wigstock for the BBC and you came in, you and Jose with Derek Khan." },
    ],
  },
  // herman-melville - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Herman Melville" (read 19 Dec 2026); quotes from the episode transcripts.
  "herman-melville": {
    born: "1819",
    died: "1891",
    diedLine: "Died 28 September 1891, aged 72",
    story:
      "The writer of Moby-Dick. Moby's name comes from him, and Moby's agent joked that if you claim Melville in the family you have to at least try to write the book yourself.",
    timeline: [
      ["1819", "Born on 1 August in New York"],
      ["1851", "Moby-Dick"],
      ["1891", "Dies on 28 September in New York, aged 72"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // o-j-simpson - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "O. J. Simpson" (read 19 Dec 2026); quotes from the episode transcripts.
  "o-j-simpson": {
    born: "1947",
    died: "2024",
    diedLine: "Died 10 April 2024, aged 76",
    first: "O.J.",
    story:
      "The football star and actor. Moby says he was one of the 30 people at his second live solo show, with Madonna.",
    timeline: [
      ["1947", "Born on 9 July in San Francisco"],
      ["1973", "Runs 2,000 yards in one season"],
      ["1980s", "Moby's early live show"],
      ["1995", "Acquitted at his murder trial"],
      ["2024", "Dies on 10 April, aged 76"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s01e09", who: "Moby", time: "00:52:53", context: "His second live show", quote: "I think 30 people showed up, but two of the 30 people in the audience were OJ Simpson and Madonna." },
    ],
  },
  // david-lynch - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "David Lynch" (read 19 Dec 2026); quotes from the episode transcripts.
  "david-lynch": {
    born: "1946",
    died: "2025",
    diedLine: "Died 16 January 2025, aged 78",
    story:
      "The director of Eraserhead, Blue Velvet and Twin Peaks. He talks with Moby in Moby Doc, and Eric Goode's Area team member Michael J. Anderson later became one of his characters.",
    timeline: [
      ["1946", "Born on 20 January in Montana"],
      ["1977", "Eraserhead"],
      ["1986", "Blue Velvet"],
      ["1990", "Twin Peaks"],
      ["2025", "Dies on 16 January, aged 78"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // walt-disney - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Walt Disney" (read 19 Dec 2026); quotes from the episode transcripts.
  "walt-disney": {
    born: "1901",
    died: "1966",
    diedLine: "Died 15 December 1966, aged 65",
    first: "Walt",
    story:
      "The man behind Mickey Mouse and Snow White. Klaus Nomi wanted his life story to open like a Disney pop-up book, Joey Arias says, and Ann Magnuson jokes that Disney turned kids on to psychedelia.",
    timeline: [
      ["1901", "Born on 5 December in Chicago"],
      ["1928", "Mickey Mouse"],
      ["1937", "Snow White and the Seven Dwarfs"],
      ["1955", "Disneyland opens"],
      ["1966", "Dies on 15 December, aged 65"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s01e10", who: "Joey Arias", time: "00:59:27", context: "Klaus's story", quote: "I want it to be like a fairy tale book. Like the Walt Disney movies when you open up like Snow White and Cinderella. He wanted it to open up like that." },
      { episode: "s04e10", who: "Ann Magnuson", time: "00:17:27", context: "Growing up", quote: "When you're a kid, it tells you everything's possible. You're exposed to Walt Disney, who's turning you on to psychedelia, whether they know it or not." },
    ],
  },
  // paul-morrissey - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Paul Morrissey" (read 19 Dec 2026); quotes from the episode transcripts.
  "paul-morrissey": {
    born: "1938",
    died: "2024",
    diedLine: "Died 28 October 2024, aged 86",
    story:
      "The director of the Warhol films Flesh, Trash and Heat. He came to Pork a lot with Andy, in London too, Jayne County says.",
    timeline: [
      ["1938", "Born on 23 February in New York"],
      ["1968", "Flesh"],
      ["1971", "Pork in London"],
      ["1972", "Heat"],
      ["2024", "Dies on 28 October in New York, aged 86"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // charles-ludlam - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Charles Ludlam" (read 19 Dec 2026); quotes from the episode transcripts.
  "charles-ludlam": {
    born: "1943",
    died: "1987",
    diedLine: "Died 28 May 1987, aged 44",
    story:
      "The playwright and actor of the Ridiculous Theatrical Company. He brought his whole company to the Sewer after a show, as Jayne County remembers.",
    timeline: [
      ["1943", "Born on 12 April in New York"],
      ["1967", "Starts the Ridiculous Theatrical Company"],
      ["1984", "The Mystery of Irma Vep"],
      ["1987", "Dies of AIDS on 28 May, aged 44"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // bob-hope - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Bob Hope" (read 19 Dec 2026); quotes from the episode transcripts.
  "bob-hope": {
    born: "1903",
    died: "2003",
    diedLine: "Died 27 July 2003, aged 100",
    story:
      "The comedian of the Road films and the USO shows. He judged the Hollywood twist contest that teenage Nikki Haskell won.",
    timeline: [
      ["1903", "Born on 29 May in London"],
      ["1940", "Road to Singapore"],
      ["1960s", "Judges the twist contest Nikki Haskell wins"],
      ["2003", "Dies on 27 July, aged 100"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e04", who: "Nikki Haskell", time: "00:02:18", context: "The twist contest", quote: "And Bob Hope and Joan Collins and several other people judged the twist contest, and I won." },
    ],
  },
  // frank-sinatra - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Frank Sinatra" (read 19 Dec 2026); quotes from the episode transcripts.
  "frank-sinatra": {
    born: "1915",
    died: "1998",
    diedLine: "Died 14 May 1998, aged 82",
    first: "Sinatra",
    story:
      "The singer and actor, Ol' Blue Eyes. He was a regular at the Daisy in Beverly Hills when Nikki Haskell was going there in the early 1960s.",
    timeline: [
      ["1915", "Born on 12 December in Hoboken"],
      ["1953", "Oscar for From Here to Eternity"],
      ["1960s", "A regular at the Daisy"],
      ["1969", "My Way"],
      ["1998", "Dies on 14 May in Los Angeles, aged 82"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // tony-curtis - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Tony Curtis" (read 19 Dec 2026); quotes from the episode transcripts.
  "tony-curtis": {
    born: "1925",
    died: "2010",
    diedLine: "Died 29 September 2010, aged 85",
    story:
      "The film star of Some Like It Hot. He took Nikki Haskell to the opening night of the Coconut Palace and came to her birthday party at Stringfellows.",
    timeline: [
      ["1925", "Born on 3 June in New York"],
      ["1959", "Some Like It Hot"],
      ["1980s", "Nikki Haskell's date for the Coconut Palace opening"],
      ["2010", "Dies on 29 September in Las Vegas, aged 85"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e04", who: "Nikki Haskell", time: "00:50:41", context: "Her birthday at Stringfellows", quote: "I had a big birthday party there. Tony Curtis was there." },
    ],
  },
  // sun-myung-moon - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Sun Myung Moon" (read 19 Dec 2026); quotes from the episode transcripts.
  "sun-myung-moon": {
    born: "1920",
    died: "2012",
    diedLine: "Died 3 September 2012, aged 92",
    first: "Moon",
    story:
      "The Korean founder of the Unification Church. He paid for the film Inchon, and flew Nikki Haskell to the Cannes Film Festival to cover it.",
    timeline: [
      ["1920", "Born on 6 January in Korea"],
      ["1954", "Starts the Unification Church"],
      ["1981", "Inchon shown at Cannes"],
      ["2012", "Dies on 3 September in Korea, aged 92"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e04", who: "Nikki Haskell", time: "00:29:57", context: "Inchon at Cannes", quote: "Reverend Moon had this movie called Inchon, and they flew me over there to cover that. That was fabulous." },
    ],
  },
  // nicole-duchess-of-bedford - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Nicole Russell, Duchess of Bedford" (read 19 Dec 2026); quotes from the episode transcripts.
  "nicole-duchess-of-bedford": {
    born: "1920",
    died: "2012",
    diedLine: "Died 6 September 2012, aged 92",
    first: "the Duchess",
    story:
      "The French television producer who married the Duke of Bedford and helped open Woburn Abbey to the public. Nikki Haskell was engaged to her son and gave a seated dinner for the Duke and Duchess at Xenon.",
    timeline: [
      ["1920", "Born on 29 June in France"],
      ["1960", "Marries the Duke of Bedford"],
      ["Late 1970s", "Nikki Haskell's dinner for them at Xenon"],
      ["2012", "Dies on 6 September, aged 92"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e04", who: "Nikki Haskell", time: "00:47:49", context: "Dinner at Xenon", quote: "The Duke and Duchess of Bedford were coming to New York. A seated dinner for them at Xenon. This is before the show." },
    ],
  },
  // ike-turner - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Ike Turner" (read 19 Dec 2026); quotes from the episode transcripts.
  "ike-turner": {
    born: "1931",
    died: "2007",
    diedLine: "Died 12 December 2007, aged 76",
    story:
      "The bandleader and producer of the Ike & Tina Turner Revue. Tina had just left him when Michael Schmidt saw her play Topeka.",
    timeline: [
      ["1931", "Born on 5 November in Mississippi"],
      ["1951", "Rocket 88"],
      ["1960", "Ike & Tina Turner"],
      ["1976", "Tina leaves him"],
      ["2007", "Dies on 12 December in California, aged 76"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // albert-einstein - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Albert Einstein" (read 19 Dec 2026); quotes from the episode transcripts.
  "albert-einstein": {
    born: "1879",
    died: "1955",
    diedLine: "Died 18 April 1955, aged 76",
    first: "Einstein",
    story:
      "The physicist of the theory of relativity. Eartha Kitt told a story of a date with him, and he was number two on Bebe Buell's list of people to meet.",
    timeline: [
      ["1879", "Born on 14 March in Germany"],
      ["1905", "Special relativity"],
      ["1921", "Nobel Prize in Physics"],
      ["1933", "Moves to Princeton"],
      ["1955", "Dies on 18 April in Princeton, aged 76"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // joseph-ratzinger - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Pope Benedict XVI" (read 19 Dec 2026); quotes from the episode transcripts.
  "joseph-ratzinger": {
    born: "1927",
    died: "2022",
    diedLine: "Died 31 December 2022, aged 95",
    first: "Ratzinger",
    story:
      "The German cardinal who became Pope Benedict XVI. When he spoke in New York in 1988, Michelangelo Signorile jumped up and shouted at him and was arrested: his first protest.",
    timeline: [
      ["1927", "Born on 16 April in Bavaria"],
      ["1981", "Head of the Vatican's office on doctrine"],
      ["1988", "Speaks in New York; Michelangelo Signorile's first protest"],
      ["2005", "Becomes Pope Benedict XVI"],
      ["2022", "Dies on 31 December in the Vatican, aged 95"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // judy-garland - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Judy Garland" (read 19 Dec 2026); quotes from the episode transcripts.
  "judy-garland": {
    born: "1922",
    died: "1969",
    diedLine: "Died 22 June 1969, aged 47",
    story:
      "The singer and star of The Wizard of Oz and A Star Is Born. The old-school West Village queens lip-synced to her, Linda Simpson says, and she came to Aux Puces.",
    timeline: [
      ["1922", "Born on 10 June in Minnesota"],
      ["1939", "The Wizard of Oz"],
      ["1954", "A Star Is Born"],
      ["1961", "Judy at Carnegie Hall"],
      ["1969", "Dies on 22 June in London, aged 47"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // diane-arbus - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Diane Arbus" (read 19 Dec 2026); quotes from the episode transcripts.
  "diane-arbus": {
    born: "1923",
    died: "1971",
    diedLine: "Died 26 July 1971, aged 48",
    story:
      "The New York photographer of people on the edges. James St. James compares Linda Simpson's photos to hers.",
    timeline: [
      ["1923", "Born on 14 March in New York"],
      ["1960s", "Her pictures of New York"],
      ["1971", "Dies on 26 July in New York, aged 48"],
      ["1972", "Her show at MoMA"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // yves-saint-laurent - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Yves Saint Laurent (designer)" (read 19 Dec 2026); quotes from the episode transcripts.
  "yves-saint-laurent": {
    born: "1936",
    died: "2008",
    diedLine: "Died 1 June 2008, aged 71",
    story:
      "The French designer of Le Smoking. Potassa wore his couture, and Paul Bricker copied his label for Tish's fantasy look, as Brian Belovitch tells it.",
    timeline: [
      ["1936", "Born on 1 August in Algeria"],
      ["1961", "Starts his own house"],
      ["1966", "Le Smoking"],
      ["2002", "Retires"],
      ["2008", "Dies on 1 June in Paris, aged 71"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // liz-eden - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Elizabeth Eden" via WebFetch; quotes from the episode transcripts.
  "liz-eden": {
    born: "1946",
    died: "1987",
    diedLine: "Died 29 September 1987 in Rochester, New York, aged 41",
    first: "Liz",
    story:
      "The woman behind Dog Day Afternoon: the 1972 bank robbery in Brooklyn was done in her name, and the film's Leon is loosely based on her. She was a friend of Brian Belovitch.",
    timeline: [
      ["1946", "Born on 19 August in Queens"],
      ["1971", "Her wedding to John Wojtowicz"],
      ["1972", "The bank robbery in Gravesend"],
      ["1975", "Dog Day Afternoon"],
      ["1987", "Dies of AIDS on 29 September, aged 41"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e10", who: "Brian Belovitch", time: "00:44:47", context: "Marriages", quote: "I know Liz Eden had a marriage, but it wasn't legal." },
    ],
  },
  // wilhelmina-ross - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Zagria blog "Wilhelmina Ross, performer"; quotes from the episode transcripts.
  "wilhelmina-ross": {
    born: "",
    died: "1991",
    diedLine: "Died 1991",
    first: "Wilhelmina",
    story:
      "The performer who sat most often for Andy Warhol's Ladies and Gentlemen in 1974. She played with the Hot Peaches and was Brian Belovitch's upstairs neighbour at the Albert Hotel; Brian helped her pick her name.",
    timeline: [
      ["1968", "In Jackie Curtis's play Amerika Cleopatra"],
      ["1973", "Joins the Hot Peaches"],
      ["1974", "Andy Warhol's Ladies and Gentlemen"],
      ["1991", "Dies"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e10", who: "Brian Belovitch", time: "00:40:49", context: "Ladies and Gentlemen", quote: "And Monique and Wilhelmina, they're in the book. They were in the Andy Warhol ... that series, the drag series that he did. And Wilhelmina lived, she was my neighbor upstairs at the Albert Hotel." },
    ],
  },
  // christine-jorgensen - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Christine Jorgensen" (read 19 Dec 2026); quotes from the episode transcripts.
  "christine-jorgensen": {
    born: "1926",
    died: "1989",
    diedLine: "Died 3 May 1989, aged 62",
    story:
      "The first trans woman to become widely known in America, after her surgery in Copenhagen made headlines in 1952. Brian Belovitch says Lucy Hicks came before her, in the 1940s.",
    timeline: [
      ["1926", "Born on 30 May in the Bronx"],
      ["1952", "Her story makes the front pages"],
      ["1953", "Goes on stage as a singer and actor"],
      ["1989", "Dies on 3 May in California, aged 62"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e10", who: "Brian Belovitch", time: "00:45:39", context: "Lucy Hicks", quote: "Before Christine Jorgensen, this was in the 40s." },
    ],
  },
  // anita-pallenberg - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Anita Pallenberg" (read 19 Dec 2026); quotes from the episode transcripts.
  "anita-pallenberg": {
    born: "1942",
    died: "2017",
    diedLine: "Died 13 June 2017, aged 75",
    story:
      "The actor, model and It girl of the 1960s, in Performance and Barbarella, close to the Rolling Stones. James St. James puts Bebe Buell with her, Marianne Faithfull and Jerry Hall.",
    timeline: [
      ["1942", "Born on 6 April in Rome"],
      ["1968", "Barbarella"],
      ["1970", "Performance"],
      ["2017", "Dies on 13 June in England, aged 75"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e03", who: "James St. James", time: "00:03:36", context: "Women of the time", quote: "There were other women of the time like Anita Pallenberg, Marianne Faithfull, Jerry Hall, Pattie Boyd, that maybe you fit in more with." },
    ],
  },
  // roy-lichtenstein - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Roy Lichtenstein" (read 19 Dec 2026); quotes from the episode transcripts.
  "roy-lichtenstein": {
    born: "1923",
    died: "1997",
    diedLine: "Died 29 September 1997, aged 73",
    story:
      "The pop artist of the comic-book paintings. He was one of the artists at One University Place before the clubs, and he came to Keith Haring's first show at Tony Shafrazi's.",
    timeline: [
      ["1923", "Born on 27 October in New York"],
      ["1961", "His first comic-book paintings"],
      ["1963", "Whaam!"],
      ["1982", "At Keith Haring's first show at Tony Shafrazi"],
      ["1997", "Dies on 29 September in New York, aged 73"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // carolyn-bessette-kennedy - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Carolyn Bessette-Kennedy"; quotes from the episode transcripts.
  "carolyn-bessette-kennedy": {
    born: "1966",
    died: "1999",
    diedLine: "Died 16 July 1999 in a plane crash off Martha's Vineyard, aged 33",
    first: "Carolyn",
    story:
      "The Calvin Klein publicist who married John F. Kennedy Jr. She lived up the block from Patricia Field's shop and shopped there while John waited outside.",
    timeline: [
      ["1966", "Born on 7 January in New York"],
      ["1990s", "Works for Calvin Klein"],
      ["1996", "Marries John F. Kennedy Jr."],
      ["1999", "Dies on 16 July with John, aged 33"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s03e01", who: "James St. James", time: "00:18:25", context: "At the shop", quote: "So he had to stand outside while Carolyn was shopping." },
    ],
  },
  // harvey-fuqua - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Harvey Fuqua"; quotes from the episode transcripts.
  "harvey-fuqua": {
    born: "1929",
    died: "2010",
    diedLine: "Died 6 July 2010 in Detroit, aged 80",
    first: "Harvey",
    story:
      "The singer of the Moonglows and a Motown producer who worked with Sylvester. He suggested that Martha Wash and Izora Armstead make records of their own, as Two Tons o' Fun.",
    timeline: [
      ["1929", "Born on 27 July in Kentucky"],
      ["1950s", "The Moonglows"],
      ["1970s", "Produces Sylvester"],
      ["1980", "Two Tons o' Fun"],
      ["2010", "Dies on 6 July in Detroit, aged 80"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s03e02", who: "Martha Wash", time: "00:14:10", context: "Two Tons o' Fun", quote: "Because Harvey was the one who suggested it, Harvey Fuqua, our producer." },
    ],
  },
  // moi-renee - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Moi Renée" via WebFetch; quotes from the episode transcripts.
  "moi-renee": {
    born: "",
    died: "1997",
    diedLine: "Died 1997",
    first: "Renée",
    story:
      "The singer from Jamaica of Miss Honey, a 1992 ballroom record played at every ball and tea dance. Beyoncé used it on Renaissance, and Kevin Aviance cried hearing her at the end of the same track as his.",
    timeline: [
      ["1992", "Miss Honey"],
      ["1997", "Dies"],
      ["2022", "Beyoncé samples Miss Honey on Renaissance"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s03e03", who: "Kevin Aviance", time: "00:43:04", context: "Renaissance", quote: "Because Renée, if she was around, she would live for it. She would have been like, yes, darling, you in the front, and me on the end, darling. It's perfect. I can hear her." },
    ],
  },
  // quincy-jones - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Quincy Jones"; quotes from the episode transcripts.
  "quincy-jones": {
    born: "1933",
    died: "2024",
    diedLine: "Died 3 November 2024 in Los Angeles, aged 91",
    first: "Quincy",
    story:
      "The producer of Thriller. He sent Man Parrish the Speed Demon tracks to remix.",
    timeline: [
      ["1933", "Born on 14 March in Chicago"],
      ["1982", "Thriller with Michael Jackson"],
      ["1987", "Bad"],
      ["2024", "Dies on 3 November, aged 91"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s03e04", who: "Man Parrish", time: "00:54:10", context: "Speed Demon", quote: "About two weeks later, I got a call from Quincy Jones, Q West, and they sent the tracks over." },
    ],
  },
  // rudolf-nureyev - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Rudolf Nureyev"; quotes from the episode transcripts.
  "rudolf-nureyev": {
    born: "1938",
    died: "1993",
    diedLine: "Died 6 January 1993 in Paris, aged 54",
    first: "Nureyev",
    story:
      "The Russian ballet star who defected in 1961. He came to Aux Puces, as James St. James says.",
    timeline: [
      ["1938", "Born on 17 March in Russia"],
      ["1961", "Defects in Paris"],
      ["1962", "Partners Margot Fonteyn"],
      ["1983", "Director of the Paris Opera Ballet"],
      ["1993", "Dies on 6 January in Paris, aged 54"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // jimmy-durante - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Jimmy Durante"; quotes from the episode transcripts.
  "jimmy-durante": {
    born: "1893",
    died: "1980",
    diedLine: "Died 29 January 1980 in California, aged 86",
    story:
      "The comedian with the big nose and the gravel voice. He played the Copacabana in the 1950s, and as a young man he was on the Coney Island bill when Mae West started out.",
    timeline: [
      ["1893", "Born on 10 February in New York"],
      ["1910s", "Plays Coney Island"],
      ["1950s", "At the Copacabana"],
      ["1980", "Dies on 29 January, aged 86"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // dash-snow - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Dash Snow" (read 19 Dec 2026); quotes from the episode transcripts.
  "dash-snow": {
    born: "1981",
    died: "2009",
    diedLine: "Died 13 July 2009, aged 27",
    story:
      "The downtown artist and photographer. The Dash Snow crowd was part of the scene Cat Marnell came up in.",
    timeline: [
      ["1981", "Born on 27 July in New York"],
      ["2000s", "Downtown artist and photographer"],
      ["2009", "Dies on 13 July in New York, aged 27"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // tura-satana - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Tura Satana" (read 19 Dec 2026); quotes from the episode transcripts.
  "tura-satana": {
    born: "1938",
    died: "2011",
    diedLine: "Died 4 February 2011, aged 72",
    story:
      "The actor of Faster, Pussycat! Kill! Kill! She came to Squeezebox on the same night as Goldie Hawn.",
    timeline: [
      ["1938", "Born on 10 July in Japan"],
      ["1965", "Faster, Pussycat! Kill! Kill!"],
      ["1990s", "At Squeezebox"],
      ["2011", "Dies on 4 February in Reno, aged 72"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s03e10", who: "James St. James", time: "00:41:04", context: "At Squeezebox", quote: "Goldie Hawn came and Tura Satana. It was like Goldie Hawn and Tura Satana in the same room." },
    ],
  },
  // queen-elizabeth-the-queen-mother - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Queen Elizabeth the Queen Mother" (read 19 Dec 2026); quotes from the episode transcripts.
  "queen-elizabeth-the-queen-mother": {
    born: "1900",
    died: "2002",
    diedLine: "Died 30 March 2002, aged 101",
    first: "the Queen Mother",
    story:
      "The wife of King George VI and mother of Queen Elizabeth II. She was at Daphne Guinness's grandmother's 90th birthday party at Claridge's.",
    timeline: [
      ["1900", "Born on 4 August"],
      ["1936", "Becomes queen"],
      ["1952", "Queen Mother"],
      ["2002", "Dies on 30 March, aged 101"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // barry-white - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Barry White" (read 19 Dec 2026); quotes from the episode transcripts.
  "barry-white": {
    born: "1944",
    died: "2003",
    diedLine: "Died 4 July 2003, aged 58",
    story:
      "The soul singer with the deep voice. One of Kim Hastreiter's favourite early Paper covers was Barry White, Mickey Boardman says.",
    timeline: [
      ["1944", "Born on 12 September in Texas"],
      ["1974", "Can't Get Enough of Your Love, Babe"],
      ["Early days", "On one of Paper's first covers"],
      ["2003", "Dies on 4 July in Los Angeles, aged 58"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // marcel-marceau - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Marcel Marceau" (read 19 Dec 2026); quotes from the episode transcripts.
  "marcel-marceau": {
    born: "1923",
    died: "2007",
    diedLine: "Died 22 September 2007, aged 84",
    first: "Marceau",
    story:
      "The French mime artist of Bip the Clown. Bebe Buell counts him, Jayne County and Andy Warhol among David Bowie's real influences.",
    timeline: [
      ["1923", "Born on 22 March in Strasbourg"],
      ["1947", "Creates Bip the Clown"],
      ["1960s", "Tours the world"],
      ["2007", "Dies on 22 September in France, aged 84"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e03", who: "Bebe Buell", time: "00:24:12", context: "Bowie's influences", quote: "Well, I think the influences were more Marcel Marceau, Jayne County, Andy Warhol." },
    ],
  },
  // eberhard-and-phyllis-kronhausen - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Eberhard and Phyllis Kronhausen" (read 19 Dec 2026); quotes from the episode transcripts.
  "eberhard-and-phyllis-kronhausen": {
    born: "1915",
    died: "2012",
    diedLine: "Eberhard died 2009, Phyllis 2012",
    first: "the Kronhausens",
    story:
      "The husband-and-wife writers and collectors, active in the 1960s and 1970s. Dustin Pittman names them in his story of the Grove Press film festival.",
    timeline: [
      ["1915", "Eberhard born"],
      ["1929", "Phyllis born"],
      ["1960s", "Their books and art collection"],
      ["2009", "Eberhard dies"],
      ["2012", "Phyllis dies"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // david-johansen - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "David Johansen" (read 19 Dec 2026); quotes from the episode transcripts.
  "david-johansen": {
    born: "1950",
    died: "2025",
    diedLine: "Died 28 February 2025, aged 75",
    story:
      "The singer of the New York Dolls, who also sang as Buster Poindexter. He was a rock friend of Dustin Pittman's from the struggling days and wrote the foreword to Dustin's book.",
    timeline: [
      ["1950", "Born on 9 January on Staten Island"],
      ["1971", "The New York Dolls"],
      ["1987", "Hot Hot Hot, as Buster Poindexter"],
      ["2025", "Dies on 28 February in New York, aged 75"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // blossom-dearie - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Blossom Dearie" (read 19 Dec 2026); quotes from the episode transcripts.
  "blossom-dearie": {
    born: "1924",
    died: "2009",
    diedLine: "Died 7 February 2009, aged 84",
    story:
      "The jazz singer and pianist with the light, girlish voice. Dustin Pittman loved seeing her cabaret act, and James St. James loves her too.",
    timeline: [
      ["1924", "Born on 28 April in New York State"],
      ["1950s", "Sings in Paris and New York"],
      ["1970s", "Plays the New York cabarets"],
      ["2009", "Dies on 7 February in New York, aged 84"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e05", who: "James St. James", time: "00:47:47", context: "Her cabaret act", quote: "I love Blossom Dearie." },
    ],
  },
  // betty-ford - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Betty Ford" (read 19 Dec 2026); quotes from the episode transcripts.
  "betty-ford": {
    born: "1918",
    died: "2011",
    diedLine: "Died 8 July 2011, aged 93",
    first: "Betty",
    story:
      "The First Lady who spoke openly about breast cancer and started the Betty Ford Center. She was one of the people at the Studio 54 tables, as James St. James lists them.",
    timeline: [
      ["1918", "Born on 8 April in Chicago"],
      ["1974", "Becomes First Lady"],
      ["1982", "Opens the Betty Ford Center"],
      ["2011", "Dies on 8 July in California, aged 93"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e06", who: "James St. James", time: "00:13:28", context: "Studio 54", quote: "Did you dance with Liza and talk to Betty Ford and Grace Jones and all of the tables?" },
    ],
  },
  // larry-legaspi - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Larry LeGaspi" (read 19 Dec 2026); quotes from the episode transcripts.
  "larry-legaspi": {
    born: "1950",
    died: "2001",
    diedLine: "Died 26 April 2001, aged 50",
    story:
      "The designer behind the space-age looks of Labelle, Kiss, Grace Jones and Funkadelic. Lauren Ezersky went to his showroom with a couple of hundred dollars, and he gave her a top, a skirt and a cocoon she lived in. A legend, she says.",
    timeline: [
      ["1950", "Born on 25 June"],
      ["1974", "Dresses Labelle"],
      ["1970s", "Kiss and Funkadelic"],
      ["2001", "Dies on 26 April, aged 50"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // john-bates - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "John Bates (designer)" (read 19 Dec 2026); quotes from the episode transcripts.
  "john-bates": {
    born: "1935",
    died: "2022",
    diedLine: "Died 5 June 2022, aged 87",
    story:
      "The British designer of the 1960s who dressed Diana Rigg in The Avengers, working as Jean Varon. Lauren Ezersky talked her way into his New York showroom and bought a dress wholesale.",
    timeline: [
      ["1935", "Born on 11 January in England"],
      ["1965", "Dresses Diana Rigg in The Avengers"],
      ["1960s", "The Jean Varon label"],
      ["2022", "Dies on 5 June, aged 87"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e06", who: "Lauren Ezersky", time: "00:16:12", context: "The Avengers designer", quote: "There was a guy, oh my God, he did all the clothing for, what's the Avengers? Do you remember Diana Rigg? John Bates, he was British, John Bates." },
    ],
  },
  // bill-blass - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Bill Blass" (read 19 Dec 2026); quotes from the episode transcripts.
  "bill-blass": {
    born: "1922",
    died: "2002",
    diedLine: "Died 12 June 2002, aged 79",
    story:
      "The New York designer of polished American clothes. Trey Speegle borrowed a $5,000 sequin Bill Blass dress from the Vogue closet, and William Norwich says he started the Fête de Famille AIDS street fair with Glenn Bernbaum.",
    timeline: [
      ["1922", "Born on 22 June in Indiana"],
      ["1970", "Buys the company and puts his name on it"],
      ["1980s", "Starts the Fête de Famille for AIDS research"],
      ["2002", "Dies on 12 June in Connecticut, aged 79"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e07", who: "Trey Speegle", time: "00:17:20", context: "Looking good", quote: "I would borrow like a $5,000 sequin Bill Blass dress and, you know, do my makeup and have, you know, earrings and gold lizard shoes on." },
    ],
  },
  // h-r-giger - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "H. R. Giger" (read 19 Dec 2026); quotes from the episode transcripts.
  "h-r-giger": {
    born: "1940",
    died: "2014",
    diedLine: "Died 12 May 2014, aged 74",
    first: "Giger",
    story:
      "The Swiss artist who designed the creature in Alien. He did a room at Club USA and some of its furniture.",
    timeline: [
      ["1940", "Born on 5 February in Switzerland"],
      ["1979", "Alien"],
      ["1992", "The Giger room at Club USA"],
      ["2014", "Dies on 12 May in Zurich, aged 74"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s06e02", who: "Christina Visca", time: "00:36:31", context: "Club USA", quote: "You had the Mugler room upstairs that Thierry Mugler designed. You had the Gaultier room that he designed. You had H.R. Giger designed some of the furniture." },
    ],
  },
  // jack-lemmon - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Jack Lemmon" (read 19 Dec 2026); quotes from the episode transcripts.
  "jack-lemmon": {
    born: "1925",
    died: "2001",
    diedLine: "Died 27 June 2001, aged 76",
    story:
      "The actor of Some Like It Hot and The Apartment. He starred in Missing, and The Out of Towners with him gave Ann Magnuson one of her first pictures of New York.",
    timeline: [
      ["1925", "Born on 8 February in Boston"],
      ["1959", "Some Like It Hot"],
      ["1970", "The Out of Towners"],
      ["1982", "Missing"],
      ["2001", "Dies on 27 June in Los Angeles, aged 76"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e10", who: "Ann Magnuson", time: "00:13:56", context: "First impressions of New York", quote: "One of my first impressions of New York was from that movie The Out of Towners with Jack Lemmon." },
    ],
  },
  // carrie-fisher - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Carrie Fisher" (read 19 Dec 2026); quotes from the episode transcripts.
  "carrie-fisher": {
    born: "1956",
    died: "2016",
    diedLine: "Died 27 December 2016, aged 60",
    story:
      "Princess Leia in Star Wars, and a writer. She was at Madonna's wedding, where Susan Seidelman's date spent the day flirting with her, and Nell Campbell thinks she was at the AIDS benefit night.",
    timeline: [
      ["1956", "Born on 21 October in Beverly Hills"],
      ["1977", "Star Wars"],
      ["1985", "At Madonna's wedding"],
      ["1987", "Postcards from the Edge"],
      ["2016", "Dies on 27 December, aged 60"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e09", who: "Susan Seidelman", time: "00:44:52", context: "Madonna's wedding", quote: "I was probably star struck, oh there's Tom Cruise, you know. Cher, I think she was there too, you know. Princess Leia, who my date was busy..." },
    ],
  },
  // helen-keller - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Helen Keller" (read 19 Dec 2026); quotes from the episode transcripts.
  "helen-keller": {
    born: "1880",
    died: "1968",
    diedLine: "Died 1 June 1968, aged 87",
    first: "Helen",
    story:
      "The deafblind author and activist. Ann Magnuson played her in The Miracle Worker in community theatre, to rave reviews.",
    timeline: [
      ["1880", "Born on 27 June in Alabama"],
      ["1904", "Graduates from Radcliffe"],
      ["1959", "The Miracle Worker on Broadway"],
      ["1968", "Dies on 1 June in Connecticut, aged 87"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e10", who: "Ann Magnuson", time: "00:05:06", context: "Community theatre", quote: "I played Helen Keller in The Miracle Worker to rave reviews. And that was a great part for a teenage girl." },
    ],
  },
  // marjorie-gross - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Marjorie Gross" (read 19 Dec 2026); quotes from the episode transcripts.
  "marjorie-gross": {
    born: "1956",
    died: "1996",
    diedLine: "Died 7 June 1996, aged 40",
    story:
      "The stand-up comic who became a writer for Seinfeld and The Larry Sanders Show. She was the one comic Ann Magnuson liked when she scouted uptown clubs for a Club 57 comedy night; they became friends, and she told Marc Shaiman and Scott Wittman about the club.",
    timeline: [
      ["1956", "Born on 18 April in Toronto"],
      ["1980", "Ann Magnuson finds her at an uptown comedy club"],
      ["1990s", "Writes for Seinfeld"],
      ["1996", "Dies on 7 June in Los Angeles, aged 40"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e10", who: "Ann Magnuson", time: "00:42:47", context: "Scouting talent", quote: "And I thought all of it was completely square, and they were mostly guys. But this woman, Marge Gross, appeared and she was hilarious." },
    ],
  },
  // tony-scott - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Tony Scott" (read 19 Dec 2026); quotes from the episode transcripts.
  "tony-scott": {
    born: "1944",
    died: "2012",
    diedLine: "Died 19 August 2012, aged 68",
    story:
      "The British director of The Hunger, Top Gun and True Romance. He cast Ann Magnuson in The Hunger.",
    timeline: [
      ["1944", "Born on 21 June in England"],
      ["1983", "The Hunger"],
      ["1986", "Top Gun"],
      ["1993", "True Romance"],
      ["2012", "Dies on 19 August in Los Angeles, aged 68"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // akira-kurosawa - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Akira Kurosawa" (read 19 Dec 2026); quotes from the episode transcripts.
  "akira-kurosawa": {
    born: "1910",
    died: "1998",
    diedLine: "Died 6 September 1998, aged 88",
    first: "Kurosawa",
    story:
      "The Japanese director of Seven Samurai and Ran. His films in the Janus catalogue opened up cinema for Ann Magnuson before college.",
    timeline: [
      ["1910", "Born on 23 March in Tokyo"],
      ["1950", "Rashomon"],
      ["1954", "Seven Samurai"],
      ["1985", "Ran"],
      ["1998", "Dies on 6 September in Tokyo, aged 88"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // ella-wesner - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Ella Wesner" (read 19 Dec 2026); quotes from the episode transcripts.
  "ella-wesner": {
    born: "1841",
    died: "1917",
    diedLine: "Died 10 November 1917, aged 76",
    story:
      "A celebrated male impersonator of the Gilded Age. Napoleon Sarony photographed her as the face of Little Beauty cigarettes, Elyssa Maxx Goodman says.",
    timeline: [
      ["1841", "Born on 29 May in Philadelphia"],
      ["1870s", "Star male impersonator in vaudeville"],
      ["1917", "Dies on 10 November, aged 76"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // napoleon-sarony - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Napoléon Sarony" (read 19 Dec 2026); quotes from the episode transcripts.
  "napoleon-sarony": {
    born: "1821",
    died: "1896",
    diedLine: "Died 9 November 1896, aged 75",
    first: "Sarony",
    story:
      "The Union Square portrait photographer of the 1800s, the Mark Seliger of his time as Elyssa Maxx Goodman puts it. He took the famous photos of Oscar Wilde and of Ella Wesner.",
    timeline: [
      ["1821", "Born on 9 March in Quebec"],
      ["1866", "Opens his studio in New York"],
      ["1882", "Photographs Oscar Wilde"],
      ["1896", "Dies on 9 November in New York, aged 75"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // j-edgar-hoover - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "J. Edgar Hoover" (read 19 Dec 2026); quotes from the episode transcripts.
  "j-edgar-hoover": {
    born: "1895",
    died: "1972",
    diedLine: "Died 2 May 1972, aged 77",
    first: "Hoover",
    story:
      "The first director of the FBI, from 1935 to 1972. James St. James links the Lavender Scare, which wiped drag out of the clubs, to him and Roy Cohn.",
    timeline: [
      ["1895", "Born on 1 January in Washington"],
      ["1935", "First director of the FBI"],
      ["1950s", "The Lavender Scare"],
      ["1972", "Dies on 2 May in Washington, aged 77"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e11", who: "James St. James", time: "00:24:12", context: "The Lavender Scare", quote: "There was the pansy craze of the 20s and 30s, but then there was the lavender scare that comes with J. Edgar Hoover." },
    ],
  },
  // don-rickles - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Don Rickles" (read 19 Dec 2026); quotes from the episode transcripts.
  "don-rickles": {
    born: "1926",
    died: "2017",
    diedLine: "Died 6 April 2017, aged 90",
    story:
      "The insult comic. Gene Malin's act was even more like a Don Rickles, Elyssa Maxx Goodman says.",
    timeline: [
      ["1926", "Born on 8 May in Queens"],
      ["1950s", "His insult act in Las Vegas"],
      ["2017", "Dies on 6 April in Beverly Hills, aged 90"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e11", who: "Elyssa Maxx Goodman", time: "00:27:11", context: "Gene Malin", quote: "It's even more like a Don Rickles, you know." },
    ],
  },
  // sepia-gloria-swanson - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Zagria blog "Gloria Swanson (1906-1940) performer"; quotes from the episode transcripts.
  "sepia-gloria-swanson": {
    born: "1906",
    died: "1940",
    diedLine: "Died 1940, aged 33",
    first: "Gloria",
    story:
      "A performer who called herself the Sepia Gloria Swanson and lived as a woman. She won prizes at the Chicago balls in the 1920s, then headlined at the Theatrical Grill and the Ubangi Club in Harlem.",
    timeline: [
      ["1906", "Born in Atlanta"],
      ["1920s", "Prizes at the Chicago drag balls"],
      ["1933", "Moves to Harlem; headlines the Theatrical Grill"],
      ["1937", "The Ubangi Club closes"],
      ["1940", "Dies, aged 33; over 200 people come to the funeral"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // freddie-mercury - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Freddie Mercury"; quotes from the episode transcripts.
  "freddie-mercury": {
    born: "1946",
    died: "1991",
    diedLine: "Died 24 November 1991 in London, aged 45",
    first: "Freddie",
    story:
      "The singer of Queen. Before the band made it, he ran the stall opposite Nell Campbell's at Kensington Market, in tight bright trousers, talking about his band.",
    timeline: [
      ["1946", "Born on 5 September in Zanzibar"],
      ["1970", "Starts Queen; a stall at Kensington Market"],
      ["1975", "Bohemian Rhapsody"],
      ["1991", "Dies on 24 November in London, aged 45"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s05e01", who: "Nell Campbell", time: "00:03:23", context: "Kensington Market", quote: "I got this job selling frocks in Kensington Market. And there was this hilarious queen ... who had the stall opposite and he used to wear such tight trousers in bright colours usually. And we would natter away and he kept banging on about his band." },
    ],
  },
  // ruby-keeler - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Ruby Keeler"; quotes from the episode transcripts.
  "ruby-keeler": {
    born: "1909",
    died: "1993",
    diedLine: "Died 28 February 1993 in California, aged 83",
    first: "Ruby",
    story:
      "The tap-dancing star of 42nd Street. Nell Campbell did a Ruby Keeler look as Columbia in The Rocky Horror Picture Show.",
    timeline: [
      ["1909", "Born on 25 August in Canada"],
      ["1933", "42nd Street"],
      ["1971", "Back on Broadway in No, No, Nanette"],
      ["1993", "Dies on 28 February, aged 83"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s05e01", who: "James St. James", time: "00:08:39", context: "Rocky Horror", quote: "The look of Rocky Horror, of all the actors in it, you said that you were doing like a Ruby Keeler thing." },
    ],
  },
  // amy-winehouse - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Amy Winehouse"; quotes from the episode transcripts.
  "amy-winehouse": {
    born: "1983",
    died: "2011",
    diedLine: "Died 23 July 2011 in London, aged 27",
    first: "Amy",
    story:
      "The singer of Back to Black. She was Jodie Harsh's best friend in the Camden years; they lived close and were always at each other's houses.",
    timeline: [
      ["1983", "Born on 14 September in London"],
      ["2003", "Frank"],
      ["2006", "Back to Black"],
      ["2000s", "Camden, with Jodie Harsh"],
      ["2011", "Dies on 23 July in London, aged 27"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s05e02", who: "Jodie Harsh", time: "00:38:57", context: "In Camden", quote: "And I actually lived quite close to her as well. So we'd see each other all the time." },
      { episode: "s05e02", who: "Jodie Harsh", time: "00:40:47", context: "Who she was", quote: "Yeah, very sweet, very caring." },
    ],
  },
  // yvonne-craig - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Yvonne Craig"; quotes from the episode transcripts.
  "yvonne-craig": {
    born: "1937",
    died: "2015",
    diedLine: "Died 17 August 2015 in California, aged 78",
    first: "Yvonne",
    story:
      "The actor who was Batgirl on the 1960s Batman show. The Club Kids gave her one of their nightlife awards, as James St. James remembers.",
    timeline: [
      ["1937", "Born on 16 May in Illinois"],
      ["1967", "Batgirl on Batman"],
      ["1990s", "Gets a Club Kid nightlife award"],
      ["2015", "Dies on 17 August, aged 78"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s05e03", who: "James St. James", time: "00:38:29", context: "The nightlife awards", quote: "They would do the nightlife awards where they would get some like TV star from the 50s or 60s or something like that, and they'd come and give them an award. And there was like Batgirl, I remember Yvonne Craig did it once." },
    ],
  },
  // cliff-raven - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Cliff Raven"; quotes from the episode transcripts.
  "cliff-raven": {
    born: "1932",
    died: "2001",
    diedLine: "Died 2001",
    first: "Cliff",
    story:
      "A legendary tattoo artist, one of the first to bring Japanese-style work to American tattooing. Nick Egan got his first tattoo at his shop on the Sunset Strip.",
    timeline: [
      ["1932", "Born"],
      ["1960s", "Tattoos in Chicago"],
      ["1970s", "His shop on the Sunset Strip"],
      ["2001", "Dies"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s05e04", who: "Nick Egan", time: "00:04:48", context: "His first tattoo", quote: "And right across the street was Cliff Raven tattoos. And Cliff Raven is a legendary tattoo artist." },
    ],
  },
  // sam-wagstaff - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Sam Wagstaff"; quotes from the episode transcripts.
  "sam-wagstaff": {
    born: "1921",
    died: "1987",
    diedLine: "Died 14 January 1987 in New York, aged 65",
    first: "Sam",
    story:
      "The curator and collector who championed photography as art, Robert Mapplethorpe's partner and patron. He is in Fenton Bailey and Randy Barbato's Mapplethorpe film; Fenton says Sam was the nicer one.",
    timeline: [
      ["1921", "Born on 4 November in New York"],
      ["1972", "Meets Robert Mapplethorpe"],
      ["1970s", "Builds his photography collection"],
      ["1987", "Dies of AIDS on 14 January, aged 65"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // john-ashbery - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "John Ashbery"; quotes from the episode transcripts.
  "john-ashbery": {
    born: "1927",
    died: "2017",
    diedLine: "Died 3 September 2017 in New York State, aged 90",
    first: "Ashbery",
    story:
      "The poet of Self-Portrait in a Convex Mirror. He was at the dinner with Joe Brainard and James Schuyler that Brad Gooch went to at 19, where no one spoke.",
    timeline: [
      ["1927", "Born on 28 July in Rochester"],
      ["1975", "Self-Portrait in a Convex Mirror"],
      ["1976", "Pulitzer Prize"],
      ["2017", "Dies on 3 September, aged 90"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // charles-osgood - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Charles Osgood"; quotes from the episode transcripts.
  "charles-osgood": {
    born: "1933",
    died: "2024",
    diedLine: "Died 23 January 2024 in New Jersey, aged 91",
    story:
      "The CBS newsman with the bow tie. He narrated the CBS piece on Keith Haring's first show.",
    timeline: [
      ["1933", "Born on 8 January in the Bronx"],
      ["1971", "Joins CBS News"],
      ["1982", "The CBS piece on Keith Haring"],
      ["1994", "Hosts CBS Sunday Morning"],
      ["2024", "Dies on 23 January, aged 91"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // jessye-norman - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Jessye Norman"; quotes from the episode transcripts.
  "jessye-norman": {
    born: "1945",
    died: "2019",
    diedLine: "Died 30 September 2019 in New York, aged 74",
    first: "Jessye",
    story:
      "The opera singer. She sang at Keith Haring's memorial in 1990.",
    timeline: [
      ["1945", "Born on 15 September in Augusta, Georgia"],
      ["1969", "Opera debut in Berlin"],
      ["1983", "At the Met"],
      ["1990", "Sings at Keith Haring's memorial"],
      ["2019", "Dies on 30 September, aged 74"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s05e05", who: "James St. James", time: "01:12:32", context: "Keith's memorial", quote: "Jessye Norman, I mean, it's like that's huge. It's like bigger than Warhol's memorial." },
    ],
  },
  // gore-vidal - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Gore Vidal" (read 19 Dec 2026); quotes from the episode transcripts.
  "gore-vidal": {
    born: "1925",
    died: "2012",
    diedLine: "Died 31 July 2012, aged 86",
    story:
      "The novelist and essayist of Myra Breckinridge. He was part of the literary circle Christopher Makos fell into when he first came to New York.",
    timeline: [
      ["1925", "Born on 3 October at West Point"],
      ["1948", "The City and the Pillar"],
      ["1968", "Myra Breckinridge"],
      ["2012", "Dies on 31 July in Los Angeles, aged 86"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // pier-paolo-pasolini - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Pier Paolo Pasolini" (read 19 Dec 2026); quotes from the episode transcripts.
  "pier-paolo-pasolini": {
    born: "1922",
    died: "1975",
    diedLine: "Died 2 November 1975, aged 53",
    first: "Pasolini",
    story:
      "The Italian poet and director of The Gospel According to St. Matthew and Salò. Christopher Makos took his portrait not long before he was killed in 1975.",
    timeline: [
      ["1922", "Born on 5 March in Bologna"],
      ["1964", "The Gospel According to St. Matthew"],
      ["1975", "Photographed by Christopher Makos"],
      ["1975", "Killed on 2 November near Rome, aged 53"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // arturo-vega - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Arturo Vega" (read 19 Dec 2026); quotes from the episode transcripts.
  "arturo-vega": {
    born: "1947",
    died: "2013",
    diedLine: "Died 8 June 2013, aged 65",
    story:
      "The artist who designed the Ramones' logo and ran their lights. He turned Tish and Snooky on to a shop on 14th Street full of 1950s and 1960s sharkskin suits with the tags still on.",
    timeline: [
      ["1947", "Born on 13 October in Mexico"],
      ["1975", "Designs the Ramones' logo"],
      ["1970s", "Lighting man for the Ramones"],
      ["2013", "Dies on 8 June in New York, aged 65"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s05e10", who: "Tish & Snooky", time: "00:12:17", context: "The 14th Street shop", quote: "Arturo Vega, who did the lighting for the Ramones. He was the one who turned us on to this place on Fourteenth Street." },
    ],
  },
  // donald-suggs - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Gay City News "Donald Suggs is Dead at 51"; quotes from the episode transcripts.
  "donald-suggs": {
    born: "",
    died: "2012",
    diedLine: "Died 7 October 2012, aged 51",
    first: "Donald",
    story:
      "The writer and activist, a Village Voice editor and associate director of GLAAD. His Village Voice piece on voguing and the balls came out alongside Chi Chi Valenti's; they were researching at the same balls.",
    timeline: [
      ["1980s", "Writes for the Village Voice"],
      ["Late 1980s", "His Village Voice piece on voguing and the balls"],
      ["1990s", "GLAAD"],
      ["2012", "Dies on 7 October, aged 51"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // lucian-freud - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Lucian Freud"; quotes from the episode transcripts.
  "lucian-freud": {
    born: "1922",
    died: "2011",
    diedLine: "Died 20 July 2011 in London, aged 88",
    first: "Freud",
    story:
      "The British painter of portraits and nudes. Towards the end of his life Leigh Bowery was modelling for him, and Desi Santiago thinks Leigh would have crossed over to the art world.",
    timeline: [
      ["1922", "Born on 8 December in Berlin"],
      ["1933", "Moves to England"],
      ["1990", "Starts painting Leigh Bowery"],
      ["2011", "Dies on 20 July in London, aged 88"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s06e09", who: "Desi Santiago", time: "00:21:08", context: "Leigh Bowery", quote: "Towards the end, he was modeling with like Lucian Freud, right?" },
    ],
  },
  // bob-mackie - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Bob Mackie" via WebFetch; quotes from the episode transcripts.
  "bob-mackie": {
    born: "1939",
    died: "2026",
    diedLine: "Died 14 September 2026 in Palm Springs, aged 87",
    first: "Bob",
    story:
      "The designer of Cher's and Carol Burnett's famous outfits. Lil' Kenny says he is a direct result of Bob Mackie, and wrote him a letter for The Artist's Way.",
    timeline: [
      ["1939", "Born on 24 March in California"],
      ["1967", "The Carol Burnett Show"],
      ["1971", "Dresses Cher for The Sonny & Cher Comedy Hour"],
      ["1974", "Cher's Met Gala dress"],
      ["2026", "Dies on 14 September, aged 87"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s06e10", who: "Kenneth Hash aka Lil' Kenny", time: "00:15:26", context: "His childhood hero", quote: "He was my thing. And when I did The Artist's Way, you have to write a letter to someone that changed their childhood. And so I have a letter that I wrote for The Artist's Way to Bob Mackie." },
    ],
  },
  // humphrey-bogart - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Humphrey Bogart" (read 19 Dec 2026); quotes from the episode transcripts.
  "humphrey-bogart": {
    born: "1899",
    died: "1957",
    diedLine: "Died 14 January 1957 in Los Angeles, aged 57",
    story:
      "The film star of Casablanca and The Maltese Falcon. Dianne Brill uses him for the trench-coated Belgian of her story.",
    timeline: [
      ["1899", "Born on 25 December in New York"],
      ["1941", "The Maltese Falcon"],
      ["1942", "Casablanca"],
      ["1957", "Dies on 14 January, aged 57"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // william-holden - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "William Holden"; quotes from the episode transcripts.
  "william-holden": {
    born: "1918",
    died: "1981",
    diedLine: "Died 12 November 1981 in California, aged 63",
    story:
      "The film star of Sunset Boulevard. Michael Musto felt like him in Sunset Boulevard, out on the town with Sylvia Miles.",
    timeline: [
      ["1918", "Born on 17 April in Illinois"],
      ["1950", "Sunset Boulevard"],
      ["1953", "Oscar for Stalag 17"],
      ["1976", "Network"],
      ["1981", "Dies on 12 November, aged 63"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s01e02", who: "Michael Musto", time: "00:09:07", context: "Out with Sylvia Miles", quote: "Nobody worked a room like Sylvia and she knew everyone and she introduced me to Bob Colacello. As a result, I started writing for Interview. The only downside was I started to feel like William Holden in Sunset Boulevard." },
    ],
  },
  // john-simon - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "John Simon (critic)"; quotes from the episode transcripts.
  "john-simon": {
    born: "1925",
    died: "2019",
    diedLine: "Died 24 November 2019 in New York, aged 94",
    story:
      "The theatre and film critic of New York magazine, known for harsh reviews. Sylvia Miles dumped a plate of pasta on him for calling her a gatecrasher.",
    timeline: [
      ["1925", "Born on 12 May in Yugoslavia"],
      ["1968", "Theatre critic at New York magazine"],
      ["1970s", "Sylvia Miles and the plate of pasta"],
      ["2019", "Dies on 24 November, aged 94"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // mitzi-gaynor - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Mitzi Gaynor"; quotes from the episode transcripts.
  "mitzi-gaynor": {
    born: "1931",
    died: "2024",
    diedLine: "Died 17 October 2024 in Los Angeles, aged 93",
    first: "Mitzi",
    story:
      "The singer and dancer of South Pacific. Michael Musto compares Dianne Brill to her.",
    timeline: [
      ["1931", "Born on 4 September in Chicago"],
      ["1958", "South Pacific"],
      ["1960s", "Her TV specials and Las Vegas shows"],
      ["2024", "Dies on 17 October, aged 93"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // richard-burton - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Richard Burton"; quotes from the episode transcripts.
  "richard-burton": {
    born: "1925",
    died: "1984",
    diedLine: "Died 5 August 1984 in Switzerland, aged 58",
    story:
      "The Welsh actor of Cleopatra and Who's Afraid of Virginia Woolf?, twice married to Elizabeth Taylor. Michael Musto mentions a photo of him with Taylor.",
    timeline: [
      ["1925", "Born on 10 November in Wales"],
      ["1963", "Cleopatra"],
      ["1964", "Marries Elizabeth Taylor"],
      ["1966", "Who's Afraid of Virginia Woolf?"],
      ["1984", "Dies on 5 August, aged 58"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // lena-horne - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Lena Horne"; quotes from the episode transcripts.
  "lena-horne": {
    born: "1917",
    died: "2010",
    diedLine: "Died 9 May 2010 in New York, aged 92",
    first: "Lena",
    story:
      "The singer and actor of Stormy Weather. She told Lisa Edelstein she looked fabulous in James St. James's red dress, at a party in the basement of the Tunnel.",
    timeline: [
      ["1917", "Born on 30 June in Brooklyn"],
      ["1943", "Stormy Weather"],
      ["1981", "Lena Horne: The Lady and Her Music on Broadway"],
      ["1980s", "At the party at the Tunnel"],
      ["2010", "Dies on 9 May, aged 92"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // claudette-colbert - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Claudette Colbert"; quotes from the episode transcripts.
  "claudette-colbert": {
    born: "1903",
    died: "1996",
    diedLine: "Died 30 July 1996 in Barbados, aged 92",
    story:
      "The film star of It Happened One Night. She was at Andy Warhol's memorial in 1987.",
    timeline: [
      ["1903", "Born on 13 September in France"],
      ["1934", "Oscar for It Happened One Night"],
      ["1987", "At Andy Warhol's memorial"],
      ["1996", "Dies on 30 July, aged 92"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // irene-worth - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Irene Worth"; quotes from the episode transcripts.
  "irene-worth": {
    born: "1916",
    died: "2002",
    diedLine: "Died 9 March 2002 in New York, aged 85",
    first: "Irene",
    story:
      "The stage star, with three Tony awards. She was at Andy Warhol's memorial in 1987.",
    timeline: [
      ["1916", "Born on 23 June in Nebraska"],
      ["1965", "Tony for Tiny Alice"],
      ["1987", "At Andy Warhol's memorial"],
      ["2002", "Dies on 9 March, aged 85"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // dominick-dunne - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Dominick Dunne"; quotes from the episode transcripts.
  "dominick-dunne": {
    born: "1925",
    died: "2009",
    diedLine: "Died 26 August 2009 in New York, aged 83",
    story:
      "The Vanity Fair writer who covered the big trials and society. He was at the party after Andy Warhol's memorial.",
    timeline: [
      ["1925", "Born on 29 October in Connecticut"],
      ["1984", "Starts writing for Vanity Fair"],
      ["1987", "At the party after Andy Warhol's memorial"],
      ["2009", "Dies on 26 August, aged 83"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // monique-van-vooren - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Monique van Vooren"; quotes from the episode transcripts.
  "monique-van-vooren": {
    born: "1927",
    died: "2020",
    diedLine: "Died 24 January 2020 in New York, aged 92",
    first: "Monique",
    story:
      "The Belgian actor and singer of Flesh for Frankenstein. She was at the party after Andy Warhol's memorial.",
    timeline: [
      ["1927", "Born on 25 March in Brussels"],
      ["1973", "Flesh for Frankenstein"],
      ["1987", "At the party after Andy Warhol's memorial"],
      ["2020", "Dies on 24 January, aged 92"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // ahmet-ertegun - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Ahmet Ertegun" (read 19 Dec 2026); quotes from the episode transcripts.
  "ahmet-ertegun": {
    born: "1923",
    died: "2006",
    diedLine: "Died 14 December 2006, aged 83",
    first: "Ahmet",
    story:
      "The founder of Atlantic Records and one of the men behind the Rock and Roll Hall of Fame. He was at Andy Warhol's memorial.",
    timeline: [
      ["1923", "Born on 31 July in Istanbul"],
      ["1947", "Starts Atlantic Records"],
      ["1987", "At Andy Warhol's memorial"],
      ["2006", "Dies on 14 December in New York, aged 83"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // ivan-boesky - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Ivan Boesky" (read 19 Dec 2026); quotes from the episode transcripts.
  "ivan-boesky": {
    born: "1937",
    died: "2024",
    diedLine: "Died 20 May 2024, aged 87",
    story:
      "The Wall Street trader at the centre of the 1980s insider trading scandal. Fenton Bailey remembers Rudolph Giuliani prosecuting him.",
    timeline: [
      ["1937", "Born on 6 March in Detroit"],
      ["1986", "Pleads guilty to insider trading"],
      ["2024", "Dies on 20 May in San Diego, aged 87"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s01e04", who: "Fenton Bailey", time: "00:40:42", context: "Giuliani", quote: "Because I know about Rudolph Giuliani from his days as the district attorney, going against Ivan Boesky and Michael Milken and all those Wall Street characters." },
    ],
  },
  // ed-sullivan - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Ed Sullivan" (read 19 Dec 2026); quotes from the episode transcripts.
  "ed-sullivan": {
    born: "1901",
    died: "1974",
    diedLine: "Died 13 October 1974, aged 73",
    story:
      "The TV host of The Ed Sullivan Show. Peter Gatien felt like the plate-spinner on his show, running between his four clubs.",
    timeline: [
      ["1901", "Born on 28 September in New York"],
      ["1948", "The Ed Sullivan Show starts"],
      ["1964", "The Beatles on his show"],
      ["1974", "Dies on 13 October, aged 73"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // gloria-steinem - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Gloria Steinem" (read 19 Dec 2026); quotes from the episode transcripts.
  "gloria-steinem": {
    born: "1934",
    died: "2026",
    diedLine: "Died 2 September 2026, aged 92",
    first: "Gloria",
    story:
      "The journalist and feminist leader who started Ms. magazine. Waltpaper describes the witch who ran the occult shop in Norfolk as a Gloria Steinem type of witch.",
    timeline: [
      ["1934", "Born on 25 March in Ohio"],
      ["1963", "A Bunny's Tale"],
      ["1972", "Starts Ms. magazine"],
      ["2026", "Dies on 2 September, aged 92"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s01e06", who: "Waltpaper", time: "00:11:01", context: "The occult shop", quote: "There was a witch who ran the store. You know, she was sort of like a Gloria Steinem type of witch. She was really beautiful." },
    ],
  },
  // eve-babitz - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Eve Babitz" (read 19 Dec 2026); quotes from the episode transcripts.
  "eve-babitz": {
    born: "1943",
    died: "2021",
    diedLine: "Died 17 December 2021, aged 78",
    story:
      "The Los Angeles writer and It girl of the 1960s and 1970s. Rudolf Piper has just found her book about Fiorucci, which he says reads like science fiction today.",
    timeline: [
      ["1943", "Born on 13 May in Hollywood"],
      ["1974", "Eve's Hollywood"],
      ["1979", "Sex and Rage"],
      ["2021", "Dies on 17 December in Los Angeles, aged 78"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s01e07", who: "Rudolf Piper", time: "00:18:17", context: "Her Fiorucci book", quote: "I just discovered this book by Eve Babitz. She is an LA journalist. She used to be an it girl in LA in the 60s and 70s. Then she became a writer." },
    ],
  },
  // wilhelm-reich - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Wilhelm Reich" (read 19 Dec 2026); quotes from the episode transcripts.
  "wilhelm-reich": {
    born: "1897",
    died: "1957",
    diedLine: "Died 3 November 1957, aged 60",
    first: "Reich",
    story:
      "The Austrian psychoanalyst, a follower of Freud. Rudolf Piper cites his writing on repression as a conservative tool when he talks about New York's mayors.",
    timeline: [
      ["1897", "Born on 24 March in Austria"],
      ["1933", "The Mass Psychology of Fascism"],
      ["1939", "Moves to the United States"],
      ["1957", "Dies on 3 November in prison in Pennsylvania, aged 60"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // sigmund-freud - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Sigmund Freud" (read 19 Dec 2026); quotes from the episode transcripts.
  "sigmund-freud": {
    born: "1856",
    died: "1939",
    diedLine: "Died 23 September 1939, aged 83",
    first: "Freud",
    story:
      "The Austrian founder of psychoanalysis. Rudolf Piper names him through his follower Wilhelm Reich.",
    timeline: [
      ["1856", "Born on 6 May in Moravia"],
      ["1899", "The Interpretation of Dreams"],
      ["1938", "Leaves Vienna for London"],
      ["1939", "Dies on 23 September in London, aged 83"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // henri-de-toulouse-lautrec - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Henri de Toulouse-Lautrec" (read 19 Dec 2026); quotes from the episode transcripts.
  "henri-de-toulouse-lautrec": {
    born: "1864",
    died: "1901",
    diedLine: "Died 9 September 1901, aged 36",
    first: "Toulouse-Lautrec",
    story:
      "The French painter of the Moulin Rouge and Paris nightlife. Rudolf Piper names him to show that art movements are made at night.",
    timeline: [
      ["1864", "Born on 24 November in Albi"],
      ["1889", "The Moulin Rouge opens; he paints it"],
      ["1891", "His first Moulin Rouge poster"],
      ["1901", "Dies on 9 September, aged 36"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s01e07", who: "Rudolf Piper", time: "00:59:35", context: "Art made at night", quote: "Basically most trends are created at night, and even our artistic movements, right?" },
    ],
  },
  // ann-miller - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Ann Miller" (read 19 Dec 2026); quotes from the episode transcripts.
  "ann-miller": {
    born: "1923",
    died: "2004",
    diedLine: "Died 22 January 2004, aged 80",
    story:
      "The tap-dancing star of the MGM musicals and Sugar Babies. Fenton Bailey calls Joey Arias the Ann Miller of drag: wind him up and watch him go.",
    timeline: [
      ["1923", "Born on 12 April in Texas"],
      ["1948", "Easter Parade"],
      ["1979", "Sugar Babies on Broadway"],
      ["2001", "Mulholland Drive"],
      ["2004", "Dies on 22 January, aged 80"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // phil-hartman - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Phil Hartman" (read 19 Dec 2026); quotes from the episode transcripts.
  "phil-hartman": {
    born: "1948",
    died: "1998",
    diedLine: "Died 28 May 1998, aged 49",
    story:
      "The comedian of Saturday Night Live and The Simpsons, who also designed album covers. He joined the Groundlings while Joey Arias was there.",
    timeline: [
      ["1948", "Born on 24 September in Canada"],
      ["1970s", "Joins the Groundlings"],
      ["1986", "Saturday Night Live"],
      ["1998", "Dies on 28 May in Los Angeles, aged 49"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s01e10", who: "Joey Arias", time: "00:07:33", context: "The Groundlings", quote: "And eventually, Phil Hartman joined. These people joined when I was there." },
    ],
  },
  // maria-callas - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Maria Callas" (read 19 Dec 2026); quotes from the episode transcripts.
  "maria-callas": {
    born: "1923",
    died: "1977",
    diedLine: "Died 16 September 1977, aged 53",
    first: "Callas",
    story:
      "The opera soprano. Klaus Nomi and Joey Arias bonded over her on the day they met.",
    timeline: [
      ["1923", "Born on 2 December in New York"],
      ["1949", "Becomes a star in Italy"],
      ["1958", "Leaves the Met"],
      ["1977", "Dies on 16 September in Paris, aged 53"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s01e10", who: "Joey Arias", time: "00:17:52", context: "Meeting Klaus", quote: "He was talking about opera and what he was doing. I love Maria Callas and Elvis Presley. And so we just, it was that day that we literally bonded and never stopped talking." },
    ],
  },
  // alan-midgette - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Allen Midgette" via WebFetch; quotes from the episode transcripts.
  "alan-midgette": {
    born: "1939",
    died: "2021",
    diedLine: "Died 16 June 2021 in Woodstock, New York, aged 82",
    first: "Allen",
    story:
      "The actor Andy Warhol sent on a college lecture tour in his place in 1967. He was one of the Andy lookalikes at the birthday party Joey Arias remembers.",
    timeline: [
      ["1939", "Born in February in Camden, New Jersey"],
      ["1967", "Tours colleges as Andy Warhol"],
      ["1980s", "At the birthday party as another Andy"],
      ["2021", "Dies on 16 June in Woodstock, aged 82"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s01e10", who: "Joey Arias", time: "00:41:52", context: "The Andy lookalikes", quote: "It was Allen Midgette and Andy too. It was a whole bunch of us." },
    ],
  },
  // elio-fiorucci - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Elio Fiorucci" (read 19 Dec 2026); quotes from the episode transcripts.
  "elio-fiorucci": {
    born: "1935",
    died: "2015",
    diedLine: "Died 19 July 2015, aged 80",
    first: "Fiorucci",
    story:
      "The Italian designer whose shop was the daytime Studio 54. He and his crowd were at the front when Studio 54 opened, Joey Arias remembers.",
    timeline: [
      ["1935", "Born on 10 June in Milan"],
      ["1967", "Opens his first shop in Milan"],
      ["1976", "Fiorucci opens in New York"],
      ["1977", "At Studio 54's opening"],
      ["2015", "Dies on 19 July in Milan, aged 80"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // wilford-brimley - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Wilford Brimley" (read 19 Dec 2026); quotes from the episode transcripts.
  "wilford-brimley": {
    born: "1934",
    died: "2020",
    diedLine: "Died 1 August 2020, aged 85",
    story:
      "The actor of Cocoon and the oatmeal ads. Michelle Visage was doing a newscast with him at the Copa when RuPaul burst in.",
    timeline: [
      ["1934", "Born on 27 September in Salt Lake City"],
      ["1985", "Cocoon"],
      ["1980s", "At the Copa with Michelle Visage"],
      ["2020", "Dies on 1 August, aged 85"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e01", who: "Michelle Visage", time: "00:29:11", context: "First meeting RuPaul", quote: "One day I was doing a newscast, and I think it was with Wilford Brimley. Yeah, him. ... And RuPaul had two drinks in her hand, busted into the room, didn't know we were filming." },
    ],
  },
  // anna-nicole-smith - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Anna Nicole Smith" (read 19 Dec 2026); quotes from the episode transcripts.
  "anna-nicole-smith": {
    born: "1967",
    died: "2007",
    diedLine: "Died 8 February 2007, aged 39",
    story:
      "The model and TV star. She was a guest on The RuPaul Show.",
    timeline: [
      ["1967", "Born on 28 November in Houston"],
      ["1993", "Playmate of the Year"],
      ["1996", "On The RuPaul Show"],
      ["2007", "Dies on 8 February in Florida, aged 39"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // esther-rolle - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Esther Rolle" (read 19 Dec 2026); quotes from the episode transcripts.
  "esther-rolle": {
    born: "1920",
    died: "1998",
    diedLine: "Died 17 November 1998, aged 78",
    story:
      "The actor who was Florida Evans in Maude and Good Times. She was a guest on The RuPaul Show.",
    timeline: [
      ["1920", "Born on 8 November in Florida"],
      ["1974", "Good Times"],
      ["1990s", "On The RuPaul Show"],
      ["1998", "Dies on 17 November, aged 78"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e01", who: "Michelle Visage", time: "00:46:39", context: "The RuPaul Show guests", quote: "There's a lot of legends that cross those paths. You know, there was a lot. Millie Jackson, Cher, Esther Rolle." },
    ],
  },
  // laura-branigan - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Laura Branigan" (read 19 Dec 2026); quotes from the episode transcripts.
  "laura-branigan": {
    born: "1952",
    died: "2004",
    diedLine: "Died 26 August 2004, aged 52",
    story:
      "The singer of Gloria. She was a guest on The RuPaul Show.",
    timeline: [
      ["1952", "Born on 3 July in New York State"],
      ["1982", "Gloria"],
      ["1984", "Self Control"],
      ["2004", "Dies on 26 August, aged 52"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e01", who: "James St. James", time: "00:46:50", context: "The RuPaul Show guests", quote: "Menudo, Linda Blair, Laura Branigan. I would have died." },
    ],
  },
  // michel-roux - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Beverage Information Group, 6 May 2019; quotes from the episode transcripts.
  "michel-roux": {
    born: "",
    died: "2019",
    diedLine: "Died 30 April 2019 in Florida, aged 78",
    first: "Michel",
    story:
      "The importer who made Absolut a world brand with the bottle ads by Andy Warhol, Keith Haring and many more. He gave $50,000 to the first Love Ball, Susanne Bartsch remembers.",
    timeline: [
      ["1979", "The first Absolut bottle ad"],
      ["1985", "Andy Warhol paints Absolut"],
      ["1989", "Gives $50,000 to the first Love Ball"],
      ["2019", "Dies on 30 April, aged 78"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // audrey-hepburn - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Audrey Hepburn" (read 19 Dec 2026); quotes from the episode transcripts.
  "audrey-hepburn": {
    born: "1929",
    died: "1993",
    diedLine: "Died 20 January 1993, aged 63",
    story:
      "The star of Roman Holiday and Breakfast at Tiffany's. She shopped at Jax in Beverly Hills, as Nikki Haskell remembers.",
    timeline: [
      ["1929", "Born on 4 May in Brussels"],
      ["1953", "Roman Holiday"],
      ["1961", "Breakfast at Tiffany's"],
      ["1988", "UNICEF ambassador"],
      ["1993", "Dies on 20 January in Switzerland, aged 63"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e04", who: "Nikki Haskell", time: "00:03:04", context: "Jax", quote: "And everybody shopped there from Audrey Hepburn, everyone. It was the chicest, mix and match, fabulous." },
    ],
  },
  // bobby-darin - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Bobby Darin" (read 19 Dec 2026); quotes from the episode transcripts.
  "bobby-darin": {
    born: "1936",
    died: "1973",
    diedLine: "Died 20 December 1973, aged 37",
    story:
      "The singer of Mack the Knife. He sang on the opening night of the Cloister, Nikki Haskell's favourite club.",
    timeline: [
      ["1936", "Born on 14 May in the Bronx"],
      ["1959", "Mack the Knife"],
      ["1960s", "Sings on the opening night of the Cloister in Los Angeles"],
      ["1973", "Dies on 20 December, aged 37"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e04", who: "Nikki Haskell", time: "00:04:51", context: "The Cloister", quote: "The Cloister was my favorite. The Cloister, the opening night was Bobby Darin. You know, you sat there in the dark room and they flashed the knife." },
    ],
  },
  // al-masini - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Al Masini" (read 19 Dec 2026); quotes from the episode transcripts.
  "al-masini": {
    born: "1930",
    died: "2010",
    diedLine: "Died 29 November 2010, aged 80",
    story:
      "The TV producer who created Lifestyles of the Rich and Famous and Star Search. Nikki Haskell says Lifestyles was modelled on her show's tapes.",
    timeline: [
      ["1930", "Born on 5 January"],
      ["1983", "Star Search"],
      ["1984", "Lifestyles of the Rich and Famous"],
      ["2010", "Dies on 29 November, aged 80"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // robin-leach - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Robin Leach" (read 19 Dec 2026); quotes from the episode transcripts.
  "robin-leach": {
    born: "1941",
    died: "2018",
    diedLine: "Died 24 August 2018, aged 76",
    story:
      "The host of Lifestyles of the Rich and Famous. Nikki Haskell says his show told you how other people live, and hers was how she lived.",
    timeline: [
      ["1941", "Born on 29 August in London"],
      ["1984", "Lifestyles of the Rich and Famous"],
      ["2018", "Dies on 24 August in Las Vegas, aged 76"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e04", who: "Nikki Haskell", time: "00:20:27", context: "Her show and his", quote: "The difference between my show and Lifestyles of the Rich and Famous, it was Robin Leach telling you how other people live." },
    ],
  },
  // jack-paar - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Jack Paar" (read 19 Dec 2026); quotes from the episode transcripts.
  "jack-paar": {
    born: "1918",
    died: "2004",
    diedLine: "Died 27 January 2004, aged 85",
    story:
      "The third host of The Tonight Show. The same set every night on shows like his is why Nikki Haskell shot hers on location.",
    timeline: [
      ["1918", "Born on 1 May in Ohio"],
      ["1957", "The Tonight Show"],
      ["1962", "Leaves The Tonight Show"],
      ["2004", "Dies on 27 January, aged 85"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e04", who: "Nikki Haskell", time: "00:22:54", context: "Why she shot on location", quote: "Everybody has the same set every night looking at some boring rubber tree plant. If I ever did a show, I would want to do it on the job. I don't want to hear about the party. I want to see the party." },
    ],
  },
  // augusto-pinochet - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Augusto Pinochet" (read 19 Dec 2026); quotes from the episode transcripts.
  "augusto-pinochet": {
    born: "1915",
    died: "2006",
    diedLine: "Died 10 December 2006, aged 91",
    first: "Pinochet",
    story:
      "The general who ruled Chile as a dictator from 1973 to 1990. Nikki Haskell interviewed him over a long lunch in Chile.",
    timeline: [
      ["1915", "Born on 25 November in Valparaíso"],
      ["1973", "Takes power in a coup"],
      ["1980s", "Nikki Haskell's interview"],
      ["1990", "Steps down"],
      ["2006", "Dies on 10 December, aged 91"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // eva-pero-n - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Eva Perón" (read 19 Dec 2026); quotes from the episode transcripts.
  "eva-pero-n": {
    born: "1919",
    died: "1952",
    diedLine: "Died 26 July 1952, aged 33",
    first: "Evita",
    story:
      "The First Lady of Argentina, Evita. Nikki Haskell asked Imelda Marcos how she felt about being compared to her.",
    timeline: [
      ["1919", "Born on 7 May in Argentina"],
      ["1946", "First Lady of Argentina"],
      ["1952", "Dies on 26 July in Buenos Aires, aged 33"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // irving-berlin - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Irving Berlin" (read 19 Dec 2026); quotes from the episode transcripts.
  "irving-berlin": {
    born: "1888",
    died: "1989",
    diedLine: "Died 22 September 1989, aged 101",
    first: "Berlin",
    story:
      "The songwriter of White Christmas and There's No Business Like Show Business. Michael Feinstein was singing Berlin the night Nikki Haskell went to Pasadena, and Liza sang too.",
    timeline: [
      ["1888", "Born on 11 May in Russia"],
      ["1911", "Alexander's Ragtime Band"],
      ["1942", "White Christmas"],
      ["1989", "Dies on 22 September in New York, aged 101"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // suzanne-pleshette - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Suzanne Pleshette" (read 19 Dec 2026); quotes from the episode transcripts.
  "suzanne-pleshette": {
    born: "1937",
    died: "2008",
    diedLine: "Died 19 January 2008, aged 70",
    story:
      "The actor of The Birds and The Bob Newhart Show. She came to Nikki Haskell's birthday party at Stringfellows in Los Angeles.",
    timeline: [
      ["1937", "Born on 31 January in New York"],
      ["1963", "The Birds"],
      ["1972", "The Bob Newhart Show"],
      ["2008", "Dies on 19 January, aged 70"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // barbara-walters - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Barbara Walters" (read 19 Dec 2026); quotes from the episode transcripts.
  "barbara-walters": {
    born: "1929",
    died: "2022",
    diedLine: "Died 30 December 2022, aged 93",
    story:
      "The TV journalist and interviewer of 20/20 and The View. Nikki Haskell uses her blue question cards as the opposite of how she talked to people.",
    timeline: [
      ["1929", "Born on 25 September in Boston"],
      ["1976", "First woman to co-anchor an evening news show"],
      ["1997", "Starts The View"],
      ["2022", "Dies on 30 December in New York, aged 93"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e04", who: "Nikki Haskell", time: "00:53:04", context: "Interviewing", quote: "I used to see Barbara Walters sitting there with those blue cards asking a question." },
    ],
  },
  // april-ashley - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "April Ashley" (read 19 Dec 2026); quotes from the episode transcripts.
  "april-ashley": {
    born: "1935",
    died: "2021",
    diedLine: "Died 27 December 2021, aged 86",
    first: "April",
    story:
      "The English model, one of the first people in Britain known to have had gender-affirming surgery, and an activist. Chrysis gave Connie Fleming her book as proof that Connie could model in Paris or uptown too.",
    timeline: [
      ["1935", "Born on 29 April in Liverpool"],
      ["1960", "Surgery in Casablanca"],
      ["1960s", "Models in London and Paris"],
      ["2012", "Made an MBE"],
      ["2021", "Dies on 27 December in London, aged 86"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e05", who: "Connie Fleming", time: "00:23:49", context: "The book Chrysis gave her", quote: "She gave me April Ashley's book. And I read it and I came back and I was like, well, you know. I don't know how this kind of speaks to me." },
    ],
  },
  // jerry-berger - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Jerry Berger" (read 19 Dec 2026); quotes from the episode transcripts.
  "jerry-berger": {
    born: "1933",
    died: "2021",
    diedLine: "Died 5 January 2021, aged 87",
    story:
      "The St. Louis gossip columnist, at the end of the line for the items nobody else used, as Michelangelo Signorile tells it.",
    timeline: [
      ["1933", "Born on 30 June"],
      ["1980s", "Columns in St. Louis"],
      ["2021", "Dies on 5 January, aged 87"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // larry-king - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Larry King" (read 19 Dec 2026); quotes from the episode transcripts.
  "larry-king": {
    born: "1933",
    died: "2021",
    diedLine: "Died 23 January 2021, aged 87",
    story:
      "The TV and radio host of Larry King Live. Rosie O'Donnell went on his show to answer Michelangelo Signorile.",
    timeline: [
      ["1933", "Born on 19 November in Brooklyn"],
      ["1985", "Larry King Live on CNN"],
      ["2010", "The show ends"],
      ["2021", "Dies on 23 January, aged 87"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // james-chance - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "James Chance" (read 19 Dec 2026); quotes from the episode transcripts.
  "james-chance": {
    born: "1953",
    died: "2024",
    diedLine: "Died 18 June 2024, aged 71",
    story:
      "The saxophone player and singer of the Contortions, a key figure of No Wave. Steve Mass ran with the Contortions crowd at CBGB, as Richard Boch says.",
    timeline: [
      ["1953", "Born on 20 April in Milwaukee"],
      ["1977", "The Contortions"],
      ["1978", "No New York"],
      ["2024", "Dies on 18 June in New York, aged 71"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e11", who: "Richard Boch", time: "00:18:33", context: "Steve Mass", quote: "He used to hang out at CBGBs, he was part of that whole Contortions, James Chance, Anya Phillips entourage." },
    ],
  },
  // sarah-vaughan - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Sarah Vaughan"; quotes from the episode transcripts.
  "sarah-vaughan": {
    born: "1924",
    died: "1990",
    diedLine: "Died 3 April 1990 in California, aged 66",
    first: "Sarah",
    story:
      "The jazz singer they called Sassy. James St. James imagines seeing her up close at the Village Vanguard.",
    timeline: [
      ["1924", "Born on 27 March in Newark"],
      ["1945", "Sings with Charlie Parker and Dizzy Gillespie"],
      ["1954", "Sarah Vaughan with Clifford Brown"],
      ["1990", "Dies on 3 April, aged 66"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s03e01", who: "James St. James", time: "00:07:03", context: "The Village Vanguard", quote: "So if you saw Sarah Vaughan there, you were right there on top of her, right? I mean, it sounds amazing." },
    ],
  },
  // john-f-kennedy - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "John F. Kennedy"; quotes from the episode transcripts.
  "john-f-kennedy": {
    born: "1917",
    died: "1963",
    diedLine: "Died 22 November 1963 in Dallas, aged 46",
    first: "Kennedy",
    story:
      "The 35th President of the United States. Patricia Field told his son John F. Kennedy Jr. that she loved his father, as she threw him out of the shop.",
    timeline: [
      ["1917", "Born on 29 May in Massachusetts"],
      ["1953", "Marries Jacqueline Bouvier"],
      ["1961", "Becomes president"],
      ["1963", "Killed on 22 November in Dallas, aged 46"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // patrick-cowley - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Patrick Cowley"; quotes from the episode transcripts.
  "patrick-cowley": {
    born: "1950",
    died: "1982",
    diedLine: "Died 12 November 1982 in San Francisco, aged 32",
    first: "Patrick",
    story:
      "The San Francisco producer of hi-NRG and of Sylvester's synthesizer sound, on Megatone Records. After he died, Megatone asked Man Parrish to do Sylvester's next record.",
    timeline: [
      ["1950", "Born on 19 October in Buffalo"],
      ["1978", "Plays synthesizer on Sylvester's You Make Me Feel"],
      ["1981", "Menergy"],
      ["1982", "Dies of AIDS on 12 November, aged 32"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s03e04", who: "Man Parrish", time: "00:05:15", context: "Megatone Records", quote: "Marty Blackman from Megatone Records contacted me. Patrick Cowley had died and they wanted me to do Sylvester's next record." },
    ],
  },
  // christopher-ciccone - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); CBS News obituary, Oct 2024; quotes from the episode transcripts.
  "christopher-ciccone": {
    born: "1960",
    died: "2024",
    diedLine: "Died 4 October 2024, aged 63",
    first: "Christopher",
    story:
      "Madonna's younger brother, an artist and designer who directed her Blond Ambition and Girlie Show tours. Man Parrish says Chris challenged him to come on his cable show in Chicago.",
    timeline: [
      ["1960", "Born on 22 November in Michigan"],
      ["1990", "Directs Madonna's Blond Ambition tour"],
      ["1993", "The Girlie Show"],
      ["2008", "Life with My Sister Madonna"],
      ["2024", "Dies on 4 October, aged 63"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // giovanni-battista-tiepolo - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Giovanni Battista Tiepolo"; quotes from the episode transcripts.
  "giovanni-battista-tiepolo": {
    born: "1696",
    died: "1770",
    diedLine: "Died 27 March 1770 in Madrid, aged 74",
    first: "Tiepolo",
    story:
      "The Venetian painter of great ceilings. Eric Goode painted a Tiepolo-style ceiling in the Grecian grotto he made in the Mudd Club's basement.",
    timeline: [
      ["1696", "Born on 5 March in Venice"],
      ["1750s", "The Würzburg Residence ceilings"],
      ["1762", "Moves to Madrid"],
      ["1770", "Dies on 27 March in Madrid, aged 74"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s03e06", who: "Eric Goode", time: "00:06:52", context: "The Mudd Club grotto", quote: "I designed the Grecian grotto in the basement of the Mudd Club, and it was terrible. It was so hideous. And, you know, Steve Mass loved it. And I painted a Tiepolo ceiling." },
    ],
  },
  // ryan-o-neal - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Ryan O'Neal" (read 19 Dec 2026); quotes from the episode transcripts.
  "ryan-o-neal": {
    born: "1941",
    died: "2023",
    diedLine: "Died 8 December 2023, aged 82",
    story:
      "The actor of Love Story and Paper Moon. He was one of the stars Steve Rubell brought to Area.",
    timeline: [
      ["1941", "Born on 20 April in Los Angeles"],
      ["1970", "Love Story"],
      ["1973", "Paper Moon"],
      ["1980s", "At Area with Steve Rubell"],
      ["2023", "Dies on 8 December, aged 82"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // seneca - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Seneca the Younger" (read 19 Dec 2026); quotes from the episode transcripts.
  "seneca": {
    born: "4 BC",
    died: "AD 65",
    diedLine: "Died AD 65 near Rome",
    first: "Seneca",
    story:
      "The Stoic philosopher of ancient Rome. He is part of the reading behind Daphne Guinness's looks.",
    timeline: [
      ["4 BC", "Born in Córdoba"],
      ["AD 49", "Tutor to the young Nero"],
      ["AD 65", "Dies near Rome"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // lisa-fonssagrives - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Lisa Fonssagrives" (read 19 Dec 2026); quotes from the episode transcripts.
  "lisa-fonssagrives": {
    born: "1911",
    died: "1992",
    diedLine: "Died 4 February 1992, aged 80",
    first: "Lisa",
    story:
      "The Swedish model often called the first supermodel, married to Irving Penn. Thierry Mugler drew Zaldy as Mrs. Irving Penn for one look, Zaldy remembers.",
    timeline: [
      ["1911", "Born on 17 May in Sweden"],
      ["1936", "Starts modelling in Paris"],
      ["1950", "Marries Irving Penn"],
      ["1992", "Dies on 4 February in New York, aged 80"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e04", who: "Zaldy", time: "00:39:30", context: "Mugler's drawing", quote: "He'd illustrated a drawing of me in the vision that he wanted with this outfit, and how he wanted me to be sort of like the embodiment of ... Mrs. Irving Penn. I remember all that." },
    ],
  },
  // ron-galella - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Ron Galella" (read 19 Dec 2026); quotes from the episode transcripts.
  "ron-galella": {
    born: "1931",
    died: "2022",
    diedLine: "Died 30 April 2022, aged 91",
    story:
      "The paparazzo who chased Jackie Onassis. For James St. James he stands for the photographer who stalks a star, gets the shot and goes home.",
    timeline: [
      ["1931", "Born on 10 January in the Bronx"],
      ["1970s", "Follows Jackie Onassis around New York"],
      ["1972", "Jackie takes him to court"],
      ["2022", "Dies on 30 April, aged 91"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e05", who: "James St. James", time: "00:01:49", context: "Two types of photographer", quote: "There's like the Ron Galella types who, you know, they stalk out the person they want. It's a job, they get the picture, they go home." },
    ],
  },
  // charles-jourdan - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Charles Jourdan" (read 19 Dec 2026); quotes from the episode transcripts.
  "charles-jourdan": {
    born: "1883",
    died: "1976",
    diedLine: "Died 12 February 1976",
    first: "Jourdan",
    story:
      "The French shoemaker whose name became a famous label. Lauren Ezersky would wait for his shoes to go on sale, with a salesman holding her size.",
    timeline: [
      ["1883", "Born"],
      ["1919", "Starts making women's shoes in Romans"],
      ["1970s", "Charles Jourdan shoes in New York"],
      ["1976", "Dies on 12 February"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e06", who: "Lauren Ezersky", time: "00:15:36", context: "Waiting for the sale", quote: "I would wait on a sale and Charles Jourdan shoes. Oh my god, I would wait, I knew a sales guy. And I would be, I want those shoes, hold them till they go on sale." },
    ],
  },
  // leo-ford - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Leo Ford" (read 19 Dec 2026); quotes from the episode transcripts.
  "leo-ford": {
    born: "1957",
    died: "1991",
    diedLine: "Died 17 July 1991, aged 34",
    first: "Leo",
    story:
      "One of the best-known film stars of the gay 1980s. He appeared at Bad Boy, where he pulled James St. James up on stage.",
    timeline: [
      ["1957", "Born on 5 July"],
      ["1980s", "Appears at Bad Boy"],
      ["1991", "Dies on 17 July after a motorcycle accident, aged 34"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // jim-henson - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Jim Henson" (read 19 Dec 2026); quotes from the episode transcripts.
  "jim-henson": {
    born: "1936",
    died: "1990",
    diedLine: "Died 16 May 1990, aged 53",
    story:
      "The puppeteer who created the Muppets. When Heatherette asked for Miss Piggy, his company said she had laryngitis, Richie Rich remembers.",
    timeline: [
      ["1936", "Born on 24 September in Mississippi"],
      ["1969", "Sesame Street"],
      ["1976", "The Muppet Show"],
      ["1990", "Dies on 16 May in New York, aged 53"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // sue-catwoman - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Soo Catwoman" (read 19 Dec 2026); quotes from the episode transcripts.
  "sue-catwoman": {
    born: "1954",
    died: "2025",
    diedLine: "Died 30 September 2025, aged 70",
    first: "Soo",
    story:
      "Soo Catwoman, one of the faces of early London punk, with her cat-ear hair. Ann Magnuson saw her at Kilburn High Road station during her year in London.",
    timeline: [
      ["1954", "Born on 24 October"],
      ["1976", "With the Bromley Contingent and the Sex Pistols"],
      ["1977", "Ann Magnuson sees her in London"],
      ["2025", "Dies on 30 September, aged 70"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e10", who: "Ann Magnuson", time: "00:06:38", context: "Punk London", quote: "I saw Sue Catwoman at the Kilburn High Station, and they were very surly and they looked like they could hurt you, so I just watched from a distance." },
    ],
  },
  // d-w-griffith - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "D. W. Griffith" (read 19 Dec 2026); quotes from the episode transcripts.
  "d-w-griffith": {
    born: "1875",
    died: "1948",
    diedLine: "Died 23 July 1948, aged 73",
    first: "Griffith",
    story:
      "The director of the early silent epics. Ann Magnuson watched his Orphans of the Storm when PBS showed silent films.",
    timeline: [
      ["1875", "Born on 22 January in Kentucky"],
      ["1915", "The Birth of a Nation"],
      ["1921", "Orphans of the Storm"],
      ["1948", "Dies on 23 July in Hollywood, aged 73"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e10", who: "Ann Magnuson", time: "00:12:18", context: "PBS", quote: "I remember they showed a lot of silent films. So I watched Orphans of the Storm, D.W. Griffith, many, many." },
    ],
  },
  // pat-loud - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "An American Family" (read 19 Dec 2026); The Hollywood Reporter obituary, Jan 2021; quotes from the episode transcripts.
  "pat-loud": {
    born: "1926",
    died: "2021",
    diedLine: "Died January 2021 in Los Angeles, aged 94",
    first: "Pat",
    story:
      "The mother in An American Family, the 1973 PBS series that was the first reality TV. On the show she visits her son Lance Loud and Kristian Hoffman at the Chelsea Hotel, and they go to a play Ann Magnuson thinks was Vain Victory.",
    timeline: [
      ["1926", "Born"],
      ["1973", "An American Family on PBS"],
      ["1974", "Pat Loud: A Woman's Story"],
      ["2021", "Dies in January, aged 94"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e10", who: "Ann Magnuson", time: "00:13:10", context: "An American Family", quote: "They were in the Chelsea Hotel, and Pat Loud visited them and they went to this play that I think Candy Darling was in." },
    ],
  },
  // sandy-dennis - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Sandy Dennis" (read 19 Dec 2026); quotes from the episode transcripts.
  "sandy-dennis": {
    born: "1937",
    died: "1992",
    diedLine: "Died 2 March 1992, aged 54",
    story:
      "The actor who won an Oscar for Who's Afraid of Virginia Woolf? She is Jack Lemmon's wife in The Out of Towners, as James St. James reminds Ann Magnuson.",
    timeline: [
      ["1937", "Born on 27 April in Nebraska"],
      ["1966", "Oscar for Who's Afraid of Virginia Woolf?"],
      ["1970", "The Out of Towners"],
      ["1992", "Dies on 2 March, aged 54"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // lindsay-kemp - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Lindsay Kemp" (read 19 Dec 2026); quotes from the episode transcripts.
  "lindsay-kemp": {
    born: "1938",
    died: "2018",
    diedLine: "Died 24 August 2018, aged 80",
    story:
      "The dancer and mime who taught David Bowie. Ann Magnuson was reading about Bowie and Kemp instead of watching soap operas.",
    timeline: [
      ["1938", "Born on 3 May in Liverpool"],
      ["1967", "Teaches David Bowie mime"],
      ["1974", "Flowers"],
      ["2018", "Dies on 24 August in Italy, aged 80"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e10", who: "Ann Magnuson", time: "00:15:35", context: "Not the soaps", quote: "I'm more interested in David Bowie and Lindsay Kemp." },
    ],
  },
  // jean-luc-godard - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Jean-Luc Godard" (read 19 Dec 2026); quotes from the episode transcripts.
  "jean-luc-godard": {
    born: "1930",
    died: "2022",
    diedLine: "Died 13 September 2022, aged 91",
    first: "Godard",
    story:
      "The French director of Breathless and the New Wave. His films in the Janus catalogue opened up cinema for Ann Magnuson before college.",
    timeline: [
      ["1930", "Born on 3 December in Paris"],
      ["1960", "Breathless"],
      ["1965", "Pierrot le Fou"],
      ["2022", "Dies on 13 September in Switzerland, aged 91"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // andrew-horn - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); The Hollywood Reporter obituary, 2019; quotes from the episode transcripts.
  "andrew-horn": {
    born: "1952",
    died: "2019",
    diedLine: "Died 2019, aged 66",
    first: "Andrew",
    story:
      "The New York filmmaker who made The Nomi Song about Klaus Nomi and We Are Twisted F***ing Sister! Ann Magnuson says the film merged her first meeting with Klaus and the snow-mound night into one.",
    timeline: [
      ["1952", "Born"],
      ["2004", "The Nomi Song"],
      ["2014", "We Are Twisted F***ing Sister!"],
      ["2019", "Dies, aged 66"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e10", who: "Ann Magnuson", time: "00:22:34", context: "The Nomi Song", quote: "Andy Horn, who directed The Nomi Song, he mistakenly had me mish mash up that experience of meeting Klaus early on and then seeing him on the snow mound." },
    ],
  },
  // russ-meyer - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Russ Meyer" (read 19 Dec 2026); quotes from the episode transcripts.
  "russ-meyer": {
    born: "1922",
    died: "2004",
    diedLine: "Died 18 September 2004, aged 82",
    first: "Meyer",
    story:
      "The director of Faster, Pussycat! Kill! Kill! and Beyond the Valley of the Dolls. His films were in Tom Scully's film programme at Club 57.",
    timeline: [
      ["1922", "Born on 21 March in California"],
      ["1965", "Faster, Pussycat! Kill! Kill!"],
      ["1970", "Beyond the Valley of the Dolls"],
      ["2004", "Dies on 18 September, aged 82"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // sam-shepard - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Sam Shepard" (read 19 Dec 2026); quotes from the episode transcripts.
  "sam-shepard": {
    born: "1943",
    died: "2017",
    diedLine: "Died 27 July 2017, aged 73",
    story:
      "The playwright and actor of True West and The Right Stuff. His play The Tooth of Crime was staged at Club 57.",
    timeline: [
      ["1943", "Born on 5 November in Illinois"],
      ["1972", "The Tooth of Crime"],
      ["1979", "Pulitzer for Buried Child"],
      ["1983", "The Right Stuff"],
      ["2017", "Dies on 27 July, aged 73"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e10", who: "Ann Magnuson", time: "00:39:29", context: "Club 57's stage", quote: "Production of Tooth of Crime by Sam Shepard." },
    ],
  },
  // jerry-lewis - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Jerry Lewis" (read 19 Dec 2026); quotes from the episode transcripts.
  "jerry-lewis": {
    born: "1926",
    died: "2017",
    diedLine: "Died 20 August 2017, aged 91",
    story:
      "The comedian and filmmaker of The Nutty Professor. On the set of Making Mr. Right, Polly Bergen told stories about him, Ann Magnuson remembers.",
    timeline: [
      ["1926", "Born on 16 March in Newark"],
      ["1946", "Martin and Lewis"],
      ["1963", "The Nutty Professor"],
      ["2017", "Dies on 20 August in Las Vegas, aged 91"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // anthony-comstock - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Anthony Comstock" (read 19 Dec 2026); quotes from the episode transcripts.
  "anthony-comstock": {
    born: "1844",
    died: "1915",
    diedLine: "Died 21 September 1915, aged 71",
    first: "Comstock",
    story:
      "The anti-vice crusader who started the New York Society for the Suppression of Vice in 1873 and used it to close places like Paresis Hall.",
    timeline: [
      ["1844", "Born on 7 March in Connecticut"],
      ["1873", "The Society for the Suppression of Vice; the Comstock Act"],
      ["1915", "Dies on 21 September, aged 71"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // kitty-doner - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Kitty Doner" (read 19 Dec 2026); quotes from the episode transcripts.
  "kitty-doner": {
    born: "1895",
    died: "1988",
    diedLine: "Died 26 August 1988, aged 92",
    first: "Kitty",
    story:
      "A petite male impersonator in vaudeville who became a sensation playing a boy. She was on Broadway with Al Jolson and was called the best-dressed man on the American stage.",
    timeline: [
      ["1895", "Born on 6 September"],
      ["1910s", "Tours in vaudeville"],
      ["1910s", "On Broadway with Al Jolson"],
      ["1988", "Dies on 26 August, aged 92"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // al-jolson - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Al Jolson" (read 19 Dec 2026); quotes from the episode transcripts.
  "al-jolson": {
    born: "1886",
    died: "1950",
    diedLine: "Died 23 October 1950 in San Francisco, aged 64",
    first: "Jolson",
    story:
      "The singer and star of The Jazz Singer, the first talkie. Kitty Doner was in a Broadway show with him.",
    timeline: [
      ["1886", "Born in Lithuania"],
      ["1911", "Broadway"],
      ["1927", "The Jazz Singer"],
      ["1950", "Dies on 23 October, aged 64"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // mary-pickford - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Mary Pickford" (read 19 Dec 2026); quotes from the episode transcripts.
  "mary-pickford": {
    born: "1892",
    died: "1979",
    diedLine: "Died 29 May 1979, aged 87",
    story:
      "America's Sweetheart of the silent films, and a founder of United Artists. Elyssa Maxx Goodman ranks Julian Eltinge with stars like her.",
    timeline: [
      ["1892", "Born on 8 April in Toronto"],
      ["1919", "Starts United Artists"],
      ["1929", "Oscar for Coquette"],
      ["1979", "Dies on 29 May, aged 87"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // douglas-fairbanks - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Douglas Fairbanks" (read 19 Dec 2026); quotes from the episode transcripts.
  "douglas-fairbanks": {
    born: "1883",
    died: "1939",
    diedLine: "Died 12 December 1939, aged 56",
    story:
      "The swashbuckling silent film star of The Mark of Zorro. Elyssa Maxx Goodman ranks Julian Eltinge with stars like him.",
    timeline: [
      ["1883", "Born on 23 May in Denver"],
      ["1920", "The Mark of Zorro"],
      ["1929", "Hosts the first Oscars"],
      ["1939", "Dies on 12 December, aged 56"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // george-gershwin - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "George Gershwin" (read 19 Dec 2026); quotes from the episode transcripts.
  "george-gershwin": {
    born: "1898",
    died: "1937",
    diedLine: "Died 11 July 1937, aged 38",
    first: "Gershwin",
    story:
      "The composer of Rhapsody in Blue. His musical Lady, Be Good has a song based on Bert Savoy, Elyssa Maxx Goodman says.",
    timeline: [
      ["1898", "Born on 26 September in Brooklyn"],
      ["1924", "Rhapsody in Blue; Lady, Be Good"],
      ["1935", "Porgy and Bess"],
      ["1937", "Dies on 11 July, aged 38"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e11", who: "Elyssa Maxx Goodman", time: "00:22:06", context: "Bert Savoy", quote: "There's a Gershwin musical called Lady, Be Good that features a song called The Half of It, Dearie, Blues. That is based on Bert Savoy." },
    ],
  },
  // robert-preston - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Robert Preston (actor)" (read 19 Dec 2026); quotes from the episode transcripts.
  "robert-preston": {
    born: "1918",
    died: "1987",
    diedLine: "Died 21 March 1987, aged 68",
    story:
      "The actor of The Music Man and Victor/Victoria. For Elyssa Maxx Goodman, his tuxedoed walk-through in Victor/Victoria is what a pansy performance looked like.",
    timeline: [
      ["1918", "Born on 8 June in Massachusetts"],
      ["1957", "The Music Man"],
      ["1982", "Victor/Victoria"],
      ["1987", "Dies on 21 March, aged 68"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e11", who: "Elyssa Maxx Goodman", time: "00:26:33", context: "A pansy performance", quote: "The best way I can describe a pansy performance is almost by Robert Preston's performance in Victor Victoria. When you see him, he's in a tuxedo and he's sort of being catty as he walks through the space, but it's very elegant and poised." },
    ],
  },
  // crystal-labeija - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Crystal LaBeija" (read 19 Dec 2026); quotes from the episode transcripts.
  "crystal-labeija": {
    born: "1930s",
    died: "1982",
    diedLine: "Died in 1982 or in the 1990s; sources differ",
    first: "Crystal",
    story:
      "The queen who started the House of LaBeija with Lottie LaBeija in 1968, and with it the house system of the balls as we know it.",
    timeline: [
      ["1967", "Walks out of the Miss All-America Camp Beauty Contest in The Queen"],
      ["1968", "Starts the House of LaBeija with Lottie"],
      ["1982", "Dies, in 1982 or later; sources differ"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // beatrice-lillie - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Beatrice Lillie" (read 19 Dec 2026); quotes from the episode transcripts.
  "beatrice-lillie": {
    born: "1894",
    died: "1989",
    diedLine: "Died 20 January 1989, aged 94",
    story:
      "The Canadian-British comedy star of the stage. She judged the Harlem balls, James St. James says.",
    timeline: [
      ["1894", "Born on 29 May in Toronto"],
      ["1920s", "Broadway and London revues"],
      ["1967", "Thoroughly Modern Millie"],
      ["1989", "Dies on 20 January, aged 94"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // josephine-baker - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Josephine Baker" (read 19 Dec 2026); quotes from the episode transcripts.
  "josephine-baker": {
    born: "1906",
    died: "1975",
    diedLine: "Died 12 April 1975, aged 68",
    first: "Josephine",
    story:
      "The dancer and singer who became a star in Paris, and later a Resistance agent and civil rights campaigner. James St. James gives her as a star who rose from minstrel-era roles to the glamour girl she was meant to be.",
    timeline: [
      ["1906", "Born on 3 June in St. Louis"],
      ["1925", "La Revue Nègre in Paris"],
      ["1940s", "Works for the French Resistance"],
      ["1963", "Speaks at the March on Washington"],
      ["1975", "Dies on 12 April in Paris, aged 68"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e11", who: "James St. James", time: "00:55:40", context: "From minstrelsy to glamour", quote: "Like a Josephine Baker, who ... graduates into the glamour girl that she was meant to be." },
    ],
  },
  // sugar-ray-robinson - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Sugar Ray Robinson" (read 19 Dec 2026); quotes from the episode transcripts.
  "sugar-ray-robinson": {
    born: "1921",
    died: "1989",
    diedLine: "Died 12 April 1989, aged 67",
    first: "Sugar Ray",
    story:
      "The boxer, often called the best pound for pound. When he left boxing in the 1950s to be a song and dance man, he took singing lessons from Lillyn Brown, Elyssa Maxx Goodman says.",
    timeline: [
      ["1921", "Born on 3 May in Georgia"],
      ["1951", "World middleweight champion"],
      ["1952", "Leaves boxing for song and dance, for a while"],
      ["1965", "Last fight"],
      ["1989", "Dies on 12 April in Los Angeles, aged 67"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // gene-kelly - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Gene Kelly" (read 19 Dec 2026); quotes from the episode transcripts.
  "gene-kelly": {
    born: "1912",
    died: "1996",
    diedLine: "Died 2 February 1996, aged 83",
    story:
      "The dancer and star of Singin' in the Rain. Elyssa Maxx Goodman found a video of Sugar Ray Robinson tap dancing with him.",
    timeline: [
      ["1912", "Born on 23 August in Pittsburgh"],
      ["1951", "An American in Paris"],
      ["1952", "Singin' in the Rain"],
      ["1996", "Dies on 2 February in Beverly Hills, aged 83"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // langston-hughes - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Langston Hughes" (read 19 Dec 2026); quotes from the episode transcripts.
  "langston-hughes": {
    born: "1901",
    died: "1967",
    diedLine: "Died 22 May 1967, aged 66",
    first: "Langston",
    story:
      "The poet of the Harlem Renaissance. He wrote about seeing Gladys Bentley in his autobiography, Elyssa Maxx Goodman says.",
    timeline: [
      ["1901", "Born on 1 February in Missouri"],
      ["1926", "The Weary Blues"],
      ["1940", "The Big Sea, his autobiography"],
      ["1967", "Dies on 22 May in New York, aged 66"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // margaret-thatcher - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Margaret Thatcher"; quotes from the episode transcripts.
  "margaret-thatcher": {
    born: "1925",
    died: "2013",
    diedLine: "Died 8 April 2013 in London, aged 87",
    first: "Thatcher",
    story:
      "The British prime minister from 1979 to 1990. James St. James reminds everyone that Section 28, the law against promoting homosexuality, came in under her government.",
    timeline: [
      ["1925", "Born on 13 October in Grantham"],
      ["1979", "Becomes prime minister"],
      ["1988", "Section 28"],
      ["1990", "Leaves office"],
      ["2013", "Dies on 8 April, aged 87"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // gwen-guthrie - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Gwen Guthrie"; quotes from the episode transcripts.
  "gwen-guthrie": {
    born: "1950",
    died: "1999",
    diedLine: "Died 3 February 1999 in New Jersey, aged 48",
    first: "Gwen",
    story:
      "The singer of Ain't Nothin' Goin' On but the Rent, a Paradise Garage favourite. Nick Egan brought her records back to London.",
    timeline: [
      ["1950", "Born on 9 July in New Jersey"],
      ["1982", "Padlock, remixed by Larry Levan"],
      ["1986", "Ain't Nothin' Goin' On but the Rent"],
      ["1999", "Dies on 3 February, aged 48"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s05e04", who: "Nick Egan", time: "00:28:51", context: "The Paradise Garage", quote: "We had Heaven in England, but the Paradise Garage had some great music coming out of it, like Gwen Guthrie." },
    ],
  },
  // e-douard-manet - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Édouard Manet"; quotes from the episode transcripts.
  "e-douard-manet": {
    born: "1832",
    died: "1883",
    diedLine: "Died 30 April 1883 in Paris, aged 51",
    first: "Manet",
    story:
      "The French painter of Le Déjeuner sur l'herbe, the picture Bow Wow Wow recreated for the cover Nick Egan worked on. Nick says the scandal was the style of the painting, not the nudity.",
    timeline: [
      ["1832", "Born on 23 January in Paris"],
      ["1863", "Le Déjeuner sur l'herbe at the Salon des Refusés"],
      ["1863", "Olympia"],
      ["1883", "Dies on 30 April in Paris, aged 51"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s05e04", who: "Nick Egan", time: "00:44:45", context: "The picnic picture", quote: "Nudity wasn't an issue, it was the style in which the painting was painted, because it was considered crude." },
    ],
  },
  // napoleon-iii - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Napoleon III"; quotes from the episode transcripts.
  "napoleon-iii": {
    born: "1808",
    died: "1873",
    diedLine: "Died 9 January 1873 in England, aged 64",
    first: "Napoleon III",
    story:
      "The last emperor of France. As Nick Egan tells it, he condemned the way Manet's Le Déjeuner sur l'herbe was painted, and that was the real scandal.",
    timeline: [
      ["1808", "Born on 20 April in Paris"],
      ["1852", "Becomes emperor"],
      ["1863", "The Salon des Refusés"],
      ["1870", "Loses power after the war with Prussia"],
      ["1873", "Dies on 9 January, aged 64"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // claude-montana - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Claude Montana"; quotes from the episode transcripts.
  "claude-montana": {
    born: "1947",
    died: "2024",
    diedLine: "Died 23 February 2024 in Paris, aged 76",
    first: "Montana",
    story:
      "The French designer of big-shouldered leather in the 1980s. James St. James puts Brad Gooch in the 1980s set around him and Marcus Leatherdale.",
    timeline: [
      ["1947", "Born on 29 June in Paris"],
      ["1979", "Starts his own label"],
      ["1990", "Designs couture for Lanvin"],
      ["2024", "Dies on 23 February, aged 76"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // frank-o-hara - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Frank O'Hara"; quotes from the episode transcripts.
  "frank-o-hara": {
    born: "1926",
    died: "1966",
    diedLine: "Died 25 July 1966 on Fire Island, aged 40",
    first: "Frank",
    story:
      "The New York School poet of Lunch Poems, who worked at MoMA. He was the poet Brad Gooch cared about most, and later the subject of Brad's book City Poet.",
    timeline: [
      ["1926", "Born on 27 June in Baltimore"],
      ["1964", "Lunch Poems"],
      ["1966", "Dies on 25 July after an accident on Fire Island, aged 40"],
      ["1993", "City Poet, Brad Gooch's book about him"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // david-dinkins - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "David Dinkins" (read 19 Dec 2026); quotes from the episode transcripts.
  "david-dinkins": {
    born: "1927",
    died: "2020",
    diedLine: "Died 23 November 2020, aged 93",
    story:
      "The first Black mayor of New York, from 1990 to 1993. He was among the mourners at Keith Haring's memorial.",
    timeline: [
      ["1927", "Born on 10 July in New Jersey"],
      ["1990", "Becomes mayor of New York"],
      ["1990", "At Keith Haring's memorial"],
      ["2020", "Dies on 23 November, aged 93"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s05e05", who: "James St. James", time: "01:11:59", context: "Keith Haring's memorial", quote: "His memorial was probably one of the most fabulous events that sort of closed out the 80s. I think when you talk about the guest list with David Dinkins and Brooke Shields and Anne Bass." },
    ],
  },
  // katharine-hepburn - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Katharine Hepburn" (read 19 Dec 2026); quotes from the episode transcripts.
  "katharine-hepburn": {
    born: "1907",
    died: "2003",
    diedLine: "Died 29 June 2003, aged 96",
    story:
      "The film star of The Philadelphia Story and four Oscars. April Palmieri circled her 1930s films in the TV listings.",
    timeline: [
      ["1907", "Born on 12 May in Connecticut"],
      ["1933", "First Oscar, for Morning Glory"],
      ["1940", "The Philadelphia Story"],
      ["1981", "On Golden Pond"],
      ["2003", "Dies on 29 June, aged 96"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s05e08", who: "April Palmieri", time: "00:13:33", context: "Old films on TV", quote: "I would take a pencil and I'd circle any movie made before 1940s. So anything from the 30s, like Katharine Hepburn." },
    ],
  },
  // liz-renay - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Liz Renay" (read 19 Dec 2026); quotes from the episode transcripts.
  "liz-renay": {
    born: "1926",
    died: "2007",
    diedLine: "Died 22 January 2007, aged 80",
    story:
      "The actor and showgirl who wrote My Face for the World to See and was in John Waters's Desperate Living. Randy Barbato remembers her as the gangster's moll.",
    timeline: [
      ["1926", "Born on 14 April in Arizona"],
      ["1971", "My Face for the World to See"],
      ["1977", "Desperate Living"],
      ["2007", "Dies on 22 January in Las Vegas, aged 80"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // nudie-cohn - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Nudie Cohn" (read 19 Dec 2026); quotes from the episode transcripts.
  "nudie-cohn": {
    born: "1902",
    died: "1984",
    diedLine: "Died 9 May 1984, aged 81",
    first: "Nudie",
    story:
      "The Hollywood tailor of rhinestone cowboy suits, for Elvis and Gram Parsons. April Palmieri says Katy K was totally influenced by him.",
    timeline: [
      ["1902", "Born on 15 December in Ukraine"],
      ["1947", "Opens Nudie's Rodeo Tailors"],
      ["1957", "Elvis's gold lamé suit"],
      ["1984", "Dies on 9 May, aged 81"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s05e08", who: "April Palmieri", time: "00:24:58", context: "Katy K", quote: "Yes, she was totally influenced by Nudie and totally exploited that." },
    ],
  },
  // johnny-thunders - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Johnny Thunders" (read 19 Dec 2026); quotes from the episode transcripts.
  "johnny-thunders": {
    born: "1952",
    died: "1991",
    diedLine: "Died 23 April 1991, aged 38",
    story:
      "The guitarist of the New York Dolls and the Heartbreakers. He performed with Tish and Snooky.",
    timeline: [
      ["1952", "Born on 15 July in Queens"],
      ["1971", "The New York Dolls"],
      ["1975", "The Heartbreakers"],
      ["1991", "Dies on 23 April in New Orleans, aged 38"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // gertrude-stein - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Gertrude Stein" (read 19 Dec 2026); quotes from the episode transcripts.
  "gertrude-stein": {
    born: "1874",
    died: "1946",
    diedLine: "Died 27 July 1946, aged 72",
    first: "Gertrude",
    story:
      "The writer and collector of the Paris salon. James St. James imitated her style in his audition monologue for NYU.",
    timeline: [
      ["1874", "Born on 3 February in Pennsylvania"],
      ["1903", "Moves to Paris"],
      ["1933", "The Autobiography of Alice B. Toklas"],
      ["1946", "Dies on 27 July in France, aged 72"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // stanley-bard - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Hotel Chelsea" (read 19 Dec 2026); DNAinfo and The Real Deal, 14 Feb 2017; quotes from the episode transcripts.
  "stanley-bard": {
    born: "1934",
    died: "2017",
    diedLine: "Died February 2017 in Florida, aged 82",
    first: "Stanley",
    story:
      "The manager and part-owner of the Chelsea Hotel for decades, who let artists pay late or in art. Chi Chi Valenti says they paid the weekly bill in Steve Mass's five-dollar bills, just to annoy him.",
    timeline: [
      ["1934", "Born"],
      ["1964", "Takes over running the Chelsea Hotel"],
      ["1980s", "Chi Chi Valenti and Johnny Dynell live there"],
      ["2007", "Leaves the hotel"],
      ["2017", "Dies in February, aged 82"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s06e03", who: "Chi Chi Valenti", time: "00:23:59", context: "Paying the rent", quote: "We would take the fives and go torture Stanley Bard with them." },
    ],
  },
  // jean-harlow - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Jean Harlow" (read 19 Dec 2026); quotes from the episode transcripts.
  "jean-harlow": {
    born: "1911",
    died: "1937",
    diedLine: "Died 7 June 1937, aged 26",
    first: "Jean",
    story:
      "The platinum blonde film star of the 1930s. Johnny Dynell says Chi Chi Valenti looked like her in a bias-cut satin gown the night they met.",
    timeline: [
      ["1911", "Born on 3 March in Kansas City"],
      ["1931", "Platinum Blonde"],
      ["1933", "Dinner at Eight"],
      ["1937", "Dies on 7 June in Los Angeles, aged 26"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s06e03", who: "Johnny Dynell", time: "00:24:25", context: "The night they met", quote: "And she was just kind of gorgeous. She looked like Jean Harlow in this, what did you call a bias-cut satin gown?" },
    ],
  },
  // mary-tyler-moore - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Mary Tyler Moore" (read 19 Dec 2026); quotes from the episode transcripts.
  "mary-tyler-moore": {
    born: "1936",
    died: "2017",
    diedLine: "Died 25 January 2017, aged 80",
    story:
      "The TV star of The Dick Van Dyke Show and The Mary Tyler Moore Show. James St. James heard she went to the Mudd Club, and Johnny Dynell says everyone went at some point.",
    timeline: [
      ["1936", "Born on 29 December in Brooklyn"],
      ["1961", "The Dick Van Dyke Show"],
      ["1970", "The Mary Tyler Moore Show"],
      ["2017", "Dies on 25 January, aged 80"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s06e03", who: "James St. James", time: "00:27:59", context: "The Mudd Club", quote: "I do remember hearing that Mary Tyler Moore went to the Mudd Club." },
    ],
  },
  // alan-vega - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Alan Vega" (read 19 Dec 2026); quotes from the episode transcripts.
  "alan-vega": {
    born: "1938",
    died: "2016",
    diedLine: "Died 16 July 2016, aged 78",
    story:
      "The singer of Suicide. As Johnny Dynell tells it, Alan told him everyone had to be in a band and took him to a pawn shop to buy a bass.",
    timeline: [
      ["1938", "Born on 23 June in Brooklyn"],
      ["1970", "Starts Suicide with Martin Rev"],
      ["1977", "Suicide's first album"],
      ["2016", "Dies on 16 July in New York, aged 78"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s06e03", who: "Johnny Dynell", time: "00:31:18", context: "Getting into a band", quote: "Alan Vega from Suicide was like, no, you got to be in a band and everyone's in a band. Took me to a pawn shop, bought a bass, and I was playing at CBGBs and Max's." },
    ],
  },
  // craig-russell - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia "Craig Russell (Canadian actor)" (read 19 Dec 2026); quotes from the episode transcripts.
  "craig-russell": {
    born: "1948",
    died: "1990",
    diedLine: "Died 31 October 1990, aged 42",
    story:
      "The Canadian female impersonator famous for Tallulah, Mae West and Barbra, and the star of Outrageous! He did the town with Nora Burns's crowd in one 1980 diary entry.",
    timeline: [
      ["1948", "Born on 10 January in Toronto"],
      ["1977", "Outrageous!"],
      ["1980", "Out in New York with Nora Burns's crowd"],
      ["1990", "Dies on 31 October in Toronto, aged 42"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // andre-e-putman - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Andrée Putman"; quotes from the episode transcripts.
  "andre-e-putman": {
    born: "1925",
    died: "2013",
    diedLine: "Died 19 January 2013 in Paris, aged 87",
    first: "Putman",
    story:
      "The French interior designer of the Morgans Hotel. James St. James remembers her as part of the Palladium's art-and-design line-up.",
    timeline: [
      ["1925", "Born on 23 December in Paris"],
      ["1978", "Starts Écart"],
      ["1984", "Designs the Morgans Hotel in New York"],
      ["2013", "Dies on 19 January, aged 87"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // caroline-schermerhorn-astor - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Caroline Schermerhorn Astor"; quotes from the episode transcripts.
  "caroline-schermerhorn-astor": {
    born: "1830",
    died: "1908",
    diedLine: "Died 30 October 1908 in New York, aged 78",
    first: "Mrs. Astor",
    story:
      "The Mrs. Astor of the Four Hundred, queen of Gilded Age New York society. She was a Schermerhorn, like Sally Randall's family.",
    timeline: [
      ["1830", "Born on 22 September in New York"],
      ["1853", "Marries William Backhouse Astor Jr."],
      ["1892", "The Four Hundred"],
      ["1908", "Dies on 30 October, aged 78"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s06e07", who: "James St. James", time: "00:49:05", context: "Old New York families", quote: "The Schermerhorns and the Stuyvesants and the Fishes, it doesn't get bigger than that." },
    ],
  },
  // pliny-the-elder - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); quotes from the episode transcripts.
  "pliny-the-elder": {
    born: "AD 23",
    died: "AD 79",
    diedLine: "Died AD 79 at the eruption of Vesuvius",
    first: "Pliny",
    story:
      "The Roman writer of the Natural History. He described how pigments were made, and Sally Randall used him when she reground historical pigments.",
    timeline: [
      ["AD 23", "Born in Como"],
      ["AD 77", "Natural History"],
      ["AD 79", "Dies at the eruption of Vesuvius"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s06e07", who: "Sally Randall", time: "00:54:12", context: "Pigments", quote: "I believe it's Pliny the Elder ... who actually described how different pigments were made." },
    ],
  },
  // maury-paul - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Maury Paul"; quotes from the episode transcripts.
  "maury-paul": {
    born: "1890",
    died: "1942",
    diedLine: "Died 1942",
    first: "Maury",
    story:
      "The society columnist who was the first Cholly Knickerbocker, in the 1930s, as William Norwich tells it.",
    timeline: [
      ["1890", "Born in Philadelphia"],
      ["1919", "Becomes Cholly Knickerbocker"],
      ["1930s", "Names café society"],
      ["1942", "Dies"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s06e08", who: "William Norwich", time: "00:05:39", context: "Cholly Knickerbocker", quote: "And he was the first one, a man named Maury Paul, who was Cholly Knickerbocker. And then there was Igor Cassini, Oleg Cassini's brother." },
    ],
  },
  // igor-cassini - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Igor Cassini"; quotes from the episode transcripts.
  "igor-cassini": {
    born: "1915",
    died: "2002",
    diedLine: "Died 7 January 2002 in Florida, aged 86",
    first: "Igor",
    story:
      "The society columnist who was the next Cholly Knickerbocker after Maury Paul, and Oleg Cassini's brother.",
    timeline: [
      ["1915", "Born on 15 September in Russia"],
      ["1945", "Becomes Cholly Knickerbocker"],
      ["2002", "Dies on 7 January, aged 86"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // oleg-cassini - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Oleg Cassini"; quotes from the episode transcripts.
  "oleg-cassini": {
    born: "1913",
    died: "2006",
    diedLine: "Died 17 March 2006 in New York, aged 92",
    first: "Oleg",
    story:
      "The designer who dressed Jacqueline Kennedy in the White House years, and Igor Cassini's brother.",
    timeline: [
      ["1913", "Born on 11 April in Paris"],
      ["1950", "Starts his New York label"],
      ["1961", "Jacqueline Kennedy's designer"],
      ["2006", "Dies on 17 March, aged 92"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // t-s-eliot - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "T. S. Eliot"; quotes from the episode transcripts.
  "t-s-eliot": {
    born: "1888",
    died: "1965",
    diedLine: "Died 4 January 1965 in London, aged 76",
    first: "Eliot",
    story:
      "The poet of The Waste Land. Fenton Bailey jokes that William Norwich was meant to be the new T. S. Eliot.",
    timeline: [
      ["1888", "Born on 26 September in St. Louis"],
      ["1922", "The Waste Land"],
      ["1939", "Old Possum's Book of Practical Cats"],
      ["1948", "Nobel Prize"],
      ["1965", "Dies on 4 January, aged 76"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // damon-runyon - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Damon Runyon"; quotes from the episode transcripts.
  "damon-runyon": {
    born: "1880",
    died: "1946",
    diedLine: "Died 10 December 1946 in New York, aged 66",
    first: "Runyon",
    story:
      "The writer of Broadway gangsters and gamblers whose stories became Guys and Dolls. William Norwich says his own column voice was Damon Runyonesque.",
    timeline: [
      ["1880", "Born on 4 October in Kansas"],
      ["1910", "Moves to New York"],
      ["1932", "Guys and Dolls stories"],
      ["1946", "Dies on 10 December, aged 66"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s06e08", who: "William Norwich", time: "00:17:04", context: "His column voice", quote: "Because it was a persona I put on. It was Damon Runyonesque." },
    ],
  },
  // vincent-astor - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Vincent Astor"; quotes from the episode transcripts.
  "vincent-astor": {
    born: "1891",
    died: "1959",
    diedLine: "Died 3 February 1959 in New York, aged 67",
    first: "Vincent",
    story:
      "The businessman and philanthropist, Brooke Astor's husband. James St. James says he left her the money with the job of spreading it around New York.",
    timeline: [
      ["1891", "Born on 15 November in New York"],
      ["1948", "Starts the Vincent Astor Foundation"],
      ["1953", "Marries Brooke"],
      ["1959", "Dies on 3 February, aged 67"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s06e08", who: "James St. James", time: "00:22:46", context: "Brooke Astor", quote: "She was the third wife of Vincent Astor, right? And when he died, he left her a hundred million and said, Your job is to spread it around." },
    ],
  },
  // cecil-beaton - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Cecil Beaton"; quotes from the episode transcripts.
  "cecil-beaton": {
    born: "1904",
    died: "1980",
    diedLine: "Died 18 January 1980 in England, aged 76",
    first: "Beaton",
    story:
      "The British photographer and designer of My Fair Lady. William Norwich names him among the Vogue photographers who made society women's legends.",
    timeline: [
      ["1904", "Born on 14 January in London"],
      ["1927", "Starts at Vogue"],
      ["1964", "Oscar for My Fair Lady"],
      ["1980", "Dies on 18 January, aged 76"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // horst-p-horst - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Horst P. Horst"; quotes from the episode transcripts.
  "horst-p-horst": {
    born: "1906",
    died: "1999",
    diedLine: "Died 18 November 1999 in Florida, aged 93",
    first: "Horst",
    story:
      "The German-American Vogue photographer of the Mainbocher Corset. William Norwich names him among the Vogue photographers who made society women's legends.",
    timeline: [
      ["1906", "Born on 14 August in Germany"],
      ["1931", "Starts at Vogue in Paris"],
      ["1939", "The Mainbocher Corset"],
      ["1999", "Dies on 18 November, aged 93"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // richard-avedon - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Richard Avedon"; quotes from the episode transcripts.
  "richard-avedon": {
    born: "1923",
    died: "2004",
    diedLine: "Died 1 October 2004 in Texas, aged 81",
    first: "Avedon",
    story:
      "The fashion and portrait photographer of Harper's Bazaar and Vogue. William Norwich says the Vogue line of society legends usually stopped with him.",
    timeline: [
      ["1923", "Born on 15 May in New York"],
      ["1945", "Starts at Harper's Bazaar"],
      ["1966", "Moves to Vogue"],
      ["2004", "Dies on 1 October, aged 81"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // ganga-stone - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Ganga Stone" via WebFetch; quotes from the episode transcripts.
  "ganga-stone": {
    born: "1941",
    died: "2021",
    diedLine: "Died 2 June 2021 in Saratoga Springs, aged 79",
    first: "Ganga",
    story:
      "The co-founder of God's Love We Deliver, which brought meals to people with AIDS. She wrote to Blaine Trump, and Blaine took William Norwich along, William says.",
    timeline: [
      ["1941", "Born on 30 October in New York"],
      ["1985", "Starts God's Love We Deliver with Jane Best"],
      ["1994", "Leaves the charity"],
      ["2021", "Dies on 2 June, aged 79"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s06e08", who: "William Norwich", time: "00:32:39", context: "God's Love We Deliver", quote: "We had the AIDS crisis, and she got a note from Ganga Stone, who had started God's Love We Deliver, and Blaine went up there once and the second time she went she brought me, because that was my role. I was the chronicler." },
    ],
  },
  // joan-tisch - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); AP obituary, 2 Nov 2017; NYU Tisch; quotes from the episode transcripts.
  "joan-tisch": {
    born: "1927",
    died: "2017",
    diedLine: "Died November 2017, aged 90",
    first: "Joan",
    story:
      "The philanthropist who put her weight behind AIDS care and research, at GMHC and beyond. William Norwich names her among the society women who did.",
    timeline: [
      ["1927", "Born"],
      ["1980s", "Works for GMHC and AIDS research"],
      ["2017", "Dies in November, aged 90"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s06e08", who: "William Norwich", time: "00:33:23", context: "AIDS research", quote: "Joan Tisch, they threw all their weight behind AIDS research." },
    ],
  },
  // glenn-bernbaum - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Avenue magazine "Inside Mortimer's"; quotes from the episode transcripts.
  "glenn-bernbaum": {
    born: "",
    died: "1998",
    diedLine: "Died September 1998",
    first: "Glenn",
    story:
      "The owner of Mortimer's on Lexington Avenue, which William Norwich calls the Studio 54 of the 1980s. With Bill Blass he started the Fête de Famille, a street fair for AIDS research.",
    timeline: [
      ["1976", "Opens Mortimer's"],
      ["1980s", "Starts the Fête de Famille with Bill Blass"],
      ["1998", "Dies in September; Mortimer's closes"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s06e08", who: "William Norwich", time: "00:34:25", context: "The Fête de Famille", quote: "It was a street fair for AIDS research that had been started by Bill Blass ... and Glenn Bernbaum, who was at this point running the Studio 54 of the 80s, there was a restaurant called Mortimer's." },
    ],
  },
  // billy-preston - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Billy Preston"; quotes from the episode transcripts.
  "billy-preston": {
    born: "1946",
    died: "2006",
    diedLine: "Died 6 June 2006 in Arizona, aged 59",
    first: "Billy",
    story:
      "The keyboard player and singer, the fifth Beatle on Get Back and a sideman to the Rolling Stones. Martha Wash first saw Sylvester opening for him, and Bebe Buell says the boys' club really kicked in when he showed up at Montauk.",
    timeline: [
      ["1946", "Born on 2 September in Houston"],
      ["1969", "Plays on the Beatles' Get Back"],
      ["1973", "Will It Go Round in Circles"],
      ["1975", "Tours with the Rolling Stones; at Montauk"],
      ["2006", "Dies on 6 June, aged 59"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // david-hockney - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); The Art Newspaper and AP, 12 Jun 2026; quotes from the episode transcripts.
  "david-hockney": {
    born: "1937",
    died: "2026",
    diedLine: "Died June 2026, aged 88",
    first: "Hockney",
    story:
      "The British painter of the Los Angeles swimming pools. He painted Area's pool for the Art theme and was in the Art invitation photo, came to the party after Andy Warhol's memorial, and Christopher Makos has just seen his show of iPad drawings in Paris.",
    timeline: [
      ["1937", "Born on 9 July in Bradford"],
      ["1967", "A Bigger Splash"],
      ["1980s", "Paints the pool at Area for the Art theme"],
      ["2010s", "Draws on the iPad"],
      ["2026", "Dies in June, aged 88"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s03e06", who: "James St. James", time: "00:18:33", context: "Area's Art invitation", quote: "It was one of those all-time amazing photos that you managed to get. Like you said, Julian Schnabel, Robert Mapplethorpe, Andy Warhol, David Hockney." },
    ],
  },
  // howard-brookner - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Howard Brookner"; quotes from the episode transcripts.
  "howard-brookner": {
    born: "1954",
    died: "1989",
    diedLine: "Died 27 April 1989 in New York, aged 34",
    first: "Howard",
    story:
      "The filmmaker who made Burroughs: The Movie, and Brad Gooch's partner. Brad says Howard was far more part of the Burroughs scene than he was.",
    timeline: [
      ["1954", "Born in New York"],
      ["1983", "Burroughs: The Movie"],
      ["1989", "Bloodhounds of Broadway"],
      ["1989", "Dies of AIDS on 27 April, aged 34"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s05e05", who: "Brad Gooch", time: "00:23:17", context: "Howard and Burroughs", quote: "Yeah, well, first, he was friends with James Grauerholz, who was Burroughs' young boyfriend, assistant guy." },
    ],
  },
  // judith-peabody - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Judith Peabody" via WebFetch; quotes from the episode transcripts.
  "judith-peabody": {
    born: "1930",
    died: "2010",
    diedLine: "Died 25 July 2010 in New York, aged 80",
    first: "Judy",
    story:
      "The dancer and philanthropist who worked at GMHC early in the AIDS crisis, raising money, leading support groups and caring for ten people with AIDS. William Norwich says she got through to Nancy Reagan.",
    timeline: [
      ["1930", "Born on 6 May in Richmond, Virginia"],
      ["1980s", "Volunteers with GMHC"],
      ["1980s", "Gets through to Nancy Reagan"],
      ["2010", "Dies on 25 July, aged 80"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s06e08", who: "William Norwich", time: "00:34:18", context: "AIDS and the White House", quote: "Judy Peabody got through to Mrs. Reagan." },
    ],
  },
  // donna-douglas - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Donna Douglas"; quotes from the episode transcripts.
  "donna-douglas": {
    born: "1932",
    died: "2015",
    diedLine: "Died 1 January 2015 in Louisiana, aged 82",
    first: "Donna",
    story:
      "Elly May of The Beverly Hillbillies. The Club Kids gave her a nightlife award at a barn party with hay bales and chickens, as James St. James and Amanda Lepore remember.",
    timeline: [
      ["1932", "Born on 26 September in Louisiana"],
      ["1962", "The Beverly Hillbillies"],
      ["1990s", "At the Club Kids' barn party"],
      ["2015", "Dies on 1 January, aged 82"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s05e03", who: "James St. James", time: "00:39:04", context: "The nightlife award", quote: "Yes, Donna Douglas, who is Elly May. And she was old at this point. And they made her dress up like Elly May." },
      { episode: "s05e03", who: "Amanda Lepore", time: "00:40:34", context: "The party", quote: "I remember the Donna Douglas because they did like a barn." },
    ],
  },
  // izora-armstead - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Izora Armstead"; quotes from the episode transcripts.
  "izora-armstead": {
    born: "1942",
    died: "2004",
    diedLine: "Died 16 September 2004 in California, aged 62",
    first: "Izora",
    story:
      "Martha Wash's partner in Two Tons o' Fun and the Weather Girls. They had sung together in a gospel group, so Martha brought her in when Sylvester asked for another singer.",
    timeline: [
      ["1942", "Born on 2 July in Texas"],
      ["1976", "Sings with Sylvester"],
      ["1980", "Two Tons o' Fun"],
      ["1982", "It's Raining Men, as the Weather Girls"],
      ["2004", "Dies on 16 September, aged 62"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // leo-castelli - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Leo Castelli"; quotes from the episode transcripts.
  "leo-castelli": {
    born: "1907",
    died: "1999",
    diedLine: "Died 21 August 1999 in New York, aged 91",
    first: "Leo",
    story:
      "The art dealer of Jasper Johns, Robert Rauschenberg and pop art. His gallery was on the art circuit of the 1980s, and Brad Gooch describes a photo of him walking in with Keith Haring's father.",
    timeline: [
      ["1907", "Born on 4 September in Trieste"],
      ["1957", "Opens his gallery in New York"],
      ["1958", "Shows Jasper Johns"],
      ["1999", "Dies on 21 August, aged 91"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s05e05", who: "Brad Gooch", time: "01:01:10", context: "The photo", quote: "Yeah, there was Leo Castelli going into the Castelli gallery." },
    ],
  },
  // ronald-reagan - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Ronald Reagan"; quotes from the episode transcripts.
  "ronald-reagan": {
    born: "1911",
    died: "2004",
    diedLine: "Died 5 June 2004 in Los Angeles, aged 93",
    first: "Reagan",
    story:
      "The actor who became the 40th President of the United States, in office from 1981 to 1989. ACT UP fought to make his administration notice AIDS, and Bebe Buell says everything started to change when he became president.",
    timeline: [
      ["1911", "Born on 6 February in Illinois"],
      ["1967", "Governor of California"],
      ["1981", "Becomes president"],
      ["1987", "Speaks about AIDS for the first time at length"],
      ["2004", "Dies on 5 June, aged 93"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e03", who: "Bebe Buell", time: "00:48:01", context: "The 1980s", quote: "And when Ronald Reagan became president, that's when everything started to change." },
    ],
  },
  // cody-ravioli - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); BrooklynVegan "Codie Ravioli, RIP", Oct 2013; quotes from the episode transcripts.
  "cody-ravioli": {
    born: "",
    died: "2013",
    diedLine: "Died 23 October 2013",
    first: "Cody",
    story:
      "Codie Leone, known as Cody Ravioli, the trans stylist and makeup artist at Patricia Field's, and one of the Boy Bar beauties. James St. James lived with her once, and she got the blame for making Madonna wait outside the shop for an hour.",
    timeline: [
      ["1980s", "One of the Boy Bar beauties"],
      ["1980s", "Works at Patricia Field's"],
      ["1990s", "At the Style Summit with Waltpaper"],
      ["2013", "Dies on 23 October"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s01e06", who: "Waltpaper", time: "00:44:38", context: "The Style Summit", quote: "And I remember Cody Ravioli was like, are you a boy or a girl? And I said, neither." },
      { episode: "s03e01", who: "Patricia Field", time: "00:18:41", context: "Madonna waiting outside", quote: "Yeah, I wasn't there at that Madonna situation, but it was Cody Ravioli." },
    ],
  },
  // angelo-badalamenti - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Angelo Badalamenti"; quotes from the episode transcripts.
  "angelo-badalamenti": {
    born: "1937",
    died: "2022",
    diedLine: "Died 11 December 2022 in New Jersey, aged 85",
    first: "Angelo",
    story:
      "The composer who wrote the music for David Lynch's Blue Velvet and Twin Peaks, including Falling with Julee Cruise.",
    timeline: [
      ["1937", "Born on 22 March in Brooklyn"],
      ["1986", "Blue Velvet"],
      ["1990", "Twin Peaks and Falling with Julee Cruise"],
      ["2001", "Mulholland Drive"],
      ["2022", "Dies on 11 December, aged 85"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // arata-isozaki - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Arata Isozaki"; quotes from the episode transcripts.
  "arata-isozaki": {
    born: "1931",
    died: "2022",
    diedLine: "Died 28 December 2022 in Okinawa, aged 91",
    first: "Isozaki",
    story:
      "The Japanese architect who built the Palladium club inside an old movie palace on 14th Street for Steve Rubell and Ian Schrager in 1985.",
    timeline: [
      ["1931", "Born on 23 July in Ōita, Japan"],
      ["1985", "The Palladium opens with his interior"],
      ["1986", "The Museum of Contemporary Art in Los Angeles"],
      ["2019", "Pritzker Prize"],
      ["2022", "Dies on 28 December, aged 91"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // Story names without a page, batch 8 (20 Dec 2026), full roll-out at creation (Lisa, 19 Dec 2026). Desi Arnaz -
  // Wikipedia "Desi Arnaz" (read 20 Dec 2026). Named in our El Morocco story (the 1940 wedding reception). Videos oEmbed-checked.
  "desi-arnaz": {
    born: "1917",
    died: "1986",
    diedLine: "Died 2 December 1986 in Del Mar, California, aged 69",
    aka: "Desiderio Alberto Arnaz y de Acha III",
    story:
      "The Cuban bandleader who brought the conga line to New York and played Ricky Ricardo opposite his wife, Lucille Ball, on I Love Lucy. Their wedding reception in 1940 was at El Morocco.",
    timeline: [
      ["1917", "Born in Santiago de Cuba on 2 March"],
      ["1930s", "Sings with Xavier Cugat's band, then leads his own; brings the conga line to New York at the La Conga club"],
      ["1939", "On Broadway in Rodgers and Hart's Too Many Girls"],
      ["1940", "Makes the film of Too Many Girls with Lucille Ball; they marry on 30 November, with the reception at El Morocco"],
      ["1946", "Babalu, with his orchestra"],
      ["1950", "Starts Desilu with Lucille Ball"],
      ["1951", "I Love Lucy on CBS, as the bandleader Ricky Ricardo"],
      ["1960", "He and Lucille Ball divorce"],
      ["1976", "His memoir, A Book"],
      ["1986", "Dies in Del Mar on 2 December, aged 69"],
    ],
    liftedUp: [],
    rooms: ["El Morocco"],
    also: { heading: "His wife and partner", names: ["Lucille Ball"] },
    said: [],
    videos: [
      { id: "q2_YHVli7bU", title: "Desi Arnaz - Babalu, a 1947 record" },
      { id: "lW0WHc8ZJwo", title: "I Love Lucy - Lucy and Ethel order 700 pounds of beef" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLP-RBURXyxVw",
    workVideos: { "Desi Arnaz – Babalu": "q2_YHVli7bU" },
  },
  // Thomas Lamb - historic tie-in page (runbook: outside figures). Wikipedia "Thomas W. Lamb" (read 20 Dec 2026). Named in our
  // Palladium story (his Academy of Music, 1927). No video found.
  "thomas-lamb": {
    born: "1870",
    died: "1942",
    diedLine: "Died 26 February 1942 in New York, aged 71",
    story:
      "The Scottish-born architect of New York's movie palaces. His Academy of Music on 14th Street opened in 1927; renamed the Palladium, it became the club of 1985.",
    timeline: [
      ["1870", "Born in Dundee, Scotland, on 5 May"],
      ["1919", "The Capitol Theatre on Broadway"],
      ["1924", "Loew's State Theatre in Times Square"],
      ["1925", "The third Madison Square Garden"],
      ["1927", "The Academy of Music opens as a movie palace"],
      ["1930", "Loew's 175th Street Theatre, now the United Palace"],
      ["1942", "Dies in New York on 26 February, aged 71"],
      ["1985", "His Academy of Music opens as the club Palladium"],
    ],
    liftedUp: [],
    rooms: ["Palladium"],
    also: { heading: "In his building, later", names: ["Steve Rubell", "Ian Schrager"] },
    said: [],
  },
  // Ileana Sonnabend - Wikipedia "Ileana Sonnabend" (read 20 Dec 2026). Named in our Annina Nosei story (she worked in her
  // Paris gallery). Videos oEmbed-checked 20 Dec 2026.
  "ileana-sonnabend": {
    born: "1914",
    died: "2007",
    diedLine: "Died 21 October 2007 at home in Manhattan, aged 92",
    aka: "Ileana Schapira",
    story:
      "The Bucharest-born dealer who showed Warhol and Lichtenstein to Paris and then opened in SoHo, at 420 West Broadway. Annina Nosei started out in her Paris gallery; Leo Castelli was her first husband.",
    timeline: [
      ["1914", "Born Ileana Schapira in Bucharest on 29 October"],
      ["1932", "Meets Leo Castelli in Bucharest; they marry"],
      ["1959", "Divorces Leo Castelli and marries Michael Sonnabend"],
      ["1962", "Opens her gallery in Paris, on the Quai des Grands-Augustins, and brings Warhol and Lichtenstein to Europe"],
      ["1970", "Opens in New York; from 1971 at 420 West Broadway in SoHo"],
      ["1970s", "Shows Gilbert & George and Vito Acconci, later Jeff Koons"],
      ["2000", "Moves the gallery to West 22nd Street in Chelsea"],
      ["2007", "Dies at home in Manhattan on 21 October, aged 92"],
      ["2013", "MoMA's Ileana Sonnabend: Ambassador for the New"],
    ],
    liftedUp: [],
    rooms: ["SoHo", "Paris"],
    also: { heading: "In her gallery", names: ["Annina Nosei", "Leo Castelli", "Vito Acconci", "Andy Warhol"] },
    said: [],
    videos: [
      { id: "hqVsmaZ8AJs", title: "Ileana Sonnabend: An Italian Portrait (Peggy Guggenheim Collection)" },
      { id: "wiUoeL8pTjk", title: "Inside Sonnabend Gallery in the 1970s (Christie's)" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLbslXQbDQSQU",
    workVideos: { "Ileana Sonnabend: An Italian Portrait": "hqVsmaZ8AJs" },
  },
  // Bruno Bischofberger - Wikipedia "Bruno Bischofberger" (read 20 Dec 2026); death: Artforum and ArtReview obituaries
  // (9 May 2026, Zurich, aged 86). Named in our Annina Nosei and Basquiat stories. Video oEmbed-checked 20 Dec 2026.
  "bruno-bischofberger": {
    born: "1940",
    died: "2026",
    diedLine: "Died 9 May 2026 in Zurich, aged 86",
    story:
      "The Zurich dealer who sold Warhol in Europe and became Jean-Michel Basquiat's dealer in 1982, after Annina Nosei. He brought Warhol and Basquiat together for their collaborations, and Dennis Hopper played him in Basquiat.",
    timeline: [
      ["1940", "Born in Zurich on 1 January"],
      ["1963", "Opens his gallery in Zurich"],
      ["1966", "Meets Andy Warhol in New York"],
      ["1970", "Warhol paints his portrait"],
      ["1982", "Becomes Jean-Michel Basquiat's dealer, after Annina Nosei"],
      ["1984", "Sets up the Warhol and Basquiat collaborations, some with Francesco Clemente"],
      ["1996", "Dennis Hopper plays him in Julian Schnabel's Basquiat"],
      ["2026", "Dies in Zurich on 9 May, aged 86"],
    ],
    liftedUp: [],
    rooms: ["Zurich"],
    also: { heading: "His artists", names: ["Andy Warhol", "Jean-Michel Basquiat", "Francesco Clemente"] },
    said: [],
    videos: [{ id: "E8UgmZ2bMg8", title: "Bruno Bischofberger on the Warhol-Basquiat collaborations, Zurich, March 2023 (Judith Benhamou)" }],
    workVideos: { "Warhol and Basquiat: the collaborations": "E8UgmZ2bMg8" },
  },
  // Vito Acconci - Wikipedia "Vito Acconci" (read 20 Dec 2026; it gives 27 and 28 April, so the day is left out). Named in
  // our Diego Cortez story (his studio assistant). Videos oEmbed-checked 20 Dec 2026.
  "vito-acconci": {
    born: "1940",
    died: "2017",
    diedLine: "Died in April 2017 in Manhattan, aged 77",
    story:
      "The poet who turned his own body into his art in late-1960s New York, then made buildings and islands with Acconci Studio. Diego Cortez was his studio assistant.",
    timeline: [
      ["1940", "Born in the Bronx on 24 January"],
      ["Late 1960s", "Edits the poetry magazine 0 to 9 with Bernadette Mayer"],
      ["1969", "Following Piece: he follows strangers through New York until they go indoors"],
      ["1970s", "Shows at Ileana Sonnabend's gallery; Diego Cortez works in his studio"],
      ["1980", "Instant House"],
      ["1988", "Starts Acconci Studio in Brooklyn"],
      ["2003", "The Murinsel, a steel island in the river Mur at Graz"],
      ["2017", "Dies in Manhattan in April, aged 77"],
    ],
    liftedUp: [],
    rooms: ["Brooklyn"],
    also: { heading: "In his studio", names: ["Diego Cortez", "Ileana Sonnabend"] },
    said: [],
    videos: [
      { id: "HAGHz27Flcg", title: "Vito Acconci: Where We Are Now (MoMA Artist Stories)" },
      { id: "B7Bs4hv6Pbg", title: "Vito Acconci, 1988 (Media Burn Archive)" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLO7SNydE6jaE",
  },
  // Dennis Oppenheim - Wikipedia "Dennis Oppenheim" (read 20 Dec 2026). Named in our Diego Cortez story (his studio
  // assistant). Video oEmbed-checked 20 Dec 2026.
  "dennis-oppenheim": {
    born: "1938",
    died: "2011",
    diedLine: "Died 21 January 2011 in New York, of cancer, aged 72",
    story:
      "The land and body artist of the late 1960s, who later built big public sculptures such as Device to Root Out Evil, a church stood on its steeple. Diego Cortez was his studio assistant.",
    timeline: [
      ["1938", "Born in Electric City, Washington, on 6 September"],
      ["1968", "Annual Rings: tree rings ploughed into the snow across the US-Canada border"],
      ["1970", "Reading Position for Second Degree Burn: a day in the sun with a book on his chest"],
      ["1970s", "Diego Cortez works in his studio"],
      ["1974", "Recall, a video installation"],
      ["1997", "Device to Root Out Evil, at the Venice Biennale"],
      ["2011", "Dies in New York on 21 January, aged 72"],
    ],
    liftedUp: [],
    rooms: ["New York"],
    also: { heading: "In his studio", names: ["Diego Cortez"] },
    said: [],
    videos: [{ id: "9Xk60mf3UhM", title: "A Conversation with Dennis Oppenheim, part 1 (Focus on the Masters)" }],
  },
  // edit-deak - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Edit DeAk"; Artforum obituary (gives 1950 as her birth year); quotes from the episode transcripts.
  "edit-deak": {
    born: "1948",
    died: "2017",
    diedLine: "Died 9 June 2017 in New York, aged 68",
    first: "Edit",
    story:
      "The Hungarian-born art critic who co-founded the downtown art paper Art-Rite in 1973 and the artists' book shop Printed Matter in 1976. She taught art criticism at the School of Visual Arts, where Sally Randall became her assistant, and Johnny Dynell, who lived with her on Wooster Street, borrowed her case of records when he started DJing at the Mudd Club.",
    timeline: [
      ["1948", "Born in Budapest (Artforum's obituary says 1950)"],
      ["1968", "Leaves Hungary for the West, hidden in the boot of a car"],
      ["1972", "Art history degree from Columbia"],
      ["1973", "Co-founds Art-Rite, given away free to the art world"],
      ["1976", "Co-founds Printed Matter with Walter Robinson, Sol LeWitt, Lucy Lippard and others"],
      ["2017", "Dies on 9 June in New York, aged 68"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s06e07", who: "Sally Randall", time: "00:18:06", context: "Sally on her teacher at SVA", quote: "She was my teacher for art criticism. And the first class we had, she told us all to just write a critique of a certain artist's work. And everybody read theirs, and I read mine, and she said to the rest of the class, that's a criticism... And I ended up becoming Edit's assistant." },
      { episode: "s02e11", who: "Richard Boch", time: "00:37:33", context: "Richard on how Johnny Dynell started DJing", quote: "He basically took DJ lessons from Anita. He borrowed a case of vinyl records from Edit DeAk, who he was living with at the time on Wooster Street." },
    ],
  },
  // paul-mcgregor - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Shag (haircut)", citing the Pines People profile "Paul McGregor 1935-2013"; quotes from the episode transcripts.
  "paul-mcgregor": {
    born: "1935",
    died: "2013",
    diedLine: "Died 2013",
    first: "Paul",
    story:
      "The New York hairdresser credited with the shag haircut Jane Fonda wore in Klute (1971); he first called the cut \"the Funky\". On the show, Connie Fleming remembers his salon upstairs from the bar that became Boy Bar.",
    timeline: [
      ["1935", "Born"],
      ["1971", "Jane Fonda's shag in Klute, the cut he is credited with"],
      ["2013", "Dies"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e05", who: "Connie Fleming", time: "00:11:00", context: "Connie on the building before Boy Bar", quote: "Paul McGregor had the salon upstairs. Which, legend has it, when Jane Fonda was doing Klute, she went there to go and get the Klute cut." },
    ],
  },
  // jordan - quick In memoriam pass (Lisa, 19 Dec 2026: "quick pass on all now"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Pamela Rooke"; NME and Irish Times obituaries, April 2022; quotes from the episode transcripts.
  "jordan": {
    born: "1955",
    died: "2022",
    diedLine: "Died 3 April 2022 in Seaford, aged 66",
    first: "Jordan",
    story:
      "Pamela Rooke, known simply as Jordan, was the face of punk behind the counter of SEX, Vivienne Westwood and Malcolm McLaren's shop at 430 King's Road. She played Amyl Nitrate in Derek Jarman's Jubilee (1978), the film Nell Campbell was in with her, and managed the Ants in their first year.",
    timeline: [
      ["1955", "Born on 23 June in Seaford, East Sussex"],
      ["Mid-1970s", "Starts at SEX, 430 King's Road"],
      ["1977", "Manages the Ants, later Adam and the Ants"],
      ["1978", "Stars as Amyl Nitrate in Derek Jarman's Jubilee"],
      ["2019", "Her memoir Defying Gravity, written with Cathi Unsworth"],
      ["2022", "Dies on 3 April in Seaford, aged 66"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // abbie-hoffman - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Abbot Howard Hoffman"; quotes from the episode transcripts.
  "abbie-hoffman": {
    born: "1936",
    died: "1989",
    diedLine: "Died 12 April 1989 in Solebury Township, Pennsylvania, aged 52",
    first: "Abbie",
    story:
      "The Yippie activist of the 1960s and 70s. Richard Boch names him among the crowd at One University Place, where artists and musicians hung out before the clubs.",
    timeline: [
      ["1936", "Born on 30 November in Worcester, Massachusetts"],
      ["1968", "Co-founds the Yippies"],
      ["1989", "Dies on 12 April, aged 52"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e11", who: "Richard Boch", time: "00:54:01", context: "Who hung out there", quote: "John Chamberlain, Robert Rauschenberg, all of those people hung out. David Bowie, Abbie Hoffman, they all hung out." },
    ],
  },
  // ace-frehley - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Paul Daniel"; quotes from the episode transcripts.
  "ace-frehley": {
    born: "1951",
    died: "2025",
    diedLine: "Died 16 October 2025 in Morristown, New Jersey, aged 74",
    first: "Ace",
    story:
      "Lead guitarist and a founding member of Kiss, the Spaceman. Bob Gruen brought him to see Miss Guy's band, the Toilet Boys, play.",
    timeline: [
      ["1951", "Born on 27 April in The Bronx, New York City"],
      ["1973", "Founds Kiss"],
      ["1990s", "Comes to see the Toilet Boys with Bob Gruen, as Miss Guy remembers"],
      ["2025", "Dies on 16 October, aged 74"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s03e10", who: "Miss Guy", time: "00:42:41", context: "The Toilet Boys take off", quote: "Bob Gruen brought Ace Frehley from Kiss to see us play. We started getting a lot of press." },
    ],
  },
  // agne-s-varda - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Agnès Varda"; quotes from the episode transcripts.
  "agne-s-varda": {
    born: "1928",
    died: "2019",
    diedLine: "Died 29 March 2019 in Paris, France, aged 90",
    first: "Agnès",
    story:
      "The Belgian-born French filmmaker, artist and photographer. Susan Seidelman names her among the very few women directing films when she started out.",
    timeline: [
      ["1928", "Born on 30 May in Ixelles, Brussels"],
      ["1955", "First feature, La Pointe Courte"],
      ["2019", "Dies on 29 March, aged 90"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // alan-j-pakula - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Alan Jay Pakula"; quotes from the episode transcripts.
  "alan-j-pakula": {
    born: "1928",
    died: "1998",
    diedLine: "Died 19 November 1998 in Melville, New York, aged 70",
    first: "Alan",
    story:
      "The film director of Klute, The Parallax View and All the President's Men. Dustin Pittman worked on one of his films and calls him incredible and fabulous.",
    timeline: [
      ["1928", "Born on 7 April in The Bronx, New York City"],
      ["1971", "Klute"],
      ["1976", "All the President's Men"],
      ["1998", "Dies on 19 November, aged 70"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // alan-parker - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Sir Alan William Parker"; quotes from the episode transcripts.
  "alan-parker": {
    born: "1944",
    died: "2020",
    diedLine: "Died 31 July 2020 in London, aged 76",
    first: "Alan",
    story:
      "The English director of Midnight Express, Fame and Shoot the Moon. Shoot the Moon was in competition at Cannes the year Susan Seidelman took Smithereens there.",
    timeline: [
      ["1944", "Born on 14 February in Islington, London"],
      ["1980", "Fame"],
      ["1982", "Shoot the Moon, in competition at Cannes"],
      ["2020", "Dies on 31 July, aged 76"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // alexander-the-great - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Alexander III of Macedon"; quotes from the episode transcripts.
  "alexander-the-great": {
    born: "356 BC",
    died: "323 BC",
    diedLine: "Died in 323 BC in Babylon, aged 32",
    first: "Alexander",
    story:
      "The king of Macedon whose empire stretched from Greece to India. Linda Simpson names him when she talks about the gay history the books leave out.",
    timeline: [
      ["356 BC", "Born in Pella, Macedon"],
      ["336 BC", "Becomes king of Macedon"],
      ["323 BC", "Dies in Babylon, aged 32"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e09", who: "Linda Simpson", time: "01:02:18", context: "Gay history", quote: "You can't read a book about gay Alexander the Great, gay Florence Nightingale, gay this one, that one." },
    ],
  },
  // alexis-arquette - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Alexis Arquette"; quotes from the episode transcripts.
  "alexis-arquette": {
    born: "1969",
    died: "2016",
    diedLine: "Died 11 September 2016 in Los Angeles, California, aged 47",
    first: "Alexis",
    story:
      "Actor and transgender activist from the Arquette family. Raja names her among the older Los Angeles girls she looked up to.",
    timeline: [
      ["1969", "Born on 28 July in Los Angeles, California"],
      ["1990s", "One of the older LA girls Raja looks up to"],
      ["2016", "Dies on 11 September, aged 47"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s06e04", who: "Raja", time: "00:30:18", context: "The older girls", quote: "I was looking up to and they were, they were really the template of what I thought drag would look like." },
    ],
  },
  // amos-vogel - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Amos Vogel"; quotes from the episode transcripts.
  "amos-vogel": {
    born: "1921",
    died: "2012",
    diedLine: "Died 24 April 2012 in New York, aged 91",
    first: "Amos",
    story:
      "The New York film curator who founded Cinema 16 and co-founded the New York Film Festival. Dustin Pittman names him when he talks about underground cinema.",
    timeline: [
      ["1921", "Born on 18 April in Vienna"],
      ["1947", "Founds Cinema 16"],
      ["1963", "Co-founds the New York Film Festival"],
      ["2012", "Dies on 24 April in New York, aged 91"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // andrea-feldman - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Andrea Feldman"; quotes from the episode transcripts.
  "andrea-feldman": {
    born: "1948",
    died: "1972",
    diedLine: "Died 8 August 1972 in New York City, aged 24",
    first: "Andrea",
    story:
      "Actor and Warhol superstar, in Heat and Trash. Dustin Pittman names her among the Warhol crowd in the back room at Max's Kansas City.",
    timeline: [
      ["1948", "Born on 1 April in New York City"],
      ["1970", "Trash"],
      ["1972", "Heat"],
      ["1970s", "In the back room at Max's Kansas City"],
      ["1972", "Dies on 8 August, aged 24"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // anita-ekberg - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Kerstin Anita Marianne Ekberg"; quotes from the episode transcripts.
  "anita-ekberg": {
    born: "1931",
    died: "2015",
    diedLine: "Died 11 January 2015 in Rocca di Papa, Italy, aged 83",
    first: "Anita",
    story:
      "The Swedish actor of Fellini's La Dolce Vita. James St. James says Tish Gervais was Anita Ekberg that night.",
    timeline: [
      ["1931", "Born on 29 September in Malmö, Sweden"],
      ["1960", "La Dolce Vita"],
      ["2015", "Dies on 11 January, aged 83"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e10", who: "James St. James", time: "00:04:00", context: "That night", quote: "You were Anita Ekberg, you were out, you were." },
    ],
  },
  // anjanette-comer - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Anjanette Comer"; quotes from the episode transcripts.
  "anjanette-comer": {
    born: "1939",
    died: "2026",
    diedLine: "Died 28 May 2026 in Santa Monica, California, aged 86",
    first: "Anjanette",
    story:
      "The actor of The Appaloosa and The Baby. Mickey Boardman's film club has watched The Baby, with her and Ruth Roman.",
    timeline: [
      ["1939", "Born on 7 August in Dawson, Texas"],
      ["1966", "The Appaloosa"],
      ["1973", "The Baby"],
      ["2026", "Dies on 28 May, aged 86"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e02", who: "Mickey Boardman", time: "00:37:40", context: "The film club", quote: "Some of the classics we've done over the years include The Baby with Ruth Roman and Anjanette Comer." },
    ],
  },
  // betsy-bloomingdale - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Betsy Bloomingdale"; quotes from the episode transcripts.
  "betsy-bloomingdale": {
    born: "1922",
    died: "2016",
    diedLine: "Died 19 July 2016 in Los Angeles, California, aged 93",
    first: "Betsy",
    story:
      "The Los Angeles socialite on the International Best Dressed List. James St. James remembers Jerry Zipkin walking Nancy Reagan and Betsy Bloomingdale.",
    timeline: [
      ["1922", "Born on 2 August in Beverly Hills, California"],
      ["1962", "First on the International Best Dressed List"],
      ["2016", "Dies on 19 July, aged 93"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e01", who: "James St. James", time: "00:33:49", context: "The walker", quote: "Jerry Zipkin was Nancy Reagan's great walker, if I recall, and Betsy Bloomingdale." },
    ],
  },
  // bette-davis - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Ruth Elizabeth"; quotes from the episode transcripts.
  "bette-davis": {
    born: "1908",
    died: "1989",
    diedLine: "Died 6 October 1989 in Neuilly-sur-Seine, France, aged 81",
    first: "Bette",
    story:
      "One of Hollywood's great actors, twice an Oscar winner. Mickey Boardman's film club likes great stars brought low, with lots of old Bette Davis.",
    timeline: [
      ["1908", "Born on 5 April in Lowell, Massachusetts"],
      ["1950", "All About Eve"],
      ["1962", "What Ever Happened to Baby Jane?"],
      ["1989", "Dies on 6 October, aged 81"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e02", who: "Mickey Boardman", time: "00:37:47", context: "The film club", quote: "We like great stars brought low." },
    ],
  },
  // betty-grable - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Elizabeth Ruth Grable"; quotes from the episode transcripts.
  "betty-grable": {
    born: "1916",
    died: "1973",
    diedLine: "Died 2 July 1973 in Santa Monica, California, aged 56",
    first: "Betty",
    story:
      "The 1940s film star and pin-up girl. Matthew from Boy Bar gave Miss Guy a Betty Grable hairdo for her first show.",
    timeline: [
      ["1916", "Born on 18 December in St. Louis, Missouri"],
      ["1943", "The famous pin-up photo"],
      ["1973", "Dies on 2 July, aged 56"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // bill-cunningham - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "William John Cunningham Jr."; quotes from the episode transcripts.
  "bill-cunningham": {
    born: "1929",
    died: "2016",
    diedLine: "Died 25 June 2016 in New York City, aged 87",
    first: "Bill",
    story:
      "The New York Times street-style photographer on his bicycle. Nell Campbell remembers him photographing the nights.",
    timeline: [
      ["1929", "Born on 13 March in Boston, Massachusetts"],
      ["1978", "On the Times' street-style beat"],
      ["2016", "Dies on 25 June, aged 87"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // billy-name - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "William George Linich"; quotes from the episode transcripts.
  "billy-name": {
    born: "1940",
    died: "2016",
    diedLine: "Died 18 July 2016 in Poughkeepsie, New York, aged 76",
    first: "Billy",
    story:
      "Photographer and lighting designer of Warhol's Factory, who covered it in silver. He was in the Thank You, Andy Warhol show at Trey Speegle's Chelsea exhibition.",
    timeline: [
      ["1940", "Born on 22 February in Poughkeepsie, New York"],
      ["1964", "Covers the Factory in silver"],
      ["2010s", "In the Thank You, Andy Warhol show at Trey Speegle's Chelsea exhibition"],
      ["2016", "Dies on 18 July, aged 76"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e07", who: "Trey Speegle", time: "00:56:38", context: "The Chelsea show", quote: "We had an exhibit of a lot of people who were in the book, like Billy Name, and myself." },
    ],
  },
  // blaze-starr - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Blaze Starr"; quotes from the episode transcripts.
  "blaze-starr": {
    born: "1932",
    died: "2015",
    diedLine: "Died 15 June 2015 in Wilsondale, West Virginia, aged 83",
    first: "Blaze",
    story:
      "The burlesque star, The Hottest Blaze in Burlesque. April Palmieri saw her outside a strip club in Miami.",
    timeline: [
      ["1932", "Born on 10 April in Wayne County, West Virginia"],
      ["1950s", "Burlesque star"],
      ["1989", "The film Blaze tells her story"],
      ["2015", "Dies on 15 June, aged 83"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s05e08", who: "April Palmieri", time: "00:34:50", context: "In Miami", quote: "And then we walked past the strip club and Blaze Starr was outside." },
    ],
  },
  // brian-jones - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Lewis Brian Hopkin Jones"; quotes from the episode transcripts.
  "brian-jones": {
    born: "1942",
    died: "1969",
    diedLine: "Died 3 July 1969 in Hartfield, East Sussex, aged 27",
    first: "Brian",
    story:
      "A founder of the Rolling Stones. In James St. James's story of the party, Patti Smith goes on about him, as she always did.",
    timeline: [
      ["1942", "Born on 28 February in Cheltenham, Gloucestershire"],
      ["1962", "Founds the Rolling Stones"],
      ["1969", "Dies on 3 July, aged 27"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e02", who: "James St. James", time: "00:05:27", context: "The party", quote: "Patti's OD'ing in the bathroom or something. Going on about Brian Jones, like she always does." },
    ],
  },
  // bryan-guinness - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Bryan Walter Guinness, 2nd Baron Moyne"; quotes from the episode transcripts.
  "bryan-guinness": {
    born: "1905",
    died: "1992",
    diedLine: "Died 6 July 1992 in Biddesden, Wiltshire, aged 86",
    first: "Bryan",
    story:
      "Writer and poet, heir to part of the Guinness brewing fortune and Daphne Guinness's grandfather. He was Diana Mitford's first husband.",
    timeline: [
      ["1905", "Born on 27 October in London"],
      ["1929", "Marries Diana Mitford"],
      ["1992", "Dies on 6 July, aged 86"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e01", who: "James St. James", time: "00:25:07", context: "The backstory", quote: "Diana Mitford married Bryan Guinness, your grandfather." },
    ],
  },
  // charles-strouse - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Charles Louis Strouse"; quotes from the episode transcripts.
  "charles-strouse": {
    born: "1928",
    died: "2025",
    diedLine: "Died 15 May 2025 in New York City, aged 96",
    first: "Charles",
    story:
      "The composer of Bye Bye Birdie, Applause and Annie. Richard Boch remembers him doing a revue at the Ballroom.",
    timeline: [
      ["1928", "Born on 7 June in New York City"],
      ["1960", "Bye Bye Birdie"],
      ["1977", "Annie"],
      ["2025", "Dies on 15 May, aged 96"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e11", who: "Richard Boch", time: "00:09:59", context: "At the Ballroom", quote: "Nightclub back there with Charles Strouse, the composer. He did a revue there, people like that." },
    ],
  },
  // chessy-rayner - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Chesbrough Lewis Rayner"; quotes from the episode transcripts.
  "chessy-rayner": {
    born: "1931",
    died: "1998",
    diedLine: "Died 26 February 1998, aged 66",
    first: "Chessy",
    story:
      "Interior decorator, fashion editor and writer. Daphne Guinness remembers her at Mortimer's.",
    timeline: [
      ["1931", "Born on 25 September"],
      ["1980s", "At Mortimer's, as Daphne Guinness remembers"],
      ["1998", "Dies on 26 February, aged 66"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // christopher-hitchens - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Christopher Eric Hitchens"; quotes from the episode transcripts.
  "christopher-hitchens": {
    born: "1949",
    died: "2011",
    diedLine: "Died 15 December 2011 in Houston, Texas, aged 62",
    first: "Christopher",
    story:
      "The British and American writer and journalist. Daphne Guinness says he was a great friend of Jessica Mitford, and of hers.",
    timeline: [
      ["1949", "Born on 13 April in Portsmouth"],
      ["1980s", "Moves to the United States"],
      ["2011", "Dies on 15 December, aged 62"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // chuck-berry - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Charles Edward Anderson Berry"; quotes from the episode transcripts.
  "chuck-berry": {
    born: "1926",
    died: "2017",
    diedLine: "Died 18 March 2017, aged 90",
    first: "Chuck",
    story:
      "The Father of Rock and Roll, of Maybellene and Johnny B. Goode. Bebe Buell names him from the early rock and roll before the rock star.",
    timeline: [
      ["1926", "Born on 18 October in St. Louis, Missouri"],
      ["1955", "Maybellene"],
      ["1958", "Johnny B. Goode"],
      ["2017", "Dies on 18 March, aged 90"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // claude-monet - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Oscar-Claude Monet"; quotes from the episode transcripts.
  "claude-monet": {
    born: "1840",
    died: "1926",
    diedLine: "Died 5 December 1926 in Giverny, France, aged 86",
    first: "Monet",
    story:
      "The French painter who founded Impressionism. James St. James brings up the Water Lilies, which took decades to be taken seriously.",
    timeline: [
      ["1840", "Born on 14 November in Paris, France"],
      ["1874", "Impression, Sunrise"],
      ["1920s", "The Water Lilies"],
      ["1926", "Dies on 5 December, aged 86"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s05e05", who: "James St. James", time: "01:17:36", context: "Thirty years", quote: "It took 30 years before people suddenly went, oh, that's kind of cool." },
    ],
  },
  // colonel-abrams - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Colonel Abrams"; quotes from the episode transcripts.
  "colonel-abrams": {
    born: "1949",
    died: "2016",
    diedLine: "Died 24 November 2016 in | genre             = R&B, soul, aged 67",
    first: "Colonel",
    story:
      "The singer of the house hit Trapped. James St. James names him among Screamin' Rachael Cain's collaborators.",
    timeline: [
      ["1949", "Born on 25 May in Detroit, Michigan"],
      ["1985", "Trapped"],
      ["2016", "Dies on 24 November, aged 67"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // cynthia-plaster-caster - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Cynthia Dorothy Albritton"; quotes from the episode transcripts.
  "cynthia-plaster-caster": {
    born: "1947",
    died: "2022",
    diedLine: "Died 21 April 2022 in Chicago, Illinois, aged 74",
    first: "Cynthia",
    story:
      "Chicago artist who called herself a recovering groupie. Bebe Buell calls her creative and different from who she is.",
    timeline: [
      ["1947", "Born on 24 May in Chicago, Illinois"],
      ["1968", "Starts her plaster casts"],
      ["2022", "Dies on 21 April, aged 74"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e03", who: "Bebe Buell", time: "00:03:53", context: "Creative", quote: "I thought my god how creative, I mean who would even think of that. Only a genius. So I don't judge, but it is different than who I am." },
    ],
  },
  // cyrinda-foxe - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Cyrinda Foxe"; quotes from the episode transcripts.
  "cyrinda-foxe": {
    born: "1952",
    died: "2002",
    diedLine: "Died 7 September 2002 in New York City, aged 50",
    first: "Cyrinda",
    story:
      "Actor, model and Warhol superstar, the inspiration for Bowie's The Jean Genie. Bebe Buell remembers her in the second row at Radio City for Ziggy Stardust.",
    timeline: [
      ["1952", "Born on 22 February in California"],
      ["1971", "In Andy Warhol's Pork"],
      ["1972", "The Jean Genie"],
      ["1973", "At Radio City for Ziggy, with Bebe Buell"],
      ["2002", "Dies on 7 September, aged 50"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // dean-martin - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Dino Paul Crocetti"; quotes from the episode transcripts.
  "dean-martin": {
    born: "1917",
    died: "1995",
    diedLine: "Died 25 December 1995 in Beverly Hills, California, aged 78",
    first: "Dean",
    story:
      "The singer, actor and comedian, the King of Cool. Cherry Vanilla remembers the men at the Copa with that Dean Martin black shiny hair.",
    timeline: [
      ["1917", "Born on 7 June in Steubenville, Ohio"],
      ["1946", "Martin and Lewis"],
      ["1995", "Dies on 25 December, aged 78"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s03e05", who: "Cherry Vanilla", time: "00:06:55", context: "At the Copa", quote: "The men, the grooming, they all had that Dean Martin kind of black shiny hair." },
    ],
  },
  // diana-rigg - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Dame Enid Diana Elizabeth Rigg"; quotes from the episode transcripts.
  "diana-rigg": {
    born: "1938",
    died: "2020",
    diedLine: "Died 10 September 2020 in London, aged 82",
    first: "Diana",
    story:
      "The actor who was Emma Peel in The Avengers. Lauren Ezersky remembers John Bates dressing her for the show.",
    timeline: [
      ["1938", "Born on 20 July in Doncaster"],
      ["1965", "Emma Peel in The Avengers, dressed by John Bates"],
      ["2020", "Dies on 10 September, aged 82"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e06", who: "Lauren Ezersky", time: "00:16:12", context: "John Bates", quote: "He did all the clothing for, what's the Avengers? Do you remember Diana Rigg? John Bates, he was British." },
    ],
  },
  // diane-keaton - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Diane Keaton"; quotes from the episode transcripts.
  "diane-keaton": {
    born: "1946",
    died: "2025",
    diedLine: "Died 11 October 2025 in Santa Monica, California, aged 79",
    first: "Diane",
    story:
      "The actor of Annie Hall and Shoot the Moon. Shoot the Moon was in competition at Cannes the year Susan Seidelman took Smithereens there.",
    timeline: [
      ["1946", "Born on 5 January in Los Angeles, California"],
      ["1977", "Annie Hall"],
      ["1982", "Shoot the Moon, in competition at Cannes"],
      ["2025", "Dies on 11 October, aged 79"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // dj-clark-kent - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Rodolfo Antonio Franklin II"; quotes from the episode transcripts.
  "dj-clark-kent": {
    born: "1966",
    died: "2024",
    diedLine: "Died 24 October 2024 in Green Brook Township, New Jersey, aged 58",
    first: "Clark Kent",
    story:
      "The New York hip-hop DJ and producer. Moby names him among the DJs the record shops brought to the front.",
    timeline: [
      ["1966", "Born on 28 September in New York City"],
      ["1980s", "Hip-hop DJ in New York"],
      ["2024", "Dies on 24 October, aged 58"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // dorothy-arzner - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Dorothy Emma Arzner"; quotes from the episode transcripts.
  "dorothy-arzner": {
    born: "1897",
    died: "1979",
    diedLine: "Died 1 October 1979 in La Quinta, California, aged 82",
    first: "Dorothy",
    story:
      "Hollywood's pioneer woman director, the only woman directing there from 1927 to 1943. Susan Seidelman says she didn't know about her growing up.",
    timeline: [
      ["1897", "Born on 3 January in San Francisco, California"],
      ["1927", "First feature as director"],
      ["1979", "Dies on 1 October, aged 82"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // edith-sitwell - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Dame Edith Louisa Sitwell"; quotes from the episode transcripts.
  "edith-sitwell": {
    born: "1887",
    died: "1964",
    diedLine: "Died 9 December 1964 in London, aged 77",
    first: "Edith",
    story:
      "The British poet and critic. Mickey Boardman says she named chartreuse and garnet as her favourite colours.",
    timeline: [
      ["1887", "Born on 7 September in Scarborough, North Riding of Yorkshire"],
      ["1916", "Starts the poetry magazine Wheels"],
      ["1964", "Dies on 9 December, aged 77"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e02", who: "Mickey Boardman", time: "00:02:05", context: "Colours", quote: "I think Dame Edith Sitwell once said that chartreuse and garnet were her favourites, which is all like another weird, weird combination." },
    ],
  },
  // eleanor-lambert - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Eleanor Lambert"; quotes from the episode transcripts.
  "eleanor-lambert": {
    born: "1903",
    died: "2003",
    diedLine: "Died 7 October 2003 in New York City, aged 100",
    first: "Eleanor",
    story:
      "The fashion publicist who founded New York Fashion Week, the CFDA, the Met Gala and the International Best Dressed List. William Norwich sorts out that the Best-Dressed List was hers.",
    timeline: [
      ["1903", "Born on 10 August in Crawfordsville, Indiana"],
      ["1940", "Starts the International Best Dressed List"],
      ["1948", "Starts the Met Gala"],
      ["2003", "Dies on 7 October, aged 100"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s06e08", who: "William Norwich", time: "00:07:58", context: "Who started what", quote: "At the best dress list. No, that's Eleanor Lambert." },
    ],
  },
  // elizabeth-wurtzel - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Elizabeth Lee Wurtzel"; quotes from the episode transcripts.
  "elizabeth-wurtzel": {
    born: "1967",
    died: "2020",
    diedLine: "Died 7 January 2020 in New York City, New York, aged 52",
    first: "Elizabeth",
    story:
      "The writer of the memoir Prozac Nation. Cat Marnell says people always compare her to Wurtzel.",
    timeline: [
      ["1967", "Born on 31 July in New York City, New York"],
      ["1994", "Prozac Nation"],
      ["2020", "Dies on 7 January, aged 52"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // elsa-peretti - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Elsa Peretti"; quotes from the episode transcripts.
  "elsa-peretti": {
    born: "1940",
    died: "2021",
    diedLine: "Died 18 March 2021 in Sant Martí Vell, Spain, aged 80",
    first: "Elsa",
    story:
      "The Italian jewellery designer and Halston model behind Tiffany's Bean, Bone Cuff and Open Heart. An Elsa Peretti bone cuff is one of James St. James's gifts for Mickey Boardman.",
    timeline: [
      ["1940", "Born on 1 May in Florence, Italy"],
      ["1974", "Joins Tiffany & Co."],
      ["2021", "Dies on 18 March, aged 80"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e02", who: "James St. James", time: "01:10:15", context: "The gift game", quote: "I can give you an Elsa Peretti bone cuff." },
    ],
  },
  // eric-emerson - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Eric Emerson"; quotes from the episode transcripts.
  "eric-emerson": {
    born: "1944",
    died: "1975",
    diedLine: "Died 28 May 1975 in New York City",
    first: "Eric",
    story:
      "Actor, dancer and musician of Warhol's Factory, in Chelsea Girls and Heat. Bebe Buell remembers him at Andy's table in the back room at Max's Kansas City.",
    timeline: [
      ["1944", "Born in New Jersey"],
      ["1966", "Chelsea Girls"],
      ["1970s", "At Andy's table at Max's Kansas City"],
      ["1975", "Dies on 28 May"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e03", who: "Bebe Buell", time: "00:16:02", context: "At Andy's table", quote: "Yeah, Eric, Jane Forth." },
    ],
  },
  // ezra-pound - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Ezra Weston Loomis Pound"; quotes from the episode transcripts.
  "ezra-pound": {
    born: "1885",
    died: "1972",
    diedLine: "Died 1 November 1972 in Venice, aged 87",
    first: "Ezra",
    story:
      "The American poet of The Cantos, a central figure of early modernist poetry. Brad Gooch says John Sex carried the Cantos around when he arrived at SVA.",
    timeline: [
      ["1885", "Born on 30 October in Hailey, Idaho"],
      ["1915", "Starts The Cantos"],
      ["1970s", "John Sex carries the Cantos around SVA, as Brad Gooch tells it"],
      ["1972", "Dies on 1 November in Venice, aged 87"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s05e05", who: "Brad Gooch", time: "00:29:38", context: "John Sex at SVA", quote: "When he arrives at SVA, he's sort of carrying around the Cantos of Ezra Pound, and he was sort of an intellectual." },
    ],
  },
  // farinelli - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Carlo Maria Michelangelo Nicola Broschi"; quotes from the episode transcripts.
  "farinelli": {
    born: "1705",
    died: "1782",
    diedLine: "Died 16 September 1782 in Bologna, Papal States, aged 77",
    first: "Farinelli",
    story:
      "The great castrato singer of 18th-century opera. Daphne Guinness, a Baroque person at heart, says she has a castrato's four-octave range.",
    timeline: [
      ["1705", "Born on 24 January in Andria, Kingdom of Naples"],
      ["1720s", "Sings across the opera houses of Europe"],
      ["1782", "Dies on 16 September, aged 77"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e01", who: "Daphne Guinness", time: "00:12:02", context: "Her range", quote: "He was the first castrati. So I have a castrati range, I have a four-octave range. There's a film, you've got to watch it." },
    ],
  },
  // florence-nightingale - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Florence Nightingale"; quotes from the episode transcripts.
  "florence-nightingale": {
    born: "1820",
    died: "1910",
    diedLine: "Died 13 August 1910 in Mayfair, London, aged 90",
    first: "Florence",
    story:
      "The English social reformer who founded modern nursing, the Lady with the Lamp. Linda Simpson names her when she talks about the gay history the books leave out.",
    timeline: [
      ["1820", "Born on 12 May in Florence, Grand Duchy of Tuscany"],
      ["1854", "Leads the nurses in the Crimean War"],
      ["1910", "Dies on 13 August, aged 90"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e09", who: "Linda Simpson", time: "01:02:18", context: "Gay history", quote: "You can't read a book about gay Alexander the Great, gay Florence Nightingale, gay this one, that one." },
    ],
  },
  // franco-zeffirelli - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Gian Franco Corsi Zeffirelli"; quotes from the episode transcripts.
  "franco-zeffirelli": {
    born: "1923",
    died: "2019",
    diedLine: "Died 15 June 2019 in Rome, Italy, aged 96",
    first: "Franco",
    story:
      "The Italian stage, opera and film director of the 1968 film of Shakespeare's star-crossed lovers. James St. James names him among the people who came into Aux Puces.",
    timeline: [
      ["1923", "Born on 12 February in Florence, Italy"],
      ["1968", "Films Shakespeare's star-crossed lovers"],
      ["2019", "Dies on 15 June, aged 96"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s03e05", who: "James St. James", time: "00:19:38", context: "Who came in", quote: "Salvador Dalí, Nureyev, Jackie Kennedy, Zeffirelli, Scavullo, Judy Garland, Miles Davis. It was a very chic place." },
    ],
  },
  // frank-lloyd-wright - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Frank Lloyd Wright Sr."; quotes from the episode transcripts.
  "frank-lloyd-wright": {
    born: "1867",
    died: "1959",
    diedLine: "Died 9 April 1959 in Phoenix, Arizona, aged 91",
    first: "Frank",
    story:
      "The American architect of Fallingwater and the Guggenheim. Cat Marnell says the stone-and-glass house she grew up in was begun by him, allegedly.",
    timeline: [
      ["1867", "Born on 8 June in Richland Center, Wisconsin"],
      ["1935", "Fallingwater"],
      ["1959", "The Guggenheim Museum opens"],
      ["1959", "Dies on 9 April, aged 91"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // fred-astaire - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Fred Astaire"; quotes from the episode transcripts.
  "fred-astaire": {
    born: "1899",
    died: "1987",
    diedLine: "Died 22 June 1987 in Los Angeles, California, aged 88",
    first: "Fred",
    story:
      "The dancer and film star, Ginger Rogers's partner in the RKO musicals. Nell Campbell played his records on the café sound system she took over.",
    timeline: [
      ["1899", "Born on 10 May in Omaha, Nebraska"],
      ["1935", "Top Hat, with Ginger Rogers"],
      ["1987", "Dies on 22 June, aged 88"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // genevie-ve-bujold - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Geneviève Bujold"; quotes from the episode transcripts.
  "genevie-ve-bujold": {
    born: "1942",
    died: "2026",
    diedLine: "Died 18 December 2026 in Los Angeles, California, aged 84",
    first: "Geneviève",
    story:
      "The Canadian actor of Anne of the Thousand Days and Dead Ringers. James St. James says young Trey Speegle in drag looked like her.",
    timeline: [
      ["1942", "Born on 1 July in Montreal, Quebec"],
      ["1969", "Anne of the Thousand Days"],
      ["1988", "Dead Ringers"],
      ["2026", "Dies on 18 December, aged 84"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e07", who: "James St. James", time: "00:17:42", context: "Trey in drag", quote: "Well, I think you looked like a young Geneviève Bujold. That was my takeaway." },
    ],
  },
  // geoffrey-beene - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Geoffrey Beene"; quotes from the episode transcripts.
  "geoffrey-beene": {
    born: "1924",
    died: "2004",
    diedLine: "Died 28 September 2004 in New York City, aged 80",
    first: "Geoffrey",
    story:
      "One of New York's great fashion designers. His showroom was in the Seventh Avenue building where Lauren Ezersky sold jewellery.",
    timeline: [
      ["1924", "Born on 30 August in Haynesville, Louisiana"],
      ["1963", "Starts his own label"],
      ["1970s", "Showroom in the building where Lauren Ezersky sells jewellery"],
      ["2004", "Dies on 28 September, aged 80"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e06", who: "Lauren Ezersky", time: "00:17:12", context: "The design buildings", quote: "I would go up into like 550, which was the major design building, and 530, and Geoffrey Beene was in there. And I would just go where you were able to walk into like anywhere." },
    ],
  },
  // george-balanchine - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "George Balanchine"; quotes from the episode transcripts.
  "george-balanchine": {
    born: "1904",
    died: "1983",
    diedLine: "Died 30 April 1983 in New York City, aged 79",
    first: "Balanchine",
    story:
      "The father of American ballet, co-founder of the New York City Ballet. Brad Gooch names him among those honoured at the cathedral where Keith Haring's memorial was held.",
    timeline: [
      ["1904", "Born on 22 January in Saint Petersburg, Russia"],
      ["1948", "Co-founds the New York City Ballet"],
      ["1983", "Dies on 30 April, aged 79"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // gianni-versace - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Giovanni Maria"; quotes from the episode transcripts.
  "gianni-versace": {
    born: "1946",
    died: "1997",
    diedLine: "Died 15 July 1997 in Miami, Florida, aged 50",
    first: "Gianni",
    story:
      "The Italian fashion designer who sent the supermodels down his runway. Larry Tee says the show was the spark for Supermodel, and James St. James remembers him on the beach in South Beach.",
    timeline: [
      ["1946", "Born on 2 December in Reggio Calabria, Italy"],
      ["1978", "First collection under his own name"],
      ["1991", "Supermodels on his Milan runway, the spark for Supermodel, as Larry Tee tells it"],
      ["1990s", "In South Beach, where James St. James meets him"],
      ["1997", "Dies on 15 July, aged 50"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // ginger-rogers - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Ginger Rogers"; quotes from the episode transcripts.
  "ginger-rogers": {
    born: "1911",
    died: "1995",
    diedLine: "Died 25 April 1995, aged 83",
    first: "Ginger",
    story:
      "The film star and dancer, Fred Astaire's partner and an Oscar winner for Kitty Foyle. Nell Campbell played her on the café sound system she took over.",
    timeline: [
      ["1911", "Born on 16 July in Independence, Missouri"],
      ["1935", "Top Hat, with Fred Astaire"],
      ["1940", "Kitty Foyle"],
      ["1995", "Dies on 25 April, aged 83"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // giorgio-di-sant-angelo - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia " (born "; quotes from the episode transcripts.
  "giorgio-di-sant-angelo": {
    born: "1933",
    died: "1989",
    diedLine: "Died 29 August 1989 in New York. New York, aged 56",
    first: "Giorgio",
    story:
      "The Argentinian-born New York designer of romantic, hippie-era clothes and knitwear. Dustin Pittman wore his clothes when he was modelling.",
    timeline: [
      ["1933", "Born on 5 May in Rosario, Argentina"],
      ["1968", "Wins the Coty award"],
      ["1970s", "Dustin Pittman models in his clothes"],
      ["1989", "Dies on 29 August, aged 56"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e05", who: "Dustin Pittman", time: "00:20:22", context: "Modelling", quote: "I was modeling at that time, so the clothes I was wearing also was from designers, from Giorgio di Sant'Angelo." },
    ],
  },
  // giulietta-masina - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Giulia Anna"; quotes from the episode transcripts.
  "giulietta-masina": {
    born: "1921",
    died: "1994",
    diedLine: "Died 23 March 1994 in Rome, Italy, aged 73",
    first: "Giulietta",
    story:
      "The Italian actor of La Strada and Nights of Cabiria, Federico Fellini's wife. Tish Gervais met them, sitting together behind the velvet rope.",
    timeline: [
      ["1921", "Born on 22 February in San Giorgio di Piano, Bologna"],
      ["1954", "La Strada"],
      ["1957", "Nights of Cabiria"],
      ["1986", "Beside Fellini behind the velvet rope, as Tish Gervais remembers"],
      ["1994", "Dies on 23 March, aged 73"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e10", who: "Tish Gervais", time: "00:04:43", context: "Meeting Fellini", quote: "There was a velvet rope, I remember. And he's sitting there with Giulietta. She's sitting by his side. And everything started to feel like it was in slow motion." },
    ],
  },
  // glenne-headly - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Glenne Aimee Headly"; quotes from the episode transcripts.
  "glenne-headly": {
    born: "1955",
    died: "2017",
    diedLine: "Died 8 June 2017 in Santa Monica, California, aged 62",
    first: "Glenne",
    story:
      "The actor of Dirty Rotten Scoundrels and Dick Tracy. Susan Seidelman cast her in Making Mr. Right.",
    timeline: [
      ["1955", "Born on 13 March in New London, Connecticut"],
      ["1987", "Making Mr. Right, cast by Susan Seidelman"],
      ["1990", "Dick Tracy"],
      ["2017", "Dies on 8 June, aged 62"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e09", who: "Susan Seidelman", time: "00:54:36", context: "Making Mr. Right", quote: "When it came time to do Making Mr. Right, I thought, I'll use Malkovich's wife at the time, Glenne Headly." },
    ],
  },
  // grace-kelly - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Grace Patricia Kelly"; quotes from the episode transcripts.
  "grace-kelly": {
    born: "1929",
    died: "1982",
    diedLine: "Died 14 September 1982 in Monaco Hospital, La Colle, aged 52",
    first: "Grace",
    story:
      "The Hollywood star who married into the royal family of Monaco. Lauren Ezersky remembers seeing her at Studio 54.",
    timeline: [
      ["1929", "Born on 12 November in Philadelphia, Pennsylvania"],
      ["1954", "Rear Window"],
      ["1956", "Marries Rainier III of Monaco"],
      ["1982", "Dies on 14 September, aged 52"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e06", who: "Lauren Ezersky", time: "00:13:33", context: "At Studio 54", quote: "Oh my God, there's Diana Ross. There was Princess Grace, there was Gregory Peck, like just walking around." },
    ],
  },
  // gregory-corso - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Gregory Nunzio Corso"; quotes from the episode transcripts.
  "gregory-corso": {
    born: "1930",
    died: "2001",
    diedLine: "Died 17 January 2001 in Minneapolis, Minnesota, aged 70",
    first: "Gregory",
    story:
      "One of the youngest Beat poets. Richard Boch says he came to the Mudd Club, like Allen Ginsberg.",
    timeline: [
      ["1930", "Born on 26 March in New York City"],
      ["1958", "Gasoline"],
      ["1980", "At the Mudd Club, as Richard Boch remembers"],
      ["2001", "Dies on 17 January, aged 70"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e11", who: "Richard Boch", time: "00:31:03", context: "Beats at the Mudd Club", quote: "Allen had come to the Mudd Club several other times, as did Gregory Corso, one of the other Beats." },
    ],
  },
  // gregory-peck - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Eldred Gregory Peck"; quotes from the episode transcripts.
  "gregory-peck": {
    born: "1916",
    died: "2003",
    diedLine: "Died 12 June 2003 in Los Angeles, California, aged 87",
    first: "Gregory",
    story:
      "The film star of To Kill a Mockingbird. Lauren Ezersky remembers him just walking around at Studio 54.",
    timeline: [
      ["1916", "Born on 5 April in San Diego, California"],
      ["1962", "To Kill a Mockingbird"],
      ["2003", "Dies on 12 June, aged 87"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e06", who: "Lauren Ezersky", time: "00:13:33", context: "At Studio 54", quote: "There was Princess Grace, there was Gregory Peck, like just walking around." },
    ],
  },
  // groucho-marx - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Julius Henry"; quotes from the episode transcripts.
  "groucho-marx": {
    born: "1890",
    died: "1977",
    diedLine: "Died 19 August 1977 in Los Angeles, California, aged 86",
    first: "Groucho",
    story:
      "The comedian of the Marx Brothers and You Bet Your Life. Bebe Buell says he is one of the few people she was ever truly in awe of.",
    timeline: [
      ["1890", "Born on 2 October in New York City"],
      ["1930s", "The Marx Brothers films"],
      ["1977", "Dies on 19 August, aged 86"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e03", who: "Bebe Buell", time: "00:16:35", context: "In awe", quote: "The only time I've ever truly been in awe was when I met Groucho Marx, Salvador Dalí." },
    ],
  },
  // gypsy-rose-lee - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Gypsy Rose Lee"; quotes from the episode transcripts.
  "gypsy-rose-lee": {
    born: "1911",
    died: "1970",
    diedLine: "Died 26 April 1970 in Los Angeles, California, aged 59",
    first: "Gypsy",
    story:
      "The burlesque star whose memoir became the musical Gypsy. She comes up in a joke as April Palmieri talks about meeting Blaze Starr.",
    timeline: [
      ["1911", "Born on 8 January in Seattle, Washington"],
      ["1957", "Gypsy: A Memoir"],
      ["1959", "The musical Gypsy"],
      ["1970", "Dies on 26 April, aged 59"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // iris-apfel - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Iris Apfel"; quotes from the episode transcripts.
  "iris-apfel": {
    born: "1921",
    died: "2024",
    diedLine: "Died 1 March 2024 in Palm Beach, Florida, aged 102",
    first: "Iris",
    story:
      "The interior designer and fashion icon of the oversized glasses. James St. James names her among the great fashion independents.",
    timeline: [
      ["1921", "Born on 29 August in New York"],
      ["2005", "Her show at the Costume Institute"],
      ["2024", "Dies on 1 March, aged 102"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // isabel-toledo - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Isabel Toledo"; quotes from the episode transcripts.
  "isabel-toledo": {
    born: "1961",
    died: "2019",
    diedLine: "Died 26 August 2019 in New York City, aged 58",
    first: "Isabel",
    story:
      "The Cuban-American fashion designer, known for her craftsmanship. Fenton Bailey adds her to Paper's downtown designers.",
    timeline: [
      ["1961", "Born on 9 April in Camajuaní, Cuba"],
      ["1985", "First collection"],
      ["2009", "Dresses Michelle Obama for the inauguration"],
      ["2019", "Dies on 26 August, aged 58"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e02", who: "Fenton Bailey", time: "00:21:48", context: "Downtown designers", quote: "Isabel Toledo." },
    ],
  },
  // jackson-pollock - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Paul Jackson Pollock"; quotes from the episode transcripts.
  "jackson-pollock": {
    born: "1912",
    died: "1956",
    diedLine: "Died 11 August 1956 in Springs, New York, aged 44",
    first: "Jackson",
    story:
      "The abstract expressionist painter of the drip paintings. Cherry Vanilla names him with de Kooning among the serious painters.",
    timeline: [
      ["1912", "Born on 28 January in Cody, Wyoming"],
      ["1947", "First drip paintings"],
      ["1956", "Dies on 11 August, aged 44"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // james-baldwin - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "James Arthur Baldwin"; quotes from the episode transcripts.
  "james-baldwin": {
    born: "1924",
    died: "1987",
    diedLine: "Died 1 December 1987 in Saint-Paul-de-Vence, France, aged 63",
    first: "James",
    story:
      "The writer of Go Tell It on the Mountain and The Fire Next Time. Brad Gooch says the cathedral where Keith Haring's memorial was held had honoured him before.",
    timeline: [
      ["1924", "Born on 2 August in New York City"],
      ["1953", "Go Tell It on the Mountain"],
      ["1963", "The Fire Next Time"],
      ["1987", "Dies on 1 December, aged 63"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // james-grauerholz - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "James Grauerholz"; quotes from the episode transcripts.
  "james-grauerholz": {
    born: "1952",
    died: "2026",
    diedLine: "Died 1 January 2026 in Kansas, aged 73",
    first: "James",
    story:
      "William S. Burroughs's companion, editor and literary executor. Brad Gooch says he got Howard Brookner in to interview Burroughs for an NYU project.",
    timeline: [
      ["1952", "Born on 14 December in Coffeyville, Kansas"],
      ["1974", "Starts working with William S. Burroughs"],
      ["1978", "Gets Howard Brookner in to film Burroughs, as Brad Gooch tells it"],
      ["2026", "Dies on 1 January, aged 73"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s05e05", who: "Brad Gooch", time: "00:23:17", context: "Howard and Burroughs", quote: "He was friends with James Grauerholz, who was Burroughs' young boyfriend, assistant guy. And I think James got Howard in for a student thing at NYU to do a short interview with Burroughs." },
    ],
  },
  // james-schuyler - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "James Marcus Schuyler"; quotes from the episode transcripts.
  "james-schuyler": {
    born: "1923",
    died: "1991",
    diedLine: "Died 12 April 1991 in New York, aged 67",
    first: "James",
    story:
      "The Pulitzer-winning poet of the New York School. He was at the silent dinner Brad Gooch went to at 19.",
    timeline: [
      ["1923", "Born on 9 November in Chicago"],
      ["1980", "The Morning of the Poem"],
      ["1970s", "At the dinner where no one spoke, as Brad Gooch remembers"],
      ["1991", "Dies on 12 April, aged 67"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s05e05", who: "Brad Gooch", time: "00:21:48", context: "The silent dinner", quote: "I remember going to, at age 19, this dinner with Joe Brainard and John Ashbery and James Schuyler, and no one spoke." },
    ],
  },
  // jerry-brandt - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Jerry Brandt"; quotes from the episode transcripts.
  "jerry-brandt": {
    born: "1938",
    died: "2021",
    diedLine: "Died 16 January 2021, aged 82",
    first: "Jerry",
    story:
      "The impresario and club owner who opened the Ritz. Richard Boch says he poached DJ Justin Strauss from the Mudd Club.",
    timeline: [
      ["1938", "Born on 29 January"],
      ["1980", "Opens the Ritz and hires Justin Strauss from the Mudd Club"],
      ["2021", "Dies on 16 January, aged 82"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e11", who: "Richard Boch", time: "00:38:08", context: "The Ritz", quote: "Who went on to be the DJ of record at the Ritz when the Ritz opened. Jerry Brandt sort of poached him from the Mudd Club." },
    ],
  },
  // jerry-lee-lewis - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Jerry Lee Lewis"; quotes from the episode transcripts.
  "jerry-lee-lewis": {
    born: "1935",
    died: "2022",
    diedLine: "Died 28 October 2022 in Nesbit, Mississippi, aged 87",
    first: "Jerry Lee",
    story:
      "The Killer, rock and roll's first great wild man. Bebe Buell names him from the early rock and roll before the rock star.",
    timeline: [
      ["1935", "Born on 29 September in Ferriday, Louisiana"],
      ["1957", "Great Balls of Fire"],
      ["2022", "Dies on 28 October, aged 87"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // jewel-thais-williams - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Jewel Thais-Williams"; quotes from the episode transcripts.
  "jewel-thais-williams": {
    born: "1939",
    died: "2025",
    diedLine: "Died 7 July 2025, aged 86",
    first: "Jewel",
    story:
      "The owner of the Catch One in Los Angeles, the first Black woman in the US to own an LGBT nightclub. Martha Wash and Izora sang there.",
    timeline: [
      ["1939", "Born on 9 May in Gary, Indiana"],
      ["1973", "Opens the Catch One"],
      ["1980s", "Martha Wash and Izora sing at the Catch One"],
      ["2025", "Dies on 7 July, aged 86"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s03e02", who: "Martha Wash", time: "00:09:21", context: "Miss Jewel", quote: "Oh yeah. Miss Jewel. Yeah, we used to do the Catch One." },
    ],
  },
  // jim-bakker - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "James Orsen Bakker"; quotes from the episode transcripts.
  "jim-bakker": {
    born: "1940",
    died: "2026",
    diedLine: "Died 5 October 2026 in Branson, Missouri, aged 86",
    first: "Jim",
    story:
      "The televangelist of The PTL Club and the Heritage USA theme park, with Tammy Faye. Michael Musto and Randy Barbato went to PTL, and Larry Tee's crew drove straight to Heritage USA after a crash.",
    timeline: [
      ["1940", "Born on 2 January in Muskegon, Michigan"],
      ["1974", "The PTL Club"],
      ["1978", "Opens Heritage USA"],
      ["2026", "Dies on 5 October, aged 86"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s01e02", who: "James St. James", time: "01:00:30", context: "PTL", quote: "This was Tammy Faye and Jim Bakker's amusement park." },
      { episode: "s03e08", who: "Larry Tee", time: "00:16:01", context: "After the crash", quote: "Directly to Jim and Tammy Bakker's theme park." },
    ],
  },
  // jimmy-donahue - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "James Paul Donahue Jr."; quotes from the episode transcripts.
  "jimmy-donahue": {
    born: "1915",
    died: "1966",
    diedLine: "Died 6 December 1966 in Manhattan, New York, aged 51",
    first: "Jimmy",
    story:
      "Heir to the Woolworth fortune and a New York socialite. James St. James names him as a walker from way back.",
    timeline: [
      ["1915", "Born on 11 June in Greenwich, Connecticut"],
      ["1950s", "Walks the Duchess of Windsor"],
      ["1966", "Dies on 6 December, aged 51"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // joan-mitchell - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Joan Mitchell"; quotes from the episode transcripts.
  "joan-mitchell": {
    born: "1925",
    died: "1992",
    diedLine: "Died 30 October 1992 in American Hospital of ParisNeuilly-sur-Seine, France, aged 67",
    first: "Joan",
    story:
      "The abstract expressionist painter of the New York School. Brad Gooch names her among the big painters already there when he arrived.",
    timeline: [
      ["1925", "Born on 12 February in Chicago, Illinois"],
      ["1950s", "New York School painter"],
      ["1992", "Dies on 30 October, aged 67"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s05e05", who: "Brad Gooch", time: "00:21:48", context: "New York then", quote: "They had big poets like John Ashbery and big painters like Joan Mitchell." },
    ],
  },
  // joe-brainard - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Joe Brainard"; quotes from the episode transcripts.
  "joe-brainard": {
    born: "1942",
    died: "1994",
    diedLine: "Died 25 May 1994 in New York City, aged 52",
    first: "Joe",
    story:
      "The New York School artist and writer of I Remember. He was at the silent dinner Brad Gooch went to at 19.",
    timeline: [
      ["1942", "Born on 11 March in Salem, Arkansas"],
      ["1970", "I Remember"],
      ["1994", "Dies on 25 May, aged 52"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s05e05", who: "Brad Gooch", time: "00:21:48", context: "The silent dinner", quote: "I remember going to, at age 19, this dinner with Joe Brainard and John Ashbery and James Schuyler, and no one spoke." },
    ],
  },
  // joey-ramone - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Jeffrey Ross Hyman"; quotes from the episode transcripts.
  "joey-ramone": {
    born: "1951",
    died: "2001",
    diedLine: "Died 15 April 2001 in New York City, aged 49",
    first: "Joey",
    story:
      "The singer of the Ramones. He came to Squeezebox and to Toilet Boys shows, nearly got Bebe Buell's Gargoyles signed, and hung out with April Palmieri in Miami.",
    timeline: [
      ["1951", "Born on 19 May in New York City"],
      ["1974", "Founds the Ramones"],
      ["1980s", "Nearly gets the Gargoyles signed to Atlantic, as Bebe Buell tells it"],
      ["1990s", "At Squeezebox"],
      ["2001", "Dies on 15 April, aged 49"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e03", who: "Bebe Buell", time: "01:05:53", context: "The Gargoyles", quote: "Joey Ramone almost had us signed to Atlantic. The Gargoyles achieved a pretty big following." },
      { episode: "s03e10", who: "Miss Guy", time: "00:40:39", context: "Squeezebox", quote: "Dee Dee Ramone, Joey Ramone, Cherry Vanilla, Leee Childers, Bebe Buell, a lot of these people." },
    ],
  },
  // john-casablancas - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "John Casablancas"; quotes from the episode transcripts.
  "john-casablancas": {
    born: "1942",
    died: "2013",
    diedLine: "Died 20 July 2013 in Rio de Janeiro, Brazil, aged 70",
    first: "John",
    story:
      "The model agent who founded Elite Model Management. Bebe Buell says his agency had a roster of cover girls who did Playboy.",
    timeline: [
      ["1942", "Born on 12 December in New York City, New York"],
      ["1972", "Founds Elite Model Management"],
      ["2013", "Dies on 20 July, aged 70"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e03", who: "Bebe Buell", time: "00:44:19", context: "The golden rule", quote: "Even though John Casablancas had an entire roster of cover girls that did Playboy." },
    ],
  },
  // john-chamberlain - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "John Angus Chamberlain"; quotes from the episode transcripts.
  "john-chamberlain": {
    born: "1927",
    died: "2011",
    diedLine: "Died 21 December 2011 in New York City, aged 84",
    first: "John",
    story:
      "The American sculptor known for his crushed car metal. Richard Boch names him among the artists at One University Place.",
    timeline: [
      ["1927", "Born on 16 April in Rochester, Indiana"],
      ["1960s", "Crushed car sculptures"],
      ["2011", "Dies on 21 December, aged 84"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e11", who: "Richard Boch", time: "00:54:01", context: "Who hung out there", quote: "John Chamberlain, Robert Rauschenberg, all of those people hung out." },
    ],
  },
  // john-fairchild - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "John Burr Fairchild"; quotes from the episode transcripts.
  "john-fairchild": {
    born: "1927",
    died: "2015",
    diedLine: "Died 27 February 2015, aged 87",
    first: "John",
    story:
      "Publisher and editor of Women's Wear Daily and founder of W magazine. William Norwich tells how he and Eugenia Sheppard went to Paris after the war, and Dustin Pittman worked for him at WWD.",
    timeline: [
      ["1927", "Born on 6 March in Newark, New Jersey"],
      ["1960", "Takes over Women's Wear Daily"],
      ["1972", "Founds W"],
      ["1970s", "Dustin Pittman photographs for WWD"],
      ["2015", "Dies on 27 February, aged 87"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s06e08", who: "William Norwich", time: "00:07:58", context: "After the war", quote: "Eugenia Sheppard, after World War II, and her best friend John Fairchild went off to Paris, France." },
      { episode: "s04e05", who: "James St. James", time: "00:43:51", context: "Dustin at WWD", quote: "I know you've worked at WWD with John Fairchild." },
    ],
  },
  // john-hammond-jr - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "John Paul Hammond"; quotes from the episode transcripts.
  "john-hammond-jr": {
    born: "1942",
    died: "2026",
    diedLine: "Died 28 February 2026 in Jersey City, New Jersey, aged 83",
    first: "John",
    story:
      "The blues singer and guitarist, son of the record producer John Hammond. Cherry Vanilla fell madly in love with him and his blues.",
    timeline: [
      ["1942", "Born on 13 November in New York City"],
      ["1960s", "Plays the blues in Greenwich Village"],
      ["2026", "Dies on 28 February, aged 83"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // jonas-mekas - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Jonas Mekas"; quotes from the episode transcripts.
  "jonas-mekas": {
    born: "1922",
    died: "2019",
    diedLine: "Died 23 January 2019 in New York City, aged 96",
    first: "Jonas",
    story:
      "The godfather of American avant-garde cinema, co-founder of Anthology Film Archives. Dustin Pittman names him when he talks about underground cinema.",
    timeline: [
      ["1922", "Born on 24 December in Semeniškiai, Lithuania"],
      ["1962", "Co-founds the Film-Makers' Cooperative"],
      ["1970", "Co-founds Anthology Film Archives"],
      ["2019", "Dies on 23 January, aged 96"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // jonathan-guinness - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Jonathan Bryan Guinness, 3rd Baron Moyne"; quotes from the episode transcripts.
  "jonathan-guinness": {
    born: "1930",
    died: "2026",
    diedLine: "Died 30 October 2026, aged 96",
    first: "Jonathan",
    story:
      "Writer and businessman, Daphne Guinness's father. She remembers him playing a rusty old piano in the chapel where she grew up.",
    timeline: [
      ["1930", "Born on 16 March in London"],
      ["1992", "Becomes the 3rd Baron Moyne"],
      ["2026", "Dies on 30 October, aged 96"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e01", who: "Daphne Guinness", time: "00:15:31", context: "Growing up", quote: "I grew up in a chapel, so of course my early stage was my father playing a very rusty old piano in the church." },
    ],
  },
  // joseph-papp - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Joseph Papp"; quotes from the episode transcripts.
  "joseph-papp": {
    born: "1921",
    died: "1991",
    diedLine: "Died 31 October 1991 in New York City, aged 70",
    first: "Joseph",
    story:
      "The theatre producer who created Shakespeare in the Park and the Public Theater. Richard Boch says he did a two-week nightclub run at the Ballroom.",
    timeline: [
      ["1921", "Born on 22 June in New York City"],
      ["1954", "Starts the New York Shakespeare Festival"],
      ["1967", "Opens the Public Theater"],
      ["1970s", "A two-week nightclub run at the Ballroom"],
      ["1991", "Dies on 31 October, aged 70"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e11", who: "Richard Boch", time: "00:09:32", context: "The Ballroom", quote: "We had a lot of the same acts, like Joe Papp did a two-week nightclub run at the Ballroom." },
    ],
  },
  // judith-leiber - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Judith Leiber"; quotes from the episode transcripts.
  "judith-leiber": {
    born: "1921",
    died: "2018",
    diedLine: "Died 28 April 2018 in Springs, New York, aged 97",
    first: "Judith",
    story:
      "The Hungarian-American designer of crystal minaudière bags. Mickey Boardman picks a Judith Leiber bag shaped like a piglet as his gift.",
    timeline: [
      ["1921", "Born on 11 January in Budapest, Kingdom of Hungary"],
      ["1963", "Starts her company"],
      ["2018", "Dies on 28 April, aged 97"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e02", who: "Mickey Boardman", time: "01:10:40", context: "The gift game", quote: "Judith Leiber shaped like a piglet." },
    ],
  },
  // l-wren-scott - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Laura"; quotes from the episode transcripts.
  "l-wren-scott": {
    born: "1964",
    died: "2014",
    diedLine: "Died 17 March 2014 in New York City, aged 49",
    first: "L'Wren",
    story:
      "Model, stylist and fashion designer. Mickey Boardman wore her black sparkle sweater on the show.",
    timeline: [
      ["1964", "Born on 28 April in Salt Lake City, Utah"],
      ["2006", "Starts her own label"],
      ["2014", "Dies on 17 March, aged 49"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e02", who: "Mickey Boardman", time: "00:04:03", context: "What he wore", quote: "I wore these Ashish sparkle floral pants, a Lacoste shirt, and, rest in peace, a L'Wren Scott black sparkle sweater." },
    ],
  },
  // lady-diana-cooper - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Diana Cooper, Viscountess Norwich"; quotes from the episode transcripts.
  "lady-diana-cooper": {
    born: "1892",
    died: "1986",
    diedLine: "Died 16 June 1986 in London, aged 93",
    first: "Diana",
    story:
      "English actor and society figure of London and Paris. James St. James tells Cat Marnell to read her autobiographies.",
    timeline: [
      ["1892", "Born on 29 August in London"],
      ["1958", "The Rainbow Comes and Goes, the first of her memoirs"],
      ["1986", "Dies on 16 June, aged 93"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s03e09", who: "James St. James", time: "00:14:11", context: "What to read", quote: "You know who you have to do, too. Do Lady Diana Cooper's autobiographies." },
    ],
  },
  // lana-turner - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Julia Jean"; quotes from the episode transcripts.
  "lana-turner": {
    born: "1921",
    died: "1995",
    diedLine: "Died 29 June 1995 in Los Angeles, California, aged 74",
    first: "Lana",
    story:
      "The Hollywood star of The Postman Always Rings Twice. Jayne County names her when she talks about Candy Darling.",
    timeline: [
      ["1921", "Born on 8 February in Wallace, Idaho"],
      ["1946", "The Postman Always Rings Twice"],
      ["1995", "Dies on 29 June, aged 74"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // larry-rivers - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Larry Rivers"; quotes from the episode transcripts.
  "larry-rivers": {
    born: "1923",
    died: "2002",
    diedLine: "Died 14 August 2002 in Southampton, New York, aged 78",
    first: "Larry",
    story:
      "The painter often called the godfather of Pop art. Richard Boch names him among the artists at One University Place.",
    timeline: [
      ["1923", "Born on 17 August in New York City"],
      ["1953", "Washington Crossing the Delaware"],
      ["2002", "Dies on 14 August, aged 78"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e11", who: "Richard Boch", time: "00:53:42", context: "One University Place", quote: "All the old artists, the pop artists, the abstract expressionists, they all hung out there, whether it be Lichtenstein or Larry Rivers." },
    ],
  },
  // lauren-bacall - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Betty Joan Perske"; quotes from the episode transcripts.
  "lauren-bacall": {
    born: "1924",
    died: "2014",
    diedLine: "Died 12 August 2014 in New York City, aged 89",
    first: "Lauren",
    story:
      "One of the last great stars of Hollywood's golden age. Jayne County says David Bowie looked like her then, in a big floppy hat and wide trousers.",
    timeline: [
      ["1924", "Born on 16 September in New York City"],
      ["1944", "To Have and Have Not"],
      ["2014", "Dies on 12 August, aged 89"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e02", who: "Jayne County", time: "00:29:12", context: "Bowie then", quote: "He looked like Lauren Bacall, actually, like Lauren Bacall, and one of these big floppy hats and these big, wide pants." },
    ],
  },
  // lawanda-page - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "LaWanda Page"; quotes from the episode transcripts.
  "lawanda-page": {
    born: "1920",
    died: "2002",
    diedLine: "Died 14 September 2002 in Los Angeles, California, aged 81",
    first: "LaWanda",
    story:
      "Comedian and actor, Aunt Esther on Sanford and Son. She is part of James St. James's story of the night RuPaul appeared at Arena.",
    timeline: [
      ["1920", "Born on 19 October in Cleveland, Ohio"],
      ["1973", "Aunt Esther on Sanford and Son"],
      ["1992", "At Arena the night RuPaul appears, as James St. James remembers"],
      ["2002", "Dies on 14 September, aged 81"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // lenny-bruce - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Leonard Alfred Schneider"; quotes from the episode transcripts.
  "lenny-bruce": {
    born: "1925",
    died: "1966",
    diedLine: "Died 3 August 1966 in Los Angeles, California, aged 40",
    first: "Lenny",
    story:
      "The stand-up comedian and satirist. Dustin Pittman names him when he talks about the underground of the 1960s.",
    timeline: [
      ["1925", "Born on 13 October in Mineola, New York"],
      ["1964", "Obscenity trial in New York"],
      ["1966", "Dies on 3 August, aged 40"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // leo-lerman - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Leo Lerman"; quotes from the episode transcripts.
  "leo-lerman": {
    born: "1914",
    died: "1994",
    diedLine: "Died 22 August 1994, aged 80",
    first: "Leo",
    story:
      "Writer and Condé Nast editor for more than 50 years. Trey Speegle says he was the editor when Trey started at Vanity Fair, and brought in Tina Brown.",
    timeline: [
      ["1914", "Born on 23 May in New York"],
      ["1983", "Editor of the revived Vanity Fair, when Trey Speegle arrives"],
      ["1994", "Dies on 22 August, aged 80"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e07", who: "Trey Speegle", time: "00:34:38", context: "Vanity Fair", quote: "When I first was at Vanity Fair, Leo Lerman was the editor, and he brought in Tina Brown as a guest editor." },
    ],
  },
  // lillian-roxon - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Lillian Roxon"; quotes from the episode transcripts.
  "lillian-roxon": {
    born: "1932",
    died: "1973",
    diedLine: "Died 10 August 1973 in New York City, aged 41",
    first: "Lillian",
    story:
      "The Australian rock writer of Lillian Roxon's Rock Encyclopedia. Dustin Pittman names her among the back-room crowd at Max's Kansas City.",
    timeline: [
      ["1932", "Born on 8 February in Alassio, Italy"],
      ["1969", "Lillian Roxon's Rock Encyclopedia"],
      ["1970s", "In the back room at Max's Kansas City"],
      ["1973", "Dies on 10 August, aged 41"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // lina-wertmu-ller - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Arcangela Felice Assunta"; quotes from the episode transcripts.
  "lina-wertmu-ller": {
    born: "1928",
    died: "2021",
    diedLine: "Died 9 December 2021 in Rome, Italy, aged 93",
    first: "Lina",
    story:
      "The Italian director of Seven Beauties and Swept Away. Susan Seidelman names her as an inspiration.",
    timeline: [
      ["1928", "Born on 14 August in Rome, Kingdom of Italy"],
      ["1974", "Swept Away"],
      ["1975", "Seven Beauties"],
      ["2021", "Dies on 9 December, aged 93"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // lord-byron - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "George Noel Gordon Byron, 6th Baron Byron"; quotes from the episode transcripts.
  "lord-byron": {
    born: "1788",
    died: "1824",
    diedLine: "Died 19 April 1824 in Missolonghi, First Hellenic Republic, aged 36",
    first: "Byron",
    story:
      "The Romantic poet of Don Juan. Daphne Guinness says there's a bit of Byron in her looks.",
    timeline: [
      ["1788", "Born on 22 January in London"],
      ["1819", "Don Juan"],
      ["1824", "Dies on 19 April, aged 36"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e01", who: "Daphne Guinness", time: "00:46:26", context: "Her looks", quote: "It's not just a look for me, it's philosophy, it's books. There's sort of a bit of Lord Byron, there's a little bit of Seneca." },
    ],
  },
  // loretta-lynn - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Loretta Lynn"; quotes from the episode transcripts.
  "loretta-lynn": {
    born: "1932",
    died: "2022",
    diedLine: "Died 4 October 2022 in Hurricane Mills, Tennessee, aged 90",
    first: "Loretta",
    story:
      "The country singer of Coal Miner's Daughter. Tish Gervais wore big Loretta Lynn hair for a show Nelson Sullivan filmed.",
    timeline: [
      ["1932", "Born on 14 April in Butcher Hollow, Kentucky"],
      ["1970", "Coal Miner's Daughter"],
      ["2022", "Dies on 4 October, aged 90"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e10", who: "Tish Gervais", time: "00:56:55", context: "Back on stage", quote: "I'm Tish in a black spandex kind of 80s Madonna outfit with this big sort of Loretta Lynn hair." },
    ],
  },
  // lucy-hicks-anderson - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Lucy Hicks Anderson"; quotes from the episode transcripts.
  "lucy-hicks-anderson": {
    born: "1886",
    died: "1954",
    diedLine: "Died 23 September 1954 in Los Angeles, California, aged 68",
    first: "Lucy",
    story:
      "Socialite, chef and hostess in Oxnard, California, a trans woman tried in the 1940s for her marriage. Tish Gervais tells her story.",
    timeline: [
      ["1886", "Born on 9 January in Waddy, Kentucky"],
      ["1945", "Tried in California over her marriage"],
      ["1954", "Dies on 23 September, aged 68"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e10", who: "Tish Gervais", time: "00:45:01", context: "From the 40s", quote: "There's another case from the 40s, Lucy Hicks. She was a trans woman in the 40s and she married a sailor." },
    ],
  },
  // ludwig-van-beethoven - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Ludwig van Beethoven"; quotes from the episode transcripts.
  "ludwig-van-beethoven": {
    born: "1770",
    died: "1827",
    diedLine: "Died 26 March 1827 in Vienna, aged 56",
    first: "Beethoven",
    story:
      "The German composer and pianist. Daphne Guinness says her real influences are Beethoven, Bach and the Baroque.",
    timeline: [
      ["1770", "Baptised on 17 December in Bonn"],
      ["1824", "The Ninth Symphony"],
      ["1827", "Dies on 26 March in Vienna, aged 56"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e01", who: "Daphne Guinness", time: "00:11:42", context: "Her influences", quote: "Actually my influence is Beethoven and Bach, and I'm a sort of Baroque person." },
    ],
  },
  // luther-vandross - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Luther Ronzoni Vandross Jr."; quotes from the episode transcripts.
  "luther-vandross": {
    born: "1951",
    died: "2005",
    diedLine: "Died 1 July 2005 in Edison, New Jersey, aged 54",
    first: "Luther",
    story:
      "The R&B singer of Never Too Much and Dance with My Father. Man Parrish remembers him as a backup singer on Bowie's Young Americans.",
    timeline: [
      ["1951", "Born on 20 April in New York City"],
      ["1975", "Backup singer on Young Americans"],
      ["1981", "Never Too Much"],
      ["2005", "Dies on 1 July, aged 54"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // madame-gre-s - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Madame Grès"; quotes from the episode transcripts.
  "madame-gre-s": {
    born: "1903",
    died: "1993",
    diedLine: "Died 24 November 1993, aged 89",
    first: "Grès",
    story:
      "The Paris couturier of draped Grecian gowns, the queen of drapery. James St. James and Daphne Guinness both love the 1930s cut.",
    timeline: [
      ["1903", "Born on 30 November in Paris, France"],
      ["1942", "Opens the house of Grès"],
      ["1993", "Dies on 24 November, aged 89"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e01", who: "James St. James", time: "01:03:18", context: "1930s cuts", quote: "The way that it's, the Madame Grès, all the way that it's all cut, yes." },
    ],
  },
  // marcia-resnick - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Marcia Aylene Resnick"; quotes from the episode transcripts.
  "marcia-resnick": {
    born: "1950",
    died: "2025",
    diedLine: "Died 18 June 2025 in New York City, aged 74",
    first: "Marcia",
    story:
      "The New York photographer of the punk and downtown scene. Her photo was on the Mudd Club wall, Richard Boch remembers.",
    timeline: [
      ["1950", "Born on 21 November in Brooklyn, New York City"],
      ["1979", "Her portrait on the Mudd Club wall"],
      ["2025", "Dies on 18 June, aged 74"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e11", who: "Richard Boch", time: "00:14:54", context: "The Mudd Club wall", quote: "On the wall, there were photos of some of the regulars, people like Howie Pyro, David Byrne, Marcia Resnick." },
    ],
  },
  // marlon-brando - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Marlon Brando"; quotes from the episode transcripts.
  "marlon-brando": {
    born: "1924",
    died: "2004",
    diedLine: "Died 1 July 2004 in Los Angeles, California, aged 80",
    first: "Marlon",
    story:
      "One of cinema's great actors. James St. James says the young bouncer at the Gilded Grape looked like him: Mickey Rourke.",
    timeline: [
      ["1924", "Born on 3 April in Omaha, Nebraska"],
      ["1951", "A Streetcar Named Desire"],
      ["1972", "The Godfather"],
      ["2004", "Dies on 1 July, aged 80"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e10", who: "James St. James", time: "00:26:57", context: "The Gilded Grape", quote: "There was a scruffy young bouncer who looked like Marlon Brando and he would take care of all the girls." },
    ],
  },
  // martin-luther-king-jr - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Martin Luther King Jr."; quotes from the episode transcripts.
  "martin-luther-king-jr": {
    born: "1929",
    died: "1968",
    diedLine: "Died 4 April 1968 in Memphis, Tennessee, aged 39",
    first: "Martin",
    story:
      "The civil rights leader. James St. James remembers Anita Sarko dropping one of his speeches into her sets at the Palladium.",
    timeline: [
      ["1929", "Born on 15 January in Atlanta, Georgia"],
      ["1963", "I Have a Dream"],
      ["1968", "Dies on 4 April, aged 39"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e11", who: "James St. James", time: "00:36:29", context: "Anita's sets", quote: "She would play like 20 minutes of bird noises and then there'd be like some Bach and then there'd be like a speech from like Martin Luther King." },
    ],
  },
  // mary-shelley - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Mary Wollstonecraft Shelley"; quotes from the episode transcripts.
  "mary-shelley": {
    born: "1797",
    died: "1851",
    diedLine: "Died 1 February 1851 in London, aged 53",
    first: "Mary",
    story:
      "The English novelist who wrote Frankenstein. Nell Campbell says her book has only one servant, so Rocky Horror added two.",
    timeline: [
      ["1797", "Born on 30 August in London"],
      ["1818", "Frankenstein"],
      ["1851", "Dies on 1 February, aged 53"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // maureen-marchioness-of-dufferin-and-ava - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Maureen Constance Hamilton-Temple-Blackwood, Marchioness of Dufferin"; quotes from the episode transcripts.
  "maureen-marchioness-of-dufferin-and-ava": {
    born: "1907",
    died: "1998",
    diedLine: "Died 3 May 1998 in London, aged 91",
    first: "Maureen",
    story:
      "Anglo-Irish socialite, one of the Guinness Golden Girls. Isabella Blow spotted Daphne Guinness at her 90th birthday party.",
    timeline: [
      ["1907", "Born on 31 January in Grosvenor Place, London"],
      ["1990s", "Her 90th birthday party, where Isabella Blow meets Daphne Guinness"],
      ["1998", "Dies on 3 May, aged 91"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // michael-o-donoghue - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Michael Henry Donohue"; quotes from the episode transcripts.
  "michael-o-donoghue": {
    born: "1940",
    died: "1994",
    diedLine: "Died 8 November 1994 in New York City, New York, aged 54",
    first: "Michael",
    story:
      "Writer and comedian, one of the first Saturday Night Live writers. Randy Barbato says Cheryl Hardwick, who gave a 90th birthday party at her townhouse, used to be married to him.",
    timeline: [
      ["1940", "Born on 5 January in Sauquoit, New York"],
      ["1975", "Head writer on the first Saturday Night Live"],
      ["1994", "Dies on 8 November, aged 54"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // miles-davis - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Miles Dewey Davis III"; quotes from the episode transcripts.
  "miles-davis": {
    born: "1926",
    died: "1991",
    diedLine: "Died 28 September 1991 in Santa Monica, California, aged 65",
    first: "Miles",
    story:
      "The jazz trumpeter and bandleader of Kind of Blue. James St. James names him among the people who came into Aux Puces.",
    timeline: [
      ["1926", "Born on 26 May in Alton, Illinois"],
      ["1959", "Kind of Blue"],
      ["1991", "Dies on 28 September, aged 65"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s03e05", who: "James St. James", time: "00:19:38", context: "Who came in", quote: "Salvador Dalí, Nureyev, Jackie Kennedy, Zeffirelli, Scavullo, Judy Garland, Miles Davis. It was a very chic place." },
    ],
  },
  // minnie-pearl - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Sarah Ophelia Colley Cannon"; quotes from the episode transcripts.
  "minnie-pearl": {
    born: "1912",
    died: "1996",
    diedLine: "Died 4 March 1996 in Nashville, Tennessee, aged 83",
    first: "Minnie",
    story:
      "The comedian of the Grand Ole Opry and Hee Haw. Jayne County opens her episode with Minnie Pearl's line.",
    timeline: [
      ["1912", "Born on 25 October in Centerville, Tennessee"],
      ["1940", "Joins the Grand Ole Opry"],
      ["1996", "Dies on 4 March, aged 83"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e02", who: "Jayne County", time: "00:01:19", context: "Hello", quote: "I'm so proud to be here. Minnie Pearl used to say, I am very proud to be here." },
    ],
  },
  // nina-simone - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Nina Simone"; quotes from the episode transcripts.
  "nina-simone": {
    born: "1933",
    died: "2003",
    diedLine: "Died 21 April 2003 in Carry-le-Rouet, France, aged 70",
    first: "Nina",
    story:
      "The High Priestess of Soul. Cherry Vanilla went to the Bitter End to see her.",
    timeline: [
      ["1933", "Born on 21 February in Tryon, North Carolina"],
      ["1960s", "Cherry Vanilla sees her at the Bitter End"],
      ["2003", "Dies on 21 April, aged 70"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // olivia-newton-john - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Dame Olivia Newton-John"; quotes from the episode transcripts.
  "olivia-newton-john": {
    born: "1948",
    died: "2022",
    diedLine: "Died 8 August 2022 in Santa Ynez, California, aged 73",
    first: "Olivia",
    story:
      "The singer and actor of Grease and Physical. Mickey Boardman went to see her in Las Vegas.",
    timeline: [
      ["1948", "Born on 26 September in Cambridge"],
      ["1978", "Grease"],
      ["1981", "Physical"],
      ["2022", "Dies on 8 August, aged 73"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // pam-hogg - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Pamela Elizabeth Hogg"; quotes from the episode transcripts.
  "pam-hogg": {
    born: "1951",
    died: "2025",
    diedLine: "Died 26 November 2025 in London, aged 74",
    first: "Pam",
    story:
      "The Scottish fashion designer and musician. James St. James names her among the Boombox crowd.",
    timeline: [
      ["1951", "Born on 4 January in Paisley, Renfrewshire"],
      ["1981", "First collection"],
      ["2000s", "Part of the Boombox crowd"],
      ["2025", "Dies on 26 November, aged 74"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s05e02", who: "James St. James", time: "00:37:49", context: "Boombox", quote: "Boombox seems like another, that's very much Pam Hogg, Gareth Pugh, Christopher Bailey, Kim Jones." },
    ],
  },
  // pamela-mitford - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Pamela Freeman-Mitford"; quotes from the episode transcripts.
  "pamela-mitford": {
    born: "1907",
    died: "1994",
    diedLine: "Died 12 April 1994 in London, aged 86",
    first: "Pamela",
    story:
      "The quietest of the six Mitford sisters, who lived in the English countryside. James St. James asks Daphne Guinness about the Mitford aunts, and Pamela was still around when Daphne was young.",
    timeline: [
      ["1907", "Born on 25 November in | death_date          ="],
      ["1936", "Marries a physicist and amateur jockey"],
      ["1994", "Dies on 12 April, aged 86"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e01", who: "James St. James", time: "00:24:19", context: "Daphne's Mitford aunts", quote: "And then Pamela was still around." },
    ],
  },
  // patrick-swayze - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Patrick Wayne Swayze"; quotes from the episode transcripts.
  "patrick-swayze": {
    born: "1952",
    died: "2009",
    diedLine: "Died 14 September 2009 in Los Angeles, California, aged 57",
    first: "Patrick",
    story:
      "The actor and dancer of Dirty Dancing, Ghost and Road House. Mickey Boardman calls Road House one of his favourite movies.",
    timeline: [
      ["1952", "Born on 18 August in Houston, Texas"],
      ["1987", "Dirty Dancing"],
      ["1989", "Road House"],
      ["1990", "Ghost"],
      ["2009", "Dies on 14 September, aged 57"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // peter-hujar - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Peter Hujar"; quotes from the episode transcripts.
  "peter-hujar": {
    born: "1934",
    died: "1987",
    diedLine: "Died 26 November 1987 in New York City, aged 53",
    first: "Peter",
    story:
      "The New York photographer of black-and-white portraits. Dustin Pittman knew him and saw him at Max's Kansas City; Hujar wanted to photograph Dustin once, but it never happened.",
    timeline: [
      ["1934", "Born on 11 October in Trenton, New Jersey"],
      ["1976", "Portraits in Life and Death"],
      ["1970s", "Seen at Max's Kansas City, as Dustin Pittman remembers"],
      ["1987", "Dies on 26 November, aged 53"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // peter-orlovsky - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Peter Anton Orlovsky"; quotes from the episode transcripts.
  "peter-orlovsky": {
    born: "1933",
    died: "2010",
    diedLine: "Died 30 May 2010 in Williston, Vermont, aged 76",
    first: "Peter",
    story:
      "The poet and actor, Allen Ginsberg's partner for decades. Richard Boch remembers him and Ginsberg coming to see William Burroughs read at the Mudd Club.",
    timeline: [
      ["1933", "Born on 8 July in New York City, New York"],
      ["1954", "Meets Allen Ginsberg in San Francisco"],
      ["1979", "At William Burroughs' reading at the Mudd Club"],
      ["2010", "Dies on 30 May, aged 76"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e11", who: "Richard Boch", time: "00:31:03", context: "Readings at the Mudd Club", quote: "William Burroughs did a reading at the Mudd Club and Ginsberg and Peter Orlovsky, his boyfriend, were there to see that." },
    ],
  },
  // pierre-cardin - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Pietro Costante Cardin"; quotes from the episode transcripts.
  "pierre-cardin": {
    born: "1922",
    died: "2020",
    diedLine: "Died 29 December 2020 in Neuilly-sur-Seine, France, aged 98",
    first: "Pierre",
    story:
      "The Italian-born French designer of Space Age fashion. Brad Gooch walked in a Pierre Cardin show in his modelling days.",
    timeline: [
      ["1922", "Born on 2 July in San Biagio di Callalta, Italy"],
      ["1950", "Founds his fashion house"],
      ["1960s", "Space Age collections"],
      ["2020", "Dies on 29 December, aged 98"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s05e05", who: "Brad Gooch", time: "00:17:25", context: "Modelling in Europe", quote: "Doing all this chic editorial work and being in the Pierre Cardin show and doing Vogue and all that stuff. You know, it was fun." },
    ],
  },
  // plutarch - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Plutarch"; quotes from the episode transcripts.
  "plutarch": {
    born: "before AD 50",
    died: "after AD 120",
    diedLine: "Died after AD 120 in Delphi",
    first: "Plutarch",
    story:
      "The Greek philosopher and biographer of the Parallel Lives. Daphne Guinness names the old books she reads as the thinking behind her looks.",
    timeline: [
      ["before AD 50", "Born before AD 50 in Chaeronea, Greece"],
      ["AD 100", "Writes the Parallel Lives"],
      ["after AD 120", "Dies after AD 120 in Delphi"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // prince-george-duke-of-kent - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Prince George, Duke of Kent"; quotes from the episode transcripts.
  "prince-george-duke-of-kent": {
    born: "1902",
    died: "1942",
    diedLine: "Died 25 August 1942 in Morven, Caithness, aged 39",
    first: "George",
    story:
      "A son of King George V and Queen Mary, married to Princess Marina. Mickey Boardman names him in a royal game of marry or kill.",
    timeline: [
      ["1902", "Born on 20 December in York Cottage, Sandringham"],
      ["1934", "Made Duke of Kent and marries Princess Marina"],
      ["1942", "Dies on 25 August, aged 39"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // queen-mary - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Mary of Teck"; quotes from the episode transcripts.
  "queen-mary": {
    born: "1867",
    died: "1953",
    diedLine: "Died 24 March 1953 at Marlborough House, London, aged 85",
    first: "Mary",
    story:
      "Queen of the United Kingdom as the wife of King George V. In James St. James's royal game, Mickey Boardman would marry Queen Mary.",
    timeline: [
      ["1867", "Born on 26 May in Kensington Palace, London"],
      ["1910", "Becomes queen as King George V's wife"],
      ["1953", "Dies on 24 March, aged 85"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // rene-ricard - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Rene Ricard"; quotes from the episode transcripts.
  "rene-ricard": {
    born: "1946",
    died: "2014",
    diedLine: "Died 1 February 2014 in New York City, aged 67",
    first: "Rene",
    story:
      "The poet, painter and art critic. Brad Gooch says he wrote the famous early Artforum essay about Basquiat, which also looked at Keith Haring.",
    timeline: [
      ["1946", "Born on 23 July in Boston"],
      ["1981", "Writes about Basquiat in Artforum"],
      ["2014", "Dies on 1 February, aged 67"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s05e05", who: "Brad Gooch", time: "00:41:30", context: "Keith Haring's look", quote: "Rene Ricard, in the first, he wrote a piece called The Radiant Child." },
    ],
  },
  // richard-hamilton - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Richard  William Hamilton"; quotes from the episode transcripts.
  "richard-hamilton": {
    born: "1922",
    died: "2011",
    diedLine: "Died 13 September 2011 in London, aged 89",
    first: "Richard",
    story:
      "The English pop artist. Daphne Guinness says he was one of the artists who lived around Cadaqués, where her family had a house.",
    timeline: [
      ["1922", "Born on 24 February in Pimlico, London"],
      ["1956", "Just what is it that makes today's homes so different, so appealing?"],
      ["2011", "Dies on 13 September, aged 89"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e01", who: "Daphne Guinness", time: "00:16:40", context: "Growing up in Cadaqués", quote: "Dali was in Port Lligat, she was a very good friend of Man Ray's, and Duchamp and Richard Hamilton, and everybody lived there because it's so difficult to get to." },
    ],
  },
  // robert-a-heinlein - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Robert Anson Heinlein"; quotes from the episode transcripts.
  "robert-a-heinlein": {
    born: "1907",
    died: "1988",
    diedLine: "Died 8 May 1988 in Carmel-by-the-Sea, California, aged 80",
    first: "Robert",
    story:
      "The science fiction writer of Stranger in a Strange Land. Daphne Guinness names the books she reads as the thinking behind her looks.",
    timeline: [
      ["1907", "Born on 7 July in Butler, Missouri"],
      ["1961", "Stranger in a Strange Land"],
      ["1988", "Dies on 8 May, aged 80"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // robert-frank - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Robert Patrick Frank"; quotes from the episode transcripts.
  "robert-frank": {
    born: "1924",
    died: "2019",
    diedLine: "Died 9 September 2019 in Inverness, Cape Breton, aged 94",
    first: "Robert",
    story:
      "The Swiss American photographer of The Americans. Dustin Pittman chatted with him at the Eighth Street Bookshop, where he worked.",
    timeline: [
      ["1924", "Born on 9 November in Zürich, Switzerland"],
      ["1958", "The Americans"],
      ["1960s", "Comes into the Eighth Street Bookshop, as Dustin Pittman remembers"],
      ["2019", "Dies on 9 September, aged 94"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // robert-hughes - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Robert Studley Forrest Hughes"; quotes from the episode transcripts.
  "robert-hughes": {
    born: "1938",
    died: "2012",
    diedLine: "Died 6 August 2012 in New York City, aged 74",
    first: "Robert",
    story:
      "The Australian art critic at Time magazine. Brad Gooch says he went after Keith Haring and Basquiat from early on.",
    timeline: [
      ["1938", "Born on 28 July in Sydney, Australia"],
      ["1970", "Becomes Time magazine's art critic"],
      ["2012", "Dies on 6 August, aged 74"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s05e05", who: "Brad Gooch", time: "01:02:22", context: "The establishment", quote: "Robert Hughes, who is a Time Magazine great enemy of Haring and Basquiat, and really targeted them from early on." },
    ],
  },
  // ron-hardy - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Ron Hardy"; quotes from the episode transcripts.
  "ron-hardy": {
    born: "1958",
    died: "1992",
    diedLine: "Died 2 March 1992 in Chicago, Illinois, aged 33",
    first: "Ron",
    story:
      "The Chicago DJ of the Music Box, one of the makers of house music. Screamin' Rachael Cain names him with Frankie Knuckles as the DJs who brought house into being.",
    timeline: [
      ["1958", "Born on 8 May"],
      ["1980s", "DJ at the Music Box in Chicago"],
      ["1992", "Dies on 2 March, aged 33"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s05e09", who: "Screamin' Rachael Cain", time: "00:14:54", context: "Who made house", quote: "He brought Frankie Knuckles and Ron Hardy into the scene." },
    ],
  },
  // ron-rice - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Charles Ronald Rice"; quotes from the episode transcripts.
  "ron-rice": {
    born: "1935",
    died: "1964",
    diedLine: "Died in December 1964 in Acapulco, Mexico",
    first: "Ron",
    story:
      "The experimental filmmaker of The Flower Thief. His films were in Barney Rosset's film library at Grove Press, where Dustin Pittman watched them late at night.",
    timeline: [
      ["1935", "Born in New York City"],
      ["1960", "The Flower Thief"],
      ["1964", "Dies in December in Acapulco, Mexico"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // ruth-roman - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Ruth Roman"; quotes from the episode transcripts.
  "ruth-roman": {
    born: "1922",
    died: "1999",
    diedLine: "Died 9 September 1999 in Laguna Beach, California, aged 76",
    first: "Ruth",
    story:
      "The actor of Strangers on a Train and The Baby. Mickey Boardman's film club has watched The Baby, with her and Anjanette Comer.",
    timeline: [
      ["1922", "Born on 22 December in Lynn, Massachusetts"],
      ["1951", "Strangers on a Train"],
      ["1973", "The Baby"],
      ["1999", "Dies on 9 September, aged 76"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e02", who: "Mickey Boardman", time: "00:37:30", context: "The film club", quote: "Some of the classics we've done over the years include The Baby with Ruth Roman and Anjanette Comer." },
    ],
  },
  // s-i-newhouse-jr - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Samuel Irving "S.I." Newhouse Jr."; quotes from the episode transcripts.
  "s-i-newhouse-jr": {
    born: "1927",
    died: "2017",
    diedLine: "Died 1 October 2017 in New York City, aged 89",
    first: "S. I.",
    story:
      "The owner of Condé Nast, publisher of Vogue and Vanity Fair. Trey Speegle jokingly thanks him for the Polaroid film he took from Vogue's art department.",
    timeline: [
      ["1927", "Born on 8 November in New York City"],
      ["1959", "Joins Condé Nast"],
      ["2017", "Dies on 1 October, aged 89"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e07", who: "Trey Speegle", time: "00:15:50", context: "Polaroid film", quote: "I would like to thank Si Newhouse and Condé Nast because they didn't pay me a lot of money. So they paid part of my salary in Polaroid film." },
    ],
  },
  // sahara-davenport - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Antoine Ashley"; quotes from the episode transcripts.
  "sahara-davenport": {
    born: "1984",
    died: "2012",
    diedLine: "Died 1 October 2012 in Baltimore, Maryland, aged 27",
    first: "Sahara",
    story:
      "Drag queen, singer and dancer from the second season of RuPaul's Drag Race. James St. James remembers her lip-sync against Morgan McMichaels to Martha Wash's Carry On.",
    timeline: [
      ["1984", "Born on 17 December in Dallas, Texas"],
      ["2010", "RuPaul's Drag Race season 2"],
      ["2012", "Dies on 1 October, aged 27"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s03e02", who: "James St. James", time: "00:01:16", context: "Carry On", quote: "It was the Morgan McMichaels and Sahara Davenport lip-sync, and they did it to your Carry On." },
    ],
  },
  // sister-parish - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Sister Parish"; quotes from the episode transcripts.
  "sister-parish": {
    born: "1910",
    died: "1994",
    diedLine: "Died 8 September 1994 in Maine, aged 84",
    first: "Sister",
    story:
      "The interior decorator of the old money, who did the White House for the Kennedys. William Norwich calls her everyone's decorator of the old world.",
    timeline: [
      ["1910", "Born on 15 July in Morristown, New Jersey"],
      ["1933", "Opens her decorating firm"],
      ["1961", "Decorates the Kennedy White House"],
      ["1994", "Dies on 8 September in Maine, aged 84"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s06e08", who: "William Norwich", time: "00:25:09", context: "Old money and new", quote: "Sister Parish, who is everyone's decorator of the old world." },
    ],
  },
  // stan-brakhage - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "James Stanley Brakhage"; quotes from the episode transcripts.
  "stan-brakhage": {
    born: "1933",
    died: "2003",
    diedLine: "Died 9 March 2003 in Victoria, British Columbia, aged 70",
    first: "Stan",
    story:
      "One of the great experimental filmmakers. His films were in Barney Rosset's film library at Grove Press, where Dustin Pittman watched them late at night.",
    timeline: [
      ["1933", "Born on 14 January in Kansas City, Missouri"],
      ["1963", "Mothlight"],
      ["2003", "Dies on 9 March, aged 70"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // sun-tzu - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Sun Tzu"; quotes from the episode transcripts.
  "sun-tzu": {
    born: "544 BC",
    died: "496 BC",
    diedLine: "Died around 496 BC, by tradition",
    first: "Sun Tzu",
    story:
      "The Chinese general credited with The Art of War. Daphne Guinness names the old books she reads as the thinking behind her looks.",
    timeline: [
      ["544 BC", "Born around 544 BC in the state of Qi, by tradition"],
      ["500s BC", "The Art of War is credited to him"],
      ["496 BC", "Dies around 496 BC, by tradition"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // susan-sontag - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Susan Lee Sontag"; quotes from the episode transcripts.
  "susan-sontag": {
    born: "1933",
    died: "2004",
    diedLine: "Died 28 December 2004 in New York City, New York, aged 71",
    first: "Susan",
    story:
      "The writer and critic of Notes on Camp and On Photography. Brad Gooch and James St. James talk about the stories of her slipping into the Mineshaft in disguise.",
    timeline: [
      ["1933", "Born on 16 January in New York City, New York"],
      ["1964", "Notes on Camp"],
      ["1977", "On Photography"],
      ["2004", "Dies on 28 December, aged 71"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // terence-conran - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Sir Terence Orby Conran"; quotes from the episode transcripts.
  "terence-conran": {
    born: "1931",
    died: "2020",
    diedLine: "Died 12 September 2020 in Kintbury, West Berkshire, aged 88",
    first: "Terence",
    story:
      "The British designer who founded Habitat and the Design Museum, Jasper Conran's father. Nell Campbell talks about Jasper's business skills coming from him.",
    timeline: [
      ["1931", "Born on 4 October in Kingston upon Thames, Surrey"],
      ["1964", "Opens the first Habitat"],
      ["1989", "Founds the Design Museum"],
      ["2020", "Dies on 12 September, aged 88"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // tim-curry - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Timothy James Curry"; quotes from the episode transcripts.
  "tim-curry": {
    born: "1946",
    died: "2026",
    diedLine: "Died 25 August 2026 in Los Angeles, California, aged 80",
    first: "Tim",
    story:
      "The English actor who played Frank-N-Furter in The Rocky Horror Show and its film. Nell Campbell, his Columbia, calls him a brilliant person.",
    timeline: [
      ["1946", "Born on 19 April in Grappenhall, Cheshire"],
      ["1973", "Frank-N-Furter in The Rocky Horror Show in London"],
      ["1975", "The Rocky Horror Picture Show"],
      ["2026", "Dies on 25 August, aged 80"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s05e01", who: "Nell Campbell", time: "00:11:13", context: "Who made Rocky Horror", quote: "And Tim Curry, the fact that that's such a brilliant person." },
    ],
  },
  // tony-ingrassia - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Anthony J. Ingrassia"; quotes from the episode transcripts.
  "tony-ingrassia": {
    born: "1944",
    died: "1995",
    diedLine: "Died 16 December 1995 in Amityville, New York",
    first: "Tony",
    story:
      "The underground theatre director who directed Warhol's Pork. He cast Cherry Vanilla in her first play, took her to Andy Warhol, and directed Jayne County.",
    timeline: [
      ["1944", "Born in Brooklyn, New York"],
      ["1970", "Directs World with Jayne County and Cherry Vanilla"],
      ["1971", "Directs Andy Warhol's Pork in New York and London"],
      ["1995", "Dies on 16 December in Amityville, New York"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s03e05", who: "Cherry Vanilla", time: "00:28:27", context: "The audition", quote: "Right away, Tony Ingrassia was like, take your clothes off. Well, I wasn't shy about that, actually." },
      { episode: "s03e05", who: "Cherry Vanilla", time: "00:36:25", context: "Meeting Andy", quote: "Tony Ingrassia, the night before, went over a scene with me from Pork, because he thought maybe Andy would want us to read a scene from the play." },
    ],
  },
  // tseng-kwong-chi - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Tseng Kwong Chi"; quotes from the episode transcripts.
  "tseng-kwong-chi": {
    born: "1950",
    died: "1990",
    diedLine: "Died 10 March 1990 in Manhattan, New York City, aged 39",
    first: "Kwong Chi",
    story:
      "The East Village photographer of the self-portraits in a Mao suit, who shot Keith Haring at work. Trey Speegle remembers his picture of Keith drawing on glass in a Bad Boy shirt.",
    timeline: [
      ["1950", "Born on 6 September in British Hong Kong"],
      ["1979", "Begins the East Meets West self-portraits"],
      ["1980s", "Photographs Keith Haring at work"],
      ["1990", "Dies on 10 March, aged 39"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e07", who: "Trey Speegle", time: "00:27:49", context: "The Bad Boy shirts", quote: "There's a famous picture that Kwong Chi shot of Keith Haring drawing on glass, wearing the shirt, and he's shooting through the glass." },
    ],
  },
  // vangelis - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Vangelis Papathanassiou"; quotes from the episode transcripts.
  "vangelis": {
    born: "1943",
    died: "2022",
    diedLine: "Died 17 May 2022 in Paris, France, aged 79",
    first: "Vangelis",
    story:
      "The Greek composer of the Chariots of Fire and Blade Runner scores. James St. James runs out of time before he can ask Cherry Vanilla about him.",
    timeline: [
      ["1943", "Born on 29 March in Agria, Greece"],
      ["1981", "Chariots of Fire"],
      ["1982", "Blade Runner"],
      ["2022", "Dies on 17 May, aged 79"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // veruschka - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Vera Anna Gottliebe Gräfin von Lehndorff"; quotes from the episode transcripts.
  "veruschka": {
    born: "1939",
    died: "2026",
    diedLine: "Died 24 November 2026 in Berlin, Germany, aged 87",
    first: "Veruschka",
    story:
      "The German model, actor and artist. Michael Schmidt and Miss Guy both remember her turning up at Squeezebox.",
    timeline: [
      ["1939", "Born on 14 May in Königsberg, East Prussia"],
      ["1966", "Blow-Up"],
      ["1990s", "Comes to Squeezebox"],
      ["2026", "Dies on 24 November, aged 87"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e06", who: "Michael Schmidt", time: "00:57:36", context: "Squeezebox", quote: "You would just turn around and there would be like, oh, there's Veruschka." },
      { episode: "s03e10", who: "Miss Guy", time: "00:40:53", context: "Squeezebox", quote: "Crazy celebrities started coming like Mick Jagger. Well, he only came once, but you know, Veruschka came." },
    ],
  },
  // vidal-sassoon - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Vidal Sassoon"; quotes from the episode transcripts.
  "vidal-sassoon": {
    born: "1928",
    died: "2012",
    diedLine: "Died 9 May 2012 in Los Angeles, California, aged 84",
    first: "Vidal",
    story:
      "The British hairdresser of the five-point cut. Lauren Ezersky calls her interview with him the weirdest she ever did, and says she loved him to death.",
    timeline: [
      ["1928", "Born on 17 January in Hammersmith, London"],
      ["1963", "The bob"],
      ["1965", "The five-point cut"],
      ["2012", "Dies on 9 May, aged 84"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e06", who: "Lauren Ezersky", time: "00:43:27", context: "The weirdest interview", quote: "It's the weirdest interview, I'll tell you, and I loved him to death. Vidal Sassoon." },
    ],
  },
  // vivien-leigh - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Vivian Mary Olivier"; quotes from the episode transcripts.
  "vivien-leigh": {
    born: "1913",
    died: "1967",
    diedLine: "Died 8 July 1967 in London, aged 53",
    first: "Vivien",
    story:
      "The actor of Gone with the Wind and A Streetcar Named Desire. Nell Campbell was fitted by the old Hollywood costumier who had made her Gone with the Wind corsets.",
    timeline: [
      ["1913", "Born on 5 November in Darjeeling, Bengal Presidency"],
      ["1939", "Gone with the Wind"],
      ["1951", "A Streetcar Named Desire"],
      ["1967", "Dies on 8 July, aged 53"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // warren-cowan - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Warren Cowan"; quotes from the episode transcripts.
  "warren-cowan": {
    born: "1921",
    died: "2008",
    diedLine: "Died 14 May 2008 in Los Angeles, California, aged 87",
    first: "Warren",
    story:
      "The Hollywood publicist who co-founded Rogers & Cowan. Nikki Haskell was close to him for most of her life.",
    timeline: [
      ["1921", "Born on 13 March in New York City, New York"],
      ["1954", "Co-founds Rogers & Cowan"],
      ["2008", "Dies on 14 May, aged 87"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e04", who: "Nikki Haskell", time: "00:25:31", context: "Rogers & Cowan", quote: "I was very close to Warren Cowan for most of my life." },
    ],
  },
  // wilhelmina-cooper - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Wilhelmina Gertrud Frieda Cooper"; quotes from the episode transcripts.
  "wilhelmina-cooper": {
    born: "1939",
    died: "1980",
    diedLine: "Died 1 March 1980 in Greenwich, Connecticut, aged 40",
    first: "Wilhelmina",
    story:
      "The Dutch-born model who founded Wilhelmina Models. She signed Bebe Buell straight away and sent her to Europe.",
    timeline: [
      ["1939", "Born on 11 May in Culemborg, Gelderland"],
      ["1967", "Founds Wilhelmina Models"],
      ["1970s", "Signs Bebe Buell"],
      ["1980", "Dies on 1 March, aged 40"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e03", who: "Bebe Buell", time: "00:44:19", context: "After Ford", quote: "Wilhelmina picked me up immediately. Wilhelmina signed me. She sent me to Europe." },
    ],
  },
  // willem-de-kooning - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Willem de Kooning"; quotes from the episode transcripts.
  "willem-de-kooning": {
    born: "1904",
    died: "1997",
    diedLine: "Died 19 March 1997 in East Hampton, New York, aged 92",
    first: "Willem",
    story:
      "The Dutch-born abstract expressionist painter. Cherry Vanilla says the serious artists, de Kooning and Pollock, sat behind the partition at Max's Kansas City.",
    timeline: [
      ["1904", "Born on 24 April in Rotterdam, Netherlands"],
      ["1950", "Excavation"],
      ["1960s", "Behind the partition at Max's Kansas City"],
      ["1997", "Dies on 19 March, aged 92"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s03e05", who: "Cherry Vanilla", time: "00:31:49", context: "Max's Kansas City", quote: "Behind that partition was a narrow space that were the serious artists, you know, de Kooning and Pollock." },
    ],
  },
  // william-coupon - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "William Coupon"; quotes from the episode transcripts.
  "william-coupon": {
    born: "1952",
    died: "2026",
    diedLine: "Died in May 2026, aged 73",
    first: "William",
    story:
      "The New York photographer of painterly backdrop portraits. Richard Boch says his framed photos of the regulars were the only thing on the Mudd Club's walls.",
    timeline: [
      ["1952", "Born on 3 December"],
      ["1979", "His portraits of the regulars hang at the Mudd Club"],
      ["2026", "Dies in May, aged 73"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e11", who: "Richard Boch", time: "00:14:54", context: "The Mudd Club walls", quote: "On the wall, there were photos by a guy named William Coupon of some of the regulars." },
    ],
  },
  // winston-churchill - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // Wikipedia (read 19 Dec 2026); Wikipedia "Sir Winston Leonard Spencer Churchill"; quotes from the episode transcripts.
  "winston-churchill": {
    born: "1874",
    died: "1965",
    diedLine: "Died 24 January 1965 in Hyde Park Gate, London, aged 90",
    first: "Winston",
    story:
      "The British prime minister of the Second World War. Daphne Guinness tells how Lord Moyne's killing in Cairo shaped Churchill's view of the Middle East.",
    timeline: [
      ["1874", "Born on 30 November in Blenheim, Oxfordshire"],
      ["1940", "Becomes prime minister"],
      ["1965", "Dies on 24 January, aged 90"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // david-burns - people pages sweep (Lisa, 19 Dec 2026: "make sure all people pages comply"). Dates and facts from
  // the episode (Nora Burns, S6E5); quotes from the episode transcripts.
  "david-burns": {
    born: "",
    died: "1993",
    diedLine: "Died in 1993",
    first: "David",
    story:
      "Nora Burns's best friend from Boston. They met dancing on a speaker as teenagers, lived together downtown, and her solo show David's Friend is her tribute to him. He died in 1993.",
    timeline: [
      ["1980s", "Downtown with Nora Burns"],
      ["1993", "Dies"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s06e05", who: "James St. James", time: "00:01:57", context: "David's Friend", quote: "Her one-woman show, David's Friend, about her best friend, David Burns, who passed away in 1993." },
    ],
  },
};

// Lisa, 5 Nov 2026: never more than 2 quotes from the same person on one In memoriam page.
for (const [slug, m] of Object.entries(MEMORIAM)) {
  const count: Record<string, number> = {};
  for (const q of m.said) {
    const n = (count[q.who] ?? 0) + 1;
    count[q.who] = n;
    if (n > 2 && import.meta.env.DEV) throw new Error(`In memoriam ${slug}: more than 2 quotes from ${q.who}`);
  }
}
