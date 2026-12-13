// "The story" on Library item pages (Lisa, 23 Nov 2026, Creative Vandal as the test: "create a page for each item ... do
// research on anything [the guest] said on his interview about it, then check all his interviews and comments on youtube
// and then online"). What the item is, who made it and who is in it, what is inside it, what happened to it since, and
// what the press on our Library shelves said about it. Keyed by A–Z card slug; shown by Story in
// src/components/library-item.tsx.
//
// Facts come from the work itself (its credits, its own description) or a named source - no guesses. A name or work with
// an A–Z card links to it. Never YouTube or social media comments (Lisa, 23 Nov 2026).

import AUTO from "./item-stories-auto.json";

export type StoryFact = { label: string; value: string };
/** A part of a film, with its time code in the film. `card` is the A–Z name of a work or person it is about. */
export type StoryChapter = { at: string; title: string; card?: string };
/** Only from our AFTERPARTY references (the episode indexes) and the publications on our Library shelves (Lisa, 23 Nov
 *  2026). `episode` + `time` play the moment on the show. */
export type StoryNote = { when: string; what: string; source: string; episode?: string; time?: string };

export type ItemStory = {
  /** One or two sentences: what it is. */
  intro: string;
  /** The search description's line when the row note says too little (search pages, 2 Dec 2026); keep it under ~75 characters. */
  search?: string;
  /** The film itself on YouTube, played from its chapters (loaded only when a chapter is pressed). */
  film?: { id: string; title: string; channel: string; note?: string };
  facts: StoryFact[];
  /** People in it, as the credits name them; `note` is who they are. */
  inIt: { name: string; note?: string }[];
  /** Heading over `inIt` when "In it" is wrong (a band: "In the band"). */
  inItLabel?: string;
  chapters?: StoryChapter[];
  /** Since it came out: what our AFTERPARTY references and our Library publications say happened to it. */
  since: StoryNote[];
  /** What the press said: reviews from publications on our Library shelves only (Lisa, 23 Nov 2026: no YouTube comments -
   *  "to avoid bad comments"; "can we add reviews from publications we have listed in library?"). `publication` is the
   *  Library name, so the review wears its masthead and links to its page. */
  reviews?: { publication: string; date: string; quote: string; by?: string }[];
  sources: string[];
};

// Every other work a guest made gets an automatic story (Lisa, 23 Nov 2026: "apply it to all 'made by' items of all
// afterparty guests ... and to all future episodes"): scripts/item-stories-auto.py writes item-stories-auto.json from the
// work's Wikipedia page and Wikidata credits. A story written here by hand always wins.
const HAND: Record<string, ItemStory> = {
  // S06E04 Raja (27 Nov 2026)
  "fashion-photo-ruview": {
    intro: "A weekly WOWPresents show on YouTube where Raja and Raven review the runway looks from RuPaul's Drag Race.",
    facts: [
      { label: "Since", value: "2014" },
      { label: "Hosts", value: "Raja and Raven" },
      { label: "Made for", value: "WOWPresents" },
    ],
    inIt: [{ name: "Raja", note: "Hosts it" }, { name: "Raven", note: "Hosts it" }],
    since: [
      { when: "On the show", what: "James says it has become classic viewing for him and makes him feel young, like watching what the kids watch.", source: "S06E04", episode: "s06e04", time: "00:54:53" },
    ],
    sources: ["Raja's Wikipedia page", "S06E04 AFTERPARTY references", "Our Library publications (no reviews or mentions yet)"],
  },
  // Top Google search pages, round 3 (Lisa, 28 Nov 2026: "do all 1-5"). Howie Pyro's records: the sleeves and credits on
  // Discogs; Nations: Gallery 98's copy of the issue; The Death of Downtown: the episodes (no copy of the article found online).
  blessed: {
    intro:
      "Howie Pyro's teenage punk band, playing CBGB, Max's Kansas City and the first nights of Club 57. Their one single came out on Daven Records in 1979.",
    reviews: [],
    facts: [
      { label: "From", value: "New York, late 1970s" },
      { label: "Record", value: "'Deep Frenzy' / 'American Bandstand', 7-inch single (Daven Records JC 1022, 1979)" },
      { label: "Played", value: "CBGB, Max's Kansas City, Club 57" },
    ],
    inItLabel: "In the band",
    inIt: [{ name: "Howie Pyro", note: "bass" }],
    since: [
      { when: "On the show", what: "Ann Magnuson: Howie Pyro went to Club 57 as a teenager, with his band The Blessed.", source: "S04E10", episode: "s04e10", time: "00:35:08" },
    ],
    sources: ["The single's own sleeve and label (Discogs)", "S04E10 AFTERPARTY references", "Our Library publications (no reviews or mentions yet)"],
  },
  "blessed-deep-frenzy": {
    intro: "The Blessed's only single, from 1979, with Howie Pyro on bass: two songs on a 7-inch.",
    reviews: [],
    facts: [
      { label: "Out", value: "1979" },
      { label: "Label", value: "Daven Records (JC 1022), USA" },
      { label: "Format", value: "7-inch single, 45 rpm" },
      { label: "Songs", value: "Deep Frenzy, American Bandstand" },
    ],
    inItLabel: "On it",
    inIt: [{ name: "The Blessed" }, { name: "Howie Pyro", note: "bass" }],
    since: [],
    sources: ["The single's own sleeve and label (Discogs)", "Our Library publications (no reviews or mentions yet)"],
  },
  "d-generation": {
    intro:
      "The New York glam punk band Howie Pyro started in 1991 with Jesse Malin: two 7-inch singles, then three albums in the 90s, on Chrysalis, Columbia and C2.",
    reviews: [],
    facts: [
      { label: "From", value: "New York, 1991" },
      { label: "Singles", value: "'No Way Out' (Rockville, 1993), 'Wasted Years' (Sympathy for the Record Industry, 1993)" },
      { label: "Albums", value: "D Generation (Chrysalis, 1994), No Lunch (Columbia, 1996), Through the Darkness (C2, 1999)" },
    ],
    inItLabel: "In the band",
    inIt: [
      { name: "Jesse Malin", note: "vocals" },
      { name: "Howie Pyro", note: "bass" },
      { name: "Danny Sage", note: "guitar" },
      { name: "Richard Bacchus", note: "guitar" },
      { name: "Michael Wildwood", note: "drums" },
    ],
    since: [],
    sources: ["The records' own sleeves and credits (Discogs)", "Our Library publications (no reviews or mentions yet)"],
  },
  "d-generation-no-way-out": {
    intro: "D Generation's first single, 1993: 'No Way Out' with 'Guitar Mafia' on the other side. Both came back on their first album a year later.",
    reviews: [],
    facts: [
      { label: "Out", value: "1993" },
      { label: "Label", value: "Rockville Records" },
      { label: "Format", value: "7-inch single" },
      { label: "Songs", value: "No Way Out, Guitar Mafia" },
    ],
    inItLabel: "On it",
    inIt: [{ name: "D Generation" }, { name: "Howie Pyro", note: "bass" }],
    since: [],
    sources: ["The single's own sleeve and credits (Discogs)", "Our Library publications (no reviews or mentions yet)"],
  },
  "d-generation-wasted-years": {
    intro: "D Generation's 1993 7-inch on Sympathy for the Record Industry, with Howie Pyro on bass.",
    reviews: [],
    facts: [
      { label: "Out", value: "1993" },
      { label: "Label", value: "Sympathy for the Record Industry (SFTRI 281)" },
      { label: "Format", value: "7-inch single, 45 rpm" },
      { label: "Songs", value: "Wasted Years, Waiting for the Next Big Parade" },
    ],
    inItLabel: "On it",
    inIt: [{ name: "D Generation" }, { name: "Howie Pyro", note: "bass" }],
    since: [],
    sources: ["The single's own sleeve and credits (Discogs)", "Our Library publications (no reviews or mentions yet)"],
  },
  "d-generation-d-generation": {
    intro: "D Generation's first album, 1994, on Chrysalis: thirteen songs, Howie Pyro on bass and among the writers.",
    reviews: [],
    facts: [
      { label: "Out", value: "1994" },
      { label: "Label", value: "Chrysalis / EMI" },
      { label: "Format", value: "CD album" },
      { label: "Songs", value: "No Way Out, Sins of America, Guitar Mafia, Feel Like Suicide, Waiting for the Next Big Parade, Falling, Wasted Years, Stealing Time, Ghosts, Frankie, Working on the Avenue, Vampire Nation, Degenerated" },
    ],
    inItLabel: "On it",
    inIt: [{ name: "D Generation" }, { name: "Howie Pyro", note: "bass, songwriting" }],
    since: [],
    sources: ["The album's own sleeve and credits (Discogs)", "Our Library publications (no reviews or mentions yet)"],
  },
  "d-generation-no-lunch": {
    intro: "D Generation's second album, 1996, on Columbia, produced by Ric Ocasek, with Howie Pyro on bass.",
    reviews: [],
    facts: [
      { label: "Out", value: "1996" },
      { label: "Label", value: "Columbia" },
      { label: "Format", value: "CD album" },
      { label: "Songs", value: "Scorch, She Stands There, Frankie, Capital Offender, No Way Out, Major, Disclaimer, Waiting for the Next Big Parade, Not Dreaming, Too Loose, 1981, Degenerated" },
    ],
    inItLabel: "On it",
    inIt: [{ name: "D Generation" }, { name: "Howie Pyro", note: "bass" }],
    since: [],
    sources: ["The album's own sleeve and listing (Discogs)", "Our Library publications (no reviews or mentions yet)"],
  },
  "d-generation-through-the-darkness": {
    intro: "D Generation's third album, 1999, on C2 Records. Howie Pyro played bass and came up with the idea for the cover and booklet.",
    reviews: [],
    facts: [
      { label: "Out", value: "1999" },
      { label: "Label", value: "C2 Records (CK 68782)" },
      { label: "Format", value: "CD album" },
      { label: "Songs", value: "Helpless, Every Mother's Son, Hatred, Rise & Fall, Only a Ghost, Lonely, Good Ship Down, Sick on the Radio, Chinatown, So Messed Up, Sunday Secret Saints, Cornered, Don't Be Denied" },
    ],
    inItLabel: "On it",
    inIt: [{ name: "D Generation" }, { name: "Howie Pyro", note: "bass, cover and booklet idea" }],
    since: [],
    sources: ["The album's own sleeve and credits (Discogs)", "Our Library publications (no reviews or mentions yet)"],
  },
  "danzig-live-on-the-black-hand-side": {
    intro: "Danzig's live double album from 2001: shows from 1992 and 1994, and the 2000 tour with Howie Pyro on bass.",
    reviews: [],
    facts: [
      { label: "Out", value: "2001" },
      { label: "Label", value: "Restless Records / Evilive" },
      { label: "Format", value: "Double CD, live" },
      { label: "Recorded", value: "Irvine Meadows 1992, Seattle Center Arena 1994, and the Satan's Child tour of 2000 (LA, New England, San Francisco)" },
    ],
    inItLabel: "On it",
    inIt: [{ name: "Howie Pyro", note: "bass" }],
    since: [],
    sources: ["The album's own sleeve and credits (Discogs)", "Our Library publications (no reviews or mentions yet)"],
  },
  "danzig-777-i-luciferi": {
    intro: "Danzig's seventh studio album, 2002, with Howie Pyro on bass: thirteen songs on Spitfire Records.",
    reviews: [],
    facts: [
      { label: "Out", value: "2002" },
      { label: "Label", value: "Spitfire Records / Evilive" },
      { label: "Format", value: "CD album" },
      { label: "Songs", value: "Unendlich, Black Mass, Wicked Pussycat, God of Light, Liberskull, Dead Inside, Kiss the Skull, I Luciferi, Naked Witch, Angel Blake, The Coldest Sun, Halo Goddess Bone, Without Light, I Am" },
    ],
    inItLabel: "On it",
    inIt: [{ name: "Howie Pyro", note: "bass" }],
    since: [],
    sources: ["The album's own sleeve and credits (Discogs)", "Our Library publications (no reviews or mentions yet)"],
  },
  nations: {
    intro:
      "Chi Chi Valenti's first big piece of writing, in DETAILS, October 1988: four tribes of the New York night that hung together like families. She called them nations.",
    reviews: [],
    facts: [
      { label: "In", value: "DETAILS, Vol. 7 No. 5, October 1988" },
      { label: "Written by", value: "Chi Chi Valenti" },
      { label: "Photographs", value: "Timothy Greenfield-Sanders" },
      { label: "The four nations", value: "The House of Xtravaganza, the House of Field (Patricia Field's), the Haringtons (Keith Haring and his crew) and the Pyramid" },
      { label: "On the cover", value: "Tina L'Hotsky, photographed by William Coupon: 'Fashionation - Mudd Club 1978, Club Houses 1988'" },
      { label: "Also in the issue", value: "William Coupon's Mudd Club at ten, and Stephen Saban's column with Patrick McMullan's pictures" },
    ],
    inIt: [
      { name: "House of Xtravaganza" },
      { name: "Patricia Field", note: "the House of Field" },
      { name: "Keith Haring", note: "the Haringtons" },
      { name: "Pyramid Club" },
      { name: "Tina L'Hotsky", note: "on the cover" },
    ],
    since: [
      { when: "On the show", what: "Chi Chi says she picked the House of Xtravaganza because they had the strongest family feel - and that the piece inspired the Love Ball, and Malcolm McLaren used its ending.", source: "S06E03", episode: "s06e03", time: "00:34:08" },
      { when: "On the show", what: "Researching it at the balls, she kept running into the Paris Is Burning shoot, Jennie Livingston, and Donald Suggs writing Venus Envy for the Village Voice.", source: "S06E03", episode: "s06e03", time: "00:35:10" },
    ],
    sources: ["Gallery 98's copy of DETAILS, October 1988", "S06E03 AFTERPARTY references", "Our Library publications"],
  },
  "the-death-of-downtown": {
    search: "Musto's 1987 Village Voice cover story on the scene after Warhol died.",
    intro:
      "Michael Musto's cover story in the Village Voice, written after Andy Warhol died in February 1987: with the scene's centrepiece gone, the clubs and the excitement were dying.",
    reviews: [],
    facts: [
      { label: "In", value: "The Village Voice, 1987, as the cover story (the exact issue isn't online)" },
      { label: "Written by", value: "Michael Musto" },
      { label: "After", value: "Andy Warhol's death, 22 February 1987" },
      { label: "It said", value: "Yuppies and the bridge-and-tunnel crowd were taking over, the press was drying up, and the VIP-room moment at Area was past" },
      { label: "It ended", value: "Nothing's ever really over: something would come back to kick everyone in the pants - maybe a revolution" },
      { label: "Before it", value: "Musto's book Downtown (Vintage, 1986)" },
    ],
    inItLabel: "About",
    inIt: [{ name: "Andy Warhol" }, { name: "Area" }, { name: "Michael Musto", note: "wrote it" }],
    since: [
      { when: "On the show", what: "James asks Musto to take us through the Death of Downtown.", source: "S01E02", episode: "s01e02", time: "00:30:06" },
      { when: "On the show", what: "James to Eric Goode: Warhol's death brought about the death of downtown, and everyone went to their separate corners.", source: "S03E06", episode: "s03e06", time: "00:34:11" },
      { when: "On the show", what: "James: Michael Alig and the club kids came in to fill the vacuum.", source: "S06E01", episode: "s06e01", time: "00:29:58" },
    ],
    sources: ["Night Fever S01E02, S03E06 and S06E01", "Our Library publications"],
  },
  // S05E09 Screamin' Rachael Cain (27 Nov 2026)
  "z-factor-and-jesse-saunders-fantasy": {
    intro: "The Chicago record credited as the first house song, made by Z-Factor and Jesse Saunders with Screamin' Rachael singing.",
    facts: [
      { label: "Out", value: "1984" },
      { label: "By", value: "Z-Factor & Jesse Saunders" },
      { label: "Sung by", value: "Screamin' Rachael Cain" },
      { label: "Label", value: "Mitchbal Records" },
    ],
    inIt: [{ name: "Screamin' Rachael Cain", note: "Sings it" }, { name: "Jesse Saunders" }, { name: "Vince Lawrence" }],
    since: [
      { when: "On the show", what: "James introduces it as credited as the first house music song ever.", source: "S05E09", episode: "s05e09", time: "00:00:53" },
      { when: "On the show", what: "Rachael says her manager sent her to sing it and she didn't even like it at first - years later she saw how important it was.", source: "S05E09", episode: "s05e09", time: "00:16:15" },
    ],
    sources: ["The record's own label credits (MusicBrainz)", "S05E09 AFTERPARTY references", "Our Library publications (no reviews or mentions yet)"],
  },
  "screamin-rachael-give-me-my-freedom": {
    intro: "Screamin' Rachael's song about the Club Kid rumours after Angel Melendez went missing, with a backward loop asking 'Michael, where's Angel?'.",
    facts: [
      { label: "Sung by", value: "Screamin' Rachael Cain" },
      { label: "Also known as", value: "Murder in Clubland" },
    ],
    inIt: [{ name: "Screamin' Rachael Cain", note: "Sings it" }],
    since: [
      { when: "On the show", what: "James and Fenton remember it from Party Monster - 'Michael, where's Angel?'", source: "S05E09", episode: "s05e09", time: "00:01:28" },
      { when: "On the show", what: "Rachael says she debuted it at the Honey Pot, and that Michael asked her that night whether the song said he had killed Angel.", source: "S05E09", episode: "s05e09", time: "00:42:02" },
    ],
    sources: ["Screamin' Rachael's Wikipedia page", "S05E09 AFTERPARTY references", "Our Library publications (no reviews or mentions yet)"],
  },
  "screamin-rachael-fun-with-bad-boys": {
    intro: "Screamin' Rachael's dance record of the late 1980s.",
    facts: [
      { label: "Out", value: "1987" },
      { label: "Sung by", value: "Screamin' Rachael Cain" },
    ],
    inIt: [{ name: "Screamin' Rachael Cain", note: "Sings it" }],
    since: [
      { when: "On the show", what: "Rachael says it was so big in the Building days that many people thought she was a drag queen.", source: "S05E09", episode: "s05e09", time: "00:24:27" },
    ],
    sources: ["S05E09 AFTERPARTY references", "Our Library publications (no reviews or mentions yet)"],
  },
  "screamin-rachael-the-real-thing": {
    intro: "A Screamin' Rachael song whose music video was shot at the World.",
    facts: [{ label: "Sung by", value: "Screamin' Rachael Cain" }],
    inIt: [{ name: "Screamin' Rachael Cain", note: "Sings it" }],
    since: [
      { when: "On the show", what: "Rachael says she shot the music video at the World, the club she loved.", source: "S05E09", episode: "s05e09", time: "00:21:38" },
    ],
    sources: ["S05E09 AFTERPARTY references", "Our Library publications (no reviews or mentions yet)"],
  },
  "world-captured-by-stephan-lupino": {
    intro: "Stephan Lupino's photo book of the World, the club at 254 East 2nd Street, in black and white and colour.",
    facts: [
      { label: "Out", value: "1988" },
      { label: "Photographs by", value: "Stephan Lupino" },
      { label: "Published by", value: "Graphics-Photos-Art" },
      { label: "Format", value: "Softcover, 21 x 29.5 cm" },
    ],
    inIt: [],
    since: [
      { when: "On the show", what: "James says Lupino's book about the World is all girls he talked into taking their tops off; Rachael didn't pose, but he did photograph her.", source: "S05E09", episode: "s05e09", time: "00:23:12" },
    ],
    sources: ["The book's own cover and listing (Open Library, a bookseller's listing)", "S05E09 AFTERPARTY references", "Our Library publications (no reviews or mentions yet)"],
  },
  "creative-vandal": {
    intro:
      "An hour-long documentary about Nick Egan: from a working-class art-school punk making T-shirts for the Ramones to the sleeves for The Clash, Bow Wow Wow, INXS and Duran Duran, and the music videos that followed.",
    film: { id: "ysToqInTSQ8", title: "Creative Vandal - full documentary", channel: "DOGMA85" },
    // No reviews yet in the publications on our Library shelves (searched 23 Nov 2026).
    reviews: [],
    facts: [
      { label: "Out", value: "14 September 2024, free on YouTube" },
      { label: "Length", value: "1 hour 1 minute" },
      { label: "Directed and edited by", value: "Peter Pahor" },
      { label: "Made by", value: "DOGMA85, a London channel of films about artists" },
      { label: "Cinematography", value: "Ava Egan and Angel Andres Martinez" },
      { label: "Music", value: "Chris Campanaro" },
    ],
    inIt: [
      { name: "Nick Egan" },
      { name: "Siobhan Fahey", note: "Bananarama" },
      { name: "Leigh Gorman", note: "Bow Wow Wow" },
      { name: "Michael Holman", note: "filmmaker, there when hip-hop was born" },
      { name: "Sean Dickson", note: "The Soup Dragons" },
      { name: "John Taylor", note: "Duran Duran" },
      { name: "Allison Iraheta", note: "American Idol" },
      { name: "Nate Merchant" },
      { name: "Frank Carlos" },
      { name: "Ann Haugen" },
    ],
    chapters: [
      { at: "00:22", title: "Intro" },
      { at: "02:37", title: "Siobhan Fahey" },
      { at: "03:49", title: "I did not know you could have a career in art" },
      { at: "05:37", title: "The Sex Pistols at the 100 Club", card: "Sex Pistols" },
      { at: "06:00", title: "First cover: The Clash, (White Man) In Hammersmith Palais", card: "White Man in Hammersmith Palais" },
      { at: "08:33", title: "The attitude I grew up with" },
      { at: "08:45", title: "Dexys Midnight Runners, Searching for the Young Soul Rebels", card: "Searching for the Young Soul Rebels" },
      { at: "09:30", title: "Bow Wow Wow, See Jungle! See Jungle!", card: "See Jungle! See Jungle! Go Join Your Gang Yeah, City All Over! Go Ape Crazy!" },
      { at: "10:37", title: "Leigh Gorman" },
      { at: "12:04", title: "At the National Portrait Gallery" },
      { at: "12:47", title: "New York was the greatest city in the world" },
      { at: "13:14", title: "Michael Holman and the birth of hip-hop in New York", card: "Michael Holman" },
      { at: "14:10", title: "Malcolm McLaren and the Duck Rock cover", card: "Duck Rock" },
      { at: "19:16", title: "INXS, the Kick album cover", card: "Kick" },
      { at: "24:08", title: "Becoming a music video director" },
      { at: "24:40", title: "Iggy Pop, Real Wild Child", card: "Real Wild Child" },
      { at: "25:34", title: "Sean Dickson of The Soup Dragons, Divine Thing", card: "Divine Thing (probably)" },
      { at: "28:29", title: "Kylie Minogue, Step Back in Time", card: "Kylie Minogue" },
      { at: "31:10", title: "Sonic Youth, Youth Against Fascism", card: "Sonic Youth" },
      { at: "32:20", title: "John Taylor", card: "John Taylor" },
      { at: "33:27", title: "Duran Duran and the Wedding Album cover", card: "The Wedding Album" },
      { at: "36:07", title: "Duran Duran, Ordinary World", card: "Ordinary World" },
      { at: "37:35", title: "The Ordinary World location: the Huntington gardens" },
      { at: "42:32", title: "Allison Iraheta from American Idol" },
      { at: "43:53", title: "Nate Merchant" },
      { at: "44:24", title: "Control spontaneity" },
      { at: "45:21", title: "Alanis Morissette, You Oughta Know", card: "You Oughta Know" },
      { at: "47:17", title: "Duran Duran, Pressure Off" },
      { at: "50:14", title: "Painting" },
      { at: "52:11", title: "I like imperfection" },
      { at: "56:00", title: "In the office" },
      { at: "57:31", title: "Ann Haugen" },
      { at: "58:05", title: "Being creative is a psychological hell" },
      { at: "59:21", title: "Outro" },
    ],
    since: [
      { when: "On the show", what: "James introduces Nick with it: just out, free to watch on YouTube.", source: "S05E04", episode: "s05e04", time: "00:00:49" },
      { when: "On the show", what: "James says it won best feature music film or documentary at the California Music Video Awards.", source: "S05E04", episode: "s05e04", time: "00:01:09" },
    ],
    sources: ["The film's own credits and chapters", "S05E04 AFTERPARTY references", "Our Library publications (no reviews or mentions yet)"],
  },
  // S05E02 Jodie Harsh (24 Nov 2026): her memoir. (Her single My House has no card - not said on the show - so only its sleeve.)
  "you-had-to-be-there": {
    intro:
      "Jodie Harsh's memoir of a decade in 2000s London nightlife, one club to a chapter, from sneaking into G-A-Y at 15 to running her own nights.",
    reviews: [],
    facts: [
      { label: "Out", value: "25 September 2025" },
      { label: "Written by", value: "Jodie Harsh" },
      { label: "Published by", value: "Faber & Faber" },
      { label: "On the cover", value: "An odyssey through noughties London... one night at a time" },
      { label: "ISBN", value: "9780571392414" },
    ],
    inIt: [],
    since: [
      { when: "On the show", what: "Jodie gives the date it comes out: 25 September.", source: "S05E02", episode: "s05e02", time: "00:02:24" },
      { when: "On the show", what: "Each chapter is a club she was going to, roughly a year each.", source: "S05E02", episode: "s05e02", time: "00:22:06" },
      { when: "On the show", what: "A literary agent wrote to her out of the blue; Jodie wrote a first chapter herself.", source: "S05E02", episode: "s05e02", time: "00:51:32" },
      { when: "On the show", what: "The proposal went to an eight-way auction between publishers.", source: "S05E02", episode: "s05e02", time: "00:53:04" },
    ],
    sources: ["The book's own cover and listing", "S05E02 AFTERPARTY references", "Our Library publications (no reviews or mentions yet)"],
  },
  // S05E05 Brad Gooch (25 Nov 2026): his books, facts from their covers and listings, notes from the episode.
  "radiant": {
    intro:
      "Brad Gooch's biography of Keith Haring, from his childhood in Kutztown and art school in New York to the subway drawings, the Pop Shop, ACT UP and his last murals.",
    reviews: [],
    facts: [
      { label: "Out", value: "2024" },
      { label: "Full title", value: "Radiant: The Life and Line of Keith Haring" },
      { label: "Written by", value: "Brad Gooch" },
      { label: "Published by", value: "Harper" },
      { label: "ISBN", value: "9780062698285" },
    ],
    inIt: [],
    since: [
      { when: "On the show", what: "James introduces it as Brad's latest book - which makes the episode a tribute to Keith.", source: "S05E05", episode: "s05e05", time: "00:01:06" },
      { when: "On the show", what: "The first third of the book is Keith growing up in Kutztown, as James puts it.", source: "S05E05", episode: "s05e05", time: "00:24:59" },
      { when: "On the show", what: "James begs everyone to go out and get a copy.", source: "S05E05", episode: "s05e05", time: "01:19:36" },
    ],
    sources: ["The book's own cover and listing", "S05E05 AFTERPARTY references", "Our Library publications (no reviews or mentions yet)"],
  },
  "smash-cut": {
    intro:
      "Brad Gooch's memoir of his life with the filmmaker Howard Brookner and of downtown New York in the 70s and 80s.",
    reviews: [],
    facts: [
      { label: "Out", value: "2015" },
      { label: "Full title", value: "Smash Cut: A Memoir of Howard & Art & the '70s & the '80s" },
      { label: "Written by", value: "Brad Gooch" },
      { label: "Published by", value: "Harper" },
      { label: "ISBN", value: "9780062354969" },
    ],
    inIt: [],
    since: [
      { when: "On the show", what: "Brad says one of Mapplethorpe's test shots of him, with a little scarf around his neck, is in the book.", source: "S05E05", episode: "s05e05", time: "00:16:54" },
    ],
    sources: ["The book's own cover and listing", "S05E05 AFTERPARTY references", "Our Library publications (no reviews or mentions yet)"],
  },
  "city-poet": {
    intro:
      "The first biography of the New York School poet Frank O'Hara: from Harvard to his curator's job at the Museum of Modern Art, the painters he loved, and his death at 40 on Fire Island in 1966.",
    reviews: [],
    facts: [
      { label: "Out", value: "1993" },
      { label: "Full title", value: "City Poet: The Life and Times of Frank O'Hara" },
      { label: "Written by", value: "Brad Gooch" },
      { label: "Published by", value: "Knopf" },
      { label: "ISBN", value: "9780394571188" },
    ],
    inIt: [],
    since: [
      { when: "On the show", what: "James names it in his introduction (he says John O'Hara).", source: "S05E05", episode: "s05e05", time: "00:00:48" },
      { when: "On the show", what: "Brad says he was more drawn to Frank O'Hara and the New York School poets than to the Burroughs crowd.", source: "S05E05", episode: "s05e05", time: "00:22:47" },
    ],
    sources: ["The book's own cover and listing", "Kirkus Reviews (June 1993)", "S05E05 AFTERPARTY references", "Our Library publications (no reviews or mentions yet)"],
  },
  "flannery": {
    intro:
      "Brad Gooch's biography of the Southern writer Flannery O'Connor.",
    reviews: [],
    facts: [
      { label: "Out", value: "2009" },
      { label: "Full title", value: "Flannery: A Life of Flannery O'Connor" },
      { label: "Written by", value: "Brad Gooch" },
      { label: "Published by", value: "Little, Brown and Company" },
      { label: "ISBN", value: "9780316000666" },
    ],
    inIt: [],
    since: [
      { when: "On the show", what: "James names it in his introduction, among Brad's award-winning biographies.", source: "S05E05", episode: "s05e05", time: "00:00:49" },
    ],
    sources: ["The book's own cover and listing", "S05E05 AFTERPARTY references", "Our Library publications (no reviews or mentions yet)"],
  },
  "rumi-s-secret": {
    intro:
      "Brad Gooch's biography of the 13th-century Persian poet and mystic Rumi.",
    reviews: [],
    facts: [
      { label: "Out", value: "2017" },
      { label: "Full title", value: "Rumi's Secret: The Life of the Sufi Poet of Love" },
      { label: "Written by", value: "Brad Gooch" },
      { label: "Published by", value: "Harper" },
      { label: "ISBN", value: "9780061999147" },
    ],
    inIt: [],
    since: [
      { when: "On the show", what: "James names it in his introduction - Fenton says the line sounds like a Jeopardy question.", source: "S05E05", episode: "s05e05", time: "00:00:56" },
    ],
    sources: ["The book's own cover and listing", "S05E05 AFTERPARTY references", "Our Library publications (no reviews or mentions yet)"],
  },
  "jailbait-and-other-stories": {
    intro:
      "Brad Gooch's first book of short stories, published by a small gay press, with a cover photograph by Robert Mapplethorpe.",
    reviews: [],
    facts: [
      { label: "Out", value: "1984" },
      { label: "Written by", value: "Brad Gooch" },
      { label: "Published by", value: "SeaHorse Press" },
      { label: "Cover photograph", value: "Robert Mapplethorpe" },
      { label: "ISBN", value: "9780933322172" },
    ],
    inIt: [],
    since: [
      { when: "On the show", what: "Brad met Mapplethorpe the first week the Mineshaft opened; he went on to do the cover of this book.", source: "S05E05", episode: "s05e05", time: "00:10:20" },
      { when: "On the show", what: "Brad asked Robert to photograph his brother Edward for the cover.", source: "S05E05", episode: "s05e05", time: "00:18:28" },
    ],
    sources: ["The book's own cover and listing", "S05E05 AFTERPARTY references", "Our Library publications (no reviews or mentions yet)"],
  },
  "scary-kisses": {
    intro:
      "Brad Gooch's novel about the world of male modelling.",
    reviews: [],
    facts: [
      { label: "Out", value: "1988" },
      { label: "Written by", value: "Brad Gooch" },
      { label: "Published by", value: "G. P. Putnam's Sons" },
      { label: "ISBN", value: "9780330307512" },
    ],
    inIt: [],
    since: [
      { when: "On the show", what: "Brad says he wrote the novel out of his modelling years.", source: "S05E05", episode: "s05e05", time: "00:03:55" },
      { when: "On the show", what: "It was partly about the casualties of a rough industry, Brad says.", source: "S05E05", episode: "s05e05", time: "00:07:20" },
    ],
    sources: ["The book's own cover and listing", "S05E05 AFTERPARTY references", "Our Library publications (no reviews or mentions yet)"],
  },
  "golden-age-of-promiscuity": {
    intro:
      "Brad Gooch's novel of gay downtown New York in the years before AIDS.",
    reviews: [],
    facts: [
      { label: "Out", value: "1996" },
      { label: "Written by", value: "Brad Gooch" },
      { label: "Published by", value: "Knopf" },
    ],
    inIt: [],
    since: [
      { when: "On the show", what: "James names it in his introduction.", source: "S05E05", episode: "s05e05", time: "00:00:43" },
    ],
    sources: ["The book's own cover and listing", "S05E05 AFTERPARTY references", "Our Library publications (no reviews or mentions yet)"],
  },

  // ---------- Dean Johnson's work (Lisa, 27 Nov 2026: "dean's work needs cover designs and each item needs a page") ----------
  // Facts: the records' own sleeves and labels (Discogs, MusicBrainz), the Velvet Mafia's own site and CD Baby page, the
  // film credits (TMDB, IMDb), the Dean Johnson Papers at NYU's Fales Library, and the flyers his sister Beth keeps.
  weenies: {
    intro:
      "Dean Johnson's band. He wrote the songs and sang them, often about the people in the room. They played the Pyramid, Area, Danceteria, the Cat Club, the Limelight and Wigstock, and were the house band at his Rock 'n' Roll Fag Bar at the World.",
    reviews: [],
    facts: [
      { label: "Records", value: "'Chicken' / 'F*ck You' (Radical Records, 1987), 'F*ck You' on CD (Great Jones, 1988), 'Conventions' (Great Jones, 1988)" },
      { label: "Produced by", value: "Keith Masco" },
      { label: "Songs only on film", value: "'Bourgeois Boys', 'Andy Warhol', 'Teri Toye', 'Attitude' and 'Do the Drag' - never put out on a record" },
      { label: "Last show", value: "A reunion set at Rock 'n' Roll Fag Bar 2008, the memorial concert for Dean, 30 May 2008" },
    ],
    inItLabel: "In the band (on the 1987 record)",
    inIt: [
      { name: "Dean Johnson", note: "lead vocals, songs" },
      { name: "Eunice Holland", note: "bass, vocals" },
      { name: "Rocko Mezias", note: "drums" },
      { name: "Luthur", note: "guitar" },
      { name: "Al Ludgate", note: "horns" },
      { name: "Stephen Amico", note: "keyboards, vocals" },
      { name: "Perry Masco", note: "mandolin, vocals" },
      { name: "Lloyd Goldberg", note: "sax" },
    ],
    since: [
      { when: "On the show", what: "Musto asked Dean for a song about him, like the ones he sang about Teri Toye and Dianne Brill.", source: "S01E02", episode: "s01e02", time: "00:12:51" },
      { when: "On the show", what: "James remembers Dean Johnson and the Weenies when they first started at the Pyramid.", source: "S04E07", episode: "s04e07", time: "00:36:23" },
    ],
    sources: ["The records' own sleeves and labels (Discogs, MusicBrainz)", "Nelson Sullivan's video archive", "The 2008 memorial concert page", "S01E02 and S04E07 AFTERPARTY references", "Our Library publications (no reviews or mentions yet)"],
  },
  "dean-and-the-weenies-chicken": {
    intro:
      "Dean and the Weenies' first record: a 12-inch single with 'Chicken' on one side and 'F*ck You' on the other. The sleeve dedicates it to Tipper Gore and the PMRC, the parents' group that wanted warning stickers on records.",
    reviews: [],
    facts: [
      { label: "Out", value: "1987" },
      { label: "Label", value: "Radical Records (RAD 12)" },
      { label: "Format", value: "12-inch vinyl single, US" },
      { label: "Side A", value: "'Chicken' (3:00)" },
      { label: "Side B", value: "'F*ck You' (3:45)" },
      { label: "Written by", value: "Dean Johnson" },
      { label: "Produced by", value: "Keith Masco" },
      { label: "Engineer", value: "Fred Tenny" },
    ],
    inItLabel: "On it",
    inIt: [{ name: "The Weenies" }, { name: "Dean Johnson" }],
    since: [],
    sources: ["The record's own sleeve and label (Discogs)", "Our Library publications (no reviews or mentions yet)"],
  },
  "dean-and-the-weenies-f-ck-you": {
    intro:
      "Dean's best-known song. Dean and the Weenies sing it in the film Mondo New York, and Great Jones, a label of Island Records, put it out on CD from the soundtrack.",
    reviews: [],
    facts: [
      { label: "Out", value: "1988" },
      { label: "Label", value: "Great Jones (CCD 600)" },
      { label: "Format", value: "CD single in a gatefold card sleeve, US" },
      { label: "Length", value: "3:48" },
      { label: "Words and music", value: "Dean Johnson" },
      { label: "Produced by", value: "Keith Masco" },
      { label: "Also on", value: "The Mondo New York soundtrack (1988), This Is Offensive (1994) and Blacklips Bar: Androgyns and Deviants (2023); first out as the B-side of 'Chicken' (1987)" },
    ],
    inItLabel: "On it",
    inIt: [{ name: "The Weenies" }, { name: "Dean Johnson" }, { name: "Mondo New York" }],
    since: [],
    sources: ["The record's own sleeve and label (Discogs)", "Our Library publications (no reviews or mentions yet)"],
  },
  "dean-and-the-weenies-conventions": {
    intro: "A 12-inch dance single by Dean and the Weenies, with four mixes of 'Conventions'.",
    reviews: [],
    facts: [
      { label: "Out", value: "1988" },
      { label: "Label", value: "Great Jones (GJ-600)" },
      { label: "Format", value: "12-inch vinyl, 45 rpm" },
      { label: "Side A", value: "The Unconventional Mix, The Unconventional Radio Mix" },
      { label: "Side B", value: "Radio Mix, Bonus Beats" },
    ],
    inItLabel: "On it",
    inIt: [{ name: "The Weenies" }, { name: "Dean Johnson" }],
    since: [],
    sources: ["The record's own label (Discogs)", "Our Library publications (no reviews or mentions yet)"],
  },
  "velvet-mafia": {
    intro:
      "Dean Johnson's glam rock band, from the late 1990s until he died in 2007. On the cover of their CD Cheap But Not Free the band stands in a police line-up, with a Catholic schoolgirl on bass and a sax-playing nun.",
    reviews: [],
    facts: [
      { label: "Years", value: "About 1997 to 2007" },
      { label: "Records", value: "We Know Where You Live (1998), Cheap But Not Free (2004)" },
      { label: "Style", value: "Glam rock and power pop" },
      { label: "On film", value: "Freaks, Glam Gods and Rock Stars (2001)" },
    ],
    inItLabel: "In the band",
    inIt: [{ name: "Dean Johnson", note: "vocals, songs" }, { name: "Susanne Hassenstein" }],
    since: [],
    sources: ["The Velvet Mafia's own website and press list", "Our Library publications (no reviews or mentions yet)"],
  },
  "velvet-mafia-we-know-where-you-live": {
    intro: "The Velvet Mafia's first CD. Next Magazine reviewed it in 1998. No picture of it and no track list have turned up yet.",
    reviews: [],
    facts: [
      { label: "Out", value: "1998" },
      { label: "Format", value: "CD" },
    ],
    inItLabel: "On it",
    inIt: [{ name: "The Velvet Mafia" }, { name: "Dean Johnson" }],
    since: [],
    sources: ["The Velvet Mafia's own press list", "Our Library publications (no reviews or mentions yet)"],
  },
  "velvet-mafia-cheap-but-not-free": {
    intro:
      "The Velvet Mafia's second CD: ten glam rock songs. Song 7, 'The Big Johnson', later gave the documentary about Dean its title.",
    reviews: [],
    facts: [
      { label: "Out", value: "2004" },
      { label: "Label", value: "Hassenstein Music (the band's own)" },
      { label: "Format", value: "CD" },
      { label: "Songs", value: "The Girl From Planet Muff, Dharmageddon (Celebrity), The Pretty One, Coco Chanel, Testosterone, Make A Mess, The Big Johnson, Foot/Stool, Air Kisses For The Masses, This Stud's For You" },
    ],
    inItLabel: "On it",
    inIt: [{ name: "The Velvet Mafia" }, { name: "Dean Johnson" }],
    since: [],
    sources: ["The CD's own listing (CD Baby)", "The Velvet Mafia's own website", "Our Library publications (no reviews or mentions yet)"],
  },
  "freaks-glam-gods-and-rock-stars": {
    intro:
      "John T. Ryan's concert documentary of New York's underground drag, punk and performance scene. Dean Johnson and the Velvet Mafia are in it.",
    reviews: [],
    facts: [
      { label: "Out", value: "2001" },
      { label: "Length", value: "1 hour 26 minutes" },
      { label: "Directed by", value: "John T. Ryan" },
    ],
    inIt: [{ name: "Dean Johnson" }, { name: "The Velvet Mafia" }, { name: "Kevin Aviance" }, { name: "Donovan Leitch" }, { name: "Jason Nesmith" }],
    since: [],
    sources: ["The film's credits (IMDb, TCM)", "The Dean Johnson Papers, NYU Fales Library", "Our Library publications (no reviews or mentions yet)"],
  },
  // Lisa, 28 Nov 2026 (Alexander McQueen's Library box). Facts: Wikipedia "McQueen (film)" and TMDB, read 28 Nov 2026.
  "mcqueen-2018-film": {
    intro:
      "Ian Bonhôte and Peter Ettedgui's documentary about Alexander McQueen, from the East London boy who learnt tailoring on Savile Row to the head of Givenchy and his own house, told through his shows, his own tapes and the people around him.",
    reviews: [],
    facts: [
      { label: "First shown", value: "Tribeca Film Festival, 22 April 2018" },
      { label: "Directed by", value: "Ian Bonhôte" },
      { label: "Written and co-directed by", value: "Peter Ettedgui" },
      { label: "Made by", value: "Misfits Entertainment and Salon Pictures" },
      { label: "Music", value: "Michael Nyman" },
      { label: "Length", value: "1 hour 51 minutes" },
    ],
    inIt: [
      { name: "Alexander McQueen" },
      { name: "Joseph Bennett" },
      { name: "Magdalena Frackowiak" },
      { name: "Jodie Kidd" },
      { name: "Kate Moss" },
      { name: "Bernard Arnault" },
    ],
    since: [],
    sources: ["Wikipedia: McQueen (film)", "The film's credits (TMDB)", "Our Library publications (no reviews or mentions yet)"],
  },
  // Lahoma's film (living people baseline rule 6, Lisa 5 Dec 2026: "if page doesn't exist for the item, create one and use
  // the item's baseline"). Facts: the film's own YouTube description (misterrichardson) and Nelson Sullivan's tapes.
  "police-lady": {
    intro:
      "Wayne Hollowell's camp cop film: Lahoma van Zandt is Police Detective Popper Anderson, out to find the Singing Peek Sisters, kidnapped by the Manson gang - with RuPaul as Gypsy Sanchez.",
    film: { id: "QX03FQk3PMk", title: "Lahoma & RuPaul starring in \"Police Lady\" - the whole film", channel: "misterrichardson" },
    reviews: [],
    facts: [
      { label: "Directed by", value: "Wayne Hollowell" },
      { label: "Length", value: "30 minutes" },
      { label: "Sequel", value: "Police Lady 2" },
    ],
    inIt: [
      { name: "Lahoma van Zandt (John Witherspoon)", note: "Police Detective Popper Anderson" },
      { name: "RuPaul", note: "Gypsy Sanchez" },
    ],
    since: [],
    sources: ["The film's own YouTube description (misterrichardson)", "Our Library publications (no reviews or mentions yet)"],
  },
  "big-johnson": {
    intro:
      "Lola Rocknrolla's documentary about the wild life and mysterious death of Dean Johnson, named after a Velvet Mafia song. Dean's sister Beth is one of its producers.",
    reviews: [],
    facts: [
      { label: "First shown", value: "Slamdance Film Festival, 20 February 2025" },
      { label: "In cinemas", value: "Quad Cinema, New York, January 2026" },
      { label: "Online", value: "27 February 2026" },
      { label: "Written and directed by", value: "Lola Rocknrolla" },
      { label: "Made by", value: "Funtown Pictures" },
      { label: "Length", value: "1 hour 35 minutes" },
    ],
    inIt: [
      { name: "Dean Johnson" },
      { name: "Beth Johnson", note: "Dean's sister" },
      { name: "Lady Bunny" },
      { name: "Taylor Mac" },
      { name: "Kevin Aviance" },
      { name: "Jackie Beat" },
      { name: "Sherry Vine" },
      { name: "Michael Musto" },
      { name: "Penny Arcade" },
      { name: "Miss Guy" },
      { name: "World Famous *BOB*" },
    ],
    since: [
      { when: "On the show", what: "James had just seen the Dean Johnson documentary, and talked about it with Fenton on their radio show.", source: "S06E07", episode: "s06e07", time: "00:21:00" },
    ],
    sources: ["The film's credits (TMDB)", "Slamdance and the Quad Cinema", "S06E07 AFTERPARTY references", "Our Library publications (no reviews or mentions yet)"],
  },
  "rock-n-roll-fag-bar": {
    intro:
      "Dean Johnson's Tuesday night at the World on East 2nd Street, from 1987: gay rock and roll, go-go boys, and Dean and the Weenies on stage. Dean made it, promoted it and hosted it.",
    reviews: [],
    facts: [
      { label: "Started", value: "1987" },
      { label: "Where", value: "The World, 254 East 2nd Street - Tuesdays" },
      { label: "House band", value: "Dean and the Weenies" },
      { label: "Came back", value: "At Coney Island High in the 1990s, and as Rock 'n' Roll Fag Bar 2008, the memorial concert for Dean at Don Hill's on 30 May 2008" },
      { label: "The 2008 concert", value: "Made by Beth Johnson with Chi Chi Valenti, Joe Birdsong and Hattie Hathaway. Bebe Buell, Joey Arias, Kevin Aviance, Miss Guy, Justin Bond and World Famous *BOB* performed, and it raised $3,300 for Sylvia's Place" },
    ],
    inItLabel: "Who ran it",
    inIt: [{ name: "Dean Johnson" }, { name: "The Weenies", note: "the house band" }],
    since: [],
    sources: ["The night's own flyers (Beth Johnson's Dean Johnson fan page)", "OutWeek, 19 November 1989", "The 2008 memorial concert page", "Our Library publications (no reviews or mentions yet)"],
  },
  homocorps: {
    intro:
      "Dean Johnson's monthly showcase of gay, lesbian and trans rock bands at CBGB, which he produced and hosted from the late 1990s until about 2006.",
    reviews: [],
    facts: [
      { label: "Where", value: "CBGB, 315 Bowery" },
      { label: "When", value: "Monthly, late 1990s to about 2006" },
      { label: "Made and hosted by", value: "Dean Johnson" },
      { label: "Posters", value: "Three are kept in the Dean Johnson Papers at NYU's Fales Library" },
    ],
    inItLabel: "On stage",
    inIt: [
      { name: "Dean Johnson" },
      { name: "Rufus Wainwright", note: "in the first cast photo" },
      { name: "Michael Cavadias" },
      { name: "Jesse Adams" },
      { name: "Paxton" },
      { name: "Lisa Jackson" },
      { name: "Frederick Ford" },
      { name: "Formika" },
      { name: "Jonny McGovern" },
      { name: "Laura Branigan" },
    ],
    since: [],
    sources: ["The Dean Johnson Papers, NYU Fales Library", "The Velvet Mafia's own press list", "Our Library publications (no reviews or mentions yet)"],
  },
  // Living people baseline, run 7 Dec 2026: work on DJ Keoki's and Jean Paul Gaultier's pages that had no page of its own
  // (rule 6). Facts from Wikipedia (Keoki's discography; Gaultier's film costumes) - labels and track lists once the sleeves
  // are checked.
  "dj-keoki-all-mixed-up": {
    intro: "DJ Keoki's 1995 mix album: the Club Kids' superstar DJ, out of the Limelight booth and onto a CD.",
    reviews: [],
    facts: [
      { label: "Out", value: "1995" },
      { label: "Format", value: "Mix album" },
    ],
    inItLabel: "Mixed by",
    inIt: [{ name: "DJ Keoki" }],
    since: [],
    sources: ["Wikipedia: DJ Keoki (discography)", "Our Library publications (no reviews or mentions yet)"],
  },
  "dj-keoki-ego-trip": {
    intro: "DJ Keoki's 1997 album of his own tracks, two years after his first mix CD. A remix album, Altered Ego Trip, followed in 1998.",
    reviews: [],
    facts: [
      { label: "Out", value: "1997" },
      { label: "Format", value: "Album" },
      { label: "Remixed", value: "Altered Ego Trip (1998)" },
    ],
    inItLabel: "By",
    inIt: [{ name: "DJ Keoki" }],
    since: [],
    sources: ["Wikipedia: DJ Keoki (discography)", "Our Library publications (no reviews or mentions yet)"],
  },
  "dj-keoki-jealousy": {
    intro: "DJ Keoki's 2001 album. A remix album, Misdirected Jealousy, followed in 2002.",
    reviews: [],
    facts: [
      { label: "Out", value: "2001" },
      { label: "Format", value: "Album" },
      { label: "Remixed", value: "Misdirected Jealousy: The Remix Album (2002)" },
    ],
    inItLabel: "By",
    inIt: [{ name: "DJ Keoki" }],
    since: [],
    sources: ["Wikipedia: DJ Keoki (discography)", "Our Library publications (no reviews or mentions yet)"],
  },
  "fifth-element": {
    intro: "Luc Besson's 1997 science-fiction film, set in 23rd-century New York, with Bruce Willis and Milla Jovovich - and every costume designed by Jean Paul Gaultier.",
    reviews: [],
    facts: [
      { label: "Out", value: "1997" },
      { label: "Directed by", value: "Luc Besson" },
      { label: "Costumes", value: "Jean Paul Gaultier" },
    ],
    inIt: [{ name: "Bruce Willis" }, { name: "Milla Jovovich" }, { name: "Gary Oldman" }, { name: "Chris Tucker" }],
    since: [],
    sources: ["Wikipedia: The Fifth Element", "Wikipedia: Jean Paul Gaultier (film costumes)", "Our Library publications (no reviews or mentions yet)"],
  },
  // Living people baseline, run 8 Dec 2026: work on Rosie O'Donnell's and Barbra Streisand's pages that had no page of its
  // own (rule 6). Facts from Wikipedia (The Rosie O'Donnell Show, The View, Taboo (musical), Funny Girl, Live at the Bon Soir).
  "rosie-o-donnell-show": {
    intro: "Rosie O'Donnell's daytime talk show, taped in New York and sold to stations across the country: songs, Broadway casts and celebrity chat, six seasons from 1996 to 2002.",
    reviews: [],
    facts: [
      { label: "On air", value: "1996-2002" },
      { label: "Hosted by", value: "Rosie O'Donnell" },
    ],
    inIt: [{ name: "Rosie O'Donnell", note: "Hosts it" }],
    since: [],
    sources: ["Wikipedia: Rosie O'Donnell", "Wikipedia: The Rosie O'Donnell Show", "Our Library publications (no reviews or mentions yet)"],
  },
  "view": {
    intro: "ABC's daytime talk show of women around one table, started by Barbara Walters in 1997. Rosie O'Donnell moderated it in 2006-07 and came back as a co-host in 2014-15.",
    reviews: [],
    facts: [
      { label: "Since", value: "1997" },
      { label: "Made for", value: "ABC" },
      { label: "Rosie O'Donnell", value: "Moderator 2006-07, co-host 2014-15" },
    ],
    inIt: [{ name: "Barbara Walters", note: "Started it" }, { name: "Rosie O'Donnell", note: "Moderator, then co-host" }],
    since: [],
    sources: ["Wikipedia: Rosie O'Donnell", "Wikipedia: The View (talk show)", "Our Library publications (no reviews or mentions yet)"],
  },
  "taboo-the-musical": {
    intro: "Boy George's musical about Leigh Bowery and the London club Taboo. It opened in London in 2002; Rosie O'Donnell paid for it to come to Broadway, where Boy George played Leigh Bowery himself.",
    reviews: [],
    facts: [
      { label: "London", value: "The Venue, 2002" },
      { label: "Broadway", value: "Plymouth Theatre, 13 Nov 2003 - 8 Feb 2004, 100 shows" },
      { label: "Songs", value: "Boy George, with John Themis, Richie Stevens and Kevan Frost" },
      { label: "Book (Broadway)", value: "Charles Busch" },
      { label: "Produced by", value: "Rosie O'Donnell" },
    ],
    inIt: [
      { name: "Boy George", note: "Wrote the songs; Leigh Bowery on Broadway" },
      { name: "Euan Morton", note: "Boy George" },
      { name: "Rosie O'Donnell", note: "Brought it to Broadway" },
    ],
    since: [],
    sources: ["Wikipedia: Taboo (musical)", "Playbill: Taboo ends Broadway run Feb. 8 after 100 performances", "Our Library publications (no reviews or mentions yet)"],
  },
  // Living people baseline, run 13 Dec 2026 (rule 6: a work without a page gets one on its kind's baseline).
  // Bianca Del Rio's work (Lisa, 13 Dec 2026: "a very good bianca del rio page"), each on its kind's baseline (rule 6).
  "hot-mess-at-xl": {
    intro:
      "Lady Bunny's weekly drag revue at XL, the club on West 42nd Street: a rotating cast of New York queens, with Bianca Del Rio as the MC. Bunny, Bianca's mentor, said she would only do the show if Bianca did it too.",
    film: { id: "iVcrWS7mWds", title: "Hot Mess at XL with Lady Bunny, Bianca Del Rio, Milan and Jiggly Caliente (2012)", channel: "FaceLegend" },
    reviews: [],
    facts: [
      { label: "Where", value: "XL, West 42nd Street" },
      { label: "When", value: "Wednesdays, around 9 pm (2012)" },
      { label: "Hosted by", value: "Lady Bunny" },
    ],
    inIt: [
      { name: "Lady Bunny", note: "Her show" },
      { name: "Bianca Del Rio", note: "The MC" },
    ],
    since: [],
    sources: ["Metro Weekly, 3 Aug 2012 (Lady Bunny on Hot Mess)", "Resident, 31 Jan 2014 (Bianca Del Rio interview)", "Our Library publications (no reviews or mentions yet)"],
  },
  "in-bed-with-joan": {
    intro:
      "Joan Rivers's talk show on YouTube, filmed in a bedroom. Bianca Del Rio was one of her last guests, a few months after winning Drag Race: 'You were one of the only people on TV who was showcasing drag talent as talent,' she told Joan.",
    film: { id: "VMhts8qCmww", title: "In Bed with Joan, episode 71: Bianca Del Rio", channel: "Melissa Rivers" },
    reviews: [],
    facts: [
      { label: "Where", value: "YouTube" },
      { label: "Bianca's episode", value: "September 2014, filmed at Melissa Rivers's home" },
    ],
    inIt: [
      { name: "Joan Rivers", note: "Host" },
      { name: "Bianca Del Rio", note: "Guest, 2014" },
    ],
    since: [],
    sources: ["The Advocate, 9 Sep 2014", "TheWrap (Bianca Del Rio remembers the interview)", "Our Library publications (no reviews or mentions yet)"],
  },
  "bianca-s-rolodex-of-hate": {
    intro: "Bianca Del Rio's hour of stand-up, named after her 'Rolodex of Hate' - the crowd-work she built hosting in New York clubs.",
    film: { id: "8DEs3rcYtQ8", title: "Bianca Del Rio's Rolodex of Hate - the Logo trailer", channel: "Logo" },
    reviews: [],
    facts: [
      { label: "On TV", value: "Logo, 9 May 2016" },
      { label: "Length", value: "60 minutes" },
    ],
    inIt: [{ name: "Bianca Del Rio", note: "Her show" }],
    since: [],
    sources: ["Wikipedia: Bianca Del Rio", "Resident, 31 Jan 2014", "Our Library publications (no reviews or mentions yet)"],
  },
  "hurricane-bianca": {
    intro:
      "Bianca Del Rio's first film: Richard, a New York teacher, is outed and fired in a small Texas town and comes back to school as Bianca Del Rio. Her 40th birthday roast in New York, with Lady Bunny as roastmaster, raised money for it.",
    film: { id: "14tCqV4nzYg", title: "Hurricane Bianca - the whole film", channel: "Wolfe Video" },
    reviews: [],
    facts: [
      { label: "Written and directed by", value: "Matt Kugelman" },
      { label: "Out", value: "23 September 2016 (Wolfe Video)" },
      { label: "Filmed in", value: "Garland, Texas" },
      { label: "Length", value: "84 minutes" },
    ],
    inIt: [
      { name: "Bianca Del Rio", note: "Richard Martinez / Bianca Del Rio" },
      { name: "Rachel Dratch", note: "Deborah Ward" },
      { name: "Alan Cumming", note: "Lawrence Taylor" },
      { name: "Willam Belli", note: "Bailey" },
      { name: "Shangela", note: "Stephen" },
      { name: "Alyssa Edwards", note: "Ambrosia Salad" },
      { name: "RuPaul", note: "RuStorm, the weather reporter" },
    ],
    since: [],
    sources: ["Wikipedia: Hurricane Bianca", "Out, 22 Jun 2015 (Michael Musto on Bianca's roast)", "Our Library publications (no reviews or mentions yet)"],
  },
  "hurricane-bianca-from-russia-with-hate": {
    intro:
      "The second Hurricane Bianca film: out of prison, Deborah Ward lures Bianca Del Rio to Russia to have her arrested - until both have to rescue their people from a gulag.",
    film: { id: "LTxOY-z5ax8", title: "Hurricane Bianca: From Russia with Hate - the whole film", channel: "Wolfe Video" },
    reviews: [],
    facts: [
      { label: "Directed by", value: "Matt Kugelman" },
      { label: "Written by", value: "Derek Hartley, from Matt Kugelman's story" },
      { label: "Out", value: "18 May 2018 (Wolfe Releasing)" },
      { label: "Length", value: "85 minutes" },
    ],
    inIt: [
      { name: "Bianca Del Rio", note: "Richard Martinez / Bianca Del Rio" },
      { name: "Rachel Dratch", note: "Deborah Ward" },
      { name: "Katya", note: "Dimitri" },
      { name: "Shangela", note: "Stephen" },
      { name: "Cheyenne Jackson", note: "Boris" },
      { name: "Kristen Johnston", note: "Roksana" },
      { name: "Janeane Garofalo", note: "Magda" },
      { name: "Wanda Sykes", note: "Prison matron" },
    ],
    since: [],
    sources: ["Wikipedia: Hurricane Bianca: From Russia with Hate", "Our Library publications (no reviews or mentions yet)"],
  },
  "it-s-jester-joke": {
    intro: "Bianca Del Rio's 2019 world tour of insult comedy, which took her into Wembley Arena - the first drag queen to headline it.",
    film: { id: "DB7anlHe4qw", title: "It's Jester Joke at Wembley Arena, 21 September 2019", channel: "Martin Pearce" },
    reviews: [],
    facts: [
      { label: "Year", value: "2019" },
      { label: "London", value: "Wembley Arena, September 2019" },
      { label: "Length", value: "75 minutes" },
    ],
    inIt: [{ name: "Bianca Del Rio", note: "Her show" }],
    since: [],
    sources: ["Wikipedia: Bianca Del Rio", "BroadwayWorld review, 23 Sep 2019", "Our Library publications (no reviews or mentions yet)"],
  },
  "everybody-s-talking-about-jamie": {
    intro:
      "The West End musical about a 16-year-old in Sheffield who wants to go to his school prom in a dress, based on the 2011 documentary Jamie: Drag Queen at 16. Bianca Del Rio made her West End debut in it as Hugo, the shop owner who was once Loco Chanelle.",
    film: { id: "bshlIE0kMow", title: "Bianca Del Rio as Hugo / Loco Chanelle (UK tour, 2022)", channel: "Mayflower" },
    reviews: [],
    facts: [
      { label: "Music", value: "Dan Gillespie Sells" },
      { label: "Book and lyrics", value: "Tom MacRae" },
      { label: "Bianca in it", value: "Apollo Theatre, London, 6 May to 29 June 2019" },
      { label: "Later", value: "The UK tour (2021-22), the Ahmanson Theatre in Los Angeles (2022) and a cameo in the 2021 film" },
    ],
    inIt: [{ name: "Bianca Del Rio", note: "Hugo / Loco Chanelle" }],
    since: [],
    sources: ["Playbill, 29 Mar 2019", "Wikipedia: Bianca Del Rio", "Our Library publications (no reviews or mentions yet)"],
  },
  "drag-me-to-dinner": {
    intro: "Hulu's drag dinner-party contest: teams of drag artists throw themed parties, scored on food and drink, decor and entertainment.",
    film: { id: "BXOALyobVsA", title: "Drag Me to Dinner - the trailer", channel: "New Movie Trailers" },
    reviews: [],
    facts: [
      { label: "On", value: "Hulu, from 31 May 2023" },
      { label: "Host", value: "Murray Hill" },
      { label: "Judges", value: "Bianca Del Rio, David Burtka, Haneefah Wood, Neil Patrick Harris" },
    ],
    inIt: [{ name: "Bianca Del Rio", note: "Judge" }],
    since: [],
    sources: ["Wikipedia: Drag Me to Dinner", "Our Library publications (no reviews or mentions yet)"],
  },
  "the-pit-stop": {
    intro:
      "The official recap show of RuPaul's Drag Race on YouTube: each week the host and a guest go through the new episode. Bianca Del Rio hosted it for season 15 and All Stars 8 in 2023.",
    film: { id: "ppS0og2KxSE", title: "The Pit Stop, season 15 premiere: Bianca Del Rio, Jinkx Monsoon and BenDeLaCreme", channel: "RuPaul's Drag Race" },
    reviews: [],
    facts: [
      { label: "Where", value: "The RuPaul's Drag Race YouTube channel" },
      { label: "Bianca hosts", value: "Season 15 (from January 2023), All Stars 8 (2023)" },
      { label: "Award", value: "Webby Award, Video: Variety & Reality (2024)" },
    ],
    inIt: [
      { name: "Bianca Del Rio", note: "Host, 2023" },
      { name: "RuPaul's Drag Race", note: "The show it recaps" },
    ],
    since: [],
    sources: ["BroadwayWorld, 20 Dec 2022", "PinkNews, 12 May 2023", "Wikipedia: Bianca Del Rio", "Our Library publications (no reviews or mentions yet)"],
  },
  "tartuffe": {
    intro:
      "Molière's comedy in a new version by Lucas Hnath, off-Broadway at New York Theatre Workshop, with Matthew Broderick as Tartuffe and Bianca Del Rio as Madame Pernelle, Orgon's mother.",
    film: { id: "DbkuJ0oXDjA", title: "A star-studded Tartuffe at New York Theatre Workshop (On Stage)", channel: "NY1" },
    reviews: [],
    facts: [
      { label: "Where", value: "New York Theatre Workshop" },
      { label: "Run", value: "28 November 2025 to 11 January 2026 (opening night 16 December)" },
      { label: "New version by", value: "Lucas Hnath" },
      { label: "Directed by", value: "Sarah Benson" },
    ],
    inIt: [
      { name: "Matthew Broderick", note: "Tartuffe" },
      { name: "David Cross", note: "Orgon" },
      { name: "Bianca Del Rio", note: "Madame Pernelle" },
      { name: "Amber Gray", note: "Elmire" },
      { name: "Lisa Kron", note: "Dorine" },
      { name: "Francis Jue", note: "Cleante" },
    ],
    since: [],
    sources: ["Playbill (cast announcement)", "BroadwayWorld, 29 Sep 2025 (dates)", "Our Library publications (no reviews or mentions yet)"],
  },
  "she-s-living-for-this": {
    intro: "Sherry Vine's own comedy and variety show on the gay cable channel here!: sketches, songs and short films, each episode named after its guest, Joey Arias, Lady Bunny and Bianca Del Rio among them.",
    film: { id: "k_LempFehSQ", title: "She's Living For This season 2 trailer", channel: "Sherry Vine" },
    reviews: [],
    facts: [
      { label: "On air", value: "24 February 2012 to 8 August 2013" },
      { label: "Channel", value: "here!" },
      { label: "Seasons", value: "2 (12 episodes)" },
      { label: "Made by", value: "Keith Levy (Sherry Vine) and Josh Rosenzweig, for Here Media" },
    ],
    inIt: [
      { name: "Sherry Vine", note: "Host" },
      { name: "Joey Arias", note: "Guest, season 1" },
      { name: "Lady Bunny", note: "Guest, season 2" },
      { name: "Bianca Del Rio", note: "Guest" },
    ],
    since: [],
    sources: ["Wikipedia: She's Living for This", "Our Library publications (no reviews or mentions yet)"],
  },
  "boys-don-t-cry": {
    intro: "Kimberly Peirce's 1999 film of the true story of Brandon Teena, a young trans man in rural Nebraska. Chloë Sevigny plays Lana Tisdel, the girl he falls for, and was nominated for an Oscar; Hilary Swank won one as Brandon.",
    film: { id: "Ar9wGSd7KVQ", title: "Boys Don't Cry (1999) Trailer #1", channel: "Rotten Tomatoes Classic Trailers" },
    reviews: [],
    facts: [
      { label: "Out", value: "8 October 1999 (New York Film Festival); in cinemas 22 October 1999" },
      { label: "Directed by", value: "Kimberly Peirce" },
      { label: "Written by", value: "Kimberly Peirce and Andy Bienen" },
      { label: "Released by", value: "Fox Searchlight Pictures" },
      { label: "Awards", value: "Oscar for Hilary Swank; Oscar nomination for Chloë Sevigny" },
    ],
    inIt: [
      { name: "Hilary Swank", note: "Brandon Teena" },
      { name: "Chloë Sevigny", note: "Lana Tisdel" },
      { name: "Peter Sarsgaard", note: "John Lotter" },
    ],
    since: [],
    sources: ["Wikipedia: Boys Don't Cry (1999 film)", "Our Library publications (no reviews or mentions yet)"],
  },
  "big-love": {
    intro: "HBO's drama about Bill Henrickson, a Utah businessman with three wives. Chloë Sevigny plays Nicki, the second wife, raised on a fundamentalist compound, and won a Golden Globe for the third season.",
    film: { id: "_snrk9pAmXQ", title: "Big Love Trailer", channel: "Majid Andary" },
    reviews: [],
    facts: [
      { label: "On air", value: "12 March 2006 to 20 March 2011" },
      { label: "Channel", value: "HBO" },
      { label: "Seasons", value: "5 (53 episodes)" },
      { label: "Made by", value: "Mark V. Olsen and Will Scheffer" },
      { label: "Awards", value: "Golden Globe for Chloë Sevigny (season 3)" },
    ],
    inIt: [
      { name: "Bill Paxton", note: "Bill Henrickson" },
      { name: "Jeanne Tripplehorn", note: "Barb Henrickson" },
      { name: "Chloë Sevigny", note: "Nicki Grant" },
      { name: "Ginnifer Goodwin", note: "Margene Heffman" },
    ],
    since: [],
    sources: ["Wikipedia: Big Love", "Our Library publications (no reviews or mentions yet)"],
  },
  "bette-midler-the-divine-miss-m": {
    intro: "Bette Midler's first album, 1972, made with Barry Manilow, her piano player from the Continental Baths. It went platinum and won her the Grammy for Best New Artist; 'Boogie Woogie Bugle Boy' was its hit.",
    film: { id: "PPUTtVrfyxE", title: "Bette Midler • Boogie Woogie Bugle Boy • 1973", channel: "ReelinInTheYears66" },
    reviews: [],
    facts: [
      { label: "Out", value: "7 November 1972" },
      { label: "Label", value: "Atlantic Records" },
      { label: "Produced by", value: "Barry Manilow, Joel Dorn, Geoffrey Haslam and Ahmet Ertegun" },
      { label: "Recorded", value: "Atlantic Recording Studios, New York" },
      { label: "Singles", value: "'Do You Want to Dance?', 'Boogie Woogie Bugle Boy', 'Friends'" },
      { label: "Charts", value: "Number 9 on the Billboard 200; platinum in the US" },
      { label: "Awards", value: "Grammy for Best New Artist (1973)" },
    ],
    inItLabel: "By",
    inIt: [{ name: "Bette Midler" }, { name: "Barry Manilow", note: "Arranger, producer, piano" }],
    since: [],
    sources: ["Wikipedia: The Divine Miss M", "Our Library publications (no reviews or mentions yet)"],
  },
  rose: {
    intro: "Mark Rydell's 1979 film about a self-destructive rock singer at the end of the sixties, loosely based on Janis Joplin. Bette Midler's first starring part: an Oscar nomination and two Golden Globes.",
    film: { id: "DKir4VZKd4g", title: "The Rose | #TBT Trailer | 20th Century FOX", channel: "20th Century Studios" },
    reviews: [],
    facts: [
      { label: "Out", value: "7 November 1979 (New York)" },
      { label: "Directed by", value: "Mark Rydell" },
      { label: "Written by", value: "Bo Goldman and Bill Kerby, from Bill Kerby's story" },
      { label: "Released by", value: "20th Century-Fox" },
      { label: "Awards", value: "Four Oscar nominations; Golden Globes for Midler and for the title song" },
    ],
    inIt: [
      { name: "Bette Midler", note: "Mary Rose Foster, the Rose" },
      { name: "Alan Bates", note: "Rudge Campbell" },
      { name: "Frederic Forrest", note: "Huston Dyer" },
    ],
    since: [],
    sources: ["Wikipedia: The Rose (film)", "Our Library publications (no reviews or mentions yet)"],
  },
  "bette-midler-wind-beneath-my-wings": {
    intro: "Larry Henley and Jeff Silbar's 1982 song, which Bette Midler recorded for her 1988 film Beaches. Her version went to number one in the US in June 1989 and won Record and Song of the Year.",
    film: { id: "0iAzMRKFX3c", title: "Bette Midler - Wind Beneath My Wings (Official Music Video)", channel: "Rhino" },
    reviews: [],
    facts: [
      { label: "Out", value: "1988 on the Beaches soundtrack; single February 1989" },
      { label: "Written by", value: "Larry Henley and Jeff Silbar" },
      { label: "From", value: "Beaches (1988)" },
      { label: "Charts", value: "Number 1 on the Billboard Hot 100, June 1989" },
      { label: "Awards", value: "Grammys for Record of the Year and Song of the Year (1990)" },
    ],
    inItLabel: "By",
    inIt: [{ name: "Bette Midler" }],
    since: [],
    sources: ["Wikipedia: Wind Beneath My Wings", "Our Library publications (no reviews or mentions yet)"],
  },
  "late-show-with-david-letterman": {
    intro: "David Letterman's late-night show on CBS after he left NBC, from the Ed Sullivan Theater on Broadway, with Paul Shaffer and the CBS Orchestra. 4,262 episodes in 22 years.",
    film: { id: "pVQDD2X37uM", title: "Late Show #1, August 30, 1993", channel: "Don Giller" },
    reviews: [],
    facts: [
      { label: "On air", value: "30 August 1993 to 20 May 2015" },
      { label: "Channel", value: "CBS" },
      { label: "From", value: "Ed Sullivan Theater, Broadway at 53rd Street" },
      { label: "Made by", value: "Worldwide Pants and CBS Television Studios" },
      { label: "Awards", value: "Six Emmys for Outstanding Variety Series" },
    ],
    inIt: [{ name: "David Letterman", note: "Host" }, { name: "Paul Shaffer", note: "Bandleader" }],
    since: [],
    sources: ["Wikipedia: Late Show with David Letterman", "Our Library publications (no reviews or mentions yet)"],
  },
  "willowbrook-the-last-great-disgrace": {
    intro: "Geraldo Rivera's 1972 report for WABC-TV from inside the Willowbrook State School on Staten Island. It drew national attention, won him a Peabody Award and led to a benefit concert by John Lennon and Yoko Ono; the school closed in 1987.",
    film: { id: "5F7CrMAwCw4", title: "1972. Willowbrook: The Last Great Disgrace, Geraldo Rivera's original expose", channel: "Geraldo Rivera" },
    reviews: [],
    facts: [
      { label: "On air", value: "Early 1972" },
      { label: "Channel", value: "WABC-TV, New York" },
      { label: "Made by", value: "Geraldo Rivera" },
      { label: "Awards", value: "Peabody Award (1972)" },
      { label: "After", value: "One to One benefit concert, Madison Square Garden, 30 August 1972" },
    ],
    inIt: [{ name: "Geraldo Rivera", note: "Reporter" }],
    since: [],
    sources: ["Wikipedia: Willowbrook State School", "Wikipedia: Geraldo Rivera", "Our Library publications (no reviews or mentions yet)"],
  },
  "britney-spears-baby-one-more-time": {
    intro: "Britney Spears's first single, written by Max Martin. Number one in the US and the best-selling single of 1999 in the UK; Nigel Dick's video, in a school hallway and gym, was shot at Venice High School in Los Angeles.",
    film: { id: "C-u5WLJ9Yk4", title: "Britney Spears - ...Baby One More Time (Official Video)", channel: "Britney Spears" },
    reviews: [],
    facts: [
      { label: "Out", value: "29 September 1998 (US radio)" },
      { label: "Label", value: "Jive Records" },
      { label: "Written by", value: "Max Martin" },
      { label: "Produced by", value: "Max Martin and Rami Yacoub" },
      { label: "Charts", value: "Number 1 on the Billboard Hot 100 and in the UK" },
      { label: "Video", value: "Directed by Nigel Dick, August 1998" },
    ],
    inItLabel: "By",
    inIt: [{ name: "Britney Spears" }, { name: "Max Martin", note: "Wrote and produced it" }],
    since: [],
    sources: ["Wikipedia: ...Baby One More Time (song)", "Our Library publications (no reviews or mentions yet)"],
  },
  "britney-spears-toxic": {
    intro: "The single from Britney Spears's fourth album In the Zone, produced by Bloodshy & Avant. Number one in the UK, and her first Grammy, for Best Dance Recording; Joseph Kahn directed the video.",
    film: { id: "LOZuxwVk7TU", title: "Britney Spears - Toxic (Official HD Video)", channel: "Britney Spears" },
    reviews: [],
    facts: [
      { label: "Out", value: "13 January 2004" },
      { label: "Label", value: "Jive Records" },
      { label: "Written by", value: "Cathy Dennis, Christian Karlsson, Pontus Winnberg and Henrik Jonback" },
      { label: "Produced by", value: "Bloodshy & Avant" },
      { label: "Album", value: "In the Zone (2003)" },
      { label: "Charts", value: "Number 1 in the UK; number 9 on the Billboard Hot 100" },
      { label: "Awards", value: "Grammy for Best Dance Recording" },
    ],
    inItLabel: "By",
    inIt: [{ name: "Britney Spears" }],
    since: [],
    sources: ["Wikipedia: Toxic (song)", "Our Library publications (no reviews or mentions yet)"],
  },
  "lady-sings-the-blues": {
    intro: "Sidney J. Furie's 1972 film of Billie Holiday's life, from her autobiography, made by Motown. Diana Ross's first film part, as Holiday: an Oscar nomination for Best Actress.",
    film: { id: "wbSg2f7wIjQ", title: "Lady Sings the Blues | Official Trailer", channel: "Paramount Movies" },
    reviews: [],
    facts: [
      { label: "Out", value: "12 October 1972" },
      { label: "Directed by", value: "Sidney J. Furie" },
      { label: "Written by", value: "Terence McCloy, Chris Clark and Suzanne de Passe" },
      { label: "Based on", value: "Billie Holiday and William Dufty's 1956 book" },
      { label: "Released by", value: "Paramount Pictures (Motown Productions)" },
      { label: "Awards", value: "Five Oscar nominations; Golden Globe for Ross as new star" },
    ],
    inIt: [
      { name: "Diana Ross", note: "Billie Holiday" },
      { name: "Billy Dee Williams", note: "Louis McKay" },
      { name: "Richard Pryor", note: "Piano Man" },
    ],
    since: [],
    sources: ["Wikipedia: Lady Sings the Blues (film)", "Our Library publications (no reviews or mentions yet)"],
  },
  "diana-ross-diana": {
    intro: "Diana Ross's 1980 album, written and produced by Nile Rodgers and Bernard Edwards of Chic at the Power Station in New York. Ross remixed it with Russ Terrana before it came out. 'Upside Down' went to number one in the US, and 'I'm Coming Out' was the next single.",
    film: { id: "Po0BbGMSX4g", title: "Diana Ross - Upside Down (Official Video)", channel: "Diana Ross" },
    reviews: [],
    facts: [
      { label: "Out", value: "22 May 1980" },
      { label: "Label", value: "Motown" },
      { label: "Written and produced by", value: "Nile Rodgers and Bernard Edwards" },
      { label: "Recorded", value: "December 1979 to March 1980, Power Station, New York" },
      { label: "Singles", value: "'Upside Down', 'I'm Coming Out', 'My Old Piano'" },
      { label: "Charts", value: "Number 2 on the Billboard 200; 'Upside Down' number 1 on the Hot 100" },
    ],
    inItLabel: "By",
    inIt: [{ name: "Diana Ross" }, { name: "Nile Rodgers", note: "Wrote and produced it" }, { name: "Bernard Edwards", note: "Wrote and produced it" }],
    since: [],
    sources: ["Wikipedia: Diana (album)", "Our Library publications (no reviews or mentions yet)"],
  },
  // Living people baseline, run 12 Dec 2026 (rule 6: a work without a page gets one on its kind's baseline).
  "cyndi-lauper-she-s-so-unusual": {
    intro: "Cyndi Lauper's first solo album, 1983, made after Blue Angel broke up. It gave her four top-five singles in the US, the first woman to get that from one album, with 'Girls Just Want to Have Fun' and her number one 'Time After Time'. Annie Leibovitz shot the cover at Coney Island.",
    film: { id: "PIb6AZdTr-A", title: "Cyndi Lauper - Girls Just Want To Have Fun (Official Video)", channel: "Cyndi Lauper" },
    reviews: [],
    facts: [
      { label: "Out", value: "13 October 1983" },
      { label: "Label", value: "Portrait Records" },
      { label: "Produced by", value: "Rick Chertoff" },
      { label: "Recorded", value: "May to August 1983, Record Plant, New York" },
      { label: "Singles", value: "'Girls Just Want to Have Fun', 'Time After Time', 'She Bop', 'All Through the Night', 'Money Changes Everything'" },
      { label: "Charts", value: "Number 4 on the Billboard 200; 'Time After Time' number 1 on the Hot 100" },
      { label: "Awards", value: "Grammy for Best New Artist (1985); the cover won the packaging Grammy" },
    ],
    inItLabel: "By",
    inIt: [{ name: "Cyndi Lauper" }, { name: "Annie Leibovitz", note: "Cover photograph" }],
    since: [{ when: "2019", what: "Added to the Library of Congress National Recording Registry.", source: "Wikipedia: She's So Unusual" }],
    sources: ["Wikipedia: She's So Unusual", "Our Library publications (no reviews or mentions yet)"],
  },
  "kinky-boots": {
    intro: "The Broadway musical with music and lyrics by Cyndi Lauper and a book by Harvey Fierstein, from the 2005 British film about a Northampton shoe factory saved by making boots for drag queens. Lauper was the first woman to win the Tony for Best Score on her own.",
    film: { id: "Pb7CvMjsZ0M", title: "Tony Awards 2013: 'Kinky Boots' - In Performance", channel: "The New York Times" },
    reviews: [],
    facts: [
      { label: "Opened", value: "4 April 2013, Al Hirschfeld Theatre, Broadway" },
      { label: "Closed", value: "7 April 2019, after 2,507 performances" },
      { label: "Music and lyrics", value: "Cyndi Lauper" },
      { label: "Book", value: "Harvey Fierstein" },
      { label: "Directed and choreographed by", value: "Jerry Mitchell" },
      { label: "Awards", value: "Six Tonys, Best Musical and Best Original Score among them (2013)" },
    ],
    inIt: [
      { name: "Billy Porter", note: "Lola" },
      { name: "Stark Sands", note: "Charlie Price" },
      { name: "Annaleigh Ashford", note: "Lauren" },
    ],
    since: [],
    sources: ["Wikipedia: Kinky Boots (musical)", "Our Library publications (no reviews or mentions yet)"],
  },
  "police-synchronicity": {
    intro: "The Police's fifth and last studio album, 1983, recorded at AIR Studios on Montserrat. Sting wrote 'Every Breath You Take', which won Song of the Year. The album was number one in the US for 17 weeks.",
    film: { id: "OMOGaugKpzs", title: "The Police - Every Breath You Take (Official Music Video)", channel: "The Police" },
    reviews: [],
    facts: [
      { label: "Out", value: "17 June 1983" },
      { label: "Label", value: "A&M Records" },
      { label: "Produced by", value: "The Police and Hugh Padgham" },
      { label: "Recorded", value: "December 1982 to February 1983, AIR Studios Montserrat and Le Studio, Morin-Heights" },
      { label: "Singles", value: "'Every Breath You Take', 'Wrapped Around Your Finger', 'King of Pain', 'Synchronicity II'" },
      { label: "Charts", value: "Number 1 in the US and the UK" },
      { label: "Awards", value: "Three Grammys (1984), Song of the Year for 'Every Breath You Take' among them" },
    ],
    inItLabel: "In the band",
    inIt: [
      { name: "Sting", note: "Vocals, bass" },
      { name: "Andy Summers", note: "Guitar" },
      { name: "Stewart Copeland", note: "Drums" },
    ],
    since: [],
    sources: ["Wikipedia: Synchronicity (The Police album)", "Our Library publications (no reviews or mentions yet)"],
  },
  "sting-the-dream-of-the-blue-turtles": {
    intro: "Sting's first solo album, 1985, made with jazz players: Branford Marsalis, Kenny Kirkland, Omar Hakim and Darryl Jones. It has 'If You Love Somebody Set Them Free' and 'Russians'.",
    film: { id: "LSGl3d4KOMk", title: "Sting - If You Love Somebody Set Them Free (official video)", channel: "Sting" },
    reviews: [],
    facts: [
      { label: "Out", value: "17 June 1985" },
      { label: "Label", value: "A&M" },
      { label: "Produced by", value: "Sting and Pete Smith" },
      { label: "Recorded", value: "March to April 1985, Blue Wave Studio, Barbados" },
      { label: "Singles", value: "'If You Love Somebody Set Them Free', 'Russians', 'Fortress Around Your Heart', 'Love Is the Seventh Wave'" },
      { label: "Charts", value: "Number 2 in the US, number 3 in the UK" },
    ],
    inItLabel: "By",
    inIt: [
      { name: "Sting" },
      { name: "Branford Marsalis", note: "Saxophones" },
      { name: "Kenny Kirkland", note: "Keyboards" },
      { name: "Omar Hakim", note: "Drums" },
      { name: "Darryl Jones", note: "Bass" },
    ],
    since: [],
    sources: ["Wikipedia: The Dream of the Blue Turtles", "Our Library publications (no reviews or mentions yet)"],
  },
  "simple-life": {
    intro: "The reality series in which Paris Hilton and Nicole Richie take on ordinary jobs, starting on a farm in Altus, Arkansas. It ran for five seasons, first on Fox, then on E!.",
    film: { id: "6qGQXVJ9OoU", title: "The Simple Life, season 1 promo (Fox, 2003)", channel: "VenjixPazuzu" },
    reviews: [],
    facts: [
      { label: "On air", value: "2 December 2003 to 5 August 2007" },
      { label: "Channel", value: "Fox (seasons 1-3), E! (seasons 4-5)" },
      { label: "Seasons", value: "5 (55 episodes)" },
      { label: "Made by", value: "Bunim/Murray Productions and 20th Century Fox Television" },
    ],
    inIt: [{ name: "Paris Hilton" }, { name: "Nicole Richie" }],
    since: [],
    sources: ["Wikipedia: The Simple Life", "Our Library publications (no reviews or mentions yet)"],
  },
  "easy-rider": {
    intro: "Dennis Hopper's 1969 road film: two bikers ride from Los Angeles to New Orleans. Jack Nicholson plays George Hanson, the small-town lawyer who rides along, the part that got him his first Oscar nomination.",
    film: { id: "IlfpTppsR0U", title: "Easy Rider - original trailer", channel: "Coolidge Corner Theatre" },
    reviews: [],
    facts: [
      { label: "Out", value: "14 July 1969 (New York); Cannes premiere 12 May 1969" },
      { label: "Directed by", value: "Dennis Hopper" },
      { label: "Written by", value: "Peter Fonda, Dennis Hopper and Terry Southern" },
      { label: "Produced by", value: "Peter Fonda" },
      { label: "Released by", value: "Columbia Pictures" },
      { label: "Awards", value: "Best First Work at Cannes; Oscar nomination for Nicholson" },
    ],
    inIt: [
      { name: "Peter Fonda", note: "Wyatt" },
      { name: "Dennis Hopper", note: "Billy" },
      { name: "Jack Nicholson", note: "George Hanson" },
    ],
    since: [],
    sources: ["Wikipedia: Easy Rider", "Our Library publications (no reviews or mentions yet)"],
  },
  "one-flew-over-the-cuckoo-s-nest": {
    intro: "Miloš Forman's 1975 film of Ken Kesey's novel, shot at the Oregon State Hospital. Jack Nicholson plays Randle McMurphy against Louise Fletcher's Nurse Ratched. It won all five big Oscars, Best Actor for Nicholson among them.",
    film: { id: "OXrcDonY-B8", title: "One Flew Over The Cuckoo's Nest (1975) - official trailer", channel: "Rotten Tomatoes Classic Trailers" },
    reviews: [],
    facts: [
      { label: "Out", value: "19 November 1975" },
      { label: "Directed by", value: "Miloš Forman" },
      { label: "Produced by", value: "Saul Zaentz and Michael Douglas" },
      { label: "Based on", value: "Ken Kesey's 1962 novel" },
      { label: "Released by", value: "United Artists" },
      { label: "Awards", value: "Oscars for Best Picture, Actor, Actress, Director and Adapted Screenplay" },
    ],
    inIt: [
      { name: "Jack Nicholson", note: "Randle McMurphy" },
      { name: "Louise Fletcher", note: "Nurse Ratched" },
      { name: "Will Sampson", note: "Chief Bromden" },
    ],
    since: [],
    sources: ["Wikipedia: One Flew Over the Cuckoo's Nest (film)", "Our Library publications (no reviews or mentions yet)"],
  },
  "terms-of-endearment": {
    intro: "James L. Brooks's 1983 film of Larry McMurtry's novel about a mother and daughter, Aurora and Emma Greenway. Jack Nicholson plays Garrett Breedlove, the retired astronaut next door, and won his second Oscar for it.",
    film: { id: "sSY3YUrdSJI", title: "Terms of Endearment (1983) - trailer", channel: "Rotten Tomatoes Classic Trailers" },
    reviews: [],
    facts: [
      { label: "Out", value: "23 November 1983 (wide 9 December 1983)" },
      { label: "Written, directed and produced by", value: "James L. Brooks" },
      { label: "Based on", value: "Larry McMurtry's 1975 novel" },
      { label: "Released by", value: "Paramount Pictures" },
      { label: "Awards", value: "Five Oscars: Best Picture, Director, Actress, Adapted Screenplay and Supporting Actor (Nicholson)" },
    ],
    inIt: [
      { name: "Shirley MacLaine", note: "Aurora Greenway" },
      { name: "Debra Winger", note: "Emma Greenway-Horton" },
      { name: "Jack Nicholson", note: "Garrett Breedlove" },
      { name: "Danny DeVito", note: "Vernon Dalhart" },
      { name: "Jeff Daniels", note: "Flap Horton" },
    ],
    since: [],
    sources: ["Wikipedia: Terms of Endearment", "Our Library publications (no reviews or mentions yet)"],
  },
  "beyonce-dangerously-in-love": {
    intro: "Beyoncé's first solo album, 2003, made while Destiny's Child took a break. It opened with 'Crazy in Love' and won five Grammys.",
    film: { id: "ViwtNLUqkMY", title: "Beyoncé - Crazy In Love ft. JAY Z (official video)", channel: "Beyoncé" },
    reviews: [],
    facts: [
      { label: "Out", value: "20 June 2003" },
      { label: "Label", value: "Columbia Records and Music World Entertainment" },
      { label: "Executive producers", value: "Beyoncé and Mathew Knowles" },
      { label: "Singles", value: "'Crazy in Love', 'Baby Boy', 'Me, Myself and I', 'Naughty Girl'" },
      { label: "Charts", value: "Number 1 on the Billboard 200" },
      { label: "Awards", value: "Five Grammys (2004), Best Contemporary R&B Album among them" },
    ],
    inItLabel: "By",
    inIt: [{ name: "Beyoncé" }],
    since: [],
    sources: ["Wikipedia: Dangerously in Love", "Our Library publications (no reviews or mentions yet)"],
  },
  "and-just-like-that": {
    intro: "The follow-up to Sex and the City: Carrie, Miranda and Charlotte in their fifties in New York. Sarah Jessica Parker plays Carrie Bradshaw again and is an executive producer. Patricia Field did not come back; she recommended Molly Rogers for the clothes.",
    film: { id: "4cIJBe17L4k", title: "And Just Like That..., season 1 trailer", channel: "Warner Bros. Entertainment" },
    reviews: [],
    facts: [
      { label: "On air", value: "9 December 2021 to 14 August 2025" },
      { label: "Channel", value: "HBO Max (Max for season 2)" },
      { label: "Seasons", value: "3 (33 episodes)" },
      { label: "Developed by", value: "Michael Patrick King" },
    ],
    inIt: [
      { name: "Sarah Jessica Parker", note: "Carrie Bradshaw; executive producer" },
      { name: "Cynthia Nixon", note: "Miranda Hobbes" },
      { name: "Kristin Davis", note: "Charlotte York Goldenblatt" },
    ],
    since: [],
    sources: ["Wikipedia: And Just Like That...", "Our Library publications (no reviews or mentions yet)"],
  },
  // Living people baseline, run 11 Dec 2026 (rule 6: a work without a page gets one on its kind's baseline).
  "pink-flamingos": {
    intro: "John Waters's 1972 midnight-movie cult film, shot in and around Baltimore. Divine plays Babs Johnson, who lives in a trailer and is proud of her title; a rival couple, the Marbles, want it.",
    film: { id: "z1DU0Vs2pq0", title: "Pink Flamingos (1972) - the original trailer", channel: "Trailer World" },
    reviews: [],
    facts: [
      { label: "Out", value: "17 March 1972 (premiere at the University of Baltimore)" },
      { label: "Written, directed and produced by", value: "John Waters" },
      { label: "Released by", value: "New Line Cinema" },
      { label: "Filmed in", value: "Baltimore and Phoenix, Maryland" },
      { label: "Running time", value: "94 minutes" },
    ],
    inIt: [
      { name: "Divine", note: "Babs Johnson" },
      { name: "David Lochary", note: "Raymond Marble" },
      { name: "Mink Stole", note: "Connie Marble" },
      { name: "Mary Vivian Pearce", note: "Cotton" },
      { name: "Edith Massey", note: "Edie" },
      { name: "Cookie Mueller", note: "Cookie" },
    ],
    since: [],
    sources: ["Wikipedia: Pink Flamingos", "Our Library publications (no reviews or mentions yet)"],
  },
  polyester: {
    intro: "John Waters's 1981 satire of the melodrama, set in a middle-class Baltimore suburb, with Divine as the housewife Francine Fishpaw. It came with Odorama: scratch-and-sniff cards the audience scratched when a number flashed on screen.",
    film: { id: "ndt-QtXDxzc", title: "Polyester (1981) - the original trailer", channel: "Unseen Trailers" },
    reviews: [],
    facts: [
      { label: "Out", value: "29 May 1981" },
      { label: "Written, directed and produced by", value: "John Waters" },
      { label: "Released by", value: "New Line Cinema" },
      { label: "Filmed in", value: "Baltimore, October 1980" },
    ],
    inIt: [
      { name: "Divine", note: "Francine Fishpaw" },
      { name: "Tab Hunter", note: "Todd Tomorrow" },
      { name: "Edith Massey", note: "Cuddles Kovinsky" },
      { name: "Mink Stole", note: "Sandra Sullivan" },
      { name: "Stiv Bators", note: "Bo-Bo Belsinger" },
    ],
    since: [],
    sources: ["Wikipedia: Polyester (film)", "Our Library publications (no reviews or mentions yet)"],
  },
  "fleetwood-mac-rumours": {
    intro: "Fleetwood Mac's 1977 album, made while the band's couples were breaking up. Stevie Nicks wrote 'Dreams', the band's only US number one single, and 'Gold Dust Woman'. It won the Grammy for Album of the Year.",
    film: { id: "Y3ywicffOj4", title: "Fleetwood Mac - Dreams, live in Paris 1980 (official video)", channel: "Fleetwood Mac" },
    reviews: [],
    facts: [
      { label: "Out", value: "4 February 1977" },
      { label: "Label", value: "Warner Bros. Records" },
      { label: "Produced by", value: "Fleetwood Mac, Ken Caillat and Richard Dashut" },
      { label: "Recorded", value: "February to August 1976, mostly at the Record Plant, Sausalito" },
      { label: "Charts", value: "Number 1 in the UK and the US (31 weeks on top of the Billboard 200)" },
      { label: "Award", value: "Grammy, Album of the Year (1978)" },
    ],
    inItLabel: "By",
    inIt: [{ name: "Fleetwood Mac" }, { name: "Stevie Nicks", note: "Sang, wrote 'Dreams' and 'Gold Dust Woman'" }],
    since: [],
    sources: ["Wikipedia: Rumours (album)", "Our Library publications (no reviews or mentions yet)"],
  },
  "stevie-nicks-bella-donna": {
    intro: "Stevie Nicks's first solo album, 1981, made while she stayed in Fleetwood Mac. It went to number one in the US and has 'Edge of Seventeen' and her duets with Tom Petty and Don Henley.",
    film: { id: "UmPgMc3R8zg", title: "Stevie Nicks - Edge of Seventeen (official video)", channel: "Stevie Nicks" },
    reviews: [],
    facts: [
      { label: "Out", value: "27 July 1981" },
      { label: "Label", value: "Modern Records / Atco" },
      { label: "Produced by", value: "Jimmy Iovine (Tom Petty on one song)" },
      { label: "Singles", value: "'Stop Draggin' My Heart Around' (with Tom Petty and the Heartbreakers), 'Leather and Lace' (with Don Henley), 'Edge of Seventeen', 'After the Glitter Fades'" },
      { label: "Charts", value: "Number 1 on the Billboard 200; 4x platinum" },
    ],
    inItLabel: "By",
    inIt: [{ name: "Stevie Nicks" }],
    since: [],
    sources: ["Wikipedia: Bella Donna (album)", "Our Library publications (no reviews or mentions yet)"],
  },
  "deee-lite-world-clique": {
    intro: "Deee-Lite's first album, 1990, with 'Groove Is in the Heart'. The sleeve was art-directed and designed by Nick Egan, with hand lettering by Tabboo!.",
    film: { id: "etviGf1uWlg", title: "Deee-Lite - Groove Is in the Heart (official video)", channel: "Deee-Lite" },
    reviews: [],
    facts: [
      { label: "Out", value: "7 August 1990" },
      { label: "Label", value: "Elektra" },
      { label: "Produced by", value: "Deee-Lite" },
      { label: "Hit", value: "'Groove Is in the Heart': top five in the US and the UK" },
      { label: "Sleeve", value: "Art direction and design Nick Egan, photography Michael Halsband, hand lettering Tabboo!" },
    ],
    inItLabel: "By",
    inIt: [
      { name: "Deee-Lite" },
      { name: "Lady Miss Kier", note: "Sang" },
      { name: "Nick Egan", note: "Art direction and design" },
      { name: "Tabboo!", note: "Hand lettering" },
    ],
    since: [],
    sources: ["Wikipedia: World Clique", "Our Library publications (no reviews or mentions yet)"],
  },
  "keeping-up-with-the-kardashians": {
    intro: "The E! reality series about the Kardashian-Jenner family, created by Ryan Seacrest: 20 seasons from 2007 to 2021.",
    film: { id: "41C8CbMyFDo", title: "Keeping Up with the Kardashians - season 1 trailer", channel: "Universal Pictures Home Entertainment UK" },
    reviews: [],
    facts: [
      { label: "On air", value: "14 October 2007 to 20 June 2021, on E!" },
      { label: "Seasons", value: "20 (280 episodes)" },
      { label: "Created by", value: "Ryan Seacrest" },
      { label: "Made by", value: "Ryan Seacrest Productions and Bunim/Murray Productions" },
    ],
    inIt: [
      { name: "Kim Kardashian" },
      { name: "Khloé Kardashian" },
      { name: "Kourtney Kardashian" },
      { name: "Kris Jenner" },
      { name: "Kylie Jenner" },
      { name: "Kendall Jenner" },
    ],
    since: [],
    sources: ["Wikipedia: Keeping Up with the Kardashians", "Our Library publications (no reviews or mentions yet)"],
  },
  // Lisa 12 Dec 2026: "can we show the cover which it is referring to?" - the real Paper cover beside the story.
  "break-the-internet": {
    intro:
      "Paper magazine's Winter 2014 issue, with Kim Kardashian on the cover shot by Jean-Paul Goude. In the champagne cover she pops a bottle and the spray lands in a glass balanced behind her, a re-creation of Goude's 1976 Champagne Incident.",
    reviews: [],
    facts: [
      { label: "Issue", value: "Paper, Winter 2014 (New York)" },
      { label: "Out online", value: "November 2014" },
      { label: "Photographer", value: "Jean-Paul Goude" },
      { label: "Covers", value: "Two: the champagne cover and a second shot from the same shoot" },
      { label: "Interview", value: "No Filter: An Afternoon with Kim Kardashian, by Amanda Fortini" },
    ],
    inIt: [
      { name: "Kim Kardashian", note: "the cover star" },
      { name: "Jean-Paul Goude", note: "photographer" },
      { name: "Drew Elliott", note: "came up with the phrase" },
      { name: "Mickey Boardman", note: "suggested making the whole issue about it" },
    ],
    since: [],
    sources: ["Wikipedia: Paper (magazine)", "1stdibs, The Study: the Goude shot that inspired the cover", "Mickey Boardman's AFTERPARTY (S4E2, 00:44:19)"],
  },
  // Living people baseline, run 9 Dec 2026 (rule 6: a work without a page gets one on its kind's baseline).
  "culture-club-karma-chameleon": {
    intro: "Culture Club's 1983 single from Colour by Numbers, sung by Boy George. Number one in the UK and on the US Billboard Hot 100.",
    reviews: [],
    facts: [
      { label: "Out", value: "5 September 1983 (UK)" },
      { label: "Album", value: "Colour by Numbers (1983)" },
      { label: "Label", value: "Virgin" },
      { label: "Written by", value: "Boy George, Jon Moss, Mikey Craig, Roy Hay, Phil Pickett" },
      { label: "Produced by", value: "Steve Levine" },
      { label: "Charts", value: "Number 1 in the UK and the US" },
    ],
    inItLabel: "By",
    inIt: [{ name: "Culture Club" }, { name: "Boy George", note: "Sang it" }],
    since: [],
    sources: ["Wikipedia: Karma Chameleon", "Our Library publications (no reviews or mentions yet)"],
  },
  videodrome: {
    intro: "David Cronenberg's 1983 film about a cable-TV boss in Toronto who finds a strange broadcast. Debbie Harry plays Nicki Brand, a radio host.",
    film: { id: "v8BUXKcp8zE", title: "Videodrome (1983) - the original trailer", channel: "Arrow Video" },
    reviews: [],
    facts: [
      { label: "Out", value: "4 February 1983" },
      { label: "Written and directed by", value: "David Cronenberg" },
      { label: "Released by", value: "Universal Pictures" },
    ],
    inIt: [{ name: "James Woods", note: "Max Renn" }, { name: "Debbie Harry", note: "Nicki Brand" }, { name: "Sonja Smits", note: "Bianca O'Blivion" }],
    since: [],
    sources: ["Wikipedia: Videodrome", "Our Library publications (no reviews or mentions yet)"],
  },
  "junior-vasquez-get-your-hands-off-my-man": {
    intro: "Junior Vasquez's 1994 club record, with X on the B-side; both came out in Sound Factory mixes.",
    reviews: [],
    facts: [
      { label: "Out", value: "7 May 1994" },
      { label: "Label", value: "Tribal America / I.R.S. Records" },
      { label: "B-side", value: "'X' (Sound Factory Mix)" },
      { label: "Produced and written by", value: "Junior Vasquez" },
    ],
    inItLabel: "By",
    inIt: [{ name: "Junior Vasquez" }],
    since: [],
    sources: ["Wikipedia: Junior Vasquez", "The release on YouTube (Universal Music Group) and its sleeve on Deezer", "Our Library publications (no reviews or mentions yet)"],
  },
  "junior-vasquez-x": {
    intro: "The B-side of Junior Vasquez's Get Your Hands Off My Man (1994), in its Sound Factory Mix.",
    reviews: [],
    facts: [
      { label: "Out", value: "7 May 1994, on Get Your Hands Off My Man" },
      { label: "Label", value: "Tribal America / I.R.S. Records" },
      { label: "Produced and written by", value: "Junior Vasquez" },
    ],
    inItLabel: "By",
    inIt: [{ name: "Junior Vasquez" }],
    since: [],
    sources: ["Wikipedia: Junior Vasquez", "The release on YouTube (Universal Music Group) and its sleeve on Deezer", "Our Library publications (no reviews or mentions yet)"],
  },
  "junior-vasquez-if-madonna-calls": {
    intro: "Junior Vasquez's 1996 club record, made after his falling-out with Madonna. Number 2 on Billboard's dance club chart and number 24 in the UK.",
    reviews: [],
    facts: [
      { label: "Out", value: "7 June 1996 (US)" },
      { label: "Label", value: "Groovilicious" },
      { label: "Charts", value: "US Dance Club Songs 2, UK Singles 24, UK Dance 5" },
    ],
    inItLabel: "By",
    inIt: [{ name: "Junior Vasquez" }],
    since: [],
    sources: ["Wikipedia: If Madonna Calls", "Wikipedia: Junior Vasquez", "Our Library publications (no reviews or mentions yet)"],
  },
  "funny-girl": {
    intro: "William Wyler's 1968 film of the Broadway musical about Fanny Brice. Barbra Streisand, in her first film, won the Oscar for best actress.",
    film: { id: "qzOFC4XiqL0", title: "Funny Girl (1968) - the trailer", channel: "Rotten Tomatoes Classic Trailers" },
    reviews: [],
    facts: [
      { label: "Out", value: "1968" },
      { label: "Directed by", value: "William Wyler" },
      { label: "Oscar", value: "Best actress, 1969 (shared with Katharine Hepburn)" },
    ],
    inIt: [{ name: "Barbra Streisand", note: "Fanny Brice" }, { name: "Omar Sharif", note: "Nick Arnstein" }],
    since: [],
    sources: ["Wikipedia: Funny Girl (film)", "Wikipedia: Barbra Streisand", "Our Library publications (no reviews or mentions yet)"],
  },
  "barbra-streisand-live-at-the-bon-soir": {
    intro: "Barbra Streisand at 20, taped over three nights at the Bon Soir on West 8th Street in November 1962 for what should have been her first album. Columbia shelved it; it came out 60 years later.",
    reviews: [],
    facts: [
      { label: "Recorded", value: "5-7 Nov 1962, the Bon Soir, New York" },
      { label: "Out", value: "4 Nov 2022, Columbia" },
      { label: "Tracks", value: "24" },
      { label: "Produced by", value: "Barbra Streisand, Jay Landers, Martin Erlichman" },
    ],
    inItLabel: "Sung by",
    inIt: [{ name: "Barbra Streisand" }],
    since: [],
    sources: ["Wikipedia: Live at the Bon Soir", "Our Library publications (no reviews or mentions yet)"],
  },
  // Living people baseline, run 10 Dec 2026 (rule 6: a work without a page gets one on its kind's baseline).
  "marilyn-calling-your-name": {
    intro: "Marilyn's first hit, a 1983 single on Mercury that went to number 4 in the UK in December 1983.",
    reviews: [],
    facts: [
      { label: "Out", value: "1983" },
      { label: "Label", value: "Mercury" },
      { label: "Written by", value: "Marilyn, Paul Caplin" },
      { label: "Produced by", value: "Clive Langer, Alan Winstanley" },
      { label: "Charts", value: "Number 4 in the UK" },
    ],
    inItLabel: "By",
    inIt: [{ name: "Marilyn" }],
    since: [],
    sources: ["Wikipedia: Calling Your Name", "Wikipedia: Marilyn (singer)", "Our Library publications (no reviews or mentions yet)"],
  },
  rize: {
    intro: "David LaChapelle's 2005 documentary about clowning and krumping, two dance styles from South Central Los Angeles, and the Battlezone contest where they meet.",
    film: { id: "xmqKlVaKvE4", title: "Rize (2005) - the trailer", channel: "David Coelho" },
    reviews: [],
    facts: [
      { label: "Out", value: "24 June 2005 (US)" },
      { label: "Directed by", value: "David LaChapelle" },
      { label: "Released by", value: "Lions Gate Films" },
      { label: "Running time", value: "86 minutes" },
    ],
    inIt: [{ name: "Tommy the Clown", note: "Himself" }, { name: "Lil' C", note: "Himself" }, { name: "Miss Prissy", note: "Herself" }],
    since: [],
    sources: ["Wikipedia: Rize (film)", "Our Library publications (no reviews or mentions yet)"],
  },
  "grace-jones-nightclubbing": {
    intro: "Grace Jones's 1981 album, made with the Compass Point band in the Bahamas. Widely seen as her best album; it has Pull Up to the Bumper and her takes on Iggy Pop's Nightclubbing and Libertango.",
    reviews: [],
    facts: [
      { label: "Out", value: "11 May 1981" },
      { label: "Label", value: "Island" },
      { label: "Recorded at", value: "Compass Point Studios, the Bahamas" },
      { label: "Produced by", value: "Chris Blackwell, Alex Sadkin" },
      { label: "Cover", value: "Jean-Paul Goude" },
      { label: "Charts", value: "UK 35, US 32" },
    ],
    inItLabel: "By",
    inIt: [{ name: "Grace Jones" }],
    since: [],
    sources: ["Wikipedia: Nightclubbing (Grace Jones album)", "Our Library publications (no reviews or mentions yet)"],
  },
  "grace-jones-slave-to-the-rhythm": {
    intro: "Grace Jones's 1985 concept album: eight takes on one song, Slave to the Rhythm, produced by Trevor Horn.",
    reviews: [],
    facts: [
      { label: "Out", value: "28 October 1985" },
      { label: "Label", value: "Island / ZTT" },
      { label: "Produced by", value: "Trevor Horn" },
      { label: "Written by", value: "Bruce Woolley, Trevor Horn, Stephen Lipson, Simon Darlow" },
      { label: "Charts", value: "UK 12" },
    ],
    inItLabel: "By",
    inIt: [{ name: "Grace Jones" }],
    since: [],
    sources: ["Wikipedia: Slave to the Rhythm (Grace Jones album)", "Our Library publications (no reviews or mentions yet)"],
  },
  "a-view-to-a-kill": {
    intro: "The 1985 James Bond film, Roger Moore's last as Bond. Grace Jones plays May Day, Max Zorin's lover and henchwoman.",
    film: { id: "_8FEJSxlzTY", title: "A View to a Kill (1985) - the trailer", channel: "Sidemor John" },
    reviews: [],
    facts: [
      { label: "Out", value: "24 May 1985 (US)" },
      { label: "Directed by", value: "John Glen" },
      { label: "Made by", value: "Eon Productions, United Artists" },
    ],
    inIt: [{ name: "Roger Moore", note: "James Bond" }, { name: "Christopher Walken", note: "Max Zorin" }, { name: "Tanya Roberts", note: "Stacey Sutton" }, { name: "Grace Jones", note: "May Day" }],
    since: [],
    sources: ["Wikipedia: A View to a Kill", "Our Library publications (no reviews or mentions yet)"],
  },
  "grace-jones-bloodlight-and-bami": {
    intro: "Sophie Fiennes's 2017 documentary about Grace Jones: at home with her family in Jamaica, making her album Hurricane and on stage in Paris and New York.",
    film: { id: "_6Lq_xr8MIY", title: "Grace Jones: Bloodlight and Bami - the official trailer", channel: "Trafalgar Releasing" },
    reviews: [],
    facts: [
      { label: "First shown", value: "Toronto International Film Festival, 7 September 2017" },
      { label: "Out", value: "27 October 2017 (UK)" },
      { label: "Directed by", value: "Sophie Fiennes" },
      { label: "Running time", value: "115 minutes" },
    ],
    inIt: [{ name: "Grace Jones", note: "Herself" }],
    since: [],
    sources: ["Wikipedia: Grace Jones: Bloodlight and Bami", "Our Library publications (no reviews or mentions yet)"],
  },
  "iggy-pop-the-idiot": {
    intro: "Iggy Pop's first solo album, 1977, produced by David Bowie, who wrote the songs with him. Nightclubbing is on side one.",
    reviews: [],
    facts: [
      { label: "Out", value: "18 March 1977" },
      { label: "Label", value: "RCA" },
      { label: "Produced by", value: "David Bowie" },
      { label: "Recorded at", value: "Château d'Hérouville, Musicland Studios Munich; mixed at Hansa, Berlin" },
      { label: "Charts", value: "UK 30, US 72" },
    ],
    inItLabel: "By",
    inIt: [{ name: "Iggy Pop" }, { name: "David Bowie", note: "Produced it, wrote the songs with Iggy" }],
    since: [],
    sources: ["Wikipedia: The Idiot (album)", "Our Library publications (no reviews or mentions yet)"],
  },
  moonstruck: {
    intro: "Norman Jewison's 1987 romantic comedy set in Brooklyn. Cher plays Loretta Castorini, a widowed bookkeeper, and won the Oscar for best actress.",
    film: { id: "cYsLiOQdBeA", title: "Moonstruck (1987) - the trailer", channel: "Trailer World" },
    reviews: [],
    facts: [
      { label: "Out", value: "18 December 1987 (US)" },
      { label: "Directed by", value: "Norman Jewison" },
      { label: "Written by", value: "John Patrick Shanley" },
      { label: "Released by", value: "MGM" },
    ],
    inIt: [{ name: "Cher", note: "Loretta Castorini" }, { name: "Nicolas Cage", note: "Ronny Cammareri" }, { name: "Olympia Dukakis", note: "Rose Castorini" }, { name: "Danny Aiello", note: "Johnny Cammareri" }],
    since: [],
    sources: ["Wikipedia: Moonstruck", "Wikipedia: Cher", "Our Library publications (no reviews or mentions yet)"],
  },
  "cher-believe": {
    intro: "Cher's 1998 dance-pop single, the song that made the 'Cher effect' (Auto-Tune on the voice) famous. Number one in the UK and the US, and her only Grammy.",
    reviews: [],
    facts: [
      { label: "Out", value: "19 October 1998" },
      { label: "Label", value: "Warner Bros." },
      { label: "Produced by", value: "Mark Taylor, Brian Rawling" },
      { label: "Charts", value: "Number 1 in the UK (7 weeks) and the US" },
      { label: "Grammy", value: "Best Dance Recording" },
      { label: "Video", value: "Nigel Dick" },
    ],
    inItLabel: "By",
    inIt: [{ name: "Cher" }],
    since: [],
    sources: ["Wikipedia: Believe (Cher song)", "Our Library publications (no reviews or mentions yet)"],
  },
  "george-michael-freedom-90": {
    intro: "George Michael's 1990 single. He would not appear in the video, so David Fincher filmed Naomi Campbell, Linda Evangelista, Christy Turlington, Cindy Crawford and Tatjana Patitz lip-syncing it.",
    reviews: [],
    facts: [
      { label: "Out", value: "October 1990 (US), 3 December 1990 (UK)" },
      { label: "Album", value: "Listen Without Prejudice Vol. 1" },
      { label: "Written and produced by", value: "George Michael" },
      { label: "Charts", value: "US 8, UK 28" },
      { label: "Video", value: "David Fincher" },
    ],
    inIt: [{ name: "George Michael", note: "Wrote it, sang it" }, { name: "Naomi Campbell", note: "In the video" }, { name: "Linda Evangelista", note: "In the video" }, { name: "Christy Turlington", note: "In the video" }, { name: "Cindy Crawford", note: "In the video" }],
    since: [],
    sources: ["Wikipedia: Freedom! '90", "Our Library publications (no reviews or mentions yet)"],
  },
  "b-52-s-bouncing-off-the-satellites": {
    intro: "The B-52's fourth album, 1986, with a cover painted by Kenny Scharf. Summer of Love went to number 3 on Billboard's dance chart.",
    reviews: [],
    facts: [
      { label: "Out", value: "8 September 1986" },
      { label: "Label", value: "Warner Bros. (US), Island (Europe)" },
      { label: "Produced by", value: "Tony Mansfield" },
      { label: "Cover painting", value: "Kenny Scharf" },
      { label: "Charts", value: "US 85, UK 74" },
    ],
    inItLabel: "By",
    inIt: [{ name: "The B-52's" }, { name: "Kenny Scharf", note: "Painted the cover" }],
    since: [],
    sources: ["Wikipedia: Bouncing Off the Satellites", "Our Library publications (no reviews or mentions yet)"],
  },
  "kenny-scharf-when-worlds-collide": {
    intro: "A 2020 documentary about Kenny Scharf, from the East Village and Club 57 with Keith Haring to his painting today, directed by Max Basch and his daughter Malia Scharf.",
    film: { id: "nDO7vVHykkc", title: "Kenny Scharf: When Worlds Collide - the trailer", channel: "Moviefone" },
    reviews: [],
    facts: [
      { label: "Out", value: "2020" },
      { label: "Directed by", value: "Max Basch, Malia Scharf" },
    ],
    inIt: [{ name: "Kenny Scharf", note: "Himself" }],
    since: [],
    sources: ["Wikipedia: Kenny Scharf", "Our Library publications (no reviews or mentions yet)"],
  },
  "kramer-vs-kramer": {
    intro: "Robert Benton's 1979 film about a divorce and a custody fight in New York. Meryl Streep plays Joanna Kramer and won the Oscar for best supporting actress.",
    film: { id: "OXw67SqTtNg", title: "Kramer vs. Kramer (1979) - the trailer", channel: "Umbrella Entertainment" },
    reviews: [],
    facts: [
      { label: "Out", value: "19 December 1979 (US)" },
      { label: "Written and directed by", value: "Robert Benton, from Avery Corman's novel" },
      { label: "Released by", value: "Columbia Pictures" },
    ],
    inIt: [{ name: "Dustin Hoffman", note: "Ted Kramer" }, { name: "Meryl Streep", note: "Joanna Kramer" }, { name: "Justin Henry", note: "Billy Kramer" }, { name: "Jane Alexander", note: "Margaret Phelps" }],
    since: [],
    sources: ["Wikipedia: Kramer vs. Kramer", "Our Library publications (no reviews or mentions yet)"],
  },
  "iron-lady": {
    intro: "Phyllida Lloyd's 2011 film about Margaret Thatcher. Meryl Streep plays Thatcher and won her third Oscar, for best actress.",
    film: { id: "9CR4l-OHwnI", title: "The Iron Lady (2011) - the trailer", channel: "TrailersPlaygroundHD" },
    reviews: [],
    facts: [
      { label: "Out", value: "6 January 2012 (UK), 19 January 2012 (US)" },
      { label: "Directed by", value: "Phyllida Lloyd" },
      { label: "Written by", value: "Abi Morgan" },
    ],
    inIt: [{ name: "Meryl Streep", note: "Margaret Thatcher" }, { name: "Jim Broadbent", note: "Denis Thatcher" }, { name: "Olivia Colman", note: "Carol Thatcher" }],
    since: [],
    sources: ["Wikipedia: The Iron Lady (film)", "Our Library publications (no reviews or mentions yet)"],
  },
  "strange-history-of-don-t-ask-don-t-tell": {
    intro: "World of Wonder's 2011 documentary for HBO on the history of the US military's Don't Ask, Don't Tell policy. Directed by Fenton Bailey and Randy Barbato; Gabriel Rotello is one of the producers.",
    film: { id: "9O9AOrFHt0U", title: "The Strange History of Don't Ask, Don't Tell - the trailer", channel: "HBODocs" },
    reviews: [],
    facts: [
      { label: "Out", value: "2011, HBO" },
      { label: "Directed by", value: "Fenton Bailey, Randy Barbato" },
      { label: "Produced by", value: "Fenton Bailey, Randy Barbato, Mona Card, Gabriel Rotello" },
    ],
    inIt: [],
    since: [],
    sources: ["TV Guide: The Strange History of Don't Ask, Don't Tell, full cast and crew", "Gabriel Rotello's own site (TV productions)", "Our Library publications (no reviews or mentions yet)"],
  },
};

/** One clip for a story that has no film of its own, shown as "Watch the clip" (Lisa, 24 Nov 2026: Blondie with Tish & Snooky -
 *  "use 1", the Hall of Fame thank-you; it is also in the S05E10 AFTERPARTY playlist). */
const CLIPS: Record<string, NonNullable<ItemStory["film"]>> = {
  // Living people baseline, run 10 Dec 2026: the records' own videos.
  "marilyn-calling-your-name": { id: "tBbolfmVHJA", title: "Marilyn - Calling Your Name, the music video (1983)", channel: "The Marilyn Archives" },
  "grace-jones-nightclubbing": { id: "Tc1IphRx1pk", title: "Grace Jones - Pull Up to the Bumper, from Nightclubbing (the official video)", channel: "GraceJonesVEVO" },
  "grace-jones-slave-to-the-rhythm": { id: "Z0XLzIswI2s", title: "Grace Jones - Slave to the Rhythm (the video)", channel: "Oxygene 80" },
  "iggy-pop-the-idiot": { id: "T14C1JXXafA", title: "Iggy Pop - Nightclubbing, from The Idiot", channel: "Halloweenjack84" },
  "cher-believe": { id: "nZXRV4MezEw", title: "Cher - Believe (the official video)", channel: "Cher" },
  "george-michael-freedom-90": { id: "diYAc7gB-0A", title: "George Michael - Freedom! '90 (the official video)", channel: "georgemichaelVEVO" },
  // Howie Pyro's bands (Lisa, 28 Nov 2026).
  "d-generation": { id: "5owZfoGwdAs", title: "D Generation - No Way Out (the video)", channel: "Official D Generation" },
  "d-generation-no-way-out": { id: "5owZfoGwdAs", title: "D Generation - No Way Out (the video)", channel: "Official D Generation" },
  blessed: { id: "Hqzm_q-9gu8", title: "Walter Lure and Howie Pyro - The Blessed, live", channel: "Damaged Goods" },
  "blessed-deep-frenzy": { id: "b5ryldUFjuc", title: "The Blessed - Deep Frenzy (1979)", channel: "Daven Records" },
  // Dean Johnson's work (Lisa, 27 Nov 2026): Nelson Sullivan's own tape, the Velvet Mafia's video, the film's trailer.
  weenies: { id: "BswrxwRpoz8", title: "Dean and the Weenies - Bourgeois Boys, Pyramid Club, 1985", channel: "Nelson Sullivan's video archive" },
  "velvet-mafia": { id: "iIUGQ8_6Jh0", title: "Dean Johnson - Velvet Mafia (music video)", channel: "RYANISLANDfilms" },
  "mcqueen-2018-film": { id: "4OjX3ZbsfbU", title: "McQueen - official trailer", channel: "Bleecker Street" },
  "big-johnson": { id: "bwa1ttQbXJ8", title: "The Big Johnson - trailer", channel: "Freestyle Digital Media" },
  blondie: { id: "6rkbvphNFtw", title: "Debbie Harry thanks Tish & Snooky at Blondie's induction into the Rock and Roll Hall of Fame, 2006", channel: "Manic Panic",
    note: "At Blondie's induction in 2006, Debbie Harry thanks Tish & Snooky, the backing singers in Blondie's first line-up." },
};

const MERGED: Record<string, ItemStory> = { ...(AUTO as Record<string, ItemStory>), ...HAND };
for (const [slug, film] of Object.entries(CLIPS)) if (MERGED[slug] && !MERGED[slug]!.film) MERGED[slug] = { ...MERGED[slug]!, film };
// Search lines for pages whose story is the automatic one (search pages, 4 Dec 2026: Google sent a visitor to the
// Mapplethorpe film, whose description was only the row note "Fenton and Randy's documentary, launched at LACMA").
const SEARCH_LINES: Record<string, string> = {
  "mapplethorpe-look-at-the-pictures": "Fenton Bailey and Randy Barbato's 2016 film about the photographer Robert Mapplethorpe.",
};
for (const [slug, search] of Object.entries(SEARCH_LINES)) if (MERGED[slug] && !MERGED[slug]!.search) MERGED[slug] = { ...MERGED[slug]!, search };
export const ITEM_STORIES: Record<string, ItemStory> = MERGED;
