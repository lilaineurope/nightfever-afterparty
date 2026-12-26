// Person pages (Lisa, 20 Nov 2026: "setup the page with quotes as well", Kim Hastreiter first): living people the guests talk
// about get a fuller A–Z page, built like the In memoriam pages - a short story, a wall of what the guests said about them
// (each quote with its play-from timestamp), their story, who they lifted up and their rooms. Sits above the usual card sections.
// Quotes are cleaned-up lines from the episode transcripts: max two per guest, show Lisa new quotes before they go live.
// Facts: Wikipedia (read 20 Nov 2026) and the episodes.
import type { MemoriamQuote } from "@/data/memoriam";

/** A living performer's tour (Lisa, 13 Dec 2026: "can we add a tour and ticket sales an link to bianca's website box").
 *  `dates` are [YYYY-MM-DD, city, venue], from the tour announcement named in the profile's sources; shows that have
 *  passed drop off the page by themselves. The two outside links are on purpose: Lisa asked for them on this box. */
export type PersonTour = {
  /** The name the box uses ("Billy on tour", "Billy's website") when the page has no `first`, or a better one ("Boy George & Culture Club"). */
  who?: string;
  /** A heading in place of "<who> on tour" (Philip Glass: concerts of his music for his 90th birthday). */
  heading?: string;
  name: string;
  note?: string;
  tickets: string;
  /** Their own website; left out when there is none we can vouch for (then no website button). */
  site?: string;
  /** Who sells the tickets when it is not their own site (Philip Glass: the concert hall). */
  seller?: string;
  dates: [string, string, string][];
};

/** An organisation page as a zine front page with a family tree (Lisa, 13 Dec 2026, House of Magnifique: "option d but i want
 *  a family tree", picked "d2"): masthead, the lead photo (a REAL photo of a room or ball the house walked, from that page's
 *  portrait - never a drawn one), the story with one guest quote pulled out, and the family tree beside it (house mother /
 *  father on top, the children under them), then the other houses on the floor in a film strip, Headlines (the story
 *  timeline), the other quotes and Where to find them (rooms, clubs, balls). Every name is an A–Z name. */
export type OrgHouse = {
  /** The paper's name across the top, e.g. "The Magnifiques". */
  masthead: string;
  /** Dateline: kind, place and years ("Voguing house", "New York", "Late 80s"). */
  kind: string;
  where: string;
  when: string;
  /** The A–Z slug whose real photo leads the front page (a person portrait or club photo with a credit). */
  lead: string;
  /** Which quote in `said` is pulled out on the front page (the rest stay in "What the guests say"). */
  pull: number;
  /** The tree: [A–Z name, role]. Parents first (mother, father, founders), then the children of the house. */
  parents: [string, string][];
  children: [string, string][];
  /** The other houses on the floor (sister houses, rivals at the same balls). */
  houses: string[];
};

export type PersonProfile = {
  /** "Kim's story" - used when the first name isn't what people call them. */
  first?: string;
  /** One or two sentences, also the page description. */
  story: string;
  /** [year, line, url, source] (SEO fix 1, Lisa 21 Dec 2026: "dated facts with one outside source each"): the 4th
   *  element names where the fact comes from, printed small under the line as plain text - never a link (outside-links rule).
   *  [year, line] - or [year, line, url] when Lisa asks for that line to open where it can be watched (Cornelia Guest's
   *  Nikki Haskell Show episode on Prime Video, Lisa 24 Nov 2026). Not a "Read more": the line itself is the link. */
  timeline: ([string, string] | [string, string, string] | [string, string, string | undefined, string])[];
  liftedUp: string[]; // people they gave a start
  rooms: string[]; // magazines, clubs, nights, places
  said: MemoriamQuote[];
  /** More links under the rooms (Lisa, 27 Nov 2026, top Google search pages): a heading and A–Z names. */
  also?: { heading: string; names: string[] };
  /** "On film" (Lisa, 27 Nov 2026, Clara: "make a playlist on youtube and put a video box on the page"): videos about them,
   *  played in the page's video jukebox; `playlist` is our AFTERPARTY YouTube playlist of the same videos, once it exists. */
  /** `at`: the A–Z places the video was filmed at, as its YouTube description names them (Lisa, 5 Dec 2026, living people
   *  baseline rule 5: "a video says 'at the pyramid club' hence ... add to pyramid club"): each of those pages shows it too. */
  /** Music pages (Lisa, 12 Dec 2026: "add a YouTube box ... to the music page"): `kind` groups the videos in the YouTube box
   *  ("Music video" = their own videos and songs, "On stage" = filmed by others in the clubs), `by` is the YouTube channel
   *  that posted it, as YouTube names it. `thumb` is filled in on the server from src/assets/yt-thumbs/<id>.webp. */
  videos?: { id: string; title: string; at?: string[]; kind?: "Music video" | "On stage"; by?: string; thumb?: string | undefined }[];
  playlist?: string;
  /** Work tile -> video (Lisa, 5 Dec 2026, living people baseline on Lahoma: "add a youtube video box next to it with that
   *  video and add that little pink play button to the work box item"): the work's name as its tile shows it -> a video id
   *  from `videos`. The tile gets the pink ▶, which plays that video in the "<first> on film" box next to the work. */
  workVideos?: Record<string, string>;
  /** Work groups shown first, in this order (e.g. ["Music"]); the rest keep their usual order (Lisa, 12 Dec 2026, Fenton). */
  workFirst?: string[];
  /** Works shown in a group of their own (work name -> group heading), e.g. World of Wonder as "Production company". */
  workGroup?: Record<string, string>;
  /** No longer needed: since 13 Dec 2026 (Lisa, baseline) no work box on any page has the subtitle line under its
   *  heading. Was Bianca Del Rio's "just say bianca's work without the subtitle". */
  workNoNote?: boolean;
  /** "<first> on tour" box (Lisa, 13 Dec 2026, Bianca Del Rio): coming shows, tickets and the person's own site. */
  tour?: PersonTour;
  /** Organisation pages: the zine front page with the family tree (OrgHouse). */
  house?: OrgHouse;
  /** A Jukebox box (Lisa, 28 Nov 2026, petting zoo party: "add to petting zoo page, the jukebox"): no film of the night
   *  exists, so the page turns on the AFTERPARTY Jukebox of the episode it comes from (/jukebox?afterparty=<id>). */
  jukebox?: string;
  /** false: a night or event page skips its club's "<club> in the Library" box (Lisa, 28 Nov 2026, petting zoo party: the Tunnel's
   *  Last Supper poster is another night, "shouldn't be on the petting zoo party page"). */
  venueLibrary?: false;
  /** Lisa's rule is two quotes per guest; a page can go higher when she says so (Kim: Mickey x3, Lisa 21 Nov 2026). */
  maxPerGuest?: number;
  /** MUSIC PAGES (Lisa, 11 Dec 2026, The Fabulous Pop Tarts: "we need to build poptarts properly first"): a band's own
   *  records, oldest first, each an LP sleeve (styleguide: music = LP) in "<first>'s records"; the one marked `head` is
   *  taped into the page header next to the name card. Release facts from a record database, named in `source` - never
   *  guessed. The sleeve is the real one from src/data/song-sleeves.json (key "<band> – '<title>'"); without it the LP
   *  shows its stamp on plain paper, never invented art. `video`: a YouTube id from `videos` - the sleeve gets the pink ▶. */
  records?: MusicRecord[];
  /** Facts on the header's name card (music pages): [label, text], names in the text link to their pages. */
  facts?: [string, string][];
  /** "<first> in pictures" (music pages, Lisa 12 Dec 2026: "add ... a picture gallery to the music page"): REAL pictures
   *  only - sleeves' backs, labels, press sheets, flyers, photos - each a file in src/assets/music-pictures, a caption and
   *  where it comes from. `src` is filled in on the server. Nothing drawn, nothing tilted. */
  pictures?: MusicPicture[];
};

export type MusicPicture = {
  /** File name in src/assets/music-pictures (webp, at most 800 px). */
  file: string;
  /** The record it belongs to, shown first in plain bold (a title like "New York City Beat" would otherwise link "New York"). */
  record?: string;
  /** What it is - names in it link to their pages. */
  caption: string;
  /** Where the picture comes from, e.g. "Discogs (release 1256462)". */
  credit: string;
  src?: string | undefined;
};

export type MusicRecord = {
  title: string;
  year: string;
  /** "Single", "Album" - what it was; the LP tag shows it. */
  kind: string;
  label: string;
  /** Catalogue number, as printed. */
  cat?: string;
  /** One line on the record: who is on it, how it comes up on the show. */
  line?: string;
  source: string;
  video?: string;
  head?: boolean;
  /** Filled in on the server (card-view.server.ts): the real sleeve and its credit, when song-sleeves.json has one. */
  sleeve?: { src: string; credit: string } | undefined;
};

export const PERSON_PROFILES: Record<string, PersonProfile> = {
  // Top Google search pages, round 3 (Lisa, 28 Nov 2026: "do all 1-5"). Facts: the episodes and Open Library (her books).
  // Left out under the living-people rule: the topless invitation story (S05E07b 00:45:12).
  "jenny-go-getter": {
    first: "Jenny",
    story:
      "One of the first Tunnel kids in the basement, and Really Denise's party partner: the two of them were on a million invitations together. Today she writes novels as Jennifer Banash, among them White Lines, about a teenager's nights in the clubs of 1980s New York.",
    timeline: [
      ["Late 1980s", "One of the Tunnel kids in the basement, with Really Denise, Michael Tronn, Magenta and Oliver Twisted"],
      ["Late 1980s", "Throws parties at the Tunnel with Really Denise, among them a petting zoo in the basement, with bales of hay and Zaldy dancing in a cage as a zebra"],
      ["2006", "First novel as Jennifer Banash: Hollywoodland, an American fairy tale"],
      ["2008", "The Elite, the first of three books in a series for teenagers from Berkley JAM"],
      ["2013", "White Lines: seventeen-year-old Caitlin's nights in the clubs of 1980s New York"],
      ["2015", "Silent Alarm"],
      ["2023", "The Rise and Fall of Ava Arcana"],
      ["2024", "The Essential Elizabeth Stone"],
      ["Today", "Also a ghostwriter and editor; offers to edit Really Denise's book for free"],
    ],
    liftedUp: [],
    rooms: ["The Tunnel"],
    said: [
      { episode: "s06e06", who: "James St. James", time: "00:11:35", context: "The Tunnel kids in the basement, before the club kids", quote: "Back before it was the club kids, when it was the Tunnel kids, and they were all in the basement, and it was a group of young kids... Really Denise, Jenny Go-Getter, Oliver Twisted, Harley Quinn, Fuchsia Dahl, a number of those kids." },
      { episode: "s05e07b", who: "James St. James", time: "00:44:03", context: "James asks Really Denise about the parties she threw with Jenny", quote: "You were on a million invitations, you and Jenny Go-Getter, where it was always Really Denise and Jenny Go-Getter, and you were always sort of paired together." },
      { episode: "s05e07b", who: "Really Denise", time: "00:44:23", context: "Their favourite party: the petting zoo in the Tunnel basement", quote: "The favorite party I ever did with Jenny was the petting zoo. So we decided we were going to do a petting zoo party in the basement. I found this flower shop in the flower district that had hay, and I had them deliver bales of hay into the basement of the Tunnel." },
      { episode: "s05e07b", who: "Really Denise", time: "00:53:57", context: "Jenny today: Jennifer Banash, novelist, ghostwriter and editor", quote: "You mentioned Jenny Go-Getter earlier. I'm still friendly with her... Jenny got in touch with me and said, Denise, I'll edit your book for free. She's written four YA novels, which is young adult novels. Her day job is as a ghostwriter and an editor." },
    ],
    also: { heading: "The Tunnel kids", names: ["Really Denise", "Michael Tronn", "Magenta", "Julie Jewels", "Oliver Twisted", "Harley Quinn (Tunnel kid)", "Fuchsia Dahl", "Zaldy", "Stephan Lupino"] },
    // Already in the S05E07b AFTERPARTY playlist.
    // Living people baseline, run 1 (Lisa 5 Dec 2026: "apply baseline to all people pages"): videos found on YouTube 6 Dec 2026,
    // each description read; `at` = the A–Z places the description names (the video shows on those pages too).
    // Lisa's YouTube playlist, same order, PUBLIC since 6 Dec 2026 (decision card: "Make all 7 public").
    playlist: "https://www.youtube.com/playlist?list=PLI346pL_fi-U",
    videos: [
      { id: "j164z_j1U-U", title: "Jennifer Banash on the feminist stories in her books and her life (You, Me, and The Girls Podcast)" },
      { id: "Ezn9QafwkzE", title: "Caroline Leavitt talks with Jennifer Banash about her new novel (A Mighty Blaze)" },
      { id: "XxWwXkNghlM", title: "Caroline Leavitt talks with Jennifer Banash (A Mighty Blaze)" },
      { id: "bBR6odYzELM", title: "Jennifer Banash on The Elite and In Too Deep" },
      { id: "IfbdBHySwVI", title: "In Too Deep - the book trailer (2009)" },
      { id: "W_V9im-cwdM", title: "Simply Irresistible - the book trailer (2009)" },
    ],
    workVideos: { "In Too Deep (Jennifer Banash)": "IfbdBHySwVI", "Simply Irresistible (Jennifer Banash)": "W_V9im-cwdM", "The Elite (Jennifer Banash)": "bBR6odYzELM" },
  },

  // Lisa, 28 Nov 2026 on the House of Xtravaganza page: "love ball and voguing needs a picture and a page", and "Haoui Montaug
  // no entiendes needs picture and it's own page". Facts: Wikipedia (Susanne Bartsch, Vogue (dance), Haoui Montaug), FIT's
  // Fashion Underground, the CFDA, Gallery 98's cards and the episodes. Pictures are real: no Gemini.
  // Lisa, 28 Nov 2026 on Jim Fouratt's page: "christopher street needs picture and a page". A real 1970 picture, no Gemini.
  "christopher-street": {
    first: "Christopher Street",
    story:
      "The West Village street that runs from Sixth Avenue down to the Hudson: the Stonewall Inn, Sheridan Square and, at its end, the piers where the sunbathers, the artists and later the ball kids all went. Jayne County sat on its steps in the 60s and marched up and down it the night of Stonewall; Michelle Visage met Willi Ninja on its piers.",
    timeline: [
      ["1960s", "The place to hang out, Jayne County says: sit on a step and wait for something to happen"],
      ["28 June 1969", "The Stonewall uprising at the Stonewall Inn, 53 Christopher Street"],
      ["28 June 1970", "The first Christopher Street Liberation Day march, a year after Stonewall"],
      ["1970s", "Sunbathing on the piers at the end of the street, in Christopher Makos's pictures"],
      ["1980s", "The ball kids meet on the pier; Michelle Visage meets Willi Ninja there"],
      ["2016", "The Stonewall National Monument"],
    ],
    liftedUp: [],
    rooms: ["Stonewall Inn", "Sheridan Square", "Limelight"],
    said: [
      { episode: "s02e02", who: "Jayne County", time: "00:16:21", context: "Arriving in New York in the 60s: Christopher Street was where you went to sit on a step and wait for something to happen", quote: "When I went there in the 60s, Christopher Street was the place to hang out. Whether you wanted to stay with someone, or wanted to turn a trick, or whether you just didn't have anything to do, you just go to Christopher Street and sit on one of the steps and wait for something to happen." },
      { episode: "s02e02", who: "Jayne County", time: "00:43:55", context: "The Stonewall night: marching up and down Christopher Street between Sheridan Square and Greenwich Avenue with Jim Fouratt", quote: "We were just marching up and down Christopher Street, back and forth, because you didn't have any place to go once you marched down to Greenwich Avenue... screaming gay power, gay power, with a fist in the air." },
      { episode: "s02e01", who: "Michelle Visage", time: "00:11:50", context: "The night she first saw voguing, then met the ball kids at the Christopher Street piers", quote: "Dorothy clicked her heels three times and ended up in Kansas. I clicked my heels three times and ended up on Christopher Street." },
      { episode: "s02e01", who: "Michelle Visage", time: "00:11:59", context: "Meeting Caesar, Willie Ninja and the House of Magnifique on the piers", quote: "I met Caesar later on at the piers, at the Christopher Street piers... And then I went to the piers with them, and that's where I met Willie Ninja." },
      { episode: "s02e10", who: "Brian Belovitch", time: "00:13:00", context: "The first Limelight: a men-only disco on Seventh Avenue South at Christopher Street, before the church on Sixth Avenue", quote: "There was a Limelight on 7th Avenue, near a restaurant called Penny Feathers on the corner of 7th Avenue and Christopher Street. If you were a woman or a trans woman or a drag queen, you were not getting in." },
      { episode: "s02e11", who: "Richard Boch", time: "00:07:31", context: "His first apartment at Bleecker and Sullivan, in the middle of everything", quote: "At Bleecker and Sullivan, I was equidistant between CBGB's to the east, Christopher Street to the west, and Max's Kansas City to the north." },
      { episode: "s05e06", who: "Christopher Makos", time: "00:16:47", context: "Photographing the piers at the end of Christopher Street in the 70s", quote: "There's so many pictures of Peter Berlin down at the piers. I have pictures of Keith Haring and Juan, his boyfriend, down at the piers. Everybody used to go down to the piers sunbathing." },
      { episode: "s06e03", who: "Johnny Dynell", time: "00:37:56", context: "How he met the ball kids and became an Xtravaganza", quote: "I would meet the kids at the Garage years ago, the ball kids, and also on the pier. They were all on the pier, and I became an Xtravaganza." },
    ],
    videos: [
      { id: "cCqcvqkWQhc", title: "Chapter 1 | Stonewall Uprising | American Experience" },
      { id: "Krwi_i6x4ts", title: "Gay & Proud (1970): The First Christopher Street Liberation Day March" },
      { id: "tS990SCeQIE", title: "Queer Histories of the Piers | David Hammons: Day's End" },
      { id: "ftcvaJCKVjs", title: "Marsha P. Johnson and the Stonewall Rebellion: Crash Course Black American History #41" },
      { id: "kn9gHUwhAEQ", title: "Episode 304: Fenced Out" },
    ],
  },
  // Lisa, 28 Nov 2026 on the House of Xtravaganza page: "all the extravaganzas need a polaroid and a page".
  "david-ian-xtravaganza": {
    first: "David Ian",
    story:
      "A House of Xtravaganza ball kid who put the scene on a record: Elements of Vogue, a 1989 12-inch on Extravaganza Records, with mixes by David DePino and Johnny Dynell. Luis Xtravaganza Camacho remembers dancing with him from the Sound Factory at dawn to the Choice at noon, and back again.",
    timeline: [
      ["1980s", "Walks the balls with the House of Xtravaganza"],
      ["1989", "Elements of Vogue, mixed by David DePino and Johnny Dynell"],
      ["1991", "Love's Gonna Get You"],
      ["Later", "Sings on Johnny Dynell's Marie Montana"],
    ],
    liftedUp: [],
    rooms: ["Sound Factory", "The Choice", "House of Xtravaganza"],
    said: [
      { episode: "s01e08", who: "Luis Xtravaganza Camacho", time: "00:19:42", context: "A Sound Factory weekend that never ended: from the Factory at dawn to Richard Vasquez's after-hours club the Choice at noon, then back again", quote: "There was a night where me and David Ian were at the Sound Factory. We didn't get to the Sound Factory till like five, six in the morning, right? And so, you know, 12 in the afternoon, we jump in a cab, we go to the Choice." },
    ],
    videos: [
      { id: "987WYNZZX4k", title: "David Ian Xtravaganza - Elements of Vogue (David DePino Mix)" },
      { id: "MTTW14M1D0M", title: "David Ian Xtravaganza - Elements of Vogue (Johnny Dynell Mix)" },
      { id: "kvwOYRQ29Ys", title: "Marie Montana feat. David Ian Xtravaganza (Sveta & Tokoloshe Remix) - Johnny Dynell" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLHpZTdbrmAKY",
    workVideos: { "Elements of Vogue": "987WYNZZX4k" },
  },
  // Lisa, 28 Nov 2026 ("doesn't the polaroid show a different event? try to find out more online"; card "Warhol's show, Denise noted").
  // Facts: Andy Warhol's diary for Tuesday 17 Feb 1987 (warholstars.org: Benjamin coordinated it, Miles Davis's $5,000 outfit with gold
  // musical notes, "they even told me I walked too slow"); Wikipedia "Andy Warhol" (Koshin Satoh's show, his last public appearance).
  // Denise (S05E07b) doesn't remember the designer and dates her own start to 1988, so her show may have been another one.
  "fashion-show-at-the-tunnel": {
    first: "the show",
    story:
      "Andy Warhol's last public appearance: on Tuesday 17 February 1987 he walked the runway at the Tunnel for the Japanese designer Koshin Satoh, next to Miles Davis in a $5,000 suit stitched with gold musical notes. The show was coordinated by his assistant Benjamin Liu, and Warhol wrote in his diary that they told him he walked too slow. Five days later he was dead. Really Denise got her name backstage at a Tunnel fashion show, but she doesn't remember the designer and only started going out around 1988, so hers may have been another show.",
    timeline: [
      ["17 Feb 1987", "Andy Warhol and Miles Davis walk in Koshin Satoh's fashion show at the Tunnel, coordinated by Benjamin Liu"],
      ["22 Feb 1987", "Warhol dies after gallbladder surgery; the Tunnel show was his last public appearance"],
      ["c. 1988", "Backstage at a Tunnel fashion show, the MC turns Denise into Really Denise"],
    ],
    liftedUp: [],
    rooms: ["The Tunnel", "Nell's"],
    said: [
      { episode: "s05e01", who: "Nell Campbell", time: "00:33:14", context: "James says Nell's was the last place Andy went before he died; Nell puts him at the Tunnel show first", quote: "Tunnel fashion show, but the last place he partied was Nell's. He and I became pals in that time." },
      { episode: "s05e07b", who: "Really Denise", time: "00:37:10", context: "How Denise got her name, backstage at a Tunnel fashion show", quote: "I remember at the Tunnel, I was going to be in a fashion show. So the MC was going to announce all of us as we came out. So he came backstage to ask me what my name was... I just said, well, my name's really Denise, but he's like, that's it, Really Denise. And it stuck." },
      { episode: "s05e07b", who: "James St. James", time: "00:38:11", context: "James asks whether it was Warhol's show", quote: "Was that the fashion show that Andy Warhol's last, because didn't Andy Warhol die the night that he walked in a fashion show? I seem to remember." },
      { episode: "s05e07b", who: "Really Denise", time: "00:38:27", context: "Denise can't say whose show it was", quote: "That was before. I don't even recall who the fashion designer was, or what I was wearing. I literally only recall that's where I got my name." },
    ],
    also: { heading: "On the runway", names: ["Andy Warhol", "Miles Davis", "Really Denise", "Nell Campbell"] },
    venueLibrary: false,
  },
  // Lisa, 28 Nov 2026 on Stephan Lupino's page: "create foto for petting zoo party and create page". All from S05E07 part B.
  "petting-zoo-party": {
    first: "the petting zoo party",
    story:
      "Really Denise and Jenny Go-Getter's favourite party, in the basement of the Tunnel: bales of hay from a shop in the flower district, Zaldy dressed as a zebra dancing in a cage, and an invitation photographed by Stephan Lupino, with the two of them posing behind a cage they built. Probably a fire hazard, Denise says; James doubts anyone at the Tunnel worried.",
    timeline: [
      ["Late 1980s", "Really Denise and Jenny Go-Getter throw parties at the Tunnel"],
      ["Late 1980s", "Stephan Lupino shoots the invitation: the two of them behind a home-made cage"],
      ["The night", "Bales of hay in the Tunnel basement; Zaldy dances in a cage dressed as a zebra"],
    ],
    liftedUp: [],
    rooms: ["The Tunnel"],
    said: [
      { episode: "s05e07b", who: "Really Denise", time: "00:44:23", context: "Asked about her parties with Jenny Go-Getter at the Tunnel, she picks the petting zoo", quote: "The favorite party I ever did with Jenny was the petting zoo. We decided we were going to do a petting zoo party in the basement. I found this flower shop in the flower district that had hay, and I had them deliver bales of hay into the basement of the Tunnel." },
      { episode: "s05e07b", who: "Really Denise", time: "00:45:12", context: "Zaldy in the cage, and Stephan Lupino's invitation photo", quote: "I remember Zaldy dressed up as a zebra, and Zaldy was dancing in a cage in this outfit. Stephan Lupino took the picture for the invite. Jenny and I created this weird cage, and that was our invite." },
      { episode: "s05e07b", who: "James St. James", time: "00:45:03", context: "Denise says the hay was probably a fire hazard", quote: "I don't think they ever worried about fire hazard. I don't think they were really playing within the scope of the law." },
    ],
    also: { heading: "At the party", names: ["Really Denise", "Jenny Go-Getter", "Zaldy", "Stephan Lupino"] },
    jukebox: "s05e07b",
    venueLibrary: false,
  },
  // Top Google search pages 1 Dec 2026 (first click from Google, 23-29 Nov). Facts: S06E07 (Sally Randall) and S04E07
  // (James to Trey Speegle); no film of the show found online, so the page plays the S06E07 Jukebox. Max two quotes per guest.
  "club-crowd-on-the-oprah-winfrey-show": {
    first: "the club crowd on Oprah",
    story:
      "Elizabeth Saltzman flew James St. James, Michael Musto and friends to Chicago for it. With them were Sally Randall, Anita Sarko and Benjamin Liu. Oprah, just back from filming The Color Purple, signed autographs in the commercial breaks and paid them no attention. When someone in the audience asked what they did all day, Elizabeth said she woke up around noon and read her press clippings to see where she had been the night before, and the audience booed. The show ended up on The Worst of Oprah, which Sally is proud of, and James wrote his first column about it.",
    timeline: [
      ["1985", "Oprah Winfrey finishes filming The Color Purple; her Chicago show AM Chicago becomes The Oprah Winfrey Show"],
      ["The taping", "Elizabeth Saltzman takes James, Sally, Michael Musto, Anita Sarko and Benjamin Liu to Chicago"],
      ["On air", "\"What do you do during the day?\" Elizabeth's answer about her press clippings gets the audience booing"],
      ["After", "James writes a sample column about the trip, his first"],
      ["Later", "The show turns up on The Worst of Oprah"],
    ],
    liftedUp: [],
    rooms: ["The Oprah Winfrey Show"],
    said: [
      { episode: "s04e07", who: "James St. James", time: "00:53:56", context: "James to Trey Speegle, on the Downtown press of the 80s", quote: "I did Oprah with Sally Randall and Michael Musto and Anita and Elizabeth Saltzman. And one of the audience members asked, what do you do during the day? And Elizabeth Saltzman said, well, I wake up around noon and then look at my press clippings to see where I was last night. And that is sort of what it was at the time." },
      { episode: "s06e07", who: "Sally Randall", time: "00:21:38", context: "Sally on who got them to Chicago", quote: "Elizabeth Saltzman. Elizabeth Saltzman was the one who organized everything." },
      { episode: "s06e07", who: "Sally Randall", time: "00:21:57", context: "Sally on how it went", quote: "I do know that the show ended up on The Worst of Oprah. I was very proud of that." },
      { episode: "s06e07", who: "James St. James", time: "00:24:24", context: "James remembers Oprah in the breaks", quote: "Oprah had just come back after filming The Color Purple. During the commercials, she was signing her autograph in the books. She wouldn't pay any attention to us." },
    ],
    also: { heading: "On the show", names: ["Elizabeth Saltzman", "James St. James", "Sally Randall", "Michael Musto", "Anita Sarko", "Benjamin Liu", "Oprah Winfrey"] },
    jukebox: "s06e07",
  },
  // Facts: Museum at FIT, Fashion Underground (Balade de l'Amour at the Folies Bergère; RuPaul MC, Boy George sang, Mugler, Gaultier,
  // Alaïa; Jonathan Newhouse's catalogue), AP caption (19 Oct 1992), A Shaded View on Fashion (for AIDES), Susanne in S02E03.
  "balade-de-l-amour": {
    first: "the Balade de l'Amour",
    story:
      "Susanne Bartsch's Love Ball in Paris: a walk for love at the Folies Bergère on 19 October 1992, for the French AIDS charity AIDES. Susanne let everyone come out and do whatever they wanted: Jean Paul Gaultier and Thierry Mugler swapped jackets, Azzedine Alaïa carried Jean-Paul Goude on his back, and Mario Testino came in drag with five supermodels. RuPaul was master of ceremonies, Boy George sang, and Susanne says they raised $750,000 in one night.",
    timeline: [
      ["1989", "The first Love Ball at Roseland in New York"],
      ["1991", "Love Ball 2, again at Roseland"],
      ["19 Oct 1992", "The Balade de l'Amour at the Folies Bergère in Paris, for AIDES; RuPaul hosts, Boy George sings"],
      ["The night", "Gaultier and Mugler swap jackets, Alaïa carries Jean-Paul Goude, Mario Testino walks in drag with five supermodels"],
      ["After", "Jonathan Newhouse publishes a catalogue of the night"],
    ],
    liftedUp: [],
    rooms: ["Folies Bergère", "Love Ball"],
    said: [
      { episode: "s02e03", who: "Susanne Bartsch", time: "00:45:56", context: "After two Love Balls at Roseland, Susanne took it to Paris", quote: "That was in Paris at the Folies Bergère. That was another incredible, crazy, amazing event. I mean, French never did anything, and they all got together, and we raised $750,000 over there in that one night." },
      { episode: "s02e03", who: "Susanne Bartsch", time: "00:46:21", context: "What happened on stage", quote: "I had people come out and do whatever they wanted. Like Gaultier came out with Mugler, because you know they're competitors, so they exchanged jackets. Azzedine Alaïa was carrying Jean-Paul Goude on his back. Mario Testino was in drag with five supermodels, just strutting around." },
    ],
    also: { heading: "On the night", names: ["Susanne Bartsch", "RuPaul", "Boy George", "Jean Paul Gaultier", "Thierry Mugler", "Azzedine Alaïa", "Jean-Paul Goude", "Mario Testino", "Zaldy", "Mathu Andersen", "Kylie Minogue"] },
  },
  "love-ball": {
    first: "the Love Ball",
    story:
      "Susanne Bartsch's AIDS benefit at the Roseland Ballroom on 10 May 1989, with DIFFA: the Harlem ball houses walked their categories for the fashion world, and designers and stars judged. Willi Ninja and the House of Xtravaganza opened it, it raised about $400,000, and the legend goes that it was where Madonna first saw voguing.",
    timeline: [
      ["10 May 1989", "The first Love Ball at Roseland, with DIFFA: Willi Ninja and the Xtravaganzas open the night"],
      ["10 May 1989", "Marc Jacobs, André Leon Talley and Leigh Bowery among the judges; Michelle Visage walks with the House of Magnifique"],
      ["10 May 1989", "Zaldy and Mathu's House of Donna Karan wins with nude bodysuits that turn humans into aliens"],
      ["1989", "The night raises about $400,000 for DIFFA"],
      ["1991", "Love Ball II at Roseland"],
      ["19 Oct 1992", "The Balade de l'Amour, a Love Ball in Paris at the Folies Bergère, for AIDES"],
      ["2019", "Love Ball III, with the CFDA"],
    ],
    liftedUp: [],
    rooms: ["Roseland Ballroom", "DIFFA", "House of Xtravaganza", "House of Magnifique", "Voguing", "Balade de l'Amour"],
    said: [
      { episode: "s02e03", who: "Susanne Bartsch", time: "00:43:08", context: "Susanne on opening the first Love Ball with the ball houses", quote: "It's important to have the house ball community be part of it. And I mean, I never forget, I opened with Willi Ninja and the Xtravaganzas were opening a ball and people were crazy. They'd never seen anything like it. Because a lot of people didn't know about the house ball community." },
      { episode: "s02e03", who: "Susanne Bartsch", time: "00:46:40", context: "Susanne on the night itself", quote: "Well, everything was... Mario Testino came in drag. Mario Testino was in drag with five supermodels just strutting around." },
      { episode: "s02e01", who: "Michelle Visage", time: "00:32:00", context: "Michelle walked the first Love Ball with the House of Magnifique", quote: "And yeah, vogued with the Magnifiques and had my knee pads on, had my blonde ponytail on... We dressed ourselves because we weren't high profile like the other houses were." },
      { episode: "s02e01", who: "Michelle Visage", time: "00:32:21", context: "The judges of the first Love Ball", quote: "Things were starting to blow up because of voguing starting to blow up. So the judges were like Marc Jacobs and people like that that were judging this Love Ball. And I remember André Leon Talley and Leigh Bowery." },
      { episode: "s04e04", who: "Zaldy", time: "00:31:42", context: "The House of Donna Karan's bodysuits at the first Love Ball", quote: "(James: The first Love Ball, where you did that outfit... the House of Donna Karan... those nude illusion bodysuits with the blobs.) It was early 3D printing, where I actually molded all those things on fake bodies of ours, casted them, had them car-painted. It was like armor... let's transform from human to alien." },
      { episode: "s02e01", who: "James St. James", time: "00:33:03", context: "The legend of Madonna and the Love Ball", quote: "It was at the first Love Ball that Madonna was first exposed to vogue culture, is what the legend goes." },
    ],
    also: { heading: "On the night", names: ["Susanne Bartsch", "Willi Ninja", "Marc Jacobs", "André Leon Talley", "Leigh Bowery", "Mario Testino", "Zaldy", "Michelle Visage", "Laurie Pike", "Madonna"] },
    videos: [
      { id: "L9QEi3HoEuQ", title: "The celebrities assemble for Susanne Bartsch's Love Ball, 1989 (Nelson Sullivan)" },
      { id: "6106tuI6tnY", title: "The Love Ball at Roseland (Nelson Sullivan)" },
      { id: "KR1ZZFEEg9w", title: "1989 Legends of Vogue at Susanne Bartsch's Love Ball (The Ballroom History Nerd)" },
      { id: "odnaKLU8Kag", title: "Susanne Bartsch's Love Ball, 10 May 1989: the complete tape (Nelson Sullivan)" },
    ],
  },

  voguing: {
    first: "Voguing",
    story:
      "The dance of the Harlem ballroom houses: poses like a model on the cover of Vogue that, Luis Xtravaganza says, connected faster and faster until they became a dance. In the late 1980s it came downtown, to Red Zone, Mars and the Love Ball, and in 1990 the world saw it in Paris Is Burning and in Madonna's Vogue, with Jose and Luis Xtravaganza dancing.",
    timeline: [
      ["Early 70s", "Patricia Field goes to her first ball, in a Harlem brownstone"],
      ["1980s", "Poses hit like a magazine cover start to connect, faster and faster, into a dance"],
      ["1988", "Pat Field's House of Field ball: the fashion world meets the voguers downtown; Chi Chi Valenti writes Nations for Details"],
      ["1989", "The first Love Ball; at Mars the houses take over the first floor"],
      ["1989", "The first vogue records: Johnny Dynell's Elements of Vogue and Malcolm McLaren's Deep in Vogue"],
      ["1990", "Paris Is Burning, and Madonna's Vogue with Jose and Luis Xtravaganza"],
    ],
    liftedUp: [],
    rooms: ["House of Xtravaganza", "House of Magnifique", "House of Field", "Love Ball", "Red Zone", "Mars", "Paris Is Burning"],
    said: [
      { episode: "s01e08", who: "Luis Xtravaganza Camacho", time: "00:22:55", context: "Luis on how voguing grew out of poses", quote: "Vogue came a little bit later, and who could be the best Vogue model? And then butch queens started coming in and started voguing, but it was more like poses, hit a pose like in a magazine. And then the poses started to connect. Faster and faster and faster. And by the time me and Jose hit it, it was a dance. But in the beginning, Vogue was just poses." },
      { episode: "s01e08", who: "Luis Xtravaganza Camacho", time: "00:23:55", context: "From the cover of Vogue magazine to the dance", quote: "It's just like, who can be a fashion model on the cover of Vogue magazine? And then it just turned into Vogue. And so the girls would come out in these wonderful high-fashion outfits and just stand there and pose... And then, literally, as the years have gone by, the poses started to connect faster and faster and faster. And today it's so fast." },
      { episode: "s03e01", who: "Patricia Field", time: "00:21:24", context: "Pat's first ball, in a Harlem brownstone in the early 70s", quote: "And he got into voguing and he was the one who opened up my eyes to the existence of voguing... he invited me to come and I went. And that was my first experience in voguing and the vogue balls and all of that, early seventies." },
      { episode: "s03e01", who: "Patricia Field", time: "00:35:55", context: "Pat's own downtown ball, where fashion met the voguers", quote: "I was so inspired by the voguing balls. So it led me into making a House of Field, which was kind of a fashion house. (James: And the fashion community was meeting the voguing community for the first time.)" },
      { episode: "s02e01", who: "Michelle Visage", time: "00:18:45", context: "Michelle on her first time on the floor", quote: "I never intended to compete. I became a little bit of a local legend with voguing within the circle. And Caesar, my house father, is the one who... it was Fem Queen Vogue, and he just took my back and pulled me in. And my imposter syndrome just had no choice to leave, because once you're on the floor, you can't turn around." },
      { episode: "s06e03", who: "Johnny Dynell", time: "00:40:29", context: "The first vogue records, before Madonna", quote: "Then I did the record Elements of Vogue... So Malcolm's Deep in Vogue and my Elements of Vogue were the first vogue records... a year before the other one. Mine was '89." },
    ],
    also: { heading: "On the floor", names: ["Willi Ninja", "Luis Xtravaganza Camacho", "Jose Xtravaganza", "Michelle Visage", "Patricia Field", "Johnny Dynell", "Malcolm McLaren", "Madonna"] },
    videos: [
      { id: "XJ6fqQX_e9U", title: "How the LGBTQ community created voguing (Vox)" },
      { id: "RLzP6121dlo", title: "Willi Ninja" },
      { id: "Pwu-YJqDd0s", title: "Vogue history, old way (Wolfgang Busch, Art From The Heart Films)" },
      { id: "9s31QN7nq14", title: "Willi Ninja voguing in Diane Martel's 1990 short documentary House of Tres" },
    ],
  },

  "no-entiendes": {
    first: "No Entiendes",
    story:
      "Haoui Montaug's travelling cabaret and talent night, on Wednesdays at Danceteria from 1982 and later with DJ Anita Sarko as co-host. A young Madonna sang Everybody there in 1982, and the early Beastie Boys played it. It moved with Haoui, to the Palladium and to The World for its sixth anniversary.",
    timeline: [
      ["1982", "Wednesday nights at Danceteria; a young Madonna sings Everybody on its stage"],
      ["1983", "The Endless Cocktail Party card, drawn by Serge Clerc"],
      ["1984", "The second anniversary at Danceteria; Anita Sarko co-hosts"],
      ["1985", "Haoui stages Jesus Christ Superstar, the Lip Sync Opera, at Danceteria, with Dean Johnson, Joey Arias, Anita Sarko and Michael Musto"],
      ["Late 80s", "No Entiendes at the Palladium, on Nelson Sullivan's tape"],
      ["1988", "The sixth anniversary, at The World"],
    ],
    liftedUp: ["Madonna"],
    rooms: ["Danceteria", "Palladium", "The World"],
    said: [],
    also: { heading: "On its stage", names: ["Haoui Montaug", "Anita Sarko", "Madonna", "Beastie Boys", "Dean Johnson", "Joey Arias", "Michael Musto"] },
    videos: [
      { id: "iWa-hE8KeQk", title: "Haoui Montaug and Anita Sarko's No Entiendes at the Palladium (Nelson Sullivan)" },
      { id: "ZtY2rV6yWZc", title: "Madonna sings Everybody at Haoui Montaug's No Entiendes, 1982" },
      { id: "yNcEggr_xwc", title: "No Entiendes, 14 Jan 1987, with Haoui Montaug and Anita Sarko" },
      { id: "UAubqBL1i18", title: "Haoui Montaug on Anita Sarko" },
    ],
  },

  // The Tunnel kids (Lisa, 28 Nov 2026 on Jenny Go-Getter's page: "the tunnel kids names should all get a picture box like
  // really denise and zaldy and a proper page"). Quotes from the transcripts; facts from the episodes. No photo has been found
  // of Magenta, Oliver Twisted, Harley Quinn or Fuchsia Dahl, so they have no polaroid (we never invent a face).
  "julie-jewels": {
    first: "Julie",
    story:
      "One of the original club kids and a Tunnel kid in the basement. In the summer of 1987 she went up to a ball at the Elks Lodge in Harlem, won Face, and walked into the Tunnel at four in the morning with the trophy, and the club kids followed her uptown. Years later Jackie 60's great award line was still Bring us the head of Julie Jewels.",
    timeline: [
      ["Late 1980s", "One of the Tunnel kids in the basement, and one of the first club kids"],
      ["Summer 1987", "Wins Face at a ball at the Elks Lodge in Harlem and brings the trophy down to the Tunnel at 4 am; the club kids follow her uptown as the House of Pancakes"],
      ["Late 1980s", "On the ball scene, people play her off against Michelle Visage: the same pale skin and blonde ponytail"],
      ["Late 1980s", "Stars with Michael Tronn in Nelson Sullivan's tape The Club Kids Go To Boston"],
      ["1992", "Jackie 60's great award line: Bring us the head of Julie Jewels"],
    ],
    liftedUp: [],
    rooms: ["The Tunnel", "Elks Lodge", "House of Pancakes", "Jackie 60"],
    said: [
      { episode: "s01e08", who: "James St. James", time: "00:12:41", context: "Summer 1987: Julie wins Face uptown and takes the club kids to the balls", quote: "I remember in 1987, it was the summer of '87, and Julie Jewels had gone up to the Elks Lodge and she won Face and came down with the trophy at like four in the morning to the Tunnel and said, you guys, there's this thing happening up in Harlem. It is amazing... And then we all went on an expedition... all the club kids went together and we called ourselves the House of Pancakes. And we were not welcome." },
      { episode: "s01e08", who: "Luis Xtravaganza Camacho", time: "00:16:30", context: "Luis on Julie at the balls: an outsider, but nobody could deny her face", quote: "You can't deny Julie Jewels' beauty back then. I mean, she was otherworldly, right? ... Whether she was white, black, Latino, you couldn't deny that she had face. So at the very core of that idea, yes, she's not one of us, but that bitch got face... then she gets the trophy." },
      { episode: "s02e01", who: "Michelle Visage", time: "00:16:44", context: "Michelle on being played against Julie on the ball scene", quote: "We both had our blonde ponytails, and nobody did it first, but there was a little bit of competition between me and Julie. But I was a voguer. Julie wasn't, but they wanted to put us against each other because we had similar looks: the pale skin, the blonde ponytail." },
      { episode: "s01e01", who: "Dianne Brill", time: "00:44:37", context: "Dianne on her ex dressing Julie up to look like her", quote: "There was a girl, Julie Jewels, I know she was a friend of yours, beautiful girl, right? Beautiful. And he would start dressing her up like me... I never got to know her because I didn't like that he had done that. So it wasn't her. It was him." },
      { episode: "s06e03", who: "Johnny Dynell", time: "00:47:35", context: "Johnny and Chi Chi Valenti on Jackie 60's best award line, 1992", quote: "Bring us the head of Julie Jewels. (Chi Chi: Was our great award. And that was so early on in Jackie. That was 1992. And we could never top it.)" },
    ],
    also: { heading: "The Tunnel kids", names: ["Really Denise", "Jenny Go-Getter", "Michael Tronn", "Magenta", "Oliver Twisted", "Harley Quinn (Tunnel kid)", "Fuchsia Dahl", "Zaldy"] },
    playlist: "https://www.youtube.com/playlist?list=PLNsIRYXT-mOw",
    videos: [
      { id: "LfMtJo4Ag5E", title: "The Club Kids Go To Boston, starring Julie Jewels and Mikel Tron (Nelson Sullivan)" },
      { id: "E0R2pZreMBA", title: "Club Kid, Julie Jewels (Retro Room)" },
      { id: "UN-Z7MLBV7o", title: "Julie Jewels, Problem Princess - her Project X feature, holiday edition (Retro Room)" },
    ],
  },

  "michael-tronn": {
    first: "Michael",
    story:
      "A Tunnel kid from the Upper East Side, there in the basement before the club kids. Really Denise loved his crazy creativity and his pointy hair, and they are still friends. He went to high school with Lincoln Palsgrove and Jennifer Rubell, and into the Palladium with her.",
    timeline: [
      ["Mid-80s", "At high school with Lincoln Palsgrove IV and Jennifer Rubell; the three go to the Palladium together"],
      ["Late 1980s", "One of the Tunnel kids in the basement, with Really Denise, Jenny Go-Getter and Julie Jewels"],
      ["Late 1980s", "Goes to Boston with Julie Jewels in Nelson Sullivan's tape The Club Kids Go To Boston"],
      ["Today", "Still friends with Really Denise"],
    ],
    liftedUp: [],
    rooms: ["The Tunnel", "Palladium"],
    said: [
      { episode: "s05e07b", who: "Really Denise", time: "00:53:04", context: "Denise is still friends with him", quote: "Yes, love him, still friends with him. I just loved his crazy creativity and his pointy hair. And I remember his mother's apartment on the Upper East Side. I went up there, with a view over Central Park. Fabulous." },
      { episode: "s04e04", who: "Zaldy", time: "00:21:01", context: "Zaldy on the people of the Tunnel years", quote: "People like Michael Tronn and James, I mean, everyone was so interesting, you know. And it was fun. It was just what we did. We saw so much of each other, and usually at nighttime, and usually just for fun and dancing and drinking and having a good time." },
      { episode: "s06e06", who: "Lincoln Palsgrove IV", time: "00:14:20", context: "Lincoln and Michael went to high school with Jennifer Rubell", quote: "...was friends with through high school, and Michael Tronn was as well, was Jennifer Rubell. So we would go together to the Palladium with Jennifer. And of course, Jennifer had carte blanche, being Steve's niece." },
    ],
    also: { heading: "The Tunnel kids", names: ["Really Denise", "Jenny Go-Getter", "Magenta", "Julie Jewels", "Oliver Twisted", "Harley Quinn (Tunnel kid)", "Fuchsia Dahl", "Zaldy"] },
    playlist: "https://www.youtube.com/playlist?list=PLGR7o5zJOUXI",
    videos: [
      { id: "LfMtJo4Ag5E", title: "The Club Kids Go To Boston, starring Julie Jewels and Mikel Tron (Nelson Sullivan)" },
      { id: "dDaXu_5RmJA", title: "Club Kid, Michael Tronn (Retro Room)" },
    ],
  },

  "magenta": {
    story:
      "One of the Tunnel kids in the basement in the late 1980s, before the club kids. Really Denise lights up at the name, and James and the show tried to find her.",
    timeline: [
      ["Late 1980s", "One of the Tunnel kids in the basement of the Tunnel, with Really Denise, Jenny Go-Getter and Michael Tronn, before the club kids"],
      ["Today", "No photo of Magenta from those nights has turned up yet. Have one? Tell me."],
    ],
    liftedUp: [],
    rooms: ["The Tunnel"],
    said: [
      { episode: "s05e07b", who: "James St. James", time: "00:55:20", context: "James asks Really Denise about the Tunnel kids", quote: "Magenta? I think you wanted us to try and find Magenta, right? It makes me think of Magenta, Fuchsia Dahl and Harley Quinn." },
    ],
    also: { heading: "The Tunnel kids", names: ["Really Denise", "Jenny Go-Getter", "Michael Tronn", "Julie Jewels", "Oliver Twisted", "Harley Quinn (Tunnel kid)", "Fuchsia Dahl", "Zaldy"] },
  },
  "oliver-twisted": {
    story:
      "One of the Tunnel kids in the basement in the late 1980s, before the club kids: James St. James names him with Really Denise, Jenny Go-Getter, Harley Quinn and Fuchsia Dahl.",
    timeline: [
      ["Late 1980s", "One of the Tunnel kids in the basement of the Tunnel, with Really Denise, Jenny Go-Getter and Michael Tronn, before the club kids"],
      ["Today", "No photo of Oliver from those nights has turned up yet. Have one? Tell me."],
    ],
    liftedUp: [],
    rooms: ["The Tunnel"],
    said: [
      { episode: "s06e06", who: "James St. James", time: "00:11:35", context: "The Tunnel kids in the basement, before the club kids", quote: "Back before it was the club kids, when it was the Tunnel kids, and they were all in the basement, and it was a group of young kids... Really Denise, Jenny Go-Getter, Oliver Twisted, Harley Quinn, Fuchsia Dahl, a number of those kids." },
    ],
    also: { heading: "The Tunnel kids", names: ["Really Denise", "Jenny Go-Getter", "Michael Tronn", "Magenta", "Julie Jewels", "Harley Quinn (Tunnel kid)", "Fuchsia Dahl", "Zaldy"] },
  },
  "harley-quinn": {
    story:
      "One of the Tunnel kids in the basement in the late 1980s, before the club kids, and no relation to the comic-book Harley Quinn: James St. James names her with Really Denise, Jenny Go-Getter, Oliver Twisted and Fuchsia Dahl.",
    timeline: [
      ["Late 1980s", "One of the Tunnel kids in the basement of the Tunnel, with Really Denise, Jenny Go-Getter and Michael Tronn, before the club kids"],
      ["Today", "No photo of Harley from those nights has turned up yet. Have one? Tell me."],
    ],
    liftedUp: [],
    rooms: ["The Tunnel"],
    said: [
      { episode: "s06e06", who: "James St. James", time: "00:11:35", context: "The Tunnel kids in the basement, before the club kids", quote: "Back before it was the club kids, when it was the Tunnel kids, and they were all in the basement, and it was a group of young kids... Really Denise, Jenny Go-Getter, Oliver Twisted, Harley Quinn, Fuchsia Dahl, a number of those kids." },
      { episode: "s05e07b", who: "James St. James", time: "00:55:20", context: "James asks Really Denise about the Tunnel kids", quote: "Magenta? I think you wanted us to try and find Magenta, right? It makes me think of Magenta, Fuchsia Dahl and Harley Quinn." },
    ],
    also: { heading: "The Tunnel kids", names: ["Really Denise", "Jenny Go-Getter", "Michael Tronn", "Magenta", "Julie Jewels", "Oliver Twisted", "Fuchsia Dahl", "Zaldy"] },
  },
  "fuchsia-dahl": {
    story:
      "One of the Tunnel kids in the basement in the late 1980s, before the club kids: James St. James names Fuchsia Dahl with Really Denise, Jenny Go-Getter, Oliver Twisted and Harley Quinn.",
    timeline: [
      ["Late 1980s", "One of the Tunnel kids in the basement of the Tunnel, with Really Denise, Jenny Go-Getter and Michael Tronn, before the club kids"],
      ["Today", "No photo of Fuchsia from those nights has turned up yet. Have one? Tell me."],
    ],
    liftedUp: [],
    rooms: ["The Tunnel"],
    said: [
      { episode: "s06e06", who: "James St. James", time: "00:11:35", context: "The Tunnel kids in the basement, before the club kids", quote: "Back before it was the club kids, when it was the Tunnel kids, and they were all in the basement, and it was a group of young kids... Really Denise, Jenny Go-Getter, Oliver Twisted, Harley Quinn, Fuchsia Dahl, a number of those kids." },
      { episode: "s05e07b", who: "James St. James", time: "00:55:20", context: "James asks Really Denise about the Tunnel kids", quote: "Magenta? I think you wanted us to try and find Magenta, right? It makes me think of Magenta, Fuchsia Dahl and Harley Quinn." },
    ],
    also: { heading: "The Tunnel kids", names: ["Really Denise", "Jenny Go-Getter", "Michael Tronn", "Magenta", "Julie Jewels", "Oliver Twisted", "Harley Quinn (Tunnel kid)", "Zaldy"] },
  },

  // Facts: Wikipedia (Mario Testino); the Paris ball: Museum at FIT, Fashion Underground (Balade de l'Amour), date from AP's 19 Oct 1992 caption, AIDES from A Shaded View on Fashion. Alive. Living-people rule: nothing beyond his work (the 2018 allegations stay off the page).
  "mario-testino": {
    first: "Mario",
    story:
      "The Peruvian fashion photographer who went from Lima to London in 1976, waited tables while he assisted in other people's studios, and became the man behind the Vogue covers, the Gucci campaigns with Tom Ford and Princess Diana's last portraits. At the Balade de l'Amour, Susanne Bartsch's Paris Love Ball at the Folies Bergère on 19 October 1992, he swapped the camera for a dress: he came in drag, strutting around with five supermodels.",
    timeline: [
      ["30 Oct 1954", "Born in Lima, Peru"],
      ["1976", "Leaves economics behind and moves to London to study photography; assists in John Vickers' and Paul Nugent's studios and works as a waiter"],
      ["1983", "His first pictures in Vogue"],
      ["Mid-1990s", "Gucci campaigns with Tom Ford and Carine Roitfeld"],
      ["19 Oct 1992", "The Balade de l'Amour, Susanne Bartsch's AIDS benefit for AIDES at the Folies Bergère in Paris (RuPaul hosts, Boy George sings): he comes in drag with five supermodels"],
      ["1997", "Photographs Diana, Princess of Wales, for Vanity Fair"],
      ["2002", "Portraits at the National Portrait Gallery in London"],
      ["2012", "Opens MATE, his non-profit museum and association in Lima"],
      ["2014", "Honorary OBE"],
    ],
    liftedUp: [],
    rooms: ["Balade de l'Amour", "Love Ball", "Vogue magazine"],
    said: [
      { episode: "s02e03", who: "Susanne Bartsch", time: "00:46:40", context: "Susanne on her Love Ball in Paris, at the Folies Bergère", quote: "Well, everything was... Mario Testino came as like in drag. Mario Testino was in drag with five supermodels just strutting around." },
    ],
    also: { heading: "At the Love Ball", names: ["Susanne Bartsch", "Willi Ninja", "Marc Jacobs", "André Leon Talley", "Leigh Bowery", "Zaldy"] },
    playlist: "https://www.youtube.com/playlist?list=PLE-RCPlPvyUo",
    videos: [
      { id: "M4MsWKJS_WE", title: "Mario Testino Revealed - CNN documentary, 1997" },
      { id: "T9kUljPTpss", title: "BBC Omnibus on Mario Testino, for his Portraits show at the National Portrait Gallery, 2002" },
      { id: "UvnCiw-_VjM", title: "BBC Breakfast on his pictures of Diana, Princess of Wales" },
      { id: "zmfQvSKTifk", title: "Mario Testino and Jessica Diehl on the Vanity Fair Hollywood Issue cover, 2012 (Vanity Fair)" },
    ],
    workVideos: { "Vanity Fair": "UvnCiw-_VjM" },
  },

  // Facts: Galerija Fotografija (Ljubljana, "80's in NY", 2016-17), L'Oeil de la Photographie, Zoe Lund's 1988 statement on
  // his World shoot and IDEA Books' listing of his book The World (1988). Alive: no death notice; both write in the present.
  "stephan-lupino": {
    first: "Stephan",
    story:
      "The Croatian photographer of 1980s New York nights. He came to study acting, modelled, and got his first camera from Deborah Turbeville; at Area he set up a studio in the bathroom, and in 1988 he made a book of The World. He shot the petting zoo invitation for Really Denise and Jenny Go-Getter's Tunnel party. Today he paints and sculpts as much as he photographs.",
    timeline: [
      ["Early 1980s", "From Varaždin, Croatia, via Britain to New York to study acting; works as a photo model"],
      ["Early 1980s", "Deborah Turbeville lends him his first camera; self-taught from there"],
      ["1983-1987", "Area: he sets up an improvised studio in the club's bathroom, and shoots the night for Details"],
      ["Late 1980s", "Shoots Really Denise in a fur bikini for her and Jenny Go-Getter's petting zoo party at the Tunnel"],
      ["1988", "A shoot at The World, and his book The World"],
      ["1990s", "Back in Croatia, he serves as an officer in the war and is wounded"],
      ["2016", "80's in NY, his New York pictures, at Galerija Fotografija in Ljubljana"],
      ["Today", "Painter, sculptor and photographer"],
    ],
    liftedUp: [],
    rooms: ["Area", "The World", "The Tunnel"],
    // Living people baseline, run 1 (Lisa 5 Dec 2026: "apply baseline to all people pages"): videos found on YouTube 6 Dec 2026,
    // each description read; `at` = the A–Z places the description names (the video shows on those pages too).
    // Lisa's YouTube playlist, same order, PUBLIC since 6 Dec 2026 (decision card: "Make all 7 public").
    playlist: "https://www.youtube.com/playlist?list=PLXwmoIHOnfM4",
    videos: [
      { id: "70y0V4ghLr0", title: "Stephan on Nedjeljom u 2, Croatian TV - the whole episode" },
      { id: "Ev6bAUrW00s", title: "Stephan remembers Studio 54: Elton John, Versace and a white horse (Podcast Inkubator, in Croatian)", at: ["Studio 54"] },
      { id: "St8fZy786bc", title: "Stephan's vernissage in Düsseldorf, Künstler sehen Europa (9 October 2019)" },
      { id: "JN175fnRtfA", title: "Katehon, Stephan's exhibition in Zagreb" },
      { id: "OsNRfa-Rx0Q", title: "Stephan before his Lupinizam show in Sisak (in Croatian)" },
      { id: "m1YV0hFYOF4", title: "Stephan on Kulturni klub (OTV, in Croatian)" },
    ],
    said: [
      { episode: "s05e07b", who: "Really Denise", time: "00:45:12", context: "He shot Denise and Jenny Go-Getter's petting zoo invitation", quote: "I literally made a bikini out of this fur... back then I had a fur bikini and Stephan Lupino took the picture for the invite." },
      { episode: "s05e09", who: "Screamin' Rachael Cain", time: "00:23:22", context: "James mentions his photo book of The World; Rachael remembers being photographed by him", quote: "(James: Stephan Lupino has a book out about the World.) He did photograph me. I have some photos that he did. He was really very talented. He was a wonderful guy." },
    ],
    also: { heading: "In front of his camera", names: ["Really Denise", "Jenny Go-Getter", "Screamin' Rachael Cain"] },
  },

  // The Jefferson's people (Lisa, 28 Nov 2026: "make polaroid for colleen weinstein, create page"). Facts: her own account in
  // PIN-UP 27 (Whitney Mallett, 2019/20), the Daily Beast's after-hours story and the episodes. Alive: PIN-UP interviewed her
  // at home in the Chelsea Hotel, and Eric Goode says she still lives there (S03E06).
  "colleen-weinstein": {
    first: "Colleen",
    story:
      "The designer behind Arthur Weinstein's clubs: he did the lights, she made the rooms. It began in 1980 with the Jefferson, the after-hours in their own loft above an old theatre on 14th Street, and went on to the Continental, The World's Crystal Room, the Michael Todd Room at the Palladium and the Limelight's entrance of giant animal topiaries. She still lives in the Chelsea Hotel.",
    timeline: [
      ["1980", "A party Arthur throws for her in their loft above the old Jefferson Theatre turns into the Jefferson, the first club she designs"],
      ["Early 1980s", "The Continental, in an old garage on West 25th Street: big hanging sheets of plexiglass, after the film Blow-Up"],
      ["1985", "The Michael Todd Room at the Palladium, named after Michael Todd's seal, which she found in a desk drawer"],
      ["Mid-80s", "The World on East 2nd Street: the Crystal Room, with marble-effect wallpaper, a silver leather bar and the old chandelier"],
      ["1980s", "Milk Bar on Seventh Avenue, all white like A Clockwork Orange and lit like a lightbox"],
      ["c. 1988", "A new entrance for the Limelight: giant animal topiaries and walls of peacock feathers, steamed open by club kids"],
      ["2008", "Arthur Weinstein dies"],
      ["2019", "PIN-UP interviews her at home in the Chelsea Hotel"],
    ],
    liftedUp: [],
    rooms: ["The Jefferson", "The Continental", "The World", "Palladium", "Milk Bar", "Limelight", "The Ritz", "La Palace de Beauté", "Hotel Chelsea"],
    said: [
      { episode: "s03e06", who: "Eric Goode", time: "00:39:01", context: "Eric tells James who to ask for the Arthur Weinstein stories", quote: "Arthur Weinstein stories, you should definitely interview Colleen, his wife, who still lives in the Chelsea Hotel." },
    ],
    also: { heading: "With Arthur", names: ["Arthur Weinstein", "Eric Goode", "Susanne Bartsch"] },
  },

  "kim-hastreiter": {
    story:
      "Co-founded Paper with David Hershkovits in 1984, in the kitchen of her Tribeca loft, and ran it for 33 years. Downtown's den mother, who gave Mickey Boardman and Lauren Ezersky their start.",
    timeline: [
      ["1951", "Born 12 November in West Orange, New Jersey"],
      ["1974", "Meets Joey Arias in LA while studying at CalArts"],
      ["1976", "Drives cross-country to New York with Joey Arias in her truck, the 'covered wagon'"],
      ["Late 70s", "Style editor at the SoHo Weekly News, where she meets David Hershkovits"],
      ["1984", "Starts Paper with David Hershkovits; Trey Speegle is employee number one"],
      ["2014", "Paper's Kim Kardashian cover breaks the internet"],
      ["2017", "Sells Paper with David Hershkovits; starts Kim Hastreiter OG"],
      ["2025", "STUFF: A New York Life of Cultural Chaos, her visual memoir of 50 years of collecting (Damiani)"],
    ],
    liftedUp: ["Mickey Boardman", "Lauren Ezersky", "Trey Speegle", "Drew Elliott"],
    rooms: ["Paper", "SoHo Weekly News", "CalArts"],
    // Living people baseline, run 1 (Lisa 5 Dec 2026: "apply baseline to all people pages"): videos found on YouTube 6 Dec 2026,
    // each description read; `at` = the A–Z places the description names (the video shows on those pages too).
    // Lisa's YouTube playlist, same order, PUBLIC since 6 Dec 2026 (decision card: "Make all 7 public").
    playlist: "https://www.youtube.com/playlist?list=PLBuc1a73VaSA",
    videos: [
      { id: "FNPmdSPmdCE", title: "STUFF: A New York Life of Cultural Chaos - Kim's book (Artbook | D.A.P.)" },
      { id: "RtpoiowG5C8", title: "Kim on Design Matters with Debbie Millman: Paper, downtown and STUFF" },
      { id: "0hLWzbkdI9Q", title: "Kim on the Messy Parts podcast: the world she built" },
      { id: "uk8JoJHWfbk", title: "Kim's closet (StyleLikeU)" },
      { id: "WEmpzgoHUcg", title: "A studio visit at Kim's home (Dizzy TV)" },
      { id: "QyschfoPThA", title: "Kim on STUFF at the Rancho Mirage Writers Festival" },
      { id: "sR2vRnrcgDg", title: "Kim Hastreiter and Jeffrey Deitch in conversation (The Broad)" },
      { id: "zsK_p90VIHk", title: "Kim's Office at Dover Street Market, with Joey Arias and friends" },
      { id: "mugP62DQny4", title: "Kim on REMORANDOM, with Remo, a friend of 40 years" },
    ],
    workVideos: { "STUFF (Kim Hastreiter)": "FNPmdSPmdCE", "Paper": "RtpoiowG5C8" },
    said: [
      { episode: "s04e02", who: "Mickey Boardman", time: "00:44:50", quote: "I always think if Kim was the mom, I was the son, and Drew is the grandson." },
      { episode: "s01e10", who: "Joey Arias", time: "01:01:25", quote: "Kim had an intervention, about 35 people, and took me to a rehab for three months." },
      { episode: "s04e06", who: "Lauren Ezersky", time: "00:23:46", quote: "They said, go meet Kim Hastreiter, who owned Paper. She goes, go do Donna Karan. If you can do Donna Karan and I like it, I'll print it." },
      { episode: "s04e02", who: "Mickey Boardman", time: "00:23:15", quote: "I kept saying no, I'm not a writer. But finally she said, listen, you know, Kim has always said: if you can talk, you can write." },
      { episode: "s01e10", who: "Joey Arias", time: "00:09:05", quote: "My friend Bo Allen introduced me to Kim when I was in LA. He said, you're gonna meet this girl, she's going to CalArts. So I met her in '74, and we became great friends. When she was gonna graduate, I was getting ready to blow to New York, so I said, I'll drive cross-country with you. She had this big truck, and when she covered it up, it was a covered wagon. We drove to Las Vegas and went to all the casinos." },
      { episode: "s04e02", who: "Mickey Boardman", time: "00:01:51", quote: "Kim Hastreiter, the co-founder of Paper - her favorite combination was chartreuse and fuchsia. I always think of her when I see either of them, or the two of them together." },
      { episode: "s04e07", who: "Trey Speegle", time: "00:51:31", quote: "Kim Hastreiter and David Hershkovits were the editors, and my part was the giant foldout with the ads that went all the way around. Recently there was an article in the New York Times about the oral history of Paper, and Kim posted something on Facebook. I was kind of hinting, and she was like, oh, you're one of the first people to help us. I was like, no, no, no. I was employee number one. It was the four of you and me." },
    ],
    // Lisa, 21 Nov 2026: Mickey x3 - "if you can talk, you can write" and chartreuse and fuchsia added, the rehab lunch taken out.
    maxPerGuest: 3,
  },

  // Batch 1 of the top 100 living people (Lisa, 21 Nov 2026: "top 100 most mentioned people still alive also have quotes,
  // polaroids", strictly by mentions). Facts: Wikipedia and the episodes; quotes cleaned up lightly from the transcripts.
  rupaul: {
    // Living people baseline, run 9 Dec 2026 (daily patch): videos found on YouTube 9 Dec 2026, each description read and
    // embedding checked; `at` = the A–Z places the description (or the record's Wikipedia page) names.
    videos: [
      { id: "4nTl4Rmf6AI", title: "RuPaul - Supermodel (You Better Work), the official video (Tommy Boy, 1993)" },
      { id: "gExG_LoHms8", title: "RuPaul with his entourage at the Pyramid Club, 1987 (Nelson Sullivan)", at: ["Pyramid Club"] },
      { id: "YbN0shp_lS8", title: "Nelson Sullivan's birthday party at the Pyramid, with RuPaul and Lahoma", at: ["Pyramid Club"] },
      { id: "PI7YscOMlPg", title: "Outside the Pyramid Club with RuPaul (Nelson Sullivan)", at: ["Pyramid Club"] },
      { id: "VNI0q-WqSfw", title: "RuPaul works the New Music Seminar at the Marriott on Times Square, 1986, with Starbooty (Nelson Sullivan)", at: ["Times Square"] },
      { id: "dlssfzFyWdI", title: "RuPaul and Lahoma walk from Times Square to the East Village, 1986 (Nelson Sullivan)", at: ["Times Square", "East Village"] },
      { id: "N6kd7OJD3bM", title: "RuPaul - Call Me Starrbooty (music video)" },
      { id: "CkoHVDkrG-g", title: "RuPaul on stage at Wigstock 2004 (a fan's tape)", at: ["Wigstock"] },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLY7iQ-iqrJFc",
    workVideos: { "RuPaul – 'Supermodel (You Better Work)'": "4nTl4Rmf6AI", "Pyramid Club": "gExG_LoHms8", "Starbooty (RuPaul)": "VNI0q-WqSfw", "Wigstock": "CkoHVDkrG-g" },
    first: "RuPaul",
    story:
      "Came up from Atlanta with Lady Bunny, go-go danced downtown and became a star with Supermodel in 1992. With World of Wonder he made RuPaul's Drag Race.",
    timeline: [
      ["1960", "Born 17 November in San Diego"],
      ["Early 80s", "Atlanta: The American Music Show and Larry Tee's band"],
      ["Mid 80s", "Moves to New York with Lady Bunny; the Pyramid, living with Nelson Sullivan"],
      ["1992", "Supermodel (You Better Work), with Fenton Bailey and Randy Barbato managing"],
      ["1996", "The RuPaul Show on VH1, with Michelle Visage as co-host"],
      ["2009", "RuPaul's Drag Race starts, made by World of Wonder"],
    ],
    liftedUp: ["Michelle Visage", "Zaldy", "Mathu Andersen"],
    rooms: ["Pyramid Club", "Copacabana", "Red Zone", "Wigstock"],
    said: [
      { episode: "s02e01", who: "Michelle Visage", time: "00:30:06", quote: "He said, of course I remember you, because you are a motherfucking superstar. And that moment is cemented in time in my soul, because the only other person that ever told me I was a star was my mother." },
      { episode: "s01e02", who: "James St. James", time: "00:05:05", quote: "This little kid came up to us with the Mohawk and rubber waders and Mylar streamers. And he said, my name's RuPaul and I'm going to be a big star." },
      { episode: "s04e04", who: "Zaldy", time: "00:46:40", quote: "I met Ru at Palace de Beauté, and I just remember seeing Ru and being mesmerized by the hair, the makeup, everything, the height. You could feel the power of RuPaul from across [the room]." },
      { episode: "s03e08", who: "Larry Tee", time: "00:11:50", quote: "When RuPaul showed up, I just remember thinking, thank God, because there was the London music scene where it was like these beautiful big characters, and it was gay and it was fabulous." },
      { episode: "s06e06", who: "Lincoln Palsgrove IV", time: "00:31:30", quote: "Ru talks about it on one of the episodes of his podcast, because that was one of those nights I introduced Michelle and RuPaul on the dance floor of Red Zone. And I remember Ru was like, who is that?" },
      { episode: "s06e06", who: "James St. James", time: "00:54:33", more: true, quote: "That's when I knew that Ru was not long for the club kids. He was great, and Ru was about to hit the big time. Because if he knew Suzette Charles from across the room, then there was no stopping RuPaul." },
      { episode: "s02e03", who: "Susanne Bartsch", time: "00:30:23", quote: "I would have these incredible strippers upstairs. Downstairs I had RuPaul, go-go dance." },
    ],
  },
  madonna: {
    // Living people baseline, run 9 Dec 2026 (daily patch): videos found on YouTube 9 Dec 2026, each description read and
    // embedding checked; `at` = the A–Z places the description (or the record's Wikipedia page) names.
    videos: [
      { id: "ttJBJTcnroc", title: "Madonna sings Everybody live at Danceteria, 1982 (Madonna's channel)", at: ["Danceteria"] },
      { id: "cOqr_x_9fMc", title: "Madonna - Everybody, the official video, shot at the Paradise Garage (1982)", at: ["Paradise Garage"] },
      { id: "ngAdpRVhHzY", title: "Desperately Seeking Susan (1985) - the official trailer" },
      { id: "GuJQSAiODqI", title: "Madonna - Vogue, the official video (1990)" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLA3mhSPRkJ-Y",
    workVideos: { "Danceteria": "ttJBJTcnroc", "Madonna – 'Everybody'": "cOqr_x_9fMc", "Paradise Garage": "cOqr_x_9fMc", "Desperately Seeking Susan": "ngAdpRVhHzY", "Vogue music video": "GuJQSAiODqI" },
    story:
      "Lived in the Music Building opposite Danceteria before anyone knew her name. Desperately Seeking Susan and Vogue took downtown to the whole world.",
    timeline: [
      ["1958", "Born 16 August in Bay City, Michigan"],
      ["1978", "Moves to New York to dance"],
      ["1982", "Mark Kamins plays her demo at Danceteria; first single, Everybody"],
      ["1985", "Desperately Seeking Susan, directed by Susan Seidelman"],
      ["1990", "Vogue and the Blond Ambition tour, with Luis and José Xtravaganza"],
    ],
    liftedUp: ["Luis Xtravaganza Camacho", "José Xtravaganza", "Kevin Aviance"],
    rooms: ["Danceteria", "Music Building", "Funhouse"],
    said: [
      { episode: "s04e09", who: "Susan Seidelman", time: "00:31:47", quote: "It's not easy to just be Madonna. Hit your mark, make sure your face is in the light, make sure the choreography with the camera is working. And I think the fact that she was a dancer also helped with the kind of energy of that character." },
      { episode: "s01e08", who: "Luis Xtravaganza Camacho", time: "00:28:53", quote: "Well, first of all, I thought she was Black. We were like, oh yeah, I know Madonna. Isn't that the Black girl who sings Everybody? They're like, oh no, she's not Black. I was like, oh." },
      { episode: "s01e09", who: "Moby", time: "00:52:53", quote: "It was my second ever live solo show, and we promoted it so much, and I think 30 people showed up. But two of the 30 people in the audience were OJ Simpson and Madonna." },
      { episode: "s03e04", who: "Man Parrish", time: "00:58:49", quote: "My father called me and said, the National Enquirer and Entertainment Tonight called me, they want to know about you, and who's Madonna? And I said, don't talk." },
      { episode: "s01e02", who: "Michael Musto", time: "00:11:39", quote: "But I love Madonna, and I gave her so many props for what she's accomplished and for being an ally to the queer community." },
      { episode: "s03e03", who: "Kevin Aviance", time: "00:21:38", quote: "She said, and his tits are too big. And they're like, what do you want us to do about it? She said, make them smaller. Give him a smaller bra." },
      { episode: "s02e06", who: "Michael Schmidt", time: "00:06:56", quote: "I had maybe $40 in my pocket. First night I was there, I saw Madonna for $2 at the Ritz." },
    ],
  },
  "junior-vasquez": {
    // Living people baseline, run 9 Dec 2026 (daily patch): videos found on YouTube 9 Dec 2026, each description read and
    // embedding checked; `at` = the A–Z places the description (or the record's Wikipedia page) names.
    videos: [
      { id: "Lbpn2MizfQY", title: "The Sound Factory on 27th Street, 17 January 1993: House of Runway for MTV News, Junior in the booth", at: ["Sound Factory"] },
      { id: "t-mmmLC4WO0", title: "For the Record: a short film on Junior Vasquez (1998)" },
      { id: "NAECKA-QwFk", title: "A profile of Junior Vasquez, mid-90s" },
      { id: "jLFp20aw0h0", title: "Junior Vasquez - Get Your Hands Off My Man (Junior's Sound Factory Mix), 1994" },
      { id: "WhuEptAgm5I", title: "Junior Vasquez - X (Sound Factory Mix), 1994" },
      { id: "AaaEPh6Ag9U", title: "Junior Vasquez - If Madonna Calls (X Beat Mix), 1996" },
      { id: "J5OiP7pTjyU", title: "Junior Vasquez at the Palladium, 1996 (a fan's tape)", at: ["Palladium"] },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLSVtl6uqgE6U",
    workVideos: { "Sound Factory": "Lbpn2MizfQY", "Palladium": "J5OiP7pTjyU", "Junior Vasquez – 'Get Your Hands Off My Man'": "jLFp20aw0h0", "Junior Vasquez – 'X'": "WhuEptAgm5I", "Junior Vasquez – 'If Madonna Calls'": "AaaEPh6Ag9U" },
    first: "Junior",
    story:
      "The Sound Factory DJ whose records you'd hear all week. With Christina Visca he built Bassline, the Space and the Sound Factory, the after-hours home of house music and the ballroom kids.",
    timeline: [
      ["Late 80s", "After the Paradise Garage and the Saint close, he and Christina Visca start the Space and Bassline"],
      ["1989", "The Sound Factory opens on West 27th Street, four partners"],
      ["1989", "Halloween at the Sound Factory: a two-hour Grace Jones concert"],
      ["90s", "Peter Gatien moves him to Palladium and builds him a huge DJ booth"],
      ["90s", "The DJs become the stars"],
    ],
    liftedUp: ["Kevin Aviance"],
    rooms: ["Sound Factory", "The Space", "Bassline", "Palladium"],
    said: [
      { episode: "s06e02", who: "Christina Visca", time: "00:27:35", quote: "We would all get together outside the club when the club closed, the Gansas, Junior, a group of us. We would go up to the park, Junior would bring his boom box and we'd listen." },
      { episode: "s06e02", who: "Christina Visca", time: "00:18:17", quote: "Junior and I had a club called Bassline and a club called Space before. After the Garage and the Saint closed, people were lighting candles the last night of the Garage and crying, and I'm like, this can't be it." },
      { episode: "s03e03", who: "Kevin Aviance", time: "00:17:43", quote: "At the end of the night, there was always the performance. And then I did my little show to The Pressure. And that's when Junior came out of the booth." },
      { episode: "s06e06", who: "Lincoln Palsgrove IV", time: "00:56:18", quote: "You kind of had Junior Vasquez coming up, you had Danny Tenaglia coming up. Eight years later you had these DJs that were becoming iconic. And I think it changed the way people were going out." },
    ],
  },
  "boy-george": {
    // Tour dates: Bandsintown artist page + own site/news, 13 Dec 2026. Kept up to date by the weekly tour check (/mnt/project-files/tours/RUNBOOK.md, Lisa 13 Dec 2026).
    tour: {
      who: "Boy George & Culture Club",
      name: "The Singles Tour",
      note: "UK arenas in December 2026 with ABC and Haircut 100, then Florida in March 2027.",
      tickets: "http://boygeorgeandcultureclub.net/",
      site: "http://boygeorgeandcultureclub.net/",
      dates: [
        ["2026-12-13", "Newcastle Upon Tyne, UK", "Utilita Arena Newcastle"],
        ["2026-12-15", "Glasgow, UK", "OVO Hydro"],
        ["2026-12-17", "Sheffield, UK", "Utilita Arena Sheffield"],
        ["2026-12-18", "Birmingham, UK", "Utilita Arena Birmingham"],
        ["2026-12-19", "London, UK", "The O2"],
        ["2027-03-03", "Hollywood, FL", "Seminole Hard Rock Hotel & Casino"],
      ],
    },
    // Living people baseline, run 9 Dec 2026 (daily patch): videos found on YouTube 9 Dec 2026, each description read and
    // embedding checked; `at` = the A–Z places the description (or the record's Wikipedia page) names.
    videos: [
      { id: "JmcA9LIIXWw", title: "Culture Club - Karma Chameleon, the official video (1983)" },
      { id: "2nXGPZaTKik", title: "Culture Club - Do You Really Want to Hurt Me, the official video (1982)" },
      { id: "pvvAg-tFibs", title: "Taboo on Broadway: the first five minutes (Associated Press promo, 2003)", at: ["Taboo the Musical"] },
      { id: "IimzsLYj0TM", title: "Boy George as Leigh Bowery at the Taboo 20th anniversary show, London Palladium", at: ["Taboo the Musical"] },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLCdw72sp3NPQ",
    workVideos: { "Culture Club – 'Karma Chameleon'": "JmcA9LIIXWw", "Culture Club – 'Do You Really Want to Hurt Me'": "2nXGPZaTKik", "Taboo the Musical": "pvvAg-tFibs" },
    first: "George",
    story:
      "Culture Club's singer and a London club kid, friends with Marilyn and Philip Sallon. His Breakfast in Bed birthday ran from Palladium to Area until he fainted.",
    timeline: [
      ["1961", "Born 14 June in London"],
      ["Early 80s", "London clubs: the Blitz kids, DJing at Planets"],
      ["1981", "Culture Club forms"],
      ["1983", "Karma Chameleon"],
      ["1985", "Culture Club tours America; meets Miss Guy and Lauren in LA"],
      ["Mid 80s", "Breakfast in Bed: his birthday party, split between Palladium and Area"],
    ],
    liftedUp: ["Marilyn"],
    rooms: ["Area", "Palladium", "Planets", "Culture Club"],
    said: [
      { episode: "s03e06", who: "Eric Goode", time: "00:22:49", quote: "I was friends with Boy George. And Boy George said, well, I promised Steve I would do my birthday. And I said, well, I've been better friends of yours for longer. So we split the party. And Boy George fainted. I remember carrying him outside under the huge aquarium." },
      { episode: "s01e02", who: "James St. James", time: "00:59:09", quote: "Breakfast in Bed with Boy George was held simultaneously at Area and Palladium, and they got that special permit where they could stay open till 7:00 in the morning, and everyone ran to sit in bed with Boy George." },
      { episode: "s05e04", who: "Nick Egan", time: "00:26:24", quote: "If you had that look, you were likely to get beaten up. So these guys really broke down a lot of barriers to make it much safer for people to have and carry that look around with them." },
      { episode: "s03e10", who: "Miss Guy", time: "00:21:35", quote: "It was 85 and Culture Club was touring. George invited us to his hotel, and we were out in front of his hotel, me, Lauren and George talking." },
      { episode: "s04e08", who: "Richie Rich", time: "00:58:22", quote: "We did a MAC line, all over the world, cosmetics. And Boy George, he actually did the packaging for us." },
    ],
  },
  "liza-minnelli": {
    // Living people baseline, run 9 Dec 2026 (daily patch): videos found on YouTube 9 Dec 2026, each description read and
    // embedding checked; `at` = the A–Z places the description (or the record's Wikipedia page) names.
    videos: [
      { id: "ruaZarDQfXE", title: "Liza Minnelli - Losing My Mind, the official video (1989)" },
      { id: "EfL1J4QVhSM", title: "Cabaret (1972) - the trailer" },
      { id: "DFstpIKW7A4", title: "Liza wins the best actress Oscar for Cabaret, 1973 (the Oscars)" },
      { id: "I3n_Wnl_Mvo", title: "The Sterile Cuckoo (1969) - the trailer" },
      { id: "C9vMJLL0nQg", title: "Flora the Red Menace on The Ed Sullivan Show, 1965" },
      { id: "6TA7US3bSxI", title: "Liza on Cabaret and fame, London 1973 (BBC Nationwide)" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLeILZXVqvax0",
    workVideos: { "Liza Minnelli – 'Losing My Mind'": "ruaZarDQfXE", "Cabaret (1972)": "EfL1J4QVhSM", "The Sterile Cuckoo": "I3n_Wnl_Mvo", "Flora the Red Menace": "C9vMJLL0nQg" },
    story:
      "Cabaret star and Studio 54 royalty, Halston's best friend. Downtown loved her back: she danced in Larry Tee's DJ booth at Love Machine.",
    timeline: [
      ["1946", "Born 12 March in Los Angeles"],
      ["1965", "Tony Award for Flora the Red Menace"],
      ["1969", "Films The Sterile Cuckoo in upstate New York, where teenage Dustin Pittman meets her"],
      ["1972", "Oscar for Cabaret"],
      ["Late 70s", "Studio 54 with Halston, Andy Warhol and Bianca Jagger"],
      ["1989", "Losing My Mind, with the Pet Shop Boys"],
    ],
    liftedUp: ["Dustin Pittman"],
    rooms: ["Studio 54", "Love Machine (Union Square)"],
    said: [
      { episode: "s04e05", who: "Dustin Pittman", time: "00:14:25", quote: "Once in a while we'd have lunch, sit on the grass, and we'd talk and chat. Just friends. And she said, Dustin, you know what? You should really think about coming to Hollywood, or going to film school, or New York." },
      { episode: "s03e08", who: "Larry Tee", time: "00:22:09", quote: "Liza came by and she said, oh, you boys. She said, oh, Larry. It's because I worked the club, but I never would have thought that Liza would know my name." },
      { episode: "s03e08", who: "James St. James", time: "00:22:39", quote: "Liza comes running in, in full makeup and full outfit, and she says, Larry, Larry, and she sits down and she's chatting. Then she jumps up and goes on stage, does her number, and runs straight out, like, bye boys, bye boys." },
      { episode: "s04e08", who: "Richie Rich", time: "00:52:06", quote: "She sent us an original Halston to our studio in the East Village. Her publicist called and said, can you replicate this? It was burgundy, but she wanted it in black." },
      { episode: "s02e04", who: "Nikki Haskell", time: "00:44:27", quote: "Afterwards we went back to Michael Feinstein's house, and I showed Liza this clip, where she goes, it's Nikki Haskell." },
      { episode: "s02e08", who: "James St. James", time: "01:00:07", quote: "The doorbell rings, and it's Natalie Schafer, who played Lovey Howell on Gilligan's Island. And Bianca and Liza and Andy lose their shit." },
    ],
  },
  "debbie-harry": {
    // Living people baseline, run 9 Dec 2026 (daily patch): videos found on YouTube 9 Dec 2026, each description read and
    // embedding checked; `at` = the A–Z places the description (or the record's Wikipedia page) names.
    videos: [
      { id: "WGU_4-5RaxU", title: "Blondie - Heart of Glass, the official video (1979)" },
      { id: "pHCdS7O248g", title: "Blondie - Rapture, the official video (1981)" },
      { id: "qNSLPLkGQF0", title: "Blondie - Rip Her to Shreds, live at CBGB, 1977", at: ["CBGB"] },
      { id: "v8BUXKcp8zE", title: "Videodrome (1983) - the original trailer (Arrow Video)" },
      { id: "cszwuP3TU14", title: "Debbie on her friendship with Andy Warhol, with Dan Rather (AXS TV)" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLP8PI-YKezAc",
    workVideos: { "'Heart of Glass' – Blondie": "WGU_4-5RaxU", "Rapture": "pHCdS7O248g", "CBGB": "qNSLPLkGQF0", "Videodrome": "v8BUXKcp8zE" },
    first: "Debbie",
    story:
      "Max's Kansas City waitress turned Blondie singer, at CBGB before the band was signed and at the Mudd Club from the start. The guests say she always let them do what they wanted.",
    timeline: [
      ["1945", "Born 1 July in Miami"],
      ["Late 60s", "Waitress at Max's Kansas City"],
      ["1974", "Starts Blondie with Chris Stein; Tish & Snooky sing backing vocals"],
      ["1978", "Parallel Lines"],
      ["1979", "The Mudd Club crowd, back and forth to Studio 54"],
      ["2019", "Her memoir, Face It"],
    ],
    liftedUp: ["Tish & Snooky", "Miss Guy"],
    rooms: ["Max's Kansas City", "CBGB", "Mudd Club", "Squeezebox"],
    said: [
      { episode: "s05e10", who: "Tish & Snooky", time: "00:09:42", quote: "Chris and Debbie came and saw us and came backstage after and invited us to their rehearsal. And then we were in the band." },
      { episode: "s02e06", who: "Michael Schmidt", time: "00:44:00", quote: "Debbie's always kind of let me do whatever I wanted to do for her. She was very, you know, willing to go there." },
      { episode: "s03e10", who: "Miss Guy", time: "00:43:51", quote: "I didn't know Debbie that well when she asked us to play. She just seemed to really like my band. And she came to see us play one night." },
      { episode: "s01e10", who: "Joey Arias", time: "00:15:55", quote: "I lived uptown, I'd come downtown. The first week I met Debbie Harry. Blondie wasn't even signed yet." },
      { episode: "s06e03", who: "Johnny Dynell", time: "00:27:07", quote: "Lauren Hutton was always at the Mudd Club in the beginning. Her and Debbie Harry, I would say those were two people that were always at the Mudd in the very beginning." },
      { episode: "s05e10", who: "Tish & Snooky", time: "00:44:44", quote: "When we were in Argentina we saw them, and they still sounded great, and Debbie always looks great." },
    ],
  },
  "dj-keoki": {
    first: "Keoki",
    story:
      "The Club Kids' superstar DJ, who played the Tunnel and the Limelight. Still DJing, and back in touch with the old crowd.",
    timeline: [
      ["Late 80s", "Club Kid DJ; his Groove Thing at The Building"],
      ["1989", "One show as Evergreen at the Limelight, with Moby and Steve Lewis"],
      ["1990", "Ernie Glam moves in on 30th Street"],
      ["90s", "Disco 2000 at the Limelight"],
      ["1995", "Plays Perry Farrell's ENIT festival; his mix album All Mixed Up"],
      ["1997", "His album Ego Trip"],
      ["2001", "His album Jealousy"],
    ],
    liftedUp: [],
    rooms: ["The Building", "Limelight", "The Tunnel", "Disco 2000"],
    said: [
      { episode: "s01e09", who: "Moby", time: "00:56:15", quote: "Steve put together this band with me and Keoki and Jennifer, and we were called Evergreen. It only lasted for about a day. We played one show at the Limelight, where Keoki was DJing, I was on keyboards, Jennifer sang." },
      { episode: "s01e09", who: "James St. James", time: "00:57:30", quote: "We've all been in more contact with Keoki than we've been in a long time. He still DJs. It's nice to talk to him. I've been reconnecting with him a lot lately." },
      { episode: "s01e06", who: "Waltpaper", time: "00:27:53", quote: "I'd gravitate towards Keoki, like Jojo and Guy and the House of Field people, who were much more poised and mannered." },
      { episode: "s01e05", who: "Ernie Glam", time: "00:12:10", quote: "I moved in with Michael and Keoki in the summer of 1990. That's when we really started having conversations and got to know each other." },
      { episode: "s03e01", who: "James St. James", time: "00:38:59", quote: "There was the House of Field ball at the Roxy one time, and I won the category of master and servant, where Keoki was dressed as a dog." },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLOqntvctSrJA",
    videos: [
      { id: "TdCdMJBPFQ8", title: "Keoki with DJ Gonzo and DJ Corbett, the Limelight's first DJs - Disco 2000 Wednesdays (The Funktion House)", at: ["Limelight", "Disco 2000"] },
      { id: "iRYqvVIPC48", title: "Keoki - Pass It On (official video, 2001, from Jealousy)" },
      { id: "b1nfGowN4fw", title: "DJ Keoki live at the Limelight, July 1994 (a fan's tape)", at: ["Limelight"] },
      { id: "NnLD9dlSLGc", title: "Keoki spins on MuchMusic's Electric Circus, 2001" },
      { id: "kvo17Nn3Rhw", title: "Superstar DJ Keoki at Zen, 1997" },
    ],
    workVideos: { "Disco 2000": "TdCdMJBPFQ8", "DJ Keoki – Jealousy": "iRYqvVIPC48", Limelight: "b1nfGowN4fw" },
  },
  "lady-bunny": {
    // Living people baseline, run 9 Dec 2026 (daily patch): videos found on YouTube 9 Dec 2026, each description read and
    // embedding checked; `at` = the A–Z places the description (or the record's Wikipedia page) names.
    videos: [
      { id: "jGeRe1Gr5so", title: "Lady Bunny at Wigstock 1989, Tompkins Square Park", at: ["Wigstock", "Tompkins Square Park"] },
      { id: "X-iw0LLGMsM", title: "Fifteen minutes at Wigstock 1988, Tompkins Square Park (Nelson Sullivan)", at: ["Wigstock", "Tompkins Square Park"] },
      { id: "xa2Io7KBTxM", title: "Lady Bunny sings Over the Rainbow at the Pyramid Club (Nelson Sullivan)", at: ["Pyramid Club"] },
      { id: "vWXIQ-FbKWU", title: "Lady Bunny's disco set at the Pyramid Club, 1986, with Hapi Phace hosting (Nelson Sullivan)", at: ["Pyramid Club"] },
      { id: "1sLXV8fj8UA", title: "The history of the Pyramid Club, part 5: Lady Bunny, at the club's fifth birthday, 1986 (Nelson Sullivan)", at: ["Pyramid Club"] },
      { id: "YvLcGq1JpPA", title: "Taking Lady Bunny to the Pyramid Club, 1987 (Nelson Sullivan)", at: ["Pyramid Club"] },
      { id: "Ra8o4TJ4vvI", title: "Going with Lady Bunny to her show at The World, 1988 (Nelson Sullivan)", at: ["The World"] },
      { id: "QCRKfmGvnbE", title: "Lady Bunny on stage with The Pop Tarts at Danceteria, 1985 (Nelson Sullivan)", at: ["Danceteria"] },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLYAwXFTh3ZM8",
    workVideos: { "Wigstock": "jGeRe1Gr5so", "Pyramid Club": "xa2Io7KBTxM", "The World": "Ra8o4TJ4vvI", "Danceteria": "QCRKfmGvnbE" },
    first: "Bunny",
    story:
      "Came up from Atlanta with RuPaul, landed at the Pyramid and started Wigstock, hosting it for hours every year. Crude, bombastic and fully formed from day one.",
    timeline: [
      ["1962", "Born in Chattanooga, Tennessee"],
      ["Early 80s", "Atlanta: announces her name at Larry Tee's birthday party"],
      ["Mid 80s", "Moves to New York with RuPaul; the Pyramid and Nelson Sullivan's house"],
      ["1984", "First Wigstock, in Tompkins Square Park"],
      ["Late 80s", "Game shows in the back of the Tunnel"],
      ["1995", "Wigstock: The Movie"],
    ],
    liftedUp: [],
    rooms: ["Pyramid Club", "Wigstock", "The Tunnel"],
    said: [
      { episode: "s03e08", who: "Larry Tee", time: "00:12:56", quote: "When she showed up at my birthday party and announced that her name was Lady Bunny, I remember we all just gagged. But as soon as she opened her mouth, we all knew that it was the beginning of something big." },
      { episode: "s02e09", who: "Linda Simpson", time: "00:30:16", quote: "Although Bunny and I are friends in real life, we have battling stage personas. She's always insulting me, and I am not reticent about coming back with a remark perhaps about her age, weight, et cetera." },
      { episode: "s02e09", who: "Linda Simpson", time: "00:29:49", quote: "Bunny went with it and kept the annual event going, and it was always a blast, because it was a huge variety show held during the day." },
      { episode: "s02e07", who: "Jenny Talia", time: "00:12:46", quote: "In the back of the Tunnel, Lady Bunny did a game show, and my mother was one of the contestants, and my mother won. Lady Bunny said, what are you going to do with the prize money? And my mom said, give it to my daughter, Jenny Talia." },
      { episode: "s06e03", who: "Johnny Dynell", time: "00:43:20", quote: "I remember when Bunny and Ru and everybody came to the Pyramid, and they just fit right in, that whole scene." },
      { episode: "s01e10", who: "Joey Arias", time: "00:46:10", quote: "It wasn't until Bunny and all that whole crew showed up at the Pyramid that I got it. I could watch a drag show because it was hysterical." },
    ],
  },
  "mick-jagger": {
    story:
      "The Rolling Stones' singer, in the guests' stories at Nobody's, the Plaza and Andy Warhol's Montauk house. He took Bebe Buell out for her 21st birthday.",
    timeline: [
      ["1943", "Born 26 July in Dartford, Kent"],
      ["1962", "The Rolling Stones' first gig"],
      ["1971", "Marries Bianca Jagger"],
      ["1974", "Bebe Buell's belated 21st birthday: dinner, then a surprise visit to John Lennon"],
      ["Mid 70s", "With David Bowie at Cherry Vanilla's opening night at Reno Sweeney's"],
    ],
    liftedUp: [],
    rooms: ["The Rolling Stones", "Nobody's", "Max's Kansas City"],
    said: [
      { episode: "s04e03", who: "Bebe Buell", time: "00:58:32", quote: "I consider Jack Nicholson and Mick lifelong friends. I fell in love with Mick as most young girls did, but I was only nine going on ten. I'm 70 years old now. So to think that my entire life has been part of the Rolling Stones." },
      { episode: "s04e03", who: "Bebe Buell", time: "00:40:13", quote: "They were rehearsing in the big giant front room of Andy's Montauk estate. And Mick flew me in so that I could experience it and be there." },
      { episode: "s03e05", who: "Cherry Vanilla", time: "01:03:55", quote: "We took that one little shot in the dressing room. I had so much makeup on, I was on stage doing cabaret. This is the only picture I have with Mick and David next to me." },
      { episode: "s04e05", who: "Dustin Pittman", time: "00:05:07", quote: "Have a beer with Hendrix, have a beer with Al Kooper, have a beer with Jagger. That's how easy it was." },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLeBhhG1VTA00",
    videos: [
      { id: "hic-dnps6MU", title: "The Rolling Stones - Miss You (official promo, 1978)" },
      { id: "KDY7QpOUUss", title: "Rose Hartman on her photo of Mick at Bianca's birthday at Studio 54, 1977", at: ["Studio 54"] },
      { id: "vEb1boevBt4", title: "Mick Jagger, 82, talks to David Marchese (The Interview, New York Times, 2026)" },
    ],
    workVideos: { "The Rolling Stones": "hic-dnps6MU" },
  },
  "patrick-mcmullan": {
    // Living people baseline, run 9 Dec 2026 (daily patch): videos found on YouTube 9 Dec 2026, each description read and
    // embedding checked; `at` = the A–Z places the description (or the record's Wikipedia page) names.
    videos: [
      { id: "Mn17b20QqfY", title: "On the job with Patrick McMullan (The New York Times)" },
      { id: "TGJX2yRNE8A", title: "Patrick on his collection and his first camera, from Andy Warhol (artnet)" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLNawlhlvAHQ0",
    first: "Patrick",
    story:
      "The party photographer who brings every crowd together, from the Ninth Circle days to his own empire. He was there before he ever had a camera.",
    timeline: [
      ["Late 70s", "The Ninth Circle days, with Nora Burns and David Burns"],
      ["Early 80s", "Meets Sally Randall before he ever has a camera; their St. Patrick's Day parties"],
      ["Mid 80s", "One of the few photographers allowed to bring a camera into Area and Palladium"],
      ["80s", "Promotes Lisa Edelstein, the club scene's It girl"],
      ["Today", "The Patrick McMullan photo agency"],
    ],
    liftedUp: ["Lisa Edelstein"],
    rooms: ["Ninth Circle", "Area", "Palladium"],
    said: [
      { episode: "s01e03", who: "James St. James", time: "00:30:41", quote: "Patrick really was someone who took care of you and always promoted you and made sure that everything was perfect for you." },
      { episode: "s01e03", who: "Lisa Edelstein", time: "00:30:51", quote: "He genuinely loved me, Patrick." },
      { episode: "s06e07", who: "Sally Randall", time: "00:41:21", quote: "40 years. And Patrick I met before he ever had a camera in his hand." },
      { episode: "s05e01", who: "Nell Campbell", time: "00:38:52", quote: "Absolutely adorable, and consequently everyone loved him. It's just fantastic what it's done for his career. He has an empire. And he deserved it." },
      { episode: "s04e07", who: "Trey Speegle", time: "00:41:39", quote: "I was with Patrick McMullan at Nora Burns' show, and I was saying to Patrick, oh, you know, when I worked at magazines, I used to call in your contact sheets." },
      { episode: "s02e09", who: "James St. James", time: "00:43:13", quote: "In places like Area and Palladium, if you were Patrick McMullan or Wolfgang or Ben Buchanan, you had to be pre-approved in order to take the camera in." },
    ],
  },
  "jose-xtravaganza": {
    first: "José",
    story:
      "Ballet prodigy turned voguer from the House of Xtravaganza, who with his best friend Luis danced Madonna's Vogue around the world on the Blond Ambition Tour.",
    timeline: [
      ["80s", "Ballet prodigy at LaGuardia High School, where he meets Luis"],
      ["80s", "Joins the House of Xtravaganza first, and Luis follows"],
      ["1990", "Dances in Madonna's Vogue video and on the Blond Ambition Tour"],
      ["1991", "In Truth or Dare"],
      ["2016", "In Strike a Pose"],
      ["2021", "In Johnny Dynell's booth at the Pose closing party"],
    ],
    liftedUp: [],
    rooms: ["House of Xtravaganza", "Vogue balls / ballroom scene", "Blond Ambition World Tour"],
    said: [
      { episode: "s01e08", who: "Luis Xtravaganza Camacho", time: "00:04:21", quote: "Jose was a ballet prodigy when he walked into that school. He was one of the most beautiful male ballet dancers I've ever seen in my whole entire life. Whatever he had was palpable. You saw it right away." },
      { episode: "s01e08", who: "Luis Xtravaganza Camacho", time: "00:08:04", quote: "Jose always did it first. God bless him. He always did it first. And I'm like, wait, what's going on? Oh, I'm coming, I'm coming." },
      { episode: "s02e01", who: "Michelle Visage", time: "00:17:30", quote: "Angie, Danny, Jose, Luis, I knew all of them and none of them were ever shady or mean or awful. It was just like a house thing." },
      { episode: "s06e03", who: "Johnny Dynell", time: "00:41:40", quote: "Jose and Luis were there, and Jose was in the booth with me. And he's like, Daddy, do you believe this? And I'm like, I know, right? Because we were just kind of looking at this whole thing." },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLHssRD43FNKc",
    videos: [
      { id: "GuJQSAiODqI", title: "Madonna - Vogue (official video, 1990), which José and Luis choreographed" },
      { id: "lTaXtWWR16A", title: "Madonna - Vogue live at the 1990 MTV Video Music Awards, with the Blond Ambition dancers" },
      { id: "nrX_UyDwDOE", title: "Strike a Pose - official trailer (2016)" },
      { id: "ib-RfmDhrBY", title: "José Xtravaganza voguing (Wolfgang Busch, Preserving Ballroom History)" },
      { id: "3Y5MoBV05vA", title: "Andre Mizrahi vs José Xtravaganza at the New Way / Milan Alphabet Ball, 1993" },
      { id: "mcRi7kf6UTg", title: "José Gutierez Xtravaganza teaches the art of voguing (Creatively)" },
    ],
    workVideos: { "Vogue music video": "GuJQSAiODqI", "Strike a Pose": "nrX_UyDwDOE" },
  },
  "marc-jacobs": {
    // Living people baseline, run 9 Dec 2026 (daily patch): videos found on YouTube 9 Dec 2026, each description read and
    // embedding checked; `at` = the A–Z places the description (or the record's Wikipedia page) names.
    videos: [
      { id: "c8tJCprErC8", title: "Linda Evangelista and Marc Jacobs on the 90s (Vogue's Forces of Fashion)" },
      { id: "wwxveW3MymU", title: "The 1992 CFDA Awards and Marc's Perry Ellis autumn 1992 show (FashionTV)" },
      { id: "FZNrVYsw4Oc", title: "Marc Jacobs - Vogue Voices" },
      { id: "8Fdk41ve0dc", title: "Marc Jacobs in conversation with Stefano Tonchi (TimesTalks)" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLLtIRw1TjC18",
    workVideos: { "CFDA Designer of the Year (Marc Jacobs)": "wwxveW3MymU" },
    story:
      "The designer Nick Egan met as a hard-working Parsons kid, who later brought socialites downtown, judged the Love Ball and told James to go home and write.",
    timeline: [
      ["1984", "Graduates from Parsons; Nick Egan does the invitations for his first show"],
      ["1989", "A judge at the Love Ball"],
      ["1992", "The grunge collection for Perry Ellis; Nick makes the film for his Designer of the Year award"],
      ["90s", "Brings socialites down to the club scene, and Naomi Campbell to Squeezebox"],
      ["1997", "Creative director of Louis Vuitton, until 2013"],
    ],
    liftedUp: [],
    rooms: ["Love Ball", "Squeezebox", "Disco 2000", "Candied Camera"],
    said: [
      { episode: "s05e04", who: "Nick Egan", time: "00:38:59", quote: "He must have been 17 when I met him, and I think he'd just won the Young Designer of the Year at Parsons. And he was such a great enthusiastic kid, and he was so lovely." },
      { episode: "s05e04", who: "Nick Egan", time: "00:39:41", quote: "He didn't go out and he didn't party, which is something he did much later. But when we were all going out and getting wasted, Marc was at home working really hard. I'm really proud of what he's done in his life, because he deserves it." },
      { episode: "s06e01", who: "James St. James", time: "00:32:22", quote: "Marc Jacobs came up to me and he said, James, this world is what you go into after you have accomplished something. This is the celebration of the accomplishment. You have to write, James. Go and write, and afterwards you come and you enjoy the fruits of your labor." },
      { episode: "s01e02", who: "James St. James", time: "00:18:11", quote: "I remember Marc Jacobs would bring some of the socialites downtown to meet us." },
      { episode: "s03e10", who: "Miss Guy", time: "00:41:11", quote: "Naomi Campbell would come with Marc Jacobs and Courtney Love and Marilyn Manson and the guys from Green Day. And it was really great." },
      { episode: "s06e05", who: "Nora Burns", time: "00:47:52", quote: "We came up with this whole concept that Candied Camera was a huge hit and I'm bringing it back, and did a mockumentary, and then we had all these people like Sandra Bernhard and Marc Jacobs talking about how it changed their lives." },
    ],
  },
  "jean-paul-gaultier": {
    first: "Jean Paul",
    story:
      "The Paris designer who judged the Love Ball, gave Club USA its middle room and put club kids on his runway.",
    timeline: [
      ["1976", "First collection in Paris"],
      ["80s", "His lookalike contest at the Palladium; Michelangelo Signorile wins and walks in Paris"],
      ["1989", "A judge at the Love Ball"],
      ["1990", "Designs Madonna's Blond Ambition costumes"],
      ["1992", "Designs a room at Club USA"],
      ["1997", "Designs the costumes for Luc Besson's film The Fifth Element"],
      ["2020", "His last runway show"],
    ],
    liftedUp: ["Michelangelo Signorile", "Jenny Talia", "Zaldy"],
    rooms: ["Palladium", "Love Ball", "Club USA", "Régine's"],
    said: [
      { episode: "s02e08", who: "James St. James", time: "00:19:41", quote: "Gaultier was looking for a lookalike to send down the runway at his show in Paris, and there were about 40 bleached blonde twinks in a line. And it was a thundering ovation, and Gaultier fell on the floor, he was laughing so hard." },
      { episode: "s02e08", who: "Michelangelo Signorile", time: "00:20:16", quote: "You were a genius. You won me that contest, right? And then there I was in Paris." },
      { episode: "s02e03", who: "Susanne Bartsch", time: "00:42:39", quote: "The panel of judges was all celebs, Cindy Crawford, Jean-Paul Gaultier, Iman, all these big people." },
      { episode: "s02e07", who: "Jenny Talia", time: "00:20:49", quote: "Steven Meisel saw me in the Gaultier show. And I got a call when I got back that he wanted me for the campaign." },
      { episode: "s04e04", who: "Zaldy", time: "00:39:20", quote: "I did these amazing shows, you know, like incredible Mugler and Gaultier and Westwood." },
      { episode: "s06e07", who: "Sally Randall", time: "01:01:54", quote: "What did survive was my Jean-Paul Gaultier. And a lot of it I've sold." },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLZ9utXkTt-to",
    videos: [
      { id: "0jZXBmBL5Cw", title: "Jean Paul Gaultier talks clubbing in London, Madonna and teddy bears (i-D)" },
      { id: "T8yETDcK-zo", title: "MTV News on his Blond Ambition World Tour costumes, 1990" },
      { id: "6GJsIQ1IQmo", title: "Jean Paul Gaultier tells the story of his 1986 show (Loïc Prigent, in French with English subtitles)" },
      { id: "xdqa96j9KSs", title: "His first time on TV, February 1982 (INA, in French)" },
      { id: "NEsKhEeukaE", title: "Jean Paul Gaultier on Madonna and his Fashion Freak Show (BBC Newsnight)" },
    ],
    workVideos: { "Blond Ambition World Tour": "T8yETDcK-zo" },
  },
  marilyn: {
    // Living people baseline, run 10 Dec 2026 (daily patch): videos found on YouTube 10 Dec 2026, each description read and
    // embedding checked; `at` = the A–Z places the description names.
    // Lisa's YouTube playlist, same order, PUBLIC (Voting Everyone), made 10 Dec 2026.
    playlist: "https://www.youtube.com/playlist?list=PLARai9hvHmnM",
    videos: [
      { id: "tBbolfmVHJA", title: "Marilyn - Calling Your Name, the music video (1983)" },
      { id: "CfH2pCanQOw", title: "Marilyn - Calling Your Name on Top of the Pops, 1983" },
      { id: "-5iDKWV6Chg", title: "Eurythmics - Who's That Girl?, the official video, with Marilyn (1983)" },
    ],
    workVideos: { "Marilyn – 'Calling Your Name'": "tBbolfmVHJA", "Eurythmics – 'Who's That Girl?'": "-5iDKWV6Chg" },
    story:
      "Boy George's friend from the London Blitz scene and a pop star of 1983, so stunning that Miss Guy copied the look and James followed him everywhere.",
    timeline: [
      ["Early 80s", "Blitz Kid in London, with Boy George and Philip Sallon"],
      ["1983", "Appears in Eurythmics' Who's That Girl video; his single Calling Your Name"],
      ["1985", "In LA with Culture Club's tour, where Miss Guy first sees him"],
      ["80s", "In New York with Boy George; snatches a boy from James backstage"],
    ],
    liftedUp: [],
    rooms: ["Blitz Club"],
    said: [
      { episode: "s03e10", who: "Miss Guy", time: "00:21:35", quote: "I was also ripping off her look, and I'm sure she didn't like that one. I didn't look half as good as Marilyn. I mean, Marilyn was stunning." },
      { episode: "s03e10", who: "James St. James", time: "00:21:23", quote: "Marilyn was so nasty to me, though. Marilyn was always so mean, but I loved him. I would follow him around everywhere." },
      { episode: "s05e04", who: "Nick Egan", time: "00:26:15", quote: "They used to call me the King of the Queens, because all my friends were Philip Sallon, Marilyn. George and Marilyn had their thing going, and we'd all go out for dinner with each other." },
      { episode: "s04e07", who: "James St. James", time: "00:24:33", quote: "I went backstage and I was making out with him, thinking I was going home with him. And in swooped Boy George and Marilyn, who snatched him from my clutches." },
    ],
  },
  "david-lachapelle": {
    // Living people baseline, run 10 Dec 2026 (daily patch): videos found on YouTube 10 Dec 2026, each description read and
    // embedding checked; `at` = the A–Z places the description names.
    // Lisa's YouTube playlist, same order, PUBLIC (Voting Everyone), made 10 Dec 2026.
    playlist: "https://www.youtube.com/playlist?list=PLer2lmtVrqP8",
    videos: [
      { id: "AJ1Ghzg1Q5c", title: "VICE Meets David LaChapelle: his early New York days, working at Studio 54 and the Mudd Club nights", at: ["Studio 54", "Mudd Club"] },
      { id: "21oVEDEBUF8", title: "David LaChapelle on starting out at Interview magazine at 17 (MTV Breaks)" },
      { id: "xmqKlVaKvE4", title: "Rize (2005) - the trailer" },
    ],
    workVideos: { "Studio 54": "AJ1Ghzg1Q5c", "Interview magazine": "21oVEDEBUF8", "Rize": "xmqKlVaKvE4" },
    story:
      "The photographer who made Amanda Lepore his muse, built a house for the Love Ball and helped shape and spread the Heatherette look.",
    timeline: [
      ["80s", "Andy Warhol gives him his first job, at Interview"],
      ["90s", "His house at the Love Ball, which Zaldy calls absolutely incredible"],
      ["90s", "Makes Amanda Lepore his muse"],
      ["2000s", "Photographs Heatherette, Paris Hilton and the club crowd"],
      ["2005", "Directs Rize"],
      ["2010", "Shoots Lady Gaga for Rolling Stone, in Michael Schmidt's bubble look"],
    ],
    liftedUp: ["Amanda Lepore"],
    rooms: ["Interview magazine", "Love Ball", "Heatherette"],
    said: [
      { episode: "s05e03", who: "Amanda Lepore", time: "00:37:49", quote: "I thought that it was just like staying, so I stayed there. And when he came back, I was in that pose. And he was like, oh my God, this is like the model for me." },
      { episode: "s05e03", who: "Amanda Lepore", time: "01:05:23", quote: "It would definitely make a good movie, too. David LaChapelle was going to do it at one time." },
      { episode: "s01e03", who: "Lisa Edelstein", time: "00:38:09", quote: "David LaChapelle is another one who really loves to be around people who at any moment are going to teeter over the edge. That kind of high wire act is a very exciting energy to be around." },
      { episode: "s02e06", who: "Michael Schmidt", time: "00:42:55", quote: "I showed up to the shoot, and David said, look, the set is not finished, so we're not going to be able to shoot it. So, of course, I was heartbroken." },
      { episode: "s04e04", who: "Zaldy", time: "00:32:55", quote: "And we won. Even though there was an amazing competition, I remember David LaChapelle's was absolutely incredible." },
      { episode: "s04e08", who: "Richie Rich", time: "00:48:03", quote: "I knew David, like we all did in the club scene, and Amanda, you know, with him." },
    ],
  },
  "grace-jones": {
    // Tour dates: Bandsintown + own site/news, 13 Dec 2026; corrected 17 Dec 2026: Down The Rabbit Hole (De Groene Heuvels, Ewijk) runs
    // 2-4 July 2027 and has not said her day yet (festivalinfo.nl, festapp.io, JamBase). Kept up to date by the weekly tour check
    // (/mnt/project-files/tours/RUNBOOK.md, Lisa 13 Dec 2026).
    tour: {
      who: "Grace",
      name: "Summer 2027",
      note: "One date announced so far: the Down The Rabbit Hole festival in the Netherlands, 2-4 July 2027 (her day is not out yet).",
      tickets: "https://www.bandsintown.com/a/18491-grace-jones",
      seller: "the venues",
      site: "https://gracejones.com/",
      dates: [
        ["2027-07-02", "Ewijk, Netherlands", "Down The Rabbit Hole (2-4 July, day to be announced)"],
      ],
    },
    // Living people baseline, run 10 Dec 2026 (daily patch): videos found on YouTube 10 Dec 2026, each description read and
    // embedding checked; `at` = the A–Z places the description names.
    // Lisa's YouTube playlist, same order, PUBLIC (Voting Everyone), made 10 Dec 2026.
    playlist: "https://www.youtube.com/playlist?list=PLPVBNspsaQJ8",
    videos: [
      { id: "Tc1IphRx1pk", title: "Grace Jones - Pull Up to the Bumper, the official video (from Nightclubbing, 1981)" },
      { id: "Z0XLzIswI2s", title: "Grace Jones - Slave to the Rhythm, the video (1985)" },
      { id: "9e4s0fwcbj0", title: "Grace Jones - Slave to the Rhythm at the Palladium, New Year's Eve 1991, in a David Spada costume", at: ["Palladium"] },
      { id: "svsVSvWqhzU", title: "Grace Jones - I'm Not Perfect (But I'm Perfect for You) at the Palladium, New Year's Eve 1991", at: ["Palladium"] },
      { id: "_8FEJSxlzTY", title: "A View to a Kill (1985) - the trailer" },
      { id: "_6Lq_xr8MIY", title: "Grace Jones: Bloodlight and Bami (2017) - the official trailer" },
    ],
    workVideos: { "Grace Jones – Nightclubbing": "Tc1IphRx1pk", "Grace Jones – Slave to the Rhythm": "Z0XLzIswI2s", "Palladium": "9e4s0fwcbj0", "A View to a Kill": "_8FEJSxlzTY", "Grace Jones: Bloodlight and Bami": "_6Lq_xr8MIY" },
    story:
      "Model, singer and nightclub queen who held court in the Limelight library and played the Sound Factory's first Halloween, rider and all.",
    timeline: [
      ["1976", "That's the Trouble, her first single"],
      ["1980", "Warm Leatherette, the record playing when Heatherette got its name"],
      ["1981", "Nightclubbing"],
      ["80s", "Dates Dolph Lundgren; the two hang out in the Limelight library"],
      ["Mid 80s", "Her party at the Palladium"],
      ["1985", "May Day in the Bond film A View to a Kill; Slave to the Rhythm with Trevor Horn"],
      ["80s", "On stage at the Paradise Garage, body-painted by Keith Haring"],
      ["1989", "A two-hour Halloween concert at the Sound Factory"],
      ["2017", "Bloodlight and Bami, Sophie Fiennes's film about her"],
    ],
    liftedUp: [],
    rooms: ["Studio 54", "Area", "Palladium", "Limelight", "Sound Factory"],
    said: [
      { episode: "s06e02", who: "Christina Visca", time: "00:31:16", quote: "She had a chair that she said had to be a certain chair, it had to be a certain height. It was just very stressful. And I remember the rider with the certain champagne and the sushi from this restaurant." },
      { episode: "s06e02", who: "James St. James", time: "00:31:50", quote: "I also know from just being a fan of Grace and seeing her a hundred times in my life that when she says she's going on at two, that means 10 o'clock in the morning." },
      { episode: "s01e02", who: "Michael Musto", time: "01:02:02", quote: "Dolph Lundgren and Grace Jones, when they were a couple, they would hang out in the library and you could just talk to these people." },
      { episode: "s05e06", who: "Christopher Makos", time: "00:16:47", quote: "I have an unbelievable picture of Grace Jones, who was dating Dolph Lundgren at the time. And everybody used to go down to the piers sunbathing." },
      { episode: "s02e10", who: "Brian Belovitch", time: "00:36:02", quote: "I sat down with Grace and it was right at the time when her first big hit came out. It was a very exciting time to be alive." },
      { episode: "s02e06", who: "Michael Schmidt", time: "00:09:13", quote: "Grace Jones was there. I think the opening was Art. And it was one where Andy Warhol stood in the vitrine." },
    ],
  },
  "iggy-pop": {
    // Tour dates: Bandsintown + own site/news, 13 Dec 2026; checked again 17 Dec 2026: six German open-air shows announced 14 Dec
    // (Stuttgarter Zeitung, karlobag.eu; presale 16 Dec, on sale 18 Dec). Kept up to date by the weekly tour check
    // (/mnt/project-files/tours/RUNBOOK.md, Lisa 13 Dec 2026).
    tour: {
      name: "Summer 2027",
      note: "Six open-air shows in Germany in June 2027, plus Rock Werchter in Belgium and Open'er in Poland.",
      tickets: "https://www.iggypop.com/",
      site: "https://www.iggypop.com/",
      dates: [
        ["2027-06-03", "Berlin, Germany", "Zitadelle Spandau"],
        ["2027-06-08", "Hamburg, Germany", "Stadtpark Open Air"],
        ["2027-06-11", "Ulm, Germany", "Klosterhof Wiblingen"],
        ["2027-06-14", "Idstein, Germany", "Hessentag-Arena"],
        ["2027-06-16", "Cologne, Germany", "Tanzbrunnen"],
        ["2027-06-19", "Werchter, Belgium", "Rock Werchter Parklife 2027"],
        ["2027-06-22", "Hannover, Germany", "Gilde Parkbühne"],
        ["2027-07-02", "Gdynia, Poland", "Open'er Festival 2027"],
      ],
    },
    // Living people baseline, run 10 Dec 2026 (daily patch): videos found on YouTube 10 Dec 2026, each description read and
    // embedding checked; `at` = the A–Z places the description names.
    // Lisa's YouTube playlist, same order, PUBLIC (Voting Everyone), made 10 Dec 2026.
    playlist: "https://www.youtube.com/playlist?list=PLShPTzJKpZTw",
    videos: [
      { id: "def3ob2h-1s", title: "Iggy Pop - Real Wild Child (Wild One), the music video (1986)" },
      { id: "ZcMuCncbQGc", title: "Iggy Pop - Nightclubbing, live at the Ritz, New York, 14 November 1986", at: ["The Ritz"] },
      { id: "T14C1JXXafA", title: "Iggy Pop - Nightclubbing, from The Idiot (1977)" },
    ],
    workVideos: { "Real Wild Child": "def3ob2h-1s", "The Ritz": "ZcMuCncbQGc", "Iggy Pop – 'Nightclubbing'": "ZcMuCncbQGc", "Iggy Pop – The Idiot": "T14C1JXXafA" },
    first: "Iggy",
    story:
      "The Stooges singer, a friend from the Max's days who Bebe Buell patched up, and whose Blah-Blah-Blah cover and Real Wild Child video Nick Egan made.",
    timeline: [
      ["Early 70s", "Cuts himself on stage at Max's; Bebe Buell cleans him up and he turns up at her door"],
      ["70s", "Photographed by Dustin Pittman, a friend from before anyone made it"],
      ["1977", "The Idiot, produced by David Bowie, with Nightclubbing, which they wrote together"],
      ["1986", "Blah-Blah-Blah, with Nick Egan's cover and Real Wild Child video"],
    ],
    liftedUp: [],
    rooms: ["Max's Kansas City", "Mudd Club"],
    said: [
      { episode: "s04e03", who: "Bebe Buell", time: "00:34:10", quote: "He was in need of help, and nobody was helping him. So I helped him. And he asked me where I lived, and I said my address only one time. Don't underestimate this kid, ever. He retained everything I said." },
      { episode: "s04e03", who: "Bebe Buell", time: "00:38:09", quote: "I'm not a one night stand kind of person. So I always cultivated relationships, even if they were brief, even if they only lasted two weeks with Iggy." },
      { episode: "s05e04", who: "Nick Egan", time: "00:13:55", quote: "I did the Iggy Pop Blah-Blah-Blah album cover. And yeah, he was a great character." },
      { episode: "s02e06", who: "Michael Schmidt", time: "00:47:26", quote: "Over the entire floor, I spelled out in Braille the lyrics to the Iggy Pop song Nightclubbing." },
      { episode: "s04e05", who: "Dustin Pittman", time: "00:31:34", quote: "David and Lou and Iggy, they were friends of mine before. We were all struggling." },
    ],
  },
  cher: {
    // Living people baseline, run 10 Dec 2026 (daily patch): videos found on YouTube 10 Dec 2026, each description read and
    // embedding checked; `at` = the A–Z places the description names.
    // Lisa's YouTube playlist, same order, PUBLIC (Voting Everyone), made 10 Dec 2026.
    playlist: "https://www.youtube.com/playlist?list=PLK407wu7PCYU",
    videos: [
      { id: "nZXRV4MezEw", title: "Cher - Believe, the official video (1998)" },
      { id: "iO7oPM_btsU", title: "Cher on The RuPaul Show, 1997: the interview and her song" },
      { id: "cYsLiOQdBeA", title: "Moonstruck (1987) - the trailer" },
      { id: "Q6d3CszheJM", title: "Mermaids (1990) - the trailer" },
      { id: "BERd61bDY7k", title: "Sonny & Cher - I Got You Babe on Top of the Pops, 1965" },
    ],
    workVideos: { "Cher – 'Believe'": "nZXRV4MezEw", "The RuPaul Show": "iO7oPM_btsU", "Moonstruck": "cYsLiOQdBeA", "Mermaids": "Q6d3CszheJM", "Sonny & Cher – 'I Got You Babe'": "BERd61bDY7k" },
    story:
      "The star who taught Michael Schmidt how glamorous a woman could be, turned down It's Raining Men and was famously turned away at Nell's door.",
    timeline: [
      ["1982", "Turns down It's Raining Men, as Paul Jabara told Martha Wash"],
      ["80s", "Sees Michael Schmidt's chain-mail dress in a shop window and calls him"],
      ["1987", "Moonstruck: the Oscar for best actress"],
      ["Late 80s", "Turned away at Nell's door; Nell apologises at Barneys three days later"],
      ["1990", "Mermaids"],
      ["1996-98", "A guest on The RuPaul Show"],
      ["1998", "Believe"],
    ],
    liftedUp: ["Michael Schmidt"],
    rooms: ["Nell's", "The RuPaul Show"],
    said: [
      { episode: "s02e06", who: "Michael Schmidt", time: "00:22:14", quote: "I grew up on Cher. She informed everything about who I was as a kid, who I am as a designer, who I am as a gay man. She really, really taught me and taught us all how glamorous a woman could be." },
      { episode: "s02e06", who: "Michael Schmidt", time: "00:20:10", quote: "So the dress is in the store, and the next day, lo and behold, Cher walks by." },
      { episode: "s05e01", who: "Nell Campbell", time: "00:35:10", quote: "Famously, Cher was turned away at the door. I bumped into her in Barneys three days later. I adore Cher, and I was so mortified and threw myself at her mercy, and she just found the whole thing amusing." },
      { episode: "s03e02", who: "Martha Wash", time: "00:17:35", quote: "He said that Barbra Streisand turned it down, Donna Summer turned it down, Diana Ross turned it down. Cher turned it down." },
      { episode: "s06e07", who: "Sally Randall", time: "00:36:06", quote: "She said only three other people have ever turned down David Letterman, and one of them was Cher." },
      { episode: "s03e10", who: "Miss Guy", time: "00:05:51", quote: "I was always obsessed with like Kiss or Bowie or Cher or Elton John, anybody that was visual." },
    ],
  },
  "david-glamamore": {
    first: "Glamamore",
    story:
      "Drag queen and designer 'Mr. David', who sewed the Boy Bar looks in the basement, took Connie Fleming to Boy Bar and is writing her biography.",
    timeline: [
      ["80s", "Works at the Antique Boutique, where a Mr. Blackwell dress makes him and Connie friends"],
      ["80s", "Takes Connie to Boy Bar and introduces her to Matthew Kasten"],
      ["Late 80s", "On the Boy Bar stage with Connie and Shannon; makes the outfits downstairs"],
      ["Later", "In San Francisco, drag parent to Domonique Echeverria with Juanita MORE!"],
      ["Now", "Writing Connie Fleming's biography"],
    ],
    liftedUp: ["Connie Fleming", "Domonique Echeverria"],
    rooms: ["Antique Boutique", "Boy Bar"],
    said: [
      { episode: "s02e05", who: "Connie Fleming", time: "00:08:03", quote: "She looked at the label and it said Mr. Blackwell. And we both in unison turned around and said, yes, Mr. Blackwell used to be a designer. And as it came out of our mouths, we looked each other in the eye, and that was it." },
      { episode: "s02e05", who: "Connie Fleming", time: "00:17:29", quote: "And we had Glamamore, Mr. David, who would be on the sewing machine downstairs in the basement finishing up." },
      { episode: "s02e05", who: "James St. James", time: "00:18:13", quote: "I think I had some Mr. David originals until the 2000s. I wish I still had some." },
      { episode: "s03e10", who: "Miss Guy", time: "00:18:09", quote: "That first night we saw Connie, Glamamore and Shannon, I had never seen anything like that, because Glamamore was so demented, and Connie was so gorgeous." },
      { episode: "s03e07", who: "Domonique Echeverria", time: "00:02:12", quote: "I was a child of Juanita MORE! and David Glamamore, who helped birth the legend." },
      { episode: "s03e07", who: "James St. James", time: "00:02:29", quote: "Old friends, old, old, old friends. Glamamore is iconic." },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLZu6dRlf752A",
    videos: [
      { id: "onTHBduvfPs", title: "Glamamore - Half Man Half Woman, on stage in San Francisco, 2006" },
      { id: "sModEF2NqnE", title: "David Glamamore at The Stud, San Francisco, July 2016", at: ["The Stud"] },
      { id: "kIh3fbdHxvM", title: "David Glamamore - If You Don't Know Me by Now, at the Rickshaw Stop, San Francisco" },
      { id: "2MZ6Th3p9Ks", title: "Mr. David Glamamore at the last Princess night at Oasis, San Francisco, 2025" },
    ],
    workVideos: { "The Stud": "sModEF2NqnE" },
  },
  "naomi-campbell": {
    // Living people baseline, run 10 Dec 2026 (daily patch): videos found on YouTube 10 Dec 2026, each description read and
    // embedding checked; `at` = the A–Z places the description names.
    // Lisa's YouTube playlist, same order, PUBLIC (Voting Everyone), made 10 Dec 2026.
    playlist: "https://www.youtube.com/playlist?list=PLBNb83z5EAx8",
    videos: [
      { id: "diYAc7gB-0A", title: "George Michael - Freedom! '90, the official video, with Naomi Campbell (1990)" },
      { id: "0_vCmthxE2I", title: "Naomi Campbell on shooting the Freedom! '90 video (Watch What Happens Live)" },
    ],
    workVideos: { "George Michael – 'Freedom! '90'": "diYAc7gB-0A" },
    story:
      "The supermodel who came to Love Machine every week with Linda and Christy, walked for Heatherette and turned up at Squeezebox with Marc Jacobs.",
    timeline: [
      ["Mid 80s", "Starts modelling in London as a teenager"],
      ["Early 90s", "At Love Machine every week with Linda Evangelista and Christy Turlington"],
      ["90s", "The red cowgirl look at Mugler was first meant for her, Connie says"],
      ["1990", "Lip-syncs George Michael's Freedom! '90 in David Fincher's video, with Linda, Christy, Cindy and Tatjana"],
      ["1994", "The part Kevin Aviance plays in Madonna's Secret video was first meant for her, he heard"],
      ["90s", "Comes to Squeezebox with Marc Jacobs"],
      ["2000s", "Walks for Heatherette in a star-spangled dress"],
    ],
    liftedUp: [],
    rooms: ["Love Machine", "Squeezebox", "Heatherette"],
    said: [
      { episode: "s04e08", who: "Richie Rich", time: "00:48:50", quote: "Naomi Campbell walked a few times, which was amazing to me. I went to her house for a fitting, best fitting of my life. And then she showed up. Boom. And the whole audience gagged in this star-spangled dress." },
      { episode: "s03e08", who: "Larry Tee", time: "00:24:57", quote: "The supermodels would come as a cluster. I call it a supermodel cluster, with Linda, Christy and Naomi every week." },
      { episode: "s03e08", who: "James St. James", time: "00:23:29", quote: "One night I was tripping on acid and I'm walking up the stairs, and Naomi Campbell, Linda Evangelista and Christy Turlington are walking down the stairs." },
      { episode: "s04e07", who: "Trey Speegle", time: "00:48:29", quote: "Naomi Campbell came and sat on the arm of the chair and took the glass out of his hand and drank the champagne and handed it back to him." },
      { episode: "s04e04", who: "Zaldy", time: "00:40:11", quote: "I'm sitting there wearing corsets, waiting with Naomi Campbell to have a fitting." },
      { episode: "s02e05", who: "Connie Fleming", time: "00:30:35", quote: "That look was originally Naomi Campbell's. And she couldn't make the fittings." },
      { episode: "s05e03", who: "Amanda Lepore", time: "00:49:37", quote: "He ran into Naomi Campbell and she said, oh my God, you're naked." },
    ],
  },
  "steve-mass": {
    story:
      "Founder and owner of the Mudd Club, who let teenagers' ideas happen, put Chi Chi on the door and Johnny in the DJ booth, and changed the door rules from his office intercom. Jean-Michel Basquiat danced there most nights.",
    timeline: [
      ["70s", "Part of the CBGB crowd around James Chance and Anya Phillips"],
      ["1978", "Opens the Mudd Club on White Street, with Anya Phillips and Diego Cortez as his muses"],
      ["Late 70s", "Makes Chi Chi Valenti the door and Johnny Dynell, who owns no records, the DJ"],
      ["1979", "Jean-Michel Basquiat, still SAMO, is on the dance floor most nights, and his band Gray plays the club"],
      ["Early 80s", "Eric Goode builds a Grecian grotto in the basement; Eric and Serge Becker get their start"],
      ["1983", "The Mudd Club closes"],
      ["80s", "Opens a bowling-alley club with Eric Goode as the Mudd Club fades"],
      ["2001", "Opens a second Mudd Club, in Berlin"],
    ],
    liftedUp: ["Johnny Dynell", "Chi Chi Valenti", "Eric Goode", "Serge Becker", "Richard Boch"],
    rooms: ["Mudd Club", "CBGB"],
    // On film (Lisa, 13 Dec 2026: "combine 'xxx work' ... apply
    // to all"): work beside On film. Embeddable, checked with YouTube oEmbed 15 Dec 2026.
    videos: [
      { id: "bL72v2PIuaw", title: "Making the Mudd Club with Steve Mass (Steven Hager)", at: ["Mudd Club"] },
      { id: "f_iI7ft2OFU", title: "Mudd Club reunion highlights", at: ["Mudd Club"] },
      { id: "X5q0rWcEkzI", title: "The Mudd Club in 1980, with John Waters (Footage File)", at: ["Mudd Club"] },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLIRrVzW3GZ-g",
    workVideos: { "Mudd Club": "bL72v2PIuaw" },
    said: [
      { episode: "s02e11", who: "Richard Boch", time: "00:18:13", quote: "What was great about Steve was he allowed so much to happen. If one of these kids, Howie Pyro, Phoebe Fitch, any of these people, presented Steve with an idea, Steve would go, oh, yeah, let's do that." },
      { episode: "s02e11", who: "Richard Boch", time: "00:19:04", quote: "Steve being a wild man, it was all up here. It wasn't in a physical kind of way. I can honestly say I've never seen Steve on a dance floor." },
      { episode: "s06e03", who: "Johnny Dynell", time: "00:05:56", quote: "I had never DJ'd. I didn't even own any records, nothing. And Steve Mass, the owner, was like, okay, you can be the DJ. That was that kind of punk mentality." },
      { episode: "s06e03", who: "Chi Chi Valenti", time: "00:20:33", quote: "I wanted to be the cigarette girl, because that to me was going to be the best job. And Steve Mass actually said, no, it's not dominant enough. You have to work the door." },
      { episode: "s06e03", who: "Chi Chi Valenti", time: "00:21:33", quote: "Steve calling us on the intercom from his office going like, no fat people tonight, or no black leather jackets. You know, random." },
      { episode: "s03e06", who: "Eric Goode", time: "00:06:52", quote: "I designed the Grecian grotto in the basement of the Mudd Club, and it was terrible. It was so hideous. And Steve Mass loved it." },
      { episode: "s01e07", who: "Rudolf Piper", time: "00:45:24", quote: "Even Steve Mass at the Mudd Club, weirdo as he was, he had some charisma. Something he had that people felt." },
    ],
  },
  // Batch 3 (daily run 22 Nov 2026). Facts: Wikipedia / TVmaze read 22 Nov 2026 and the episodes.
  "benjamin-liu": {
    story:
      "Andy Warhol's assistant from 1982 to 1986 and, in drag, Ming Vauze, who walked Madison Avenue with a stack of Interview magazines for Andy to sign and passed on Andy's go-ahead for Michael Musto's book blurb.",
    timeline: [
      ["1952", "Born in Taipei, Taiwan"],
      ["Late 70s", "Moves from San Francisco to New York with his boyfriend Rags"],
      ["1982", "Andy Warhol hires him as his assistant"],
      ["80s", "Performs in drag as Ming Vauze at the Peppermint Lounge: 'just off the boat'"],
      ["1985", "Third judge at Andy Anderson's show at Danceteria, in James's diary"],
      ["1986", "Leaves the job but keeps visiting the studio on Fridays; Andy's blurb for Michael Musto's Downtown comes through him"],
      ["1998", "Helps with Quentin Crisp's 90th birthday party"],
    ],
    liftedUp: [],
    rooms: ["The Factory", "Interview magazine", "Peppermint Lounge", "Danceteria"],
    said: [
      { episode: "s01e02", who: "Michael Musto", time: "00:30:23", quote: "I was thrilled that through Benjamin Liu, his assistant, he came up with that blurb on the cover of my book, Downtown. Andy never said it. Andy'd tell Benjamin, tell Michael to write whatever he wants and I'll put my name on it." },
      { episode: "s06e01", who: "James St. James", time: "00:22:04", quote: "Andy arrived with Benjamin Liu. And everyone was like, James, James, James, over here. And Andy said, who's that? And Benjamin said, that's James St. James, you don't know? And Benjamin told me that story later." },
      { episode: "s04e07", who: "Trey Speegle", time: "00:08:25", quote: "No one was there, and Benjamin Liu was performing in drag as Ming Vauze. And Ming Vauze's catchphrase was 'just off the boat'." },
      { episode: "s04e07", who: "Trey Speegle", time: "00:09:16", quote: "He would meet Andy uptown at the townhouse, and then they would walk down Madison Avenue, Benjamin carrying Interview magazines, Andy with a Sharpie, so that whoever they would run into, he could sign the latest Interview and hand it out." },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLThsT8MSXnnw",
    videos: [
      { id: "TSb5JEMzYrI", title: "Andy Warhol meets James St. James at Michael Musto's birthday party, 18 Dec 1985: Benjamin brings Andy (Nelson Sullivan)" },
      { id: "rmXJRrtsC90", title: "Benjamin Liu and James St. James at Michael Musto's party, 1985 (Nelson Sullivan)" },
      { id: "UZA-OXAI8To", title: "Benjamin Liu as Ming at Lady Bunny's Wigstock (Nelson Sullivan)", at: ["Wigstock"] },
    ],
  },
  // Michael Holman's page (Lisa, 16 Dec 2026, Basquiat thread: the people in Netflix's Jean-Michel Basquiat). Facts:
  // Wikipedia (Michael Holman (filmmaker), Gray (band), Graffiti Rock); Red Bull Music Academy Daily, "Early Hip-Hop
  // Evangelist Michael Holman" (2015); RogerEbert.com on the 2026 film. Videos: the films he made and is in.
  "michael-holman": {
    videos: [
      { id: "eLuySKwDvhM", title: "Jean-Michel Basquiat (Netflix, 2026) - the trailer: Michael talks about Jean-Michel in the film" },
      { id: "pZ6qzDnQzGI", title: "Downtown 81 - trailer: Gray's Drum Mode is on its soundtrack" },
    ],
    story:
      "Filmmaker and hip-hop pioneer who threw the Canal Zone party in 1979, met Jean-Michel Basquiat there and started the noise band Gray with him. He went on to make Graffiti Rock, the first hip-hop TV show, and wrote the story for the 1996 film Basquiat.",
    timeline: [
      ["1978", "Moves to New York in May from San Francisco, after a stint with the Tubes, and works on Wall Street"],
      ["1979", "The Canal Zone party on 29 April with Stan Peskett and Fab 5 Freddy: hip-hop for the downtown crowd. Jean-Michel Basquiat comes and paints"],
      ["1979", "Starts Gray with Jean-Michel - first called Test Pattern, named after Gray's Anatomy - with Wayne Clifford, Shannon Dawson, Nick Taylor and later Vincent Gallo"],
      ["1979-81", "Gray plays the Mudd Club, CBGB, Max's Kansas City and Hurrah; Drum Mode ends up on the Downtown 81 soundtrack"],
      ["Early 80s", "With Ruza Blue, brings the South Bronx hip-hop crowd downtown, as Nick Egan remembers"],
      ["1983", "Starts Hip Hop International and manages the New York City Breakers"],
      ["1984", "Makes and hosts Graffiti Rock, the first hip-hop TV show, with Run-DMC; helps produce Beat Street"],
      ["1996", "'Story by' on Julian Schnabel's film Basquiat, and in it"],
      ["2010", "Gray comes back with Nick Taylor: the album Shades Of..."],
      ["2016", "His archive goes to the New York Public Library"],
      ["2026", "Talks about Jean-Michel in the Netflix film Jean-Michel Basquiat (2026 film)"],
    ],
    liftedUp: [],
    rooms: ["Mudd Club", "CBGB", "Max's Kansas City", "Hurrah"],
    said: [
      { episode: "s02e11", who: "Richard Boch", time: "00:37:13", context: "The Mudd Club kids and Anita Sarko's nights", quote: "And, you know, I mean, Michael Holman, who is Jean's, one of Jean's best friends." },
      { episode: "s02e11", who: "James St. James", time: "00:37:22", context: "Michael remembers Anita too", quote: "He tells that same story. They would love it when Anita was playing." },
      { episode: "s05e04", who: "Nick Egan", time: "00:21:38", context: "Hip-hop comes downtown", quote: "People in Manhattan didn't know about Afrika Bambaataa or Grandmaster Flash. But we kind of did, because of a girl called Blue and a guy called Michael Holman, a filmmaker. He got all of the people we ended up working with, graffiti artists included, together." },
      { episode: "s01e10", who: "Joey Arias", time: "00:04:17", context: "After Arias with a Twist", quote: "Michael Holman saw Arias with a Twist, and he looked at me and said, I can't say anything except: you're engineered to perform." },
    ],
  },
  "kenny-scharf": {
    // Living people baseline, run 10 Dec 2026 (daily patch): videos found on YouTube 10 Dec 2026, each description read and
    // embedding checked; `at` = the A–Z places the description names.
    // Lisa's YouTube playlist, same order, PUBLIC (Voting Everyone), made 10 Dec 2026.
    playlist: "https://www.youtube.com/playlist?list=PLWKWJHrD4eR0",
    videos: [
      { id: "nDO7vVHykkc", title: "Kenny Scharf: When Worlds Collide (2020) - the trailer" },
      { id: "A5QAhf2mSJU", title: "Kenny Scharf's Cosmic Cavern: the black-light room he first made in 1981" },
      { id: "Zkokjjn_Z70", title: "Kenny Scharf talks to Pharrell Williams about Keith Haring and Jean-Michel Basquiat" },
      { id: "-u342vHUhoY", title: "In the studio with Kenny Scharf (The Hundreds, 2015)" },
    ],
    workVideos: { "Kenny Scharf: When Worlds Collide": "nDO7vVHykkc" },
    story:
      "Painter from Los Angeles who studied at the School of Visual Arts with Keith Haring, ran between Club 57 and the Mudd Club with Jean-Michel Basquiat, and painted rooms for the Palladium and the Tunnel.",
    timeline: [
      ["1958", "Born 23 November in Los Angeles"],
      ["1980", "BFA in painting at the School of Visual Arts, where Keith Haring and Sally Randall are in his year; shows in the Times Square Show"],
      ["1981", "The Cosmic Closet in the Times Square apartment he shares with Keith Haring; Customized Appliances at Club 57"],
      ["Early 80s", "One of the few who go to both Club 57 and the Mudd Club"],
      ["Mid 80s", "His room at Steve Rubell's Palladium"],
      ["1986", "Paints the cover of the B-52's Bouncing Off the Satellites"],
      ["1989", "Makes one of the Love Ball trophies for Susanne Bartsch"],
      ["90s", "Art for Club USA; the Cosmic Cavern at the far end of the Tunnel (1996)"],
      ["2017", "His work in MoMA's Club 57 show"],
      ["2020", "When Worlds Collide, a documentary about him"],
      ["2026", "Talks about his friend Jean-Michel Basquiat in the Netflix film Jean-Michel Basquiat (2026 film)"],
    ],
    liftedUp: [],
    rooms: ["Club 57", "Mudd Club", "Palladium", "Tunnel", "Club USA"],
    said: [
      { episode: "s01e02", who: "Michael Musto", time: "00:49:32", quote: "The artists overnight were Keith Haring, Kenny Scharf, Jean-Michel Basquiat. And it turned out they weren't flashes in the pan." },
      { episode: "s02e11", who: "James St. James", time: "00:55:14", quote: "I think Kenny Scharf was the one who said that 57 was groovy, but the Mudd Club was cool." },
      { episode: "s06e03", who: "Johnny Dynell", time: "00:29:42", quote: "Keith Haring, Kenny Scharf. There were a few of us that really went to both places, Mudd and 57." },
      { episode: "s04e10", who: "Ann Magnuson", time: "00:38:03", quote: "When I was managing it, that's when Keith Haring and Kenny Scharf came in. People from the School of Visual Arts." },
      { episode: "s06e07", who: "Sally Randall", time: "00:36:48", quote: "At that point, my work was more cartoony because, again, I had gone to school with Keith and Kenny, and that was sort of the flavor of things." },
      { episode: "s05e06", who: "Christopher Makos", time: "00:18:52", quote: "Keith Haring sort of emerged on the scene along with Kenny Scharf. And all of these scenes were much more fun than the literary scene." },
      { episode: "s03e06", who: "Eric Goode", time: "00:06:04", context: "The Mudd Club drawing show", quote: "That show probably had 50 artists. The notable ones today were Jean-Michel Basquiat and Keith Haring and Kenny Scharf. And I was in there." },
      { episode: "s05e05", who: "Brad Gooch", time: "00:25:38", context: "Keith Haring at SVA", quote: "Kenny Scharf, who was in at SVA with Keith, said to me, he just didn't wait for permission. Everyone was kind of waiting for permission to have a show." },
    ],
  },
  "meryl-streep": {
    // Living people baseline, run 10 Dec 2026 (daily patch): videos found on YouTube 10 Dec 2026, each description read and
    // embedding checked; `at` = the A–Z places the description names.
    // Lisa's YouTube playlist, same order, PUBLIC (Voting Everyone), made 10 Dec 2026.
    playlist: "https://www.youtube.com/playlist?list=PLbT6rtrvkHEg",
    videos: [
      { id: "OXw67SqTtNg", title: "Kramer vs. Kramer (1979) - the trailer" },
      { id: "4Nk_L4iREwA", title: "She-Devil (1989) - the trailer" },
      { id: "6ZOZwUQKu3E", title: "The Devil Wears Prada (2006) - the trailer" },
      { id: "9CR4l-OHwnI", title: "The Iron Lady (2011) - the trailer" },
    ],
    workVideos: { "Kramer vs. Kramer": "OXw67SqTtNg", "She-Devil": "4Nk_L4iREwA", "The Devil Wears Prada": "6ZOZwUQKu3E", "The Iron Lady": "9CR4l-OHwnI" },
    story:
      "The actor Susan Seidelman directed as the pink romance novelist in She-Devil and Patricia Field dressed, white hair and all, as Miranda Priestly in The Devil Wears Prada.",
    timeline: [
      ["1949", "Born 22 June in Summit, New Jersey"],
      ["1975", "MFA in drama from Yale, where she plays in theatre comedies"],
      ["1979", "Kramer vs. Kramer, her first Oscar"],
      ["1982", "Sophie's Choice, Best Actress"],
      ["1989", "She-Devil with Roseanne Barr, directed by Susan Seidelman"],
      ["2006", "The Devil Wears Prada, costumes by Patricia Field"],
      ["2011", "The Iron Lady, her third Oscar"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s03e01", who: "Patricia Field", time: "00:42:56", quote: "I sat down with Meryl and her right hand, and they told me she was going to do her hair white." },
      { episode: "s03e01", who: "Patricia Field", time: "00:43:07", quote: "I always wanted to dress Meryl because she can play any role, but a lot of the roles she plays, it's kind of like folksy or something. And I was like, ooh, I'd like to get my hands on Meryl. And sure enough, it happened." },
      { episode: "s04e09", who: "Susan Seidelman", time: "00:56:16", quote: "What was great about Meryl is, first of all, I'm not gonna tell her anything about how to act. She knows more about acting than I will ever know, but I am gonna direct the scene, so that Meryl can do her thing." },
      { episode: "s04e09", who: "Susan Seidelman", time: "00:57:36", quote: "I had heard that she had been in some comedies when she was at Yale, some theater comedies, and was funny." },
      { episode: "s06e08", who: "William Norwich", time: "00:29:42", quote: "You can take her picture at the party, but you can't go talk to her." },
    ],
  },
  "steve-lewis": {
    // Living people baseline, run 10 Dec 2026 (daily patch): videos found on YouTube 10 Dec 2026, each description read and
    // embedding checked; `at` = the A–Z places the description names.
    videos: [
      { id: "NFLpYA7XhgE", title: "Steve Lewis on running the Tunnel, Palladium and the Limelight in the 1990s (Gay Barchives)", at: ["The Tunnel", "Palladium", "Limelight"] },
    ],
    workVideos: { "The Tunnel": "NFLpYA7XhgE", "Palladium": "NFLpYA7XhgE", "Limelight": "NFLpYA7XhgE" },
    story:
      "Club operator, door philosopher and nightlife writer, who ran the Underground, trained James and Lincoln on the door of The World, and still credits Chi Chi Valenti turning him away upstairs at the Mudd Club with starting his career.",
    timeline: [
      ["Late 70s", "Chi Chi Valenti won't let him upstairs at the Mudd Club"],
      ["80s", "Runs the Underground on Union Square, where Michelle Visage starts out"],
      ["Mid 80s", "In the Mike Todd Room at the Palladium, where Lincoln Palsgrove meets him"],
      ["Late 80s", "At The World on Avenue C: with Frank Roccio and Arthur Weinstein he sits James down - no Club Kid shenanigans at the door"],
      ["1989-90", "Puts together the band Evergreen with Moby, DJ Keoki and his wife Jennifer"],
      ["Early 90s", "Has the microphone at Red Zone the night 'Anna Banana' walks on stage"],
      ["80s-90s", "Runs clubs: the Limelight, the Tunnel, Club USA, Palladium, Red Zone, the World"],
      ["Later", "Designs bars and clubs; writes about nightlife (Good Night Mr. Lewis, BlackBook); interviews Rudolf Piper about his favourite club"],
    ],
    liftedUp: ["James St. James", "Lincoln Palsgrove IV", "Moby"],
    rooms: ["The World", "Underground", "Palladium", "Red Zone", "Mudd Club"],
    said: [
      { episode: "s06e03", who: "Chi Chi Valenti", time: "00:25:54", quote: "Steve Lewis to this day credits me not letting him go upstairs at the Mudd Club with starting his whole career, because he had to kind of learn how to make his way." },
      { episode: "s06e06", who: "James St. James", time: "00:23:25", quote: "Frank Roccio, Arthur Weinstein and Steve Lewis all sat me down and said, we do not want James St. James at the door. We want Jimmy Clark. We don't want any of the Club Kid shenanigans." },
      { episode: "s06e06", who: "James St. James", time: "00:25:12", quote: "Steve Lewis had very explicit ideas of how a door should be run." },
      { episode: "s06e06", who: "Lincoln Palsgrove IV", time: "00:14:20", quote: "We would just scooch up the 13th Street entrance and go right into the Mike Todd Room. And so that is where I met Rudolf and Steve Lewis and David Knapp and Anita Sarko." },
      { episode: "s01e09", who: "Moby", time: "00:56:15", quote: "Steve put together this band with me and Keoki and Jennifer. And we were called Evergreen." },
      { episode: "s02e01", who: "Michelle Visage", time: "00:10:42", quote: "The Underground, I think it was Steve Lewis who used to do it. It wasn't a huge club, but it was very popular at the time." },
    ],
  },
  "gabriel-rotello": {
    // Living people baseline, run 10 Dec 2026 (daily patch): videos found on YouTube 10 Dec 2026, each description read and
    // embedding checked; `at` = the A–Z places the description names.
    // Lisa's YouTube playlist, same order, PUBLIC (Voting Everyone), made 10 Dec 2026.
    playlist: "https://www.youtube.com/playlist?list=PLQFeN0mCt41I",
    videos: [
      { id: "mpPG9y0JaQ0", title: "Gabriel Rotello talks to James St. James about OutWeek (WOWPresents)" },
      { id: "9O9AOrFHt0U", title: "The Strange History of Don't Ask, Don't Tell (2011) - the HBO trailer" },
    ],
    workVideos: { "OutWeek": "mpPG9y0JaQ0", "The Strange History of Don't Ask, Don't Tell": "9O9AOrFHt0U" },
    story:
      "Musician who ran the Downtown Dukes and Divas revues, then founded OutWeek and hired Michelangelo Signorile; he put Tish (Brian Belovitch) on stage, and James St. James says Gabriel was one of the people who got him help in the 80s.",
    timeline: [
      ["1953", "Born 9 February"],
      ["Mid 80s", "Produces the Downtown Dukes and Divas revues at the Limelight, the Palladium and the Saint"],
      ["Mid 80s", "Meets Tish (Brian Belovitch) at Nelson Sullivan's and puts her in the show, rehearsing in his loft on 10th Avenue"],
      ["1989", "Founds OutWeek and is its editor-in-chief, with Michelangelo Signorile on staff"],
      ["1990", "James writes a furious letter about the Malcolm Forbes cover and ends up writing for OutWeek"],
      ["1991", "OutWeek folds"],
      ["1997", "Publishes Sexual Ecology"],
      ["Later", "Makes documentaries for HBO and the History Channel, several with World of Wonder"],
      ["2011", "Produces The Strange History of Don't Ask, Don't Tell, World of Wonder's film for HBO"],
    ],
    liftedUp: ["Michelangelo Signorile", "Brian Belovitch", "James St. James"],
    rooms: ["OutWeek", "Downtown Dukes and Divas", "Limelight"],
    said: [
      { episode: "s02e08", who: "Michelangelo Signorile", time: "00:45:26", quote: "Gabriel had done a lot of research and wanted to take that ACT UP energy and put it into a publication. He also comes out of this world, too. So he understood that this publication needed to be all of it." },
      { episode: "s02e08", who: "Michelangelo Signorile", time: "00:52:46", quote: "Gabriel had said we need to use the term equalizing, because what we're trying to do is equalize the treatment of homosexuality and heterosexuality in the media." },
      { episode: "s02e10", who: "James St. James", time: "00:33:43", quote: "He was one of the people that was instrumental in getting me some help back in the 80s." },
      { episode: "s02e10", who: "Brian Belovitch", time: "00:53:02", quote: "There I was in Gabriel's loft on 10th Avenue, rehearsing with actual musicians and singing in my real voice." },
      { episode: "s02e08", who: "James St. James", time: "00:46:37", quote: "I wrote a letter to the editor to you and Gabriel saying this shall not stand. And you guys thought it was so funny that you called and you laughed and you said, why don't you write for the magazine?" },
    ],
  },
  "mathu-andersen": {
    first: "Mathu",
    story:
      "Australian make-up artist and Zaldy's partner in work and life for ten years, who bridged fashion and drag, made Susanne Bartsch's invitations with Zaldy and helped create RuPaul's look.",
    timeline: [
      ["1986", "Moves from Australia to New York"],
      ["Early 90s", "Meets Zaldy at a shoot with the photographer Joseph Astor"],
      ["90s", "Mathu and Zaldy: Susanne Bartsch's invitations and presentations at Club USA"],
      ["90s", "Make-up for Steven Meisel and Steven Klein shoots, bringing drag make-up into fashion"],
      ["Early 90s", "With Zaldy, creates RuPaul's look for his first album and video"],
      ["1996-98", "Make-up and hair on The RuPaul Show"],
      ["2009", "Make-up designer on Michael Jackson's This Is It"],
      ["2009-17", "Creative and consulting producer on RuPaul's Drag Race"],
      ["2012-16", "Creative producer on RuPaul's Drag Race All Stars"],
      ["2015", "Emmy nomination for his Drag Race make-up"],
    ],
    liftedUp: ["Zaldy"],
    rooms: ["Club USA", "RuPaul's Drag Race"],
    // Living people baseline, run 11 Dec 2026: videos found on YouTube, each description read; `at` = the A–Z places it names.
    // Lisa's YouTube playlist of the same videos, PUBLIC (11 Dec 2026), Voting Everyone.
    playlist: "https://www.youtube.com/playlist?list=PLCZ0iArvnu4c",
    videos: [
      { id: "Ogc1PXk0oIU", title: "James St. James and Mathu Andersen: Transformations (WOWPresents, 2013)" },
      { id: "deCuyKqfJFc", title: "Mathu turns James into a cat lady: Transformations (WOWPresents, 2013)" },
      { id: "qOaTzD5mWVk", title: "Mathu turns James into a skeleton: Transformations, Halloween edition (WOWPresents, 2013)" },
      { id: "rZ-rpMWdtDs", title: "Raja draws Mathu, who tells how he started as a make-up artist (Raja Drawja, WOWPresents, 2014)" },
      { id: "qnSFkUhqS74", title: "Mathu on his inspirations and working with RuPaul (Alyssa's Secret, WOWPresents, 2016)" },
      { id: "0WMy4BmjGAw", title: "Mathu, the man behind RuPaul's looks, on Hey Qween with Jonny McGovern (2015)" },
      { id: "HimjgSzVujg", title: "Mathu plays Look at Huh on Hey Qween (2015)" },
      { id: "oSCSvV8klRg", title: "The opening of The Instagram Art of Mathu Andersen, with RuPaul and James St. James (2014)" },
      { id: "4nTl4Rmf6AI", title: "RuPaul – 'Supermodel (You Better Work)', the look Mathu made with Zaldy (Tommy Boy)" },
    ],
    workVideos: { "RuPaul – 'Supermodel (You Better Work)'": "4nTl4Rmf6AI" },
    said: [
      { episode: "s04e04", who: "Zaldy", time: "00:28:52", quote: "Mathu was working with Steven Meisel, Steven Klein, you know, like that was what was also happening in fashion: this drag make-up. So, in a way, Mathu was bridging the fashion and the drag, and sort of like smashing them together." },
      { episode: "s04e04", who: "Zaldy", time: "00:47:44", quote: "Ru said to Mathu and me, do you want to help create this icon, the look? And we were like, of course, whatever this all means. And that's really where it was born." },
      { episode: "s02e03", who: "Susanne Bartsch", time: "00:54:53", quote: "One thing I really loved about club life and my work was working with Mathu and Zaldy. Mathu was such a genius." },
      { episode: "s01e06", who: "Waltpaper", time: "00:49:36", quote: "And then Mathu and Zaldy were walking by, because they were rehearsing for a presentation at USA." },
    ],
  },
  "thairin-smothers": {
    story:
      "Linda Simpson's friend since the 90s, a Hotel 17 club kid who worked on Fenton and Randy's Party Monster documentary, moved to LA for World of Wonder and became a co-executive producer of Drag Race.",
    timeline: [
      ["90s", "Moves to New York, meets Linda Simpson and dives head first into drag and the club kid scene"],
      ["90s", "Lives at the Hotel 17 with Richie Rich, Brooke and Amanda Lepore"],
      ["1998", "Works on the Party Monster documentary, on Linda's recommendation"],
      ["After", "Moves to LA to work for World of Wonder; Linda tells him to go for it"],
      ["2018-21", "Senior producer of RuPaul's Drag Race"],
      ["From 2022", "Co-executive producer of Drag Race in the US, UK, Canada and Down Under"],
    ],
    liftedUp: [],
    rooms: ["Hotel 17", "World of Wonder", "RuPaul's Drag Race"],
    // Living people baseline, run 11 Dec 2026: videos found on YouTube, each description read; `at` = the A–Z places it names.
    videos: [
      { id: "4THoHFfHyG0", title: "Drag Race's producers, Thairin among them, take the PGA award for competition television (2024)" },
    ],
    workVideos: { "RuPaul's Drag Race": "4THoHFfHyG0" },
    said: [
      { episode: "s04e08", who: "James St. James", time: "00:03:10", quote: "Thairin would follow and do it all night long with you and Brooke. And then when Thairin moved to LA and started at Drag Race, he would say it to RuPaul. He'd say it to Michelle Visage. He'd say it to all the queens." },
      { episode: "s02e09", who: "Linda Simpson", time: "00:52:05", quote: "Thairin was very enthusiastic about the scene and dived in head first. Not just the drag queen stuff, but certainly the club kids' scene, too." },
      { episode: "s02e09", who: "Linda Simpson", time: "00:53:13", quote: "You asked him to move out to LA to work for fledgling World of Wonder in Southern California. And he was very torn, and I said, go for it." },
      { episode: "s02e09", who: "Fenton Bailey", time: "00:52:23", quote: "He never really lost his way, in a way that I think some of the club kids did kind of go off the deep end." },
    ],
  },
  "blaine-trump": {
    story:
      "Society philanthropist, married to Robert Trump, who organised Christian Lacroix's first show as a Memorial Sloan Kettering benefit, took up God's Love We Deliver, and let Billy Norwich take her downtown to see Lypsinka and Joey Arias.",
    timeline: [
      ["1948", "Born in Mountain Brook, Alabama"],
      ["About 1958", "Moves to Yokohama, Japan, for her father's job; later graduates from the American School of Paris"],
      ["1984", "Marries Robert Trump"],
      ["1986", "A note from Ganga Stone brings her to God's Love We Deliver: she delivers meals, then raises money for it; the second time she brings Billy Norwich"],
      ["Late 80s", "Organises Christian Lacroix's first show as a fundraiser for Memorial Sloan Kettering"],
      ["90s", "Marc Jacobs takes her to a Disco 2000 dinner party, where she meets James in ten pairs of eyelashes"],
      ["2010", "Divorce from Robert Trump settled"],
    ],
    liftedUp: [],
    rooms: ["God's Love We Deliver", "Disco 2000", "Limelight"],
    said: [
      { episode: "s06e08", who: "William Norwich", time: "00:32:04", quote: "So you had Lacroix, and Blaine organized for him to have his first fashion show as a fundraiser for Memorial Sloan Kettering." },
      { episode: "s06e08", who: "William Norwich", time: "00:32:39", quote: "We had the AIDS crisis, and she got a note from Ganga Stone, who had started God's Love We Deliver, and Blaine went up there once, and the second time she went she brought me." },
      { episode: "s06e08", who: "James St. James", time: "00:44:23", quote: "Marc Jacobs took her to a party at Disco 2000. She said, how do you see with all those eyelashes? And I said, well, I'm on so much acid right now that I can't really see anything." },
      { episode: "s06e08", who: "James St. James", time: "00:30:26", quote: "Blaine was very old money WASP, who was beloved by society." },
    ],
    videos: [
      { id: "xcE0lm9XdTU", title: "Blaine Trump on God's Love We Deliver's ten millionth meal, NBC Nightly News with Chuck Scarborough, 2009 (God's Love We Deliver)" },
    ],
    workVideos: { "God's Love We Deliver": "xcE0lm9XdTU" },
  },
  "bianca-jagger": {
    story:
      "Studio 54's queen, photographed there on a white horse, who later became a human rights campaigner. The guests remember her at Andy's table, coming down to the Mudd Club, and talking about her garden in Nicaragua.",
    timeline: [
      ["1945", "Born 2 May in Managua, Nicaragua"],
      ["1971", "Marries Mick Jagger in Saint-Tropez"],
      ["1977", "Photographed on a white horse at Studio 54 on her birthday; she did not ride it in, she says, \"I just got on it\""],
      ["1978", "Divorce from Mick Jagger"],
      ["Late 70s", "Part of the Studio 54 crowd that starts coming down to the Mudd Club"],
      ["70s", "Andy Warhol brings Jayne County, in three wigs, over to her table"],
      ["Later", "Founds the Bianca Jagger Human Rights Foundation"],
    ],
    liftedUp: [],
    rooms: ["Studio 54", "Mudd Club"],
    said: [
      { episode: "s02e02", who: "Jayne County", time: "00:39:51", quote: "I don't know if Andy did this on purpose to freak Bianca out, but years later I'm thinking he did. I had three wigs, they were huge. Anyway, so Andy brought me over to Bianca's table and I sat down and he said, Bianca, this is Wayne County." },
      { episode: "s02e02", who: "Jayne County", time: "00:41:06", quote: "I was shocked I freaked out Bianca. I wrecked her. I'm glad I wrecked her." },
      { episode: "s06e03", who: "Johnny Dynell", time: "00:27:07", quote: "People from Studio 54 started coming down to the Mudd Club. And we started out just like making fun of them. And next thing you know, Bianca Jagger's there." },
      { episode: "s04e05", who: "Dustin Pittman", time: "00:07:48", quote: "There was a separate area for celebrities, whether it's Halston or Calvin or Bianca, and then there would be a curtain. Every once in a while they would raise the curtain and people could dance with the celebrities." },
      { episode: "s01e03", who: "James St. James", time: "00:07:48", quote: "I've always maintained that I never met Bianca Jagger, and looking through there, you and I sat next to Bianca at a dinner party for three hours talking about her garden in Nicaragua." },
      { episode: "s03e06", who: "James St. James", time: "00:16:07", quote: "I had never seen a crowd like that. It was Andy and Liza and Bianca and Halston. It was Grace Jones." },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLcK5xs9BGvr8",
    videos: [
      { id: "kcMo0oAqreM", title: "Bianca Jagger on The Toni Tennille Show, 1980 (part 1)" },
      { id: "DPuSaPQbB0U", title: "Boy George and Bianca Jagger on TV-am, 1987" },
      { id: "6crMlDJFF34", title: "Bianca Jagger on her native Nicaragua (After Dark, 1988)" },
      { id: "rzQ8PTJkKxI", title: "Ángel Casas interviews Bianca Jagger, 1990 (in Spanish)" },
      { id: "-XxJH3_YGUE", title: "Bianca Jagger at the Oxford Union, full address and Q&A" },
    ],
  },
  "rudy-giuliani": {
    first: "Rudy",
    story:
      "New York's mayor from 1994 to 2001, whose quality-of-life campaign went after the clubs. The guests remember him as the end of the night-time New York they knew.",
    timeline: [
      ["1944", "Born 28 May in Brooklyn"],
      ["1983-89", "US Attorney for the Southern District of New York, going after Wall Street"],
      ["1994", "Becomes mayor; the quality-of-life campaign begins"],
      ["1997", "Hosts Saturday Night Live, 22 November"],
      ["1996", "After Angel Melendez's killing, the crackdown on nightlife hardens, Michael Musto says"],
      ["Late 90s", "Task force, undercover buys and nuisance-abatement closings at Peter Gatien's clubs, then his federal trial"],
      ["2001", "Leaves office"],
      ["2024", "Disbarred in New York and Washington, DC"],
    ],
    liftedUp: [],
    rooms: [],
    // Living people baseline, run 11 Dec 2026: videos found on YouTube, each description read; `at` = the A–Z places it names.
    videos: [
      { id: "adI_M-nQw-E", title: "Mayor Rudy Giuliani's Saturday Night Live monologue, 22 November 1997 (NBC)" },
    ],
    workVideos: { "Saturday Night Live": "adI_M-nQw-E" },
    said: [
      { episode: "s01e02", who: "Michael Musto", time: "00:35:21", quote: "Another horror of Angel's death is not just the loss of life. It fed into the Giuliani crackdowns of, look, nightlife is full of bad people. Nightlife is full of drug dealers." },
      { episode: "s01e07", who: "Rudolf Piper", time: "00:05:46", quote: "The crowds and the music and the whole spirit of New York started to change. And then came Giuliani. I just felt that my time, my stint in New York was over." },
      { episode: "s01e07", who: "Rudolf Piper", time: "00:55:42", quote: "Giuliani, I'm sure, has a portrait of La Guardia in his office, because he adores him." },
      { episode: "s01e04", who: "Peter Gatien", time: "00:41:23", quote: "He went after the squeegee people, he even went after the artists that used to sell their art around the Met. My theory is he ran out of squeegee people." },
      { episode: "s02e05", who: "James St. James", time: "00:57:04", quote: "New York has always been about nighttime. That was always part of what made New York special. And people like Giuliani just never recognized that." },
      { episode: "s01e07", who: "James St. James", time: "00:38:52", quote: "You stopped a crime wave with drink tickets. Rudolph Giuliani could have solved all of New York's problems just by giving drink tickets." },
    ],
  },
  // Batch 4 (daily run 23 Nov 2026). Facts: Wikipedia read 23 Nov 2026 and the episodes. Tabboo! and Angie Bowie came in
  // from the not-yet-checked names (13 mentions each, alive), so Imelda Marcos and Sherry Vine move to batch 5.
  "lynn-yaeger": {
    story:
      "Fashion writer who started in the Village Voice's advertising department and wrote about fashion there for 30 years before Vogue; with Michael Musto and Mickey Boardman, one of New York's famous trios.",
    timeline: [
      ["Early years", "Born in New York City, grows up on Long Island"],
      ["70s-80s", "Starts at the Village Voice in the advertising department, always dressed for fashion, and moves into writing about it"],
      ["Fashion Week", "Lauren Ezersky walks up to her on the show bus: you look interesting, who are you?"],
      ["90s", "Lauren introduces her to Mickey Boardman; with Michael Musto they start a bad-movie club that runs for 30 years"],
      ["2008", "Laid off by the Voice on 30 December, after 30 years"],
      ["Later", "Contributing editor at Vogue"],
      ["Now", "The Mickey and Lynn show with Mickey Boardman on Friday nights"],
    ],
    liftedUp: [],
    rooms: ["The Village Voice", "Vogue"],
    // Living people baseline, run 1 (Lisa 5 Dec 2026: "apply baseline to all people pages"): videos found on YouTube 6 Dec 2026,
    // each description read; `at` = the A–Z places the description names (the video shows on those pages too).
    // Lisa's YouTube playlist, same order, PUBLIC since 6 Dec 2026 (decision card: "Make all 7 public").
    playlist: "https://www.youtube.com/playlist?list=PLcyPvYb8GGlQ",
    videos: [
      { id: "OV82t-5A5cY", title: "Inside Lynn's wardrobe and archive (Closet Bazaar, ReSee)" },
      { id: "kNcuzvM58QQ", title: "Lynn receives the CFDA Media Award from Harold Koda (2019)" },
      { id: "tPzqAj47_5Y", title: "Julia Allison and the Village Voice's Lynn Yaeger (Time Out New York)" },
      { id: "lwhBfKP53Xc", title: "'On Creativity' with Lynn Yaeger (SCAD)" },
      { id: "f1MmuXb9pq0", title: "Lynn on the jewellery she collects (The Couture Show)" },
      { id: "am3FbkFi884", title: "Lynn and Mickey Boardman talk fashion (NP magazine)" },
    ],
    workVideos: { "Village Voice": "tPzqAj47_5Y" },
    said: [
      { episode: "s04e02", who: "Mickey Boardman", time: "00:36:40", quote: "First she started in the classified ads department at The Voice, and she's still always dressed like a freak because she loved fashion. But she ended up segueing into being an editor and writing about fashion." },
      { episode: "s04e02", who: "Mickey Boardman", time: "00:35:15", quote: "I would see him with Lynn, but I always knew, oh, that's Michael's sidekick, I didn't know her. Back in the day in Fashion Week, they used to have a very glamorous bus, and Lynn was sitting with Lauren Ezersky." },
      { episode: "s04e06", who: "Lauren Ezersky", time: "00:12:12", quote: "I love Lynn Yaeger. She's always been true to herself. She's amazing. She's a real original since day one. We just dressed the way we wanted and did what we wanted." },
      { episode: "s04e02", who: "James St. James", time: "00:34:56", quote: "You and Lynn and Michael Musto are three very well-known people to be seen on the scene." },
    ],
  },
  "kim-kardashian": {
    story:
      "Paper's Break the Internet cover star, who arrived in Paris on time with only her bodyguard and, Mickey Boardman says, is one of the easiest and nicest people he has worked with.",
    timeline: [
      ["1980", "Born 21 October in Los Angeles"],
      ["2000s", "Walks in a Heatherette show with Jenna Jameson and Amanda Lepore"],
      ["2007", "Keeping Up with the Kardashians starts"],
      ["Early 2010s", "Shot with Khloé for Paper's social media issue"],
      ["2014", "Paper's Break the Internet cover, shot by Jean-Paul Goude in a studio outside Paris"],
      ["2019", "Founds SKIMS"],
    ],
    liftedUp: [],
    rooms: ["Paper", "Heatherette"],
    // Living people baseline, run 11 Dec 2026: videos found on YouTube, each description read; `at` = the A–Z places it names.
    // Lisa's YouTube playlist of the same videos, PUBLIC (11 Dec 2026), Voting Everyone.
    playlist: "https://www.youtube.com/playlist?list=PLNRp60UkLoMc",
    videos: [
      { id: "41C8CbMyFDo", title: "Keeping Up with the Kardashians, season 1 trailer (2007)" },
      { id: "vb6HtadThDk", title: "Kim's first interview for Keeping Up with the Kardashians, 2007 (E!)" },
      { id: "pqIJf9r3m_A", title: "Fashion Week: Kim with Jenna Jameson at the Heatherette show, spring 2008 collection" },
      { id: "ggRN8_mjDN0", title: "Kim on running SKIMS (TIME100 Companies, 2023)" },
    ],
    workVideos: { "Keeping Up with the Kardashians": "41C8CbMyFDo", "Heatherette": "pqIJf9r3m_A" },
    said: [
      { episode: "s04e02", who: "Mickey Boardman", time: "00:44:42", quote: "She pulled up and she was great. She said, sorry I'm late, even though she was not late. And she walked in and she said, I'm really excited about this. I'll stay as long as you need. If we're gonna do this, let's really do it. And we were like, we're home." },
      { episode: "s04e02", who: "Mickey Boardman", time: "00:49:47", quote: "She was like a dream. She got it immediately, and opened like 50 bottles of champagne. She's one of the easiest people I've ever worked with and the nicest." },
      { episode: "s04e06", who: "Lauren Ezersky", time: "00:39:05", quote: "I met her once, I interviewed her once, and she was lovely. She was such a nice girl." },
      { episode: "s04e08", who: "Richie Rich", time: "00:51:30", quote: "Kim Kardashian was in the show with Jenna Jameson and Amanda. It's a good mix." },
      { episode: "s05e10", who: "Tish & Snooky", time: "00:28:40", quote: "If you get somebody like one of the Kardashians, somebody had the pink hair, then everybody wanted pink hair. Everybody wanted our cotton candy pink." },
    ],
  },
  "john-waters": {
    story:
      "Baltimore's film-maker of bad taste and one of James's teenage idols, who spoke at Straight to Hell at the Pyramid and still says in his act that Squeezebox was New York's greatest club.",
    timeline: [
      ["1946", "Born 22 April in Baltimore"],
      ["1972", "Pink Flamingos"],
      ["1981", "Polyester"],
      ["80s", "One of the first speakers at Trey Speegle's Straight to Hell nights at the Pyramid; Trey cooks him Mexican food"],
      ["1988", "Hairspray"],
      ["90s", "A regular at Squeezebox"],
      ["1998", "Sits at Quentin Crisp's feet at his 90th birthday party"],
      ["Later", "Spoken-word shows and books"],
    ],
    liftedUp: [],
    rooms: ["Squeezebox", "Pyramid Club"],
    // Living people baseline, run 11 Dec 2026: videos found on YouTube, each description read; `at` = the A–Z places it names.
    // Lisa's YouTube playlist of the same videos, PUBLIC (11 Dec 2026), Voting Everyone.
    playlist: "https://www.youtube.com/playlist?list=PLHJoVzO28-as",
    videos: [
      { id: "MtfqOP2Un6M", title: "John Waters's life in parties (W Magazine, 2025)" },
      { id: "l4l5JDICmcI", title: "RuPaul Drives... John Waters (WOWPresents, 2014)" },
      { id: "uxRjVLluHuk", title: "John Waters on Serial Mom and his other films, 1994 interview" },
      { id: "-VzSiilYSKs", title: "John Waters's no-smoking cinema PSA (Academy Film Archive)" },
      { id: "z1DU0Vs2pq0", title: "Pink Flamingos (1972) - the original trailer" },
      { id: "ndt-QtXDxzc", title: "Polyester (1981) - the original trailer" },
    ],
    workVideos: { "Pink Flamingos": "z1DU0Vs2pq0", "Polyester": "ndt-QtXDxzc" },
    said: [
      { episode: "s04e07", who: "Trey Speegle", time: "00:04:28", quote: "When I did Straight to Hell at the Pyramid, John Waters was one of the first people to do the show. And he came to that apartment and I made Mexican food for him and his boyfriend." },
      { episode: "s04e07", who: "Trey Speegle", time: "00:50:45", quote: "At his 90th birthday party, John Waters was sitting at his feet. And there were people kind of surrounding him as though Oscar Wilde had just come back." },
      { episode: "s02e06", who: "Michael Schmidt", time: "00:57:20", quote: "John Waters, in his act to this day, still says Squeezebox was the greatest club in New York City history. I mean, he says that on stage." },
      { episode: "s03e06", who: "Eric Goode", time: "00:35:43", quote: "I find Middle America fascinating. I think maybe I have some of the same sentiments as John Waters." },
      { episode: "s03e06", who: "Eric Goode", time: "00:47:51", quote: "If I need to call John Waters, I can do it." },
      { episode: "s03e10", who: "James St. James", time: "00:09:35", quote: "When I was 16, my idols were all Truman Capote and Andy Warhol and John Waters. And I remember driving two hours to go get an Interview magazine." },
    ],
  },
  "kenny-kenny": {
    story:
      "The doorman who set the look: Susanne Bartsch took him from making jewellery to her door at Savage, and from The Building to Red Zone, one look at Kenny told you how to dress to get in.",
    timeline: [
      ["Late 80s", "Making jewellery when Susanne Bartsch puts him on the door at Savage"],
      ["Late 80s", "Turns Jenny Talia and Carlin away at The Building, until they come back redone from Patricia Field's"],
      ["Late 80s", "Buddy-buddy with Michelle Visage at The World"],
      ["Early 90s", "On the Red Zone door with Lincoln Palsgrove"],
      ["90s", "On the door at Quick on the Panty Girdle night"],
      ["90s", "On the Joan Rivers couch with the club kids"],
    ],
    liftedUp: [],
    rooms: ["Savage", "The Building", "Red Zone", "Quick", "The World"],
    // Living people baseline, run 11 Dec 2026: videos found on YouTube, each description read; `at` = the A–Z places it names.
    // Lisa's YouTube playlist of the same videos, PUBLIC (11 Dec 2026), Voting Everyone.
    playlist: "https://www.youtube.com/playlist?list=PLB-vdvpEznU0",
    videos: [
      { id: "QdsVxo9RPu4", title: "Behind the velvet rope with Kenny Kenny, on Susanne Bartsch's door at the Copacabana (Nelson Sullivan)", at: ["Copacabana"] },
      { id: "pZlBwKTiWbk", title: "Good advice from Kenny Kenny and Armand in Greenwich Village (Nelson Sullivan)", at: ["Greenwich Village"] },
      { id: "p_0KZ3Yj6Q0", title: "Club Kid, Kenny Kenny: a profile of the artist (Retro Room, 2017)" },
      { id: "yVx_zQFY984", title: "Kenny Kenny in 2003, a photographer's muse (Club Kids & Fashion)" },
    ],
    workVideos: { "Copacabana": "QdsVxo9RPu4" },
    said: [
      { episode: "s02e03", who: "James St. James", time: "00:33:42", quote: "When you got to the door and you saw Kenny there, you knew, oh, this is how we have to dress to get in." },
      { episode: "s02e03", who: "Susanne Bartsch", time: "00:33:31", quote: "But Kenny was making jewelry. And I liked how he looked. I said, hey, Kenny, come through the door. Get away from that jewelry and do my door." },
      { episode: "s02e07", who: "Jenny Talia", time: "00:05:12", quote: "Carlin and I went to The Building and we were rejected by Kenny Kenny. And then we went to Pat Field's, redid ourselves." },
      { episode: "s02e01", who: "Michelle Visage", time: "00:28:41", quote: "Kenny Kenny and I were like buddy-buddy. I knew the It Twins, I knew Michael, all the legends." },
      { episode: "s05e07b", who: "Really Denise", time: "00:48:04", quote: "I took a girlfriend from school out with me one night, and she had no idea I was Really Denise or a club kid or anything. And of course Kenny Kenny was like, oh my god, darling. Come on in." },
    ],
  },
  "stevie-nicks": {
    story:
      "Fleetwood Mac's witchy soprano, the look of every late-70s California girl and the muse of Chi Chi Valenti and Johnny Dynell's Night of a Thousand Stevies, which she has sent a video.",
    timeline: [
      ["1948", "Born 26 May in Phoenix, Arizona; goes to high school in Arcadia, California"],
      ["1975", "Joins Fleetwood Mac with Lindsey Buckingham"],
      ["1977", "Rumours"],
      ["Late 70s", "Every girl in Southern California looks like her, Miss Guy says"],
      ["1981", "Bella Donna, her first solo album"],
      ["90s", "Chi Chi Valenti and Johnny Dynell start Night of a Thousand Stevies at Jackie 60"],
      ["1998", "Rock and Roll Hall of Fame with Fleetwood Mac; again as a solo artist in 2019"],
    ],
    liftedUp: [],
    rooms: ["Jackie 60", "Night of a Thousand Stevies"],
    // Living people baseline, run 11 Dec 2026: videos found on YouTube, each description read; `at` = the A–Z places it names.
    // Lisa's YouTube playlist of the same videos, PUBLIC (11 Dec 2026), Voting Everyone.
    playlist: "https://www.youtube.com/playlist?list=PLXsml2yUVcEM",
    videos: [
      { id: "449DD26iOfE", title: "Stevie Nicks's message for Night of 1000 Stevies 21, 2011 (jackiefactory)", at: ["Night of a Thousand Stevies"] },
      { id: "UmPgMc3R8zg", title: "Stevie Nicks – 'Edge of Seventeen' (official video, from Bella Donna)" },
      { id: "Y3ywicffOj4", title: "Fleetwood Mac – 'Dreams', Stevie's song from Rumours, live in Paris 1980" },
      { id: "08B6RKTs2m8", title: "Stevie on the Bella Donna project, ABC interview 1981" },
      { id: "lLaWDjNLC_4", title: "Fleetwood Mac interview with Lindsey Buckingham, Stevie Nicks and Christine McVie, 1977" },
      { id: "gaHK0ZHf7kk", title: "Night of 1,000 Stevies on stage in 360 (The New York Times, 2017)", at: ["Night of a Thousand Stevies"] },
      { id: "xSZCEjFGS5k", title: "Inside Night of 1000 Stevies, its 25th year (Rolling Stone, 2015)", at: ["Night of a Thousand Stevies"] },
    ],
    workVideos: { "Night of a Thousand Stevies": "449DD26iOfE", "Fleetwood Mac – Rumours": "Y3ywicffOj4", "Stevie Nicks – Bella Donna": "UmPgMc3R8zg" },
    said: [
      { episode: "s06e03", who: "Chi Chi Valenti", time: "00:55:57", quote: "I happened to be out at my first Stevie Nicks concert, and I ran into Dean Johnson, Joey Arias, and several other people from the whole drag performance scene in New York, and they were all Stevie fans. So I was like, we should do this Stevie Nicks night. And it just really caught on and became an annual." },
      { episode: "s06e03", who: "Chi Chi Valenti", time: "00:57:09", quote: "From being a club that had maybe 100, 150 people at it, there were an additional like 40 or 50 Stevie fans there who knew every word, were wearing shawls, had tambourines." },
      { episode: "s06e03", who: "Johnny Dynell", time: "00:56:39", quote: "In our world, that night was as big as the White Party or the Black Party. But then, of course, Stevie became so much bigger." },
      { episode: "s06e03", who: "Johnny Dynell", time: "00:55:56", quote: "She's made a video for us." },
      { episode: "s03e10", who: "Miss Guy", time: "00:05:51", quote: "Growing up in Southern California, everybody in those late 70s days looked like Stevie Nicks or surfer girls, you know, tan and feathered blonde hair. I had never really seen anybody wear all black." },
      { episode: "s06e03", who: "James St. James", time: "00:15:19", quote: "Tell me about the evolution of the dominatrix meets Victorian meets Stevie Nicks look that you have cultivated over the years." },
    ],
  },
  "ross-bleckner": {
    story:
      "Painter of stripes, glowing dots, domes and falling birds, and of paintings for friends lost to AIDS, now in the Museum of Modern Art and the Whitney Museum; the Guggenheim gave him a retrospective at 45. He owned 77 White Street, signed the lease that put the Mudd Club in it, and had the studio upstairs where Johnny Dynell lived when he met Chi Chi Valenti.",
    // More of his work (Lisa, 13 Dec 2026: "can you find more work from ross"): Wikipedia, his galleries (Mary Boone, Petzel),
    // SFMOMA, the Guggenheim, Edgewise Press and The East Hampton Star (2014).
    timeline: [
      ["1949", "Born 12 May in Brooklyn"],
      ["1973", "After New York University, an MFA from CalArts"],
      ["1974", "Buys the building at 77 White Street"],
      ["1975", "First solo show, at Cunningham Ward Gallery in New York"],
      ["Late 70s", "Signs the lease with Steve Mass, Anya Phillips and Diego Cortez: the Mudd Club opens downstairs"],
      ["1979", "Starts showing with Mary Boone"],
      ["Late 70s", "Johnny Dynell lives in his painting studio, where Johnny meets Chi Chi Valenti"],
      ["Early 80s", "Steve Mass buys the building, then sells it back to him by the end of the Mudd Club"],
      ["1981", "Paints his first stripe paintings"],
      ["1986", "Paints 8,122+ As of January 1986, named after the count of Americans dead of AIDS"],
      ["1988", "New Work: Ross Bleckner at SFMOMA in San Francisco, his first solo museum show"],
      ["1990", "Second Count No Count: \"count\" stands for a T-cell count, the measure of the immune system in people with HIV (SFMOMA)"],
      ["1990", "Starts living part of the year in Truman Capote's former house in Sagaponack"],
      ["1991", "Solo shows at the Moderna Museet in Stockholm and the Kölnischer Kunstverein"],
      ["1995", "Retrospective at the Guggenheim, then Oslo and Valencia"],
      ["2004", "Sells the building"],
      ["2009", "First fine artist named a Goodwill Ambassador of the UN Office on Drugs and Crime; works with children in Gulu, Uganda, for the show Welcome to Gulu"],
      ["2009-11", "Two books: Examined Life, his writings, and My Life in The New York Times"],
      ["2024-26", "Mashber and Octopus at Petzel in New York, It Used To Be at Capitain Petzel in Berlin"],
    ],
    liftedUp: [],
    rooms: ["Mudd Club"],
    // Living people baseline, run 11 Dec 2026 + more work 13 Dec 2026: videos found on YouTube, each description read; `at` =
    // the A–Z places it names. Lisa's YouTube playlist of the same videos, PUBLIC (11 Dec 2026), Voting Everyone.
    playlist: "https://www.youtube.com/playlist?list=PLIRLn5Yha_tw",
    workVideos: {
      "Ross Bleckner: Remember Me": "S8NUp4S8jGc",
      "Unknown Quantities of Light (Part IV)": "YmZfDgtiHQc",
      "Double Portrait (Gay Flag)": "Cfz9k8qFGq0",
      "My Life in The New York Times": "nTAyv1zphHw",
      "Welcome to Gulu": "0wqJz3Rm-PA",
      "Mashber, at Petzel": "Q9EohnF4UpI",
      "It Used To Be, at Capitain Petzel": "--UDZVvQvbs",
      "Octopus, at Petzel": "YlrSrfwTeSI",
      "Ross Bleckner at W&K, Vienna": "I4S_f4nA1IY",
    },
    videos: [
      { id: "S8NUp4S8jGc", title: "Ross Bleckner: Remember Me - trailer (Checkerboard Films)" },
      { id: "xaB1iuWTkYo", title: "Ross Bleckner remembers New York in the 1970s (Big Think, 2012)" },
      { id: "1kNlZDfiNF4", title: "How Ross Bleckner addresses AIDS in his art (Big Think, 2012)" },
      { id: "YmZfDgtiHQc", title: "UP CLOSE: Ross Bleckner, Unknown Quantities of Light (Part IV) (The Broad, 2021)" },
      { id: "Cfz9k8qFGq0", title: "Ross Bleckner, Double Portrait (Gay Flag) (The Jewish Museum)" },
      { id: "g-Vl1_jxUxg", title: "Eric Marcus with Ross Bleckner and Deborah Kass (The Jewish Museum, 2019)" },
      { id: "H20nUGbu0dY", title: "Ross Bleckner and Eric Fischl in conversation (The Church, Sag Harbor, 2022)" },
      { id: "0oEQTNWX154", title: "Ross Bleckner with Keith Mayerson (Pollock-Krasner House, 2026)" },
      { id: "OtTTqJW9ZX8", title: "Ross Bleckner's Proust Questionnaire (2020)" },
      { id: "nTAyv1zphHw", title: "Ross Bleckner and Frederic Tuten at the Strand (2012)" },
      { id: "0wqJz3Rm-PA", title: "Ross Bleckner named UN Goodwill Ambassador (VOA, 2009)" },
      { id: "zP3zvY8Ecw8", title: "Ross Bleckner on his work in Africa (Big Think, 2012)" },
      { id: "jnzLLVvfUvE", title: "Ross Bleckner, a film by Howard Silver (2010)" },
      { id: "Pu6Xj9g2KJE", title: "Ross Bleckner on his daily routine in the studio (Big Think, 2012)" },
      { id: "_n-WuUHfYf4", title: "Ross Bleckner on contemporary art (Big Think, 2012)" },
      { id: "w1mK_llDBoM", title: "John Zinsser on Ross Bleckner (2011)" },
      { id: "YlrSrfwTeSI", title: "Ross Bleckner: Octopus at Petzel (2026)" },
      { id: "--UDZVvQvbs", title: "Ross Bleckner: It Used To Be at Capitain Petzel, Berlin (2025)", at: ["Berlin"] },
      { id: "eqp5RZ9ElyI", title: "Ross Bleckner: Commune at Maruani Mercier, Brussels (2025)" },
      { id: "Q9EohnF4UpI", title: "Ross Bleckner: Mashber at Petzel (2024)" },
      { id: "vP7zmcgipU0", title: "Ross Bleckner: Angels in Your Head at Galerie Sevil Dolmacı (2022)" },
      { id: "WLWr0lT2D88", title: "Ross Bleckner at Vielmetter Los Angeles (2022)", at: ["Los Angeles"] },
      { id: "BJZKhRI09Yw", title: "Ross Bleckner: Paralipsis (2021)" },
      { id: "PyAmfUfmuro", title: "Ross Bleckner: Nine Flowers at Petzel (2019)" },
      { id: "UG503OK90BM", title: "Ross Bleckner: Time of Disquiet (Paris, 2018)", at: ["Paris"] },
      { id: "I4S_f4nA1IY", title: "Ross Bleckner at W&K, Vienna (2018)" },
      { id: "JNOpMs0TKoo", title: "Ross Bleckner for Parkett (2016)" },
      { id: "Pt-Q6VLkx0g", title: "Ross Bleckner in 18 Inches at Sargent's Daughters (2015)", at: ["Lower East Side"] },
      { id: "NkrfesRTRRY", title: "Ross Bleckner at Mary Boone Gallery (2014)" },
      { id: "8YkxHskaHL8", title: "Ross Bleckner at Arts in the Woods (2013)" },
      { id: "XrmWKCrLj00", title: "David S. Rubin talks with Ross Bleckner, part 1 (San Antonio Museum of Art, 2012)" },
      { id: "FBuyYQUvn1U", title: "David S. Rubin talks with Ross Bleckner, part 2 (San Antonio Museum of Art, 2012)" },
      { id: "F79s_-_-Foo", title: "David S. Rubin talks with Ross Bleckner, part 3 (San Antonio Museum of Art, 2012)" },
      { id: "2KKivX_TKKI", title: "David S. Rubin talks with Ross Bleckner, part 4 (San Antonio Museum of Art, 2012)" },
      { id: "O4umcXU5rWQ", title: "David S. Rubin talks with Ross Bleckner, part 5 (San Antonio Museum of Art, 2012)" },
      { id: "F6pM9_NqJBE", title: "Ross Bleckner at Mary Boone Gallery (2010)" },
      { id: "EBI2icIVtS4", title: "Ross Bleckner at Mary Boone Gallery (2007)" },
    ],
    said: [
      { episode: "s06e03", who: "Johnny Dynell", time: "00:24:25", quote: "Ross Bleckner, the artist, the painter, he owned the building. And he lived on the top floor and had a studio on the floor below. For a while, I lived in his painting studio. And that's where I was when we met." },
      { episode: "s02e11", who: "Richard Boch", time: "00:22:39", quote: "Ross bought the building maybe one or two years before the Mudd Club opened. He signed the lease with Steve Mass when they were looking for a space." },
      { episode: "s02e11", who: "Richard Boch", time: "00:23:13", quote: "About into the second year, Steve bought the building from Ross, and then by the end of the Mudd Club, Steve had sold the building back to Ross." },
      { episode: "s02e11", who: "James St. James", time: "00:23:52", quote: "I imagine with Ross, that's where you get Julian Schnabel and a lot of the other artists of the period coming. The whole Mary Boone stable would come there." },
    ],
  },
  "mr-pearl": {
    story:
      "South African corsetier with an 18-inch waist, who went from an Avenue B flat shared with Connie Fleming to Mugler, Galliano and McQueen. Susanne Bartsch ordered his first corset.",
    timeline: [
      ["1962", "Born Mark Erskine-Pullin in South Africa"],
      ["Late 80s", "In New York, sharing a flat on Avenue B with Connie Fleming, Chiclet, Eric Conrad and Vicki Bartlett"],
      ["Late 80s", "Susanne Bartsch is the first person to order a corset from him"],
      ["1989", "Meets Thierry Mugler at the Love Ball"],
      ["90s", "Mugler's red bugle-bead cowgirl look, made for Naomi Campbell, goes to Connie Fleming, who beads some of it"],
      ["90s", "His butterfly at Wigstock"],
      ["Later", "Moves to Paris; corsets for Galliano, Vivienne Westwood and Alexander McQueen"],
    ],
    liftedUp: [],
    rooms: ["Love Ball", "Wigstock"],
    // Living people baseline, run 11 Dec 2026: videos found on YouTube, each description read; `at` = the A–Z places it names.
    // Lisa's YouTube playlist of the same videos, PUBLIC (11 Dec 2026), Voting Everyone.
    playlist: "https://www.youtube.com/playlist?list=PLDWmD5QpygRU",
    videos: [
      { id: "mDkt0UGue0U", title: "Mr. Pearl with Dita Von Teese, a fashion film by Diane Pernet" },
      { id: "9orVczC2k8U", title: "Mr. Pearl talks to Diane Pernet (A Shaded View, 2009)" },
      { id: "_X8uFIdWYXs", title: "Mr. Lacroix's Pearls, by Diane Pernet and Matthew Hawkins (2009)" },
      { id: "sGswUvUsOXw", title: "Fashion intervention: Mr. Pearl and Diane Pernet (2012)" },
    ],
    said: [
      { episode: "s02e03", who: "Susanne Bartsch", time: "00:52:51", quote: "Mr. Pearl stuff. It's just the craftsmanship and how you feel in it. It's just amazing. And Mr. Pearl, may I say, I was the first person who ordered and had Mr. Pearl make a corset, just so you know. First." },
      { episode: "s02e03", who: "James St. James", time: "00:53:07", quote: "Mr. Pearl is one of those great characters. There needs to be a documentary about Mr. Pearl." },
      { episode: "s02e05", who: "Connie Fleming", time: "00:30:35", quote: "That look was originally Naomi Campbell's, and she couldn't make it to the fittings. The fabulous Mr. Pearl was a former roommate of mine." },
      { episode: "s02e05", who: "Connie Fleming", time: "00:33:33", quote: "The red cowboy outfit should go to Connie. And it was kind of kismet, because Pearl was right down the street. I could go for fittings." },
      { episode: "s04e04", who: "James St. James", time: "00:36:58", quote: "I will always remember the butterfly at Wigstock that Mr. Pearl did." },
    ],
  },
  tabboo: {
    first: "Tabboo!",
    story:
      "Pyramid star and painter, born Stephen Tashjian, who said yes to Linda Simpson's Pride float, gave her the name Linda and did the hand lettering on Deee-Lite's World Clique.",
    timeline: [
      ["1959", "Born Stephen Tashjian in Leicester, Massachusetts"],
      ["80s", "A Pyramid Club drag star, sharing a flat with Happyface"],
      ["1986", "Says yes to Linda Simpson's Pyramid float for the Pride parade"],
      ["Late 80s", "Suggests the name Linda when Linda Simpson starts doing drag"],
      ["Late 80s", "Lip-syncs Alice Cooper in drippy eye make-up and a 60s Cher wig; Miss Guy decides that's what she wants to do"],
      ["1990", "Hand lettering on the cover of Deee-Lite's World Clique, art-directed by Nick Egan"],
      ["1995", "In Wigstock: The Movie"],
    ],
    liftedUp: ["Linda Simpson"],
    rooms: ["Pyramid Club", "Wigstock"],
    // Living people baseline, run 11 Dec 2026: videos found on YouTube, each description read; `at` = the A–Z places it names.
    // Lisa's YouTube playlist of the same videos, PUBLIC (11 Dec 2026), Voting Everyone.
    playlist: "https://www.youtube.com/playlist?list=PLaZPHrVYYyno",
    videos: [
      { id: "KvEb9jU8O5M", title: "Tabboo! - 'It's Natural', from Wigstock: The Movie (1995)", at: ["Wigstock"] },
      { id: "MXPSVIGwgWg", title: "Tabboo!'s rap attack at the Pyramid Club (Nelson Sullivan)", at: ["Pyramid Club"] },
      { id: "NxDvN7mxtEs", title: "The history of the Pyramid Club, part 2: Tabboo! and Audrey White, at its 5th birthday, 1986 (Nelson Sullivan)", at: ["Pyramid Club"] },
      { id: "qYX_EziH3-I", title: "Hattie Hathaway with Tabboo! on percussion at the Pyramid Club's 7th birthday (Nelson Sullivan)", at: ["Pyramid Club"] },
      { id: "tts1rjDhaOI", title: "Tabboo!'s puppet show in the chapel at Limelight (Nelson Sullivan)", at: ["Limelight"] },
      { id: "WViX5LejCto", title: "Tabboo! at Kenny Kenny's party at Happy Valley, 2006 (Alice O'Malley)", at: ["Happy Valley (New York)"] },
      { id: "fdaL_xscqIs", title: "Kembra Pfahler visits Stephen Tashjian aka Tabboo! (2025)" },
      { id: "6lANna2EURs", title: "Tabboo! and Pamela Sneed on Tabboo!: Early Works (The Brooklyn Rail, 2025)" },
      { id: "etviGf1uWlg", title: "Deee-Lite – 'Groove Is in the Heart', from World Clique (official video)" },
    ],
    workVideos: { "Wigstock: The Movie": "KvEb9jU8O5M", "Pyramid Club": "MXPSVIGwgWg", "Limelight": "tts1rjDhaOI", "Deee-Lite – World Clique": "etviGf1uWlg" },
    said: [
      { episode: "s02e09", who: "Linda Simpson", time: "00:17:44", quote: "Trey said, why don't you call up Stephen Tashjian, which is Tabboo!'s real name. And so I called up Tabboo! and I said I had this idea for a float, and he was receptive. And so we created this crazy float with mostly people from the Pyramid." },
      { episode: "s02e09", who: "Linda Simpson", time: "00:18:54", quote: "I didn't really even have a name at first, and so, finally, Tabboo! just suggested Linda. My real last name is Simpson. Thank you, Tabboo!, for giving me a Midwestern name." },
      { episode: "s03e10", who: "Miss Guy", time: "00:28:44", quote: "I saw Tabboo!, and he was doing a lip sync to Alice Cooper, in drippy eye make-up, but put like a 60s Cher wig on. So I was like, that's what I want to do." },
      { episode: "s02e09", who: "James St. James", time: "00:17:28", quote: "You talk about how Tabboo! was very much a mentor to you." },
    ],
  },
  "angie-bowie": {
    story:
      "David Bowie's first wife, who welcomed the Pork cast backstage, pushed David to change his image and, Bebe Buell says, brought the professional side into his career.",
    timeline: [
      ["1949", "Born 25 September in Cyprus"],
      ["1970", "Marries David Bowie"],
      ["1971", "Doing the lights at the Country Club in London when Cherry Vanilla, Jayne County and Leee Black Childers come to see David; she takes them backstage"],
      ["1971", "Comes to see Pork in London with David, more than once"],
      ["1972", "Sews Ziggy Stardust costumes; at Max's Kansas City the night David first appears as Ziggy"],
      ["1980", "Divorce from David Bowie"],
      ["1981", "Writes Free Spirit"],
      ["1993", "Writes Backstage Passes, her life with David Bowie"],
    ],
    liftedUp: ["Cherry Vanilla", "Jayne County"],
    rooms: ["Max's Kansas City", "Pork"],
    // Living people baseline, run 12 Dec 2026: videos found on YouTube, each description read; `at` = the A–Z places it names.
    // Lisa's YouTube playlist of these videos, PUBLIC (12 Dec 2026), Voting Everyone.
    playlist: "https://www.youtube.com/playlist?list=PLKd_Y6TLgJzU",
    videos: [
      { id: "Xb8ETYp-NpU", title: "Angie with Annie Nightingale on The Old Grey Whistle Test, 11 March 1982 (BBC)" },
      { id: "U2mT8YuyivE", title: "Angie talks to Russell Harty, 17 May 1975 (ITV)" },
    ],
    said: [
      { episode: "s04e03", who: "Bebe Buell", time: "00:23:14", quote: "That was when Angie was at her peak of beauty, and there was just nobody that looked like her. She truly did the space alien thing with authenticity and sincerity. It was beautiful to look at." },
      { episode: "s04e03", who: "Bebe Buell", time: "00:24:12", quote: "I think she championed him to the point that she ushered in all the professional aspects that started to weave into his life. She knew how to work a room. He was shy. Angie was not shy." },
      { episode: "s02e02", who: "Jayne County", time: "00:28:34", quote: "David and Angie came to see Pork more than one time. They would come and hang out backstage, and we used to go to the Sombrero with them to hang out and to dance and carry on." },
      { episode: "s02e02", who: "Jayne County", time: "00:29:12", quote: "He did a whole image change, you know? Angie pushed him into changing his image. She was a big supporter of Pork." },
      { episode: "s03e05", who: "Cherry Vanilla", time: "00:48:55", quote: "So we went and introduced ourselves to Angie. And of course, she was like, oh, darlings, you must come backstage after and see David, he's dying to meet you. Angie, she could make friends with anybody in an instant." },
    ],
  },
  "cyndi-lauper": {
    // Tour dates: Bandsintown artist page + own site/news, 13 Dec 2026. Kept up to date by the weekly tour check (/mnt/project-files/tours/RUNBOOK.md, Lisa 13 Dec 2026).
    tour: {
      who: "Cyndi",
      name: "Live in Vegas",
      note: "Her residency at The Colosseum at Caesars Palace, Las Vegas, back in February and September 2027.",
      tickets: "https://cyndilauper.com/",
      site: "https://cyndilauper.com/",
      dates: [
        ["2027-02-19", "Las Vegas, NV", "The Colosseum at Caesars Palace"],
        ["2027-02-20", "Las Vegas, NV", "The Colosseum at Caesars Palace"],
        ["2027-02-24", "Las Vegas, NV", "The Colosseum at Caesars Palace"],
        ["2027-02-26", "Las Vegas, NV", "The Colosseum at Caesars Palace"],
        ["2027-02-27", "Las Vegas, NV", "The Colosseum at Caesars Palace"],
        ["2027-09-03", "Las Vegas, NV", "The Colosseum at Caesars Palace"],
        ["2027-09-04", "Las Vegas, NV", "The Colosseum at Caesars Palace"],
        ["2027-09-08", "Las Vegas, NV", "The Colosseum at Caesars Palace"],
        ["2027-09-10", "Las Vegas, NV", "The Colosseum at Caesars Palace"],
        ["2027-09-11", "Las Vegas, NV", "The Colosseum at Caesars Palace"],
      ],
    },
    story:
      "Blue Angel's blonde singer who shopped for vintage at Tish and Snooky's store, then took the leap into hair colour that helped launch her career and Manic Panic's.",
    timeline: [
      ["1953", "Born 22 June in Brooklyn"],
      ["1978", "Forms Blue Angel; still blonde, she shops for vintage at Tish and Snooky's store"],
      ["1980", "Blue Angel's only album"],
      ["1983", "She's So Unusual, and the leap into hair colour"],
      ["80s", "With Madonna, the new artist of Michelle Visage's teen-club era"],
      ["90s", "A guest on The RuPaul Show"],
      ["2013", "Tony Award for the score of Kinky Boots"],
    ],
    liftedUp: [],
    rooms: ["Manic Panic", "The RuPaul Show"],
    // Living people baseline, run 12 Dec 2026: videos found on YouTube, each description read; `at` = the A–Z places it names.
    // Lisa's YouTube playlist of these videos, PUBLIC (12 Dec 2026), Voting Everyone.
    playlist: "https://www.youtube.com/playlist?list=PLXaI2GlcCj6s",
    videos: [
      { id: "PIb6AZdTr-A", title: "Cyndi Lauper – 'Girls Just Want to Have Fun', from She's So Unusual (official video)" },
      { id: "LPn0KFlbqX8", title: "Cyndi Lauper – 'True Colors' (official video, 1986)" },
      { id: "Pb7CvMjsZ0M", title: "Kinky Boots, Cyndi's musical: Billy Porter and Stark Sands sing 'Not My Father's Son' (The New York Times, Tony Awards 2013)" },
      { id: "bopMR05h634", title: "Cyndi on taking Kinky Boots around the world (TODAY)" },
    ],
    workVideos: { "Cyndi Lauper – She's So Unusual": "PIb6AZdTr-A", "Kinky Boots": "Pb7CvMjsZ0M" },
    said: [
      { episode: "s05e10", who: "Tish & Snooky", time: "00:36:57", quote: "At first she was blonde. She put out her first album with Blue Angel. She would shop in the store and buy vintage-y kind of stuff. And then she made the big leap into hair color." },
      { episode: "s05e10", who: "Tish & Snooky", time: "00:37:18", quote: "I think it really helped to launch her career. So, you're welcome, Cyndi. Oh, she's been so good to us. She's been so supportive." },
      { episode: "s02e01", who: "Michelle Visage", time: "00:03:48", quote: "There was a lot of neon involved, and this was the era of a new artist called Madonna and then Cyndi Lauper." },
      { episode: "s01e01", who: "James St. James", time: "00:04:58", quote: "By the time I got to New York and I saw you in the club, you were bigger in my mind than Madonna, Annie Lennox, Boy George, Cyndi, everyone put together." },
    ],
  },
  // Living people batch 5 (daily run 24 Nov 2026)
  "imelda-marcos": {
    story:
      "The Philippines' First Lady who loved to dance all night. Nikki Haskell flew to her Manila film festival, landed the interview nobody else got and became her friend.",
    timeline: [
      ["1929", "Born 2 July in Manila"],
      ["1965", "First Lady of the Philippines"],
      ["1982", "Manila International Film Festival; Nikki Haskell flies in on her own"],
      ["80s", "Takes Nikki everywhere, dancing all night and calling her from the palace at 2 a.m."],
      ["1986", "The Marcos family leaves for Hawaii"],
      ["1991", "Returns to the Philippines"],
    ],
    liftedUp: [],
    rooms: [],
    // Living people baseline, run 12 Dec 2026: videos found on YouTube, each description read; `at` = the A–Z places it names.
    // Lisa's YouTube playlist of these videos, PUBLIC (12 Dec 2026), Voting Everyone.
    playlist: "https://www.youtube.com/playlist?list=PLb2bdePXhih8",
    videos: [
      { id: "n40gBc1fzXI", title: "The Manila Film Festival, 1982: Imelda Marcos gives the closing speech and hands out the awards (Huntley Film Archives)", at: ["Manila International Film Festival"] },
      { id: "raiuZ9timf8", title: "The Manila International Film Festival with Imelda Marcos", at: ["Manila International Film Festival"] },
    ],
    maxPerGuest: 3,
    said: [
      { episode: "s02e04", who: "Nikki Haskell", time: "00:26:04", quote: "I made up my mind I was going to interview Madame Marcos no matter what. She wasn't giving out any interviews." },
      { episode: "s02e04", who: "Nikki Haskell", time: "00:26:49", quote: "She said, I just saw you on TV. You come with me. So after that, I was always with Madame Marcos." },
      { episode: "s02e04", who: "Nikki Haskell", time: "00:28:20", quote: "Madame Marcos, she liked to go dancing every night, all night. She would call me from the palace at two o'clock, and they'd come and get me." },
    ],
  },
  sting: {
    story:
      "Before the Police took off he played bass in Cherry Vanilla's London band and opened for Jayne County across Europe. Later he was snapped with Dianne Brill at the Limelight, and Nell Campbell jumped out of his 40th birthday cake.",
    timeline: [
      ["1951", "Born Gordon Sumner, 2 October, in Wallsend"],
      ["1977", "Bass player in Cherry Vanilla's band in London, with Stewart Copeland on drums"],
      ["1977", "The Police tour Europe with Jayne County"],
      ["1983", "Synchronicity; pictured with Dianne Brill at the Limelight opening"],
      ["1985", "First solo album, The Dream of the Blue Turtles"],
      ["1991", "His 40th birthday party: Nell Campbell jumps out of the cake"],
    ],
    liftedUp: [],
    rooms: ["Limelight"],
    // Living people baseline, run 12 Dec 2026: videos found on YouTube, each description read; `at` = the A–Z places it names.
    // Lisa's YouTube playlist of these videos, PUBLIC (12 Dec 2026), Voting Everyone.
    playlist: "https://www.youtube.com/playlist?list=PLZeGLQW4yT7Y",
    videos: [
      { id: "OMOGaugKpzs", title: "The Police – 'Every Breath You Take', from Synchronicity (official video, 1983)" },
      { id: "LSGl3d4KOMk", title: "Sting – 'If You Love Somebody Set Them Free', his first solo single (official video, 1985)" },
      { id: "wHylQRVN2Qs", title: "Sting – 'Russians', from The Dream of the Blue Turtles (official video)" },
      { id: "Pd7NPi3Hjt4", title: "A New York evening with Sting at the GRAMMY Museum (2026)" },
    ],
    workVideos: { "The Police": "OMOGaugKpzs", "The Police – Synchronicity": "OMOGaugKpzs", "Sting – The Dream of the Blue Turtles": "LSGl3d4KOMk" },
    said: [
      { episode: "s03e05", who: "Cherry Vanilla", time: "01:11:12", quote: "Miles said, I have a band and I can't get them bookings because they don't have the publicity hooks that you have. And that was Stewart Copeland on drums and Sting on the bass." },
      { episode: "s03e05", who: "Cherry Vanilla", time: "01:12:15", quote: "He already had an ego, which you need to be a star in show business. He already knew he was good at what he did. He was a fabulous bass player and composer." },
      { episode: "s02e02", who: "Jayne County", time: "00:49:20", quote: "I toured all over Europe with the Police, and they opened up, and it was like touring with a group of librarians. They were so well-behaved." },
      { episode: "s02e02", who: "Jayne County", time: "00:50:18", quote: "But I have to say they were very nice to me. Sting was very nice to me. He was very sweet and adorable." },
      { episode: "s05e01", who: "Nell Campbell", time: "00:22:50", quote: "I was asked by Trudie Styler to jump out of Sting's 40th birthday cake. They wheeled out this cake, which I jumped out of." },
    ],
  },
  "paris-hilton": {
    story:
      "Richie Rich found her crying at Patricia Field's as a teenager, dressed her up and put her in Heatherette's first shows. Soon club promoters were hiring her to DJ.",
    timeline: [
      ["1981", "Born 17 February in New York, daughter of Kathy and Rick Hilton"],
      ["90s", "Meets Richie Rich at Patricia Field's store"],
      ["2000", "David LaChapelle's shoot that made her famous"],
      ["00s", "Walks for Heatherette; in a studded bodysuit on their back page in Women's Wear Daily"],
      ["2003", "The Simple Life"],
      ["00s", "Hired to DJ, one of the famous names booked instead of club DJs like Anita Sarko"],
    ],
    liftedUp: [],
    rooms: ["Heatherette", "Polo Jeans"],
    // Living people baseline, run 12 Dec 2026: videos found on YouTube, each description read; `at` = the A–Z places it names.
    // Lisa's YouTube playlist of these videos, PUBLIC (12 Dec 2026), Voting Everyone.
    playlist: "https://www.youtube.com/playlist?list=PLQzgOsAakXEM",
    videos: [
      { id: "L394PnWl3f0", title: "Paris on the runway and backstage at Heatherette, New York Fashion Week" },
      { id: "6qGQXVJ9OoU", title: "The Simple Life, season 1 promo (Fox, 2003)" },
      { id: "6Mj776YiPCU", title: "Paris Hilton – 'Stars Are Blind' (official video, 2006)" },
    ],
    workVideos: { "Heatherette": "L394PnWl3f0", "The Simple Life": "6qGQXVJ9OoU" },
    said: [
      { episode: "s04e08", who: "Richie Rich", time: "00:47:44", quote: "Paris I met at Pat Field's when she was fifteen, sixteen, and she was crying in the store because she couldn't buy everything she wanted, because her mom didn't want her to buy boas and garter belts." },
      { episode: "s04e08", who: "Richie Rich", time: "00:48:29", quote: "When Women's Wear Daily happened, I called Paris, and they gave us a whole back page, which they never do. And we put Paris in this studded bodysuit and that began Heatherette." },
      { episode: "s02e04", who: "Nikki Haskell", time: "00:42:07", quote: "I was there when Kathy was pushing Paris around in a baby buggy." },
      { episode: "s01e02", who: "Michael Musto", time: "00:43:17", quote: "They were hiring famous kids and Paris Hilton and people like that to DJ." },
      { episode: "s02e01", who: "Michelle Visage", time: "00:27:47", quote: "I wasn't gifted with a voice like Adele or Mariah. I wasn't given money like, you know, Paris Hilton." },
    ],
  },
  "jack-nicholson": {
    story:
      "The film star Bebe Buell calls her official and acknowledged boyfriend of the early 80s, and a friend for life who walked her through every piece of his art collection.",
    timeline: [
      ["1937", "Born 22 April in Neptune, New Jersey"],
      ["1969", "Easy Rider"],
      ["1975", "One Flew Over the Cuckoo's Nest, his first Oscar"],
      ["80s", "Bebe Buell's boyfriend, then a lifelong friend"],
      ["1983", "Terms of Endearment"],
    ],
    liftedUp: [],
    rooms: [],
    // Living people baseline, run 12 Dec 2026: videos found on YouTube, each description read; `at` = the A–Z places it names.
    // Lisa's YouTube playlist of these videos, PUBLIC (12 Dec 2026), Voting Everyone.
    playlist: "https://www.youtube.com/playlist?list=PLASkUsj1JI3s",
    videos: [
      { id: "OXrcDonY-B8", title: "One Flew Over the Cuckoo's Nest (1975) - trailer" },
      { id: "y7dDK-YbrNo", title: "Jack wins Best Actor for One Flew Over the Cuckoo's Nest, 1976 Oscars" },
      { id: "IlfpTppsR0U", title: "Easy Rider (1969) - original trailer" },
      { id: "sSY3YUrdSJI", title: "Terms of Endearment (1983) - trailer" },
      { id: "5TxY_StSCHA", title: "Jack wins Best Supporting Actor for Terms of Endearment, 1984 Oscars" },
    ],
    workVideos: { "Easy Rider": "IlfpTppsR0U", "One Flew Over the Cuckoo's Nest": "OXrcDonY-B8", "Terms of Endearment": "sSY3YUrdSJI" },
    maxPerGuest: 3,
    said: [
      { episode: "s04e03", who: "Bebe Buell", time: "00:39:02", quote: "Jack was my full-fledged boyfriend. Jack Nicholson. I was what they call official and acknowledged." },
      { episode: "s04e03", who: "Bebe Buell", time: "00:39:32", quote: "Jack, I think, now lives a very reclusive, quiet life surrounded by his incredible art collection, which I've had the good fortune to see and have every single piece explained to me." },
      { episode: "s04e03", who: "Bebe Buell", time: "00:58:32", quote: "I consider Jack Nicholson and Mick lifelong friends." },
    ],
  },
  "oprah-winfrey": {
    story:
      "In Chicago, just back from filming The Color Purple, she had James, Sally Randall and friends on her show. It went so badly that it ended up on The Worst of Oprah, and James wrote his first column about it.",
    timeline: [
      ["1954", "Born 29 January in Kosciusko, Mississippi"],
      ["1984", "Takes over AM Chicago"],
      ["1985", "The Color Purple; James, Sally, Anita Sarko, Michael Musto and Benjamin Liu on her show"],
      ["1986", "The Oprah Winfrey Show goes national"],
      ["later", "The club kids' episode turns up on The Worst of Oprah"],
    ],
    liftedUp: [],
    rooms: [],
    // Living people baseline, run 12 Dec 2026: videos found on YouTube, each description read; `at` = the A–Z places it names.
    // Lisa's YouTube playlist of these videos, PUBLIC (12 Dec 2026), Voting Everyone.
    playlist: "https://www.youtube.com/playlist?list=PLADLP_Rw5XIs",
    videos: [
      { id: "mX_xDn3PTJM", title: "James St. James on his 1980s Oprah appearance (Hey Qween)", at: ["The club crowd on The Oprah Winfrey Show"] },
      { id: "zAjOW0jrouI", title: "The Oprah Winfrey Show goes national: the 1986 launch campaign" },
      { id: "HzGrDgu08r8", title: "The Color Purple (1985) - trailer" },
    ],
    workVideos: { "The club crowd on The Oprah Winfrey Show": "mX_xDn3PTJM", "The Oprah Winfrey Show": "zAjOW0jrouI", "The Color Purple": "HzGrDgu08r8" },
    said: [
      { episode: "s06e07", who: "Sally Randall", time: "00:21:57", quote: "I do know that the show ended up on The Worst of Oprah. I was very proud of that." },
      { episode: "s06e07", who: "James St. James", time: "00:24:24", quote: "Oprah had just come back after filming The Color Purple. During the commercials, she was signing her autograph in the books. She wouldn't pay any attention to us." },
      { episode: "s06e07", who: "James St. James", time: "00:45:07", quote: "I wrote a sample column and it was, I think it was about when we went on Oprah. And I really enjoyed it." },
    ],
  },
  beyonce: {
    story:
      "She wore Zaldy's gold lamé on a Vanity Fair cover, and on Renaissance she sampled Kevin Aviance's Cunty. He found out when the album dropped and calls it a love letter to the Black queer community.",
    timeline: [
      ["1981", "Born 4 September in Houston"],
      ["1997", "Destiny's Child"],
      ["2003", "Dangerously in Love, her first solo album"],
      ["00s", "On the cover of Vanity Fair's music issue in Zaldy's gold lamé dress"],
      ["2022", "Renaissance samples Kevin Aviance's Cunty"],
    ],
    liftedUp: ["Kevin Aviance"],
    rooms: [],
    // Living people baseline, run 12 Dec 2026: videos found on YouTube, each description read; `at` = the A–Z places it names.
    // Lisa's YouTube playlist of these videos, PUBLIC (12 Dec 2026), Voting Everyone.
    playlist: "https://www.youtube.com/playlist?list=PLPMEzoNytvGs",
    videos: [
      { id: "ViwtNLUqkMY", title: "Beyoncé – 'Crazy in Love', from Dangerously in Love (official video, 2003)" },
      { id: "WM133A3vqLE", title: "Beyoncé – 'PURE/HONEY', the Renaissance song with Kevin Aviance's 'Cunty' (official lyric video, 2022)" },
      { id: "yjki-9Pthh0", title: "Beyoncé – 'BREAK MY SOUL', from Renaissance (official lyric video, 2022)" },
    ],
    workVideos: { "Beyoncé – Dangerously in Love": "ViwtNLUqkMY", "Renaissance (Beyoncé album)": "WM133A3vqLE" },
    said: [
      { episode: "s03e03", who: "Kevin Aviance", time: "00:41:35", quote: "I went to sleep, I woke up, I had the album in my phone, in my computer, I listened to it, I'm like really moved by it. This album's like really touching me." },
      { episode: "s03e03", who: "Kevin Aviance", time: "00:44:55", quote: "It's not just some little track somebody just uses. She was doing something and she was going to follow through with it, and she did. It's a love letter to the Black queer community." },
      { episode: "s04e04", who: "Zaldy", time: "01:01:39", quote: "She wore a dress of mine on the cover of Vanity Fair, which was for the music issue. And that was a really big deal for me. A gold lamé dress." },
      { episode: "s02e01", who: "Michelle Visage", time: "00:41:28", quote: "Gunning to do this girl group and then get out of it and Beyoncé that shit." },
    ],
  },
  "cornelia-guest": {
    story:
      "The uptown debutante of the decade who came downtown, out every night with Andy Warhol's entourage and watching Dynasty at home before Area.",
    timeline: [
      ["1963", "Born in New York, daughter of C. Z. Guest"],
      ["1982", "Named debutante of the decade"],
      ["1982", "On The Nikki Haskell Show at The Best Awards", "https://www.primevideo.com/detail/0RE6DLTJWRWA8WGE6RVXT77UB3"],
      ["80s", "Out with Andy Warhol all over town; runs through Area"],
      ["80s", "Interns on The Nikki Haskell Show"],
      ["1986", "Writes The Debutante's Guide to Life"],
      ["1987", "In the front pew at Warhol's memorial"],
      ["2012", "Writes the vegan cookbook Cornelia Guest's Simple Pleasures"],
    ],
    liftedUp: [],
    rooms: ["Area"],
    said: [
      { episode: "s01e01", who: "Dianne Brill", time: "00:35:38", quote: "I was at Cornelia's with Andy and we're watching Dynasty before going out." },
      { episode: "s01e02", who: "James St. James", time: "00:19:22", quote: "Angela Janklow and Cornelia Guest. They were some of those uptown girls who came downtown." },
      { episode: "s01e04", who: "Peter Gatien", time: "00:26:43", quote: "I remember him and Cornelia Guest, and they sort of had that entourage that, you know, they were all over the place." },
      { episode: "s02e04", who: "James St. James", time: "00:18:30", quote: "There was a Cornelia Guest interview that I loved." },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLfZ5NrUuqIIk",
    videos: [
      { id: "zbJL-E6-xA0", title: "Fashion Affair, the 1984 AIDS fundraiser with Cornelia Guest and Couri Hay (Nelson Sullivan)" },
      { id: "6q_ikmDAtSQ", title: "Cornelia Guest on her favourite photo ever (Ron Galella, Stories Behind the Pictures)" },
      { id: "1BTvk0AmjgA", title: "Cornelia Guest on compassionate fashion, at her birthday with PETA in New York (BigCityVegan)" },
    ],
  },
  "calvin-klein": {
    story:
      "The designer behind the hip jeans, a Studio 54 regular and an old friend of Christopher Makos, who bought a $10,000 table at Susanne Bartsch's Love Ball.",
    timeline: [
      ["1942", "Born 19 November in the Bronx"],
      ["1968", "Starts his company"],
      ["70s", "Comes into Fiorucci to see what the hip jeans are; in the celebrity corner at Studio 54"],
      ["1987", "At Warhol's memorial with Kelly Klein"],
      ["1989", "Buys a $10,000 table at the Love Ball"],
    ],
    liftedUp: [],
    rooms: ["Studio 54", "Love Ball"],
    // Living people baseline, run 12 Dec 2026: videos found on YouTube, each description read; `at` = the A–Z places it names.
    // Lisa's YouTube playlist of these videos, PUBLIC (12 Dec 2026), Voting Everyone.
    playlist: "https://www.youtube.com/playlist?list=PLFYH5CenDIhI",
    videos: [
      { id: "pHaO6YcDi50", title: "Calvin Klein's full Q&A at the Oxford Union" },
      { id: "uuN4DzNvd3I", title: "Calvin Klein talks to Glenn Plaskin on the Today show (NBC)" },
    ],
    workVideos: { "Calvin Klein Inc.": "pHaO6YcDi50" },
    said: [
      { episode: "s01e10", who: "Joey Arias", time: "00:12:10", quote: "I remember Calvin Klein coming in there looking what the hip jeans were, because he was looking for jeans." },
      { episode: "s05e06", who: "Christopher Makos", time: "00:29:46", quote: "All of my sort of famous friends, whether it's Calvin Klein, who I've known for a thousand years. What we talk about is between us, always between us." },
      { episode: "s02e03", who: "Susanne Bartsch", time: "00:40:22", quote: "They pay to be on stage so we can make money for them being on stage. And we sell tables for $10,000 to Calvin Klein." },
      { episode: "s02e04", who: "Nikki Haskell", time: "00:49:47", quote: "You saw Andy Warhol and Calvin reaching out to Steve to try to get in the back door of the studio." },
      { episode: "s04e05", who: "Dustin Pittman", time: "00:07:48", quote: "There was a separate area for celebrities, if you want to call them celebrities, whether it's Halston or Calvin or whoever it was, Bianca." },
    ],
  },
  "sarah-jessica-parker": {
    story:
      "She brought Patricia Field into Sex and the City, and together they built Carrie Bradshaw's look. The flower was her own idea.",
    timeline: [
      ["1965", "Born 25 March in Nelsonville, Ohio"],
      ["1984", "Rusty in Footloose"],
      ["1995", "Miami Rhapsody, her first film with Patricia Field"],
      ["1998", "Sex and the City: brings Pat Field in to meet Darren Star"],
      ["1998", "Carrie Bradshaw's look, built with Pat Field"],
      ["2021", "And Just Like That: Carrie again, and an executive producer"],
    ],
    liftedUp: ["Patricia Field"],
    rooms: [],
    // Living people baseline, run 12 Dec 2026: videos found on YouTube, each description read; `at` = the A–Z places it names.
    // Lisa's YouTube playlist of these videos, PUBLIC (12 Dec 2026), Voting Everyone.
    playlist: "https://www.youtube.com/playlist?list=PLOPCrmtP0xX0",
    videos: [
      { id: "3xIw7SO5ln4", title: "Sarah Jessica Parker on 17 of her looks, from 1987 on (Vogue, Life in Looks)" },
      { id: "wdnkc1cBoWw", title: "Patricia Field on building Carrie Bradshaw's style with Sarah Jessica Parker (Access Hollywood)" },
      { id: "P4narQca4Oc", title: "Footloose (1984) - trailer" },
      { id: "4cIJBe17L4k", title: "And Just Like That..., season 1 trailer (2021)" },
    ],
    workVideos: { "Footloose": "P4narQca4Oc", "And Just Like That": "4cIJBe17L4k" },
    maxPerGuest: 3,
    said: [
      { episode: "s03e01", who: "Patricia Field", time: "00:39:57", quote: "Working with Sarah Jessica Parker, she got it immediately. We had fun together. It was like we were playing a game together. And believe me, her input, it was very important to the look." },
      { episode: "s03e01", who: "Patricia Field", time: "00:40:42", quote: "You know, the idea of the flower, she came with that idea." },
      { episode: "s03e01", who: "Patricia Field", time: "00:41:16", quote: "She brought me into Sex and the City because they had made a pilot and nobody liked it. And Sarah Jessica brought me in to meet Darren Star." },
    ],
  },
  "jennie-livingston": {
    story:
      "The director of Paris Is Burning. Chi Chi Valenti kept running into her at the balls, and Luis Xtravaganza remembers how the houses first asked her: why are you here?",
    timeline: [
      ["1962", "Born in Dallas"],
      ["80s", "Films the Harlem balls for years"],
      ["1988", "Chi Chi Valenti keeps running into the shoot while researching Nations for Details"],
      ["1990", "Paris Is Burning"],
      ["1991", "Grand Jury Prize at Sundance"],
      ["2016", "Paris Is Burning goes into the National Film Registry"],
      ["2018", "Consulting producer on Pose; directs its episode \"Blow\""],
    ],
    liftedUp: ["Luis Xtravaganza Camacho"],
    rooms: ["Vogue balls / ballroom scene"],
    // Lisa's YouTube playlist of these videos, PUBLIC (13 Dec 2026), Voting Everyone.
    playlist: "https://www.youtube.com/playlist?list=PLaqfVTLCJJ_g",
    // Living people baseline, run 13 Dec 2026: videos found on YouTube, each description read; `at` = the A–Z places it names.
    videos: [
      { id: "N9DCklTEliI", title: "Paris Is Burning Q&A with Jennie, Sol Williams, Freddie Pendavis and Peppermint (UCLA Film & Television Archive, 2022)" },
      { id: "6NyIucUkN6o", title: "Q&A with Jennie Livingston (The Jewish Museum, 2015)" },
      { id: "efKLsylc_-I", title: "Jennie brings the 4K Paris Is Burning to the 2019 Milwaukee Film Festival" },
      { id: "VVueHRtpBbg", title: "Paris Is Burning, the original theatrical trailer" },
      { id: "O7Yazl8MIMU", title: "Pose, season 2: 'Blow', directed by Jennie Livingston (promo, 2019)" },
    ],
    workVideos: { "Paris Is Burning": "VVueHRtpBbg", "Pose": "O7Yazl8MIMU" },
    said: [
      { episode: "s06e03", who: "Chi Chi Valenti", time: "00:34:08", quote: "Going to balls and researching that for the piece, of course, I was running into the whole Paris Is Burning shoot. I was running into Jennie Livingston." },
      { episode: "s01e08", who: "Luis Xtravaganza Camacho", time: "00:14:34", quote: "Every time that a Jennie Livingston came in, or a Julie Jewels, or anybody like that came in, it was like, what are you doing here, and why are you here? This is our thing." },
      { episode: "s01e08", who: "Luis Xtravaganza Camacho", time: "00:51:26", quote: "Jennie Livingston, all you guys, the House of Field, that shell was broken open, and there was enough space for you guys to come in and make your mark as well." },
      { episode: "s02e01", who: "Michelle Visage", time: "00:33:56", quote: "My own ego got in the way. And when I pulled back and realized this was not my story." },
    ],
  },
  // Lisa, 24 Nov 2026 (decision card): a short page is fine, only Joey Arias talks about her. Joey's bathroom story stays out.
  "sherry-vine": {
    story:
      "Drag star of the downtown stage. Joey Arias brought her into the Bar d'O line-up with Raven O, and took her on the road, where she went out every night while he stayed in learning his songs.",
    timeline: [
      ["90s", "Joins Joey Arias and Raven O on the Bar d'O stage, after Edwige"],
      ["90s", "Plays Boy Bar"],
      ["Later", "On the road with Joey Arias in Amsterdam"],
      ["2012", "She's Living for This, her own show on Here TV"],
    ],
    liftedUp: [],
    rooms: ["Bar d'O", "Boy Bar"],
    // Lisa's YouTube playlist of these videos, PUBLIC (13 Dec 2026), Voting Everyone.
    playlist: "https://www.youtube.com/playlist?list=PLP_GRPhj5N3U",
    // Living people baseline, run 13 Dec 2026: videos found on YouTube, each description read; `at` = the A–Z places it names.
    videos: [
      { id: "z38a2N_TfM4", title: "Sherry Vine and James St. James on New York, YouTube, Lady Gaga and RuPaul (WOW Presents, 2016)" },
      { id: "kQta-fd604U", title: "Joey Arias, Raven O, Sherry Vine and Sade Pendavis sing 'Sisters' at the Bar d'O Reunion, Indochine, 2009 (Next Magazine)", at: ["Bar d'O"] },
      { id: "jaoJcjwRK2A", title: "Sherry Vine and Joey Arias sing 'Woman' at the Bar d'O Reunion, December 2009 (Next Magazine)", at: ["Bar d'O"] },
      { id: "QvBhLubsG7I", title: "'Sisters': Joey Arias, Raven O and Sherry Vine, the Bar d'O trio, live at Irving Plaza, 11 June 2014", at: ["Irving Plaza"] },
      { id: "TYF6kWhOHsw", title: "Cherchez La Femme: Sherry Vine and Joey Arias at the Laurie Beechman Theatre (preview, 2018)" },
      { id: "k_LempFehSQ", title: "She's Living for This, season 2 trailer (here!, 2013)" },
    ],
    workVideos: { "Bar d'O": "kQta-fd604U", "She's Living for This": "k_LempFehSQ" },
    said: [
      { episode: "s01e10", who: "Joey Arias", time: "00:49:45", quote: "The original was like Edwige, Raven, and myself. After two months, Edwige had to go, and I got Sherry." },
      { episode: "s01e10", who: "Joey Arias", time: "01:03:46", quote: "We were in Amsterdam, and she would go out. I just waited, there memorizing the songs and crying. She goes, why didn't you come out?" },
    ],
  },
  // Living people batch 6 (daily run, 25 Nov 2026). Left out: the Plaza closet story (Bette Midler, drugs), Zaldy on who held the
  // power on Britney's tour, Richie's Trump make-up joke, and who Jenna Jameson was dating.
  "chloe-sevigny": {
    first: "Chloë",
    story:
      "The downtown girl the club kids were in awe of. Her first time on camera was Nick Egan's Sugar Kane video for Sonic Youth, and Larry Tee says if you saw her somewhere, you knew you were on the right track.",
    timeline: [
      ["1974", "Born 18 November in Springfield, Massachusetts; grows up in Darien, Connecticut"],
      ["1993", "First time on camera: Sonic Youth's Sugar Kane, directed by Nick Egan"],
      ["1995", "Kids"],
      ["1999", "Boys Don't Cry, an Oscar nomination"],
      ["2010", "Golden Globe for Big Love"],
    ],
    liftedUp: [],
    rooms: ["Sugar Kane", "Peaches at the Jewish Center"],
    // Lisa's YouTube playlist of these videos, PUBLIC (13 Dec 2026), Voting Everyone.
    playlist: "https://www.youtube.com/playlist?list=PLKMu89a5Dn2Q",
    // Living people baseline, run 13 Dec 2026: videos found on YouTube, each description read; `at` = the A–Z places it names.
    videos: [
      { id: "RIIEbrMXs20", title: "Sonic Youth – 'Sugar Kane', directed by Nick Egan: Chloë's first time on camera (1993)" },
      { id: "piRNMcpaPGs", title: "Chloë in the East Village for BUST Magazine (2010)", at: ["East Village"] },
      { id: "xSKHbAFBwvI", title: "Chloë Sevigny's Guide to Being a New Yorker (i-D, 2015)" },
      { id: "aOVjRRZuFEU", title: "Chloë on growing up in cooler, pre-internet times (Vanity Fair, 2016)" },
      { id: "Ar9wGSd7KVQ", title: "Boys Don't Cry (1999), trailer" },
      { id: "_snrk9pAmXQ", title: "Big Love (HBO), trailer" },
    ],
    workVideos: { "Sugar Kane": "RIIEbrMXs20", "Boys Don't Cry": "Ar9wGSd7KVQ", "Big Love": "_snrk9pAmXQ" },
    said: [
      { episode: "s05e04", who: "Nick Egan", time: "00:40:48", quote: "That's where Chloë Sevigny's first ever appearance in film was. First time on camera." },
      { episode: "s03e08", who: "Larry Tee", time: "00:48:26", quote: "I knew something was happening, because if you see Chloë Sevigny somewhere, you know you're on the right track." },
      { episode: "s01e09", who: "James St. James", time: "00:05:51", quote: "Chloë always says that she was intimidated by the club kids, but we were always very intimidated by her." },
    ],
  },
  "bette-midler": {
    story:
      "The Divine Miss M started in the basement of the Ansonia, singing to the men in towels at the Continental Baths with Barry Manilow on piano. Bebe Buell, Susan Seidelman and Man Parrish were all in the room.",
    timeline: [
      ["1945", "Born 1 December in Honolulu"],
      ["Early 70s", "Sings at the Continental Baths, Barry Manilow on piano"],
      ["1972", "The Divine Miss M"],
      ["1979", "The Rose, an Oscar nomination"],
      ["1988", "Wind Beneath My Wings, from Beaches"],
      ["2017", "Tony Award for Hello, Dolly!"],
    ],
    liftedUp: ["Barry Manilow"],
    rooms: ["Continental Baths", "Max's Kansas City"],
    // Lisa's YouTube playlist of these videos, PUBLIC (13 Dec 2026), Voting Everyone.
    playlist: "https://www.youtube.com/playlist?list=PLTI86FNNS3bY",
    // Living people baseline, run 13 Dec 2026: videos found on YouTube, each description read; `at` = the A–Z places it names.
    videos: [
      { id: "WWpzwsg2f6M", title: "Bette sings 'Friends' at the Continental Baths, 1971", at: ["Continental Baths"] },
      { id: "jAJJP7MRIFY", title: "'Easier Said Than Done' at the Continental Baths, Barry Manilow on piano", at: ["Continental Baths"] },
      { id: "PPUTtVrfyxE", title: "'Boogie Woogie Bugle Boy', from The Divine Miss M, 1973 (Reelin' In The Years)" },
      { id: "DKir4VZKd4g", title: "The Rose (1979), trailer (20th Century Fox)" },
      { id: "0iAzMRKFX3c", title: "'Wind Beneath My Wings' (official video), from Beaches" },
      { id: "INp_6Et5_PY", title: "'Boogie Woogie Bugle Boy' in the mermaid costume on Letterman" },
      { id: "HATz7MokZ8M", title: "Bette's Tony Award speech for Hello, Dolly! (2017)" },
    ],
    workVideos: { "Continental Baths": "WWpzwsg2f6M", "Bette Midler – The Divine Miss M": "PPUTtVrfyxE", "The Rose": "DKir4VZKd4g", "Bette Midler – 'Wind Beneath My Wings'": "0iAzMRKFX3c" },
    said: [
      { episode: "s04e03", who: "Bebe Buell", time: "00:42:17", quote: "Once Bette started to sing, everybody would gather into this front room. She was unbelievable. She would come out sometimes just in a towel and a pair of kitten heels and blow your mind." },
      { episode: "s04e09", who: "Susan Seidelman", time: "00:23:36", quote: "It was just people in towels walking down the runway with Bette Midler and Barry Manilow playing, and my job was to pin the towel around people so that it wouldn't fall off. Some did." },
      { episode: "s02e01", who: "Michelle Visage", time: "00:07:13", quote: "The basement was the Continental Baths. I couldn't have been in a more appropriate college situation. That's where Bette Midler was." },
    ],
  },
  "rosie-o-donnell": {
    first: "Rosie",
    story:
      "Michael Musto and Michelangelo Signorile kept telling her to come out. She was furious, called Michelangelo a moron on Larry King, then came out, told Musto it was for him, and spoke first at his roast.",
    timeline: [
      ["1962", "Born 21 March in Commack, New York"],
      ["1996", "The Rosie O'Donnell Show starts"],
      ["2002", "Comes out publicly"],
      ["2003", "Brings Boy George's musical Taboo, about Leigh Bowery and the London club, to Broadway"],
      ["2006", "Joins The View as its moderator"],
    ],
    liftedUp: [],
    rooms: ["Village Voice", "OutWeek"],
    said: [
      { episode: "s01e02", who: "Michael Musto", time: "00:25:10", quote: "After that, Rosie came out to me. She goes, that was for you. And she was the first speaker at my roast." },
      { episode: "s02e08", who: "Michelangelo Signorile", time: "00:57:31", quote: "I remember Rosie, she was infuriated. She went on Larry King, she called me a moron. And eventually Rosie is writing me, and we're friends, and she's out." },
      { episode: "s02e08", who: "James St. James", time: "00:56:02", quote: "Of those people that you and Musto were wanting to come out, Rosie and Ellen and even Liz Smith, they all eventually came to even befriend you." },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLGE_7mYp-ucA",
    videos: [
      { id: "mVcePWbedIM", title: "Rosie O'Donnell and Boy George talk Taboo on The Tonight Show with Jay Leno, 2003" },
      { id: "f4n3Rm_2B2M", title: "Rosie O'Donnell talks Taboo on The View, 2003" },
      { id: "rorpHB5_lE8", title: "Boy George and Rosie O'Donnell on Taboo (Access Hollywood, 2003)" },
      { id: "OBz2Om69Irk", title: "The Broadway medley from the last Rosie O'Donnell Show, 22 May 2002" },
      { id: "2gJh4v1vcYc", title: "Rosie O'Donnell and Bianca Del Rio at Michael Musto's birthday roast, 22 May 2017 (Boy Culture)", at: ["Michael Musto roast"] },
    ],
    workVideos: { "Taboo the Musical": "mVcePWbedIM", "The View": "f4n3Rm_2B2M", "The Rosie O'Donnell Show": "OBz2Om69Irk", "Michael Musto roast": "2gJh4v1vcYc" },
  },
  "david-letterman": {
    story:
      "The late-night host every nightlife star wanted. Dianne Brill went on his show the night she was on the cover of the New York Post, and Sally Randall became one of the very few people who ever said no.",
    timeline: [
      ["1947", "Born 12 April in Indianapolis"],
      ["1982", "Late Night with David Letterman on NBC"],
      ["80s", "Dianne Brill on the show, the night of her New York Post cover"],
      ["1993", "The Late Show on CBS, until 2015"],
    ],
    liftedUp: [],
    rooms: ["Late Night with David Letterman"],
    // Lisa's YouTube playlist of these videos, PUBLIC (13 Dec 2026), Voting Everyone.
    playlist: "https://www.youtube.com/playlist?list=PLa7f95qBKIvA",
    // Living people baseline, run 13 Dec 2026: videos found on YouTube, each description read; `at` = the A–Z places it names.
    videos: [
      { id: "MYuhJ_F1wCw", title: "The first Late Night with David Letterman, 1 February 1982 (NBC)" },
      { id: "hyMUnnfLVpU", title: "The first Stupid Pet Tricks on Late Night, 4 February 1982 (Letterman)" },
      { id: "AfSOpE_QuhA", title: "Sandra Bernhard's first appearance with Dave, 21 February 1983 (Letterman)" },
      { id: "KnVi4COt7vw", title: "Tama Janowitz on Late Night with David Letterman" },
      { id: "pVQDD2X37uM", title: "The first Late Show, 30 August 1993, with Bill Murray and Billy Joel (CBS)" },
      { id: "fowhIv33taw", title: "Dave's last Late Show monologue, 20 May 2015 (Letterman)" },
    ],
    workVideos: { "Late Night with David Letterman": "MYuhJ_F1wCw", "Late Show with David Letterman": "pVQDD2X37uM" },
    said: [
      { episode: "s01e01", who: "Dianne Brill", time: "00:40:19", quote: "I was on the cover of the New York Post the day, the night that I was doing the David Letterman show." },
      { episode: "s06e07", who: "Sally Randall", time: "00:34:48", quote: "What I did notice was at what point I realized that this was not what I had planned to do in New York. And that was when David Letterman called me." },
      { episode: "s06e07", who: "Sally Randall", time: "00:36:06", quote: "She said only three other people have ever turned down David Letterman, and one of them was Cher. And I said, if I do the show, everyone will forever know me as a door person, and I'll never be able to go back to being an artist." },
    ],
  },
  "pauley-perrette": {
    first: "Pauley",
    story:
      "Before she was Abby on NCIS she worked the nightclubs: a waitress at the Palladium, then the bartender with the shaved head at Club USA, where she and Richie Rich made up the Raspberry Smash.",
    timeline: [
      ["1969", "Born 27 March in New Orleans"],
      ["80s", "Waitress at the Palladium, in the Mike Todd Room crowd"],
      ["90s", "Bartender at Club USA, going to auditions on the side"],
      ["2003", "Abby Sciuto on NCIS, until 2018"],
    ],
    liftedUp: [],
    rooms: ["Palladium", "Mike Todd Room", "Club USA"],
    // Lisa's YouTube playlist of these videos, PUBLIC (13 Dec 2026), Voting Everyone.
    playlist: "https://www.youtube.com/playlist?list=PLOQlKMCx1icc",
    // Living people baseline, run 13 Dec 2026: videos found on YouTube, each description read; `at` = the A–Z places it names.
    videos: [
      { id: "8eLejTR9EWw", title: "Pauley says goodbye to Abby on NCIS (CBS Sunday Morning, 2018)" },
      { id: "98b7U6M9ecM", title: "From Pauley to Abby: hairspray, lipstick and tattoos (NCIS season 5 feature)" },
      { id: "mKt7__qkPe0", title: "Pauley plays the Either/Or game (The Late Late Show with James Corden, 2015)" },
    ],
    workVideos: { "NCIS": "8eLejTR9EWw" },
    said: [
      { episode: "s04e08", who: "Richie Rich", time: "00:39:37", quote: "Pauley was a bartender. She had a shaved head, and she was going to science school. And she's like, to make money, I'm going to go to acting auditions. And she ended up being Pauley Perrette." },
      { episode: "s04e07", who: "James St. James", time: "00:30:54", quote: "The Mike Todd Room, that was totally glam. That was Anita Sarko, and Lisa Edelstein was doing the bar, and Pauley Perrette." },
      { episode: "s01e03", who: "Lisa Edelstein", time: "00:23:05", quote: "I knew that Pauley and I knew each other, but I didn't know that I knew Pauley." },
    ],
  },
  "shawn-hausman": {
    story:
      "Eric Goode's high-school friend. Steve Mass gave the pair their start with the basement room at the Mudd Club, then they made Area together, and Shawn went on to design the Standard hotels.",
    timeline: [
      ["Late 70s", "With Eric Goode, turns the Mudd Club basement by the coat check into a room"],
      ["1983", "Area opens, with Eric and Christopher Goode and Darius Azari"],
      ["Later", "Designs the Standard hotels around the world"],
    ],
    liftedUp: [],
    rooms: ["Mudd Club", "Area", "Standard Hotels"],
    said: [
      { episode: "s03e06", who: "Eric Goode", time: "00:07:17", quote: "That was Shawn Hausman, who went on to design all the Standard hotels around the world. My dear high school friend, that I later collaborated with on Area." },
      { episode: "s02e11", who: "Richard Boch", time: "00:17:10", quote: "Steve Mass, the owner of the Mudd Club, gave Eric and Shawn their start, really. The basement really was just a coat check." },
      { episode: "s02e11", who: "Richard Boch", time: "00:17:38", quote: "They did a ceiling, they did a marble effect on the floor, they treated the walls. So it became, in a way, one of their first installations." },
    ],
  },
  "geraldo-rivera": {
    story:
      "The talk-show host who put the club kids on daytime TV. Richie Rich walked off his set when he would only talk about drugs, came back when Geraldo begged, and gave him make-up advice.",
    timeline: [
      ["1943", "Born 4 July in New York"],
      ["1972", "Willowbrook: The Last Great Disgrace, his report on a Staten Island state school, wins a Peabody"],
      ["1987", "Geraldo, his daytime talk show, until 1998"],
      ["90s", "Has the club kids on the show"],
    ],
    liftedUp: [],
    rooms: ["Geraldo"],
    // Lisa's YouTube playlist of these videos, PUBLIC (13 Dec 2026), Voting Everyone.
    playlist: "https://www.youtube.com/playlist?list=PLBrUx4D01zDU",
    // Living people baseline, run 13 Dec 2026: videos found on YouTube, each description read; `at` = the A–Z places it names.
    videos: [
      { id: "xyBrkUV-tFI", title: "Geraldo, the premiere promo, 1 September 1987 (WFSB)" },
      { id: "5F7CrMAwCw4", title: "Willowbrook: The Last Great Disgrace, Geraldo's 1972 report for WABC-TV" },
      { id: "9_4nYMu1lE0", title: "Remembering Willowbrook: Bernard Carabello and Geraldo Rivera, 50 years on (2022)" },
      { id: "YbzJSlCvp0g", title: "Geraldo looks back on Willowbrook (Eyewitness News ABC7NY, 2026)" },
    ],
    workVideos: { "Geraldo": "xyBrkUV-tFI", "Willowbrook: The Last Great Disgrace": "5F7CrMAwCw4" },
    said: [
      { episode: "s04e08", who: "Richie Rich", time: "00:30:55", quote: "All he wanted to talk about was drugs. And I'm like, I don't do drugs. I look at this as a launching pad for fashion and music and fun. And he wouldn't stop, so I walked off. Then Geraldo comes backstage: please come back, I promise I'll respect what you all do. And I'm like, okay. But you need a new makeup artist, honey." },
      { episode: "s04e08", who: "Richie Rich", time: "00:31:31", quote: "I wasn't being shady, I was just being kind. I was giving him fashion advice." },
      { episode: "s04e08", who: "James St. James", time: "00:28:12", quote: "It's so funny, the Joan Rivers and the Phil Donahues and all the Geraldos. Who would have ever thought, 35 years later?" },
    ],
  },
  "jenna-jameson": {
    story:
      "She walked for Heatherette, Richie Rich's label, in the same show as Kim Kardashian. Of all the names Richie dropped at Christmas dinner, she was the only one his straight brothers knew.",
    timeline: [
      ["1974", "Born 9 April in Las Vegas"],
      ["2000s", "Walks for Heatherette"],
      ["2004", "Her memoir, a New York Times bestseller"],
    ],
    liftedUp: [],
    rooms: ["Heatherette", "Polo Jeans"],
    // Living people baseline, run 13 Dec 2026: videos found on YouTube, each description read; `at` = the A–Z places it names.
    videos: [
      { id: "pqIJf9r3m_A", title: "Fashion week: Jenna Jameson and Kim Kardashian at Heatherette's spring 2008 show" },
    ],
    workVideos: { "Heatherette": "pqIJf9r3m_A" },
    said: [
      { episode: "s04e08", who: "Richie Rich", time: "00:51:14", quote: "I have two older brothers. They're straight-laced dudes, wives and kids. They're like, oh, little bro, it's cool what you do. They don't really get it." },
      { episode: "s04e08", who: "Richie Rich", time: "00:51:30", quote: "I mentioned Jenna, and they were not impressed by anybody, but their eyes bulged out of their face." },
      { episode: "s04e08", who: "James St. James", time: "00:51:53", quote: "Straight boys know who Jenna Jameson is." },
    ],
  },
  "britney-spears": {
    story:
      "The pop star from McComb, Mississippi, who went from The All-New Mickey Mouse Club to ...Baby One More Time at 16. On the show she comes up through the people who dressed her: Zaldy made the costumes for her Femme Fatale tour and still remembers walking into rehearsal to hear her alone on the mic, a cappella, and Desi Santiago worked on her tours with him. Mickey Boardman's crowd went to Las Vegas just to see her, and Cat Marnell brings her up too.",
    timeline: [
      ["1981", "Born 2 December in McComb, Mississippi"],
      ["1993", "Joins The All-New Mickey Mouse Club"],
      ["1998", "...Baby One More Time, her first single, at 16"],
      ["2000", "Oops!... I Did It Again"],
      ["2001", "I'm a Slave 4 U at the MTV Video Music Awards"],
      ["2004", "Toxic; it wins her a Grammy the next year"],
      ["2011", "Femme Fatale Tour, costumes by Zaldy"],
      ["2013", "Piece of Me opens in Las Vegas and runs until 2017"],
      ["2021", "Her conservatorship ends after 13 years"],
      ["2023", "Her memoir, The Woman in Me"],
    ],
    liftedUp: [],
    rooms: ["Las Vegas"],
    // Lisa's YouTube playlist of these videos, PUBLIC (13 Dec 2026), Voting Everyone.
    playlist: "https://www.youtube.com/playlist?list=PLF6SprZ0rQnY",
    // Living people baseline, run 13 Dec 2026: videos found on YouTube, each description read; `at` = the A–Z places it names.
    videos: [
      { id: "C-u5WLJ9Yk4", title: "Britney Spears – '...Baby One More Time' (official video, 1998)" },
      { id: "LOZuxwVk7TU", title: "Britney Spears – 'Toxic' (official video, 2004)" },
      { id: "Mzybwwf2HoQ", title: "Britney Spears – 'I'm a Slave 4 U' (official video, 2001)" },
      { id: "hisCgGndBEA", title: "The Femme Fatale Tour costumes (2011)" },
      { id: "_oFs8pjYWRg", title: "The Femme Fatale Tour: dance and choreography (2011)" },
      { id: "KjR0w2IU0w4", title: "The Circus Starring: Britney Spears" },
    ],
    workVideos: { "Britney Spears – '...Baby One More Time'": "C-u5WLJ9Yk4", "Britney Spears – 'Toxic'": "LOZuxwVk7TU", "Britney Spears – 'I'm a Slave 4 U'": "Mzybwwf2HoQ", "Femme Fatale Tour": "hisCgGndBEA" },
    said: [
      { episode: "s04e04", who: "Zaldy", time: "01:00:09", quote: "One day I walked into the rehearsal studio from lunch, and I was like, who's singing? And it was just Britney alone, a cappella on the mic. And I was like, wow, she can really, really sing." },
      { episode: "s04e04", who: "Zaldy", time: "01:01:00", quote: "It was Britney Spears, another person who I absolutely love and treasure." },
      { episode: "s04e02", who: "Mickey Boardman", time: "00:39:37", quote: "My friend was getting married and did his gay bachelor party in Las Vegas. So we went one night to see Britney Spears." },
    ],
  },
  "diana-ross": {
    // Tour dates: Bandsintown artist page + own site/news, 13 Dec 2026. Kept up to date by the weekly tour check (/mnt/project-files/tours/RUNBOOK.md, Lisa 13 Dec 2026).
    tour: {
      who: "Diana",
      name: "Freedom in Motion Tour",
      note: "California in February 2027, then Sydney's Centennial Park in March - more 2027 shows to be announced, her site says.",
      tickets: "https://www.dianaross.com/",
      site: "https://www.dianaross.com/",
      dates: [
        ["2027-02-13", "Highland, CA", "Yaamava' Theater"],
        ["2027-02-14", "Highland, CA", "Yaamava' Theater"],
        ["2027-03-05", "Sydney, Australia", "Centennial Park"],
      ],
    },
    story:
      "The diva the room measured itself against. Michael Schmidt came to New York to see her sing in the rain in Central Park, Lauren Ezersky saw her walk by at Studio 54, and she turned down It's Raining Men.",
    timeline: [
      ["1944", "Born 26 March in Detroit"],
      ["60s", "The Supremes"],
      ["1970", "Goes solo"],
      ["1972", "Lady Sings the Blues, as Billie Holiday: an Oscar nomination"],
      ["1980", "Diana, with Nile Rodgers and Bernard Edwards of Chic: Upside Down, I'm Coming Out"],
      ["1982", "Turns down It's Raining Men, Martha Wash is told"],
      ["1983", "Sings in the rain in Central Park, 21 July, and again the next day"],
      ["2016", "Presidential Medal of Freedom"],
    ],
    liftedUp: [],
    rooms: ["Studio 54", "Central Park", "Sound Factory"],
    // Lisa's YouTube playlist of these videos, PUBLIC (13 Dec 2026), Voting Everyone.
    playlist: "https://www.youtube.com/playlist?list=PLAGvk7j-I2Bg",
    // Living people baseline, run 13 Dec 2026: videos found on YouTube, each description read; `at` = the A–Z places it names.
    videos: [
      { id: "3cK--Ha9fSI", title: "Diana sings 'Endless Love' in Central Park, day one, 21 July 1983", at: ["Central Park"] },
      { id: "go6zCSBVsK8", title: "Diana in Central Park, day two, 22 July 1983: 'Endless Love'", at: ["Central Park"] },
      { id: "lbcnjGIdgK0", title: "'I'm Coming Out', live from Central Park, 1983", at: ["Central Park"] },
      { id: "Po0BbGMSX4g", title: "Diana Ross – 'Upside Down' (official video), from Diana" },
      { id: "wbSg2f7wIjQ", title: "Lady Sings the Blues (1972), trailer (Paramount)" },
      { id: "xo_sJ5GdqYA", title: "Diana Ross at Studio 54", at: ["Studio 54"] },
    ],
    workVideos: { "Central Park": "3cK--Ha9fSI", "Diana Ross – Diana": "Po0BbGMSX4g", "Lady Sings the Blues": "wbSg2f7wIjQ" },
    said: [
      { episode: "s02e06", who: "Michael Schmidt", time: "00:06:02", quote: "I went to New York in July of 83 to see Diana Ross in Central Park. And it was the greatest thing I've ever seen. It actually is the reason I do what I do today." },
      { episode: "s04e06", who: "Lauren Ezersky", time: "00:13:33", quote: "I would walk around and be, oh my God, there's Diana Ross. There was Princess Grace, there was Gregory Peck, just walking around." },
      { episode: "s03e02", who: "Martha Wash", time: "00:17:35", quote: "He said that Barbra Streisand turned it down, Donna Summer turned it down, Diana Ross turned it down, Cher turned it down." },
      { episode: "s01e01", who: "Randy Barbato", time: "00:06:32", quote: "I remember that so clearly, because it was like Diana Ross entered the room." },
    ],
  },
  // Living people batch 7 (daily run, 26 Nov 2026). Left out: the acid trip at the Burgess Meredith party, Leo's "pretend you
  // don't know me" story, James's knees joke to Leo, Jenny's dating gossip, and Connie's word for herself in Meisel's message.
  "lady-gaga": {
    // "Gaga's story" - nobody calls her Lady (run 14 Dec 2026).
    first: "Gaga",
    story:
      "The pop star the club kids' look ended up on. Michael Schmidt made her bubble dress in fifteen minutes on a LaChapelle shoot, Zaldy and Desi Santiago dressed her tours, and James sees the club kid aesthetic in ballroom after ten years of her.",
    timeline: [
      ["1986", "Born 28 March in New York"],
      ["2008", "The Fame"],
      ["2009", "Rolling Stone cover in Michael Schmidt's bubbles, shot by David LaChapelle"],
      ["2009", "The Monster Ball Tour, costumes by Zaldy"],
      ["2019", "Oscar for Shallow"],
    ],
    liftedUp: [],
    rooms: ["Paper", "Rolling Stone", "The Monster Ball Tour"],
    // Living people baseline, run 14 Dec 2026: videos found on YouTube, each description read; `at` = the A–Z places it names.
    // Lisa's YouTube playlist of these videos, PUBLIC (14 Dec 2026), Voting Everyone.
    playlist: "https://www.youtube.com/playlist?list=PLJZyCNcol1NE",
    videos: [
      { id: "bESGLojNYSo", title: "'Poker Face' (official video), from The Fame" },
      { id: "2Abk1jAONjw", title: "'Just Dance' (official video), her first single" },
      { id: "nSbzyEJ8X9E", title: "A Star Is Born (2018), official trailer (Warner Bros.)" },
      { id: "JPJjwHAIny4", title: "'Shallow' with Bradley Cooper, live at the Oscars, 2019", at: ["Academy Awards"] },
      { id: "G2lysk2YXXM", title: "'Shallow' wins Best Original Song at the 91st Oscars", at: ["Academy Awards"] },
    ],
    workVideos: { "Lady Gaga – The Fame": "bESGLojNYSo", "A Star Is Born": "nSbzyEJ8X9E" },
    said: [
      { episode: "s02e06", who: "Michael Schmidt", time: "00:43:19", quote: "So I said, okay, give me 15 minutes. I ran around the studio and found these little plastic bubbles, drilled them out, sewed them together, and then scotch taped them to her body. And that became the Rolling Stone cover." },
      { episode: "s04e02", who: "Mickey Boardman", time: "00:22:35", quote: "When we did Lady Gaga for the cover, Justin, our editor-in-chief, interviewed her, and he's like the biggest Lady Gaga stan ever. That's why he wrote it, not because he has a master's in journalism." },
      { episode: "s06e09", who: "Desi Santiago", time: "00:04:52", quote: "All the pop star tours, like Gaga, Britney, Michael, I was there for as well." },
      { episode: "s01e08", who: "James St. James", time: "00:50:39", quote: "After ten years of Lady Gaga and Nicki Minaj and Katy Perry and Moschino, the club kid aesthetic is a part of the ballroom scene now. Maybe we were ahead of our times." },
    ],
  },
  "bob-colacello": {
    story:
      "Andy Warhol's right hand at the later Factory and the editor of Interview. Sylvia Miles introduced him to Michael Musto, and his book Holy Terror tells its own version of how everybody met.",
    timeline: [
      ["1947", "Born in Brooklyn"],
      ["1971", "Edits Interview, until 1983"],
      ["70s", "Sent to the Gilded Grape for the Ladies and Gentlemen sitters"],
      ["1990", "Holy Terror: Andy Warhol Close Up"],
      ["Later", "Writes for Vanity Fair"],
    ],
    liftedUp: [],
    rooms: ["The Factory", "Interview magazine", "Gilded Grape"],
    // Living people baseline, run 14 Dec 2026: videos found on YouTube, each description read; `at` = the A–Z places it names.
    // Lisa's YouTube playlist of these videos, PUBLIC (14 Dec 2026), Voting Everyone.
    playlist: "https://www.youtube.com/playlist?list=PLISqwk_bfUvA",
    videos: [
      { id: "42Lw1qcZb8A", title: "Bob on Holy Terror: Andy Warhol Close Up, at the Aspen Institute" },
      { id: "htjFmtkXwBg", title: "'It Just Happened': a guided tour of his photographs at Ivorypress" },
      { id: "7fIx1R0mVtw", title: "Bob, ex-editor of Interview, on the show 'Warhol from A to B'" },
      { id: "Rb9rau_QB4U", title: "Bob sells the portrait Andy Warhol painted of him, at Sotheby's (Vanity Fair)" },
    ],
    workVideos: { "Holy Terror": "42Lw1qcZb8A" },
    said: [
      { episode: "s01e02", who: "Michael Musto", time: "00:09:07", quote: "Nobody worked a room like Sylvia, and she knew everyone, and she introduced me to Bob Colacello." },
      { episode: "s05e06", who: "Christopher Makos", time: "00:14:56", quote: "I'm not questioning Bob's story, but there's a lot of stories that we all have. And that was his story." },
      { episode: "s04e05", who: "Dustin Pittman", time: "00:47:49", quote: "It was more of a business thing. Andy was doing portraits, and Bob Colacello was trying to sell to the celebrities." },
      { episode: "s02e10", who: "James St. James", time: "00:25:27", quote: "The Gilded Grape famously is where Andy Warhol sent Bob Colacello to get the trans women for his Ladies and Gentlemen series." },
    ],
  },
  "steven-meisel": {
    story:
      "The fashion photographer who kept finding the club kids. Limelight's first cool party was for him and Teri Toye, he gave Zaldy his first modelling job, and he spotted Jenny Talia in the Gaultier show and Connie Fleming at Pat Field's ball.",
    timeline: [
      ["1954", "Born 5 June in New York"],
      ["80s", "Limelight's first big cool party, for him and Teri Toye"],
      ["80s", "Shoots Zaldy's first modelling job, for Interview"],
      ["1988", "Starts his run of Italian Vogue covers"],
      ["1992", "Madonna's Sex"],
      ["90s", "Calvin Klein campaign with Jenny Talia"],
    ],
    liftedUp: ["Zaldy", "Jenny Talia", "Connie Fleming"],
    rooms: ["Limelight", "Interview magazine", "Italian Vogue", "Details"],
    // Living people baseline, run 14 Dec 2026: videos found on YouTube, each description read; `at` = the A–Z places it names.
    // Lisa's YouTube playlist of these videos, PUBLIC (14 Dec 2026), Voting Everyone.
    playlist: "https://www.youtube.com/playlist?list=PLf1PzCyn_Xrg",
    videos: [
      { id: "5EYke1_acN4", title: "Steven Meisel and Prada: The Image Makers (Fashion Industry Broadcast)" },
      { id: "q9tR3Gu4Ons", title: "His exhibition in Milan, 1994, on MTV's The Pulse", at: ["Milan"] },
    ],
    said: [
      { episode: "s01e02", who: "Michael Musto", time: "01:01:39", quote: "One of the first big kind of cool parties they had was something for Teri Toye and Steven Meisel." },
      { episode: "s04e04", who: "Zaldy", time: "00:37:47", quote: "They pushed me towards my first modeling job, which was with Steven Meisel for Interview Magazine. Not a bad way to start." },
      { episode: "s02e07", who: "Jenny Talia", time: "00:20:49", quote: "So basically, what happened was Steven Meisel saw me in the Gaultier show." },
      { episode: "s05e04", who: "Nick Egan", time: "00:58:02", quote: "Details had Steven Meisel take some photos for them. And Italian Vogue was a very big influence on everyone. Those really beautifully shot, but austere shots." },
    ],
  },
  "billy-idol": {
    // Tour dates: billyidol.net + Bandsintown, 13 Dec 2026; checked again 17 Dec 2026 on billyidol.net (8 new European dates; Germany
    // in ms-aktuell.de 10 Dec, Istanbul in Türkiye Today). Sweden Rock runs 9-12 June, his day is not out yet. Kept up to date by the
    // weekly tour check (/mnt/project-files/tours/RUNBOOK.md, Lisa 13 Dec 2026).
    tour: {
      who: "Billy",
      name: "Australia and Europe 2027",
      note: "Melbourne, Brisbane and Sydney in March and April 2027, then a summer in Europe: the Baltics, Sweden Rock, Germany, Norway, Italy, Croatia, Bulgaria, Greece and his first show in Istanbul.",
      tickets: "https://billyidol.net/",
      site: "https://billyidol.net/",
      dates: [
        ["2027-03-26", "Melbourne, Australia", "Crown LIVE"],
        ["2027-03-27", "Melbourne, Australia", "Crown LIVE"],
        ["2027-03-30", "Melbourne, Australia", "Crown LIVE"],
        ["2027-04-01", "Melbourne, Australia", "Crown LIVE"],
        ["2027-04-03", "Melbourne, Australia", "Crown LIVE"],
        ["2027-04-06", "Brisbane, Australia", "Riverstage Brisbane"],
        ["2027-04-08", "Sydney, Australia", "Hordern Pavilion"],
        ["2027-04-10", "Pokolbin, Australia", "Roche Estate"],
        ["2027-04-11", "Berry, Australia", "Berry Showgrounds"],
        ["2027-06-08", "Tartu, Estonia", "Tartu Song Festival Grounds"],
        ["2027-06-09", "Vilnius, Lithuania", "Kalnų Park"],
        ["2027-06-09", "Sölvesborg, Sweden", "Sweden Rock Festival (9-12 June, day to be announced)"],
        ["2027-06-15", "Hannover, Germany", "Gilde Parkbühne"],
        ["2027-06-17", "Oslo, Norway", "OverOslo"],
        ["2027-06-22", "Mönchengladbach, Germany", "Sparkassenpark"],
        ["2027-06-24", "Nuremberg, Germany", "Stadionpark"],
        ["2027-06-27", "Lido di Camaiore, Italy", "La Prima Estate 2027"],
        ["2027-06-29", "Pordenone, Italy", "Pordenone Blues Festival 2027"],
        ["2027-07-02", "Pula, Croatia", "Pula Arena"],
        ["2027-07-04", "Sofia, Bulgaria", "Release Sofia Festival 2027"],
        ["2027-07-06", "Markopoulo Mesogeas, Greece", "Release Athens Festival 2027"],
        ["2027-07-09", "Istanbul, Turkey", "Parkorman"],
      ],
    },
    story:
      "The punk from London who moved to New York and held court upstairs in the Limelight library. Musto, James and Christina Visca all remember finding him there.",
    timeline: [
      ["1955", "Born 30 November in Stanmore, Middlesex"],
      ["1976", "Generation X"],
      ["1981", "Moves to New York"],
      ["1982", "White Wedding"],
      ["1983", "Rebel Yell"],
      ["80s", "A regular in the Limelight library"],
    ],
    liftedUp: [],
    rooms: ["Limelight"],
    // Living people baseline, run 14 Dec 2026: videos found on YouTube, each description read; `at` = the A–Z places it names.
    // Lisa's YouTube playlist of these videos, PUBLIC (14 Dec 2026), Voting Everyone.
    playlist: "https://www.youtube.com/playlist?list=PLLehIfWcMEvA",
    videos: [
      { id: "AAZQaYKZMTI", title: "'White Wedding' (official video, directed by David Mallet)" },
      { id: "VdphvuyaV_I", title: "'Rebel Yell' (official video)" },
      { id: "FG1NrQYXjLU", title: "'Dancing with Myself' (official video, directed by Tobe Hooper)" },
      { id: "poc4TgOmpPM", title: "Generation X, 'Your Generation', 1977" },
    ],
    workVideos: { "Billy Idol – 'White Wedding'": "AAZQaYKZMTI", "Billy Idol – Rebel Yell": "VdphvuyaV_I" },
    said: [
      { episode: "s01e02", who: "James St. James", time: "01:01:51", quote: "You could always find a Billy Idol and Perri Lister or somebody in that library." },
      { episode: "s06e02", who: "Christina Visca", time: "00:13:31", quote: "Up in the library, it was just VIP galore. Actors and singers. Billy Idol was there, Michael Douglas was there, everybody was there." },
      { episode: "s01e04", who: "James St. James", time: "00:29:01", quote: "I always remember Billy Idol being there. I remember meeting Drew Barrymore as a ten-year-old, she was up there." },
    ],
  },
  "idalis-deleo-n": {
    first: "Idalis",
    story:
      "The Palladium bartender who taught Lisa Edelstein how to make her hair bigger, then became the first girl hired for Seduction and passed the audition on to her best friend, Michelle Visage.",
    timeline: [
      ["80s", "Bartender at the Palladium"],
      ["1988", "The first girl hired for Seduction; tells Michelle Visage about the audition"],
      ["90s", "VJ on MTV"],
    ],
    liftedUp: ["Michelle Visage", "Lisa Edelstein"],
    rooms: ["Palladium", "Seduction", "MTV"],
    // Living people baseline, run 14 Dec 2026: videos found on YouTube, each description read; `at` = the A–Z places it names.
    // Lisa's YouTube playlist of these videos, PUBLIC (14 Dec 2026), Voting Everyone.
    playlist: "https://www.youtube.com/playlist?list=PLF5bgabHas_o",
    videos: [
      { id: "COKtraspl0k", title: "Seduction, 'Two to Make It Right' (the video, by Stu Sleppin and Bob Teeman)" },
      { id: "J7d-aOSiXxg", title: "Seduction, '(You're My One and Only) True Love', 1989" },
      { id: "CqRseZJe02o", title: "Idalis hosts MTV's Top 20 Video Countdown, 15 October 1994" },
      { id: "o_jFNdQH-aU", title: "Living Single, trailer (Hulu)" },
      { id: "ilDM0AKuc6I", title: "Idalis DeLeón, acting reel 2018 (her own channel)" },
    ],
    workVideos: { "Seduction": "COKtraspl0k", "MTV": "CqRseZJe02o", "Living Single": "o_jFNdQH-aU" },
    said: [
      { episode: "s01e03", who: "Lisa Edelstein", time: "00:23:18", quote: "I loved Idalis because we had the perfect girl conversation in the mid 80s: she taught me how to make my hair bigger." },
      { episode: "s02e01", who: "Michelle Visage", time: "00:42:02", quote: "Idalis was the only one that had been hired. And she was my best friend. And she told me about it." },
      { episode: "s02e01", who: "James St. James", time: "00:42:34", quote: "She and Lisa really sort of mentored Lisa E when she was a bartender at the Palladium. She's such a beautiful, beautiful girl." },
    ],
  },
  "norma-kamali": {
    story:
      "The designer everyone downtown wanted. Lauren Ezersky wore her swimsuits and cover-ups, she shopped at Susanne Bartsch's store, and James wore her gown to the opening of the Palladium.",
    timeline: [
      ["1945", "Born 27 June in New York"],
      ["Late 60s", "Opens her first shop"],
      ["1973", "The sleeping bag coat"],
      ["1976", "Farrah Fawcett's red swimsuit"],
      ["1985", "James wears her gown to the Palladium opening"],
    ],
    liftedUp: [],
    rooms: ["Susanne Bartsch's store", "Palladium"],
    // Living people baseline, run 14 Dec 2026: videos found on YouTube, each description read; `at` = the A–Z places it names.
    // Lisa's YouTube playlist of these videos, PUBLIC (14 Dec 2026), Voting Everyone.
    playlist: "https://www.youtube.com/playlist?list=PLDmmC6wKa3ok",
    videos: [
      { id: "Juc3HIhF81s", title: "Norma Kamali: The Interview (1985), from her own archive" },
      { id: "STQjemRl5Y4", title: "All about the sleeping bag coat, in her own words" },
      { id: "4kbkpy6p01A", title: "Norma Kamali talks fashion and second acts (Forbes)" },
      { id: "sWrlCE5R_UA", title: "Norma on Nile Rodgers and 50 years in fashion (SHOWstudio Fashion Radio)" },
    ],
    said: [
      { episode: "s04e06", who: "Lauren Ezersky", time: "00:15:09", quote: "The biggest at that time was Kamali. She did that big coat, which I never had. But I would wear her swimsuits and cover-ups, and that was like my outfit." },
      { episode: "s04e06", who: "Lauren Ezersky", time: "00:15:36", quote: "The hot one, I'm telling you, was Norma Kamali. That was it." },
      { episode: "s02e03", who: "Susanne Bartsch", time: "00:21:24", quote: "Norma Kamali would come there and shop." },
      { episode: "s06e07", who: "James St. James", time: "00:05:23", quote: "All the Pyramid people. Me in my Norma Kamali gown, high heels." },
    ],
  },
  "leonardo-dicaprio": {
    first: "Leo",
    story:
      "A teenage actor in the Tunnel days, when he was in New York making The Basketball Diaries. Richie Rich looked after him at the clubs and, years later, got a call that he wanted to come to Richie's party.",
    timeline: [
      ["1974", "Born 11 November in Los Angeles"],
      ["1994", "In New York shooting The Basketball Diaries; at the Tunnel"],
      ["1997", "Titanic"],
      ["2016", "Oscar for The Revenant"],
    ],
    liftedUp: [],
    rooms: ["Tunnel", "Club USA"],
    // Living people baseline, run 14 Dec 2026: videos found on YouTube, each description read; `at` = the A–Z places it names.
    // Lisa's YouTube playlist of these videos, PUBLIC (14 Dec 2026), Voting Everyone.
    playlist: "https://www.youtube.com/playlist?list=PLfpKZnqvlB_g",
    videos: [
      { id: "CHekzSiZjrY", title: "Titanic, trailer (20th Century Studios)" },
      { id: "LoebZZ8K5N0", title: "The Revenant, official trailer (20th Century Studios)" },
      { id: "xpyrefzvTpI", title: "Leo wins Best Actor for The Revenant, 88th Oscars, 2016", at: ["Academy Awards"] },
    ],
    workVideos: { "Titanic": "CHekzSiZjrY", "The Revenant": "LoebZZ8K5N0" },
    said: [
      { episode: "s04e08", who: "Richie Rich", time: "00:42:51", quote: "Tunnel on Fridays was great at that point, because that's when Leonardo DiCaprio and Marky Mark and Juliette Lewis were doing a movie, The Basketball Diaries. We were taking care of that." },
      { episode: "s04e08", who: "Richie Rich", time: "00:44:12", quote: "Leonardo DiCaprio wants to come to your party tonight with Tobey Maguire. And I thought it was a crank call. Click. And then they called back: no, this is really real." },
      { episode: "s02e07", who: "Jenny Talia", time: "00:16:31", quote: "I kind of went a little bit later, like Leonardo DiCaprio." },
    ],
  },
  "richard-hell": {
    story:
      "The punk who gave the world safety pins. He played Eric in Susan Seidelman's Smithereens, and she found that the punk rock heartbreaker was also serious about the work and a real film buff.",
    timeline: [
      ["1949", "Born Richard Meyers, 2 October, in Lexington, Kentucky"],
      ["1973", "Starts Television with Tom Verlaine"],
      ["1977", "Blank Generation, with the Voidoids"],
      ["1977", "One of the first punks through the door of Manic Panic"],
      ["1982", "Smithereens"],
    ],
    liftedUp: [],
    rooms: ["CBGB", "Manic Panic", "Cinemabilia"],
    // Living people baseline, run 14 Dec 2026: videos found on YouTube, each description read; `at` = the A–Z places it names.
    // Lisa's YouTube playlist of these videos, PUBLIC (14 Dec 2026), Voting Everyone.
    playlist: "https://www.youtube.com/playlist?list=PLcd1SF7ZzJf4",
    videos: [
      { id: "v9FkQLjOSZ8", title: "Richard Hell & the Voidoids, 'Blank Generation' (2017 remaster)" },
      { id: "0_3pHFjnajY", title: "Richard Hell and the Voidoids at CBGB, 4 and 5 May 1977, the Punk Magazine benefit", at: ["CBGB", "Punk Magazine"] },
      { id: "foPtweycZE4", title: "Smithereens (1982), trailer" },
    ],
    workVideos: { "Richard Hell and the Voidoids – Blank Generation": "v9FkQLjOSZ8", "Smithereens": "foPtweycZE4", "CBGB": "0_3pHFjnajY" },
    said: [
      { episode: "s04e09", who: "Susan Seidelman", time: "00:10:51", quote: "He knows it and he plays on that. I was really nervous he wouldn't show up. When you're making this kind of movie with such a limited budget, you have to make sure everyone shows up." },
      { episode: "s04e09", who: "Susan Seidelman", time: "00:11:21", quote: "I was also surprised to find that he was a real cinephile. He had worked at Cinemabilia. It was the best film bookstore." },
      { episode: "s06e03", who: "Chi Chi Valenti", time: "00:20:14", quote: "We gave them Richard Hell and safety pins, and they gave us corsets, basically. So thank you." },
    ],
  },
  "patti-smith": {
    // Tour dates: Bandsintown + own site/news, 13 Dec 2026; checked again 17 Dec 2026 (Songkick + news): Live at Chelsea London
    // 13 June, Roskilde (Patti Smith Quartet, 26 June-3 July, day not out yet), Open'er 1 July (ebilet.pl); Stockholm = the opening
    // night of Gasometer; checked again 24 Dec 2026: Azkena Rock is her Friday 18 June (gasteizhoy.com day programme, JamBase), Pohoda
    // (Trenčín, 7-10 July) now on the festival line-up (GoOut, Songkick, JamBase), day not out yet. Not added (one source only):
    // Lincoln Center 24 Jan. Kept up to date by the weekly tour check (/mnt/project-files/tours/RUNBOOK.md, Lisa 13 Dec 2026).
    tour: {
      who: "Patti",
      name: "Live 2027",
      note: "Correspondence with Soundwalk Collective in Bristol and London in February 2027, the opening night of Stockholm's Gasometer in March, then concerts and summer festivals in Europe with her quartet.",
      tickets: "https://www.pattismith.net/",
      site: "https://www.pattismith.net/",
      dates: [
        ["2027-02-02", "Bristol, UK", "Bristol Beacon"],
        ["2027-02-04", "London, UK", "Royal Festival Hall"],
        ["2027-03-17", "Stockholm, Sweden", "Gasometer"],
        ["2027-06-11", "Dublin, Ireland", "IMMA"],
        ["2027-06-13", "London, UK", "Royal Hospital Chelsea (Live at Chelsea)"],
        ["2027-06-18", "Gasteiz / Vitoria, Spain", "Azkena Rock Festival, Recinto Mendizabala"],
        ["2027-06-26", "Roskilde, Denmark", "Roskilde Festival (26 June-3 July, day to be announced)"],
        ["2027-07-01", "Gdynia, Poland", "Open'er Festival 2027"],
        ["2027-07-06", "Berlin, Germany", "Zitadelle Spandau"],
        ["2027-07-07", "Trenčín, Slovakia", "Pohoda Festival (7-10 July, day to be announced)"],
      ],
    },
    story:
      "The poet of CBGB. She was on stage in Jackie Curtis's Femme Fatale with Jayne County, everybody downtown loved her, and Brad Gooch remembers her and Robert Mapplethorpe as two young artists who understood about making it.",
    timeline: [
      ["1946", "Born 30 December in Chicago"],
      ["1970", "On stage with Jayne County in Jackie Curtis's Femme Fatale"],
      ["1975", "Horses"],
      ["1978", "Because the Night"],
      ["2010", "Just Kids wins the National Book Award"],
    ],
    liftedUp: [],
    rooms: ["CBGB", "Max's Kansas City", "La MaMa"],
    // Living people baseline, run 14 Dec 2026: videos found on YouTube, each description read; `at` = the A–Z places it names.
    // Lisa's YouTube playlist of these videos, PUBLIC (14 Dec 2026), Voting Everyone.
    playlist: "https://www.youtube.com/playlist?list=PLfFIKOH0WlU0",
    videos: [
      { id: "bXXQNtsBXYU", title: "'Gloria: In Excelsis Deo', the opening song of Horses" },
      { id: "c_BcivBprM0", title: "Patti Smith Group, 'Because the Night' (official audio)" },
      { id: "UXdGeWQGEKM", title: "Patti Smith live at CBGB's closing night, 15 October 2006", at: ["CBGB"] },
      { id: "2n6Ncrv9Kyg", title: "'Because the Night' at her Rock & Roll Hall of Fame induction, 2007" },
      { id: "lN96f4SwJyk", title: "Patti Smith: Tiny Desk Concert (NPR Music), 2026" },
    ],
    workVideos: { "Patti Smith – Horses": "bXXQNtsBXYU", "Patti Smith – 'Because the Night'": "c_BcivBprM0", "CBGB": "UXdGeWQGEKM" },
    said: [
      { episode: "s02e02", who: "Jayne County", time: "00:22:48", quote: "And Patti Smith was in the play as well. She played a mafia member." },
      { episode: "s04e10", who: "Ann Magnuson", time: "00:33:24", quote: "There were so many different little cliques and scenes, but everybody loved Devo, Patti Smith, the Ramones." },
      { episode: "s05e05", who: "Brad Gooch", time: "00:20:58", quote: "Patti and Robert were young, and Keith was young, and they understood about making it and all of that." },
      { episode: "s05e05", who: "Fenton Bailey", time: "00:18:55", quote: "Patti Smith, for example, did not like the film at all. What we saw in him was this clarity, this focus and this ambition." },
    ],
  },
  "cindy-adams": {
    story:
      "The New York Post gossip columnist who still writes every day. The PR men knew exactly what she wanted: Michelangelo Signorile says you gave Cindy her schmaltz.",
    timeline: [
      ["1930", "Born 24 April in New York"],
      ["1979", "Starts her column in the New York Post"],
      ["80s", "The publicists write their items in her style"],
      ["Today", "Still writes every day"],
    ],
    liftedUp: [],
    rooms: ["New York Post"],
    // Living people baseline, run 14 Dec 2026: videos found on YouTube, each description read; `at` = the A–Z places it names.
    // Lisa's YouTube playlist of these videos, PUBLIC (14 Dec 2026), Voting Everyone.
    playlist: "https://www.youtube.com/playlist?list=PLHHLltH6cxz8",
    videos: [
      { id: "R-HFchjHp3U", title: "Gossip queen Cindy Adams, with Mo Rocca (CBS Sunday Morning)" },
      { id: "WfF-FkD1xwk", title: "Cindy Adams: New York's gossip queen, at home on Park Avenue (Spectrum News)" },
      { id: "nZyyp0KpvVk", title: "Cindy Adams' Life in Parties (W Magazine)" },
    ],
    workVideos: { "New York Post": "WfF-FkD1xwk" },
    said: [
      { episode: "s02e08", who: "Michelangelo Signorile", time: "00:16:33", quote: "You had to give Cindy Adams all of her kind of Cindy Adams schmaltz, very trashy and flashy kind of stuff. So we always knew who wanted what." },
      { episode: "s02e08", who: "James St. James", time: "00:12:52", quote: "So if Page Six doesn't take it, then you send it to Suzy. If Suzy doesn't take it, it goes to Cindy Adams." },
      { episode: "s06e08", who: "William Norwich", time: "00:59:13", quote: "I wrote every day and Liz Smith wrote every day. And even now, Cindy Adams writes every day." },
    ],
  },
  // Batch 8 (daily run 27 Nov 2026): Nick Cave to Ian Schrager, strictly by mentions.
  "nick-cave": {
    story:
      "The artist of the Soundsuits, not the singer. In Kansas City he was Michael Schmidt's teenage friend 'Nikki', the first person who showed Michael that art is a way of life.",
    timeline: [
      ["1959", "Born in Fulton, Missouri"],
      ["Mid 70s", "Teenage friends with Michael Schmidt in Kansas City, sewing clothes"],
      ["1982", "Graduates from the Kansas City Art Institute"],
      ["1992", "Makes his first Soundsuit, after the Rodney King beating"],
      ["2023", "Forothermore, his retrospective, at the Guggenheim in New York"],
    ],
    liftedUp: [],
    rooms: ["Kansas City Art Institute"],
    // Living people baseline, run 15 Dec 2026: videos found on YouTube, each description read; `at` = the A–Z places it names.
    // Lisa's YouTube playlist of these videos, PUBLIC (15 Dec 2026), Voting Everyone.
    playlist: "https://www.youtube.com/playlist?list=PLXFf5reoXM20",
    videos: [
      { id: "uDUa1K7fJGk", title: "Nick on his first Soundsuit, made in 1992 (Smithsonian American Art Museum)" },
      { id: "OZnv-2WWnEo", title: "HEARD•NY: thirty Soundsuit horses in Grand Central, 2013 (Blouin Artinfo)", at: ["Grand Central"] },
      { id: "EAw4bemr0NQ", title: "Nick Cave: Forothermore, his retrospective at the Guggenheim (Guggenheim Museum)" },
      { id: "XVsj9n_ROhM", title: "His Soundsuit mosaics in the Times Square subway, 2022 (CBS New York)", at: ["Times Square"] },
      { id: "Hi5vRJWFxkE", title: "Nick Cave in 'Chicago', Art in the Twenty-First Century, season 8 (Art21)" },
      { id: "_PDOpOHkDk8", title: "A live Soundsuit performance at Jack Shainman's The School, 2014 (Vogue)" },
    ],
    workVideos: { "Soundsuits": "uDUa1K7fJGk", "HEARD•NY": "OZnv-2WWnEo", "Nick Cave: Forothermore": "EAw4bemr0NQ", "Each One, Every One, Equal All": "XVsj9n_ROhM" },
    said: [
      { episode: "s02e06", who: "James St. James", time: "00:11:48", quote: "This isn't the singer Nick Cave, this is the artist Nick Cave. Google Nick Cave artist Soundsuits, because he creates these looks that I always say are Bigfoot meets Leigh Bowery." },
      { episode: "s02e06", who: "Michael Schmidt", time: "00:13:11", quote: "I never really understood prior to being with Nikki that art was a way of life. It wasn't just something you made that hung on a wall, or was a sculpture, or was worn." },
      { episode: "s02e06", who: "Michael Schmidt", time: "00:13:35", quote: "He was very much an influencer on my way of thinking about how anything could be art, anything could be fashion, as long as you brought a distinctive eye." },
    ],
  },
  "kate-moss": {
    story:
      "The new face from Croydon. Zaldy did an early i-D shoot with her when she was 16, and Jenny Talia woke up to find herself on a full page of Vogue, next to Kate in a Calvin Klein campaign.",
    timeline: [
      ["1974", "Born 16 January in Croydon, south London"],
      ["1988", "Spotted at JFK airport by Sarah Doukas of Storm"],
      ["1990", "On the cover of The Face, shot by Corinne Day"],
      ["Early 90s", "An early i-D shoot with Zaldy"],
      ["1992", "The face of Calvin Klein"],
    ],
    liftedUp: [],
    rooms: ["i-D", "The Face", "Vogue", "Calvin Klein"],
    // Living people baseline, run 15 Dec 2026: videos found on YouTube, each description read; `at` = the A–Z places it names.
    // Lisa's YouTube playlist of these videos, PUBLIC (15 Dec 2026), Voting Everyone.
    playlist: "https://www.youtube.com/playlist?list=PLRm6KMHh_3aM",
    videos: [
      { id: "iR7l__Florc", title: "Primal Scream and Kate Moss, 'Some Velvet Morning' (official video)" },
      { id: "pspJAkTq3sk", title: "Kate talks to Nick Knight about Corinne Day and The Face cover, 1990 (SHOWstudio)" },
      { id: "6N4QY6qhc3s", title: "Kate looks back at 20 of her looks, from 1991 on (Vogue, Life in Looks)" },
      { id: "xdYTeJhhpOg", title: "Kate Moss for Topshop: getting the first collection ready, 2007" },
    ],
    workVideos: { "Primal Scream – 'Some Velvet Morning'": "iR7l__Florc", "The Face": "pspJAkTq3sk", "Kate Moss for Topshop": "xdYTeJhhpOg" },
    said: [
      { episode: "s04e04", who: "Zaldy", time: "00:46:17", quote: "An early i-D shoot with Kate Moss, you know, like weird, weird thing. The new face, Kate Moss, doing doubles." },
      { episode: "s02e07", who: "Jenny Talia", time: "00:21:18", quote: "This was the one before, where it was me. It was full page, single. Me, Kate Moss, and two guys. I don't remember who the guys were." },
      { episode: "s02e07", who: "Jenny Talia", time: "00:21:42", quote: "Someone said, have you seen Vogue? And I said, no. And they said, you're on a full page in Vogue. Like next to Kate, with Kate Moss on the second page." },
    ],
  },
  "tracey-africa": {
    story:
      "The Black trans model on the Clairol box in the 70s, from the House of Africa. When Connie Fleming was starting out, the girls before her were only talked about in hushed tones, and Tracey was one of them.",
    timeline: [
      ["1952", "Born in Newark, New Jersey"],
      ["1975", "Her face is on the Clairol Born Beautiful hair colour box"],
      ["Late 70s", "Moves to Paris, gets an agent and models there"],
      ["2015", "Tells her own story to New York magazine"],
      ["2016", "Clairol brings her back for a new campaign"],
    ],
    liftedUp: [],
    rooms: ["House of Africa", "Clairol", "Paris"],
    // Living people baseline, run 15 Dec 2026: videos found on YouTube, each description read; `at` = the A–Z places it names.
    // Lisa's YouTube playlist of these videos, PUBLIC (15 Dec 2026), Voting Everyone.
    playlist: "https://www.youtube.com/playlist?list=PLN6KC84cW9ZU",
    videos: [
      { id: "e267baYqc0k", title: "Tracey Norman with Carol Jenkins on her career and her return as the face of Clairol (CUNY TV, Black America)" },
      { id: "eA8LBWs9w9w", title: "Real Color Stories with Tracey Norman, for Clairol Nice 'n Easy" },
      { id: "lHBsh4ZjrGk", title: "The ballroom honours Tracey Africa Norman at the Heritage Ball, 2016" },
    ],
    workVideos: { "Clairol": "eA8LBWs9w9w", "House of Africa": "lHBsh4ZjrGk" },
    said: [
      { episode: "s02e05", who: "James St. James", time: "00:26:40", quote: "Back in the 70s, Tracey Africa, a trans woman, was on a bottle of Clairol hair dye that women all over the country bought, but nobody knew that this was a trans woman except for in the community." },
      { episode: "s02e05", who: "Connie Fleming", time: "00:26:25", quote: "Very secretive and in very hushed tones. So I think I saw Tracey once, and I think DeAndre introduced me to her." },
      { episode: "s02e05", who: "Connie Fleming", time: "00:27:22", quote: "She went to Paris, got an agent there, started to model, and she was a fit model for Givenchy. And she came back, built her book there." },
    ],
  },
  "elizabeth-saltzman": {
    story:
      "Fashion editor and stylist, part of the Details crew in the 80s. She organised the night the Downtown crowd went on Oprah, and gave the answer the audience still remembers.",
    timeline: [
      ["80s", "Out every night with the Details crew"],
      ["Late 80s", "Organises the Downtown night people's visit to the Oprah show"],
      ["90s", "Fashion director at Vanity Fair"],
      ["2000s", "Stylist to Gwyneth Paltrow and others"],
    ],
    liftedUp: [],
    rooms: ["Details", "Vanity Fair", "The Oprah Winfrey Show"],
    // Living people baseline, run 15 Dec 2026: videos found on YouTube, each description read; `at` = the A–Z places it names.
    // Lisa's YouTube playlist of these videos, PUBLIC (15 Dec 2026), Voting Everyone.
    playlist: "https://www.youtube.com/playlist?list=PLL8FctwSnxVo",
    videos: [
      { id: "bOYGfjARZeM", title: "Saoirse Ronan and her stylist Elizabeth Saltzman (The Hollywood Reporter)" },
      { id: "wM_XV1Bm2ow", title: "Elizabeth Saltzman on Norma Kamali's podcast, 2025" },
      { id: "xcv3XsgeHwo", title: "Elizabeth Saltzman's travel secrets, with Tanya Rose (Travel Secrets podcast)" },
    ],
    said: [
      { episode: "s06e07", who: "Sally Randall", time: "00:21:38", quote: "Elizabeth Saltzman. Elizabeth Saltzman was the one who organized everything." },
      { episode: "s06e07", who: "Sally Randall", time: "00:23:30", quote: "I don't remember what the first part of it was, but the last part of it was that we'd read magazine articles, look for pictures of ourselves." },
      { episode: "s04e07", who: "James St. James", time: "00:53:56", quote: "One of the audience members asked, what do you do during the day? And Elizabeth Saltzman said, well, I wake up around noon and then look at my press clippings to see where I was last night. And that is sort of what it was at the time." },
    ],
  },
  "donna-karan": {
    story:
      "The New York designer of Seven Easy Pieces. Zaldy and Mathu walked as the House of Donna Karan at the first Love Ball, and she said yes to Lauren Ezersky's very first interview for Paper.",
    timeline: [
      ["1948", "Born in Forest Hills, Queens"],
      ["1974", "Head designer at Anne Klein"],
      ["1985", "Her own label, with Seven Easy Pieces"],
      ["1989", "DKNY; Zaldy and Mathu's House of Donna Karan at the first Love Ball"],
      ["2007", "Starts Urban Zen"],
    ],
    liftedUp: ["Lauren Ezersky"],
    rooms: ["Anne Klein", "DKNY", "Love Ball", "Paper"],
    // Living people baseline, run 15 Dec 2026: videos found on YouTube, each description read; `at` = the A–Z places it names.
    // Lisa's YouTube playlist of these videos, PUBLIC (15 Dec 2026), Voting Everyone.
    playlist: "https://www.youtube.com/playlist?list=PLZDY-ijX9i2Y",
    videos: [
      { id: "AZLRZ8I_hQA", title: "Donna Karan on her life in fashion (Vogue Voices)" },
      { id: "Y5chtE1CWIg", title: "Welcome to Donna Karan's Urban Zen (ELLE)" },
      { id: "mlS20oh5G2I", title: "A conversation with Donna Karan at the WWD CEO Summit, 2009" },
    ],
    workVideos: { "Urban Zen": "Y5chtE1CWIg" },
    said: [
      { episode: "s04e04", who: "James St. James", time: "00:31:42", quote: "That first Love Ball, where you did that outfit. It was the House of Donna Karan. It was those nude illusion bodysuits with the blobs." },
      { episode: "s04e04", who: "Zaldy", time: "00:32:31", quote: "The concept was: let's transform from human to alien. We did it like it was a regular Donna Karan fashion show, and then the music changed, and all of this came off." },
      { episode: "s04e06", who: "Lauren Ezersky", time: "00:23:46", quote: "She goes, go do Donna Karan. If you can do Donna Karan and I like it, I'll print it. I said, okay. I called up Donna Karan. Somehow they said yes, come on. It was my first interview." },
    ],
  },
  "philip-sallon": {
    story:
      "London club host from the Blitz days, friend of Boy George and Marilyn, and the man behind the Mud Club. Nick Egan loves him; James and Jodie Harsh have both had his famous turned back.",
    timeline: [
      ["Late 70s", "Part of the Blitz crowd with Boy George and Marilyn"],
      ["80s", "Runs the Mud Club in London"],
      ["80s", "Keeps calling Nick Egan until he gives in and DJs"],
    ],
    liftedUp: ["Nick Egan"],
    rooms: ["Mud Club", "Blitz Club"],
    // Living people baseline, run 15 Dec 2026: videos found on YouTube, each description read; `at` = the A–Z places it names.
    // Lisa's YouTube playlist of these videos, PUBLIC (15 Dec 2026), Voting Everyone.
    playlist: "https://www.youtube.com/playlist?list=PLTzGf9us3-nE",
    videos: [
      { id: "FgR8G-Ec2N0", title: "Unfiltered with Philip Sallon: stories from the club legend (In The Know Podcast)" },
      { id: "SF8T61p82lg", title: "Philip Sallon's Soho stories, an evening talk at Soho House" },
      { id: "0JaU3khxDCM", title: "Boy London's fashion show at Philip's Mud Club, London, 1987" },
    ],
    workVideos: { "Mud Club (London)": "0JaU3khxDCM" },
    said: [
      { episode: "s05e04", who: "Nick Egan", time: "00:26:15", quote: "They used to call me the King of the Queens, because all my friends were Philip Sallon, Marilyn, Boy George, Denzil." },
      { episode: "s05e04", who: "Nick Egan", time: "00:28:03", quote: "Philip, I love Philip. He used to drive me crazy because he wanted me to DJ, do all these things in there, and he would call me endlessly, over and over and over again. And in the end, I'd give in." },
      { episode: "s05e02", who: "James St. James", time: "00:14:34", quote: "I went up to Philip Sallon and I jumped up and down, hi, how are you, how are you, and he turned his back on me and wouldn't speak to me." },
      { episode: "s05e02", who: "Jodie Harsh", time: "00:14:47", quote: "Philip Sallon still does that all the time. I've seen him so many times over the past year, but he's like, hmm." },
    ],
  },
  "anna-wintour": {
    story:
      "Vogue's editor since 1988. William Norwich had the office across from hers and swears she has the driest sense of humour in the world, and Cat Marnell's first time in print was a letter to her Vogue.",
    timeline: [
      ["1949", "Born 3 November in London"],
      ["1985", "Editor of British Vogue"],
      ["1988", "Editor-in-chief of American Vogue"],
      ["1995", "Starts chairing the Met Gala"],
      ["2013", "Artistic director of Condé Nast"],
    ],
    liftedUp: [],
    rooms: ["Vogue", "Condé Nast", "Met Gala"],
    // Living people baseline, run 15 Dec 2026: videos found on YouTube, each description read; `at` = the A–Z places it names.
    // Lisa's YouTube playlist of these videos, PUBLIC (15 Dec 2026), Voting Everyone.
    playlist: "https://www.youtube.com/playlist?list=PLXleZSxNXEds",
    videos: [
      { id: "xp8iIyKDOtk", title: "The September Issue, official US trailer, 2009" },
      { id: "MhXwO_mkdzQ", title: "73 Questions with Anna Wintour (Vogue)" },
      { id: "pq9TGMzlLbU", title: "Anna Wintour on a new era at Vogue (The New Yorker)" },
    ],
    workVideos: { "The September Issue": "xp8iIyKDOtk" },
    said: [
      { episode: "s06e08", who: "William Norwich", time: "00:52:38", quote: "For me, Anna Wintour has the best sense of humor in the world, dry as paper. And a little British about it." },
      { episode: "s06e08", who: "William Norwich", time: "00:53:02", quote: "I said, it's not ringing, Anna. And she said, I know you worry a lot, and I don't want you to worry. I will always be able to get you a job in the market department at Brides." },
      { episode: "s03e09", who: "Cat Marnell", time: "00:14:38", quote: "Anna came in to save Courtney. I wrote her a letter being like, dear Vogue, thank you so much for publishing this about my favorite rock star and showing her in a new light." },
      { episode: "s05e04", who: "James St. James", time: "00:43:18", quote: "People still talk about that collection to this day. There was just a show about Anna Wintour, and all the supermodels were still going on and on about that one show." },
    ],
  },
  "tony-defries": {
    story:
      "David Bowie's manager and the boss of MainMan, the company with as many famous characters as any. Cherry Vanilla carried out the plan that made Bowie unreachable, and Man Parrish signed with him years later.",
    timeline: [
      ["1970", "Becomes David Bowie's manager"],
      ["1972", "MainMan; Cherry Vanilla does the publicity for Ziggy Stardust in America"],
      ["1975", "Bowie leaves MainMan"],
      ["80s", "Signs Man Parrish"],
    ],
    liftedUp: ["Cherry Vanilla", "Jayne County"],
    rooms: ["MainMan"],
    // Living people baseline, run 15 Dec 2026: videos found on YouTube, each description read; `at` = the A–Z places it names.
    // Lisa's YouTube playlist of these videos, PUBLIC (15 Dec 2026), Voting Everyone.
    playlist: "https://www.youtube.com/playlist?list=PLPdlfJ8k6RIg",
    videos: [
      { id: "YWAd9K0QL1M", title: "An Afternoon with Tony Defries, a short film by his daughter Tatiana" },
      { id: "2H8m9hN2nB0", title: "The MainMan Podcast, episode 1: how MainMan began" },
      { id: "qwgOA2_l10k", title: "Laurence Myers on handing Bowie's management to Tony Defries (Cherry Red Records)" },
    ],
    workVideos: { "Mainman": "2H8m9hN2nB0" },
    said: [
      { episode: "s03e05", who: "Cherry Vanilla", time: "00:52:36", quote: "Tony DeFries and David were very clever, and they created a scene that I had to carry out, where David wasn't available to anybody. He had two bodyguards, but there weren't all that many people wanting him yet." },
      { episode: "s03e05", who: "James St. James", time: "00:57:41", quote: "Tony Zanetta, Tony DeFries and Tony Ingrassia are the three Tonys I hear about all the time." },
      { episode: "s03e04", who: "Man Parrish", time: "00:48:02", quote: "I got involved with David Bowie's manager. Tony DeFries, his infamous manager, wound up wanting to produce a friend of mine. I got signed up with Tony DeFries. I put out a rock and roll kind of thing." },
    ],
  },
  "philip-glass": {
    // Tour dates: Bandsintown artist page + own site/news, 13 Dec 2026. Kept up to date by the weekly tour check (/mnt/project-files/tours/RUNBOOK.md, Lisa 13 Dec 2026).
    tour: {
      who: "Philip Glass",
      heading: "Philip Glass at 90",
      name: "Glass 90",
      note: "Concerts of his music for his 90th birthday (31 January 2027) at the Muziekgebouw aan 't IJ in Amsterdam.",
      tickets: "https://www.muziekgebouw.nl/en/agenda/glass-90-ltn7",
      seller: "the Muziekgebouw aan 't IJ",
      site: "https://philipglass.com/",
      dates: [
        ["2027-01-27", "Amsterdam, Netherlands", "Muziekgebouw aan 't IJ"],
        ["2027-02-06", "Amsterdam, Netherlands", "Muziekgebouw aan 't IJ"],
        ["2027-02-27", "Amsterdam, Netherlands", "Muziekgebouw aan 't IJ"],
      ],
    },
    story:
      "The composer played the Mudd Club and kept coming back as a regular, with friends like his sax player Dickie Landry. James had him on his fantasy dinner-party list.",
    timeline: [
      ["1937", "Born 31 January in Baltimore"],
      ["1968", "Starts the Philip Glass Ensemble"],
      ["1976", "Einstein on the Beach, with Robert Wilson"],
      ["1980", "Plays the Mudd Club and comes back as a regular"],
      ["1982", "Koyaanisqatsi"],
    ],
    liftedUp: [],
    rooms: ["Mudd Club"],
    // Living people baseline, run 15 Dec 2026: videos found on YouTube, each description read; `at` = the A–Z places it names.
    // Lisa's YouTube playlist of these videos, PUBLIC (15 Dec 2026), Voting Everyone.
    playlist: "https://www.youtube.com/playlist?list=PLdmjPxRocBhk",
    videos: [
      { id: "-nBE9U7q1Uc", title: "Philip Glass plays 'Opening' from Glassworks, Brooklyn, 2021 (official video)" },
      { id: "tDW-1JIa2gI", title: "Koyaanisqatsi (1982), trailer" },
      { id: "DOnNJgTZlYo", title: "Einstein on the Beach back on stage, Luminato 2012" },
      { id: "_fbp8-5sE9U", title: "Composing Myself: Philip Glass (Wise Music Group)" },
      { id: "oZDoVIwq8zM", title: "Philip Glass interviewed at the Holland Festival, 1975" },
    ],
    workVideos: { "Philip Glass – Glassworks": "-nBE9U7q1Uc", "Koyaanisqatsi": "tDW-1JIa2gI", "Einstein on the Beach": "DOnNJgTZlYo" },
    said: [
      { episode: "s02e11", who: "Richard Boch", time: "00:30:23", quote: "Glass was someone who would also come there. And a lot of his friends, like Dickie Landry, who was his sax player, was at the Mudd Club all the time. Dickie famously played sax in Einstein on the Beach." },
      { episode: "s02e11", who: "Richard Boch", time: "00:30:40", quote: "Rebecca Christiansen, who was married to Donnie Christiansen then, they would often come there. And Rebecca is still one of Phil's closest associates today." },
      { episode: "s06e01", who: "James St. James", time: "00:20:09", quote: "I had fantasy dinner parties I want to have someday. And it would be like Divine, Martha Graham, Andy Warhol, Philip Glass and Howie Montaug." },
    ],
  },
  "ian-schrager": {
    story:
      "Steve Rubell's partner at Studio 54 and the Palladium, who went on to invent the boutique hotel. He brought Peter Gatien to the Times Square theatre that became Club USA.",
    timeline: [
      ["1946", "Born 19 July in Brooklyn"],
      ["1977", "Opens Studio 54 with Steve Rubell"],
      ["1985", "The Palladium, with Steve Rubell"],
      ["1988", "The Royalton, then the Paramount: the boutique hotel"],
      ["1992", "Brings Peter Gatien to the theatre that becomes Club USA"],
    ],
    liftedUp: ["Peter Gatien"],
    rooms: ["Studio 54", "Palladium", "Morgans", "Royalton Hotel", "Paramount", "Club USA"],
    // Living people baseline, run 15 Dec 2026: videos found on YouTube, each description read; `at` = the A–Z places it names.
    // Lisa's YouTube playlist of these videos, PUBLIC (15 Dec 2026), Voting Everyone.
    playlist: "https://www.youtube.com/playlist?list=PLLTH-nApRNds",
    videos: [
      { id: "QVcR2CKmVIg", title: "Ian Schrager on creating 'luxury for all' (CBS Mornings)" },
      { id: "ypWXA5MMGy0", title: "Ian Schrager on Public, his hotel at 215 Chrystie Street (Dezeen)" },
      { id: "H27shCmPKtA", title: "Ian Schrager on opening Public West Hollywood (The Hollywood Reporter)" },
    ],
    workVideos: { "Public Hotel New York": "ypWXA5MMGy0" },
    said: [
      { episode: "s04e05", who: "Dustin Pittman", time: "00:07:48", quote: "I was lucky enough to have all access to Studio. I knew Ian and Steve very well." },
      { episode: "s06e07", who: "James St. James", time: "00:08:29", quote: "When Steve Rubell and Ian Schrager got out of prison, I think they saw what was happening in culture in general, but also at Area. And they said, we're going to do the biggest club you've ever seen, and it is going to be art." },
      { episode: "s01e04", who: "Peter Gatien", time: "00:36:56", quote: "Ian Schrager was in partners with the guys that owned that property. They also owned the Paramount at the time, and the Royalton. So Ian introduced me to the guy who owned the building." },
    ],
  },
  // Batch 9 (daily run 28 Nov 2026): Sade to Linda Evangelista, strictly by mentions. Kelly Osbourne, Steven Tyler and
  // Gloria Gaynor wait for Lisa (short lists). Left out under the living-people rule: Liv Tyler's father story (S04E03),
  // the poppers dinner and the "I Am What I Am" session remark about Gloria Gaynor (S02E07, S03E04), the ayahuasca story (S01E04).
  sade: {
    story:
      "The British singer played her first American show at Danceteria - Rudolf Piper paid $3,000 to bring her over, his limit for a band - though she never tended bar there, whatever James had read. James simply couldn't picture her and Madonna working the same club.",
    timeline: [
      ["1959", "Born Helen Folasade Adu on 16 January in Ibadan, Nigeria, and grows up in England"],
      ["1982", "Starts the band Sade in London"],
      ["1984", "Diamond Life, with Smooth Operator"],
      ["1980s", "First American show, at Danceteria"],
      ["1985", "Promise, the second album"],
      ["1986", "Grammy for Best New Artist"],
      ["1992", "Love Deluxe, with No Ordinary Love"],
      ["2010", "Soldier of Love"],
    ],
    liftedUp: [],
    rooms: ["Danceteria"],
    said: [
      { episode: "s01e07", who: "James St. James", time: "00:23:09", quote: "But now Sade worked there as well. Sade was a bartender, right?" },
      { episode: "s01e07", who: "Rudolf Piper", time: "00:23:13", quote: "No. Their first American show was at Danceteria. Sade was British. She's in England." },
      { episode: "s01e07", who: "James St. James", time: "00:23:35", quote: "Because I was trying to imagine, like, Sade and Madonna working at the same club and hanging out after. I just couldn't do it in my head." },
      { episode: "s01e07", who: "Rudolf Piper", time: "00:25:26", quote: "I could bring Sade to America, which cost a fortune. It cost $3,000 at the time to bring Sade for the first American show." },
    ],
    // On film (Lisa, 28 Nov 2026: "add film box"). The band's own 1984 videos, all embeddable, checked 28 Nov 2026.
    // Living people baseline, run 16 Dec 2026: Lisa's PUBLIC YouTube playlist, same order.
    playlist: "https://www.youtube.com/playlist?list=PLKJn2ScTJkYs",
    videos: [
      { id: "4TYv2PhG89A", title: "Sade - Smooth Operator (1984, directed by Julien Temple)" },
      { id: "k1ljpLQ1V6Y", title: "Sade - Your Love Is King (1984)" },
      { id: "kxNJV83EMJw", title: "Sade - Hang On to Your Love (1984)" },
      { id: "SxMavpCwSMo", title: "Sade in 1984, just as Diamond Life came out - an early TV interview" },
      { id: "zwDjJP_l5AY", title: "Sade - Your Love Is King, live at Live Aid, Wembley 1985" },
      // Living people baseline, run 16 Dec 2026: the albums' videos from the band's own channel + the Absolute Beginners trailer.
      { id: "kcPc18SG6uA", title: "Sade - The Sweetest Taboo (1985, directed by Brian Ward)", kind: "Music video" },
      { id: "_WcWHZc8s2I", title: "Sade - No Ordinary Love (1992, directed by Sophie Muller)", kind: "Music video" },
      { id: "IR5_rTCi-Bo", title: "Sade - Soldier of Love (2010, directed by Sophie Muller)", kind: "Music video" },
      { id: "4sLaCxPmsgo", title: "Absolute Beginners (1986), the trailer (Film at Lincoln Center)" },
    ],
    workVideos: { "Sade – Diamond Life": "4TYv2PhG89A", "Sade – Promise": "kcPc18SG6uA", "Sade – Love Deluxe": "_WcWHZc8s2I", "Sade – Soldier of Love": "IR5_rTCi-Bo", "Absolute Beginners": "4sLaCxPmsgo" },
  },
  "romy-haag": {
    story:
      "The queen of West Berlin, with her own club in Schöneberg. Rudolf Piper remembers her around in his Berlin days, and Jayne County did a play with her, Romy as the pretty Hollywood starlet next door.",
    timeline: [
      ["1948", "Born on 1 January in Scheveningen, the Netherlands"],
      ["1974", "Opens her club, Chez Romy Haag, in West Berlin"],
      ["Late 1970s", "Queen of Berlin nightlife while Jayne County lives in the city"],
      ["Late 1970s", "On stage with Jayne County in the play Sheila"],
    ],
    liftedUp: [],
    rooms: ["Chez Romy Haag"],
    // Living people baseline, run 16 Dec 2026: videos found on YouTube, each description read; `at` = the A–Z places it names.
    // Living people baseline, run 16 Dec 2026: Lisa's PUBLIC YouTube playlist, same order.
    playlist: "https://www.youtube.com/playlist?list=PLWsAjy-QPA0o",
    videos: [
      { id: "HLq9p_18sfE", title: "Romy on David Bowie and her club Chez Romy, where they met (DAS!, NDR, 2017)", at: ["Berlin"] },
      { id: "lt4Bt_ieVnk", title: "Romy Haag - Superparadise, on Musikladen, 1978", kind: "On stage" },
      { id: "pmEyiJDg78k", title: "Romy Haag - Showtime, on Musikladen, 1979", kind: "On stage" },
      { id: "rrUyO4pZTXI", title: "The late night show at Chez Romy Haag, 1983", at: ["Berlin"] },
    ],
    workVideos: { "Chez Romy Haag": "rrUyO4pZTXI" },
    said: [
      { episode: "s01e07", who: "Rudolf Piper", time: "00:14:36", quote: "Romy Haag was around, yes." },
      { episode: "s02e02", who: "James St. James", time: "01:01:47", quote: "Going now quickly to Germany and Romy Haag. You were very good friends with her and worked with her, right?" },
      { episode: "s02e02", who: "Jayne County", time: "01:01:56", quote: "Romy Haag was just queen of Berlin, you know. Everyone loved Romy Haag. She was the queen of Berlin. And she's very beautiful. So I became friends with her then. We did a play together called Sheila, and she played a next-door neighbour, pretty Hollywood starlet." },
      { episode: "s01e07", who: "James St. James", time: "00:14:28", quote: "Were there nightclub celebrities? Was Klaus Nomi around? Was Grace Jones, Romy Haag? Was she around?" },
    ],
  },
  danilo: {
    story:
      "The San Francisco hairstylist who taught Richie Rich to airbrush wigs in his parents' garage, took him under his wing and told him he was New York. Today he does Gwen Stefani's hair.",
    timeline: [
      ["Early 1990s", "Hairstylist in San Francisco, where Richie Rich meets him"],
      ["Early 1990s", "Teaches Richie Rich to airbrush wigs and invites him to a George Michael video shoot"],
      ["1990s", "In New York with Billy Beyond's crowd"],
      ["Later", "Gwen Stefani's hairstylist"],
    ],
    liftedUp: ["Richie Rich"],
    rooms: [],
    // Living people baseline, run 16 Dec 2026: videos found on YouTube, each description read; `at` = the A–Z places it names.
    // Living people baseline, run 16 Dec 2026: Lisa's PUBLIC YouTube playlist, same order.
    playlist: "https://www.youtube.com/playlist?list=PLVk5_lE8xVyI",
    videos: [
      { id: "79rMsc4KnV0", title: "Gwen Stefani and Danilo on the pink Afro that brought them together (The Hollywood Reporter)" },
      { id: "Qr2xOlTW98I", title: "Danilo makes a Japanese-inspired look (FLARE)" },
      { id: "f5qICl3Fr3w", title: "Gwen Stefani - What You Waiting For? (2004), hair by Danilo", kind: "Music video" },
      { id: "9rlNpWYQunY", title: "Gwen Stefani - Rich Girl ft. Eve (2004), hair by Danilo", kind: "Music video" },
    ],
    workVideos: { "Gwen Stefani – 'What You Waiting For?'": "f5qICl3Fr3w", "Gwen Stefani – 'Rich Girl'": "9rlNpWYQunY" },
    said: [
      { episode: "s04e08", who: "Richie Rich", time: "00:17:24", quote: "Danilo was from San Francisco, but then he's been in New York for years with Billy Beyond and everybody. He's like, can you take work off from the salon? I'm doing this video. And so he really taught me how to airbrush wigs." },
      { episode: "s04e08", who: "James St. James", time: "00:18:28", quote: "Wait, were you there for the George Michael video? Oh my God, I can't believe you missed that." },
      { episode: "s04e08", who: "Richie Rich", time: "00:18:35", quote: "Danilo is so sweet. He's like, all right, if you have to work, you have to work. I didn't really know how major he was. But he really took me under his wing, and he's like, New York, you are New York." },
      { episode: "s04e08", who: "Richie Rich", time: "00:17:02", quote: "Danilo, who now does Gwen Stefani's hair, did Mugler and couture, I met him through Dimitri in San Francisco. They ran a salon in Union Square." },
      { episode: "s06e04", who: "Raja", time: "00:44:11", quote: "And then him and Danilo on production, and Tyra Banks. My 90s, 17, 18-year-old self could not even understand what was happening." },
    ],
    // Lisa, 28 Nov 2026: "show all mentions" - Richie's three go up together.
    maxPerGuest: 3,
  },
  "kabuki-starshine": {
    story:
      "Club Kid in Richie Rich's crew, who came up from Florida a few months after Desi Santiago. Richie introduced Kabuki to the stylist Patti Wilson, and Kabuki became one of the top make-up artists, working with Steven Klein.",
    timeline: [
      ["Early 1990s", "Comes to New York from Florida and joins the Club Kids, with Desi, Sushi and Sacred Boy"],
      ["1990s", "In Richie Rich's crew, with Jenny Talia and Sushi"],
      ["Later", "Richie introduces Kabuki to the stylist Patti Wilson"],
      ["Today", "One of the top make-up artists, working with Steven Klein"],
    ],
    liftedUp: [],
    rooms: [],
    // Living people baseline, run 16 Dec 2026: videos found on YouTube, each description read; `at` = the A–Z places it names.
    // Living people baseline, run 16 Dec 2026: Lisa's PUBLIC YouTube playlist, same order.
    playlist: "https://www.youtube.com/playlist?list=PLDddp4LplMlc",
    videos: [
      { id: "i9TCHqnMANg", title: "Kabuki on his work, a Make Up For Ever pro artist interview, 2015" },
      { id: "pVInNJV1Pks", title: "Club Kid Kabuki Starshine: from the clubs to make-up (Retro Room)" },
      { id: "t5Sd5c4o9UM", title: "Katy Perry - E.T. ft. Kanye West (2011), make-up by Kabuki", kind: "Music video" },
    ],
    workVideos: { "Katy Perry – 'E.T.'": "t5Sd5c4o9UM" },
    said: [
      { episode: "s04e08", who: "Richie Rich", time: "00:25:41", quote: "Kabuki Starshine, who I introduced to Patti Wilson, who's one of the biggest stylists in the world. Now he's one of the biggest make-up artists in the world, with Steven Klein." },
      { episode: "s06e09", who: "Desi Santiago", time: "00:17:01", quote: "Kabuki came a little, like, maybe a few months later, a little bit later. I think came from Florida. And then Sushi had come in around the same time too." },
      { episode: "s04e04", who: "James St. James", time: "00:20:43", quote: "You know, I often think of you with Kiday and Sacred Boy and Walt Paper and Desi and Kabuki." },
      { episode: "s06e03", who: "Johnny Dynell", time: "00:46:00", quote: "There were really about ten that I liked. You, Desi, I mean, I could name them, but you know, the ones that actually went on to do something. Kabuki, you know." },
      { episode: "s06e09", who: "James St. James", time: "00:16:53", quote: "Sushi and Kabuki and Sacred Boy around them, because I sort of feel like they were your comrades." },
      { episode: "s06e10", who: "Kenneth Hash", time: "00:26:23", quote: "The makeup room, with Lena and Candis Cayne and Amanda Lepore and Onyx and Kabuki and Wallpaper, for like several years. That went on." },
      { episode: "s06e10", who: "James St. James", time: "00:28:46", quote: "We need to get KD on the show, because KD and Kabuki, there was a whole little thing going on right there. They were doing something very different than the rest. He was doing sort of a monster drag, more aligned with Desi Monster." },
    ],
    // Lisa, 28 Nov 2026: "show all mentions" - James's three go up together.
    maxPerGuest: 3,
  },
  "john-taylor": {
    story:
      "Duran Duran's bassist, who went looking for Nick Egan to do an album cover. The punk and the New Romantic got on like a house on fire, and White Lines turned out to be John's favourite of Nick's videos.",
    timeline: [
      ["1960", "Born 20 June in Birmingham, England"],
      ["1978", "Starts Duran Duran with Nick Rhodes"],
      ["1993", "The Wedding Album, cover by Nick Egan with the band's parents' wedding pictures"],
      ["1995", "Thank You, with Duran Duran's version of White Lines"],
    ],
    liftedUp: [],
    rooms: [],
    // On film (Lisa, 13 Dec 2026: "combine 'xxx work' ... apply
    // to all"): work beside On film. Embeddable, checked with YouTube oEmbed 15 Dec 2026.
    videos: [
      { id: "u9McVLpAloc", title: "John Taylor talks about his life and career" },
      { id: "B_dQQsSRpOs", title: "John Taylor on Duran Duran's secret to lasting (Allison Hagendorf)" },
      { id: "1lHmP8xdcQU", title: "Duran Duran interviewed on Sounds, Luna Park special, 1982" },
      { id: "Ah4f62bYAcw", title: "Duran Duran - White Lines, the video by Nick Egan", kind: "Music video" },
      { id: "oJL-lCzEXgI", title: "Duran Duran - Hungry Like the Wolf", kind: "Music video" },
      // Living people baseline, run 16 Dec 2026.
      { id: "nTizYn3-QN0", title: "Duran Duran - Rio (1982, directed by Russell Mulcahy)", kind: "Music video" },
      { id: "7tXD_vAvFZY", title: "The Power Station - Some Like It Hot (1985)", kind: "Music video" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLfP0AueorJgo",
    workVideos: { "Duran Duran": "oJL-lCzEXgI", "Duran Duran – Rio": "nTizYn3-QN0", "The Power Station": "7tXD_vAvFZY" },
    said: [
      { episode: "s05e04", who: "James St. James", time: "00:50:01", quote: "I believe in my heart of hearts, I will die on this hill, that Duran Duran's White Lines is better than Grandmaster Flash's. I love it so much. It's so good." },
      { episode: "s05e04", who: "Nick Egan", time: "00:50:46", quote: "Billy said to me, oh, I've just been in London. John Taylor's looking for you because he wants you to do an album cover. And I happened to be in London at the time. So we set up a meeting and I went over to John's." },
      { episode: "s05e04", who: "Nick Egan", time: "00:51:07", quote: "John and I got on like a house on fire, which is strange, because I was never up until that point really a Duran Duran fan. Because I was a punk." },
      { episode: "s04e02", who: "Mickey Boardman", time: "00:43:37", quote: "We were shooting Duran Duran for the cover, and a ton of women in our office were like, Oh my God, I need to stop by the shoot. I love Duran Duran. I love Simon. I love John." },
    ],
  },
  "grandmaster-flash": {
    first: "Flash", // living people baseline, run 16 Dec 2026: "<first>'s work" reads right
    // Tour dates: Bandsintown + own site/news, 13 Dec 2026; checked 17 Dec 2026 on Resident Advisor (ra.co/events/2600768):
    // Soul in the Horn with Natasha Diggs, The Chocolate Factory, 70 Scott Ave, Brooklyn. Kept up to date by the weekly tour check
    // (/mnt/project-files/tours/RUNBOOK.md, Lisa 13 Dec 2026).
    tour: {
      who: "Grandmaster Flash",
      name: "Christmas Eve 2026",
      note: "A Christmas Eve set at Soul in the Horn with Natasha Diggs, at The Chocolate Factory in Brooklyn.",
      tickets: "https://ra.co/events/2600768",
      seller: "Resident Advisor",
      site: "https://grandmasterflash.com/",
      dates: [
        ["2026-12-24", "Brooklyn, NY", "The Chocolate Factory"],
      ],
    },
    // On film (Lisa, 28 Nov 2026: "grandmaster flash add video box"). All embeddable, checked 28 Nov 2026.
    // Living people baseline, run 16 Dec 2026: Lisa's PUBLIC YouTube playlist, same order.
    playlist: "https://www.youtube.com/playlist?list=PLeTmzy6mOGqM",
    videos: [
      { id: "PobrSpMwKk4", title: "Grandmaster Flash & the Furious Five - The Message (the 1982 video)" },
      { id: "F3unhUrwp68", title: "The Adventures of Grandmaster Flash on the Wheels of Steel (1981)" },
      { id: "Au86wouG5Hk", title: "Where hip-hop is from: Grandmaster Flash back in the South Bronx" },
      { id: "bIoeoOaqD6g", title: "The Furious Five's block party grounds in the Bronx" },
      { id: "KQoSAGWEuKg", title: "Grandmaster Flash explains his Quick Mix Theory at the turntables" },
      { id: "1J2HknXcl3Q", title: "Grandmaster Flash & the Furious Five enter the Rock & Roll Hall of Fame (2007)" },
      { id: "oiojcGahgG4", title: "Grandmaster Flash interviewed by Dutch television, 1986" }, // living people baseline, run 16 Dec 2026
    ],
    workVideos: { "The Adventures of Grandmaster Flash on the Wheels of Steel": "F3unhUrwp68", "Grandmaster Flash and the Furious Five – 'The Message'": "PobrSpMwKk4" },
    story:
      "South Bronx DJ and hip-hop pioneer. Back then Manhattan didn't know him yet, Nick Egan says, but he did. Man Parrish was making records in the same years, and James still prefers Duran Duran's White Lines.",
    timeline: [
      ["1958", "Born Joseph Saddler on 1 January in Barbados, grows up in the Bronx"],
      ["Late 1970s", "DJs at parties in the South Bronx with the Furious Five"],
      ["1981", "The Adventures of Grandmaster Flash on the Wheels of Steel"],
      ["1982", "The Message"],
      ["2007", "The first hip-hop act in the Rock and Roll Hall of Fame"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s05e04", who: "Nick Egan", time: "00:21:38", quote: "That was coming from the South Bronx, where people in Manhattan didn't know about Afrika Bambaataa or Grandmaster Flash. But we kind of did, because of a girl called Blue and a guy called Michael Holman." },
      { episode: "s03e04", who: "James St. James", time: "00:22:31", quote: "I'm wondering if during this period of hip-hop, be-bop, don't stop, you were playing shows up in the Bronx. Is this around the time of Grandmaster Flash and the Furious Five?" },
      { episode: "s05e04", who: "James St. James", time: "00:50:01", quote: "I believe in my heart of hearts, I will die on this hill, that Duran Duran's White Lines is better than Grandmaster Flash's." },
      { episode: "s03e04", who: "Man Parrish", time: "00:22:46", quote: "And I'm like, you're a legend. So it was Grandmaster Flash." },
    ],
  },
  "laurie-metcalf": {
    story:
      "Steppenwolf actor Susan Seidelman first saw in Balm in Gilead, and cast in Desperately Seeking Susan and again in Making Mr. Right. Ann Magnuson, who played the straight part in that one, envied her the kooky one.",
    timeline: [
      ["1955", "Born 16 June in Carbondale, Illinois"],
      ["1970s", "One of the first actors of the Steppenwolf Theatre Company in Chicago"],
      ["1984", "Balm in Gilead in New York, directed by John Malkovich"],
      ["1985", "Desperately Seeking Susan"],
      ["1987", "Making Mr. Right"],
      ["1988", "Jackie in Roseanne"],
      ["2017", "Lady Bird"],
      ["2017", "A Tony for A Doll's House, Part 2, and a second in 2018 for Three Tall Women"],
      ["2026", "A third Tony, for Death of a Salesman"],
    ],
    liftedUp: [],
    rooms: [],
    // On film. Living people baseline, run 16 Dec 2026: the 29 Nov Desperately Seeking Susan clip ("Take a Valium", a talk
    // about sex) is out under the living-people rule; videos found on YouTube, each description read.
    // Living people baseline, run 16 Dec 2026: Lisa's PUBLIC YouTube playlist, same order.
    playlist: "https://www.youtube.com/playlist?list=PLMiJqYRJzhBg",
    videos: [
      { id: "Meo_TyU9D7c", title: "Laurie Metcalf looks back on her career, from Steppenwolf on (SAG-AFTRA Foundation, 2017)" },
      { id: "cNi_HC839Wo", title: "Lady Bird (2017), the trailer (A24)" },
      { id: "Lo3R-xdA4g0", title: "Laurie on Lady Bird making people call their mums (The Late Show with Stephen Colbert, 2018)" },
      { id: "v-PjgYDrg70", title: "Toy Story (1995), the trailer" },
      { id: "dfij43dFayY", title: "Laurie wins the 2026 Tony for Death of a Salesman", at: ["Radio City Music Hall"] },
      { id: "XiPL42d0LmI", title: "Laurie Metcalf talks to Katie Couric, 2026" },
    ],
    workVideos: { "Lady Bird": "cNi_HC839Wo", "Toy Story": "v-PjgYDrg70", "Death of a Salesman": "dfij43dFayY" },
    said: [
      { episode: "s04e09", who: "Susan Seidelman", time: "00:53:41", quote: "I had happened to go to the theatre and saw a Steppenwolf play called Balm in Gilead, and I was blown away by it. And that's where I first saw Laurie. John Malkovich directed it. Glenne Headly was in it. Laurie Metcalf was in it." },
      { episode: "s04e09", who: "Susan Seidelman", time: "00:54:31", quote: "I used Laurie Metcalf in Desperately Seeking Susan. And then when it came time to do Making Mr. Right, I thought, I'll use Malkovich, his wife at the time, Glenne Headly, and also Laurie Metcalf again." },
      { episode: "s04e09", who: "James St. James", time: "00:54:48", quote: "Laurie Metcalf is hysterical, as is Polly Bergen, who plays her mother. So fabulous." },
      { episode: "s04e10", who: "Ann Magnuson", time: "00:58:58", quote: "With Making Mr. Right, I was the straight guy, really. And I had to temper down so much of my personality. I was so excited that I got to be a kook. I was so envious of Laurie Metcalf's part in Making Mr. Right." },
    ],
  },
  // Lisa, 28 Nov 2026: "jim fouratt show all quotes, libary and film box". Every mention on the show; facts from the episodes
  // and Wikipedia "Jim Fouratt" (read 28 Nov 2026). Left out under the living-people rule: the put-downs about him (S01E07
  // 00:30:14-00:30:39, S02E02 00:43:55 "Nobody does") and the Peppermint Lounge mob talk (S02E11 00:57:31).
  "jim-fouratt": {
    first: "Jim",
    story:
      "Gay-rights activist and club maker. Jayne County was with him on Christopher Street on the first night of Stonewall, chanting gay power. Rudolf Piper hired him for Pravda, opened Danceteria with him and needed weeks to win him over to the name. At the Peppermint Lounge he brought Richard Boch on, and Eric Goode always wanted to know what he was up to.",
    timeline: [
      ["1941", "Born 23 June, grows up in Rhode Island"],
      ["1967", "One of the organisers of the Central Park Be-In, and a co-founder of the Yippies"],
      ["1969", "On Christopher Street with Jayne County on the first night of the Stonewall riots; co-founds the Gay Liberation Front days later"],
      ["Late 1970s", "Hurrah, the first rock disco: DJs, live bands and music videos"],
      ["1980", "Rudolf Piper hires him for Pravda, which lasts one night; together they open Danceteria on West 37th Street"],
      ["Nov 1980", "The new Peppermint Lounge with Rudolf Piper, where he brings Richard Boch on"],
      ["Sep 1981", "Manages the reopened Studio 54 with Rudolf Piper"],
      ["1995-1999", "Vice president of A&R at Mercury Records"],
    ],
    liftedUp: ["Richard Boch"],
    rooms: ["Danceteria", "Peppermint Lounge", "Hurrah", "Studio 54", "Pravda", "Christopher Street", "Stonewall riots"],
    said: [
      { episode: "s02e02", who: "Jayne County", time: "00:43:55", quote: "And I remember being there with Jim Fouratt. And so we were just marching up and down Christopher Street, back and forth, just screaming gay power, gay power, with a fist in the air." },
      { episode: "s01e07", who: "James St. James", time: "00:29:05", quote: "So there was Pravda, then Danceteria, then the new Danceteria. And where does Jim Fouratt come into that? Because he was your partner for a time, wasn't he?" },
      { episode: "s01e07", who: "Rudolf Piper", time: "00:29:25", quote: "Peppermint Lounge, that was Jim, right? And Jim Fouratt came in as I hired him for Pravda. And then, when Pravda was only one night, we were looking for another space, and then we found the space of Danceteria. So he was my partner at Danceteria." },
      { episode: "s01e07", who: "Rudolf Piper", time: "00:53:39", quote: "We were walking on the street, Jim Fouratt, me, David King and Sean Cassette, a DJ. We passed in front of a cafeteria and somebody said, Oh, I don't want a cafeteria, I want a dancing area. And then I had a hell of a time to convince Jim Fouratt that this was the name. Two weeks, three weeks later, he grudgingly accepted the name." },
      { episode: "s02e11", who: "Richard Boch", time: "00:57:31", context: "Richard on working the Peppermint Lounge for Rudolf and Jim", quote: "Yeah, they only lasted about a month. I worked with them. Jim brought me on there." },
      { episode: "s03e06", who: "Eric Goode", time: "00:37:59", quote: "Yes, I went to the other places. I wanted to know what they were doing. Yes, I always wanted to know what Rudolf was doing, what Jim Fouratt was doing, what Steve Rubell was doing." },
    ],
    // On film (Lisa, 28 Nov 2026). All embeddable, checked 28 Nov 2026.
    // Living people baseline, run 16 Dec 2026: Lisa's PUBLIC YouTube playlist, same order.
    playlist: "https://www.youtube.com/playlist?list=PLWUEn_V3rI8g",
    videos: [
      { id: "ulU3UEdiRwo", title: "Jim Fouratt on Danceteria's stage, 1982" },
      { id: "iFvjPmPkofs", title: "Jim Fouratt on affirmation and joy in Gay Liberation (Media Burn Archive)" },
      { id: "EZI6y3eIYPk", title: "Jim Fouratt and Tony Fletcher on New York's music scene, Strand Book Store 2009" },
      { id: "YK7BngbI8Bw", title: "Danceteria - New York in the 80s" },
      { id: "wYKLeq1vVBM", title: "The Central Park Be-In, Easter Sunday 1967, filmed by Allan Tannenbaum", at: ["Central Park"] }, // living people baseline, run 16 Dec 2026
    ],
    workVideos: { "Danceteria": "ulU3UEdiRwo", "Central Park Be-In": "wYKLeq1vVBM" },
  },
  "lil-nas-x": {
    first: "Lil Nas X", // living people baseline, run 16 Dec 2026: "<first>'s work" reads right
    story:
      "The rapper who came out at the top of the charts. Michael Schmidt made him a golden tearaway suit of armour with Versace, and Randy sees his freedom from shame as part of what Michelangelo Signorile fought for.",
    timeline: [
      ["1999", "Born Montero Lamar Hill on 9 April near Atlanta, Georgia"],
      ["2019", "Old Town Road, a record 19 weeks at number one in America"],
      ["2019", "Comes out while the song is at the top"],
      ["2021", "Montero, his first album"],
      ["2020s", "Wears Michael Schmidt's golden tearaway armour, made with Versace"],
    ],
    liftedUp: [],
    rooms: [],
    // Living people baseline, run 16 Dec 2026: videos found on YouTube, each description read; `at` = the A–Z places it names.
    // Living people baseline, run 16 Dec 2026: Lisa's PUBLIC YouTube playlist, same order.
    playlist: "https://www.youtube.com/playlist?list=PLN4ZZhk3y_rY",
    videos: [
      { id: "r7qovpFAGrQ", title: "Lil Nas X - Old Town Road ft. Billy Ray Cyrus (official video)", kind: "Music video" },
      { id: "EyUw4Y63G68", title: "His three gold Versace looks at the 2021 Met Gala (Variety)" },
      { id: "0ZFarnMzRkM", title: "Lil Nas X on his three royal outfits at the 2021 Met Gala (Vogue)" },
      { id: "U3BVFY9wnTw", title: "Lil Nas X - Sun Goes Down (2021), from Montero", kind: "Music video" },
      { id: "CPvbY4i1Wyo", title: "Lil Nas X on music, love and fashion (The Jennifer Hudson Show, 2025)" },
    ],
    workVideos: { "Lil Nas X – 'Old Town Road'": "r7qovpFAGrQ", "Met Gala": "EyUw4Y63G68", "Lil Nas X – Montero": "U3BVFY9wnTw" },
    said: [
      { episode: "s02e06", who: "Michael Schmidt", time: "01:06:07", quote: "That was a collaboration with Versace. The challenge about that piece really was the fact that it's not only a golden suit of armour, but it's a tearaway suit of armour." },
      { episode: "s02e06", who: "Michael Schmidt", time: "01:04:44", quote: "Politically powerful. I like that. He's obviously very gifted and he's fearless." },
      { episode: "s02e06", who: "James St. James", time: "01:05:32", quote: "That's exactly what you've done with Lil Nas X, because he is a genius and fearless. I saw him perform recently at the iHeartRadio thing, and it was so mesmerizing." },
      { episode: "s02e08", who: "Randy Barbato", time: "00:58:14", quote: "I look at someone like Lil Nas X, you know, and just the freedom from shame. It gives us Lil Nas X, who's just so fabulous, who's here and queer and out and proud." },
      { episode: "s02e06", who: "James St. James", time: "00:00:35", quote: "His work with Cher, Tina Turner, Grace Jones, Lady Gaga, Madonna, Rihanna, Doja Cat, Lil Nas X. The list goes on and on and on." },
    ],
  },
  // Lisa, 28 Nov 2026: "show all mentiones". Every mention on S01E04 except the two about the ayahuasca ceremony
  // (00:02:27, 00:03:46), left out under the living-people rule.
  "jen-gatien": {
    story:
      "Peter Gatien's daughter, who did the guest list at his clubs, with James on the door at the Limelight and the Tunnel, and later produced Limelight, the 2011 documentary about her father.",
    timeline: [
      ["Early 1990s", "Does the guest list at her father's clubs"],
      ["1990s", "On the door with James St. James at the Limelight and the Tunnel"],
      ["2011", "Produces Limelight, the documentary about Peter Gatien"],
      ["2024", "Directs Men of War with Billy Corben; it opens at the Toronto film festival"],
    ],
    liftedUp: [],
    rooms: ["Limelight", "Tunnel"],
    // On film (search pages, 29 Nov 2026; living people baseline, run 16 Dec 2026): embeddable, each description read.
    videos: [
      { id: "lRdxwKmhN_w", title: "Men of War (2024), the trailer (NEON)" },
      { id: "j3-xZy_gYag", title: "Jen Gatien on Men of War at the Toronto film festival (IONCINEMA)", at: ["Toronto"] },
      { id: "QDoorHYT9KQ", title: "Jen Gatien on Men of War, after its screening at the Double Exposure festival, 2025" },
    ],
    workVideos: { "Men of War": "lRdxwKmhN_w" },
    said: [
      { episode: "s01e04", who: "James St. James", time: "00:01:13", quote: "The subject of a 2011 documentary made by his daughter, Jen Gatien." },
      { episode: "s01e04", who: "James St. James", time: "00:56:20", quote: "I remember your daughter was involved in a lot of the clubs. I did the door with her at Limelight, the door with her at Tunnel. She really grew into an amazing woman, didn't she?" },
      { episode: "s01e04", who: "Peter Gatien", time: "00:56:35", quote: "She was young at the time, you know. I basically had the choice. At least she's at my nightclub, and she used to do the guest list. I can watch her." },
      { episode: "s01e04", who: "Peter Gatien", time: "00:56:55", quote: "So it worked out well. Plus, obviously, she was my daughter, she was going to be honest. Remember, back then we'd have three or four guest lists, or even up to five, six at the Tunnel. So it was good to have a person that you knew that was not handing out comps to best buddies. People who got comps deserved them." },
      { episode: "s01e04", who: "Randy Barbato", time: "00:57:27", quote: "I met her back then, but Fenton knows her better than I do." },
    ],
  },
  "linda-evangelista": {
    story:
      "The supermodel who came to Love Machine every week with Christy and Naomi, the 'supermodel cluster', as Larry Tee calls it. At the Roxy, Lincoln Palsgrove had to pull her in from the crowd.",
    timeline: [
      ["1965", "Born 10 May in St. Catharines, Ontario"],
      ["1988", "The short haircut"],
      ["1990", "Says the supermodels don't wake up for less than $10,000 a day"],
      ["1990", "In George Michael's Freedom! '90 video"],
      ["Early 1990s", "At Love Machine every week with Christy Turlington and Naomi Campbell"],
      ["1992", "On the catwalk in George Michael's Too Funky video, made with Thierry Mugler"],
      ["2023", "The Super Models, her story with Naomi, Cindy and Christy on Apple TV+"],
    ],
    liftedUp: [],
    rooms: ["Love Machine", "Roxy"],
    // On film (search pages, 29 Nov 2026): from the AFTERPARTY playlists; embeddable, checked 29 Nov 2026.
    // Living people baseline, run 17 Dec 2026: videos found on YouTube, each one checked as embeddable (oEmbed); `at` = the A–Z places it names.
    videos: [
      { id: "V7fnYIgVpno", title: "Linda Evangelista, a 1990 interview (Videofashion)" },
      { id: "diYAc7gB-0A", title: "George Michael - Freedom! '90 (1990), with Linda among the supermodels", kind: "Music video" },
      { id: "JQ2DVwSVIIo", title: "George Michael - Too Funky (1992), made with Thierry Mugler", kind: "Music video" },
      { id: "G59GvtrbFtQ", title: "The Super Models (2023), the trailer (Apple TV)" },
    ],
    workVideos: { "George Michael – 'Freedom! '90'": "diYAc7gB-0A", "George Michael – 'Too Funky'": "JQ2DVwSVIIo", "The Super Models": "G59GvtrbFtQ" },
    said: [
      { episode: "s03e08", who: "Larry Tee", time: "00:24:57", quote: "The supermodels, you know, they would come as a cluster. I call it a supermodel cluster, with Linda, Christy and Naomi every week, and they would stand under this light in the basement." },
      { episode: "s03e08", who: "Larry Tee", time: "00:25:22", quote: "Clearly, it was these three most famous models of all time. And living in the meat market, they used to shoot all the winter issues of Vogue. So all the time we would run down with cigarettes and we would feed Linda Evangelista." },
      { episode: "s06e06", who: "Lincoln Palsgrove IV", time: "00:42:45", quote: "On occasion you'd have different celebrities and supermodels show up, which I can remember vividly, having to go down into a massive crowd and pull in Linda Evangelista." },
      { episode: "s05e05", who: "James St. James", time: "01:02:07", quote: "It's a bit like the Linda Evangelista. I'm not going to get out of bed for less than $10,000." },
      { episode: "s03e08", who: "Larry Tee", context: "Larry, Lahoma and RuPaul at Versace's show in Milan, 1991", time: "00:36:29", quote: "It was a time where they threw the supermodels down the runway like confetti. It was Linda, Christy, Nadja. It was everybody on that runway." },
    ],
    // Lisa, 28 Nov 2026: "show all mentions" - Larry's three go up together. Left out under the living-people rule: James's
    // Love Machine staircase story (S03E08 00:23:29, he says himself it needs cutting) and the "hots for" line (00:24:37).
    maxPerGuest: 3,
  },
  // Batch 10 (daily run 29 Nov 2026): Ellen DeGeneres to Barbra Streisand, the last of the top 100 strictly by mentions
  // (Serge Becker already has his page). Every mention is a quote box (Lisa, 28 Nov 2026), except lines left out under the
  // living-people rule: Musto's lesbian-bar call (S01E02 00:24:33), the outing-poster names other than Ellen (S02E08
  // 00:53:48), "a little lecherous" and what James thought Tony wanted (S01E03 00:20:43-00:21:04), Claus von Bulow at the
  // Warhol memorial (S01E03 00:41:42), and Lauren on why Galliano left Dior (S04E06 00:34:42).
  // Facts: Wikipedia "Andre Walker (designer)", "Tony Shafrazi Gallery"; Sotheby's "Tony Shafrazi: A Moment in Time" (2022).
  "ellen-degeneres": {
    first: "Ellen",
    story:
      "The comedian whose coming out in 1997 changed American TV. Michael Musto remembers her and Anne Heche turning up hand in hand at a premiere while the papers still wrote good friends, and James counts her among the stars the activists wanted out, who later became their friends.",
    timeline: [
      ["1958", "Born 26 January in Metairie, Louisiana"],
      ["1994", "Her sitcom Ellen starts on ABC"],
      ["1997", "Comes out, on the cover of Time and in her own show; with Anne Heche at premieres"],
      ["2003", "The voice of Dory in Finding Nemo"],
      ["2003", "The Ellen DeGeneres Show starts, and runs until 2022"],
      ["2008", "Marries Portia de Rossi"],
      ["2016", "Presidential Medal of Freedom"],
    ],
    liftedUp: [],
    rooms: [],
    // Living people baseline, run 17 Dec 2026: videos found on YouTube, each one checked as embeddable (oEmbed); `at` = the A–Z places it names.
    videos: [
      { id: "xlzR4sBMUx8", title: "Ellen on coming out in The Puppy Episode, 1997 (Entertainment Tonight)" },
      { id: "MOc-r2STjJ0", title: "Ellen's first monologue on The Ellen DeGeneres Show, 2003 (TheEllenShow)" },
      { id: "Xi3xJqvvJB4", title: "Finding Nemo (2003), the trailer: Ellen is Dory" },
      { id: "byKpl-C30Eg", title: "Ellen receives the Presidential Medal of Freedom, 2016 (ABC News)", at: ["White House"] },
    ],
    workVideos: { "The Puppy Episode": "xlzR4sBMUx8", "The Ellen DeGeneres Show": "MOc-r2STjJ0", "Finding Nemo": "Xi3xJqvvJB4" },
    said: [
      { episode: "s01e02", who: "Michael Musto", time: "00:24:22", quote: "Ellen and Anne, remember Ellen DeGeneres and Anne Heche? They showed up hand in hand at a premiere, and the media just wrote, oh, good friends, Ellen and Anne. It's like, no, not good friends, they're holding hands." },
      { episode: "s02e08", who: "James St. James", time: "00:53:48", quote: "Around that time there were those posters all over the East Village and West Village, and it was Rosie and Ellen." },
      { episode: "s02e08", who: "James St. James", time: "00:56:02", quote: "It's funny though, of those people that you and Musto and everybody were wanting to come out, like Rosie and Ellen and even Liz Smith, they all eventually came to, not forgive, but even befriend you guys." },
    ],
  },
  "tony-shafrazi": {
    first: "Tony",
    story:
      "The SoHo art dealer who gave Keith Haring his first one-man show and put Warhol and Basquiat's paintings together. James remembers him ditching Andy at the door of Area to have breakfast at 103 with him and Lisa Edelstein, and Brad Gooch tells how he set Keith up with a secret studio in Tribeca.",
    timeline: [
      ["1960s", "Born in Abadan, Iran; studies art in London, at the Royal College of Art until 1967"],
      ["1969", "Moves to New York and teaches at the School of Visual Arts"],
      ["1979", "Opens his first New York gallery, in his apartment"],
      ["1982", "Keith Haring's first one-man show, on the CBS Evening News"],
      ["1983", "Champion: Basquiat, Haring and Kenny Scharf together"],
      ["1985", "The Warhol and Basquiat paintings, with the boxing poster"],
      ["Late 1980s", "Sets Keith Haring up with a secret studio in Tribeca"],
      ["2014", "The gallery closes"],
    ],
    liftedUp: ["Keith Haring", "Jean-Michel Basquiat", "Kenny Scharf"],
    rooms: ["Area"],
    // Living people baseline, run 17 Dec 2026: videos found on YouTube, each one checked as embeddable (oEmbed); `at` = the A–Z places it names.
    videos: [
      { id: "0tnMoZYcn5Y", title: "Keith Haring's 20th anniversary show at the Tony Shafrazi Gallery (Hrag Vartanian)", at: ["Tony Shafrazi Gallery"] },
      { id: "vPzrViiWNCk", title: "Tony Shafrazi speaks at the Children of Armenia Fund gala (COAF)" },
    ],
    workVideos: { "Tony Shafrazi Gallery": "0tnMoZYcn5Y" },
    said: [
      { episode: "s01e03", who: "James St. James", time: "00:20:03", quote: "We were going to breakfast at 103, and as we're walking out, Andy Warhol is walking in with Tony Shafrazi. Tony Shafrazi was the great art gallery owner, he made or broke artists, Jean-Michel Basquiat and Keith Haring. Very, very imposing. We introduced ourselves to Tony, and then Tony ditches Andy and says he's going to come to breakfast with you and me at 103." },
      { episode: "s05e05", who: "Brad Gooch", time: "00:45:12", quote: "Finally, he goes with Tony Shafrazi, has his first one-person show. And the show is enough unlike any other that it's covered on the CBS Evening News with Dan Rather." },
      { episode: "s05e05", who: "James St. James", time: "00:49:26", quote: "This Tony Shafrazi show, where it's Warhol and Basquiat and they do the boxing thing - I was there. I remember that show so vividly. It was the most fabulous thing I'd ever seen. People's jaws dropped." },
      { episode: "s05e05", who: "Brad Gooch", time: "01:10:10", quote: "So he gets a secret studio Tony Shafrazi sets up for him in Tribeca, and he does these ten big paintings. Some of his best work." },
      { episode: "s04e10", who: "James St. James", time: "01:07:13", quote: "Tracey has a funny story about you scaring Andy Warhol at a Tony Shafrazi. He thought you were some crazed hippie." },
    ],
    maxPerGuest: 3,
  },
  "francesco-clemente": {
    first: "Francesco",
    story:
      "The Neapolitan painter of the downtown art boom. Eric Goode got him into the one photo with everybody for Area's Art invitation, he painted for Steve Rubell's Palladium, and James finds him in the front pew at Warhol's memorial and his paintings in Great Expectations.",
    timeline: [
      ["1952", "Born in Naples"],
      ["Early 1980s", "Moves to New York, one of Italy's new painters of the Transavanguardia"],
      ["1984", "Paints together with Andy Warhol and Jean-Michel Basquiat"],
      ["1985", "Art for the Palladium, beside Basquiat, Haring and Kenny Scharf"],
      ["1987", "In the front pew at Andy Warhol's memorial"],
      ["1998", "His paintings in Great Expectations"],
    ],
    liftedUp: [],
    rooms: ["Area", "Palladium"],
    // On film (Lisa, 13 Dec 2026: "combine 'xxx work' ... apply
    // to all"): work beside On film. Embeddable, checked with YouTube oEmbed 15 Dec 2026.
    videos: [
      { id: "xR_FnrMMgns", title: "Artist Corner: Francesco Clemente (Nita Mukesh Ambani Cultural Centre)" },
      { id: "W-iVvfPqqYU", title: "Francesco Clemente: Sleep of Reason (Art Basel)" },
      { id: "_BPENkbxHG8", title: "Francesco Clemente at the Schirn Kunsthalle Frankfurt" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLSC8L_RpGpy0",
    said: [
      { episode: "s03e06", who: "Eric Goode", time: "00:18:59", quote: "I don't think there's ever been a photo that I know of in New York where all of those people came together: Francesco Clemente and Julian Schnabel and Keith Haring and Kenny Scharf and Jean-Michel Basquiat, where you had that many people together that didn't necessarily all like one another." },
      { episode: "s03e06", who: "Eric Goode", time: "00:22:49", quote: "He did the Mike Todd Room with Jean-Michel Basquiat and the Keith Haring on the dance floor and the Kenny Scharf and the Francesco Clemente. And so he set a bigger, better mousetrap." },
      { episode: "s06e07", who: "James St. James", time: "00:08:49", quote: "We're going to have Kenny Scharf and Keith Haring and Jean-Michel Basquiat and Francesco Clemente. The idea that they were going to be the nightclub of the 80s." },
      { episode: "s05e05", who: "Brad Gooch", time: "00:45:12", quote: "You have hundreds of these kids coming in who've been doing street art. And you have established artists like Clemente and Roy Lichtenstein." },
      { episode: "s01e03", who: "James St. James", time: "00:41:42", quote: "Yoko Ono spoke. Cornelia Guest, Viva, Baby Jane Holzer and Brigid Polk were in the front pew, with Keith Haring, Jean-Michel Basquiat and Francesco Clemente." },
      { episode: "s05e01", who: "James St. James", time: "00:00:27", quote: "The 1997 version of Great Expectations, with Anne Bancroft and Gwyneth Paltrow, and those fantastic Francesco Clemente paintings." },
    ],
    maxPerGuest: 3,
  },
  "andre-walker": {
    first: "Andre",
    story:
      "The designer who started as a Brooklyn schoolboy. He hung out at Susanne Bartsch's shop every day while his mother rang to ask if he was there, Paper championed him with the young Marc Jacobs, and he went on to show in Paris and work with Comme des Garcons.",
    timeline: [
      ["1965", "Born in London; moves to Brooklyn at 10"],
      ["1980", "First fashion show at 15, at the Oasis club in Brooklyn"],
      ["1983", "Known for his pantskirt while still at Brooklyn Technical High School"],
      ["1986", "His own fashion show at the Palladium"],
      ["1989", "Designs the women's collection at WilliWear"],
      ["1991-1995", "Five collections in Paris"],
      ["2017", "Shows at the Musee des Arts Decoratifs in Paris, from his 1982-1986 clothes"],
      ["2025", "The Isabel Toledo Board of Directors' Tribute at the CFDA Fashion Awards"],
    ],
    liftedUp: [],
    rooms: ["Susanne Bartsch", "Paper", "Palladium"],
    // Living people baseline, run 17 Dec 2026: videos found on YouTube, each one checked as embeddable (oEmbed); `at` = the A–Z places it names.
    videos: [
      { id: "kRqI4xbFnsQ", title: "Andre Walker receives the Isabel Toledo Board of Directors' Tribute, CFDA Fashion Awards 2025 (CFDA)" },
    ],
    said: [
      { episode: "s02e03", who: "Susanne Bartsch", time: "00:13:44", quote: "Like Andre Walker, his mother used to call. She knew he would be at my store. Every day Andre Walker would come hang out. He was at school and then he didn't go home. And the mother would call, is Andre here? She worried about him." },
      { episode: "s02e05", who: "James St. James", time: "00:28:19", quote: "You were working at Pat Field's when your modelling first started taking off. And I think your first one was Andre Walker, right?" },
      { episode: "s04e02", who: "James St. James", time: "00:21:33", quote: "I do remember so much in the eighties, it was Andre Walker, young Marc Jacobs. It was about people with a downtown vision." },
    ],
  },
  "john-galliano": {
    first: "John",
    story:
      "The designer behind some of Susanne Bartsch's looks, and Lauren Ezersky's favourite: she wears his Margiela on the show and chased him to his hotel for an interview. Daphne Guinness says he is back and amazing, and James thinks he was Charles James reincarnated.",
    timeline: [
      ["1960", "Born in Gibraltar; grows up in London"],
      ["1984", "Les Incroyables, his graduate collection at Central Saint Martins"],
      ["1995", "Head designer at Givenchy"],
      ["1996", "Head designer at Christian Dior, until 2011"],
      ["2000s", "Seen at Nag Nag Nag in London"],
      ["2014", "Creative director of Maison Margiela"],
    ],
    liftedUp: [],
    rooms: ["Nag Nag Nag", "Dior", "Maison Margiela"],
    // Living people baseline, run 17 Dec 2026: videos found on YouTube, each one checked as embeddable (oEmbed); `at` = the A–Z places it names.
    videos: [
      { id: "_CcKquo8ft4", title: "John Galliano's Dior debut, Spring 1997 haute couture (Videofashion)" },
      { id: "FG5plhDrHsM", title: "Givenchy by John Galliano, Fall 1996 couture, Paris (Fashion Channel)", at: ["Paris"] },
      { id: "lmkjYQ1fkEM", title: "Maison Margiela Artisanal by John Galliano, Spring 2024, the whole show (FF Channel)" },
    ],
    workVideos: { "Dior": "_CcKquo8ft4", "Givenchy": "FG5plhDrHsM", "Maison Margiela": "lmkjYQ1fkEM" },
    said: [
      { episode: "s04e06", who: "Lauren Ezersky", time: "00:01:24", quote: "Today I'm wearing Margiela, which is designed by Galliano, who I'm still obsessed with." },
      { episode: "s04e06", who: "Lauren Ezersky", time: "00:03:53", quote: "Everybody wants to interview McQueen. Everybody wants to interview Galliano. So I just went through him. He told me where he was staying. I called him up every hour on the hour at the hotel. I said, I'm coming over with a camera. And we just did a really great interview." },
      { episode: "s02e03", who: "James St. James", time: "00:52:26", quote: "So many of your outfits are Zaldy and Mr. Pearl and Gaultier and Galliano, and these geniuses that you've surrounded yourself with." },
      { episode: "s04e01", who: "Daphne Guinness", time: "01:03:22", quote: "You can't get those sequins anymore. People don't cut on the bias. I loved John Galliano's last collection. He's back, and he is amazing. There are very, very few people like that." },
      { episode: "s04e01", who: "James St. James", time: "01:03:45", quote: "I do think that Galliano was reincarnated from Charles James or someone like that." },
      { episode: "s03e09", who: "Cat Marnell", time: "00:14:38", quote: "It was the big Vogue cover with Courtney Love, and I guess maybe it was John Galliano, I don't know who really teamed up to try to save her reputation." },
      { episode: "s05e02", who: "Jodie Harsh", time: "00:15:56", quote: "You'd get Boy George, Pete Burns, Alexander McQueen, Galliano. It was really quite fabulous." },
    ],
  },
  "barbra-streisand": {
    first: "Barbra",
    story:
      "The singer who got her start at the Bon Soir, Brian Belovitch says, and turned down It's Raining Men before Martha Wash sang it. The Pyramid's Night of a Thousand Barbras gave Chi Chi Valenti and Johnny Dynell the name for their Night of a Thousand Stevies.",
    timeline: [
      ["1942", "Born 24 April in Brooklyn"],
      ["1960", "Starts singing at the Bon Soir on West 8th Street"],
      ["Nov 1962", "Three nights taped at the Bon Soir for her first album; Columbia shelves it until 2022 (Live at the Bon Soir)"],
      ["1964", "Funny Girl on Broadway"],
      ["1969", "Oscar for the film of Funny Girl"],
      ["1982", "Turns down It's Raining Men, Paul Jabara tells Martha Wash"],
      ["2023", "My Name Is Barbra, her memoir"],
    ],
    liftedUp: [],
    rooms: ["Bon Soir", "Pyramid Club"],
    said: [
      { episode: "s02e10", who: "Brian Belovitch", time: "00:11:33", quote: "The Bon Soir was a tiny little club on 8th Street. You would go down the stairs and there was a little postage-size dance floor and a little stage. It was in the basement. And Barbra Streisand, Woody Allen, Joan Rivers all got their start there." },
      { episode: "s03e02", who: "Martha Wash", time: "00:17:35", quote: "He said that Barbra Streisand turned it down. Donna Summer turned it down, Diana Ross turned it down, Cher turned it down. Thinking about it 40 years later, stop and think about Barbra Streisand singing It's Raining Men. Just use your imagination." },
      { episode: "s06e03", who: "Johnny Dynell", time: "00:56:39", context: "Johnny on where Night of a Thousand Stevies got its name", quote: "The name was kind of a takeoff on the Pyramid's Night of a Thousand Barbras. In our world, that night was as big as the White Party or the Black Party." },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLfpDQJj-RrH0",
    videos: [
      { id: "LppNu9vkQfA", title: "Cry Me a River, live at the Bon Soir, 5 Nov 1962 (Columbia)", at: ["Bon Soir"] },
      { id: "6G_YDOof7Ls", title: "I Stayed Too Long at the Fair, live at the Bon Soir, 7 Nov 1962 (Columbia)", at: ["Bon Soir"] },
      { id: "qzOFC4XiqL0", title: "Funny Girl (1968) - the trailer" },
      { id: "51Kzvo7UFuo", title: "Funny Girl (1968) - I'm the Greatest Star (Movieclips)" },
    ],
    workVideos: { "Barbra Streisand – Live at the Bon Soir": "LppNu9vkQfA", "Bon Soir": "6G_YDOof7Ls", "Funny Girl": "qzOFC4XiqL0" },
  },
  // The four short ones from the top 100 (Lisa, 29 Nov 2026: "yes" to full pages for them anyway). Every usable mention
  // from the Mac transcripts. Left out under the living-people rule: Sharon Osbourne's thong question (S04E08 00:50:21),
  // Bebe on Steven Tyler's drug use at the time (S04E03 01:06:52), James on "the sex part" with the men in Bebe's life
  // (00:37:30), the open relationship (00:35:35), the Riot House spat when Todd left (00:49:50, 00:52:20), Bebe on
  // "guys from Todd's generation" holding grudges (01:03:07), Iggy at 51 Horatio Street (00:34:10, 00:34:57) and Man
  // Parrish's remark about Gloria Gaynor's body (S03E04 00:25:04, only his session-player line is kept).
  "kelly-osbourne": {
    first: "Kelly",
    story:
      "Ozzy and Sharon's daughter, who grew up on MTV in The Osbournes and walked for Heatherette. Richie Rich remembers her backstage with Naomi Campbell and a voiceless Miss Piggy, and Sharon ringing from London before the show.",
    timeline: [
      ["1984", "Born 27 October in London"],
      ["2002", "The Osbournes starts on MTV, and her first single, Papa Don't Preach"],
      ["2003", "Changes, a duet with her father Ozzy, goes to number one in the UK"],
      ["2000s", "Walks for Heatherette in New York, with Naomi Campbell"],
      ["2010", "Joins Fashion Police with Joan Rivers"],
    ],
    liftedUp: [],
    rooms: ["Heatherette", "Polo Jeans"],
    also: { heading: "In the Heatherette show", names: ["Naomi Campbell", "Miss Piggy", "Richie Rich"] },
    // Living people baseline, run 17 Dec 2026: videos found on YouTube, each one checked as embeddable (oEmbed); `at` = the A–Z places it names.
    videos: [
      { id: "w15conCdvWQ", title: "Boy George joins a very colourful camp show by Heatherette (AP Archive)" },
      { id: "DunbWiCEvgU", title: "Kelly Osbourne - Papa Don't Preach (2002)", kind: "Music video" },
      { id: "ZLyWIkMdoS4", title: "Ozzy & Kelly Osbourne - Changes (2003)", kind: "Music video" },
      { id: "dSmpj4yAfuA", title: "The Osbournes on MTV, the opening and the first episode, 2002" },
    ],
    workVideos: { "Heatherette": "w15conCdvWQ", "Kelly Osbourne – 'Papa Don't Preach'": "DunbWiCEvgU", "Ozzy & Kelly Osbourne – 'Changes'": "ZLyWIkMdoS4", "The Osbournes": "dSmpj4yAfuA" },
    said: [
      { episode: "s04e08", who: "Richie Rich", time: "00:48:50", quote: "And then Kelly Osbourne and Sharon Osbourne called me backstage because she was in London. And Kelly was with me. And we were actually interviewing with Naomi and Miss Piggy because Miss Piggy had no voice. So I told Naomi and Kelly, I'm like, Piggy can't talk." },
      { episode: "s04e08", who: "Richie Rich", time: "00:49:54", quote: "Kelly's like, I don't understand. Naomi got the memo. And so we're on Entertainment Tonight. It's like, and Heatherette's here with Miss Piggy." },
      { episode: "s04e08", who: "Richie Rich", time: "00:50:08", quote: "So I'm talking to Piggy, and Naomi's like, Piggy darling, you're so glamorous. And Kelly looks right down at the Muppeteer and goes, why can't she talk?" },
      { episode: "s04e08", who: "Richie Rich", time: "00:50:21", context: "Sharon Osbourne rings from London as the show starts", quote: "She's so sweet. She's in the Rita Hayworth inspired red satin dress. And she was. And she looked fabulous." },
    ],
    maxPerGuest: 4,
  },
  "steven-tyler": {
    first: "Steven",
    story:
      "The Aerosmith singer, one of the big rockers Michael Schmidt dressed when he moved to LA. He is Liv Tyler's father: Bebe Buell raised Liv as Todd Rundgren's daughter, and it became public in 1991.",
    timeline: [
      ["1948", "Born 26 March in Yonkers, New York"],
      ["1970", "Aerosmith starts in Boston"],
      ["1973", "Dream On, on Aerosmith's first album"],
      ["1977", "His daughter Liv is born, raised as Todd Rundgren's"],
      ["1986", "Walk This Way again, with Run-DMC"],
      ["Late 1980s", "Michael Schmidt makes his stage clothes in LA"],
      ["1991", "It becomes public that he is Liv's father"],
      ["1998", "I Don't Want to Miss a Thing, for Armageddon with Liv in the film: number one in America"],
      ["2001", "Rock and Roll Hall of Fame with Aerosmith"],
    ],
    liftedUp: [],
    rooms: ["Aerosmith"],
    also: { heading: "Family and friends on the show", names: ["Bebe Buell", "Liv Tyler", "Todd Rundgren", "Michael Schmidt"] },
    // Living people baseline, run 17 Dec 2026: videos found on YouTube, each one checked as embeddable (oEmbed); `at` = the A–Z places it names.
    videos: [
      { id: "HJ37txjGOGE", title: "Steven Tyler and Bebe Buell: Train Kept A-Rollin'" },
      { id: "Kuw4unET_7Y", title: "Aerosmith" },
      { id: "4B_UYYPb-Gk", title: "Run-DMC - Walk This Way ft. Aerosmith (1986): Steven breaks through the wall", kind: "Music video" },
      { id: "JkK8g6FMEXE", title: "Aerosmith - I Don't Want to Miss a Thing (1998), from Armageddon", kind: "Music video" },
      { id: "aU44W5W9lqg", title: "Aerosmith - Dream On, live in Sunrise, Florida, 2004", kind: "On stage" },
    ],
    workVideos: { "Aerosmith": "Kuw4unET_7Y", "Aerosmith – 'Dream On'": "aU44W5W9lqg", "Run-DMC – 'Walk This Way'": "4B_UYYPb-Gk", "Aerosmith – 'I Don't Want to Miss a Thing'": "JkK8g6FMEXE" },
    said: [
      { episode: "s02e06", who: "Michael Schmidt", time: "00:27:30", quote: "So I moved to LA and start doing clothing for all of the big rockers of the day. And this is like Steven Tyler. This is Guns N' Roses." },
      { episode: "s04e03", who: "James St. James", time: "00:00:09", context: "James introduces Bebe Buell", quote: "Steven Tyler of Aerosmith, with whom she has a lovely daughter, Liv." },
      { episode: "s04e03", who: "Bebe Buell", time: "01:05:53", quote: "And then it became public in 1991 that Liv Tyler was Liv Tyler and not Liv Rundgren. So therefore, I had to give up what I was doing in the arena of entertainment for a little while. And I had to put on that momager hat." },
      { episode: "s04e03", who: "James St. James", time: "01:06:31", quote: "The scandal was in a nutshell that you were raising Liv as Todd's child and Liv didn't know until she met Steven Tyler that Steven was her father." },
    ],
  },
  "gloria-gaynor": {
    // Tour dates: gloriagaynor.com/tour + Bandsintown, 13 Dec 2026; checked again 17 Dec 2026 on gloriagaynor.com/tour (cruise,
    // Peru, Mexico and Spain added; her site names the Spanish date "Manresa" but the Sons del Món festival is in Roses); checked
    // again 24 Dec 2026 on gloriagaynor.com/tour (The Ritz Theatre, Elizabeth NJ, 21 March added). Kept up to date by the weekly
    // tour check (/mnt/project-files/tours/RUNBOOK.md, Lisa 13 Dec 2026).
    tour: {
      name: "Live 2027",
      note: "A disco cruise from Fort Lauderdale in February 2027, a night in her home state of New Jersey in March, Dublin's 3Arena in April, Lima in May, three Mexican cities in June, then Bologna and Spain's Sons del Món festival in July.",
      tickets: "https://www.gloriagaynor.com/tour",
      site: "https://www.gloriagaynor.com/",
      dates: [
        ["2027-02-21", "Fort Lauderdale, FL", "The Ultimate Disco Cruise"],
        ["2027-03-21", "Elizabeth, NJ", "The Ritz Theatre"],
        ["2027-04-11", "Dublin, Ireland", "3Arena"],
        ["2027-05-15", "Lima, Peru", "Círculo Militar del Perú - Sede Salaverry"],
        ["2027-06-09", "Mexico City, Mexico", "El Foro"],
        ["2027-06-11", "Puebla, Mexico", "Auditorio CCU BUAP"],
        ["2027-06-13", "Querétaro, Mexico", "Auditorio Josefa Ortiz de Domínguez"],
        ["2027-07-07", "Bologna, Italy", "Sequoie Music Park - Parco Caserme Rosse"],
        ["2027-07-10", "Roses, Spain", "Festival Sons del Món"],
      ],
    },
    first: "Gloria",
    story:
      "The disco queen of I Will Survive. She came down to sing at Peter Gatien's Florida club, Rum Bottoms, and Man Parrish played all the keyboards on I Am What I Am. At a dinner in Paris, James did poppers while she sang I Will Survive, and she left in tears.",
    timeline: [
      ["1943", "Born 7 September in Newark, New Jersey"],
      ["1974", "Never Can Say Goodbye, a hit in the first discos"],
      ["Late 1970s", "Sings at Rum Bottoms, Peter Gatien's club in Florida"],
      ["1978", "I Will Survive"],
      ["1980", "Grammy for Best Disco Recording"],
      ["1983", "I Am What I Am, with Man Parrish on keyboards"],
      ["2020", "A Grammy for Testimony, Best Roots Gospel Album"],
    ],
    liftedUp: [],
    rooms: ["Rum Bottoms"],
    also: { heading: "On the show with her", names: ["Peter Gatien", "Man Parrish", "Grace Jones", "Sister Sledge"] },
    // Living people baseline, run 17 Dec 2026: videos found on YouTube, each one checked as embeddable (oEmbed); `at` = the A–Z places it names.
    videos: [
      { id: "6dYWe1c3OyU", title: "Gloria Gaynor: I Will Survive" },
      { id: "zreTvtpTeoU", title: "Gloria Gaynor: I Am What I Am" },
      { id: "CBFuEBWnV_s", title: "Gloria Gaynor - Never Can Say Goodbye (1974, the single)" },
      { id: "Yr17c7mKegU", title: "Gloria Gaynor on her gospel album Testimony (LifeMinute)" },
    ],
    workVideos: { "Gloria Gaynor – 'I Will Survive'": "6dYWe1c3OyU", "Gloria Gaynor – 'I Am What I Am'": "zreTvtpTeoU", "Gloria Gaynor – 'Never Can Say Goodbye'": "CBFuEBWnV_s", "Gloria Gaynor – Testimony": "Yr17c7mKegU" },
    said: [
      { episode: "s01e04", who: "James St. James", time: "00:13:50", context: "James to Peter Gatien about his Florida club", quote: "And you had Grace Jones and Sister Sledge. Gloria Gaynor came down there." },
      { episode: "s03e04", who: "James St. James", time: "00:24:42", quote: "There's also a lot of disco stars going in there where you have Gloria Gaynor and you did I Am What I Am, the great disco classic." },
      { episode: "s03e04", who: "Man Parrish", time: "00:25:04", quote: "I did all the keyboards on I Am What I Am. I was hired as a session player." },
      { episode: "s02e07", who: "James St. James", time: "00:24:04", context: "A dinner in Paris with Jenny Talia", quote: "And for some reason, I said to Gloria, it's always been my disco dream to do poppers while you sing I Will Survive." },
      { episode: "s02e07", who: "James St. James", time: "00:24:21", quote: "And Gloria Gaynor burst into tears and said, I'm a Christian woman, I'm a good Christian woman, and ran out horrified that we had completely destroyed the dinner party." },
      { episode: "s02e07", who: "Jenny Talia", time: "00:24:39", quote: "What we think is like entertaining, and like just bringing it up a notch, is actually offensive to some people. I learned that in my older days." },
    ],
    maxPerGuest: 4,
  },
  "todd-rundgren": {
    // Tour dates: Bandsintown artist page + own site/news, 13 Dec 2026; checked again 17 Dec 2026: five New Zealand dates
    // (aucklandnz.com, JamBase) and the '70s Rock & Romance Cruise (Ultimate Classic Rock, 10 Nov 2026) added; checked again
    // 24 Dec 2026: Portugal 28 June = opening night of Festival Jardins do Marquês, Oeiras, opening for Toto (Time Out Lisboa +
    // Songkick). Not added (one source only): a second Bensalem night 28 Mar. Kept up to date by the weekly tour check
    // (/mnt/project-files/tours/RUNBOOK.md, Lisa 13 Dec 2026).
    tour: {
      name: "Damned If I Do Tour",
      note: "New Zealand over New Year, a spring 2027 run across the US, then UK and Irish arenas in June 2027 with Toto and his first show in Portugal.",
      tickets: "https://www.tr-i.com/",
      site: "https://www.tr-i.com/",
      dates: [
        ["2026-12-30", "Queenstown, New Zealand", "Yonder"],
        ["2027-01-02", "Blackmount, New Zealand", "Revitalize Festival"],
        ["2027-01-05", "Christchurch, New Zealand", "A Rolling Stone"],
        ["2027-01-07", "Wellington, New Zealand", "San Fran"],
        ["2027-01-09", "Auckland, New Zealand", "The Tuning Fork"],
        ["2027-03-13", "Fort Lauderdale, FL", "'70s Rock & Romance Cruise (13-20 March)"],
        ["2027-03-20", "Orlando, FL", "The Plaza Live"],
        ["2027-03-22", "Ponte Vedra Beach, FL", "Ponte Vedra Concert Hall"],
        ["2027-03-24", "Annapolis, MD", "Rams Head On Stage"],
        ["2027-03-25", "New Haven, CT", "Shubert Theatre"],
        ["2027-03-27", "Bensalem, PA", "Parx Xcite Center"],
        ["2027-03-30", "New York, NY", "City Winery New York City"],
        ["2027-03-31", "New York, NY", "City Winery New York City"],
        ["2027-04-02", "Derry, NH", "Tupelo Music Hall"],
        ["2027-04-03", "Woodstock, NY", "Bearsville Theater"],
        ["2027-04-05", "Boston, MA", "The Wilbur"],
        ["2027-04-07", "Huntington, NY", "The Paramount"],
        ["2027-04-08", "Easton, PA", "State Theatre Center for the Arts"],
        ["2027-04-10", "Kent, OH", "The Kent Stage"],
        ["2027-04-11", "Joliet, IL", "Rialto Square Theatre"],
        ["2027-04-13", "Waukee, IA", "Vibrant Music Hall"],
        ["2027-04-14", "Kansas City, MO", "The Midland Theatre"],
        ["2027-04-16", "Memphis, TN", "Graceland Soundstage"],
        ["2027-04-18", "Knoxville, TN", "Bijou Theatre"],
        ["2027-04-19", "Nashville, TN", "Ryman Auditorium"],
        ["2027-06-16", "Dublin, Ireland", "3Arena"],
        ["2027-06-17", "Cork, Ireland", "Live At The Marquee"],
        ["2027-06-19", "Glasgow, UK", "OVO Hydro"],
        ["2027-06-20", "Manchester, UK", "AO Arena"],
        ["2027-06-22", "Birmingham, UK", "bp pulse LIVE"],
        ["2027-06-24", "Cardiff, UK", "Utilita Arena Cardiff"],
        ["2027-06-25", "London, UK", "OVO Arena Wembley"],
        ["2027-06-28", "Oeiras, Portugal", "Festival Jardins do Marquês (with Toto)"],
      ],
    },
    first: "Todd",
    story:
      "The musician and producer who was Bebe Buell's partner through the 1970s. He took her to dinner at Max's, sat with her in the second row for Ziggy Stardust at Radio City, and jammed with Eric Clapton at Madison Square Garden. Liv was raised as his daughter, and Bebe says her door is always open.",
    timeline: [
      ["1948", "Born 22 June in Upper Darby, Pennsylvania"],
      ["1967", "Starts the Nazz in Philadelphia"],
      ["1972", "Hello It's Me, on Something/Anything?"],
      ["1972", "Dinner at Max's Kansas City with Bebe Buell"],
      ["1973", "Produces the New York Dolls' first album"],
      ["1974", "Jams with Eric Clapton at Madison Square Garden"],
      ["1977", "Produces Meat Loaf's Bat Out of Hell; Liv is born and raised as his daughter"],
      ["1986", "Produces XTC's Skylarking at his studio in Woodstock"],
      ["2021", "Rock and Roll Hall of Fame"],
    ],
    liftedUp: [],
    rooms: ["Max's Kansas City", "Radio City Music Hall", "Madison Square Garden"],
    also: { heading: "On the show with him", names: ["Bebe Buell", "Liv Tyler", "Steven Tyler", "David Bowie", "John Lennon", "Eric Clapton"] },
    // Living people baseline, run 17 Dec 2026: videos found on YouTube, each one checked as embeddable (oEmbed); `at` = the A–Z places it names.
    videos: [
      { id: "XGcqnb0LFTw", title: "Hello It's Me: Todd Rundgren on The Midnight Special" },
      { id: "xoX52Sua8Oc", title: "Todd Rundgren - I Saw the Light (1972)" },
      { id: "HmCOXpEELa8", title: "The making of Something/Anything? (Rock Essentials With Tim)" },
      { id: "3QGMCSCFoKA", title: "Meat Loaf - Bat Out of Hell (1977), produced by Todd" },
      { id: "7iMrS8O_c_g", title: "Todd Rundgren goes into the Rock and Roll Hall of Fame, 2021 (Tuning in With Thom Jennings)" },
    ],
    workVideos: { "Todd Rundgren – Something/Anything?": "HmCOXpEELa8", "Meat Loaf – Bat Out of Hell": "3QGMCSCFoKA" },
    said: [
      { episode: "s04e03", who: "Bebe Buell", time: "00:10:27", context: "Bebe's first dinner at Max's Kansas City", quote: "And I just remember, as I left, I looked to the left, and I saw this red room. And I went, Oh, I belong in there. So I turned around and went back to the table. And I said to Todd, shouldn't we be sitting back there? And he goes, Well, no, we're eating. That's where you sit if you want to hang out." },
      { episode: "s04e03", who: "Bebe Buell", time: "00:29:59", quote: "And when I finally saw Ziggy Stardust and the Spiders from Mars at Radio City Music Hall, I was in the second row with Angela and Cyrinda Foxe and Todd. It was us four. And I'll never forget it." },
      { episode: "s04e03", who: "Bebe Buell", time: "00:54:20", quote: "On July 14th, when I turned 21 years old in 1974, I didn't really get to celebrate my birthday because Todd was in the studio. Todd jammed with Eric Clapton on stage at Madison Square Garden and we all went to a party afterwards." },
      { episode: "s04e03", who: "Bebe Buell", time: "00:54:20", context: "Later the same story, at John Lennon's flat, the night Mick Jagger took her there", quote: "I even put them on the phone with Todd at a certain point. I called Todd up at the studio and I said, I have somebody I want you to say hi to. And I handed the phone to John, and they spoke to each other for a minute, because they were having a little feud in the press." },
      { episode: "s04e03", who: "Bebe Buell", time: "01:03:39", quote: "And so with Todd, I will always love him and my door will be eternally open to any kind of reconciliation. But he has a great relationship with Liv, and that's really the most important thing to me." },
      { episode: "s04e03", who: "Bebe Buell", time: "01:05:53", quote: "And then it became public in 1991 that Liv Tyler was Liv Tyler and not Liv Rundgren." },
      { episode: "s04e03", who: "Bebe Buell", time: "01:06:52", quote: "I went back to Todd. Todd took me back. It's as simple as that. We raised her as Todd's daughter. And Todd, I give him 100% props for being a father figure. He filled something for Liv. She has only fond memories of his hugs and his kisses and she loves him. And that's all that really matters." },
      { episode: "s04e03", who: "James St. James", time: "01:02:58", quote: "Can you say the same about Todd? Because that's another relationship that would take another three hours to unpack." },
    ],
    maxPerGuest: 7,
  },
  // Pages behind the top Google searches (Lisa, 27 Nov 2026: "do all the suggested updates"). Facts from the guests'
  // own words on the show and the Xenon club page; Peppo's founding from Wikipedia "Xenon (nightclub)", read 27 Nov 2026.
  // His marriage from Wikipedia "Victoria Tennant" (cites Contemporary Theatre, Film and Television, 2008), read 9 Dec 2026.
  // THE HOSTS (Lisa, 12 Dec 2026: "prepare hosts email - so let's clean up james', fenton and brady pages"): Fenton and Randy
  // get the living people baseline (Lahoma). Facts: the episodes (their own rows and words) and Wikipedia's World of Wonder
  // article (read 12 Dec 2026: founded as a label in the mid-80s, production company 1991, RuPaul's first album 1986, IDA
  // Pioneer Award 2014). Quotes from the Mac transcripts, lightly cleaned; voices only where the transcript names the guest.
  // Videos: YouTube, each description read 12 Dec 2026, all embeddable; Alig-centred tapes left out (living-people rule).
  "fenton-bailey": {
    first: "Fenton",
    story:
      "Night Fever co-host from England who met Randy Barbato at NYU film school, made records with him as the Fabulous Pop Tarts and co-founded World of Wonder, the company behind Party Monster, The Eyes of Tammy Faye and RuPaul's Drag Race. He came to New York in 1981, lived round the corner from the Mudd Club on Crosby Street, and in 1986 wrote 'Super Drag' for Graffiti magazine about the new drag he saw at the Pyramid.",
    timeline: [
      ["School days", "At boarding school in England; he remembers Pork's London run"],
      ["Oxford", "Dyes his hair electric blue with Manic Panic as a student, then back to black to be an extra in Heaven's Gate"],
      ["1981", "Arrives in New York and lives round the corner on Crosby Street; goes to the Mudd Club \"literally twice\""],
      ["Film school", "Meets Randy Barbato at NYU's graduate film school - Arnold 'Arnie' Baskin puts them in the same class"],
      ["Mid 80s", "The Fabulous Pop Tarts with Randy: the Pyramid Club basement, Danceteria, and DJing the Studio 54 album on Danceteria's fourth floor"],
      ["1985", "Nelson Sullivan films the Pop Tarts on stage with Lady Bunny at Danceteria"],
      ["1986", "Writes \"Super Drag\" for Graffiti magazine (Canada), with RuPaul and Lahoma van Zandt in the photo shoot"],
      ["1986", "With Randy, produces RuPaul's first album, Starbooty"],
      ["1988", "No record company will sign the Pop Tarts, so they start their own and sign themselves: World of Wonder"],
      ["1991", "World of Wonder becomes a production company: Manhattan Cable with Laurie Pike, and RuPaul's managers"],
      ["1998", "Party Monster: The Shockumentary, with Thairin Smothers on the team"],
      ["1999", "Helps James St. James land the book deal for Disco Bloodbath"],
      ["2000", "The Eyes of Tammy Faye"],
      ["2003", "Directs Party Monster with Randy, from James's book"],
      ["2009", "RuPaul's Drag Race starts"],
      ["2014", "The IDA Pioneer Award, with Randy"],
      ["2016", "Mapplethorpe: Look at the Pictures"],
      ["Now", "Co-host of Night Fever with James St. James and Randy Barbato"],
    ],
    liftedUp: ["RuPaul", "Thairin Smothers"],
    rooms: ["Pyramid Club", "Danceteria", "Mudd Club", "Limelight", "Hippodrome (London)", "New York University", "Club USA", "New York"],
    also: { heading: "Fenton's crowd", names: ["Randy Barbato", "James St. James", "RuPaul", "Nelson Sullivan", "Michael Musto", "Lady Bunny", "Tish & Snooky", "Gabriel Rotello", "Laurie Pike", "Thairin Smothers", "Lahoma van Zandt", "Trey Speegle"] },
    said: [
      { episode: "s06e01", who: "James St. James", time: "00:52:26", context: "James on Fenton and Randy getting him his book deal", quote: "You hooked me up with the literary agent and you got the book deal. So you have that ability in you to be the connector for people that they need. And I think people recognize that. I think Ru recognized it definitely." },
      { episode: "s01e02", who: "Michael Musto", time: "00:55:08", context: "Michael on Marc Shaiman and Scott Wittman at Club 57", quote: "That's one male duo like you two, Randy and Fenton, who showed the talent early on and both made it so big. I'm proud of you four." },
      { episode: "s01e01", who: "Dianne Brill", time: "00:20:22", context: "Randy says they always felt like outsiders, watching", quote: "Randy, you and Fenton - we would never have imagined that you didn't feel part of the inner sanctum. That is really funny." },
      { episode: "s02e09", who: "Linda Simpson", time: "00:54:07", context: "Linda on Thairin Smothers moving to LA to work for World of Wonder", quote: "I'm sure you did this for many people - give them a framework and kind of a professionalism. Bravo to you, Randy and Fenton, for saving young lives." },
      { episode: "s03e08", who: "Larry Tee", time: "00:07:33", context: "Larry on the Atlanta scene", quote: "We were from Atlanta, and Atlanta had a scene going too. If I remember, I think we got Fenton and Randy down there once to come hang out at the Bonaventure." },
      { episode: "s02e01", who: "James St. James", time: "00:48:27", context: "James, just moved to Los Angeles in 1997", quote: "I remember I had dinner with Randy and Fenton, and they gave me a copy of the album. They said, this is, you know, Ru has just done this album." },
    ],
    videos: [
      { id: "QCRKfmGvnbE", title: "Going to see Lady Bunny with the Pop Tarts at Danceteria in 1985 (Nelson Sullivan)", at: ["Danceteria"] },
      { id: "RalGPEfg-w8", title: "RuPaul and Lahoma talk drag with Fenton, for his Graffiti magazine piece (Nelson Sullivan)" },
      { id: "FYwX-j70iQ0", title: "RuPaul's rooftop photo shoot with Randy and Fenton, 1986 (Nelson Sullivan)" },
      { id: "Dd_T92H9cDY", title: "Brunch at Gabriel Rotello's with the Pop Tarts (Nelson Sullivan)" },
      { id: "hHdjkX1Z5vE", title: "An evening at Nirvana in Times Square with Randy and Fenton (Nelson Sullivan)", at: ["Times Square"] },
      { id: "0_x8LyxX4DI", title: "Fenton on Nelson Sullivan" },
      { id: "zFXQ-mgs84g", title: "Fenton and Randy on the genesis of World of Wonder (IDA Doc U)" },
      { id: "JCmx9OHeriQ", title: "Why \"World of Wonder\"? (IDA Doc U)" },
      { id: "86k5VkS6PAU", title: "Fenton and Randy on The Eyes of Tammy Faye (IDA Doc U)" },
      { id: "-KkFVTX5fhs", title: "Party Monster: behind the scenes with James St. James and Fenton (WOW Presents)" },
      { id: "-46BrbCoFFM", title: "Fenton and Randy's 2011 Outfest Achievement Award reel (WOW Presents)" },
      { id: "4AcTd4XHKO4", title: "Monica Lewinsky presents the 2014 IDA Pioneer Award to Fenton and Randy" },
      { id: "idZfwInEOZs", title: "Fenton and Randy on Mapplethorpe: Look at the Pictures (DP/30)" },
      { id: "MyDfDobLYuw", title: "Fenton and Randy on Drag Race's Emmy win, DragCon NYC 2018 (Billboard)" },
      { id: "usCQ9maUWm4", title: "The WOW Factor: Fenton and Randy in conversation (Sheffield DocFest)" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLO3fp_itfFlY",
    // World of Wonder in its own row right under Music (Lisa, 13 Dec 2026: "wow tile in works on top after music").
    workFirst: ["Music", "Production company"],
    workGroup: { "World of Wonder (WOW)": "Production company" },
    workVideos: {
      // World of Wonder as work (Lisa, 13 Dec 2026: they co-founded the production company) - the IDA "genesis" talk.
      "World of Wonder (WOW)": "zFXQ-mgs84g",
      "Graffiti magazine (Canada)": "RalGPEfg-w8",
      "Party Monster": "-KkFVTX5fhs",
      "Mapplethorpe: Look at the Pictures": "idZfwInEOZs",
      "The Eyes of Tammy Faye": "86k5VkS6PAU",
      "RuPaul's Drag Race": "MyDfDobLYuw",
      "The Fabulous Pop Tarts": "QCRKfmGvnbE",
    },
  },
  "randy-barbato": {
    first: "Randy",
    story:
      "Night Fever co-host and the singing, guitar-playing half of the Fabulous Pop Tarts, who met Fenton Bailey at NYU film school and co-founded World of Wonder with him, the company behind Party Monster, The Eyes of Tammy Faye and RuPaul's Drag Race. The Pyramid Club was their way into New York, and by day he worked at an advertising agency off Madison Avenue - 'Randy kept body and soul together', Fenton says.",
    timeline: [
      ["Film school", "Meets Fenton Bailey at NYU's graduate film school; the two skip editing class for happy hour at the Pyramid Club"],
      ["Mid 80s", "The Pyramid is their way into New York, and they find their Ninth Street apartment through Sister Dimension"],
      ["Mid 80s", "Sings and plays guitar in the Fabulous Pop Tarts; by day he works at an advertising agency off Madison Avenue"],
      ["1985", "Nelson Sullivan films the Pop Tarts on stage with Lady Bunny at Danceteria"],
      ["Mid 80s", "The Pop Tarts play Fat Tony's night at the London Hippodrome, with Fenton's father in the audience"],
      ["1986", "With Fenton, produces RuPaul's first album, Starbooty"],
      ["1988", "No record company will sign the Pop Tarts, so they start their own and sign themselves: World of Wonder"],
      ["1991", "World of Wonder becomes a production company: Manhattan Cable with Laurie Pike, and RuPaul's managers"],
      ["1997-98", "Meets Martha Wash on the set of RuPaul's \"It's Raining Men\" video"],
      ["1998", "Party Monster: The Shockumentary, with Thairin Smothers on the team"],
      ["1999", "Helps James St. James land the book deal for Disco Bloodbath"],
      ["2000", "The Eyes of Tammy Faye"],
      ["2003", "Directs Party Monster with Fenton, from James's book; on the red carpet he tells James: \"sound bites\""],
      ["2009", "RuPaul's Drag Race starts"],
      ["2014", "The IDA Pioneer Award, with Fenton"],
      ["2016", "Mapplethorpe: Look at the Pictures"],
      ["Now", "Co-host of Night Fever with James St. James and Fenton Bailey"],
    ],
    liftedUp: ["RuPaul", "Thairin Smothers"],
    rooms: ["Pyramid Club", "Danceteria", "Boy Bar", "Limelight", "Hippodrome (London)", "New York University", "New York"],
    also: { heading: "Randy's crowd", names: ["Fenton Bailey", "James St. James", "RuPaul", "Nelson Sullivan", "Michael Musto", "Lady Bunny", "Tish & Snooky", "Gabriel Rotello", "Sister Dimension", "Laurie Pike", "Thairin Smothers", "Martha Wash"] },
    said: [
      { episode: "s06e01", who: "James St. James", time: "00:02:24", context: "James on the Party Monster red carpet", quote: "Randy came up behind me and whispered in my ear. He said, sound bites, James. They want sound bites, not your life story." },
      { episode: "s01e02", who: "Michael Musto", time: "00:55:08", context: "Michael on Marc Shaiman and Scott Wittman at Club 57", quote: "That's one male duo like you two, Randy and Fenton, who showed the talent early on and both made it so big. I'm proud of you four." },
      { episode: "s01e01", who: "Dianne Brill", time: "00:20:22", context: "Randy says they always felt like outsiders, watching", quote: "Randy, you and Fenton - we would never have imagined that you didn't feel part of the inner sanctum. That is really funny." },
      { episode: "s06e01", who: "James St. James", time: "00:52:26", context: "James on Fenton and Randy getting him his book deal", quote: "You hooked me up with the literary agent and you got the book deal. So you have that ability in you to be the connector for people that they need. And I think people recognize that. I think Ru recognized it definitely." },
      { episode: "s02e09", who: "Linda Simpson", time: "00:09:13", context: "Linda before she met the three hosts", quote: "I knew who all of you were, Randy, Fenton, James, before I met you, because I was very immersed in the nightlife. Mostly as an observer - I read Details magazine religiously, Paper magazine." },
      { episode: "s03e08", who: "Larry Tee", time: "00:07:33", context: "Larry on the Atlanta scene", quote: "We were from Atlanta, and Atlanta had a scene going too. If I remember, I think we got Fenton and Randy down there once to come hang out at the Bonaventure." },
    ],
    videos: [
      { id: "QCRKfmGvnbE", title: "Going to see Lady Bunny with the Pop Tarts at Danceteria in 1985 (Nelson Sullivan)", at: ["Danceteria"] },
      { id: "FYwX-j70iQ0", title: "RuPaul's rooftop photo shoot with Randy and Fenton, 1986 (Nelson Sullivan)" },
      { id: "Dd_T92H9cDY", title: "Brunch at Gabriel Rotello's with the Pop Tarts (Nelson Sullivan)" },
      { id: "hHdjkX1Z5vE", title: "An evening at Nirvana in Times Square with Randy and Fenton (Nelson Sullivan)", at: ["Times Square"] },
      { id: "zFXQ-mgs84g", title: "Randy and Fenton on the genesis of World of Wonder (IDA Doc U)" },
      { id: "JCmx9OHeriQ", title: "Why \"World of Wonder\"? (IDA Doc U)" },
      { id: "86k5VkS6PAU", title: "Randy and Fenton on The Eyes of Tammy Faye (IDA Doc U)" },
      { id: "-46BrbCoFFM", title: "Randy and Fenton's 2011 Outfest Achievement Award reel (WOW Presents)" },
      { id: "4AcTd4XHKO4", title: "Monica Lewinsky presents the 2014 IDA Pioneer Award to Randy and Fenton" },
      { id: "idZfwInEOZs", title: "Randy and Fenton on Mapplethorpe: Look at the Pictures (DP/30)" },
      { id: "MyDfDobLYuw", title: "Randy and Fenton on Drag Race's Emmy win, DragCon NYC 2018 (Billboard)" },
      { id: "usCQ9maUWm4", title: "The WOW Factor: Randy and Fenton in conversation (Sheffield DocFest)" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLFFWLSObSQuk",
    // World of Wonder in its own row right under Music (Lisa, 13 Dec 2026: "wow tile in works on top after music").
    workFirst: ["Music", "Production company"],
    workGroup: { "World of Wonder (WOW)": "Production company" },
    workVideos: {
      "World of Wonder (WOW)": "zFXQ-mgs84g",
      "Mapplethorpe: Look at the Pictures": "idZfwInEOZs",
      "The Eyes of Tammy Faye": "86k5VkS6PAU",
      "RuPaul's Drag Race": "MyDfDobLYuw",
      "The Fabulous Pop Tarts": "QCRKfmGvnbE",
    },
  },
  "lahoma-van-zandt": {
    first: "Lahoma",
    story:
      // Whole first sentence = the Google description (search pages, 4 Dec 2026: the one long sentence was cut with "…").
      "Atlanta drag queen, Larry Tee's partner in crime, who moved to New York with RuPaul and lived with Nelson Sullivan. With Larry, Lahoma co-hosted Celebrity Club in the Tunnel basement - 'the king and queen of Manhattan', he says - and later hung up the wig for publishing.",
    timeline: [
      ["Atlanta", "Larry Tee's partner in crime"],
      ["80s", "Sings in Now Explosion and in Larry Tee's La Palace de Beauté, and plays the title role in Wayne Hollowell's film Police Lady, with RuPaul"],
      ["1987", "Moves in with Nelson Sullivan at 5 Ninth Avenue, up from Atlanta with RuPaul and Larry Tee"],
      ["Late 80s", "Co-hosts Celebrity Club in the Tunnel basement with Larry Tee"],
      ["1989", "Lahoma's last bingo night at Mars"],
      ["90s", "Busy at Disco 2000 at the Limelight; out at the Roxy with Larry Tee"],
      ["Later", "Hangs up the wig for publishing, and saves the box of archive photos"],
    ],
    liftedUp: [],
    rooms: ["Celebrity Club", "Tunnel", "Pyramid Club", "Disco 2000", "Limelight", "Roxy"],
    said: [{ episode: "s01e02", who: "Michael Musto", time: "00:38:35", quote: "Lahoma and RuPaul all moved to New York and lived with Nelson. And Lady Bunny was part of that." }],
    also: { heading: "The crowd", names: ["Nelson Sullivan", "Larry Tee", "RuPaul", "Lady Bunny", "Alexis DiBiasio", "Linda Simpson"] },
    // Living people baseline, rule 4 (Lisa, 5 Dec 2026): videos of Lahoma on YouTube, mostly Nelson Sullivan's tapes
    // (5ninthavenueproject) and Funtone's. Left out under the living-people rule: the drug and police-stop tapes.
    // Lisa's YouTube playlist, same order, PUBLIC since 6 Dec 2026 (decision card: "Make all 7 public").
    playlist: "https://www.youtube.com/playlist?list=PLHEaeVklJJTs",
    videos: [
      { id: "fG-XvXrLrIo", title: "Lahoma van Zandt sings \"Angel of the Morning\" at the Pyramid Club (1985)", at: ["Pyramid Club"] },
      { id: "dlssfzFyWdI", title: "RuPaul and Lahoma walk from Times Square to the East Village (1986)", at: ["Times Square", "East Village"] },
      { id: "QX03FQk3PMk", title: "Lahoma and RuPaul in \"Police Lady\" - the whole film" },
      { id: "ZP0BiVj1bU4", title: "Lahoma and Now Explosion, \"Nappy\" at the Pyramid Club", at: ["Pyramid Club"] },
      { id: "cr9zNp_-ttg", title: "Larry Tee's La Palace de Beauté, \"Big Daddy\" featuring Lahoma", at: ["Pyramid Club"] },
      { id: "dsAACtC1850", title: "Larry Tee, RuPaul and Lahoma at Stringfellow's", at: ["Stringfellows"] },
      { id: "dusFhgTTWAc", title: "Larry Tee and Lahoma arrive at 5 Ninth Avenue" },
      { id: "CFCUL9HyJZI", title: "Nelson Sullivan explains his camcorder trick to Lahoma" },
      { id: "RalGPEfg-w8", title: "RuPaul and Lahoma talk about drag with Fenton Bailey" },
      { id: "jo8Nd6tWrLo", title: "Lahoma and Lurleen Wallis at the Celebrity Club, 7 September 1988", at: ["Celebrity Club", "Tunnel"] },
      { id: "UgPbEWJHrLs", title: "Flloyd's 70s Show at the Tunnel (1988)", at: ["Tunnel"] },
      { id: "7IcODsQD9hM", title: "RuPaul, Lahoma and Lady Bunny model Body Map at the Love Ball", at: ["Love Ball"] },
      { id: "rpezj4Ck5JE", title: "Lahoma's Limelight Christmas", at: ["Limelight"] },
      { id: "U2DOn0j5l64", title: "A night at Mars in 1989: Lahoma's last bingo game", at: ["Mars"] },
      { id: "bYgcqSC3Dmk", title: "Larry Tee's Love Machine, \"Stomp & Twist\" with RuPaul and Lahoma" },
    ],
    workVideos: {
      "Celebrity Club": "jo8Nd6tWrLo",
      "Now Explosion": "ZP0BiVj1bU4",
      "La Palace de Beauté": "cr9zNp_-ttg",
      "Police Lady": "QX03FQk3PMk",
      "Mars": "U2DOn0j5l64",
      "Pyramid Club": "fG-XvXrLrIo",
      "Stringfellows": "dsAACtC1850",
      "The Tunnel": "UgPbEWJHrLs",
      "Love Ball": "7IcODsQD9hM",
    },
  },
  // Justine (Lisa, 12 Dec 2026: "we need to make it a proper page with pulling as much info and material as possible"):
  // Joey Arias's first drag persona - a living person page on the Lahoma baseline (a persona, like Lahoma). Sources: Joey on
  // S01E10 (00:43:37-00:47:04, Mac transcript read 12 Dec 2026); Xtra, 18 Sep 2002 ("I came up with this vixen type character
  // that night called Justine"); HuffPost "After Dark" (Justine at Bunny's Wigstock "singing a Led Zeppelin song");
  // Thotyssey, 25 Nov 2024 (Warhol's Halloween party, "the theme was drag"); Boo-Hooray item 5032 (the 1989 Graceland
  // poster, from Joey's own archive); Wikipedia "To Wong Foo" cast ("Joey Arias as Justine"). No year is known for the party.
  justine: {
    first: "Justine",
    story:
      "Joey Arias's first drag persona, a wild-haired vixen born at Andy Warhol's drag Halloween party. Joey hated drag until friends dressed him for that party; asked his name, he said Justine, and Andy, taking Polaroids, wanted to know if she was for real. Justine sang at Lady Bunny's early Wigstocks with The Pussycats - Nelson Sullivan taped it - until Bunny asked for the Billie Holiday thing instead. In 1989 a Vancouver poster still billed 'Justine / Joey Arias', and in 1995 Joey played a queen called Justine in To Wong Foo.",
    timeline: [
      ["Halloween", "Born at Andy Warhol's drag Halloween party: Joey, who couldn't stand drag, lets friends dress him and can hardly walk in the heels. Andy, taking Polaroids, asks Justine if she's for real"],
      ["80s", "Joey sees Lady Bunny's crowd at the Pyramid Club and starts to enjoy a drag show - 'a hundred dollars as a boy, a thousand dollars in drag'"],
      ["Mid-80s", "Justine & The Pussycats at one of Lady Bunny's earliest Wigstocks, taped by Nelson Sullivan - a Led Zeppelin song, Joey remembers"],
      ["Later", "Lady Bunny asks Joey for the Billie Holiday thing at Wigstock instead - the show has so many kooky acts"],
      ["1989", "Bad Boys Night Out at Graceland, Vancouver, Tuesday 15 August: 'From N.Y.C. Justine, Joey Arias appearing live'"],
      ["1995", "Joey plays a queen called Justine in To Wong Foo, Thanks for Everything! Julie Newmar"],
      ["2002", "'I came up with this vixen type character that night called Justine', Joey tells Xtra"],
    ],
    liftedUp: [],
    rooms: ["Andy Warhol's drag Halloween party", "Wigstock", "Pyramid Club"],
    // Joey's own words on S01E10, cleaned up lightly from the transcript ("Andy World" = Andy Warhol, "polar words" = Polaroids).
    said: [
      { episode: "s01e10", who: "Joey Arias", time: "00:44:47", context: "How Justine was born", quote: "The reason I got into drag was 'cause Andy Warhol had a Halloween party in drag. And that's why Justine was born." },
      { episode: "s01e10", who: "Joey Arias", time: "00:45:20", context: "Andy meets Justine", quote: "Andy was taking Polaroids. He goes, 'Oh, who are you?' I said, 'Justine.' Then he comes up to me and goes, 'Oh, are you for real?'" },
    ],
    also: { heading: "The crowd", names: ["Andy Warhol", "Lady Bunny", "Nelson Sullivan", "Billie Holiday"] },
    // Living people baseline rule 4: videos of Justine on YouTube (searched 12 Dec 2026, each description read). Nelson
    // Sullivan's Wigstock tape is the only footage that names her; the Night Fever episode is on the show's own channel.
    // Lisa's YouTube playlist, same order, PUBLIC (Voting Everyone, description with the page link), made 12 Dec 2026.
    playlist: "https://www.youtube.com/playlist?list=PLUGmZ21b_0_I",
    videos: [
      { id: "Iy_hcWUt78c", title: "Joey Arias as Justine with The Pussycats at Lady Bunny's Wigstock - taped by Nelson Sullivan", at: ["Wigstock"] },
      { id: "LDyvRW2RxJ0", title: "Night Fever S1E10: Joey Arias tells how Justine was born - the whole episode" },
      { id: "P2yNnEhsFno", title: "To Wong Foo, Thanks for Everything! Julie Newmar (1995) - the trailer; Joey plays Justine" },
    ],
    workVideos: {
      Wigstock: "Iy_hcWUt78c",
      "To Wong Foo, Thanks for Everything! Julie Newmar": "P2yNnEhsFno",
    },
  },
  // Search pages, 4 Dec 2026: Google's first click on /explore/erich-conrad. One page for "Eric" (S02E05) and "Erich" (SAME_AS in
  // entities.ts). Quotes from the Mac transcripts (read 4 Dec 2026; "Eric", "Bee Bar", "Dora" are how they heard it). Facts: New
  // York magazine's "Gay Power 101" list via BizBash (5 Mar 2001: "party promoter and Chelsea Park social director ... the man
  // behind B Bar's weekly Beige party"); The Standard, 1 Oct 2014 ("Erich Conrad Is NOT a Homophobe": Zig Zag, Thursdays at Le
  // Bain for almost three years; Beige "lasted 17 years"); Out, May 2011 ("In Memoriam: Beige, But Never Boring"). Living person:
  // the Donatella door story (S02E05 00:52:17) is left off - Connie calls it folklore.
  "erich-conrad": {
    first: "Erich",
    story:
      "New York party host who ran Beige, the Tuesday night at B Bar on the Bowery, for seventeen years. In 1990 he shared a flat on Avenue B with Connie Fleming, Mr. Pearl and Chiclet, and Connie's first door was with him; at Club USA he did the door of the Mugler room. At Beige the room mixed club kids, fashion and old legends - Lincoln met Karl Lagerfeld there, James had dinner with Taylor Mead - and, as Fenton remembers, Erich gave out a lot of free dinners. After Beige came Zig Zag, Thursdays at Le Bain.",
    timeline: [
      ["1990", "Shares a flat on Avenue B with Connie Fleming, Mr. Pearl and Chiclet; Connie does her first door with him"],
      ["Early 90s", "Does the door of the Mugler room at Club USA"],
      ["c. 1994", "Starts Beige, Tuesday nights at B Bar on the Bowery"],
      ["2001", "On New York magazine's \"Gay Power 101\" list as the man behind Beige"],
      ["2011", "Beige ends after seventeen years"],
      ["2010s", "Zig Zag, Thursday nights at Le Bain at the Standard, High Line"],
    ],
    liftedUp: ["Connie Fleming"],
    rooms: ["Beige", "Club USA", "Le Bain"], // B Bar is the Bowery Bar card, same pin as Beige: one pin
    // Living people baseline, run 1 (Lisa 5 Dec 2026: "apply baseline to all people pages"): videos found on YouTube 6 Dec 2026,
    // each description read; `at` = the A–Z places the description names (the video shows on those pages too).
    // Lisa's YouTube playlist, same order, PUBLIC since 6 Dec 2026 (decision card: "Make all 7 public").
    playlist: "https://www.youtube.com/playlist?list=PLLqaEwCmUhuU",
    videos: [
      { id: "d933RAIG-vc", title: "Walking to The World with Erich in 1985, to see Dean Johnson perform (Nelson Sullivan)", at: ["The World"] },
      { id: "hHdjkX1Z5vE", title: "An evening at Nirvana in Times Square with Randy & Fenton, Christina and Erich (Nelson Sullivan)", at: ["Times Square"] },
      { id: "_n-JIgT5eDw", title: "Sticky Vicky and Erich's birthday party at Graham's apartment in the Felt Building (Nelson Sullivan)" },
    ],
    said: [
      { episode: "s06e06", who: "Lincoln Palsgrove IV", time: "01:08:04", context: "Lincoln on his night off in the 90s", quote: "The main night that I was not working that I loved going out was Tuesday nights at Beige, Erich Conrad's Beige at B Bar... It would always be a mix of people. I remember meeting Karl Lagerfeld there and thinking, what's he doing here? And it just was a really fun night." },
      { episode: "s06e06", who: "Lincoln Palsgrove IV", time: "01:09:12", context: "Fenton: \"Erich, he did give out a lot of free dinners, didn't he?\"", quote: "He did. Bless his heart. He was a very good host." },
      { episode: "s06e06", who: "James St. James", time: "01:08:43", context: "James on Beige", quote: "I always remember having dinner with Taylor Mead there and Anthony Haden-Guest. You didn't really see legends like that anymore in the club scene." },
      { episode: "s06e02", who: "Christina Visca", time: "00:37:58", context: "Christina on the small rooms upstairs at Club USA", quote: "And then you had the beginning of Erich Conrad. He used to do the door for the Mugler Room... They started out in the small little rooms up there." },
      { episode: "s02e05", who: "Connie Fleming", time: "00:50:09", context: "James: \"You started with Erich, right? With Erich Conrad.\"", quote: "In nineteen ninety, that was my first door." },
    ],
    also: { heading: "Erich's crowd", names: ["Connie Fleming", "Mr. Pearl", "Chiclet", "Mickey Boardman", "Lincoln Palsgrove IV", "Christina Visca", "Karl Lagerfeld", "Taylor Mead", "Anthony Haden-Guest"] },
  },
  "clara-the-carefree-chicken": {
    first: "Clara",
    story:
      "Ernie Glam's Club Kid character at Disco 2000, the Wednesday party at the Limelight. As James tells it, Clara came out of her egg on the party's opening night, one of the names Michael gave his costume-shop characters. Boy Bar's drag shows gave Ernie the spark, and Clara became his 'cartoon drag' - a female character without women's clothes - go-go dancing in a cage over the dance floor. He kept her for three years, sweaty suits and all, and his show Peeew! has been looking for her ever since.",
    timeline: [
      ["Before Disco 2000", "Boy Bar's drag shows give Ernie Glam the spark"],
      ["Disco 2000 opening night", "Clara comes out of her egg at the Limelight"],
      ["The next three years", "Ernie's 'cartoon drag', go-go dancing in the cage over the floor"],
      ["Later", "Peeew!, Ernie's show, goes searching for Clara"],
    ],
    liftedUp: [],
    rooms: ["Disco 2000", "Limelight", "Boy Bar"],
    // Lines from the transcripts (Lisa, 27 Nov 2026: "quotes from people?", "give them more context"); max two per guest.
    // A host's line at S1E5 00:28:15 waits until we know whether it was Fenton or Randy.
    said: [
      { episode: "s01e05", who: "Ernie Glam", time: "00:28:50", context: "Ernie on taking the job at Disco 2000", quote: "When Michael hired me to be Clara the Chicken, I decided that this was going to be my drag persona. I used to go to Boy Bar on St. Mark's Place every Thursday to watch the drag shows, and I kind of wanted to do that, but I didn't really want to be a drag queen." },
      { episode: "s01e05", who: "James St. James", time: "00:28:27", context: "James remembers how Clara arrived", quote: "Clara the Chicken came out of her egg on the opening night of Disco 2000. There was Hans Ulrich the dog, a leather dog - Michael had just gone and gotten all these costumes from a costume shop and christened everybody." },
      { episode: "s01e05", who: "Ernie Glam", time: "00:29:30", context: "Ernie on the chicken suit", quote: "When Michael presented me with the chicken suit, I thought, okay, here's my opportunity to do a type of cartoon drag - I'm still playing a female character, but I'm not really having to wear women's clothes. The suits were so smelly, they got so sweaty... but I did it for three years. I just wanted it to be something fabulous." },
      { episode: "s01e02", who: "Michael Musto", time: "01:02:14", context: "Musto on the Limelight in the 90s", quote: "At the Limelight there was the chapel area, there was the main dance floor. And then it became Disco 2000, the big club kid party on Wednesdays, with Clara the Carefree Chicken." },
      { episode: "s01e09", who: "Moby", time: "00:07:02", context: "Moby working out when he first met James", quote: "I had just DJ'd for the first time at Limelight, and Michael took me to Peter Gatien's office... So, James, I would have definitely encountered you around the same time I met Clara the Chicken, basically." },
    ],
    // Same order as Lisa's YouTube playlist "Clara the Carefree Chicken – the AFTERPARTY playlist" (PLJqISi2pr5Qo, PRIVATE
    // 27 Nov 2026) - add playlist: "https://www.youtube.com/playlist?list=PLJqISi2pr5Qo" once she makes it public.
    videos: [
      { id: "aAYRvJGmsDQ", title: "Peeew! #90: Searching for Clara the Carefree Chicken" },
      { id: "Ir0Y0QQQnsw", title: "The Disco 2000 commercial", at: ["Disco 2000", "Limelight"] },
      { id: "Cd4kmrC_PPo", title: "Ernie Glam + Clara the Carefree Chicken in Montréal" },
      { id: "dfd6iABsJAI", title: "Peeew! #97: One step closer to finding Clara" },
      { id: "Yrln7HwA2ck", title: "Peeew! #134: Clara the Carefree Chicken sightings" },
      { id: "tLfNUMsmv-o", title: "Night Fever S1E5 - Ernie Glam (Clara comes up at 28:00)" },
    ],
    workVideos: { "Disco 2000": "Ir0Y0QQQnsw" },
    also: { heading: "Clara's flock", names: ["James St. James", "Michael Musto", "Moby", "Amanda Lepore", "Hans Ulrich", "Clara the Chicken suit", "Peeew!", "Fabulousity"] },
  },
  // The next five top-searched pages (Search Console 31 Oct - 27 Nov 2026; Lisa, 27 Nov 2026: "yes"). Quotes follow from
  // the transcripts on Lisa's Mac.
  "house-of-xtravaganza": {
    first: "the House",
    story:
      "The ballroom house Angie Xtravaganza founded in 1982 with Hector Xtravaganza, and mothered until she died. Mostly Latino in a mostly African-American ball scene - which meant, Luis says, they had to work harder and be fiercer. Everybody wanted to be an Xtravaganza. The house opened the first Love Ball with Willi Ninja, made the Sound Factory its home, sent Jose and Luis to dance for Madonna, and the world met it in Paris Is Burning.",
    timeline: [
      ["1982", "Angie Xtravaganza founds the house with Hector Xtravaganza and becomes its mother"],
      ["Late 80s", "At home at the Sound Factory: after the club closes, the Xtravaganzas go to the park with Junior Vasquez's boom box"],
      ["1989", "Opens the first Love Ball with Willi Ninja"],
      ["1990", "Paris Is Burning comes out; Jose and Luis Xtravaganza dance in Madonna's Vogue and on Blond Ambition"],
      ["1993", "Mother Angie dies, aged 28; Hector keeps the house going"],
    ],
    liftedUp: ["Luis Xtravaganza Camacho", "Jose Xtravaganza", "Venus Xtravaganza", "David Ian Xtravaganza"],
    rooms: ["Sound Factory", "Love Ball", "Red Zone", "Voguing", "Paris Is Burning"],
    // The zine front page with the family tree (Lisa, 13 Dec 2026, "d2"): Angie founded it with Hector in 1982 and was its
    // mother; the children as the story and the episodes name them.
    house: {
      masthead: "The Xtravaganzas",
      kind: "Ballroom house",
      where: "New York",
      when: "Since 1982",
      lead: "sound-factory",
      pull: 0,
      parents: [["Angie Xtravaganza", "House mother"], ["Hector Xtravaganza", "House father · founder"]],
      children: [["Luis Xtravaganza Camacho", "Danced for Madonna"], ["Jose Xtravaganza", "Danced for Madonna"], ["Venus Xtravaganza", "Paris Is Burning"], ["David Ian Xtravaganza", "Child of the house"]],
      houses: ["House of Magnifique", "House of Ninja", "House of LaBeija", "House of Omni", "House of Dupree"],
    },
    also: { heading: "The family", names: ["Angie Xtravaganza", "Hector Xtravaganza", "Willi Ninja", "Junior Vasquez", "Madonna", "Chi Chi Valenti & Johnny Dynell", "Nations"] },
    said: [
      { episode: "s01e08", who: "Luis Xtravaganza Camacho", time: "00:09:09", context: "Luis on joining the House of Xtravaganza", quote: "They were mostly Latino house in a world where there was a lot of African-American houses, which is great. We stood out, and for that fact, we had to push harder, work harder, be fiercer to get noticed." },
      { episode: "s02e01", who: "Michelle Visage", time: "00:13:14", context: "Michelle on the piers, before the House of Magnifique took her in", quote: "And I didn't know what it was, but I knew that I wanted to be a part of the house. Everybody wanted to be an Xtravaganza. Xtravaganza paid me no mind, but the Magnifiques saw me and I was like, yeah, I want to do this." },
      { episode: "s06e03", who: "Chi Chi Valenti", time: "00:34:08", context: "Chi Chi on writing Nations for Details, about the tribes of the night", quote: "I was writing about these tribes in the night that I called nations that hung together like families, like style tribes. And so one of the four tribes that I picked was the House of Xtravaganza because they, of all the houses that were around me at the time, they really had the strongest family feel." },
      { episode: "s06e03", who: "Johnny Dynell", time: "00:37:56", context: "Johnny on how he joined the house", quote: "I would meet the kids like at the Garage like years ago, the ball kids, and also on the pier, like they were all on the pier, and I became an Xtravaganza." },
      { episode: "s02e03", who: "Susanne Bartsch", time: "00:43:08", context: "Susanne on opening the first Love Ball, 1989", quote: "It's important to have the house ball community be part of it. And I mean, I never forget, I opened with Willi Ninja and the Xtravaganzas were opening a ball and people were crazy. They'd never seen anything like it. Because a lot of people didn't know about the house ball community." },
      { episode: "s06e06", who: "James St. James", time: "00:32:41", context: "James to Lincoln Palsgrove IV about Red Zone", quote: "It was sort of right before Vogue and Paris Is Burning and everything. When those kids were just red hot and we sort of gave the club over to them, the Xtravaganzas, the Magnifiques." },
      { episode: "s06e02", who: "Christina Visca", time: "00:27:35", context: "Christina on the Sound Factory family after closing time", quote: "We would all get together outside the club when the club closed. The 'Ganzas, Junior, a group of us, we would all hang out afterward. We would go up to the park, Junior would bring his boom box and we'd listen. So the 'Ganzas themselves were a family, but then we joined on to others at Sound Factory and it was just really a beautiful time." },
    ],
    // "On film" (Lisa, 28 Nov 2026: the House "needs ... a video box"). Embeds checked; Paris Is Burning uploads left out
    // (unofficial copies of the film).
    videos: [
      { id: "8ej86oHMJ8o", title: "Welcome to the House of Xtravaganza, the most iconic house in New York's ballroom scene (In The Know)" },
      { id: "TybDsSlaR0E", title: "Remembering Hector Xtravaganza, the house's founding father (Logo)" },
      { id: "BpRSk_knBec", title: "Remembering Mother Angie Xtravaganza" },
      { id: "-YrP3Ajf6qM", title: "Angie Xtravaganza at the Xtravaganza Spring Affair Ball, Tracks, 1992" },
      { id: "5hi_c9sSbb8", title: "Voguing at a House of Xtravaganza ball, Harlem, 2001 (Kinolibrary)" },
      { id: "z3X5Igcf4Ms", title: "Jose Xtravaganza interview" },
      { id: "rcmcuANg-sg", title: "Hector Xtravaganza walks Legendary Statement Status, Evisu Ball, 2010" },
      { id: "IfSmZcH1Opo", title: "Night Fever with Luis Xtravaganza Camacho (S1E8, WOW Presents)" },
    ],
  },
  // Search pages, 10 Dec 2026 (Search Console 2-8 Dec): "house of magnifique" 31 impressions without a click on a page that
  // only said "One of the houses at the Love Ball", and "the fabulous pop tarts" got its first click on a page with no
  // story. Story and timeline from the episode rows; quotes from the transcripts (S2E3, S4E7 and S6E1 in the project
  // files, the rest already on the site and checked before).
  "house-of-magnifique": {
    first: "the House",
    story:
      "A voguing house of New York's late-80s ball scene - the Xtravaganzas' sister house, as Luis remembers it. Michelle Visage found the Magnifiques on the Christopher Street piers, Cesar Valentino became her house father and pulled her into her first ball, and she vogued with them at the first Love Ball in 1989. James remembers Red Zone giving its floor over to the Xtravaganzas and the Magnifiques right before Vogue and Paris Is Burning, and Christina Visca names it among the houses that made the Sound Factory home.",
    timeline: [
      ["Late 80s", "Michelle Visage meets the Magnifiques on the Christopher Street piers; Cesar Valentino becomes her house father"],
      ["Late 80s", "Cesar pulls Michelle onto the floor for her first ball, in Fem Queen Vogue"],
      ["10 May 1989", "Walks the first Love Ball at Roseland, the Magnifiques in outfits they made themselves"],
      ["Late 80s", "Red Zone gives its floor over to the Xtravaganzas and the Magnifiques, right before Vogue and Paris Is Burning"],
      ["1989–95", "One of the houses that make the Sound Factory home"],
    ],
    liftedUp: ["Michelle Visage"],
    rooms: ["Christopher Street", "Love Ball", "Red Zone", "Sound Factory", "Voguing"],
    // The zine front page with the family tree (Lisa, 13 Dec 2026, "d2"). Roles as the episodes tell them: Cesar her house
    // father (S2E1), Michelle walked Fem Queen Vogue at her first ball (S2E1); James remembers Miguel and Frankie at Red Zone (S6E6).
    house: {
      masthead: "The Magnifiques",
      kind: "Voguing house",
      where: "New York",
      when: "Late 80s",
      lead: "voguing",
      pull: 0,
      parents: [["Cesar Valentino", "House father"]],
      children: [["Michelle Visage", "Fem Queen Vogue"], ["Miguel Magnifique", "At Red Zone"], ["Frankie Magnifique", "At Red Zone"]],
      houses: ["House of Xtravaganza", "House of Ninja", "House of Omni", "House of Adonis", "House of Pendavis"],
    },
    also: { heading: "The Magnifiques and the other houses", names: ["Cesar Valentino", "Michelle Visage", "Miguel Magnifique", "Frankie Magnifique", "Jerome Pendavis", "House of Xtravaganza", "House of Ninja", "Willi Ninja", "House of Omni", "House of Adonis", "Paris Is Burning"] },
    said: [
      { episode: "s02e01", who: "Michelle Visage", time: "00:13:14", context: "Michelle on the piers, when the Magnifiques saw her", quote: "And I didn't know what it was, but I knew that I wanted to be a part of the house. Everybody wanted to be an Xtravaganza. Xtravaganza paid me no mind, but the Magnifiques saw me and I was like, yeah, I want to do this." },
      { episode: "s02e01", who: "Michelle Visage", time: "00:32:00", context: "Michelle walked the first Love Ball with the House of Magnifique", quote: "And yeah, vogued with the Magnifiques and had my knee pads on, had my blonde ponytail on... We dressed ourselves because we weren't high profile like the other houses were." },
      { episode: "s02e03", who: "James St. James", time: "00:41:30", context: "James to Susanne Bartsch about the first Love Ball", quote: "And you had all the different houses there. You had Omni and Magnifique and Xtravaganza and Adonis and everybody." },
      { episode: "s06e06", who: "James St. James", time: "00:32:41", context: "James to Lincoln Palsgrove IV about Red Zone", quote: "It was sort of right before Vogue and Paris Is Burning and everything. When those kids were just red hot and we sort of gave the club over to them, the Xtravaganzas, the Magnifiques." },
    ],
  },
  "fabulous-pop-tarts": {
    first: "the band",
    story:
      "Fenton Bailey and Randy Barbato's band, born at NYU film school: Fenton spent his tuition money on synths and drum machines, and Randy could sing and play the guitar. They played the Pyramid Club basement, Danceteria and Fat Tony's night at the London Hippodrome, with Tish & Snooky on backing vocals and Michael Musto telling everyone to go and see them. No record company would sign them, so in 1988 they started their own and signed themselves: World of Wonder.",
    timeline: [
      ["Film school", "Fenton and Randy meet in the hallways of the NYU film school on Seventh Street; Arnie Baskin puts them in the same class"],
      ["Film school", "Fenton spends his tuition money on synths and drum machines - the band begins"],
      ["c. 1984", "Their first and last DJ gig: Trey Speegle's Straight to Hell night at the Pyramid"],
      ["1985", "On stage at Danceteria with Lady Bunny, on Nelson Sullivan's tape"],
      ["1988", "No record company will sign them, so they start one and sign themselves: World of Wonder"],
      ["Late 80s", "Suz signs them to Columbia Pictures Music; the publishing deal buys World of Wonder its fax machine"],
    ],
    liftedUp: [],
    rooms: ["New York University", "Pyramid Club", "Danceteria", "Hippodrome (London)", "Straight to Hell night at the Pyramid", "Personal Records", "Columbia Pictures Music", "World of Wonder (WOW)", "Manhattan Cable"],
    also: { heading: "The band and its friends", names: ["Fenton Bailey", "Randy Barbato", "Michael Musto", "Trey Speegle", "Tish & Snooky", "Lady Bunny", "John Sex", "DJ Fat Tony", "Tasty Tim", "George Kranz", "Suz (Columbia Pictures Music)", "Arnold 'Arnie' Baskin", "RuPaul"] },
    said: [
      { episode: "s06e07", who: "Sally Randall", time: "01:04:15", context: "Sally to Fenton and Randy at the end of her episode", quote: "I'm just so glad to see you both. I mean, when you talk about imagining me at the door of the Palladium, I imagine you as the Pop Tarts playing an absolutely wonderful song." },
      { episode: "s06e07", who: "Sally Randall", time: "00:44:12", context: "Sally has a book idea", quote: "And I think somebody should do a book called The Pop Tarts Grow Up." },
      { episode: "s01e10", who: "Joey Arias", time: "01:08:00", context: "Joey on how far back he goes with Fenton and Randy", quote: "I'm just saying to you, as like I've known you since when you had the Pop Tarts." },
      { episode: "s06e01", who: "James St. James", time: "00:18:30", context: "James on who told him to watch the Pop Tarts", quote: "Musto was very into the Pop Tarts and he was always telling me, watch the Pop Tarts, we've got to go to the Pop Tarts show, they're DJing, they're performing here, they're doing that. Musto was very much a champion of you guys and he put it in my head that you guys were people to watch." },
      { episode: "s06e01", who: "James St. James", time: "00:48:13", context: "Fenton asks James if he ever saw the Pop Tarts live", quote: "Yes, I've seen you... I used to call you the poor man's Tears for Fears." },
      { episode: "s06e01", who: "Fenton Bailey", time: "00:49:48", context: "Fenton on how World of Wonder began", quote: "World of Wonder began actually as a record company, because as the Pop Tarts, no record company would sign us. So we started a record company and signed ourselves." },
      { episode: "s06e01", who: "Fenton Bailey", time: "00:50:24", context: "Fenton on the publishing deal", quote: "World of Wonder's roster of the Pop Tarts wasn't exactly making it very much money, but we did have a publishing deal and that's how we were able to buy a fax machine." },
      { episode: "s04e07", who: "Randy Barbato", time: "00:01:38", context: "James asks Trey if he gave the Pop Tarts their first job as DJs", quote: "It was our first and last DJing gig." },
      { episode: "s05e08", who: "Randy Barbato", time: "00:02:17", context: "Randy on playing the Pyramid's basement after John Sex", quote: "We were performing there as the Fabulous Pop Tarts and John Sex was on before us and he was so sweet and nice and welcoming... he was just a showbiz pro." },
    ],
    // Built properly as the first MUSIC PAGE (Lisa, 11 Dec 2026): name-card facts, their three records as LP sleeves (facts from
    // Discogs and elvinyl: New York City Beat 12 PER 3903, 1985; Age of the Thing WOW 23, 1988; Gagging on the Lovely
    // Extravaganza POP23, 1992) and the band on stage and in their own videos.
    facts: [
      ["The band", "Fenton Bailey (synths, drum machines) and Randy Barbato (vocals, guitar)"],
      ["Records", "1985–1992 - on Personal Records, then their own label World of Wonder, then Funtone USA"],
      ["On stage", "Pyramid Club, Danceteria, Limelight, Hippodrome (London)"],
    ],
    records: [
      { title: "New York City Beat", year: "1985", kind: "Single", label: "Personal Records", cat: "12PER 3903", line: "Their first single - on Personal Records, George Kranz's label too, as Fenton tells it. Fenton and Randy are on the sleeve.", source: "Discogs; label: Fenton on the show (S3E3)" },
      { title: "Age of the Thing", year: "1988", kind: "Album", label: "World of Wonder", cat: "WOW 23", line: "The first record on their own label, World of Wonder: Tish & Snooky on backing vocals, Gabriel Rotello on piano.", source: "Discogs", head: true, video: "nTE6uox7CdM" },
      { title: "Gagging on the Lovely Extravaganza", year: "1992", kind: "Album", label: "Funtone USA", cat: "POP23", line: "With RuPaul on \"Whore\" and \"Theme from Voyeurvision\", and Tish & Snooky on backing vocals again.", source: "Discogs", video: "S64WsWNKqOQ" },
    ],
    videos: [
      // Their own videos (titles as YouTube shows them, checked 12 Dec 2026): five from Age of the Thing (1988), two from
      // Gagging on the Lovely Extravaganza (1992).
      { id: "nTE6uox7CdM", title: "\"Money, Success, Fame, Glamour\" (Age of the Thing, 1988)", kind: "Music video", by: "misterrichardson" },
      { id: "xoJcBH9ul40", title: "\"Red Rock\" (Age of the Thing, 1988)", kind: "Music video", by: "misterrichardson" },
      { id: "SlCnEqeqZMI", title: "\"Shame\" (Age of the Thing, 1988)", kind: "Music video", by: "misterrichardson" },
      { id: "sTIeDu83Dvw", title: "\"Electric Kool-Aid Acid\" (Age of the Thing, 1988)", kind: "Music video", by: "misterrichardson" },
      { id: "hn6O9SJEnHY", title: "\"Elected\" (Age of the Thing, 1988)", kind: "Music video", by: "mrbriefcaseMUSIC" },
      { id: "S64WsWNKqOQ", title: "\"Whore\", featuring RuPaul (1992)", kind: "Music video", by: "misterrichardson" },
      { id: "NvzXDXALJls", title: "\"International Twinkie Song\" (1992)", kind: "Music video", by: "misterrichardson" },
      // Caught on Nelson Sullivan's camera (his channel, 5ninthavenueproject) in the clubs.
      { id: "QCRKfmGvnbE", title: "Lady Bunny on stage with The Pop Tarts at Danceteria, 1985 (Nelson Sullivan)", kind: "On stage", by: "5ninthavenueproject", at: ["Danceteria"] },
      { id: "bIh1UsvYcDA", title: "Lady Bunny go-go dances with the Pop Tarts at Danceteria (Nelson Sullivan)", kind: "On stage", by: "5ninthavenueproject", at: ["Danceteria"] },
      { id: "YarW6-f3Tb0", title: "\"Hollywood Wives\" at Limelight, mid-1980s (Nelson Sullivan)", kind: "On stage", by: "5ninthavenueproject", at: ["Limelight"] },
      { id: "nHbhvujAhhU", title: "\"Flaunt It Club\" at Limelight, 30 November 1986 (Nelson Sullivan)", kind: "On stage", by: "5ninthavenueproject", at: ["Limelight"] },
      { id: "NcTh6fWiGh8", title: "The Pop Tarts' walk of \"Shame\" (Nelson Sullivan)", kind: "On stage", by: "5ninthavenueproject" },
    ],
    pictures: [
      { file: "pop-tarts-new-york-city-beat-back.webp", record: "New York City Beat", caption: "The 12-inch, back of the sleeve: \"We are all Pop Tarts, you know it in your heart\"", credit: "Discogs (release 11294331)" },
      { file: "pop-tarts-new-york-city-beat-label.webp", record: "New York City Beat", caption: "The label of the UK 12-inch on Personal Records, 1985", credit: "Discogs (release 11294331)" },
      { file: "pop-tarts-new-york-city-beat-baby-beck-label.webp", record: "New York City Beat", caption: "The US 12-inch on Baby Beck Records: \"Fabulous Poptarts\", all vocals and instruments by Randy Pop and Fenton Tart", credit: "Discogs (release 2614102)" },
      { file: "pop-tarts-age-of-the-thing-back.webp", record: "Age of the Thing", caption: "Back of the sleeve: the Dis Side and the Dat Side, and the long list of ingredients", credit: "Discogs (release 1256462)" },
      { file: "pop-tarts-age-of-the-thing-label.webp", record: "Age of the Thing", caption: "The Dis Side label: World of Wonder WOW 23, made with Funtone USA, 1988", credit: "Discogs (release 1256462)" },
      { file: "pop-tarts-age-of-the-thing-trax-press-sheet.webp", record: "Age of the Thing", caption: "The press sheet: a Trax album pick and Bill Coleman's Dance Music Report review, December 1988", credit: "Discogs (release 1256462)" },
      { file: "pop-tarts-gagging-back.webp", record: "Gagging on the Lovely Extravaganza", caption: "Back of the CD, cover illustration by Michael Economy", credit: "Discogs (release 2582066)" },
      { file: "pop-tarts-gagging-thank-you-list.webp", record: "Gagging on the Lovely Extravaganza", caption: "Inside the CD: the record is dedicated to Nelson Sullivan, and the thanks run from RuPaul to Lady Bunny and Tish & Snooky", credit: "Discogs (release 2582066)" },
    ],
  },
  "laurie-pike": {
    story:
      "Downtown's hostess with a microphone: she hosted Manhattan Cable, the cable show about New York nights, and at the first Love Ball in 1989 she was the MC for the cameras, as Randy and Fenton remember it.",
    timeline: [
      ["1989", "MC for the cameras at the first Love Ball"],
      ["1991", "Hosts Manhattan Cable, World of Wonder's show about New York's public-access channels, for Channel 4"],
      ["Later", "Style director of Los Angeles Magazine"],
    ],
    liftedUp: [],
    rooms: ["Manhattan Cable", "Love Ball"],
    // Living people baseline, run 1 (Lisa 5 Dec 2026: "apply baseline to all people pages"): videos found on YouTube 6 Dec 2026,
    // each description read; `at` = the A–Z places the description names (the video shows on those pages too).
    // Lisa's YouTube playlist, same order, PUBLIC since 6 Dec 2026 (decision card: "Make all 7 public").
    playlist: "https://www.youtube.com/playlist?list=PLbgplhQOdo_I",
    videos: [
      { id: "1naVgSsr_dA", title: "Manhattan Cable, season 1, episode 1 (1991), hosted by Laurie" },
      { id: "WWdv4vf03GQ", title: "Manhattan Cable: Laurie meets Queerdonna, the ultimate Madonna fan (1991)" },
      { id: "3K2QTWGB_tU", title: "Manhattan Cable: Laurie asks New Yorkers about plastic surgery (1991)" },
      { id: "EZgXMIZoyeM", title: "Laurie's report on the Funtone USA family, with Larry Tee and DeAundra Peek" },
      { id: "RZhhrvIOiOU", title: "Made in the USA: Laurie visits Funtone in Atlanta (1992)" },
      { id: "HTgdApnYBc8", title: "Behind the scenes at Los Angeles Magazine with Laurie, its style director" },
      { id: "yOLcG6vhhBo", title: "Laurie on Ring My Bell, WOW's internet show" },
    ],
    workVideos: { "Manhattan Cable": "1naVgSsr_dA" },
    also: { heading: "On the show with her", names: ["Fenton Bailey", "Randy Barbato", "Willi Ninja", "House of Xtravaganza"] },
    said: [
      { episode: "s02e03", who: "Susanne Bartsch", time: "00:45:33", context: "Susanne remembers the MC of the first Love Ball at Roseland, which Fenton and Randy filmed for Channel 4", quote: "What was with that girl? She was great. The girl was emceeing for... She was great, Laurie Pike." },
    ],
  },
  "lynn-wagenknecht": {
    story:
      "Keith McNally's wife and partner in the restaurants that fed downtown: the Odeon, then Cafe Luxembourg, and with Nell Campbell the club Nell's. After the divorce, Nell says, Lynn kept those three.",
    timeline: [
      ["1980", "Opens the Odeon in Tribeca with Keith McNally"],
      ["1983", "Cafe Luxembourg on the Upper West Side"],
      ["Fall 1986", "Opens Nell's on West 14th Street with Nell Campbell and Keith McNally"],
      ["Later", "Keeps the Odeon, Cafe Luxembourg and Nell's after the divorce"],
    ],
    liftedUp: [],
    rooms: ["Odeon", "Cafe Luxembourg", "Nell's"],
    also: { heading: "At her tables", names: ["Keith McNally", "Nell Campbell"] },
    said: [],
  },
  // Living people baseline, run 18 Dec 2026 (the last row): story and timeline from Wikipedia "Serge Becker" (born 1961 in
  // Paris, raised in Zurich from 8, graphic design at the Kunstgewerbeschule 1977-1982 while DJing at night, New York 1982),
  // Chandelier Creative 10 Oct 2017 and BroadwayWorld 2012 (Joe's Pub); the works are in made-by.ts (RUN_18DEC, OTHER_WORKS).
  "serge-becker": {
    story:
      "Zurich-trained designer and DJ who came to New York in 1982 and became Area's art director. With Eric Goode he built MK in an old bank on Fifth Avenue - the supper club Andy Warhol wanted to be a partner in - and Peter Gatien's Club USA in Times Square, with its giant slide; later came Joe's Pub, La Esquina, The Box and Miss Lily's.",
    timeline: [
      ["1961", "Born in Paris; grows up in Zurich from the age of eight"],
      ["1977-1982", "Studies graphic design at the Kunstgewerbeschule Zurich, DJing in the city's clubs at night"],
      ["1982", "Moves to New York"],
      ["1983", "Art director at Area to 1987, the start of 15 years with Eric Goode"],
      ["Mar 1988", "Opens MK with Eric Goode at 204 Fifth Avenue"],
      ["1989", "BC in Los Angeles, with Eric Goode, André Balazs and Bret Witke"],
      ["1990", "Time Café and Fez, with Eric Goode"],
      ["1992", "Builds Club USA and the Tunnel for Peter Gatien with Eric Goode"],
      ["1992", "Directs Nine Inch Nails' Pinion and Help Me I Am in Hell videos with Eric Goode"],
      ["1994", "B Bar & Grill on the Bowery, with Eric Goode; Terrorvision's Oblivion video"],
      ["1998", "Opens Joe's Pub at the Public Theater"],
      ["2000", "List, a magazine of lists, with Lisa Ano and Derek Sanders"],
      ["2004", "Volume, an art and music club in Williamsburg"],
      ["2005", "Opens La Esquina"],
      ["2007", "The Box, with Simon Hammerstein and Richard Kimmel"],
      ["2008", "Café Select, with Oliver Stumm and Dominique Clausen"],
      ["2011", "Opens Miss Lily's"],
      ["2012", "Bodega Negra in London, then New York (2014) and Doha (2019)"],
      ["2016-2020", "Creative and artistic director of the Museum of Sex"],
      ["2021", "LMNO in Philadelphia, with Stephen Starr"],
    ],
    liftedUp: [],
    rooms: ["Area", "MK", "Club USA", "Mudd Club"],
    // Living people baseline, run 18 Dec 2026: videos found on YouTube, each one checked as embeddable (oEmbed); `at` = the A–Z
    // places it names. Left out: the two Nine Inch Nails videos (dark Broken-era imagery, a bound,
    // blindfolded figure in Pinion; MTV pulled it) - their work pages carry the story without the clip.
    videos: [
      { id: "fcklKW4QHtw", title: "A tour of the renovated Joe's Pub, led by its original designer, 2012 (BroadwayWorld)", at: ["Joe's Pub"] },
      { id: "NBbVRUHJQxY", title: "Behind the scenes at Miss Lily's, 2011 (LargeUp)" },
      { id: "5RIlRhXXQjg", title: "Terrorvision - Oblivion (1994), directed with Eric Goode", kind: "Music video" },
    ],
    workVideos: { "Joe's Pub": "fcklKW4QHtw", "Miss Lily's": "NBbVRUHJQxY", "Terrorvision – 'Oblivion'": "5RIlRhXXQjg" },
    also: { heading: "Who he built them with", names: ["Eric Goode", "Shawn Hausman", "Peter Gatien", "Richard Boch"] },
    said: [
      { episode: "s02e11", who: "Richard Boch", time: "00:17:10", context: "James first credits Serge with the Mudd Club basement; Richard, who had just been talking to Serge, sets it straight", quote: "Serge actually, I was just talking to him the other day and he was saying that, yeah, Steve Mass, the owner of the Mudd Club, gave Eric and Shawn their start, really." },
      // All three mentions in quote boxes (Lisa, 28 Nov 2026: "it says there are 3 mentions there - show them all").
      { episode: "s01e04", who: "James St. James", time: "00:36:26", context: "James asks Peter Gatien how Club USA in Times Square began", quote: "Then when you worked with Eric Goode from Area and Serge Becker, and you went to open Club USA in Times Square. How did you find that space? What was the space and how did you go about it?" },
      { episode: "s03e06", who: "Eric Goode", time: "00:07:13", context: "The Mudd Club basement: James asks if it was Serge; Eric says it was Shawn Hausman", quote: "(James: Was that you and Serge or you and Shawn? Who was it?) That was Shawn Hausman, who went on to design all the Standard hotels around the world. My dear high school friend Shawn Hausman that I later collaborated with on Area." },
    ],
  },
  // Story names without a page, batch 1 (13 Dec 2026; Lisa 12 Dec 2026: "story names without pages should be moved to
  // people list pages to do to be done"). Our Peppermint Lounge story names him; no guest does, so no quote wall (all 63
  // transcripts searched). Facts: Wikipedia "Joey Dee and the Starliters" (read 13 Dec 2026). Alive: no death reported
  // (web search 13 Dec 2026). Videos and a playlist still to find (living baseline rule 4, needs the built-in browser).
  "joey-dee": {
    story:
      "The Passaic singer whose Starliters were the house band at the Peppermint Lounge, where the Twist took off in 1961. Peppermint Twist went to number one, and his band passed through the Ronettes, Jimi Hendrix and the future Young Rascals.",
    timeline: [
      ["1937", "Born Joseph DiNicola on 11 June in Passaic, New Jersey"],
      ["1960", "Booked for one weekend at the Peppermint Lounge, the Starliters stay on as its house band for over a year"],
      ["1961", "Hey, Let's Twist, a film about him and the Peppermint Lounge"],
      ["1962", "Peppermint Twist, which he wrote with Henry Glover, is number one in America and sells over a million"],
      ["1963", "The Ronettes sing backup on his album Dance, Dance, Dance"],
      ["1960s", "Jimi Hendrix and Joe Pesci play guitar in the band at different times"],
      ["1964", "On tour with Felix Cavaliere, Gene Cornish and Eddie Brigati, soon the Young Rascals"],
      ["2010", "A street corner in Passaic is named for the band on 19 September"],
      ["2021", "Peppermint Twist Chronicles, his autobiography"],
    ],
    liftedUp: ["Jimi Hendrix"],
    rooms: ["Peppermint Lounge"],
    also: { heading: "At the Peppermint Lounge", names: ["Jacqueline Kennedy Onassis", "Greta Garbo", "Frank Sinatra"] },
    // Living people baseline, catch-up batch A (19 Dec 2026): videos checked as embeddable (oEmbed); `at` = the A–Z places it
    // names.
    videos: [
      { id: "C5wPah9xf-4", title: "Joey Dee and the Starliters - Peppermint Twist (Part 1), a number one record", kind: "Music video" },
      { id: "8O1-3hDFJs8", title: "Hey, Let's Twist! (1961), the trailer", at: ["Peppermint Lounge"] },
      { id: "XRSULH-4EE4", title: "Joey Dee tells the story of the Peppermint Twist", at: ["Peppermint Lounge"] },
    ],
    workVideos: { "Joey Dee and the Starliters – 'Peppermint Twist'": "C5wPah9xf-4", "Hey, Let's Twist!": "8O1-3hDFJs8", "Peppermint Lounge": "XRSULH-4EE4" },
    said: [],
  },
  // Bianca Del Rio (Lisa, 13 Dec 2026: "we need to do a very good bianca del rio page give special attention to it"), on the
  // living people baseline. Quotes: the S04E11 Mac transcript (speakers redone 4 Dec 2026); Randy's joke at 00:27:03 ("Bianca
  // Del Rio is not elegant") is left out under the living-people rule (no put-downs). Facts: Wikipedia "Bianca Del Rio" (born
  // Roy Haylock, 27 Jun 1975, New Orleans; Big Easy award for Snow Queen at 17; first drag after the play Pageant, 1996, at Oz;
  // New York after Katrina, 2005, costumes for theatre, ballet and opera, incl. Barbara Matera Ltd.; Drag Race season 6,
  // crowned 19 May 2014; Wembley 2019; Tartuffe 2025); Resident, 31 Jan 2014 (Lady Bunny her mentor, Hot Mess at XL);
  // Metro Weekly, 3 Aug 2012; Out, 22 Jun 2015 (Michael Musto: her 40th birthday roast at the Liberty Theater, Lady Bunny
  // roastmaster, for the Hurricane Bianca film, organised by Brandon Voss); Out, 29 May 2017 (Musto's own roast, Actors
  // Temple); NPR, 4 Oct 2018 (Wigstock); Out, 15 Aug 2018 (Wigstock on the new rooftop of Pier 17, 1 Sep 2018); The Advocate, 9 Sep 2014 and TheWrap (In Bed with Joan, filmed 2014).
  "bianca-del-rio": {
    first: "Bianca",
    story:
      "New Orleans costume designer turned drag queen and insult comic. After Hurricane Katrina she came to New York, became Lady Bunny's MC at Hot Mess at XL and in 2014 won RuPaul's Drag Race - on Night Fever, James calls her today's Gene Malin.",
    timeline: [
      ["1975", "Born Roy Haylock in New Orleans, 27 June"],
      ["1993", "Wins a Big Easy award, aged 17, for her costumes for Snow Queen"],
      ["1996", "First time in drag, after the play Pageant, on stage at a New Orleans gay bar"],
      ["2005", "Comes to New York after Hurricane Katrina, making costumes for theatre, ballet and opera"],
      ["2012", "The MC of Lady Bunny's Hot Mess, Wednesdays at XL on 42nd Street"],
      ["2014", "Wins RuPaul's Drag Race, season 6, on 19 May"],
      ["2014", "Joan Rivers's guest on In Bed with Joan, one of the last episodes Joan made"],
      ["2015", "Her 40th birthday roast at the Liberty Theater, Lady Bunny the roastmaster, Michael Musto among the roasters"],
      ["2016", "Hurricane Bianca, her first film, and Bianca's Rolodex of Hate on Logo"],
      ["2017", "On the bill at Michael Musto's own roast, the Actors Temple, 22 May"],
      ["2018", "Opens the revived Wigstock on the roof of Pier 17 with Lady Bunny, Sherry Vine and Jackie Beat"],
      ["2018", "Her book, Blame It on Bianca Del Rio, and Hurricane Bianca: From Russia with Hate"],
      ["2019", "It's Jester Joke: the first drag queen to headline Wembley Arena in London; Loco Chanelle in Everybody's Talking About Jamie in the West End"],
      ["2023", "Judge on Drag Me to Dinner, host of The Pit Stop"],
      ["2025", "Madame Pernelle in Tartuffe, off-Broadway at New York Theatre Workshop"],
    ],
    liftedUp: [],
    rooms: ["42nd Street", "Pier 17", "West End", "London", "New Orleans"],
    said: [
      {
        episode: "s04e11",
        who: "James St. James",
        time: "00:26:24",
        context: "Gene Malin and the pansy craze",
        quote: "So Gene Malin is sort of a Bianca Del Rio type, who is out there just reading audiences.",
      },
      {
        episode: "s04e11",
        who: "Elyssa Maxx Goodman",
        time: "00:26:33",
        context: "Is Gene Malin a Bianca Del Rio?",
        quote: "Yes, but in a different way. The best way I can describe a pansy performance is Robert Preston's performance in Victor/Victoria. He's in a tuxedo and he's sort of being catty, but it's very elegant and poised.",
      },
    ],
    also: {
      heading: "Her crowd",
      names: ["Lady Bunny", "Sherry Vine", "Jackie Beat", "Michael Musto", "Rosie O'Donnell", "Joan Rivers", "RuPaul", "Michelle Visage", "Sharon Needles", "Alaska Thunderfuck", "Brandon Voss", "Gene Malin"],
    },
    // Videos found on YouTube 13 Dec 2026, each description read and embedding checked (oEmbed + watch page). Left out under
    // the living-people rule: read/roast clips aimed at other people (Really Queen?, her 40th birthday roast), fan-shot
    // crowd-work tapes, reaction clips. `at` = the A–Z places the description names.
    videos: [
      { id: "JYNgMUIKyUY", title: "Bianca Del Rio, the hardest working costumer in America (Matt Kugelman, 2010)" },
      { id: "iVcrWS7mWds", title: "Hot Mess at XL with Lady Bunny, Bianca Del Rio, Milan and Jiggly Caliente (2012)" },
      { id: "1_Evae6RnUA", title: "Bianca Del Rio and Lady Bunny at Hot Mess, XL Nightclub" },
      { id: "9QELvQD2Y30", title: "Bianca Del Rio in the New Orleans documentary The Sons of Tennessee Williams (2010)" },
      { id: "tZLsFW2fBhM", title: "Fans react as Bianca Del Rio wins RuPaul's Drag Race season 6 (WOW Presents, 2014)" },
      { id: "VMhts8qCmww", title: "In Bed with Joan, episode 71: Joan Rivers and Bianca Del Rio (2014)" },
      { id: "8DEs3rcYtQ8", title: "Bianca Del Rio's Rolodex of Hate, the Logo special (2016)" },
      { id: "14tCqV4nzYg", title: "Hurricane Bianca - the whole film (Wolfe Video, 2016)" },
      { id: "2gJh4v1vcYc", title: "Rosie O'Donnell and Bianca Del Rio at Michael Musto's birthday roast, 22 May 2017 (Boy Culture)", at: ["Michael Musto roast"] },
      { id: "hr6xd9jKaJc", title: "Bianca Del Rio on her book Blame It on Bianca Del Rio (Entertainment Weekly, 2018)" },
      { id: "Ck8XhBS9WGc", title: "Sherry Vine on the road with Bianca Del Rio's Blame It on Bianca tour (2018)" },
      { id: "LTxOY-z5ax8", title: "Hurricane Bianca: From Russia with Hate - the whole film (Wolfe Video, 2018)" },
      { id: "mntYGPxbdfY", title: "Bianca Del Rio and Lady Bunny at Wigstock 2.HO, 1 September 2018", at: ["Wigstock"] },
      { id: "bshlIE0kMow", title: "Bianca Del Rio as Hugo / Loco Chanelle in Everybody's Talking About Jamie (Mayflower)" },
      { id: "7dBiHogYWfY", title: "It's Jester Joke behind the scenes: Sherry Vine opens for Bianca, ending at Wembley (2019)" },
      { id: "DB7anlHe4qw", title: "It's Jester Joke at Wembley Arena, 21 September 2019" },
      { id: "ppS0og2KxSE", title: "The Pit Stop with Bianca Del Rio, Jinkx Monsoon and BenDeLaCreme (2023)" },
      { id: "BXOALyobVsA", title: "Drag Me to Dinner, the Hulu trailer (2023)" },
      { id: "DbkuJ0oXDjA", title: "Tartuffe at New York Theatre Workshop, with Bianca Del Rio (NY1 On Stage, 2026)" },
    ],
    workVideos: {
      "RuPaul's Drag Race": "tZLsFW2fBhM",
      "Hot Mess at XL": "iVcrWS7mWds",
      "In Bed with Joan": "VMhts8qCmww",
      "Bianca's Rolodex of Hate": "8DEs3rcYtQ8",
      "Hurricane Bianca": "14tCqV4nzYg",
      "Michael Musto roast": "2gJh4v1vcYc",
      "Blame It on Bianca Del Rio": "hr6xd9jKaJc",
      "Hurricane Bianca: From Russia with Hate": "LTxOY-z5ax8",
      "Wigstock": "mntYGPxbdfY",
      "Everybody's Talking About Jamie": "bshlIE0kMow",
      "It's Jester Joke": "DB7anlHe4qw",
      "The Pit Stop": "ppS0og2KxSE",
      "Drag Me to Dinner": "BXOALyobVsA",
      "Tartuffe": "DbkuJ0oXDjA",
    },
    // Public playlist, 18 of the 19 videos: the Mayflower Jamie clip (bshlIE0kMow) is set "made for kids" on YouTube, which
    // can't be saved to a playlist, so it stays on the page only.
    playlist: "https://www.youtube.com/playlist?list=PLa9bgbke9DuY",
    workNoNote: true,
    // Tour: BroadwayWorld, 6 Oct 2026 ("Bianca Del Rio to Launch IT GETS BITTER Tour"), her 7th world tour and 30th year in
    // drag, North American dates; the UK/European leg (31 Mar-5 May 2027) from her Bandsintown page (checked 13 Dec 2026).
    // Her own tour page (thebiancadelrio.com/it-gets-bitter-tour) has the tickets. Kept up to date by the weekly tour check
    // (Lisa, 13 Dec 2026; /mnt/project-files/tours/RUNBOOK.md).
    tour: {
      name: "It Gets Bitter",
      note: "Her seventh world tour, for her 30th year in drag - North America from January 2027, the UK and Europe from 31 March 2027.",
      tickets: "https://www.thebiancadelrio.com/it-gets-bitter-tour",
      site: "https://www.thebiancadelrio.com/",
      dates: [
        ["2027-01-05", "Palm Springs, CA", "Plaza Theatre"],
        ["2027-01-06", "Palm Springs, CA", "Plaza Theatre"],
        ["2027-02-03", "Anaheim, CA", "The Grove"],
        ["2027-02-04", "San Diego, CA", "Balboa Theatre"],
        ["2027-02-05", "Phoenix, AZ", "Orpheum Theatre"],
        ["2027-02-06", "Tucson, AZ", "Rialto Theatre"],
        ["2027-02-08", "Salt Lake City, UT", "Eccles Theater"],
        ["2027-02-09", "Denver, CO", "Paramount Theatre"],
        ["2027-02-11", "Kansas City, MO", "The Midland Theatre"],
        ["2027-02-12", "Oklahoma City, OK", "Tower Theatre"],
        ["2027-02-13", "Dallas, TX", "Majestic Theater"],
        ["2027-02-14", "San Antonio, TX", "Tobin Center for the Performing Arts"],
        ["2027-02-15", "Houston, TX", "Cullen Performance Hall"],
        ["2027-02-17", "New Orleans, LA", "Orpheum Theater"],
        ["2027-02-19", "Nashville, TN", "The Pinnacle"],
        ["2027-02-20", "Chicago, IL", "The Chicago Theatre"],
        ["2027-02-21", "Des Moines, IA", "Hoyt Sherman Place"],
        ["2027-02-22", "St. Louis, MO", "The Factory"],
        ["2027-02-25", "Milwaukee, WI", "Pabst Theater"],
        ["2027-02-26", "Royal Oak, MI", "Royal Oak Music Theatre"],
        ["2027-02-27", "Pittsburgh, PA", "Byham Theater"],
        ["2027-02-28", "Richmond, VA", "Carpenter Theatre"],
        ["2027-03-01", "Virginia Beach, VA", "Sandler Center for the Performing Arts"],
        ["2027-03-03", "Columbus, OH", "Southern Theatre"],
        ["2027-03-04", "Cleveland, OH", "The Agora"],
        ["2027-03-05", "Washington, DC", "The Anthem"],
        ["2027-03-06", "Knoxville, TN", "Tennessee Theatre"],
        ["2027-03-10", "Birmingham, AL", "Lyric Theatre"],
        ["2027-03-11", "Durham, NC", "Durham Performing Arts Center"],
        ["2027-03-12", "North Charleston, SC", "North Charleston Performing Arts Center"],
        ["2027-03-13", "Charlotte, NC", "Ovens Auditorium"],
        ["2027-03-14", "Atlanta, GA", "Symphony Hall"],
        ["2027-03-15", "Jacksonville, FL", "Florida Theatre"],
        ["2027-03-17", "West Palm Beach, FL", "Kravis Center for the Performing Arts"],
        ["2027-03-18", "Orlando, FL", "Steinmetz Hall"],
        ["2027-03-20", "Pensacola, FL", "Saenger Theatre"],
        ["2027-03-21", "Tampa, FL", "Tampa Theatre"],
        ["2027-03-23", "Los Angeles, CA", "The United Theater on Broadway"],
        ["2027-03-31", "Brighton, UK", "Brighton Dome"],
        ["2027-04-01", "Birmingham, UK", "New Alexandra Theatre"],
        ["2027-04-02", "Manchester, UK", "O2 Apollo Manchester"],
        ["2027-04-03", "Nottingham, UK", "Theatre Royal Concert Hall"],
        ["2027-04-04", "Sheffield, UK", "Sheffield City Hall"],
        ["2027-04-05", "Southend-on-Sea, UK", "Cliffs Pavilion"],
        ["2027-04-07", "Bristol, UK", "Bristol Beacon"],
        ["2027-04-08", "Newcastle, UK", "O2 City Hall Newcastle"],
        ["2027-04-09", "Glasgow, UK", "Glasgow Royal Concert Hall"],
        ["2027-04-10", "Edinburgh, UK", "Usher Hall"],
        ["2027-04-13", "London, UK", "The London Palladium"],
        ["2027-04-15", "Cardiff, UK", "New Theatre Cardiff"],
        ["2027-04-16", "London, UK", "The London Palladium"],
        ["2027-04-19", "Antwerp, Belgium", "Stadsschouwburg Antwerpen"],
        ["2027-04-20", "Paris, France", "Folies Bergère"],
        ["2027-04-29", "Zürich, Switzerland", "Volkshaus"],
        ["2027-05-02", "Malmö, Sweden", "Slagthuset"],
        ["2027-05-05", "Bergen, Norway", "Forum Scene"],
        ["2027-05-17", "Halifax, NS", "Casino Nova Scotia"],
        ["2027-05-18", "Halifax, NS", "Casino Nova Scotia"],
        ["2027-05-19", "Moncton, NB", "Casino New Brunswick"],
        ["2027-05-21", "Montreal, QC", "L'Olympia"],
        ["2027-05-22", "Ottawa, ON", "Hard Rock Casino Ottawa"],
        ["2027-05-23", "Toronto, ON", "Massey Hall"],
        ["2027-05-27", "Burlington, VT", "The Flynn"],
        ["2027-05-28", "Portland, ME", "State Theatre"],
        ["2027-05-29", "Boston, MA", "Boch Center Shubert Theatre"],
        ["2027-06-03", "New York City", "The Town Hall"],
        ["2027-06-04", "Glenside, PA", "Keswick Theatre"],
        ["2027-06-05", "Red Bank, NJ", "Count Basie Center for the Arts"],
        ["2027-06-12", "Minneapolis, MN", "Pantages Theatre"],
        ["2027-06-22", "Seattle, WA", "Moore Theatre"],
        ["2027-06-23", "Portland, OR", "Arlene Schnitzer Concert Hall"],
        ["2027-06-26", "San Francisco, CA", "Golden Gate Theatre"],
        ["2027-06-30", "Vancouver, BC", "Orpheum"],
        ["2027-07-03", "Kelowna, BC", "Kelowna Community Theatre"],
      ],
    },
  },
  // Jillian Jonas (Lisa, 13 Dec 2026: "do it already" - a living contact of Lisa's, held until her word). Named in our Boy Bar
  // story. PUBLIC sources only, nothing from her emails to Lisa: EV Grieve, 26 Jun 2021 (Boy Bar house photographer, thousands
  // of drag pictures, Pyramid Club, Wigstock, Pride; Village Preservation's "Jillian Jonas Collection - Downtown Drag+Performance
  // in the 1990s"); Village Preservation image archive (Varla Jean Merman at Wigstock, 4 Sep 1994; Forever in Blue Jeans, Boy
  // Bar, 11 Nov 1994 - both credited on our Boy Bar page); EV Grieve, Sep 2025 + 5 Sep 2026 (senior producer of WBAI's Living
  // for the City, former CBGB employee, This Ain't No Disco This Is CBGB for the club's 50th, first wave 1973-78). No guest
  // names her on the show (all 63 transcripts; "Jillian Rogers" in S4E11 is someone else), so no quote wall. Videos: her
  // series' own YouTube channel, titles + embedding read from YouTube oEmbed 13 Dec 2026.
  "jillian-jonas": {
    story:
      "Manhattan photographer and radio producer. In the early 1990s she was the house photographer at Boy Bar on St. Marks Place, taking thousands of pictures of its drag shows and of the Pyramid Club, Wigstock and Pride. A former CBGB employee, she now produces WBAI's Living for the City and made This Ain't No Disco: This Is CBGB, an audio documentary on the club's first wave.",
    timeline: [
      ["1990s", "House photographer at Boy Bar on St. Marks Place, shooting its drag shows night after night"],
      ["1994", "Photographs Varla Jean Merman at Wigstock on the Greenwich Village waterfront, 4 September"],
      ["1994", "Photographs the Forever in Blue Jeans show on the Boy Bar stage, 11 November"],
      ["2021", "Village Preservation adds the Jillian Jonas Collection, Downtown Drag + Performance in the 1990s, to its image archive"],
      ["2025", "This Ain't No Disco: This Is CBGB on WBAI, Episode 2, How It Began, on 21 September"],
      ["2026", "The series goes on for CBGB's 50th: The Club Opens and For Us It Was Oz, in September"],
    ],
    liftedUp: [],
    rooms: ["Boy Bar", "Pyramid Club", "Wigstock", "CBGB", "St. Marks Place"],
    also: { heading: "In front of her camera", names: ["Varla Jean Merman"] },
    said: [],
    videos: [
      { id: "28lVEEGCEGw", title: "Pilot - This Ain't No Disco: This Is CBGB, Episode 1" },
      { id: "8EVuxTaYsUU", title: "How It Began - This Ain't No Disco: This Is CBGB, Episode 2" },
      { id: "J74BM-Y-SuU", title: "The Club Opens - This Ain't No Disco: This Is CBGB, Episode 3 Part 1" },
      { id: "TkgTwnTI4bk", title: "The Club Opens And Beyond - This Ain't No Disco: This Is CBGB, Episode 3 Part 2" },
      { id: "VPRBVPBELzE", title: "For Us It Was Oz - This Ain't No Disco: This Is CBGB, Episode 4" },
    ],
  },
  // Story-name pages batch 2, living (daily run 14 Dec 2026). No guest names any of them on the show (all 63 transcripts
  // searched), so no quote walls. Videos and playlists still to find (living baseline rule 4, needs the built-in browser).
  // Koshin Satoh - H. Lorenzo's designer page (read 14 Dec 2026: brand since 1975, Tokyo Collection since 1983, Paris and New
  // York from 1986, worn by Miles Davis and Andy Warhol) and our Fashion show at the Tunnel page (Warhol's diary, 17 Feb 1987).
  // Alive: no death report found (English and Japanese web search, 14 Dec 2026) - an assumption.
  "koshin-satoh": {
    story:
      "The Tokyo designer whose show at the Tunnel on 17 February 1987 was Andy Warhol's last public appearance: Warhol and Miles Davis walked his runway, and Benjamin Liu ran the show.",
    timeline: [
      ["1975", "Starts his own label in Tokyo"],
      ["1983", "Shows at the Tokyo Collection"],
      ["1986", "Shows in Paris and New York too"],
      ["17 Feb 1987", "His fashion show at the Tunnel: Andy Warhol and Miles Davis on the runway, coordinated by Benjamin Liu"],
      ["Later", "Designs interiors, watches, objects and graphics as well as clothes"],
    ],
    liftedUp: [],
    rooms: ["The Tunnel"],
    also: { heading: "On his runway", names: ["Andy Warhol", "Miles Davis", "Benjamin Liu"] },
    // Living people baseline, catch-up batch B (19 Dec 2026): videos found on YouTube, each one checked as embeddable (oEmbed).
    videos: [
      { id: "ASW7jN75UYY", title: "Koshin Satoh, autumn-winter 1995/96 collection, at Yellow in Tokyo", kind: "On stage" },
      { id: "PPzc6_NXM-M", title: "Koshin Satoh, autumn-winter 1996/97 collection, at the Sony Building in Tokyo", kind: "On stage" },
      { id: "sB6VnhKPpE8", title: "Koshin Satoh at Asia Fashion Week (FashionTV)", kind: "On stage" },
      { id: "odVZdFjIUsI", title: "Mark Kamins presents Koshin Satoh - Say You Love Me (1990)", kind: "Music video" },
    ],
    said: [],
  },
  // Neneh Cherry - Wikipedia "Neneh Cherry" (read 14 Dec 2026). Named in our Judy Blame story (he styled her).
  "neneh-cherry": {
    story:
      "The Stockholm-born singer who came up through London's punk and post-punk scene. Buffalo Stance and Raw Like Sushi made her a star, dressed in the Buffalo look of Ray Petri and her stylist Judy Blame.",
    timeline: [
      ["1964", "Born in Stockholm on 10 March"],
      ["Late 1970s", "Moves to London and into the punk and post-punk scene"],
      ["1986", "On her way to Japan as a model for Ray Petri's Buffalo Posse"],
      ["1988", "Buffalo Stance, number 3 in Britain"],
      ["1989", "Raw Like Sushi, her first album"],
      ["1992", "Homebrew"],
      ["2014", "Blank Project"],
      ["2018", "Broken Politics, produced by Four Tet"],
      ["2024", "A Thousand Threads, her memoir"],
    ],
    liftedUp: [],
    rooms: ["London"],
    also: { heading: "Who dressed her", names: ["Judy Blame"] },
    // Living people baseline, catch-up batch A (Lisa, 19 Dec 2026): videos found on YouTube, each one checked as embeddable
    // (oEmbed); `at` = the A–Z places it names.
    videos: [
      { id: "JWsRz3TJDEY", title: "Neneh Cherry - Buffalo Stance (1988), directed by John Maybury", kind: "Music video" },
      { id: "OJ9VBMBS3qE", title: "Neneh Cherry - Manchild (1989)", kind: "Music video" },
      { id: "wqCpjFMvz-k", title: "Youssou N'Dour and Neneh Cherry - 7 Seconds (1994)", kind: "Music video" },
      { id: "0SGcDR5E7aw", title: "Manchild, live at the BRIT Awards, 1990", kind: "On stage" },
      { id: "PFjRdOUQnb4", title: "Buffalo Stance, live at Glastonbury, 2019", kind: "On stage" },
    ],
    workVideos: { "Neneh Cherry – 'Buffalo Stance'": "JWsRz3TJDEY", "Neneh Cherry – Raw Like Sushi": "OJ9VBMBS3qE", "Youssou N'Dour – '7 Seconds'": "wqCpjFMvz-k" },
    said: [],
  },
  // Annina Nosei (Lisa, 16 Dec 2026, Basquiat thread: "Amina nosei"). Wikipedia "Annina Nosei" (read 16 Dec 2026: born
  // 1939 in Rome, living; Sonnabend Paris; Fulbright 1964; Gagosian's loft at 421 West Broadway 1979; 100 Prince Street
  // 1980; Public Address 1981; Basquiat's basement studio and first American solo show March 1982; Chelsea 1995; closed
  // 2006; catalogues to Magazzino 2024) and Gallery 98 "Annina Nosei Gallery: a story told in art ephemera". No guest
  // names her on the show (all 63 transcripts searched), so no quote wall.
  "annina-nosei": {
    story:
      "The Rome-born dealer who gave Jean-Michel Basquiat the basement of her SoHo gallery as a studio, and in March 1982 his first solo show in America. Her Public Address show of 1981 hung him with Keith Haring, Barbara Kruger and Jenny Holzer.",
    timeline: [
      ["1939", "Born in Rome"],
      ["1960s", "Doctorates in literature and philosophy at the University of Rome; works at Ileana Sonnabend's gallery in Paris"],
      ["1964", "Comes to America on a Fulbright grant and teaches, at the University of Michigan and later UCLA"],
      ["1979", "Shows art in Larry Gagosian's loft at 421 West Broadway"],
      ["1980", "Opens her own gallery in SoHo, with a big basement"],
      ["1981", "Public Address, with Jean-Michel Basquiat, Keith Haring, Barbara Kruger and Jenny Holzer; Basquiat paints in her basement"],
      ["1982", "Basquiat's first American solo show, in March; later that year he moves on to Bruno Bischofberger"],
      ["1995", "Moves the gallery to West 22nd Street in Chelsea; Shirin Neshat's solo show that September"],
      ["2006", "Closes the gallery; its archive goes to NYU's Fales Library"],
      ["2024", "Gives the gallery's catalogues to Magazzino Italian Art in Cold Spring, New York"],
    ],
    liftedUp: ["Jean-Michel Basquiat", "Keith Haring", "Barbara Kruger", "Jenny Holzer"],
    rooms: ["SoHo"],
    // Living people baseline, catch-up batch B (19 Dec 2026): videos found on YouTube, each one checked as embeddable (oEmbed).
    videos: [
      { id: "xSlxyCLG71Q", title: "Annina Nosei, Basquiat's art dealer, filmed by Paul Tschinkel for Inner-Tube Video (1988)" },
      { id: "SgNWp6AuREQ", title: "Annina Nosei on Basquiat (Phillips)" },
      { id: "srRS6WityCs", title: "Annina Nosei on Rai International, New York" },
    ],
    said: [],
  },
  // People the Netflix Basquiat film (2026) shows (Basquiat thread, 16 Dec 2026; Lisa: "check in all people ... mentioned in
  // that documentary"). No guest names them on the show (all 63 transcripts searched), so no quote walls.
  // Al Diaz - Wikipedia "Al Diaz (artist)" (read 16 Dec 2026); RogerEbert.com and Blackfilm.com on the 2026 film.
  "al-diaz": {
    story:
      "The New York graffiti writer who made SAMO with Jean-Michel Basquiat: from 1978 the two of them sprayed short, strange lines signed SAMO© on walls around SoHo and the Lower East Side, until \"SAMO© IS DEAD\" ended it in 1979. He plays percussion on Beat Bop and talks in Netflix's 2026 Basquiat film.",
    timeline: [
      ["1959", "Born 10 June at Bellevue Hospital in New York, to Puerto Rican parents"],
      ["1971", "Starts writing graffiti at 12, as BOMB-1, after his cousin SIETE"],
      ["1977", "Makes a school paper, Basement Blues Press, with Jean-Michel Basquiat"],
      ["1978", "SAMO© starts; the Village Voice writes about it"],
      ["1979", "SAMO© IS DEAD appears around the city"],
      ["1983", "Percussion on Beat Bop, Basquiat's record with Rammellzee and K-Rob"],
      ["2016", "Back to art: new lines cut from old New York subway signs, and SAMO© again"],
      ["2017", "In Sara Driver's Boom for Real"],
      ["2023", "City of Kings, his show at Howl! Happening"],
      ["2026", "Talks in Netflix's Jean-Michel Basquiat film"],
    ],
    liftedUp: [],
    rooms: ["SoHo", "Lower East Side", "Howl! Happening"],
    also: { heading: "SAMO with", names: ["Jean-Michel Basquiat"] },
    // Living people baseline, catch-up batch B (19 Dec 2026): videos found on YouTube, each one checked as embeddable (oEmbed).
    videos: [
      { id: "IBx0uBmi0ZQ", title: "How Al Diaz and Jean-Michel Basquiat made SAMO, told by Al Diaz (Silver Tuna Studios)" },
      { id: "BqV3PbfW93g", title: "\"SAMO\", an interview with Al Diaz" },
      { id: "6ett9rtjwWA", title: "Al Diaz (Bomb One/SAMO), art talk at the Museum of Graffiti" },
      { id: "AgkR7O1LsMM", title: "Zeitgeist: The Art Scene of Teenage Basquiat, Al Diaz at Howl! Happening", at: ["Howl! Happening"] },
      { id: "y6chyTfrO28", title: "City of Kings, the panel at Howl! Happening", at: ["Howl! Happening"] },
      { id: "eLuySKwDvhM", title: "Jean-Michel Basquiat (Netflix, 2026), the trailer" },
    ],
    workVideos: { "City of Kings": "y6chyTfrO28", "Jean-Michel Basquiat (2026 film)": "eLuySKwDvhM" },
    said: [],
  },
  // Jennifer Goode - Interview magazine "Jennifer Goode and Area's Heyday" (13 Feb 2017), The Art Newspaper (10 Dec 2026) and
  // RogerEbert.com on the 2026 film. Living page: only what she has said in public herself.
  "jennifer-goode": {
    story:
      "Eric Goode's sister, who bought the props for Area's changing themes as its prop girl from 1983 to 1987, and was Jean-Michel Basquiat's girlfriend from 1984 to 1987, after they met at the club. She tells their story in Netflix's 2026 Basquiat film.",
    timeline: [
      ["1983", "Her brothers Eric and Christopher open Area; she joins its art department as the prop girl, a new look every six weeks"],
      ["1984", "Meets Jean-Michel Basquiat at Area"],
      ["1984-1987", "Travels with him to Japan, Mexico, Martinique, France and Africa"],
      ["1987", "Ends the relationship"],
      ["2017", "Tells Interview magazine about Area's heyday; manages the B Bar in NoHo"],
      ["2026", "Talks in Netflix's Jean-Michel Basquiat film"],
    ],
    liftedUp: [],
    rooms: ["Area"],
    also: { heading: "Her brother", names: ["Eric Goode"] },
    // Living people baseline, catch-up batch B (19 Dec 2026): videos found on YouTube, each one checked as embeddable (oEmbed).
    videos: [
      { id: "eLuySKwDvhM", title: "Jean-Michel Basquiat (Netflix, 2026), the trailer" },
    ],
    workVideos: { "Jean-Michel Basquiat (2026 film)": "eLuySKwDvhM" },
    said: [],
  },
  // Victoria Tennant - Wikipedia "Victoria Tennant" (read 14 Dec 2026). Named in our Peppo Vanini story (married 1969-1976).
  "victoria-tennant": {
    story:
      "The London-born actress, daughter of the ballerina Irina Baronova, who was married to Xenon's Peppo Vanini from 1969 to 1976 before Hollywood: The Winds of War, All of Me and L.A. Story.",
    timeline: [
      ["1950", "Born in London on 30 September"],
      ["1969", "Marries Peppo Vanini; they divorce in 1976"],
      ["1972", "The Ragman's Daughter"],
      ["1983", "The Winds of War on television"],
      ["1984", "All of Me, with Steve Martin, whom she marries in 1986"],
      ["1987", "Flowers in the Attic"],
      ["1991", "L.A. Story"],
      ["2014", "Writes her mother's life, Irina Baronova and the Ballets Russes de Monte Carlo"],
    ],
    liftedUp: [],
    rooms: ["London"],
    also: { heading: "Married to", names: ["Peppo Vanini"] },
    // Living people baseline, catch-up batch B (19 Dec 2026): videos found on YouTube, each one checked as embeddable (oEmbed).
    videos: [
      { id: "Ssy1GPhNBLo", title: "Victoria Tennant on L.A. Story, 1991 (Bobbie Wygant Archive)" },
      { id: "s3bSwXLLAik", title: "Victoria Tennant on her book about Irina Baronova and the Ballets Russes de Monte Carlo (Connie Martinson)" },
      { id: "pYZ6HEFDbEg", title: "The Winds of War (1983), the trailer" },
      { id: "y2FgCNpq7II", title: "All of Me (1984), the trailer" },
      { id: "0eCSmfP4g2c", title: "L.A. Story (1991), the trailer" },
    ],
    workVideos: { "The Winds of War": "pYZ6HEFDbEg", "All of Me (1984 film)": "y2FgCNpq7II", "L.A. Story": "0eCSmfP4g2c", "Irina Baronova and the Ballets Russes de Monte Carlo": "s3bSwXLLAik" },
    said: [],
  },
  // Story-name pages batch 3, living (daily run 15 Dec 2026). No guest names any of them on the show (all 63 transcripts
  // searched; "Mr. Blackwell" in S02E05 is the designer), so no quote walls. Videos and playlists still to find.
  // Carine Roitfeld - Wikipedia "Carine Roitfeld" (read 15 Dec 2026; CR Fashion Book issue 28, spring 2026). Named in our
  // Mario Testino story (the Gucci campaigns with Tom Ford).
  "carine-roitfeld": {
    story:
      "The Paris stylist and editor behind the sharp, sexy Gucci of the 1990s with Tom Ford and Mario Testino, then ten years editor of Vogue Paris, then her own magazine, CR Fashion Book.",
    timeline: [
      ["1954", "Born in Paris on 19 September"],
      ["1970s", "Starts as a model at 18, then styles and writes for French Elle"],
      ["Mid-1990s", "The Gucci campaigns with Tom Ford and Mario Testino"],
      ["2001", "Editor-in-chief of Vogue Paris"],
      ["2011", "Leaves Vogue Paris"],
      ["2012", "Starts CR Fashion Book"],
      ["2026", "CR Fashion Book reaches issue 28"],
    ],
    liftedUp: [],
    rooms: ["Paris"],
    also: { heading: "On the Gucci campaigns", names: ["Tom Ford", "Mario Testino"] },
    // Living people baseline, catch-up batch B (19 Dec 2026): videos found on YouTube, each one checked as embeddable (oEmbed).
    videos: [
      { id: "g_E_-Ry7Tjs", title: "Carine Roitfeld looks back at the looks of her career (Vogue France)" },
      { id: "_2yoCwqGbSE", title: "Carine Roitfeld on her most memorable shoots (Vogue Singapore)" },
      { id: "vGMdJVZUjFg", title: "Mademoiselle C (2013), the US trailer" },
    ],
    workVideos: { "Mademoiselle C": "vGMdJVZUjFg" },
    said: [],
  },
  // Chaka Khan - Wikipedia "Chaka Khan" (read 15 Dec 2026); Grammy Lifetime Achievement Award (AP, 1 Feb 2026); Chakzilla
  // with Sia (Chicago Sun-Times, 16 Sep 2026). Named in our Whitney Houston story (Whitney sang backing for her).
  "chaka-khan": {
    story:
      "The Chicago queen of funk, from Rufus to I'm Every Woman and I Feel for You. A teenage Whitney Houston sang backing vocals for her, and later took I'm Every Woman back up the charts.",
    timeline: [
      ["1953", "Born Yvette Marie Stevens in Chicago on 23 March"],
      ["1974", "Tell Me Something Good with Rufus"],
      ["1978", "I'm Every Woman, her first solo single"],
      ["Late 1970s", "Whitney Houston sings backing vocals for her"],
      ["1984", "I Feel for You, with Melle Mel's rap and Stevie Wonder's harmonica"],
      ["1993", "Whitney's I'm Every Woman, from The Bodyguard"],
      ["2023", "Into the Rock and Roll Hall of Fame"],
      ["2026", "A Grammy Lifetime Achievement Award, and Chakzilla, her album with Sia"],
    ],
    liftedUp: [],
    rooms: ["Chicago"],
    also: { heading: "Sang behind her", names: ["Whitney Houston"] },
    // Living people baseline, catch-up batch A (19 Dec 2026): videos checked as embeddable (oEmbed).
    videos: [
      { id: "YW0sxgYAmLM", title: "Chaka Khan - I Feel for You (1984)", kind: "Music video" },
      { id: "DVDCNmdi7QI", title: "Chaka Khan - I'm Every Woman (1978)", kind: "Music video" },
      { id: "BNirQXe8HOA", title: "Rufus and Chaka Khan - Ain't Nobody (1983)", kind: "Music video" },
      { id: "3Fbwok5caD8", title: "Rufus - Tell Me Something Good, on The Midnight Special, 5 July 1974", kind: "On stage" },
      { id: "Gse1LKXuV2M", title: "Chaka Khan: Tiny Desk Concert (NPR Music)", kind: "On stage" },
    ],
    workVideos: { "Chaka Khan – 'I Feel for You'": "YW0sxgYAmLM", "Chaka Khan – 'I'm Every Woman'": "DVDCNmdi7QI", "Rufus and Chaka Khan – 'Ain't Nobody'": "BNirQXe8HOA", "Rufus and Chaka Khan – 'Tell Me Something Good'": "3Fbwok5caD8" },
    said: [],
  },
  // Chris Blackwell - Wikipedia "Chris Blackwell" (read 15 Dec 2026, alive, 88). Named in our Mark Kamins story (A&R at Island
  // for him); also on our Bob Marley and Grace Jones Nightclubbing pages.
  "chris-blackwell": {
    story:
      "The founder of Island Records, who took Bob Marley to the world, made Grace Jones a disco and new wave star at his Compass Point Studios, and gave Mark Kamins his A&R job.",
    timeline: [
      ["1937", "Born in London on 22 June; grows up partly in Jamaica"],
      ["1959", "Starts Island Records in Jamaica"],
      ["1964", "Millie Small's My Boy Lollipop"],
      ["1973", "Catch a Fire, Bob Marley and the Wailers on Island"],
      ["1977", "Builds Compass Point Studios in Nassau, the Bahamas"],
      ["1979", "Mark Kamins works A&R at Island for him"],
      ["1981", "Produces Grace Jones's Nightclubbing at Compass Point"],
      ["1989", "Sells Island"],
      ["2022", "The Islander, his memoir"],
    ],
    liftedUp: [],
    rooms: ["Compass Point Studios", "Jamaica"],
    also: { heading: "On his label", names: ["Bob Marley", "Grace Jones", "Mark Kamins"] },
    // Living people baseline, catch-up batch B (19 Dec 2026): videos found on YouTube, each one checked as embeddable (oEmbed).
    videos: [
      { id: "NFYwci47lSM", title: "Keep On Running: 50 Years of Island Records (Island Records UK)" },
      { id: "El3aGL_O57s", title: "Chris Blackwell interview at the 52nd Grammy Awards (CBS)" },
      { id: "Br3x1p6qot8", title: "Chris Blackwell on Island, from Millie to U2 (Rock's Backpages)" },
      { id: "fMw4_QPDxPo", title: "Millie Small - My Boy Lollipop (1964)", kind: "Music video" },
      { id: "rf8GjhXvOjU", title: "Bob Marley and the Wailers - Stir It Up, from Catch a Fire, on The Old Grey Whistle Test (1973)", kind: "On stage" },
      { id: "evLNkHj8o_I", title: "The Islander, read from the audiobook (Bonnier Books UK)" },
    ],
    workVideos: { "Island Records": "NFYwci47lSM", "Millie Small – 'My Boy Lollipop'": "fMw4_QPDxPo", "Bob Marley and the Wailers – Catch a Fire": "rf8GjhXvOjU", "The Islander": "evLNkHj8o_I" },
    said: [],
  },
  // David Fincher - Wikipedia "David Fincher" (read 15 Dec 2026); Netflix Tudum on The Further Mis-Adventures of Cliff Booth
  // (2026). Named in our Naomi Campbell story (Freedom! '90).
  "david-fincher": {
    story:
      "The director who made the supermodel video: George Michael's Freedom! '90, with Naomi Campbell, Linda Evangelista, Christy Turlington, Cindy Crawford and Tatjana Patitz. Before Se7en and Fight Club, he made Madonna's Vogue.",
    timeline: [
      ["1962", "Born in Denver on 28 August"],
      ["1986", "Co-founds Propaganda Films"],
      ["1989", "Madonna's Express Yourself"],
      ["1990", "Madonna's Vogue, and George Michael's Freedom! '90 with five supermodels"],
      ["1995", "Se7en"],
      ["1999", "Fight Club"],
      ["2010", "The Social Network"],
      ["2026", "The Further Mis-Adventures of Cliff Booth, with Brad Pitt"],
    ],
    liftedUp: [],
    rooms: [],
    also: { heading: "In Freedom! '90", names: ["Naomi Campbell", "Linda Evangelista", "Christy Turlington", "Cindy Crawford", "George Michael"] },
    // Living people baseline, catch-up batch A (19 Dec 2026): videos checked as embeddable (oEmbed).
    videos: [
      { id: "diYAc7gB-0A", title: "George Michael - Freedom! '90 (1990), his video with the five supermodels", kind: "Music video" },
      { id: "GuJQSAiODqI", title: "Madonna - Vogue (1990), his black-and-white video", kind: "Music video" },
      { id: "GsVcUzP_O_8", title: "Madonna - Express Yourself (1989)", kind: "Music video" },
      { id: "HwXDYAUMFHM", title: "David Fincher talks to Henry Rollins (IFC, 2004)" },
      { id: "KPOuJGkpblk", title: "Se7en (1995), the trailer" },
      { id: "BdJKm16Co6M", title: "Fight Club (1999), the trailer" },
    ],
    workVideos: { "George Michael – 'Freedom! '90'": "diYAc7gB-0A", "Vogue": "GuJQSAiODqI", "Madonna – 'Express Yourself'": "GsVcUzP_O_8", "Se7en": "KPOuJGkpblk", "Fight Club": "BdJKm16Co6M" },
    said: [],
  },
  // David Gwinnutt - Wikipedia "David Gwinnutt" (read 15 Dec 2026); National Portrait Gallery, "Trojan; Leigh Bowery". Named
  // in our Trojan story (his 1983 photograph of Trojan and Leigh Bowery). Alive: no death report found - an assumption.
  "david-gwinnutt": {
    story:
      "The London photographer of the 1980s art and club scene. His 1983 picture of Trojan and Leigh Bowery at their Whitechapel flat is in the National Portrait Gallery, with twenty more of his portraits.",
    timeline: [
      ["1961", "Born"],
      ["1983", "Photographs Trojan and Leigh Bowery at their flat in Whitechapel"],
      ["1980s", "Photographs London's art and club scene: artists, writers and club faces"],
      ["2000", "The Visitor, his 1980s and 90s portraits, at the Fine Art Society"],
      ["2017", "Before We Were Men, his first solo display at the National Portrait Gallery, and his book The White Camera Diaries"],
    ],
    liftedUp: [],
    rooms: ["London"],
    also: { heading: "In front of his camera", names: ["Trojan", "Leigh Bowery"] },
    said: [],
  },
  // Story-name pages batch 4, living (daily run 16 Dec 2026). No guest names any of them on the show (all 63 transcripts
  // searched), so no quote walls. Videos and playlists still to find.
  // Jesse Malin - Wikipedia "Jesse Malin" (read 16 Dec 2026). Named in our Howie Pyro story (D Generation).
  "jesse-malin": {
    story:
      "The Queens punk who fronted a hardcore band at twelve, started D Generation with Howie Pyro in 1991, and became the East Village's own songwriter. After a spinal stroke in 2023, his life became an off-Broadway musical.",
    timeline: [
      ["1967", "Born in Queens on 26 January"],
      ["Late 1970s", "Fronts the hardcore band Heart Attack, aged about 12"],
      ["1991", "Starts D Generation with Howie Pyro"],
      ["1999", "D Generation splits after three albums"],
      ["2002", "The Fine Art of Self Destruction, his first solo album, produced by Ryan Adams"],
      ["2023", "A rare spinal stroke on 4 May leaves him paralysed from the waist down"],
      ["2026", "Silver Manhattan, a musical about his life, opens off-Broadway; Hollywood Forever, his song for Howie Pyro"],
    ],
    liftedUp: [],
    rooms: ["East Village"],
    also: { heading: "In D Generation with", names: ["Howie Pyro"] },
    // Living people baseline, catch-up batch B (19 Dec 2026): videos found on YouTube, each one checked as embeddable (oEmbed).
    videos: [
      { id: "5owZfoGwdAs", title: "D Generation - No Way Out, the video", kind: "Music video" },
      { id: "eL_i2envF60", title: "Jesse Malin - The Fine Art of Self Destruction, with Ryan Adams, at the Bowery Ballroom, 29 Dec 2015", kind: "On stage" },
      { id: "eoHAqabSxAQ", title: "Jesse Malin's Silver Manhattan to open off-Broadway (ABC News)" },
      { id: "wLHgY4jlNaU", title: "Jesse Malin's Silver Manhattan: A Musical Guide to Survival" },
    ],
    workVideos: { "D Generation – 'No Way Out'": "5owZfoGwdAs", "Jesse Malin – The Fine Art of Self Destruction": "eL_i2envF60", "Silver Manhattan": "wLHgY4jlNaU" },
    said: [],
  },
  // John Jesurun - Wikipedia "John Jesurun" (read 16 Dec 2026); MacArthur Foundation, class of 1996. Named in our Pyramid Club
  // story (Chang in a Void Moon, 1982).
  "john-jesurun": {
    story:
      "The playwright who started Chang in a Void Moon at the Pyramid in 1982, a serial play with a new episode every week, like a live soap opera. He has kept writing episodes for forty years.",
    timeline: [
      ["1951", "Born in Battle Creek, Michigan"],
      ["1982", "Chang in a Void Moon starts at the Pyramid Club"],
      ["1985", "A Bessie Award for Chang"],
      ["1986", "Deep Sleep"],
      ["1996", "A MacArthur Fellowship"],
      ["2021", "New Chang episodes at La MaMa"],
    ],
    liftedUp: [],
    rooms: ["Pyramid Club", "La MaMa"],
    // Living people baseline, catch-up batch B (19 Dec 2026): videos found on YouTube, each one checked as embeddable (oEmbed).
    videos: [
      { id: "e2DI2QIMlc8", title: "John Jesurun's Chang in a Void Moon, episode 62 (La MaMa)", at: ["La MaMa"], kind: "On stage" },
      { id: "X58sREogjYo", title: "Art Work: an evening with John Jesurun (The New School)" },
      { id: "UtE9w3LrbTc", title: "John Jesurun on Distant Observer, a talkback at La MaMa", at: ["La MaMa"] },
    ],
    workVideos: { "Chang in a Void Moon": "e2DI2QIMlc8", "La MaMa": "e2DI2QIMlc8" },
    said: [],
  },
  // Jonathan Newhouse - Wikipedia "Jonathan Newhouse" (read 16 Dec 2026). Named in our Balade de l'Amour page (his catalogue).
  "jonathan-newhouse": {
    story:
      "The Condé Nast cousin who ran its magazines outside America for thirty years, and published the catalogue of Susanne Bartsch's Balade de l'Amour in Paris. Before that he was the publisher of Details.",
    timeline: [
      ["1952", "Born in New York on 30 March"],
      ["1980", "Joins Condé Nast, his family's company"],
      ["Late 1980s", "Publisher of Details"],
      ["1989", "Takes over Condé Nast International"],
      ["1992", "Publishes the catalogue of the Balade de l'Amour"],
      ["2019", "Chairman of Condé Nast"],
    ],
    liftedUp: [],
    rooms: ["Details", "Vogue"],
    also: { heading: "His family's company", names: ["Si Newhouse"] },
    said: [],
  },
  // Kelly Klein - AOL/Us Weekly "Where is Kelly Klein now" and Fashionista, 23 Oct 2015 (read 16 Dec 2026). Birth year not
  // found. Named in our Calvin Klein story (Warhol's memorial, 1987).
  "kelly-klein": {
    story:
      "The designer turned photographer who married Calvin Klein in 1986. She went to Andy Warhol's memorial with him, and has made six books of other people's pictures and one of her own.",
    timeline: [
      ["Early 1980s", "Studies at FIT, works at Ralph Lauren, then joins Calvin Klein as an assistant designer in 1981"],
      ["1986", "Marries Calvin Klein in Rome"],
      ["1987", "At Andy Warhol's memorial with Calvin"],
      ["1996", "The two separate; the divorce comes in 2006"],
      ["2015", "Photographs by Kelly Klein, 35 years of her own pictures"],
      ["Now", "Makes ceramics, between Palm Beach and the Hamptons"],
    ],
    liftedUp: [],
    rooms: ["Palm Beach"],
    also: { heading: "Married to", names: ["Calvin Klein"] },
    // Living people baseline, catch-up batch C (19 Dec 2026): videos found on YouTube, each one checked as embeddable (oEmbed).
    videos: [
      { id: "e_uDvfh0n_s", title: "Kelly Klein launches Pools, 1992 (Fashion Television)" },
      { id: "q5oaJj1YLfQ", title: "Pools: Reflections, her book of swimming pools by great photographers (Rizzoli)" },
      { id: "SGX8E4WAhC8", title: "Kelly Klein breaks down her outfits in Ron Galella's pictures (Ron Galella, Ltd.)" },
    ],
    workVideos: { "Pools": "e_uDvfh0n_s", "Pools: Reflections": "q5oaJj1YLfQ" },
    said: [],
  },
  // Larry Gagosian - Wikipedia "Larry Gagosian" (read 16 Dec 2026); Hypebeast, May 2026 (Barry Avrich's documentary). Named
  // in our Jean-Michel Basquiat story (the 1982 Los Angeles show).
  "larry-gagosian": {
    story:
      "The poster seller from Westwood who became the biggest art dealer in the world. In 1982 he and Annina Nosei gave Jean-Michel Basquiat a show in Los Angeles, and Basquiat painted in the studio under his house in Venice.",
    timeline: [
      ["1945", "Born in Los Angeles on 19 April"],
      ["1970s", "Sells posters near UCLA, in Westwood"],
      ["1978", "Opens his first gallery, on La Brea Avenue in West Hollywood"],
      ["1979", "David Salle's first show, in a SoHo loft, with Annina Nosei"],
      ["1982", "Jean-Michel Basquiat's show in Los Angeles; Basquiat paints in the studio under his Venice house"],
      ["Mid-1980s", "Opens his New York gallery on West 23rd Street"],
      ["2026", "Shadow Man, Barry Avrich's documentary about him"],
    ],
    liftedUp: ["Jean-Michel Basquiat"],
    rooms: ["Los Angeles", "New York"],
    // Living people baseline, catch-up batch A (19 Dec 2026): videos checked as embeddable (oEmbed).
    videos: [
      { id: "_aozhJXxPt8", title: "Larry Gagosian on his eye for art, the extended interview (CBS Sunday Morning)" },
      { id: "6FgcVapAo9w", title: "Larry Gagosian in conversation with Glenn Fuhrman (92nd Street Y)" },
    ],
    workVideos: { "Gagosian": "_aozhJXxPt8" },
    said: [],
  },
  // Lee Quiñones - Wikipedia "Lee Quiñones" (read 16 Dec 2026). Named in our Patti Astor story (Fun Gallery, 1983).
  "lee-quinones": {
    story:
      "The subway painter from the Lower East Side who covered whole trains in the 1970s, then starred as Zoro in Wild Style and showed at Patti Astor's Fun Gallery.",
    timeline: [
      ["1960", "Born in Ponce, Puerto Rico; grows up on the Lower East Side"],
      ["1974", "Starts painting subway cars"],
      ["1976", "One of the Fabulous Five, who paint one of the first whole trains to run in service"],
      ["1978", "Howard the Duck, the first whole handball court mural"],
      ["1979", "Shows in Rome with Fab 5 Freddy"],
      ["1983", "Zoro in Wild Style; shows at the Fun Gallery"],
      ["2017", "In Boom for Real, the film about young Basquiat"],
    ],
    liftedUp: [],
    rooms: ["Fun Gallery", "Lower East Side"],
    also: { heading: "In Wild Style with", names: ["Patti Astor", "Fab 5 Freddy"] },
    // Living people baseline, catch-up batch A (19 Dec 2026): videos checked as embeddable (oEmbed).
    videos: [
      { id: "ojDpj8m3m18", title: "Lee Quiñones: graffiti and the gallery (Hyperallergic)" },
      { id: "w8w-NbAPoo0", title: "Lee Quiñones, the Wild Style interview" },
      { id: "zLFWEuTfVhA", title: "Lee Quiñones on the myths and mystique of graffiti (artnet, live in Miami)" },
      { id: "iq96MJpFrsA", title: "Wild Style (1983), the trailer of the 4K restoration" },
    ],
    workVideos: { "Wild Style": "iq96MJpFrsA" },
    said: [],
  },
  // Story-name pages batch 5, living (daily run 17 Dec 2026). No guest names any of them on the show, so no quote walls.
  // Lindsey Buckingham - Wikipedia "Lindsey Buckingham" (read 17 Dec 2026). Named in our Stevie Nicks story.
  "lindsey-buckingham": {
    story:
      "The guitarist and songwriter who brought Stevie Nicks into Fleetwood Mac with him in 1975, and made Rumours with them.",
    timeline: [
      ["1949", "Born in Palo Alto, California, on 3 October"],
      ["1973", "Buckingham Nicks, his album with Stevie Nicks"],
      ["1975", "Joins Fleetwood Mac and brings Stevie with him"],
      ["1977", "Rumours"],
      ["1987", "Leaves after Tango in the Night"],
      ["1997", "Back with the band for The Dance"],
      ["2018", "Out of Fleetwood Mac again"],
      ["2021", "Lindsey Buckingham, his seventh solo album"],
    ],
    liftedUp: ["Stevie Nicks"],
    rooms: [],
    also: { heading: "In the band with", names: ["Stevie Nicks"] },
    // Living people baseline, catch-up batch C (19 Dec 2026): videos found on YouTube, each one checked as embeddable (oEmbed).
    videos: [
      { id: "ozl3L9fhKtE", title: "Fleetwood Mac - Go Your Own Way (1977)", kind: "Music video" },
      { id: "TPxe1KGcvRY", title: "Buckingham Nicks - Frozen Love (1973)", kind: "Music video" },
      { id: "S4061pr3LEs", title: "Lindsey Buckingham on Stevie Nicks and joining Fleetwood Mac (AXS TV, with Dan Rather)" },
      { id: "hIThSD4PAzs", title: "Lindsey Buckingham talks music, with Malcolm Gerrie" },
    ],
    workVideos: { "Fleetwood Mac – 'Go Your Own Way'": "ozl3L9fhKtE", "Buckingham Nicks": "TPxe1KGcvRY" },
    said: [],
  },
  // Lola Rocknrolla - Film Fatales director page and lolarocknrolla.com (read 17 Dec 2026); The Big Johnson from our own
  // Library page (Slamdance 2025, Quad Cinema January 2026). Named in our Dean Johnson story.
  "lola-rocknrolla": {
    story:
      "The New York filmmaker and rock saxophone player who made The Big Johnson, her documentary about the wild life and mysterious death of Dean Johnson.",
    timeline: [
      ["Early years", "Plays tenor sax in rock bands across America, which gives her her name"],
      ["2002", "Dragzilla, her first film"],
      ["Later", "Night of the Living Gay, Nefertitty, and Homo the Musical off Broadway"],
      ["2025", "The Big Johnson at Slamdance"],
      ["2026", "The Big Johnson at the Quad Cinema in New York, then online"],
    ],
    liftedUp: [],
    rooms: ["New York"],
    also: { heading: "Her film about", names: ["Dean Johnson"] },
    // Living people baseline, catch-up batch C (19 Dec 2026): videos found on YouTube, each one checked as embeddable (oEmbed).
    videos: [
      { id: "9fy9wxKN4lQ", title: "The Big Johnson, the trailer" },
      { id: "5ylpoRkbqdY", title: "Lola Rocknrolla's film reel (2011)" },
    ],
    workVideos: { "The Big Johnson": "9fy9wxKN4lQ" },
    said: [],
  },
  // Luc Besson - Wikipedia "Luc Besson" (read 17 Dec 2026); the Gaultier costumes from our Fifth Element page. Named in our
  // Jean Paul Gaultier story.
  "luc-besson": {
    story:
      "The French director of Subway, Nikita and Léon, who asked Jean Paul Gaultier to design every costume in The Fifth Element.",
    timeline: [
      ["1959", "Born in Paris on 18 March"],
      ["1985", "Subway"],
      ["1990", "Nikita"],
      ["1994", "Léon: The Professional"],
      ["1997", "The Fifth Element, with every costume by Jean Paul Gaultier"],
      ["2000", "Starts EuropaCorp"],
      ["2025", "Dracula: A Love Tale"],
    ],
    liftedUp: [],
    rooms: ["Paris"],
    also: { heading: "Dressed his film", names: ["Jean Paul Gaultier"] },
    // Living people baseline, catch-up batch C (19 Dec 2026): videos found on YouTube, each one checked as embeddable (oEmbed).
    videos: [
      { id: "jaZMp042PhU", title: "Luc Besson on The Fifth Element (1997)" },
      { id: "pqs9ycvKfD8", title: "The Fifth Element (1997), the trailer" },
      { id: "aAmOFxC0Mtc", title: "Subway (1985), the French trailer" },
    ],
    workVideos: { "The Fifth Element": "pqs9ycvKfD8", "Subway (1985 film)": "aAmOFxC0Mtc" },
    said: [],
  },
  // Pat Hackett - Wikipedia "Pat Hackett (writer)" (read 17 Dec 2026). Birth year not given; alive is an assumption (no death
  // report; in the Netflix series in 2022). Named in our Andy Warhol Diaries page.
  "pat-hackett": {
    story:
      "The Barnard student who came to the Factory in 1968 to type, and stayed to write with Andy Warhol. Every weekday morning he phoned her his diary, and she edited it into The Andy Warhol Diaries.",
    timeline: [
      ["1968", "Comes to the Factory to type up Warhol's tapes"],
      ["1972", "Warhol starts phoning her his diary every morning"],
      ["1975", "The Philosophy of Andy Warhol, from her interviews with him"],
      ["1977", "Writes the script of Bad with Jed Johnson directing"],
      ["1980", "POPism: The Warhol Sixties, with Warhol"],
      ["1989", "Edits The Andy Warhol Diaries"],
      ["2022", "In Netflix's The Andy Warhol Diaries"],
    ],
    liftedUp: [],
    rooms: ["The Factory"],
    also: { heading: "Wrote with", names: ["Andy Warhol"] },
    // Living people baseline, catch-up batch C (19 Dec 2026): videos found on YouTube, each one checked as embeddable (oEmbed).
    videos: [
      { id: "KhHLaF8GV-8", title: "Interview with Pat Hackett, editor of The Andy Warhol Diaries" },
      { id: "aeC76ncf66w", title: "The Andy Warhol Diaries (Netflix, 2022), the trailer" },
    ],
    said: [],
  },
  // Paul Monroe - LACMA Unframed, "Q&A with Paul Monroe: Life and Work of Greer Lankton" (7 Feb 2019, read 17 Dec 2026). Birth
  // year not found; alive. Named in our Greer Lankton story.
  "paul-monroe": {
    story:
      "Greer Lankton's husband, who ran Einstein's on East 7th Street, the boutique of men's dresses where her dolls filled the windows. Since 2007 he has kept her work together in the Greer Lankton Archives.",
    timeline: [
      ["1981", "Peter Hujar introduces him to Greer Lankton"],
      ["1982", "His shop on East 7th Street becomes Einstein's"],
      ["1986", "Greer opens The Doll Club gallery inside Einstein's"],
      ["1987", "Marries Greer on the first night of spring; Peter Hujar is best man, Teri Toye maid of honour, Nan Goldin takes the pictures"],
      ["2007", "Starts the Greer Lankton Archives Museum (G.L.A.M.)"],
    ],
    liftedUp: [],
    rooms: ["East Village"],
    also: { heading: "At the wedding", names: ["Greer Lankton", "Peter Hujar", "Teri Toye", "Nan Goldin"] },
    // Living people baseline, catch-up batch C (19 Dec 2026): videos found on YouTube, each one checked as embeddable (oEmbed).
    videos: [
      { id: "dwvrnXpNmvE", title: "Greer Lankton show, 9 July - 25 September 2011: Paul Monroe's invitation" },
      { id: "k3LBLCnBM04", title: "Greer Lankton, It's All About ME, Not You and Selections from the Archive (Mattress Factory)" },
    ],
    workVideos: { "Greer Lankton Archives Museum": "k3LBLCnBM04" },
    said: [],
  },
  // Philippe Starck - Wikipedia "Philippe Starck" (read 17 Dec 2026). Named in our Les Bains Douches story.
  "philippe-starck": {
    story:
      "The Paris designer who tiled Les Bains Douches black and white, then did Café Costes, the Élysée, Ian Schrager's Royalton hotel in New York and the Juicy Salif lemon squeezer.",
    timeline: [
      ["1949", "Born in Paris on 18 January"],
      ["1978", "Les Bains Douches, his first big interior"],
      ["1983", "Rooms at the Élysée Palace for President Mitterrand"],
      ["1984", "Café Costes in Paris"],
      ["1988", "The Royalton hotel in New York"],
      ["1990", "Juicy Salif for Alessi"],
      ["2000", "The Louis Ghost chair for Kartell"],
    ],
    liftedUp: [],
    rooms: ["Les Bains Douches", "Paris"],
    also: { heading: "In New York for", names: ["Ian Schrager"] },
    // Living people baseline, catch-up batch C (19 Dec 2026): videos found on YouTube, each one checked as embeddable (oEmbed).
    videos: [
      { id: "X2kn-JE0qoQ", title: "Philippe Starck tells Thierry Ardisson how he made Les Bains Douches (INA, in French)", at: ["Les Bains Douches"] },
      { id: "Z4PwHD7XKj0", title: "Philippe Starck: Design and destiny (TED)" },
    ],
    workVideos: { "Les Bains Douches": "X2kn-JE0qoQ" },
    said: [],
  },
  // Ron Delsener - QNS (Dec 2026, read 18 Dec 2026): born 15 July 1936, grew up in Flushing, Beatles at Forest Hills 1964,
  // Schaefer festival, Simon & Garfunkel 1981; Pollstar 13 Oct 2022 (retires); 1966 Rheingold festival from our Hilly Kristal page.
  // Alive. Named in our Hilly Kristal story.
  "ron-delsener": {
    story:
      "New York's concert promoter for six decades: the Beatles at Forest Hills, the summer shows at Wollman Rink in Central Park, Simon & Garfunkel's reunion on the Great Lawn.",
    timeline: [
      ["1936", "Born in New York on 15 July; grows up in Astoria and Flushing"],
      ["1964", "Helps bring the Beatles to the Forest Hills tennis stadium"],
      ["1966", "Starts the Rheingold Central Park Music Festival with Hilly Kristal, later the Schaefer festival at Wollman Rink"],
      ["1981", "Simon & Garfunkel's concert in Central Park"],
      ["2022", "Retires as chairman of Live Nation New York"],
    ],
    liftedUp: [],
    rooms: ["Central Park", "Wollman Rink"],
    also: { heading: "In the park with", names: ["Hilly Kristal", "Bob Dylan"] },
    // Living people baseline, catch-up batch C (19 Dec 2026): videos found on YouTube, each one checked as embeddable (oEmbed).
    videos: [
      { id: "cEH0-CBQVdw", title: "Ron Delsener Presents, the trailer (Abramorama)" },
      { id: "A8hp4dGu07o", title: "Reel to Reel: Ron Delsener Presents, the panel at the GRAMMY Museum" },
      { id: "5JVPdb6Urhw", title: "Simon & Garfunkel - Mrs. Robinson, from The Concert in Central Park (1981)", at: ["Central Park"], kind: "On stage" },
    ],
    workVideos: { "Ron Delsener Presents": "cEH0-CBQVdw", "Simon & Garfunkel – The Concert in Central Park": "5JVPdb6Urhw" },
    said: [],
  },
  // Rusty Egan - Wikipedia "Rusty Egan" (read 18 Dec 2026). Alive. Named in our Steve Strange story.
  "rusty-egan": {
    story:
      "The drummer turned DJ who ran the Blitz with Steve Strange, played the electronic records the New Romantics dressed up for, and co-founded Visage.",
    timeline: [
      ["1957", "Born in London on 19 September"],
      ["1977", "Drummer in the Rich Kids"],
      ["1978", "Bowie nights at Billy's in Soho with Steve Strange"],
      ["1979", "DJ at the Blitz in Covent Garden, to 1981; Visage starts"],
      ["1982", "Opens the Camden Palace with Steve Strange"],
      ["2017", "His album Welcome to the Dancefloor"],
      ["2025", "His autobiography"],
    ],
    liftedUp: [],
    rooms: ["Covent Garden", "London"],
    also: { heading: "Ran the nights with", names: ["Steve Strange", "Boy George"] },
    // Living people baseline, catch-up batch A (19 Dec 2026): videos checked as embeddable (oEmbed); `at` = the A–Z places it
    // names.
    videos: [
      { id: "u_vLFFD3Xak", title: "Rusty Egan and Robert Elms on how the Blitz and the New Romantics changed 80s youth, part 1", at: ["Blitz Club"] },
      { id: "UMPC8QJF6sI", title: "Visage - Fade to Grey (1980)", kind: "Music video" },
      { id: "Ok8IYHu0Fng", title: "Rich Kids - Ghosts of Princes in Towers, on Revolver, 20 May 1978", kind: "On stage" },
    ],
    workVideos: { "Blitz Club": "u_vLFFD3Xak", "Fade to Grey": "UMPC8QJF6sI", "Rich Kids – Ghosts of Princes in Towers": "Ok8IYHu0Fng" },
    said: [],
  },
  // Sarah Burton - Wikipedia "Sarah Burton" (read 18 Dec 2026). Alive. Named in our Alexander McQueen story.
  "sarah-burton": {
    story:
      "Lee McQueen's right hand for fourteen years, who took over his label after he died, made the Duchess of Cambridge's wedding dress and now designs Givenchy.",
    timeline: [
      ["1974", "Born in Macclesfield, Cheshire"],
      ["1997", "Joins Alexander McQueen full-time from Central Saint Martins"],
      ["2000", "Head of womenswear"],
      ["2010", "Creative director of Alexander McQueen, in May"],
      ["2011", "The wedding dress for Catherine Middleton, 29 April"],
      ["2023", "Leaves McQueen after 26 years"],
      ["2024", "Creative director of Givenchy"],
    ],
    liftedUp: [],
    rooms: ["London"],
    also: { heading: "Took over from", names: ["Alexander McQueen", "Givenchy"] },
    // Living people baseline, catch-up batch C (19 Dec 2026): videos found on YouTube, each one checked as embeddable (oEmbed).
    videos: [
      { id: "letshz-RQrw", title: "Diving for McQueen: Sarah Burton talks to Cathy Horyn" },
      { id: "PudujNBEaPs", title: "Sarah Burton, creative director of Alexander McQueen, on her vision (Lives of Style)" },
      { id: "k3wQbpjlNZg", title: "Givenchy, the makeover by Sarah Burton (Loïc Prigent)" },
      { id: "_RZJSL0fNVE", title: "Givenchy, autumn-winter 2026 womenswear, by Sarah Burton", kind: "On stage" },
    ],
    workVideos: { "Alexander McQueen (label)": "PudujNBEaPs", "Givenchy": "_RZJSL0fNVE" },
    said: [],
  },
  // Scarlett Cannon - Dazed, "Iconic Blitz Kid Scarlett Cannon reflects on 40 years of fearless style" (12 Aug 2019, read 18 Dec
  // 2026). Alive (56 in 2019). Named in our Judy Blame story.
  "scarlett-cannon": {
    story:
      "A Blitz Kid who started the Cha-Cha Club in the back bar of Heaven with Judy Blame and Michael Hardy, then walked for Mugler and Gaultier and sat for Nick Knight and Derek Jarman.",
    timeline: [
      ["1979", "A face at the Blitz in Covent Garden"],
      ["1981", "Starts the Cha-Cha Club at Heaven with Judy Blame and Michael Hardy"],
      ["1980s", "Walks for Thierry Mugler and Jean Paul Gaultier; in i-D and Blitz magazine"],
      ["1990s", "Goes to Riga's Untamed Fashion Assembly with Andrew Logan"],
      ["2019", "Scarlett Woman, an exhibition of her looks in Liverpool"],
    ],
    liftedUp: [],
    rooms: ["Heaven", "Covent Garden"],
    also: { heading: "Cha-Cha crowd", names: ["Judy Blame", "Leigh Bowery", "Andrew Logan"] },
    // Living people baseline, catch-up batch A (19 Dec 2026): one embeddable video (oEmbed). Left out: the Scarlett Woman
    // exhibition film (embedding is off).
    videos: [
      { id: "TRoWZ54TXU4", title: "Scarlett Cannon on the Killa Kela podcast: 80s fashion icon, first-generation alternative model" },
    ],
    said: [],
  },
  // Shalom Harlow - Wikipedia "Shalom Harlow" (read 18 Dec 2026). Alive. Named in our Alexander McQueen story.
  "shalom-harlow": {
    story:
      "The Canadian model in the white dress that two robot arms spray-painted at the end of Alexander McQueen's No. 13 show.",
    timeline: [
      ["1973", "Born in Oshawa, Ontario, on 5 December"],
      ["1989", "Spotted at a Cure concert in Toronto, aged 15"],
      ["1995", "First Vogue/VH1 Model of the Year"],
      ["1996", "Co-hosts MTV's House of Style, to 1997"],
      ["1998", "McQueen's No. 13 show in London: the robot arms"],
      ["2001", "Vanilla Sky"],
      ["2018", "Back on the runway for Versace in Milan"],
    ],
    liftedUp: [],
    rooms: ["London"],
    also: { heading: "Walked for", names: ["Alexander McQueen", "Gianni Versace"] },
    // Living people baseline, catch-up batch A (19 Dec 2026): videos checked as embeddable (oEmbed).
    videos: [
      { id: "ErE7O5NceGQ", title: "Alexander McQueen, spring/summer 1999: dress No. 13 on Shalom Harlow", kind: "On stage" },
      { id: "XiwfqSoaCOg", title: "Shalom Harlow breaks down 13 looks from 1993 to now (Vogue, Life in Looks)" },
      { id: "-3L4dK0NL7Q", title: "Shalom Harlow on In & Out, 16 August 1997 (Bobbie Wygant Archive)" },
      { id: "mmyR9n7Er18", title: "Unzipped (1995), the trailer of the 4K restoration" },
    ],
    workVideos: { "Alexander McQueen – No. 13": "ErE7O5NceGQ", "In & Out": "-3L4dK0NL7Q", "Unzipped": "mmyR9n7Er18" },
    said: [],
  },
  // Sophie Fiennes - Wikipedia "Sophie Fiennes" (read 18 Dec 2026). Alive. Named in our Grace Jones story.
  "sophie-fiennes": {
    story:
      "The English documentary maker who filmed Grace Jones at home in Jamaica, in the studio and on stage for Grace Jones: Bloodlight and Bami.",
    timeline: [
      ["1967", "Born in Ipswich on 12 February"],
      ["2003", "Hoover Street Revival, her first feature"],
      ["2006", "The Pervert's Guide to Cinema, with Slavoj Žižek"],
      ["2010", "Over Your Cities Grass Will Grow, in Anselm Kiefer's studio"],
      ["2017", "Grace Jones: Bloodlight and Bami"],
      ["2022", "Four Quartets, with her brother Ralph"],
    ],
    liftedUp: [],
    rooms: ["London"],
    also: { heading: "Filmed", names: ["Grace Jones"] },
    // Living people baseline, catch-up batch C (19 Dec 2026): videos found on YouTube, each one checked as embeddable (oEmbed).
    videos: [
      { id: "DS6PCUgGDv4", title: "Grace Jones: Bloodlight and Bami (2017), the trailer" },
      { id: "XpjAtxt5JRw", title: "Over Your Cities Grass Will Grow (2010), the trailer" },
    ],
    workVideos: { "Grace Jones: Bloodlight and Bami": "DS6PCUgGDv4", "Over Your Cities Grass Will Grow": "XpjAtxt5JRw" },
    said: [],
  },
  // Tim Burton - Wikipedia "Tim Burton" (well-documented filmography). Alive (assumption: no death found). Named in our Lara
  // Parker story (her cameo in his Dark Shadows).
  "tim-burton": {
    story:
      "The Burbank film director of Batman, Edward Scissorhands and Beetlejuice, who made Dark Shadows into a film in 2012 and gave the old cast cameos.",
    timeline: [
      ["1958", "Born in Burbank, California, on 25 August"],
      ["1988", "Beetlejuice"],
      ["1989", "Batman"],
      ["1990", "Edward Scissorhands, with Johnny Depp"],
      ["1994", "Ed Wood"],
      ["2012", "Dark Shadows, with cameos from the TV cast"],
    ],
    liftedUp: [],
    rooms: ["Burbank"],
    also: { heading: "Worked with", names: ["Johnny Depp", "Lara Parker"] },
    // Living people baseline, catch-up batch A (19 Dec 2026): videos checked as embeddable (oEmbed); the trailers play on the
    // film tiles.
    videos: [
      { id: "-J4Ml2pN_ZA", title: "Tim Burton interview, on Sleepy Hollow and his films (1999)" },
      { id: "btg0VYDiQ3Q", title: "Tim Burton on being a weirdo (MTV, 1994)" },
      { id: "po1HJbmow0g", title: "Beetlejuice (1988), the trailer" },
      { id: "dgC9Q0uhX70", title: "Batman (1989), the trailer" },
      { id: "TBHIO60whNw", title: "Edward Scissorhands (1990), the trailer" },
      { id: "V0STiYZh5QE", title: "Dark Shadows (2012), the trailer" },
    ],
    workVideos: { "Beetlejuice": "po1HJbmow0g", "Batman": "dgC9Q0uhX70", "Edward Scissorhands": "TBHIO60whNw", "Dark Shadows (2012 film)": "V0STiYZh5QE" },
    said: [],
  },
  // Story names without a page, batch 7 (19 Dec 2026), full roll-out at creation (Lisa, 19 Dec 2026). Wilson Cruz - Wikipedia
  // "Wilson Cruz" (read 19 Dec 2026). Alive. Videos oEmbed-checked 19 Dec 2026; the Party Monster trailer is left out (living
  // rule: crime). Named in our Angel Melendez story.
  "wilson-cruz": {
    story:
      "The Brooklyn actor who was Rickie Vasquez on My So-Called Life, one of the first gay teenagers on American TV, and played Angel Melendez in Party Monster.",
    timeline: [
      ["1973", "Born in Brooklyn on 27 December"],
      ["1994", "Rickie Vasquez on My So-Called Life"],
      ["1997", "Joins GLAAD's board"],
      ["1998", "Angel in Rent"],
      ["2003", "Angel Melendez in Party Monster"],
      ["2017", "Dr. Hugh Culber on Star Trek: Discovery, to 2024"],
    ],
    liftedUp: [],
    rooms: ["New York"],
    also: { heading: "Played", names: ["Andre Angel Melendez"] },
    said: [],
    videos: [
      { id: "r2Ofz1PcicE", title: "Wilson Cruz on the My So-Called Life scene that healed him (BUILD Series)" },
      { id: "xKnokkCEqnU", title: "Wilson Cruz, Star Trek: Discovery's gay Latino pioneer (LatiNation)" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLYt0xHnoljw8",
    workVideos: { "My So-Called Life": "r2Ofz1PcicE", "Star Trek: Discovery": "xKnokkCEqnU" },
  },
  // Nicola Bateman - Tate, "Nicola Bowery Rainbird on Leigh Bowery" (talk, 27 Jun 2025, read 19 Dec 2026); Minty and the birth
  // from our Leigh Bowery page. Alive. Videos oEmbed-checked 19 Dec 2026. Named in our Leigh Bowery story.
  "nicola-bateman": {
    story:
      "Leigh Bowery's collaborator and wife, who met him at Taboo in 1985. She was the baby in his birth performance and played in Minty; today, as Nicola Bowery Rainbird, she runs his estate and embroiders couture.",
    timeline: [
      ["1985", "Meets Leigh Bowery at Taboo"],
      ["1990", "Born on stage out of Leigh's costume at Kinky Gerlinky"],
      ["1993", "Minty, with Leigh, Richard Torry and Matthew Glamorre"],
      ["1994", "Marries Leigh on 13 May; after his death she runs the Estate of Leigh Bowery"],
      ["2025", "Co-curates Leigh Bowery! at Tate Modern"],
    ],
    liftedUp: [],
    rooms: ["Taboo", "Kinky Gerlinky", "London"],
    also: { heading: "Married to", names: ["Leigh Bowery", "Lucian Freud"] },
    said: [],
    videos: [
      { id: "r9GBO7i-6GI", title: "Minty - That's Nice (video)", kind: "Music video" },
      { id: "yFsRAvbKuHw", title: "Leigh Bowery and Minty on Naked City" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLHosBqO6MUCk",
    workVideos: { Minty: "r9GBO7i-6GI" },
  },
  // Michael Chow - Wikipedia "Michael Chow (restaurateur)" and "Mr Chow" (read 19 Dec 2026). Alive. Videos oEmbed-checked 19 Dec
  // 2026: HBO's trailer and RADII's film of his paintings. Named in our Tina Chow story.
  "michael-chow": {
    story:
      "The Shanghai-born restaurateur behind Mr Chow, in London from 1968, then Beverly Hills and New York, where Warhol, Basquiat, Haring and Madonna came to dinner. Tina Chow was his wife and its hostess.",
    timeline: [
      ["1939", "Born Zhou Yinghua in Shanghai on 7 March"],
      ["1968", "Opens Mr Chow in Knightsbridge, London"],
      ["1972", "Marries Tina Lutz: Tina Chow"],
      ["1974", "Mr Chow in Beverly Hills"],
      ["1979", "Mr Chow on 57th Street, New York"],
      ["2011", "Goes back to painting"],
      ["2023", "AKA Mr. Chow, a film about him, on HBO"],
    ],
    liftedUp: [],
    rooms: ["Mr Chow", "London"],
    also: { heading: "At his tables", names: ["Tina Chow", "Andy Warhol", "Jean-Michel Basquiat", "Keith Haring"] },
    said: [],
    videos: [
      { id: "rPH2pxLx8IQ", title: "AKA Mr. Chow - official trailer (HBO)" },
      { id: "roA5Kn2cmxI", title: "A Feast for the Senses: the art of Michael Chow (RADII)" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLTOLa6xqMI6A",
    workVideos: { "AKA Mr. Chow": "rPH2pxLx8IQ" },
  },
  // Story names without a page, batch 8 (20 Dec 2026), full roll-out at creation (Lisa, 19 Dec 2026). Zwi Wasserstein -
  // our Area page; Vogue Italia "Excess Area" (Dec 2013) and New York Magazine (Nov 2013) via his wiki draft. Alive (assumption:
  // 2019-2021 sources). Only Area is told: the rest of his life is private. Video: one already on our Area page.
  "zwi-wasserstein": {
    story:
      "One of the five who opened Area in 1983, with Eric and Christopher Goode, Shawn Hausman and Darius Azari, in an old American Express stable in Tribeca.",
    timeline: [
      ["1983", "Opens Area at 157 Hudson Street with Eric and Christopher Goode, Shawn Hausman and Darius Azari"],
      ["1987", "Area closes"],
    ],
    liftedUp: [],
    rooms: ["Area"],
    also: { heading: "Opened Area with", names: ["Eric Goode", "Shawn Hausman"] },
    said: [],
    videos: [
      { id: "KDaWCFW3298", title: "1980s NYC Club \"Area\"", at: ["Area"] },
    ],
  },
  // Lisane Basquiat - NYC Tourism and NPR on King Pleasure (2022), our Basquiat 2026 film page. Alive. Videos oEmbed-checked
  // 20 Dec 2026 (the trailer is already on our film page). Named in our Jean-Michel Basquiat story.
  "lisane-basquiat": {
    story:
      "Jean-Michel Basquiat's younger sister. With her sister Jeanine Heriveaux she has run their brother's estate since their father Gerard died in 2013. The two curated Jean-Michel Basquiat: King Pleasure in 2022 and opened the family archive for the 2026 Netflix film.",
    timeline: [
      ["1960s", "Grows up in Brooklyn with Jean-Michel and Jeanine"],
      ["2013", "Takes over the Estate of Jean-Michel Basquiat with Jeanine after their father Gerard dies"],
      ["2022", "Jean-Michel Basquiat: King Pleasure, curated with Jeanine, opens at the Starrett-Lehigh Building in Chelsea"],
      ["2023", "King Pleasure moves to Los Angeles"],
      ["2026", "Jean-Michel Basquiat, the Netflix film made with the family"],
    ],
    liftedUp: [],
    rooms: ["Brooklyn"],
    also: { heading: "Her brother and sister", names: ["Jean-Michel Basquiat", "Jeanine Heriveaux"] },
    said: [],
    videos: [
      { id: "da2-E5VWYpM", title: "Lisane Basquiat and Jeanine Heriveaux present Jean-Michel Basquiat: King Pleasure (Rizzoli Bookstore)" },
      { id: "eLuySKwDvhM", title: "Jean-Michel Basquiat (2026) - official trailer (Netflix)" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLH3Y3jx5q7V8",
    workVideos: { "Jean-Michel Basquiat (2026 film)": "eLuySKwDvhM", "Jean-Michel Basquiat: King Pleasure": "da2-E5VWYpM" },
  },
  // Jeanine Heriveaux - as Lisane Basquiat above. Alive. Named in our Jean-Michel Basquiat story.
  "jeanine-heriveaux": {
    story:
      "Jean-Michel Basquiat's youngest sister. With her sister Lisane Basquiat she has run their brother's estate since their father Gerard died in 2013. The two curated Jean-Michel Basquiat: King Pleasure in 2022 and opened the family archive for the 2026 Netflix film.",
    timeline: [
      ["1960s", "Grows up in Brooklyn with Jean-Michel and Lisane"],
      ["2013", "Takes over the Estate of Jean-Michel Basquiat with Lisane after their father Gerard dies"],
      ["2022", "Jean-Michel Basquiat: King Pleasure, curated with Lisane, opens at the Starrett-Lehigh Building in Chelsea"],
      ["2023", "King Pleasure moves to Los Angeles"],
      ["2026", "Jean-Michel Basquiat, the Netflix film made with the family"],
    ],
    liftedUp: [],
    rooms: ["Brooklyn"],
    also: { heading: "Her brother and sister", names: ["Jean-Michel Basquiat", "Lisane Basquiat"] },
    said: [],
    videos: [
      { id: "da2-E5VWYpM", title: "Lisane Basquiat and Jeanine Heriveaux present Jean-Michel Basquiat: King Pleasure (Rizzoli Bookstore)" },
      { id: "eLuySKwDvhM", title: "Jean-Michel Basquiat (2026) - official trailer (Netflix)" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLH3Y3jx5q7V8",
    workVideos: { "Jean-Michel Basquiat (2026 film)": "eLuySKwDvhM", "Jean-Michel Basquiat: King Pleasure": "da2-E5VWYpM" },
  },
  // Shirin Neshat - Wikipedia "Shirin Neshat" (read 20 Dec 2026); the 1995 show from our Annina Nosei page. Alive. Videos
  // oEmbed-checked 20 Dec 2026; Women Without Men has no clip (living rule).
  "shirin-neshat": {
    story:
      "The Iranian-born artist of Women of Allah, who came to New York in 1983. Annina Nosei gave her a solo show in 1995; her videos Turbulent and Rapture won in Venice in 1999, and her film Women Without Men the Silver Lion in 2009.",
    timeline: [
      ["1957", "Born in Qazvin, Iran, on 26 March"],
      ["1975", "Leaves Iran to study art at Berkeley"],
      ["1983", "Moves to New York; works for ten years at the Storefront for Art and Architecture"],
      ["1993", "Women of Allah, her photographs, to 1997; a first solo show at Franklin Furnace"],
      ["1995", "Solo show at Annina Nosei's gallery, in September"],
      ["1999", "Turbulent and Rapture win the International Award at the Venice Biennale"],
      ["2009", "Women Without Men wins the Silver Lion for best director in Venice"],
      ["2021", "Land of Dreams, with Shoja Azari"],
    ],
    liftedUp: [],
    rooms: ["New York"],
    also: { heading: "Showed her", names: ["Annina Nosei"] },
    said: [],
    videos: [
      { id: "4YS3gGpnPe8", title: "Shirin Neshat: Art in exile (TED)" },
      { id: "M43QgkbOEv8", title: "Shirin Neshat - Dreams Are Where Our Fears Live (Tate)" },
      { id: "VPhd78ZCMB4", title: "Land of Dreams - official trailer (Vertical)" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLHKlfb5zmb6o",
    workVideos: { "Land of Dreams": "VPhd78ZCMB4" },
  },
  // Story names without a page, batch 9 (21 Dec 2026, SEO pace: 5 rows, real content only), full roll-out at creation.
  // Tamra Davis - Wikipedia "Tamra Davis" (read 21 Dec 2026); the 1986 tape from our Radiant Child page. Alive. Videos
  // oEmbed-checked 21 Dec 2026. Named in our Jean-Michel Basquiat story.
  "tamra-davis": {
    story:
      "The Los Angeles director who filmed Jean-Michel Basquiat talking in 1986 and kept the tape for twenty years; it became her film The Radiant Child in 2010. Before that she made music videos for Sonic Youth, the Bangles and Depeche Mode, and directed Billy Madison.",
    timeline: [
      ["1962", "Born in Studio City, California, on 22 January"],
      ["1986", "Films Jean-Michel Basquiat talking in Los Angeles; her first music videos, for Depeche Mode"],
      ["1990", "Sonic Youth's Kool Thing"],
      ["1992", "Guncrazy, her first feature, with Drew Barrymore"],
      ["1993", "CB4; marries Mike D of the Beastie Boys"],
      ["1995", "Billy Madison, with Adam Sandler"],
      ["2002", "Crossroads, with Britney Spears"],
      ["2010", "Jean-Michel Basquiat: The Radiant Child opens at Sundance"],
      ["2013", "Produces The Punk Singer"],
    ],
    liftedUp: [],
    rooms: ["Los Angeles"],
    also: { heading: "Filmed", names: ["Jean-Michel Basquiat"] },
    said: [],
    videos: [
      { id: "9Om2d2CxaQw", title: "Jean-Michel Basquiat: The Radiant Child - trailer (Cineverse)" },
      { id: "SDTSUwIZdMk", title: "Sonic Youth - Kool Thing, her video", kind: "Music video" },
      { id: "V2Q40rXJuMU", title: "Billy Madison (1995) - trailer" },
      { id: "No7hCqynSm0", title: "Tamra Davis on Billy Madison, 25 years later (Yahoo Entertainment)" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLLT0nuN3Bqjo",
    workVideos: { "Jean-Michel Basquiat: The Radiant Child": "9Om2d2CxaQw", "Sonic Youth – Kool Thing": "SDTSUwIZdMk", "Billy Madison": "V2Q40rXJuMU" },
  },
  // Jeffrey Wright - Wikipedia "Jeffrey Wright" (read 21 Dec 2026). Alive. Videos oEmbed-checked 21 Dec 2026. Named in our
  // Jean-Michel Basquiat story and the Basquiat (1996) page.
  "jeffrey-wright": {
    story:
      "The Washington actor who played Jean-Michel Basquiat in Julian Schnabel's Basquiat in 1996, his first lead. He had won a Tony as Belize in Angels in America on Broadway, and went on to play Felix Leiter for James Bond, Bernard on Westworld and Monk in American Fiction.",
    timeline: [
      ["1965", "Born in Washington, D.C., on 7 December"],
      ["1993", "Belize in Angels in America on Broadway: the Tony for Best Featured Actor"],
      ["1996", "Jean-Michel Basquiat in Julian Schnabel's Basquiat, his first lead"],
      ["2001", "Martin Luther King Jr. in HBO's Boycott"],
      ["2002", "Topdog/Underdog on Broadway"],
      ["2003", "Belize again in HBO's Angels in America: an Emmy and a Golden Globe"],
      ["2006", "Felix Leiter in Casino Royale, again in 2008 and 2021"],
      ["2016", "Bernard Lowe on Westworld, to 2022"],
      ["2023", "Monk Ellison in American Fiction: an Oscar nomination"],
    ],
    liftedUp: [],
    rooms: ["New York"],
    also: { heading: "Played", names: ["Jean-Michel Basquiat"] },
    said: [],
    videos: [
      { id: "GsWZyvtX5tU", title: "Basquiat (1996) - trailer (Movieclips)" },
      { id: "W4bsQ6nsEZ8", title: "Angels in America - 'I Am a Messenger' trailer (HBO)" },
      { id: "i0MbLCpYJPA", title: "American Fiction - official trailer (Amazon MGM Studios)" },
    ],
    playlist: "https://www.youtube.com/playlist?list=PLMAzapqXqd2c",
    workVideos: { "Basquiat (1996 film)": "GsWZyvtX5tU", "Angels in America": "W4bsQ6nsEZ8", "American Fiction": "i0MbLCpYJPA" },
  },
  // Sister Dimension (Alan Mace) - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "sister-dimension": {
    first: "Sister Dimension",
    story:
      "Alan Mace, the drag star Sister Dimension, one of the founders of the Pyramid Club on Avenue A. She performed for Susanne Bartsch at Savage and the Copa, was RuPaul's partner in the club kids' king-and-queen game, and ran the Panty Girdle night at Quick with Kenny Kenny.",
    timeline: [
      ["1980s", "One of the founders of the Pyramid Club, with Bobby Bradley and Brian Butterick"],
      ["1980s", "Performs for Susanne Bartsch at Savage and the Copa"],
      ["1990", "Panty Girdle night at Quick, with Kenny Kenny"],
    ],
    liftedUp: [],
    rooms: ["Pyramid Club", "Savage", "Copacabana", "Quick"],
    said: [
      { episode: "s02e03", who: "Susanne Bartsch", time: "00:27:18", context: "Who was Sister Dimension?", quote: "Well, Alan was larger than life, is larger than life. He created the Pyramid together." },
      { episode: "s03e08", who: "James St. James", time: "00:07:07", context: "Kings and queens of Manhattan", quote: "Cody and I were king and queen, and Ru was with, I can't remember who Ru was with. Oh, Sister Dimension. Sister Dimension, yes." },
    ],
  },
  // Onyx (Raymond) - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "onyx": {
    first: "Onyx",
    story:
      "Raymond, called Onyx, a handsome would-be model on the late-80s scene. He shared James St. James's flat for a while and later went out with Luis Xtravaganza Camacho, as James tells it.",
    timeline: [
      ["1980s", "Shares a flat with James St. James"],
      ["1980s", "Goes to the balls, and later goes out with Luis Xtravaganza Camacho"],
    ],
    liftedUp: [],
    rooms: ["Red Zone"],
    said: [],
  },
  // Pebbles - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "pebbles": {
    first: "Pebbles",
    story:
      "Daelyn Pebbles, a second-wave club kid. She was Christopher Comp's high-school girlfriend in a western Pennsylvania steel town, came to New York for college, and later worked as Peter Gatien's receptionist. Desi Santiago calls her a pure cartoon come to life.",
    timeline: [
      ["1980s", "Grows up in a steel-mill town in western Pennsylvania, with Christopher Comp"],
      ["1990s", "A club kid in New York; she and Christopher move in with James St. James"],
      ["1990s", "Receptionist for Peter Gatien"],
    ],
    liftedUp: [],
    rooms: ["The Building", "Limelight"],
    said: [
      { episode: "s05e07a", who: "Christopher Comp", time: "00:03:51", context: "Growing up", quote: "I lived in this small town, Pebbles, another legendary club kid, was my girlfriend in high school." },
      { episode: "s06e09", who: "Desi Santiago", time: "00:16:34", context: "Meeting Pebbles", quote: "When you see Pebbles, it was just like, what is this, this beautiful creature? Like this little elf, this pure cartoon comes to life." },
    ],
  },
  // Teri Toye - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Teri Toye" (read 21 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "teri-toye": {
    first: "Teri",
    story:
      "The model from Des Moines, widely seen as the first successful openly transgender model in America, who walked for Stephen Sprouse, Thierry Mugler and Jean Paul Gaultier. James St. James calls her the most glamorous person in all of downtown history; she was Richard Boch's roommate on Murray Street.",
    timeline: [
      ["1970s", "Moves to New York to study fashion at Parsons"],
      ["1980s", "Models for Stephen Sprouse, Thierry Mugler and Jean Paul Gaultier"],
      ["1980s", "In Stephen Sprouse's window at Area"],
      ["1980s", "Richard Boch's roommate on Murray Street, after a night at the Mudd Club"],
    ],
    liftedUp: [],
    rooms: ["Mudd Club", "Area"],
    said: [
      { episode: "s02e11", who: "James St. James", time: "00:40:08", context: "Richard's roommate", quote: "The most glamorous person in all of downtown history was your roommate." },
      { episode: "s02e05", who: "Connie Fleming", time: "00:34:06", context: "Trans models", quote: "Well, there were always trans girls because before me, there was Teri Toye." },
    ],
  },
  // Bernard Zette - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "bernard-zette": {
    first: "Bernard",
    story:
      "Area's house drag queen, who became a new character for every theme with no direction at all. Nikki Haskell lent him her dresses to play her at the Disco theme, and Trey Speegle remembers him as a suburban housewife with an ironing board.",
    timeline: [
      ["1980s", "House drag queen at Area"],
      ["1980s", "Plays Nikki Haskell at Area's Disco theme"],
    ],
    liftedUp: [],
    rooms: ["Area"],
    said: [
      { episode: "s01e02", who: "Michael Musto", time: "00:57:25", context: "Area", quote: "And the house drag queen was Bernard Zette." },
      { episode: "s04e07", who: "Trey Speegle", time: "00:37:42", context: "Drag at Area", quote: "Bunny and Zette performing at Area as a suburban housewife with an ironing board." },
    ],
  },
  // Astro Earl - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "astro-earl": {
    first: "Earl",
    story:
      "A San Francisco hairdresser who came to New York as a pierced, tattooed second-wave club kid. Walt Paper remembers him in the middle of the dance floor with Desi, and Kenny Hash remembers his candle-and-spike looks.",
    timeline: [
      ["1990s", "Moves from San Francisco to New York"],
      ["1993", "On the scene at Club USA with Jenny Talia, Carlyn and Walt Paper"],
    ],
    liftedUp: [],
    rooms: ["Club USA", "Limelight"],
    said: [
      { episode: "s01e06", who: "Walt Paper", time: "00:41:50", context: "On the dance floor", quote: "And we were younger, and like me and Desi and Earl, we liked to be right in the middle of the crowd." },
    ],
  },
  // Matthew (Boy Bar) - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "matthew": {
    first: "Matthew",
    story:
      "Matthew Kasten, the hairdresser behind the Boy Bar shows. He pushed Connie Fleming on stage, picked the songs and did the hair for Miss Guy's first shows, and called Nora Burns with the latest drag queen off the bus.",
    timeline: [
      ["1980s", "Runs the drag shows at Boy Bar"],
      ["1980s", "Brings Connie Fleming and Miss Guy to the Boy Bar stage"],
    ],
    liftedUp: [],
    rooms: ["Boy Bar"],
    said: [
      { episode: "s06e03", who: "Johnny Dynell", time: "00:44:06", context: "Boy Bar", quote: "Well, Matthew was kind of like trying to create these stars, you know, like stars." },
      { episode: "s06e05", who: "Nora Burns", time: "00:46:14", context: "Candied Camera", quote: "Matthew Kasten from Boy Bar would always call me and tell me the latest drag queen off the bus." },
    ],
  },
  // Ivan (Raja's high school friend) - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "ivan": {
    first: "Ivan",
    story:
      "Raja's best friend from high school in Los Angeles, already going out to clubs, who first took Raja to Arena. They later lost touch.",
    timeline: [
      ["1990s", "Takes Raja to Arena in Los Angeles"],
    ],
    liftedUp: [],
    rooms: ["Arena"],
    said: [],
  },
  // Tony Visconti - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Anthony Edward Visconti" (read 21 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "tony-visconti": {
    first: "Tony",
    story:
      "The record producer of David Bowie and T. Rex. He produced Daphne Guinness's albums from the first one and arranged her strings: she loved the sound of his T. Rex records and emailed him.",
    timeline: [
      ["1944", "Born in New York City on 24 April"],
      ["1970", "The Man Who Sold the World with David Bowie"],
      ["1977", "Low and \"Heroes\" with Bowie in Berlin"],
      ["2010s", "Produces Daphne Guinness's albums"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e01", who: "Daphne Guinness", time: "00:06:11", context: "Her albums", quote: "My producer, who I worked with from album one, I mean Tony Visconti." },
    ],
  },
  // Dinah Prince - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "dinah-prince": {
    first: "Dinah",
    story:
      "The Daily News columnist who wrote the downtown half of the nightlife column while William Norwich did uptown. She put together the Fellini premiere party Tish Gervais went to, and wrote up Michael Musto's balloon hat.",
    timeline: [
      ["1980s", "Writes the downtown nightlife column in the Daily News"],
      ["1980s", "Moves on to New York magazine"],
    ],
    liftedUp: [],
    rooms: ["Area"],
    said: [
      { episode: "s01e02", who: "Michael Musto", time: "00:16:25", context: "Getting written up", quote: "There was a woman named Dinah Prince who did a column in the New York Daily News." },
      { episode: "s01e02", who: "James St. James", time: "00:17:02", context: "Uptown and downtown", quote: "It was Dinah did downtown and Billy Norwich, William Norwich did uptown." },
    ],
  },
  // Carlyn - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "carlyn": {
    first: "Carlyn",
    story:
      "A tall club kid model and Jenny Talia's best friend. They snuck out together, moved out together and were in a band together.",
    timeline: [
      ["1990s", "Club kid model, on the scene at Club USA in 1993"],
    ],
    liftedUp: [],
    rooms: ["Club USA", "Mars"],
    said: [
      { episode: "s02e07", who: "James St. James", time: "00:06:45", context: "Carlyn", quote: "Carlyn is a club kid model. She was in a lot of club kids, beautiful, beautiful girl, one of your best friends." },
    ],
  },
  // Keni Valenti - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "keni-valenti": {
    first: "Keni",
    story:
      "Chi Chi Valenti's best friend and running mate, never really her little brother, who helped her sew and cut her first looks. Amanda Lepore knew him from the New Jersey glitter scene and sewed shirts for his store.",
    timeline: [
      ["1980s", "Helps Chi Chi Valenti make her first looks"],
      ["1980s", "Amanda Lepore lives at his Tribeca apartment"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s06e03", who: "Chi Chi Valenti", time: "00:15:36", context: "Her first looks", quote: "My dear little brother Keni Valenti, who was never my little brother, but was my best friend at the time." },
    ],
  },
  // Lauren Pine - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "lauren-pine": {
    first: "Lauren",
    story:
      "Miss Guy's best friend since fourth grade, who moved to New York with Guy in 1985 and ran the make-up counter at Patricia Field's in the second half of the 80s.",
    timeline: [
      ["1985", "Moves to New York with Miss Guy"],
      ["1980s", "Runs the make-up counter at Patricia Field's"],
    ],
    liftedUp: [],
    rooms: ["Patricia Field store, 8th Street"],
    said: [],
  },
  // Jim Sharman - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "James David Sharman" (read 21 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "jim-sharman": {
    first: "Jim",
    story:
      "The Australian director of The Rocky Horror Show and The Rocky Horror Picture Show. He walked into a cafe and cast Nell Campbell on the spot as the third servant.",
    timeline: [
      ["1945", "Born in Sydney on 12 March"],
      ["1973", "Directs The Rocky Horror Show in London and casts Nell Campbell"],
      ["1975", "Directs The Rocky Horror Picture Show"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // Jojo Americo - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "jojo-americo": {
    first: "Jojo",
    story:
      "A House of Field club kid. He put Walt Paper on the guest list of his Fabulous 500 birthday at the Palladium, got him a job at the Patricia Field store, and found Connie Fleming a room.",
    timeline: [
      ["1980s", "Throws his Fabulous 500 birthday at the Palladium"],
      ["1980s", "Has Connie Fleming do the door of his VIP room at a Limelight party"],
    ],
    liftedUp: [],
    rooms: ["Palladium", "Limelight"],
    also: { heading: "House of Field", names: ["Patricia Field"] },
    said: [
      { episode: "s01e06", who: "Walt Paper", time: "00:27:53", context: "The cool people", quote: "The cooler people from the scene used to gravitate towards Keoki, like Jojo and Guy and the House of Field people who were much more poised and mannered." },
    ],
  },
  // Potassa de la Fayette - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "potassa-de-la-fayette": {
    first: "Potassa",
    story:
      "One of the It Girls of Studio 54, a trans model and one of Antonio Lopez's girls, all in couture. Tish Gervais found her as a first mentor, and Nora Burns remembers whole evenings spent asking whether Potassa was coming.",
    timeline: [
      ["1970s", "One of Antonio Lopez's girls and an It Girl at Studio 54"],
    ],
    liftedUp: [],
    rooms: ["Studio 54"],
    said: [
      { episode: "s06e05", who: "Nora Burns", time: "00:16:33", context: "Waiting for Potassa", quote: "Literally the entire evening would be like everyone being like, Potassa's coming. Potassa was here. Have you seen Potassa?" },
      { episode: "s06e05", who: "James St. James", time: "00:16:16", context: "Studio 54", quote: "She was one of the It Girls at Studio 54. She was a trans model." },
    ],
  },
  // Mama Lou (Jenny's mother) - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "mama-lou": {
    first: "Mama Lou",
    story:
      "Jenny Talia's mother, a Lower East Side party girl with wilder stories than Jenny's, Jenny says. She won Lady Bunny's game show.",
    timeline: [
      ["1980s", "Wins Lady Bunny's game show"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // Sushi - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "sushi": {
    first: "Sushi",
    story:
      "A second-wave club kid in Richie Rich's crew, Desi Santiago's comrade and roommate, first in the West Village and then in the club kid triplex in Gramercy.",
    timeline: [
      ["1990s", "Lives in the club kid houses on 22nd and 24th Street"],
      ["1990s", "With the club kids at Club USA and on the trip to Paris"],
    ],
    liftedUp: [],
    rooms: ["Club USA", "The Tunnel"],
    said: [
      { episode: "s01e06", who: "Walt Paper", time: "00:29:54", context: "The club kid houses", quote: "Every room had like two club kids living in them: Desi, Aphrodita, Christopher Comp, Sushi, William." },
    ],
  },
  // Viva - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Janet Susan Mary Hoffmann" (read 21 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "viva": {
    first: "Viva",
    story:
      "The Warhol superstar of the 1960s, a model and painter before she joined the Factory. Jayne County played a character based on her in Pork, which she did not like, and she sat in the front pew at Andy Warhol's memorial.",
    timeline: [
      ["1938", "Born in Syracuse, New York, on 23 August"],
      ["1960s", "Warhol superstar, in Bike Boy, Nude Restaurant and Lonesome Cowboys"],
      ["1971", "Jayne County plays a character based on her in Pork"],
      ["1987", "In the front pew at Andy Warhol's memorial"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e02", who: "Jayne County", time: "00:25:39", context: "Pork", quote: "And Viva was really mad at me because I was playing a character based on Viva." },
    ],
  },
  // Cesar Valentino - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "cesar-valentino": {
    first: "Cesar",
    story:
      "A ballroom dancer from the House of Lamour, later house father in the House of Magnifique. He pulled Michelle Visage onto the floor for her first ball, and brought Walt Paper into the House of Lamour after they met dancing at the Limelight.",
    timeline: [
      ["1980s", "House father in the House of Magnifique"],
      ["1990s", "Dances at the Limelight and brings Walt Paper into the House of Lamour"],
    ],
    liftedUp: [],
    rooms: ["Limelight", "House of Magnifique"],
    said: [
      { episode: "s01e06", who: "Walt Paper", time: "00:42:38", context: "Dancing at the Limelight", quote: "I met the kids from the House of Lamour and like Cesar, who now goes by Cesar Valentino, and we connected through dance." },
    ],
  },
  // Myra Lewis (Princess Myra) - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "myra-lewis": {
    first: "Myra",
    story:
      "Princess Myra, Patricia Field's right hand and the fearless mistress of ceremonies of the Grand Street ball, who made a documentary about it.",
    timeline: [
      ["1980s", "MC of the Patricia Field ball on Grand Street"],
    ],
    liftedUp: [],
    rooms: [],
    also: { heading: "Worked with", names: ["Patricia Field"] },
    said: [
      { episode: "s03e01", who: "Patricia Field", time: "00:36:36", context: "The ball", quote: "Do you remember Myra, who was, like, the mistress of ceremonies?" },
    ],
  },
  // Katy K - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "katy-k": {
    first: "Katy",
    story:
      "A fashion designer and fellow Ta Ta with April Palmieri, whose rockabilly style started John Sex on his pompadour, April says. April thinks the show should have her on.",
    timeline: [
      ["1980s", "One of the Bodacious Ta Ta's"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // Stanley Strychacki - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "stanley-strychacki": {
    first: "Stanley",
    story:
      "The organiser at the Polish church on St. Mark's Place who ran Club 57 in its basement and booked Irving Plaza. Ann Magnuson got to know him there; he later wrote a book about how Club 57 began.",
    timeline: [
      ["1978", "Runs Club 57 at 57 St. Mark's Place"],
      ["1970s", "Books Irving Plaza with other Polish organisers"],
    ],
    liftedUp: [],
    rooms: ["Club 57", "Irving Plaza"],
    said: [
      { episode: "s04e10", who: "Ann Magnuson", time: "00:34:16", context: "Club 57", quote: "It was always back to Stanley, Stanley, Stanley. So everybody got to know him, and he was the one who already had Club 57 on 57 St. Mark's Place." },
    ],
  },
  // Stewart Copeland - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Stewart Armstrong Copeland" (read 21 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "stewart-copeland": {
    first: "Stewart",
    story:
      "The drummer of the Police. He played drums for Cherry Vanilla in London, with Sting on bass, before the Police took off.",
    timeline: [
      ["1952", "Born in Alexandria, Virginia, on 16 July"],
      ["1977", "Founds the Police; backs Cherry Vanilla in London with Sting"],
      ["1983", "Synchronicity"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s03e05", who: "James St. James", time: "01:11:07", context: "Cherry's band", quote: "Your backup people was Sting and Stewart Copeland." },
    ],
  },
  // DJ Andy Anderson - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "dj-andy-anderson": {
    first: "Andy",
    story:
      "A DJ on the 80s scene, who judged Rudolf Piper's Filthy Mouth contest with James St. James and Michael Musto, and DJed upstairs at the Roxy on Saturdays. He spotted Trey Speegle across a room, which is how James met Trey.",
    timeline: [
      ["1980s", "Judge at the Filthy Mouth contest"],
      ["1980s", "Show at Danceteria, with James blowing up balloons"],
      ["1990s", "DJ in the Roxy's top room on Saturdays"],
    ],
    liftedUp: [],
    rooms: ["Roxy", "Danceteria", "Limelight"],
    said: [
      { episode: "s04e07", who: "James St. James", time: "00:19:28", context: "How James met Trey", quote: "I was out on a date with Andy Anderson and Andy saw you from across the room and whispered, Oh my God, that's the cover boy from Straight to Hell." },
    ],
  },
  // Vito Bruno - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "vito-bruno": {
    first: "Vito",
    story:
      "The AM/PM promoter who pioneered the outlaw parties, on a sanitation pier and on the Williamsburg Bridge, and wanted to open a club on a barge. Christina Visca says he went into politics.",
    timeline: [
      ["1980s", "Runs AM/PM and Pizza a Go Go"],
      ["1985", "The outlaw party on the Williamsburg Bridge"],
    ],
    liftedUp: [],
    rooms: ["Outlaw parties"],
    said: [
      { episode: "s01e02", who: "James St. James", time: "00:13:47", context: "Outlaw parties", quote: "Remember Vito Bruno who did all those wonderful outlaw parties? He was gonna open a club on a barge." },
      { episode: "s06e02", who: "Christina Visca", time: "00:51:52", context: "Later", quote: "He's a politician now. I ran into Vito in Brooklyn maybe 10, 12 years ago." },
    ],
  },
  // Bobby Trendy - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Raymond John Muro" (read 21 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "bobby-trendy": {
    first: "Bobby",
    story:
      "Raymond John Muro, the Los Angeles interior decorator and designer who became a reality-TV personality. Raja remembers him as the leader of the pack at Marilyn's in Los Angeles, more glamorous than the goth crowd.",
    timeline: [
      ["1990s", "Leader of the pack at Marilyn's in Los Angeles, as Raja remembers"],
      ["2002", "Reality TV, as a decorator"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // Bobby Bradley - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "bobby-bradley": {
    first: "Bobby",
    story:
      "One of the founders of the Pyramid Club, who ran it with Brian Butterick, and lived with Sister Dimension in the hosts' building on Ninth Street.",
    timeline: [
      ["1980s", "Founds and runs the Pyramid Club with Brian Butterick"],
    ],
    liftedUp: [],
    rooms: ["Pyramid Club"],
    said: [
      { episode: "s04e07", who: "Trey Speegle", time: "00:17:47", context: "The Pyramid", quote: "I was friends with Bobby Bradley and with Brian Butterick. They were the managers and they ran the Pyramid." },
    ],
  },
  // La Copia (as heard) - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "la-copia": {
    first: "La Copia",
    story:
      "The East Village label where Sally Randall got her outfits. Connie Fleming did its fashion shows, and James St. James passed his old La Copia things on to Christopher Comp.",
    timeline: [
      ["1980s", "Dresses Sally Randall; Connie Fleming walks its shows"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s06e06", who: "James St. James", time: "00:03:05", context: "Sally's look", quote: "We would go to La Copia, that's where she got her outfits." },
    ],
  },
  // Tony Zanetta - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "tony-zanetta": {
    first: "Tony",
    story:
      "The actor who played Andy Warhol in Pork, was in World with Cherry Vanilla and Jayne County, and then worked at MainMan for David Bowie. Cherry says he has the better memory.",
    timeline: [
      ["1971", "Plays Andy Warhol in Pork"],
      ["1970s", "At MainMan, David Bowie's management"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e10", who: "Brian Belovitch", time: "01:07:13", context: "The documentary", quote: "My friend Tony Zanetta, who was a Warhol, you know, old Warhol person, came to the screening of our documentary." },
    ],
  },
  // Miss Shannon - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "miss-shannon": {
    first: "Shannon",
    story:
      "The first Miss Boy Bar, and with Matthew Kasten a master hairdresser who did the make-up for the shows. Miss Guy calls her the most beautiful thing Guy had ever seen.",
    timeline: [
      ["1980s", "Crowned the first Miss Boy Bar"],
    ],
    liftedUp: [],
    rooms: ["Boy Bar"],
    said: [
      { episode: "s02e05", who: "Connie Fleming", time: "00:15:45", context: "Miss Boy Bar", quote: "The first Miss Boy Bar, Shannon won." },
    ],
  },
  // Rebecca Weinberg - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "rebecca-weinberg": {
    first: "Rebecca",
    story:
      "A go-go dancer from Atlanta who became a stylist, Patricia Field's partner of ten years and her partner styling Sex and the City. They met at Larry Tee's Love Machine, and she rode in as Lady Godiva at Red Zone.",
    timeline: [
      ["1980s", "Meets Patricia Field at Larry Tee's Love Machine"],
      ["1998", "Styles Sex and the City with Patricia Field"],
    ],
    liftedUp: [],
    rooms: ["Red Zone", "Love Machine"],
    said: [
      { episode: "s03e01", who: "James St. James", time: "00:25:27", context: "Rebecca", quote: "Let's talk a little bit about Rebecca Weinberg. You met her at Larry Tee's Love Machine." },
    ],
  },
  // Jimmy Page - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "James Patrick Page" (read 21 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "jimmy-page": {
    first: "Jimmy",
    story:
      "The guitarist and founder of Led Zeppelin. Bebe Buell met him in Los Angeles in 1974 and flew back to New York with the band; Dustin Pittman saw him at Nobody's.",
    timeline: [
      ["1944", "Born in Heston, Middlesex, on 9 January"],
      ["1968", "Founds Led Zeppelin"],
      ["1974", "Meets Bebe Buell at the Riot House in Los Angeles"],
    ],
    liftedUp: [],
    rooms: ["Nobody's"],
    said: [],
  },
  // Mavis - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "mavis": {
    first: "Mavis",
    story:
      "The friend whose couch was the after-hours home of Jenny Talia, James St. James and the club kids in what they call the Mavis Freeze days.",
    timeline: [
      ["1990s", "The Mavis Freeze days"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e07", who: "James St. James", time: "00:30:18", context: "After hours", quote: "Let's talk a little bit about the Mavis Freeze days." },
    ],
  },
  // Richie, Nora's Boston friend - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "richie-nora-s-boston-friend": {
    first: "Richie",
    story:
      "Nora Burns's friend from the Boston clubs, ahead of his time with punk-rock drag. He moved to New York first and had a wild crowd waiting for her, and her diaries are full of their nights out.",
    timeline: [
      ["1970s", "In the Boston clubs with Nora Burns"],
      ["1980s", "Moves to New York ahead of Nora"],
    ],
    liftedUp: [],
    rooms: ["Studio 54", "Xenon"],
    said: [],
  },
  // Aphrodita - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "aphrodita": {
    first: "Aphrodita",
    story:
      "One of the original Tunnel club kids. She shared bunk beds with Desi Santiago in the club kid triplex in Gramercy, and Richie Rich puts her in his top ten.",
    timeline: [
      ["1990s", "Club kid at the Tunnel; lives in the club kid house on 24th Street"],
    ],
    liftedUp: [],
    rooms: ["The Tunnel"],
    said: [
      { episode: "s06e09", who: "Desi Santiago", time: "00:18:00", context: "The triplex", quote: "We had a triplex. It was me and Aphrodita sharing bunk beds." },
    ],
  },
  // Brooke Shields - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Brooke Christa Shields" (read 21 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "brooke-shields": {
    first: "Brooke",
    story:
      "The actor and model who began modelling as a baby and starred in Pretty Baby and The Blue Lagoon. She was at Studio 54's opening, and James St. James let her straight in at the opening of The World.",
    timeline: [
      ["1965", "Born in New York City on 31 May"],
      ["1977", "At Studio 54's opening night"],
      ["1980", "The Blue Lagoon and the Calvin Klein jeans ads"],
      ["1990s", "Suddenly Susan"],
    ],
    liftedUp: [],
    rooms: ["Studio 54", "The World"],
    said: [],
  },
  // Perfidia - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "perfidia": {
    first: "Perfidia",
    story:
      "The second Miss Boy Bar, who came to New York from Los Angeles. She dressed and coached Zaldy for Miss Boy Bar and lived across the hall from James St. James on Thompson Street.",
    timeline: [
      ["1980s", "Moves from Los Angeles to New York; wins the second Miss Boy Bar"],
      ["1980s", "Works at Patricia Field's wig and make-up bar"],
    ],
    liftedUp: [],
    rooms: ["Boy Bar", "Patricia Field store, 8th Street"],
    said: [
      { episode: "s02e05", who: "Connie Fleming", time: "00:15:45", context: "Miss Boy Bar", quote: "Second Miss Boy Bar, Perfidia, had moved to town from LA." },
    ],
  },
  // Princess Deondra - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "princess-deondra": {
    first: "Deondra",
    story:
      "A Boy Bar beauty who hosted the House of Ecstasy ball at Red Zone. She introduced Connie Fleming to Tracey Africa.",
    timeline: [
      ["1980s", "One of the Boy Bar beauties"],
      ["1980s", "Hosts the House of Ecstasy ball at Red Zone"],
    ],
    liftedUp: [],
    rooms: ["Boy Bar", "Red Zone"],
    said: [
      { episode: "s02e05", who: "James St. James", time: "00:15:21", context: "Boy Bar beauties", quote: "There was Cody. There was Princess Deondra." },
    ],
  },
  // Beauregard Houston-Montgomery - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Beauregard Houston-Montgomery" (read 21 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "beauregard-houston-montgomery": {
    first: "Beauregard",
    story:
      "The doll collector, socialite, photographer and journalist, once a contributing editor at Details. Moby met him with Michael Musto and felt he was meeting New York royalty in the flesh.",
    timeline: [
      ["1980s", "Contributing editor at Details"],
      ["1980s", "On Oprah with James St. James and Sally Randall"],
    ],
    liftedUp: [],
    rooms: ["Details"],
    said: [
      { episode: "s01e09", who: "Moby", time: "00:52:20", context: "Meeting him", quote: "I met the two of them. I was like, how am I even able to talk to them? This is New York royalty in the flesh." },
    ],
  },
  // Hapi Phace - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "hapi-phace": {
    first: "Hapi",
    story:
      "A Pyramid Club drag queen, Tabboo!'s roommate in the mid-80s and one of the movers and shakers Linda Simpson met there.",
    timeline: [
      ["1980s", "Performs at the Pyramid Club; shares a flat with Tabboo!"],
    ],
    liftedUp: [],
    rooms: ["Pyramid Club"],
    said: [
      { episode: "s02e09", who: "Linda Simpson", time: "00:10:28", context: "The Pyramid crowd", quote: "Tabboo! and Hapi Phace, they were roommates at the time." },
    ],
  },
  // Carmen D'Alessio - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "carmen-d-alessio": {
    first: "Carmen",
    story:
      "The promoter of Studio 54's early nights. Brian Belovitch knocked on Studio 54's door one afternoon and asked for her until she came, and Joey Arias remembers her shopping at Fiorucci with Steve Rubell.",
    timeline: [
      ["1977", "Studio 54 opens"],
    ],
    liftedUp: [],
    rooms: ["Studio 54", "Fiorucci"],
    said: [
      { episode: "s01e10", who: "Joey Arias", time: "00:57:19", context: "Fiorucci", quote: "Carmen D'Alessio and Steve Rubell used to come shopping." },
    ],
  },
  // Daphne's mother - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "daphne-s-mother": {
    first: "Daphne's mother",
    story:
      "Daphne Guinness's mother, who grew up between Paris and Cadaqués and bought the old church there on Salvador Dalí's advice.",
    timeline: [
      ["1940s", "Grows up between Paris and Cadaqués"],
    ],
    liftedUp: [],
    rooms: ["Cadaqués"],
    said: [
      { episode: "s04e01", who: "Daphne Guinness", time: "00:16:40", context: "Cadaqués", quote: "My mother, she actually grew up there, she grew up between Paris and Cadaqués." },
    ],
  },
  // Keith McNally - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Keith McNally" (read 21 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "keith-mcnally": {
    first: "Keith",
    story:
      "The London-born New York restaurateur of the Odeon, Balthazar and Pastis. He and his wife Lynn Wagenknecht asked Nell Campbell to open a nightclub with them, and Nell's was born.",
    timeline: [
      ["1951", "Born in Bethnal Green, London"],
      ["1980", "Opens the Odeon with Lynn Wagenknecht"],
      ["1986", "Opens Nell's with Nell Campbell and Lynn Wagenknecht"],
      ["1997", "Opens Balthazar"],
    ],
    liftedUp: [],
    rooms: ["Nell's", "Odeon", "Cafe Luxembourg"],
    said: [
      { episode: "s05e01", who: "Nell Campbell", time: "00:26:09", context: "The restaurants", quote: "Together they did the Odeon, Cafe Luxembourg." },
    ],
  },
  // Liv Tyler - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Liv Rundgren Tyler" (read 21 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "liv-tyler": {
    first: "Liv",
    story:
      "The actor of Empire Records, Armageddon and The Lord of the Rings, and Bebe Buell's daughter. Bebe raised her and managed her early career.",
    timeline: [
      ["1977", "Born in New York City on 1 July"],
      ["1995", "Empire Records"],
      ["2001", "Arwen in The Lord of the Rings"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // Michael Hall (press agent) - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "michael-hall": {
    first: "Mike",
    story:
      "An old-time Broadway press agent who by the 80s had become a column planter, getting clients into the gossip columns. Michelangelo Signorile found Mike Hall Associates in the phone book and went to work for him.",
    timeline: [
      ["1980s", "Mike Hall Associates hires Michelangelo Signorile"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e08", who: "James St. James", time: "00:09:27", context: "Mike Hall", quote: "Then you went on to Mike Hall. And I want to sort of talk about Mike Hall a little bit because it's fascinating 80s." },
    ],
  },
  // Noni (Dianne's mother) - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "noni": {
    first: "Noni",
    story:
      "Dianne Brill's mother, raised in Havana, and a big influence on Dianne's graciousness.",
    timeline: [
      ["1960s", "Throws luaus in the back yard for Dianne's family"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // Ron Nyswaner - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Ronald L. Nyswaner" (read 21 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "ron-nyswaner": {
    first: "Ron",
    story:
      "The screenwriter of the 1993 AIDS drama with Tom Hanks and Denzel Washington. Susan Seidelman found him by phoning Columbia's screenwriting department, and he helped her with the dialogue on Smithereens.",
    timeline: [
      ["1956", "Born in Clarksville, Pennsylvania, on 5 October"],
      ["1982", "Helps Susan Seidelman with Smithereens"],
      ["1993", "Nominated for an Oscar for his screenplay of the Tom Hanks AIDS drama"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e09", who: "Susan Seidelman", time: "00:25:47", context: "Smithereens", quote: "I brought Ron in to kind of help me on Smithereens with some of the dialogue." },
    ],
  },
  // Roseanne Barr - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Roseanne Cherrie Barr" (read 21 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "roseanne-barr": {
    first: "Roseanne",
    story:
      "The comedian and star of Roseanne. Susan Seidelman cast her as the downtrodden housewife against Meryl Streep in She-Devil.",
    timeline: [
      ["1952", "Born in Salt Lake City on 3 November"],
      ["1988", "Roseanne begins on ABC"],
      ["1989", "She-Devil, directed by Susan Seidelman"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // Tony Senecal - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "tony-senecal": {
    first: "Tony",
    story:
      "Lincoln Palsgrove IV's door partner for years at the Roxy. In 1990 the New York Post put their picture on its cover story Bring On the Night, Lincoln says.",
    timeline: [
      ["1990", "On the New York Post cover story Bring On the Night"],
    ],
    liftedUp: [],
    rooms: ["Roxy"],
    said: [
      { episode: "s06e06", who: "Lincoln Palsgrove IV", time: "00:06:43", context: "The door", quote: "We were for years at the Roxy." },
    ],
  },
  // Frank Roccio - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "frank-roccio": {
    first: "Frank",
    story:
      "One of the owners of The World on East 2nd Street, with Arthur Weinstein. James St. James remembers him, Arthur and Steve Lewis sitting him down when he got the job on the door, and Rudolf Piper counts him among the owners who went out to everyone else's clubs and parties too.",
    timeline: [
      ["1980s", "Goes out to the other clubs with Rudolf Piper, Eric Goode and Arthur Weinstein"],
      ["1986", "One of the owners of The World, with Arthur Weinstein"],
      ["1980s", "Hires James St. James for The World's door, with Arthur Weinstein and Steve Lewis"],
    ],
    liftedUp: [],
    rooms: ["The World"],
    said: [
      { episode: "s06e06", who: "James St. James", time: "00:23:25", context: "Getting the door job at The World", quote: "What I was told was when I got the job, it was between me and someone else. Frank Roccio, Arthur Weinstein and Steve Lewis all sat me down." },
      { episode: "s01e07", who: "James St. James", time: "00:45:39", context: "Owners who loved a party", quote: "Frank Roccio, Arthur Weinstein are good examples of people who are probably better partiers than they are business managers." },
    ],
  },
  // John 'Jellybean' Benitez - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "John Benitez" (read 21 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "john-jellybean-benitez": {
    first: "Jellybean",
    story:
      "John Benitez, the New York DJ, remixer and producer known as Jellybean. He spun at the Funhouse in its giant DJ booth, produced and remixed Madonna, Whitney Houston and Michael Jackson, and was later the executive producer of Studio 54 Radio. Moby counts him among the legends.",
    timeline: [
      ["1957", "Born in New York City on 7 November"],
      ["1980s", "Resident DJ at the Funhouse"],
      ["1980s", "Produces and remixes Madonna, Whitney Houston and Michael Jackson"],
      ["2016", "Billboard ranks him the 99th most successful dance artist of all time"],
    ],
    liftedUp: [],
    rooms: ["Funhouse"],
    said: [
      { episode: "s01e09", who: "Moby", time: "00:29:37", context: "The DJ legends", quote: "Obviously there were the legends, the Larry Levan, what's his name, Jellybean Benitez, like, there were a few." },
    ],
  },
  // Fran Lebowitz - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Frances Ann Lebowitz" (read 21 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "fran-lebowitz": {
    first: "Fran",
    story:
      "The New York writer, public speaker and cultural critic, known for her dry take on city life in Metropolitan Life (1978) and Social Studies (1981). In Warhol's circle she worked on Interview, and Daphne Guinness remembers her sister Catherine going out to New Jersey with Fran to get the magazine printed.",
    timeline: [
      ["1950", "Born in Morristown, New Jersey, on 27 October"],
      ["1970s", "Writes for Andy Warhol's Interview"],
      ["1978", "Metropolitan Life"],
      ["1981", "Social Studies"],
      ["1994", "The Fran Lebowitz Reader"],
    ],
    liftedUp: [],
    rooms: ["Interview Magazine"],
    said: [
      { episode: "s04e01", who: "Daphne Guinness", time: "00:30:46", context: "Getting Interview printed", quote: "She was the person that went out to print Interview with Fran Lebowitz. So they went out to New Jersey to set the print." },
    ],
  },
  // Rod Stewart - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Sir Roderick David Stewart" (read 21 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "rod-stewart": {
    first: "Rod",
    story:
      "Sir Rod Stewart, the London-born singer with the raspy voice, one of the best-selling music artists of all time. He sang with the Jeff Beck Group and the Faces before going solo. Jayne County remembers him at the London party for Warhol's Pork, trying all night to get her antique scarf.",
    timeline: [
      ["1945", "Born in Highgate, London, on 10 January"],
      ["1967", "Joins the Jeff Beck Group"],
      ["1969", "Joins the Faces and starts his solo career"],
      ["1971", "At the London party for Andy Warhol's Pork, as Jayne County remembers"],
    ],
    liftedUp: [],
    rooms: ["Pork"],
    said: [
      { episode: "s02e02", who: "Jayne County", time: "00:26:33", context: "The Pork party in London", quote: "Rod Stewart was there because I was wearing a scarf, and he wanted the scarf I was wearing. It was an antique scarf, and he kept going for my scarf, and I wouldn't give it to him." },
    ],
  },
  // Björk - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Björk Guðmundsdóttir" (read 21 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "bjo-rk": {
    first: "Björk",
    story:
      "The Icelandic singer, songwriter and composer, first with the Sugarcubes and then solo. Kenneth Hash met her in Los Angeles in her Sugarcubes days; when everyone told him he would never survive New York, she was the first to tell him to go.",
    timeline: [
      ["1965", "Born in Reykjavík on 21 November"],
      ["1980s", "Singer of the Sugarcubes"],
      ["1990s", "Meets Kenneth Hash in Los Angeles and tells him to move to New York"],
    ],
    liftedUp: [],
    rooms: ["Patricia Field store, 8th Street"],
    said: [
      { episode: "s06e10", who: "Kenneth Hash", time: "00:19:39", context: "Meeting Björk", quote: "I met her in Los Angeles when she was writing a song for the Sugarcubes called Hit." },
      { episode: "s06e10", who: "Kenneth Hash", time: "00:20:32", context: "Moving to New York", quote: "Everyone was very negative about me moving. And Björk was the first one that said, then go." },
    ],
  },
  // Carol Burnett - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Carol Creighton Burnett" (read 21 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "carol-burnett": {
    first: "Carol",
    story:
      "The comedian, actress, singer and writer from San Antonio, star of The Carol Burnett Show and winner of seven Emmys and the Presidential Medal of Freedom. Kenneth Hash grew up wanting to wear her Bob Mackie outfits, and Mickey Boardman counts her as his queen.",
    timeline: [
      ["1933", "Born in San Antonio, Texas, on 26 April"],
      ["1967", "The Carol Burnett Show starts on CBS"],
      ["1975", "Star on the Hollywood Walk of Fame"],
      ["2005", "Presidential Medal of Freedom"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s06e10", who: "Kenneth Hash", time: "00:15:08", context: "Bob Mackie's costumes", quote: "As a child, that was the one I just sat there and I was like, I want to wear those outfits. And Carol Burnett's." },
    ],
  },
  // Courtney Love - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Courtney Michelle Love" (read 21 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "courtney-love": {
    first: "Courtney",
    story:
      "The singer, guitarist, songwriter and actress who formed the band Hole in 1989 and became a figure of the 1990s alternative scene. She was Cat Marnell's favourite rock star: Cat's first time in print was a letter to Vogue about Courtney's cover, and Miss Guy remembers her at Squeezebox.",
    timeline: [
      ["1964", "Born in San Francisco on 9 July"],
      ["1989", "Forms Hole"],
      ["1990s", "A Squeezebox regular, as Miss Guy remembers"],
    ],
    liftedUp: [],
    rooms: ["Squeezebox", "Vogue"],
    said: [
      { episode: "s03e09", who: "Cat Marnell", time: "00:14:38", context: "Cat's first time in print", quote: "I wrote a letter to Vogue Magazine at 14. It was the big Vogue cover with Courtney Love." },
    ],
  },
  // Yuki (Mars investor) - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "yuki": {
    first: "Yuki",
    story:
      "The man at Mars who represented the club's Japanese investors and booked the DJs. A demo tape from a young Moby reached him, and the message he left on Moby's answering machine is still, Moby says, the most exciting moment of his working life. The name is spelled as heard on the show.",
    timeline: [
      ["1980s", "Represents Mars's Japanese investors"],
      ["1980s", "Calls Moby about working at Mars"],
    ],
    liftedUp: [],
    rooms: ["Mars"],
    said: [
      { episode: "s01e09", who: "Moby", time: "00:18:56", context: "Getting the Mars job", quote: "I listened to my answering machine and there was a message from Yuki asking me to call him about working at Mars. It still is the most exciting thing that's ever happened to me." },
      { episode: "s01e07", who: "Rudolf Piper", time: "00:42:04", context: "Mars", quote: "He was representing Japanese investors." },
    ],
  },
  // Desi's mother - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "desi-s-mother": {
    story:
      "Desi Santiago's mother in New Jersey, who got up at four every morning to read the Bible and pray for her children. When Desi walked into her kitchen at 4am after a night out, with pigtails and fake blood, she told him he looked beautiful. She always supported him and put him through art school.",
    timeline: [
      ["1990s", "Sees Desi come home from the clubs and tells him he looks beautiful"],
      ["1990s", "Puts Desi through art school"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s06e09", who: "Desi Santiago", time: "00:14:57", context: "Coming home at 4am", quote: "She said, you look beautiful. She was always very supportive. She put me through art school." },
    ],
  },
  // Drew Elliott - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Drew Elliott" (read 21 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "drew-elliott": {
    first: "Drew",
    story:
      "The fashion creative from Bloomington, Indiana, who started at Paper as an intern and became its head of marketing and events, then chief creative officer. He was later global creative director of MAC Cosmetics. For Paper's 30th anniversary he wanted Kim Kardashian on the cover, the issue that set out to break the internet.",
    timeline: [
      ["1981", "Born in Bloomington, Indiana, on 27 April"],
      ["2000s", "Joins Paper as an intern"],
      ["2014", "Paper's Break the Internet issue with Kim Kardashian"],
      ["2010s", "Global creative director of MAC Cosmetics"],
    ],
    liftedUp: [],
    rooms: ["Paper"],
    said: [
      { episode: "s04e02", who: "Mickey Boardman", time: "00:44:42", context: "Paper's family", quote: "Drew Elliott, who had started off as an intern, I always think if Kim was the mom, I was the son, he's the grandson." },
    ],
  },
  // Jane Pratt - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Jane Pratt" (read 21 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "jane-pratt": {
    first: "Jane",
    story:
      "The magazine editor who founded Sassy, Jane and the website xoJane, and hosts Jane Radio on SiriusXM. Cat Marnell wrote for her at xoJane and calls her very Warholian, casting everyone who wrote for her in a role.",
    timeline: [
      ["1962", "Born in San Francisco on 11 November"],
      ["1988", "Founding editor of Sassy"],
      ["1997", "Founds Jane"],
      ["2011", "Founds xoJane"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s03e09", who: "Cat Marnell", time: "00:37:29", context: "Writing for xoJane", quote: "Jane was smart because she had a thing where every single person had to include a photo, a personal photo of themselves." },
    ],
  },
  // Karen Binns - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "karen-binns": {
    first: "Karen",
    story:
      "The door girl with the bleach-blonde hair who worked the door at Madame Rosa's with Mercedes. James St. James says the coolest people came over from London and she knew them all. She is now a stylist and creative director in London.",
    timeline: [
      ["1980s", "On the door at Madame Rosa's, with Mercedes"],
      ["2000s", "Stylist and creative director in London"],
    ],
    liftedUp: [],
    rooms: ["Madame Rosa's"],
    said: [
      { episode: "s06e06", who: "James St. James", time: "00:05:15", context: "Karen Binns", quote: "The coolest people would come from London and she would know them all." },
    ],
  },
  // Rosanna Arquette - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Rosanna Lisa Arquette" (read 21 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "rosanna-arquette": {
    first: "Rosanna",
    story:
      "The New York-born actress who played Roberta in Desperately Seeking Susan (1985), opposite Madonna, and won a BAFTA for it. She was also in After Hours and Pulp Fiction. Susan Seidelman says there was some friction on set while she was still learning to direct actors, and at the 20th-anniversary screening she finally told Rosanna how brilliant she is.",
    timeline: [
      ["1959", "Born in New York City on 10 August"],
      ["1985", "Desperately Seeking Susan, with Madonna; BAFTA for best supporting actress"],
      ["1985", "After Hours"],
      ["1994", "Pulp Fiction"],
    ],
    liftedUp: [],
    rooms: ["Desperately Seeking Susan"],
    said: [],
  },
  // Iman - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Iman Mohamed Abdulmajid" (read 21 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "iman": {
    first: "Iman",
    story:
      "The Somali-American model, born in Mogadishu, who became one of the world's most famous models from 1975, a muse of Versace, Mugler, Calvin Klein and Yves Saint Laurent. She sat on the celebrity panel at Susanne Bartsch's Love Ball and was married to David Bowie from 1992 until his death.",
    timeline: [
      ["1955", "Born in Mogadishu on 25 July"],
      ["1975", "Starts modelling in New York"],
      ["1989", "Judge at the Love Ball"],
      ["1992", "Marries David Bowie"],
    ],
    liftedUp: [],
    rooms: ["Love Ball", "Studio 54"],
    said: [
      { episode: "s02e03", who: "Susanne Bartsch", time: "00:42:37", context: "The Love Ball judges", quote: "The panel of judges was all celebs, Cindy Crawford, Jean-Paul Gaultier, Iman, all these big people." },
      { episode: "s04e05", who: "Dustin Pittman", time: "00:36:29", context: "Working together", quote: "I photographed them outside of Studio. And so Iman and I used to go on trips together." },
    ],
  },
  // Mark Benecke - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "mark-benecke": {
    first: "Marc",
    story:
      "Marc Benecke, Studio 54's doorman, who chose who got in from the crowd outside. James St. James calls him the all-time legend of the door, and Richard Boch remembers him and Steve Rubell telling him to come up to Studio any time.",
    timeline: [
      ["1977", "On the door at Studio 54 from its opening"],
      ["1980s", "Tells Richard Boch to come to Studio whenever he wants"],
    ],
    liftedUp: [],
    rooms: ["Studio 54"],
    said: [
      { episode: "s06e06", who: "James St. James", time: "00:06:46", context: "The greatest doors", quote: "I have Marc Benecke from Studio 54, all-time legend." },
      { episode: "s02e11", who: "Richard Boch", time: "00:44:13", context: "An open invitation", quote: "Oh, right. The doorman. And they both told me whenever I wanted to come to just come up there." },
    ],
  },
  // Maurice Brahms - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "maurice-brahms": {
    first: "Maurice",
    story:
      "The New York club owner behind Red Zone on West 54th Street, which opened in January 1989 and was his last club. He held weekly party meetings there with Michael Alig, and at one of them, James St. James says, he got roped into throwing a party there.",
    timeline: [
      ["1989", "Opens Red Zone at 440 West 54th Street"],
      ["1989", "Weekly party meetings with Michael Alig at Red Zone"],
    ],
    liftedUp: [],
    rooms: ["Red Zone"],
    said: [
      { episode: "s02e09", who: "James St. James", time: "00:27:23", context: "Red Zone meetings", quote: "There were weekly meetings for Red Zone with Maurice Brahms and Michael Alig about the parties that were gonna be coming up." },
    ],
  },
  // Tom Cruise - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Thomas Cruise Mapother IV" (read 21 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "tom-cruise": {
    first: "Tom",
    story:
      "The actor and producer from Syracuse, New York, one of Hollywood's biggest stars. Susan Seidelman was a bit starstruck to see him at Madonna's wedding, and Elyssa Maxx Goodman compares Julian Eltinge's fame in his day to his.",
    timeline: [
      ["1962", "Born in Syracuse, New York, on 3 July"],
      ["1985", "A guest at Madonna's wedding, as Susan Seidelman remembers"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e09", who: "Susan Seidelman", time: "00:44:52", context: "Madonna's wedding", quote: "I was probably starstruck, oh there's Tom Cruise, you know." },
    ],
  },
  // Michael Clancy (Area doorman) - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "michael-clancy": {
    first: "Michael",
    story:
      "Area's doorman in 1984, 85 and 86. James St. James calls him the quintessential door person of those years and a scary door; he gave James and Michael Schmidt a rough time until they turned up with the right crowd. He was at the Palladium opening too.",
    timeline: [
      ["1984", "On the door at Area until 1986"],
      ["1985", "At the Palladium's opening night, in James's diary"],
    ],
    liftedUp: [],
    rooms: ["Area", "Palladium"],
    said: [
      { episode: "s06e06", who: "James St. James", time: "00:07:01", context: "The greatest doors", quote: "I had Michael Clancy from Area who, I mean, you talk about a scary door." },
      { episode: "s02e06", who: "James St. James", time: "00:05:05", context: "Getting into Area", quote: "But Michael Clancy, the doorman, would give us sort of a rough time." },
    ],
  },
  // Scott Wittman - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Scott Wittman" (read 21 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "scott-wittman": {
    first: "Scott",
    story:
      "The director and lyricist who writes with Marc Shaiman: Hairspray, which won them a Tony, and the TV show Smash. They started out with A Sound of Muzak at Club 57, which they found through the comic Marjorie Gross. April Palmieri used to do plays with them.",
    timeline: [
      ["1954", "Born on 16 November"],
      ["1980s", "A Sound of Muzak at Club 57, with Marc Shaiman"],
      ["2002", "Hairspray on Broadway, with Marc Shaiman"],
      ["2012", "Smash on TV"],
    ],
    liftedUp: [],
    rooms: ["Club 57", "Hairspray"],
    said: [
      { episode: "s01e02", who: "Michael Musto", time: "00:55:08", context: "Club 57", quote: "Marc Shaiman and Scott Wittman showed the talent early on and both made it so big." },
      { episode: "s05e08", who: "April Palmieri", time: "00:26:00", context: "Old friends", quote: "We used to do plays with Scott Wittman and Marc Shaiman." },
    ],
  },
  // Sean Penn - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Sean Justin Penn" (read 21 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "sean-penn": {
    first: "Sean",
    story:
      "The Californian actor and filmmaker, an Academy Award winner. He was married to Madonna in the mid-1980s and was at the famous dinner with Keith Haring that Brad Gooch describes. William Norwich names him as one of the A-list stars who keep their mystique.",
    timeline: [
      ["1960", "Born in California on 17 August"],
      ["1985", "Marries Madonna"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s06e08", who: "William Norwich", time: "00:29:42", context: "Keeping the mystique", quote: "Except some of the great A-list stars, that's what they do. Like Sean Penn." },
    ],
  },
  // Sophia Lamar - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "sophia-lamar": {
    first: "Sophia",
    story:
      "A nightlife performer and model on the San Francisco scene who came to New York ahead of Kenneth Hash. Richie Rich met her as his first friend in San Francisco and remembers roller-skating with her at Susanne Bartsch's Battery Park party; Amanda Lepore travelled with her.",
    timeline: [
      ["1990s", "Richie Rich's first friend in San Francisco"],
      ["1990s", "Moves to New York with the San Francisco crowd"],
      ["1990s", "Roller-skates at Susanne Bartsch's Battery Park party"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // Andy Cohen - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Andrew Joseph <!-- NOTE: Do not add "Andy" here per [[WP:HYPOCORISM]]-->Cohen" (read 21 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "andy-cohen": {
    first: "Andy",
    story:
      "The talk-show host and producer from St. Louis, host of Watch What Happens Live! and executive producer of The Real Housewives. He asked Mickey Boardman to bartend on the show the night Carol Burnett was on, and Brad Gooch compares Club 57 to Andy's clubhouse.",
    timeline: [
      ["1968", "Born in St. Louis, Missouri, on 2 June"],
      ["2009", "Watch What Happens Live! starts on Bravo"],
      ["2010s", "Mickey Boardman bartends on the show the night Carol Burnett is on"],
    ],
    liftedUp: [],
    rooms: [],
    said: [],
  },
  // Chip Duckett - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "chip-duckett": {
    first: "Chip",
    story:
      "The nightlife promoter and former book publicist who ran nights at the Pyramid for years and a Sunday gay night at Mars. Michelangelo Signorile and James St. James describe how he brought his club and publicity skills to ACT UP.",
    timeline: [
      ["1980s", "Book publicist"],
      ["1980s", "Long-running nights at the Pyramid Club"],
      ["1980s", "Sunday gay night at Mars"],
      ["1980s", "Brings his promoter's skills to ACT UP"],
    ],
    liftedUp: [],
    rooms: ["Pyramid Club", "Mars", "ACT UP"],
    said: [
      { episode: "s01e09", who: "Moby", time: "00:20:26", context: "Meeting Chip", quote: "That's where I first met Chip Duckett, because I think he did his nights at the Pyramid forever." },
      { episode: "s02e08", who: "Michelangelo Signorile", time: "00:35:56", context: "ACT UP", quote: "Chip Duckett was not just his nightclub stuff, but he had been a publicist for a book company." },
    ],
  },
  // Morgan McMichaels - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Morgan McMichaels" (read 21 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "morgan-mcmichaels": {
    first: "Morgan",
    story:
      "The Scottish-American drag performer Thomas White, on RuPaul's Drag Race season 2 and All Stars 3 and 11, crowned National Entertainer of the Year in 2025. Raja met her in Los Angeles at the Denny's after nights at Oz, and she lip-synced to Martha Wash's Carry On on Drag Race.",
    timeline: [
      ["1981", "Born in Alexandria, Scotland, on 28 May"],
      ["1990s", "Meets Raja after nights at Oz in Los Angeles"],
      ["2010", "RuPaul's Drag Race, season 2"],
      ["2025", "National Entertainer of the Year"],
    ],
    liftedUp: [],
    rooms: ["RuPaul's Drag Race"],
    said: [
      { episode: "s06e04", who: "Raja", time: "00:52:22", context: "Meeting Morgan", quote: "Morgan, I met during the Oz times because after Oz, we would also go to the Denny's." },
    ],
  },
  // Tasty Tim - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "tasty-tim": {
    first: "Tim",
    story:
      "A club personality from the old Boy George and Marilyn crowd. Michael Musto insists on remembering him, James St. James loves him to the end of time and wants him on the show, and he was on the bill at the Hippodrome night where the Pop Tarts played.",
    timeline: [
      ["1980s", "In the London crowd of Boy George and Marilyn"],
      ["2000s", "On the bill at the Hippodrome the night the Pop Tarts play"],
    ],
    liftedUp: [],
    rooms: ["Hippodrome"],
    said: [],
  },
  // Tina Brown - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Christina Hambley Brown, Lady Evans" (read 21 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "tina-brown": {
    first: "Tina",
    story:
      "The English-American magazine editor who ran Tatler, Vanity Fair (1984-1992) and The New Yorker (1992-1998) and founded The Daily Beast. Trey Speegle met her at Vanity Fair when Leo Lerman brought her in as guest editor, and Brad Gooch remembers her asking whether his club history was more mythology than reporting.",
    timeline: [
      ["1953", "Born in Maidenhead, England, on 21 November"],
      ["1979", "Editor of Tatler"],
      ["1984", "Editor of Vanity Fair"],
      ["1992", "Editor of The New Yorker"],
      ["2008", "Founds The Daily Beast"],
    ],
    liftedUp: [],
    rooms: ["Vanity Fair", "The New Yorker"],
    said: [
      { episode: "s04e07", who: "Trey Speegle", time: "00:34:38", context: "Vanity Fair", quote: "When I first was at Vanity Fair, Leo Lerman was the editor, and he brought in Tina Brown as a guest editor." },
      { episode: "s05e05", who: "Brad Gooch", time: "00:13:54", context: "The club history", quote: "Tina Brown saying something like, well, is this not more mythology than reporting." },
    ],
  },
  // Heather - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "heather": {
    first: "Heather",
    story:
      "The San Francisco salon client who gave Heatherette its name. She kept leaving messages on Richie Rich and Zach Augustine's answering machine, \"Hi, it's Heather\", and one night, with Grace Jones playing, Zach turned it into the name of the label. Richie later took her to Club USA.",
    timeline: [
      ["1990s", "A client at the San Francisco salon where Richie Rich works"],
      ["1999", "Her phone messages give Heatherette its name"],
      ["1990s", "Richie takes her to Club USA"],
    ],
    liftedUp: [],
    rooms: ["Heatherette", "Club USA"],
    said: [
      { episode: "s04e08", who: "Richie Rich", time: "00:46:31", context: "How Heatherette got its name", quote: "People think it's from the movie Heathers, but it's not. And she would call us all the time. And she's like, hi, it's Heather." },
    ],
  },
  // Janet Street-Porter - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Janet Vera Street-Porter" (read 21 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "janet-street-porter": {
    first: "Janet",
    story:
      "The English broadcaster and journalist who started as a fashion writer at the Daily Mail in 1969 and became one of London's best-known TV faces. Nell Campbell did Do the Swim on her show in one take, calls her scary, and remembers her as one of the few people in London with hair dyed like Nell Campbell's.",
    timeline: [
      ["1946", "Born in Brentford, Middlesex, on 27 December"],
      ["1969", "Fashion writer at the Daily Mail"],
      ["1971", "Fashion editor of the Evening Standard"],
      ["1970s", "Has Nell Campbell on her TV show to sing Do the Swim"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s05e01", who: "Nell Campbell", time: "00:19:32", context: "Janet Street-Porter", quote: "Well, I used to know her. And she was, she's a scary person." },
    ],
  },
  // Jean Godfrey-June - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Jean Godfrey-June" (read 21 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "jean-godfrey-june": {
    first: "Jean",
    story:
      "The American beauty editor, beauty director of Lucky magazine and now at Goop. At Lucky she hired Cat Marnell and was her boss and mentor; James St. James calls her legendary and supportive. Years later Cat ran into her in a restaurant in Mexico City, and they hugged and cried.",
    timeline: [
      ["2000s", "Beauty director of Lucky"],
      ["2000s", "Hires Cat Marnell at Lucky"],
      ["2010s", "Beauty editor at Goop"],
    ],
    liftedUp: [],
    rooms: ["Lucky magazine", "Goop"],
    said: [
      { episode: "s03e09", who: "James St. James", time: "00:28:13", context: "Cat's mentor", quote: "Your mentor at this time is the legendary Jean Godfrey-June, right?" },
      { episode: "s03e09", who: "Cat Marnell", time: "00:28:19", context: "Getting the job", quote: "Yes, I get hired at Lucky magazine. I finally get on staff." },
    ],
  },
  // Jennifer Rubell - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Jennifer Rubell" (read 21 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "jennifer-rubell": {
    first: "Jennifer",
    story:
      "The conceptual artist, born in 1970, known for participatory food performances, with shows at LACMA, Performa and the Brooklyn Museum. As Steve Rubell's niece she had the run of the Palladium, and Lincoln Palsgrove IV, her high-school best friend, went straight in with her at the 13th Street entrance to the Mike Todd Room.",
    timeline: [
      ["1970", "Born"],
      ["1980s", "Goes to the Palladium with Lincoln Palsgrove IV"],
      ["2000s", "Food performances with Performa"],
    ],
    liftedUp: [],
    rooms: ["Palladium", "Mike Todd Room"],
    also: { heading: "Family", names: ["Steve Rubell"] },
    said: [
      { episode: "s06e06", who: "Lincoln Palsgrove IV", time: "00:14:20", context: "The Palladium", quote: "So we would go together to the Palladium with Jennifer. And of course, Jennifer had carte blanche being Steve's niece." },
    ],
  },
  // Jessica Rosenblum - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "jessica-rosenblum": {
    first: "Jessica",
    story:
      "A New York door person and promoter. James St. James remembers her on the doors of Nell's and the early Tunnel before she moved on to her hip-hop parties; Lincoln Palsgrove IV remembers her as a promoter and manager.",
    timeline: [
      ["1986", "On the door at Nell's"],
      ["1980s", "On the door at the early Tunnel"],
      ["1990s", "Hip-hop parties"],
    ],
    liftedUp: [],
    rooms: ["Nell's", "The Tunnel"],
    said: [],
  },
  // Ryan Burke - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "ryan-burke": {
    first: "Ryan",
    story:
      "A club kid make-up artist. James St. James knew him in Los Angeles before he went to New York and took off; in New York he shared a flat with Domonique Echeverria, and James says the two of them were the epicentre of the scene.",
    timeline: [
      ["1990s", "Club kid in Los Angeles"],
      ["1990s", "Moves to New York and shares a flat with Domonique Echeverria"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s03e07", who: "James St. James", time: "00:06:49", context: "Domonique's roommate", quote: "You were living with Ryan Burke who is an amazing, amazing club kid makeup artist." },
    ],
  },
  // Zach Augustine - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "zach-augustine": {
    first: "Zach",
    story:
      "Richie Rich's roommate, then head of Polo Jeans, who named Heatherette. Richie and Traver Rains were making t-shirts and leather pieces for their first big order for Patricia Field when Zach, hearing their friend Heather's answering-machine message, came up with the name.",
    timeline: [
      ["1990s", "Head of Polo Jeans"],
      ["1999", "Names Heatherette"],
    ],
    liftedUp: [],
    rooms: ["Heatherette", "Polo Jeans"],
    said: [
      { episode: "s04e08", who: "Richie Rich", time: "00:47:07", context: "Naming the label", quote: "And she goes, hi, it's Heather. And he goes, wait, Heather. He made up the name. I didn't. I can't take the credit." },
    ],
  },
  // Billy Beyond - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "billy-beyond": {
    first: "Billy",
    story:
      "A downtown New York nightlife figure from the Pyramid Club gang. Linda Simpson met him with Taboo!, Hapi Phace and Sister Dimension, and he worked at Erickson Beamon making jewellery when James St. James met Michael Schmidt.",
    timeline: [
      ["1980s", "Part of the Pyramid Club crowd"],
      ["1980s", "Works at Erickson Beamon"],
    ],
    liftedUp: [],
    rooms: ["Pyramid Club", "Erickson Beamon"],
    said: [
      { episode: "s02e09", who: "Linda Simpson", time: "00:10:28", context: "The Pyramid gang", quote: "That's when I started meeting people that were kind of the movers and shakers over there, like Taboo and Hapi Phace, Sister Dimension, Billy Beyond." },
    ],
  },
  // Lady Miss Kier - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Kierin Magenta Kirby" (read 21 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "lady-miss-kier": {
    first: "Kier",
    story:
      "Kierin Kirby, the singer, songwriter and DJ from Youngstown, Ohio, known as Lady Miss Kier, the voice of Deee-Lite. Zaldy made some of her first stage costumes and even danced beside her on stage, and Kenneth Hash says he always loved her.",
    timeline: [
      ["1963", "Born in Youngstown, Ohio, on 15 August"],
      ["1990", "Deee-Lite's Groove Is in the Heart"],
      ["1990s", "Wears Zaldy's stage costumes"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e04", who: "Zaldy", time: "00:34:59", context: "Making her costumes", quote: "It kind of first started as she was like, oh, will you make me this look?" },
      { episode: "s06e10", who: "Kenneth Hash", time: "00:19:09", context: "A kind celebrity", quote: "And I always love Lady Miss Kier." },
    ],
  },
  // Lypsinka - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "John Epperson" (read 21 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "lypsinka": {
    first: "Lypsinka",
    story:
      "The stage character of John Epperson, from Hazlehurst, Mississippi: show-length lip-syncs cut from snippets of 20th-century movie and song divas. James St. James first saw Lypsinka at the Pyramid, and it changed his idea of what drag was. She shared a New York magazine fold-out cover with Linda Simpson.",
    timeline: [
      ["1955", "John Epperson born in Hazlehurst, Mississippi, on 24 April"],
      ["1980s", "Lypsinka performs at the Pyramid Club"],
      ["1980s", "On a New York magazine fold-out cover with Linda Simpson"],
    ],
    liftedUp: [],
    rooms: ["Pyramid Club", "New York Magazine"],
    said: [
      { episode: "s04e07", who: "James St. James", time: "00:37:30", context: "The Pyramid", quote: "I think that was the first place that I ever saw Lypsinka perform, which probably changed my whole idea of what drag was." },
      { episode: "s02e09", who: "Linda Simpson", time: "00:58:07", context: "The magazine cover", quote: "It was one of those fold-out covers. I was on the cover with Lypsinka." },
    ],
  },
  // Nan Goldin - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Nancy Goldin" (read 21 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "nan-goldin": {
    first: "Nan",
    story:
      "The photographer, born in Washington in 1953, whose snapshot-style pictures of her friends and of downtown's queer and post-punk worlds became The Ballad of Sexual Dependency (1986). She photographed Boston's drag scene at The Other Side in the early 70s, and James St. James compares Linda Simpson's pictures to hers: museum-ready.",
    timeline: [
      ["1953", "Born in Washington, D.C."],
      ["1970s", "Photographs the drag scene at The Other Side in Boston"],
      ["1980s", "An art show at Club 57"],
      ["1986", "The Ballad of Sexual Dependency"],
    ],
    liftedUp: [],
    rooms: ["Club 57"],
    said: [
      { episode: "s02e09", who: "James St. James", time: "00:46:21", context: "Linda's pictures", quote: "It's art, and I would say that it's very much like Nan Goldin. It is museum-ready pictures." },
      { episode: "s04e06", who: "Lauren Ezersky", time: "00:19:50", context: "Boston", quote: "There was a place called The Other Side, which I didn't even realize, Nan Goldin." },
    ],
  },
  // Dionne Warwick - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Marie Dionne Warwick" (read 21 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "dionne-warwick": {
    first: "Dionne",
    story:
      "The singer from East Orange, New Jersey, who sang Burt Bacharach and Hal David's hits from 1962: Don't Make Me Over, Walk On By, I Say a Little Prayer and Do You Know the Way to San Jose. She was a guest on The RuPaul Show, and Mickey Boardman points out her voice on the Valley of the Dolls theme.",
    timeline: [
      ["1940", "Born in East Orange, New Jersey, on 12 December"],
      ["1962", "Don't Make Me Over, her first Bacharach and David single"],
      ["1967", "Sings the theme of Valley of the Dolls"],
      ["1996", "Guest on The RuPaul Show"],
    ],
    liftedUp: [],
    rooms: ["The RuPaul Show", "Valley of the Dolls"],
    said: [],
  },
  // Lila - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "lila": {
    first: "Lila",
    story:
      "A second-wave club kid who shared the club kid house on 24th Street with Walt Paper, next to Desi Santiago's triplex. She is in Richie Rich's top ten, and she is now a chiropractor.",
    timeline: [
      ["1990s", "Lives with Walt Paper on 24th Street"],
      ["2000s", "Becomes a chiropractor"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s06e09", who: "Desi Santiago", time: "00:18:00", context: "The club kid houses", quote: "One on 24th was with Walt and Lila and some other people. They had a duplex." },
    ],
  },
  // Marc Shaiman - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Marc Shaiman" (read 21 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "marc-shaiman": {
    first: "Marc",
    story:
      "The composer and lyricist from Newark who writes with Scott Wittman: Hairspray (a Tony), Smash, and songs for Bette Midler and Billy Crystal. They started out at Club 57 with A Sound of Muzak, which Michael Musto was in; the comic Marjorie Gross had told them about the club.",
    timeline: [
      ["1959", "Born in Newark, New Jersey, on 22 October"],
      ["1980s", "A Sound of Muzak at Club 57, with Scott Wittman"],
      ["2002", "Hairspray on Broadway"],
      ["2012", "Smash on TV"],
    ],
    liftedUp: [],
    rooms: ["Club 57", "Hairspray"],
    said: [
      { episode: "s04e10", who: "Ann Magnuson", time: "00:42:25", context: "Finding Club 57", quote: "Marc Shaiman and Scott Wittman, they did Hairspray. Well, they found out about it through Marjorie Gross." },
    ],
  },
  // Alexis DiBiasio - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "alexis-dibiasio": {
    first: "Alexis",
    story:
      "A New York club photographer who took a great many pictures of drag queens and club kids. His pictures are the book Fabulousity, with text by Ernie Glam.",
    timeline: [
      ["1990s", "Photographs the club kids and drag queens"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e09", who: "James St. James", time: "00:40:22", context: "Nightlife photographers", quote: "There weren't a lot of nightlife photographers. Alexis DiBiasio was taking a lot of pictures of drag queens." },
    ],
  },
  // Ann-Margret - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Ann-Margret Olsson" (read 21 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "ann-margret": {
    first: "Ann-Margret",
    story:
      "The Swedish-born actress, dancer and singer of Bye Bye Birdie and Tommy, with a career of seven decades. Lisa Edelstein worked with her on The Kominsky Method and remembers her being turned away at the studio gate for forgetting her ID.",
    timeline: [
      ["1941", "Born in Stockholm on 28 April"],
      ["1963", "Bye Bye Birdie"],
      ["1975", "Tommy"],
      ["2019", "The Kominsky Method, with Lisa Edelstein"],
    ],
    liftedUp: [],
    rooms: ["The Kominsky Method"],
    said: [
      { episode: "s01e03", who: "Lisa Edelstein", time: "00:03:12", context: "The Kominsky Method", quote: "Ann-Margret, she was so frustrated on her first day because they wouldn't let her on the lot because she forgot her ID." },
    ],
  },
  // Bruce LaBruce - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Bruce LaBruce" (read 21 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "bruce-labruce": {
    first: "Bruce",
    story:
      "The Canadian filmmaker, writer and photographer from Toronto, a pioneer of queercore. He was making a zine in Toronto when Linda Simpson made My Comrade, and Desi Santiago was the production designer on his film The Misandrists.",
    timeline: [
      ["1964", "Born in Southampton, Ontario, on 3 January"],
      ["1980s", "Makes a queercore zine in Toronto"],
      ["2017", "The Misandrists, with Desi Santiago as production designer"],
    ],
    liftedUp: [],
    rooms: ["My Comrade"],
    said: [
      { episode: "s02e09", who: "Linda Simpson", time: "00:37:14", context: "The zine network", quote: "There was kind of like a little network of gay zines at that point. Bruce LaBruce was doing something in Toronto." },
    ],
  },
  // Cassandra Peterson - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Cassandra Gay Peterson" (read 21 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "cassandra-peterson": {
    first: "Cassandra",
    story:
      "The actress and comedian from Kansas who became Elvira, Mistress of the Dark, horror hostess of Elvira's Movie Macabre on Los Angeles TV. She came out of the Groundlings, and Trey Speegle remembers her in the Bad Boy T-shirt.",
    timeline: [
      ["1951", "Born in Kansas on 17 September"],
      ["1970s", "With the Groundlings in Los Angeles"],
      ["1981", "Elvira's Movie Macabre starts on KHJ-TV"],
      ["1980s", "Wears the Bad Boy T-shirt"],
    ],
    liftedUp: [],
    rooms: ["Groundlings"],
    said: [
      { episode: "s04e07", who: "Trey Speegle", time: "00:27:49", context: "The Bad Boy T-shirt", quote: "Cassandra Peterson, Elvira. Cassandra Peterson wearing it." },
    ],
  },
  // David Hershkovits - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "David Hershkovits" (read 21 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "david-hershkovits": {
    first: "David",
    story:
      "The writer and publisher who co-founded Paper magazine with Kim Hastreiter, and is now president of Cultural Content Consultancy. He moved into Trey Speegle's old apartment in the Christodora on Tompkins Square.",
    timeline: [
      ["1984", "Co-founds Paper with Kim Hastreiter"],
      ["1980s", "Moves into Trey Speegle's old apartment in the Christodora"],
    ],
    liftedUp: [],
    rooms: ["Paper"],
    said: [
      { episode: "s04e07", who: "Trey Speegle", time: "00:03:20", context: "The Christodora", quote: "David Hershkovits actually moved into my old apartment." },
    ],
  },
  // Debbie Mazar - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Debi Mazar Corcos" (read 21 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "debbie-mazar": {
    first: "Debi",
    story:
      "The New York-born actress of Goodfellas, Entourage and Younger. As a teenager she worked the rope up to the second floor at the Mudd Club, like Chi Chi Valenti.",
    timeline: [
      ["1964", "Born in New York City on 13 August"],
      ["1980", "Works the upstairs rope at the Mudd Club"],
      ["1990", "Goodfellas"],
      ["2004", "Entourage"],
    ],
    liftedUp: [],
    rooms: ["Mudd Club"],
    said: [
      { episode: "s02e11", who: "Richard Boch", time: "00:38:31", context: "The Mudd Club rope", quote: "She was doing the rope up to the second floor, as was Debbie Mazar." },
      { episode: "s02e11", who: "Fenton Bailey", time: "00:38:44", context: "So young", quote: "Little Debbie Mazar, who would have been like 16, 17 years old." },
    ],
  },
  // Jamie Lee Curtis - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Jamie Lee Curtis" (read 21 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "jamie-lee-curtis": {
    first: "Jamie Lee",
    story:
      "The Californian actress, producer and children's author, horror's scream queen and an Academy Award winner. She starred with Ann Magnuson in the TV series Anything But Love, and was on the list of actresses for Susan in Desperately Seeking Susan.",
    timeline: [
      ["1958", "Born in California on 22 November"],
      ["1978", "Halloween"],
      ["1989", "Anything But Love, with Ann Magnuson"],
      ["2023", "Academy Award"],
    ],
    liftedUp: [],
    rooms: ["Anything But Love"],
    said: [
      { episode: "s04e10", who: "James St. James", time: "00:58:49", context: "Anything But Love", quote: "And it was with Jamie Lee Curtis. And you play an editor, right?" },
    ],
  },
  // Joan Jett - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Joan Jett" (read 21 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "joan-jett": {
    first: "Joan",
    story:
      "The singer, songwriter and guitarist known as the Godmother of Punk. She came to play with the queens at Squeezebox, which helped make the club famous, Michael Schmidt says.",
    timeline: [
      ["1958", "Born in Wynnewood, Pennsylvania, on 22 September"],
      ["1975", "The Runaways"],
      ["1990s", "Plays with the queens at Squeezebox"],
    ],
    liftedUp: [],
    rooms: ["Squeezebox"],
    said: [
      { episode: "s02e06", who: "Michael Schmidt", time: "00:54:40", context: "Squeezebox", quote: "Debbie Harry, Marc Almond, Joan Jett, come and play with the queens. And so the club grew in notoriety very quickly." },
    ],
  },
  // John Malkovich - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "John Gavin Malkovich" (read 22 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "john-malkovich": {
    first: "John",
    story:
      "The American actor from the Chicago stage, known for clever, strange and often chilly characters. Susan Seidelman cast him in Making Mr. Right (1987) as both the android and the scientist who built it, and Ann Magnuson played opposite him. James St. James watched it again before Ann's episode and found it funny, well written and very 80s.",
    timeline: [
      ["1953", "Born in Christopher, Illinois, on 9 December"],
      ["1976", "Joins the Steppenwolf Theatre Company in Chicago"],
      ["1984", "Places in the Heart brings his first Oscar nomination"],
      ["1987", "Plays the android Ulysses and his maker in Susan Seidelman's Making Mr. Right, with Ann Magnuson"],
      ["1988", "Dangerous Liaisons"],
      ["1999", "Being John Malkovich"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e09", who: "Susan Seidelman", time: "00:52:49", context: "Casting Making Mr. Right", quote: "I thought of him as a dramatic actor ... But I knew he was really smart." },
      { episode: "s04e10", who: "James St. James", time: "00:55:12", context: "Watching Making Mr. Right again", quote: "John Malkovich is adorable, but the fashions are so 80s." },
    ],
  },
  // Lil' Kim - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Kimberly Denise Jones" (read 22 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "lil-kim": {
    first: "Kim",
    story:
      "Kimberly Jones, the Brooklyn rapper known as Lil' Kim and the Queen Bee, one of the best-selling women in rap. Peter Gatien remembers her among the stars who played the Tunnel's Sunday hip-hop night, and Michelle Visage remembers her as a guest on The RuPaul Show.",
    timeline: [
      ["1974", "Born in New York City on 11 July"],
      ["1995", "Raps with Junior M.A.F.I.A."],
      ["1996", "First album, Hard Core"],
      ["1990s", "Plays the Tunnel's Sunday hip-hop night"],
      ["1996–98", "A guest on The RuPaul Show"],
      ["2001", "Lady Marmalade wins a Grammy"],
    ],
    liftedUp: [],
    rooms: ["The Tunnel"],
    said: [
      { episode: "s01e04", who: "Peter Gatien", time: "00:53:43", context: "The Tunnel's Sunday nights", quote: "That night lasted for eight, nine years. And everybody from Nas, Lil Kim." },
      { episode: "s02e01", who: "Michelle Visage", time: "00:46:57", context: "Guests on The RuPaul Show", quote: "Lil Kim was there, like, little freaking Kim. It was like, oh my God, so many people." },
    ],
  },
  // Siouxsie Sioux - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Susan Janet Ballion" (read 22 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "siouxsie-sioux": {
    first: "Siouxsie",
    story:
      "Susan Ballion, the London singer known as Siouxsie Sioux, who fronted Siouxsie and the Banshees from the first punk summer to 1996. Jayne County met her on the London punk circuit and says Siouxsie was a big supporter when she began to transition. Desi Santiago's older brother had pictures of her on his wall.",
    timeline: [
      ["1957", "Born in Southwark, London, on 27 May"],
      ["1976", "Siouxsie and the Banshees play their first show at the 100 Club Punk Special"],
      ["1978", "Hong Kong Garden"],
      ["1970s", "Backs Jayne County when she begins to transition in London"],
      ["1988", "Peek-a-Boo"],
      ["1991", "Kiss Them for Me reaches the US top 25"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e02", who: "Jayne County", time: "00:51:08", context: "Transitioning in London", quote: "When I began to transition and wear makeup out in public as a woman and dressing more feminine ... Siouxsie was a big supporter." },
    ],
  },
  // Basil Twist - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Basil Twist" (read 22 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "basil-twist": {
    first: "Basil",
    story:
      "The San Francisco-born puppeteer, a third-generation puppet maker, who works in New York. He is known for Symphonie Fantastique, a puppet show that happens in a tank of water, and he made Arias with a Twist with Joey Arias. Joey says he was a fan for years and always hoped to be in one of Basil's shows.",
    timeline: [
      ["1969", "Born in San Francisco on 28 June"],
      ["1990s", "Trains at the puppetry school in Charleville-Mézières, France"],
      ["1998", "Symphonie Fantastique, in a tank of water"],
      ["2008", "Arias with a Twist, with Joey Arias"],
      ["2010", "Puppets for The Pee-wee Herman Show and The Addams Family on Broadway"],
      ["2015", "MacArthur Fellowship"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s01e10", who: "Joey Arias", time: "01:02:56", context: "Before Arias with a Twist", quote: "I was a big fan of Basil's art ... I used to always see his shows and be thinking, oh my god, I'd love to be in one of his shows one day." },
    ],
  },
  // David Azarch - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "david-azarch": {
    first: "David",
    story:
      "The first DJ at the Mudd Club. Richard Boch remembers him in the booth on the night Steve Mass threw Anita Sarko in to DJ half the night, and says that whatever other early DJs came through, David is the one people call the original.",
    timeline: [
      ["1978", "The Mudd Club opens on White Street, with David as its first DJ"],
      ["Late 1970s", "Shares the booth with Anita Sarko on her first night"],
    ],
    liftedUp: [],
    rooms: ["Mudd Club"],
    said: [
      { episode: "s02e11", who: "Richard Boch", time: "00:34:49", context: "The Mudd Club DJs", quote: "There were other early DJs like Howie Pyro and people like that. But David's always considered the original DJ." },
    ],
  },
  // Jon Bon Jovi - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "John Francis Bongiovi Jr." (read 22 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "jon-bon-jovi": {
    first: "Jon",
    story:
      "John Bongiovi, the New Jersey singer who founded Bon Jovi in 1983. Michael Schmidt says Cher introduced them and then he was making clothes for one rock band after another. When Jon was asked to do a Bon Jovi clothing line, Michael says, he thought it was a silly idea at first.",
    timeline: [
      ["1962", "Born in Perth Amboy, New Jersey, on 2 March"],
      ["1983", "Founds Bon Jovi"],
      ["1986", "Slippery When Wet"],
      ["1980s", "Wears Michael Schmidt's pieces after Cher introduces them"],
      ["2018", "Bon Jovi enter the Rock and Roll Hall of Fame"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e06", who: "Michael Schmidt", time: "00:26:20", context: "From Cher to the rock bands", quote: "Cher introduced me to Bon Jovi and I started doing all these rock bands. Well, John got asked to do a line of clothing, which had never been done before." },
    ],
  },
  // Juan Aviance - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Mother Juan Aviance" (read 22 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "juan-aviance": {
    first: "Juan",
    story:
      "Mother Juan Aviance, who founded the House of Aviance in 1989, one of the ballroom houses still going in New York. Kevin Aviance met him at a Sunday night party in Washington, D.C., where they did runway back and forth. Juan asked him to join a house, told him what a house was, and gave him the name Aviance.",
    timeline: [
      ["1963", "Born in Charleston, South Carolina, and grows up in Boston"],
      ["1989", "Founds the House of Aviance"],
      ["1990s", "Brings Kevin into the house and gives him the name Aviance"],
    ],
    liftedUp: [],
    rooms: ["House of Aviance"],
    said: [
      { episode: "s03e03", who: "Kevin Aviance", time: "00:08:01", context: "Joining the House of Aviance", quote: "So Juan discovered me, basically." },
    ],
  },
  // Richard O'Brien - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Richard O'Brien" (read 22 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "richard-o-brien": {
    first: "Richard",
    story:
      "The English-born writer and actor who wrote The Rocky Horror Show and played Riff Raff in the 1975 film. Nell Campbell was there from the first rehearsals in a small attic theatre in London, and she says the idea and the songs were all his.",
    timeline: [
      ["1942", "Born in Cheltenham, England, on 25 March"],
      ["1973", "The Rocky Horror Show opens at the Royal Court's Theatre Upstairs"],
      ["1975", "Riff Raff in The Rocky Horror Picture Show, with Nell Campbell as Columbia"],
      ["1981", "Shock Treatment"],
      ["1990", "Hosts The Crystal Maze on British TV"],
    ],
    liftedUp: [],
    rooms: ["London"],
    said: [
      { episode: "s05e01", who: "Nell Campbell", time: "00:11:13", context: "Rocky Horror's start", quote: "Richard O'Brien wrote those songs, and it was his idea, and it was all brilliant." },
    ],
  },
  // Rupert Everett - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Rupert James Hector Everett" (read 22 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "rupert-everett": {
    first: "Rupert",
    story:
      "The English actor who first made his name in Another Country and later starred in My Best Friend's Wedding and An Ideal Husband. Mickey Boardman's first big interview for Paper was with Rupert, about a book he had written, on the roof of the Peninsula Hotel.",
    timeline: [
      ["1959", "Born in Norfolk, England, on 29 May"],
      ["1984", "Another Country, the film"],
      ["1990s", "Mickey Boardman's first big Paper interview"],
      ["1997", "My Best Friend's Wedding"],
      ["1999", "An Ideal Husband"],
      ["2018", "Writes, directs and stars in a film about Oscar Wilde's last years"],
    ],
    liftedUp: [],
    rooms: ["Paper"],
    said: [
      { episode: "s04e02", who: "Mickey Boardman", time: "00:24:09", context: "His first big Paper story", quote: "I met Rupert Everett on the roof of the Peninsula Hotel." },
    ],
  },
  // Susan's grandmother - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "susan-s-grandmother": {
    story:
      "Susan Seidelman's grandmother, a strong-willed lady. In her will she left Susan $12,000 for a wedding or furniture for a married apartment. When the engagement ended, Susan decided her grandmother would be proud if the money went to a film instead, and it became the seed money for Smithereens.",
    timeline: [
      ["1970s", "Leaves Susan $12,000 in her will"],
      ["1982", "The money helps start Smithereens"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e09", who: "Susan Seidelman", time: "00:14:25", context: "The money for Smithereens", quote: "Her will had left me $12,000 to go towards either my wedding or furniture for my married apartment. And I thought, you know what? There's not gonna be a wedding." },
    ],
  },
  // Suzette Charles - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Suzette Charles" (read 22 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "suzette-charles": {
    first: "Suzette",
    story:
      "The singer and actress who was Miss New Jersey and became Miss America 1984 when Vanessa Williams resigned. James St. James remembers RuPaul spotting her walking into a packed club Quick and making a beeline for her, and says that was when he knew Ru was about to hit the big time.",
    timeline: [
      ["1963", "Born on 2 March"],
      ["1983", "First runner-up at Miss America as Miss New Jersey"],
      ["1984", "Becomes Miss America 1984"],
      ["1990s", "RuPaul spots her across the room at Quick"],
    ],
    liftedUp: [],
    rooms: ["Quick"],
    said: [
      { episode: "s06e06", who: "James St. James", time: "00:54:33", context: "RuPaul at Quick", quote: "If he knew Suzette Charles from across the room then there was no stopping RuPaul." },
    ],
  },
  // Victoria Bartlett (Sticky Vicky) - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "victoria-bartlett": {
    first: "Victoria",
    story:
      "Victoria Bartlett, known on the club scene as Sticky Vicky, a stylist from the Tunnel years. Zaldy says she and Joshua Jordan were the ones who told him he should model, pushed him towards French Glamour and told Steven Klein he had to meet him.",
    timeline: [
      ["1990s", "Sticky Vicky on the club kid scene"],
      ["1990s", "With Joshua Jordan, gets Zaldy into modelling and to Steven Klein"],
    ],
    liftedUp: [],
    rooms: ["The Tunnel"],
    said: [
      { episode: "s04e04", who: "James St. James", time: "00:37:29", context: "How Zaldy started modelling", quote: "Vicky Victoria Bartlett, who was Sticky Vicky back in the day. Yes. And they were the ones who got you towards French Glamour." },
      { episode: "s04e04", who: "Zaldy", time: "00:38:12", context: "Becoming a model", quote: "They again, you know, were like, oh, you should be a model." },
    ],
  },
  // Charles Busch - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Charles Louis Busch" (read 22 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "charles-busch": {
    first: "Charles",
    story:
      "The New York actor and playwright who writes camp plays and stars in them, usually in drag. In his first week in New York, James St. James saw Charles in Theodora, She-Bitch of Byzantium at the Limbo Lounge. His Vampire Lesbians of Sodom ran for five years off-Broadway, and The Tale of the Allergist's Wife was a Broadway hit.",
    timeline: [
      ["1954", "Born in New York City on 23 August"],
      ["1984", "Theodora, She-Bitch of Byzantium at the Limbo Lounge"],
      ["1985", "Vampire Lesbians of Sodom opens off-Broadway"],
      ["1987", "Psycho Beach Party"],
      ["2000", "The Tale of the Allergist's Wife on Broadway"],
      ["2003", "Die Mommie Die!"],
    ],
    liftedUp: [],
    rooms: ["Limbo Lounge"],
    said: [
      { episode: "s04e10", who: "James St. James", time: "00:48:40", context: "James's first week in New York", quote: "My first week I saw Theodora, She-Bitch of Byzantium, Charles Busch was at Limbo. And then John Sex was at Limbo too." },
    ],
  },
  // David DePino - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "david-depino": {
    first: "David",
    story:
      "The New York DJ from the Paradise Garage years. Screamin' Rachael Cain remembers him spinning there alongside Larry Levan when Chicago house first came to New York, Luis Camacho remembers him at Tracks, and James St. James names him with Frankie Knuckles, Larry Levan and David Morales.",
    timeline: [
      ["1980s", "DJs at the Paradise Garage era with Larry Levan"],
      ["1980s", "DJs at Tracks"],
    ],
    liftedUp: [],
    rooms: ["Paradise Garage", "Tracks"],
    said: [
      { episode: "s03e08", who: "James St. James", time: "00:53:35", context: "DJs before the celebrity DJ", quote: "You had Larry Levan, you had Dave DePino and Dave Morales." },
    ],
  },
  // Alice Cooper - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Alice Cooper" (read 22 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "alice-cooper": {
    first: "Alice",
    story:
      "Vincent Furnier from Detroit, the singer known as Alice Cooper and the godfather of shock rock, with stage shows full of props and illusions. Bebe Buell saw rock and theatre come together in his shows and remembers him insisting that Iggy Pop get his cut stitched up after a show.",
    timeline: [
      ["1948", "Born in Detroit on 4 February"],
      ["1971", "Love It to Death"],
      ["1972", "School's Out"],
      ["1975", "Welcome to My Nightmare"],
      ["2011", "The Alice Cooper band enter the Rock and Roll Hall of Fame"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e03", who: "Bebe Buell", time: "00:32:39", context: "Iggy cut on stage", quote: "It was Nite Bob and Alice Cooper that sort of insisted that he go get stitched up. And he did." },
    ],
  },
  // Barry Manilow - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Barry Manilow" (read 22 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "barry-manilow": {
    first: "Barry",
    story:
      "The Brooklyn-born singer and songwriter of Mandy and I Write the Songs. Before the hits he was Bette Midler's piano player at the Continental Baths. Man Parrish wandered in one night as a teenager and saw Bette and her then-unknown pianist, and Susan Seidelman knew someone who saw them there too.",
    timeline: [
      ["1943", "Born in New York City on 17 June"],
      ["Early 1970s", "Bette Midler's piano player at the Continental Baths"],
      ["1974", "Mandy"],
      ["1975", "I Write the Songs"],
    ],
    liftedUp: [],
    rooms: ["Continental Baths"],
    said: [
      { episode: "s03e04", who: "James St. James", time: "00:08:10", context: "Man Parrish's night at the Baths", quote: "She introduces herself as Bette Midler and her unknown piano player, Barry Manilow." },
      { episode: "s02e01", who: "Fenton Bailey", time: "00:07:31", context: "Who started at the Continental Baths", quote: "And Barry Manilow and everybody got their start." },
    ],
  },
  // Fab 5 Freddy - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Fred Brathwaite" (read 22 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "fab-5-freddy": {
    first: "Freddy",
    story:
      "Fred Brathwaite from Brooklyn, the graffiti artist, filmmaker and hip-hop pioneer known as Fab 5 Freddy. He was the bridge between the uptown rap scene and downtown art, came out of Club 57, and was at the Mudd Club when it started playing early hip-hop. Debbie Harry put his name in Blondie's Rapture.",
    timeline: [
      ["1959", "Born in New York City on 31 August"],
      ["1970s", "Paints trains with the Fabulous 5 graffiti crew"],
      ["1981", "Named in Blondie's Rapture"],
      ["1983", "Makes and acts in Wild Style"],
      ["1988", "First host of Yo! MTV Raps"],
    ],
    liftedUp: [],
    rooms: ["Club 57", "Mudd Club"],
    said: [
      { episode: "s01e10", who: "James St. James", time: "00:27:56", context: "Who came out of Club 57", quote: "KDK, John Sex, um, you know, Fab Five Freddy, Basquiat." },
      { episode: "s02e11", who: "Richard Boch", time: "01:04:02", context: "Hip-hop at the Mudd Club", quote: "And the Mudd Club also pioneered a lot of the early hip-hop stuff and rap stuff." },
    ],
  },
  // Jeremy Scott - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Jeremy Scott" (read 22 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "jeremy-scott": {
    first: "Jeremy",
    story:
      "The fashion designer from Kansas City, Missouri, who started his own label in Paris in 1997 and ran Moschino for ten years. Jenny Talia met him when he was a student at Pratt and walked in his shows. For his line's 20th anniversary he wrote that she was his first muse. Michael Schmidt has made pieces with him for the Met Gala.",
    timeline: [
      ["1975", "Born in Kansas City, Missouri, on 8 August"],
      ["1990s", "Meets Jenny Talia at Pratt, where she walks in his shows"],
      ["1997", "Launches his label in Paris"],
      ["2013", "Creative director of Moschino, until 2023"],
    ],
    liftedUp: [],
    rooms: ["Pratt Institute"],
    said: [
      { episode: "s02e07", who: "Jenny Talia", time: "00:28:57", context: "Meeting at Pratt", quote: "We met when he was at Pratt. And I guess I might have been 19 or 20." },
      { episode: "s02e07", who: "Jenny Talia", time: "00:29:29", context: "His first muse", quote: "He did write this kind of homage to our friendship, and that I was his first muse." },
    ],
  },
  // John Kelly - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "John Kelly" (read 22 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "john-kelly": {
    first: "John",
    story:
      "The performance artist, singer and visual artist who started out in the East Village clubs of the 1980s: the Mudd Club, the Limbo Lounge, the Pyramid and Club 57. Fenton Bailey remembers every Pyramid show, and John Kelly's among them. His work has won Bessie and Obie awards and played at Lincoln Center and BAM.",
    timeline: [
      ["1959", "Born"],
      ["1980s", "Performs at the Pyramid, the Mudd Club, the Limbo Lounge and Club 57"],
      ["1980s", "Meets Trey Speegle's bag of Vogue make-up in the Pyramid dressing room"],
      ["2000s", "Wins Bessie and Obie awards"],
    ],
    liftedUp: [],
    rooms: ["Pyramid Club", "Club 57"],
    said: [
      { episode: "s02e09", who: "Fenton Bailey", time: "00:16:28", context: "The Pyramid's performers", quote: "Dean Johnson, Ethyl Eichelberger, John Kelly, Sister Dimension, Happy Face. So many of those people just, I remember every single show." },
    ],
  },
  // Lady Fag - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "lady-fag": {
    first: "Lady Fag",
    story:
      "The New York party promoter Lady Fag, who keeps the club tradition going with nights at Le Bain and in Brooklyn. Connie Fleming works with her at the Standard's Le Bain, Fenton Bailey says her parties keep nightlife alive, and Domonique Echeverria calls her and Susanne Bartsch mothers of the scene who helped raise money for her.",
    timeline: [
      ["2010s", "Works with Connie Fleming at Le Bain"],
      ["2010s", "Throws parties in Williamsburg and Bushwick"],
    ],
    liftedUp: [],
    rooms: ["Le Bain"],
    said: [
      { episode: "s03e07", who: "Domonique Echeverria", time: "00:26:22", context: "Raising money for Domonique", quote: "Lady Fag helped a lot, Susanne Bartsch helped a lot. They are mothers of the scene." },
      { episode: "s06e06", who: "Fenton Bailey", time: "01:01:01", context: "Nightlife today", quote: "You've got Ladyfag doing her things and all that, which is fantastic because it keeps the tradition alive." },
    ],
  },
  // Nicki Minaj - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Onika Tanya Maraj-Petty" (read 22 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "nicki-minaj": {
    first: "Nicki",
    story:
      "Onika Maraj, the Trinidad-born rapper known as Nicki Minaj, often called the Queen of Rap. Mickey Boardman says her Break the Internet shoot for Paper lasted 24 hours, with three characters in every setup, and calls her a genius. Tish & Snooky list her among Manic Panic's famous customers.",
    timeline: [
      ["1982", "Born in Port of Spain, Trinidad and Tobago, on 8 December"],
      ["2010", "Pink Friday"],
      ["2010s", "Her Break the Internet shoot for Paper takes 24 hours"],
    ],
    liftedUp: [],
    rooms: ["Paper", "Manic Panic"],
    said: [
      { episode: "s04e02", who: "Mickey Boardman", time: "00:50:51", context: "The Paper shoot", quote: "She's a total genius in many ways, but she's intense." },
    ],
  },
  // Yoko Ono - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Yoko Ono" (read 22 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "yoko-ono": {
    first: "Yoko",
    story:
      "The Tokyo-born artist, musician and peace activist, part of Fluxus in the 1960s and married to John Lennon. She spoke at Andy Warhol's memorial in 1987. Brad Gooch says Keith Haring made his last big work, the Last Judgment triptych that now hangs in a New York cathedral, in her house.",
    timeline: [
      ["1933", "Born in Tokyo on 18 February"],
      ["1964", "Cut Piece"],
      ["1969", "Marries John Lennon"],
      ["1980", "Double Fantasy, with John"],
      ["1987", "Speaks at Andy Warhol's memorial"],
      ["1990", "Keith Haring makes his last big work in her house"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s05e05", who: "Brad Gooch", time: "01:10:49", context: "Keith Haring's last work", quote: "In Yoko Ono's house, he does his last major work, which is this triptych of the Last Judgment that you can see at the Cathedral St. John the Divine." },
    ],
  },
  // Belinda Carlisle - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Belinda Jo Carlisle" (read 22 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "belinda-carlisle": {
    first: "Belinda",
    story:
      "The Los Angeles singer who fronted the Go-Go's and then had solo hits like Heaven Is a Place on Earth. Richard Boch was no fan when the Go-Go's played the Mudd Club, but two years later he shared a cab with Belinda from the Peppermint Lounge, and these days he follows her on Instagram. Jodie Harsh saw her at G-A-Y in London.",
    timeline: [
      ["1958", "Born in Los Angeles on 17 August"],
      ["1978", "The Go-Go's start"],
      ["1981", "Beauty and the Beat"],
      ["1987", "Heaven Is a Place on Earth"],
      ["2000s", "Sings at G-A-Y on a Saturday night"],
    ],
    liftedUp: [],
    rooms: ["Mudd Club", "Peppermint Lounge"],
    said: [
      { episode: "s02e11", who: "Richard Boch", time: "00:27:36", context: "The Go-Go's at the Mudd Club", quote: "I've softened to the Go-Go's over the years and I actually follow Belinda on Instagram and I get a kick out of her Instagram." },
    ],
  },
  // Brandon Voss - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "brandon-voss": {
    first: "Brandon",
    story:
      "The New York party promoter who books the Drag Race queens and runs club nights all over the world. James St. James and Fenton Bailey suggest him for Daphne Guinness's live shows, and Kevin Aviance says Brandon's team works with him without trying to make him one of the girls.",
    timeline: [
      ["2010s", "Runs club nights around the world with the Drag Race queens"],
      ["2020s", "Works with Kevin Aviance"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e01", who: "Fenton Bailey", time: "00:03:56", context: "A promoter for Daphne's shows", quote: "He does clubs all over the world and he does all the Drag Race girls." },
      { episode: "s03e03", who: "Kevin Aviance", time: "00:46:53", context: "Working with Brandon", quote: "It's perfect, you know. They're not trying to make me another, you know, they're not trying to make me one of the girls." },
    ],
  },
  // Candace Bushnell - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Candace Bushnell" (read 22 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "candace-bushnell": {
    first: "Candace",
    story:
      "The writer whose column in The New York Observer became the book Sex and the City, and then the HBO series and films. Susan Seidelman had read her pieces before directing the show's first episode, and Michael Musto calls Cookie Mueller a downtown Candace Bushnell.",
    timeline: [
      ["1958", "Born in Glastonbury, Connecticut, on 1 December"],
      ["1994", "Starts the Sex and the City column in The New York Observer"],
      ["1996", "Sex and the City, the book"],
      ["1998", "The HBO series starts, with Susan Seidelman directing the first episode"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e09", who: "Susan Seidelman", time: "01:02:37", context: "Before the series", quote: "I kind of had heard of Candace Bushnell because of the articles that she was writing." },
      { episode: "s01e02", who: "Michael Musto", time: "00:42:19", context: "Cookie Mueller", quote: "I adored Cookie Mueller, who was another sort of diarist. She was like a downtown Candace Bushnell." },
    ],
  },
  // Catherine Guinness - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Catherine Ingrid Guinness" (read 22 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "catherine-guinness": {
    first: "Catherine",
    story:
      "The English writer and socialite who worked for Andy Warhol at the Factory as an editor of Interview. She is Daphne Guinness's half-sister and a granddaughter of Diana Mitford. When Daphne came to New York she lived with Catherine and, as she puts it, inherited her friends, Fred Hughes and Andy Warhol among them.",
    timeline: [
      ["1952", "Born on 1 June"],
      ["1970s", "Works at the Factory as an editor of Interview"],
      ["1970s", "Goes to New Jersey with Fran Lebowitz to get Interview printed"],
      ["1980s", "Daphne Guinness lives with her in New York"],
    ],
    liftedUp: [],
    rooms: ["Interview Magazine", "The Factory"],
    said: [
      { episode: "s04e01", who: "Daphne Guinness", time: "00:30:38", context: "Moving to New York", quote: "What I did was I inherited Catherine's friends, sort of people like Fred Hughes and Andy Warhol." },
      { episode: "s04e01", who: "Daphne Guinness", time: "00:30:46", context: "Getting Interview printed", quote: "She was the person that went out to print Interview with Fran Lebowitz." },
    ],
  },
  // Dany Johnson - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "dany-johnson": {
    first: "Dany",
    story:
      "The New York DJ who started Channel 69, the Wednesday night party at the Pyramid, with Linda Simpson in 1990, when the club had gone quiet. April Palmieri says Dany also put Wendy Wild's own life story online as a blog that is still out there.",
    timeline: [
      ["1990", "Starts Channel 69 on Wednesdays at the Pyramid with Linda Simpson"],
      ["1990s", "Puts Wendy Wild's life story online"],
    ],
    liftedUp: [],
    rooms: ["Pyramid Club", "Channel 69"],
    said: [
      { episode: "s02e09", who: "Linda Simpson", time: "00:24:18", context: "Starting Channel 69", quote: "Me and a DJ named Dany Johnson decided, went in and said, oh, we'll do a Wednesday night party." },
      { episode: "s05e08", who: "April Palmieri", time: "00:12:09", context: "Wendy Wild's story", quote: "Wendy wrote her biography ... and then Dany put it together like it was a blog post and it's really cool and it's still out there." },
    ],
  },
  // Dita Von Teese - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Heather Renée Sweet" (read 22 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "dita-von-teese": {
    first: "Dita",
    story:
      "The Michigan-born burlesque star known as Dita Von Teese and the Queen of Burlesque. Michael Schmidt made her a 3D-printed gown when 3D printing was new, and says Albert Sanchez's photographs of Dita in it made the technology look sexy.",
    timeline: [
      ["1972", "Born in Rochester, Michigan, on 28 September"],
      ["1990s", "Starts performing burlesque"],
      ["2010s", "Wears Michael Schmidt's 3D-printed gown"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e06", who: "Michael Schmidt", time: "01:00:25", context: "The 3D-printed dress", quote: "I want to make this technology sexy, you know. So Dita by this point was a good friend of mine." },
      { episode: "s02e06", who: "Michael Schmidt", time: "01:01:53", context: "The photographs", quote: "Quite a sensation, largely because of the photographs that Albert Sanchez took of the dress, of Dita in the dress." },
    ],
  },
  // Elton John - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Sir Elton Hercules John" (read 22 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "elton-john": {
    first: "Elton",
    story:
      "Sir Elton John, the English singer, pianist and songwriter, one of the best-selling artists of all time. He closed Glastonbury in 2023, the night Miss Guy played just before him with Blondie, and he was one of Miss Guy's childhood favourites.",
    timeline: [
      ["1947", "Born Reginald Dwight in Pinner, England, on 25 March"],
      ["1970", "Your Song"],
      ["1973", "Goodbye Yellow Brick Road"],
      ["1995", "Oscar for The Lion King's Can You Feel the Love Tonight"],
      ["2023", "Headlines Glastonbury, with Blondie and Miss Guy on before him"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s03e10", who: "Miss Guy", time: "00:02:32", context: "Glastonbury with Blondie", quote: "Glastonbury was um pretty amazing. And she went on, you know, right before Elton John." },
    ],
  },
  // Jean-Paul Goude - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Jean-Paul Goude" (read 22 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "jean-paul-goude": {
    first: "Jean-Paul",
    story:
      "The French graphic designer, photographer and art director who made the famous pictures of Grace Jones and was art director of Esquire in New York in the 1970s. His champagne picture was the starting point for Paper's Break the Internet cover with Kim Kardashian, Mickey Boardman says.",
    timeline: [
      ["1938", "Born in Montreuil, France, on 8 December"],
      ["1970s", "Art director at Esquire in New York"],
      ["1985", "Island Life, his Grace Jones cover"],
      ["1989", "Stages the Bicentennial parade in Paris"],
      ["2014", "Shoots Kim Kardashian for Paper's Break the Internet issue"],
    ],
    liftedUp: [],
    rooms: ["Paper"],
    said: [
      { episode: "s04e02", who: "James St. James", time: "00:44:19", context: "Break the Internet", quote: "Tell us how it happened with Kim Kardashian. She had been doing the Jean-Paul Goude Grace Jones image." },
    ],
  },
  // Kestutis Nakas - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "kestutis-nakas": {
    first: "Kestutis",
    story:
      "The theatre maker Ann Magnuson met at CBGB or Max's when he was a young NYU theatre student. A few years later she acted in his Titus Andronicus at the Pyramid. He is one of the authors of the new book on the Pyramid Club, and April Palmieri names him among its makers.",
    timeline: [
      ["1970s", "Meets Ann Magnuson as an NYU theatre student"],
      ["1980s", "Stages Titus Andronicus at the Pyramid, with Ann in the cast"],
      ["2020s", "Co-writes the book on the Pyramid Club"],
    ],
    liftedUp: [],
    rooms: ["Pyramid Club", "CBGB", "Max's Kansas City"],
    said: [
      { episode: "s04e10", who: "Ann Magnuson", time: "00:23:16", context: "Meeting Kestutis", quote: "He was a young theater student at NYU. So he and I immediately hit it off, and I ended up being in his production of Titus Andronicus at the Pyramid." },
    ],
  },
  // Raven O - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "raven-o": {
    first: "Raven",
    story:
      "The New York performer who was in the first line-up at Bar d'O with Joey Arias and Edwige, and one of the Boy Bar beauties James St. James remembers.",
    timeline: [
      ["1980s", "One of the Boy Bar beauties"],
      ["1990s", "In the original Bar d'O line-up with Joey Arias and Edwige"],
    ],
    liftedUp: [],
    rooms: ["Bar d'O", "Boy Bar"],
    said: [
      { episode: "s01e10", who: "Joey Arias", time: "00:49:45", context: "The first Bar d'O shows", quote: "The original was like Edwige, Raven, and myself." },
      { episode: "s02e05", who: "James St. James", time: "00:15:21", context: "Boy Bar beauties", quote: "There was Cody. There was Princess Diandra. There was Pau de Soie. There was Jasmine Allspice ... Raven O." },
    ],
  },
  // TS Madison - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Madison Hinton" (read 22 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "ts-madison": {
    first: "Madison",
    story:
      "Ts Madison from Miami, the entertainer and actress who was the first Black trans woman to star in and produce her own reality show. She acted in Zola and Bros, judges RuPaul's Drag Race, and is heard on Beyoncé's Renaissance. James St. James wants Connie Fleming on her show, and Kevin Aviance says Beyoncé really gets her.",
    timeline: [
      ["2010s", "The Ts Madison Experience"],
      ["2021", "Zola"],
      ["2022", "Heard on Beyoncé's Renaissance, with Kevin Aviance and Big Freedia"],
      ["2023", "A judge on RuPaul's Drag Race"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e05", who: "James St. James", time: "00:38:25", context: "Connie and Ts Madison", quote: "You need to be on her show. I'm going to hook you guys up ... She was also a tipping point." },
      { episode: "s03e03", who: "Kevin Aviance", time: "00:45:12", context: "Beyoncé's Renaissance", quote: "She really appreciates T.S. Madison, Big Freedia, she really, she got it. She gets the black queer scene." },
    ],
  },
  // Alaska Thunderfuck - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Justin Andrew Honard" (read 22 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "alaska-thunderfuck": {
    first: "Alaska",
    story:
      "The drag queen and singer from Erie, Pennsylvania, runner-up on season five of RuPaul's Drag Race and winner of All Stars 2. Richie Rich says she was a key link when the 'hi, hi' greeting he started with Brooke and Theron spread through Drag Race.",
    timeline: [
      ["1985", "Born in Erie, Pennsylvania, on 6 March"],
      ["2013", "Runner-up on season five of RuPaul's Drag Race"],
      ["2016", "Wins All Stars 2"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e08", who: "Richie Rich", time: "00:04:08", context: "Where 'hi, hi' came from", quote: "There was a key link with Alaska when Alaska was on Drag Race." },
      { episode: "s04e08", who: "James St. James", time: "00:28:35", context: "Hi, hi", quote: "And then you brought it to Ru and Michelle and all the queens and Alaska." },
    ],
  },
  // Alec Mapa - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Alec Mapa" (read 22 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "alec-mapa": {
    first: "Alec",
    story:
      "The San Francisco-born actor and comedian, who got his break replacing B. D. Wong in M. Butterfly on Broadway and later played Suzuki St. Pierre on Ugly Betty. Lisa Edelstein knew him from the NYU dorms and remembers him as an amazing performer.",
    timeline: [
      ["1965", "Born in San Francisco on 10 July"],
      ["1980s", "Lisa Edelstein's dorm friend at NYU"],
      ["1980s", "Song Liling in M. Butterfly on Broadway"],
      ["2006", "Suzuki St. Pierre on Ugly Betty"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s01e03", who: "Lisa Edelstein", time: "00:14:50", context: "NYU friends", quote: "I remember Alec because Alec was an amazing performer." },
    ],
  },
  // Brian Thomson - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Brian Thomson" (read 22 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "brian-thomson": {
    first: "Brian",
    story:
      "The Australian set designer who worked with director Jim Sharman for decades. Nell Campbell says his budget for the first Rocky Horror Show was £500, and that had to cover the lights, the stage and the seats. With Richard Hartley he also wrote Do the Swim, the song Nell Campbell put out on A&M.",
    timeline: [
      ["1946", "Born in Australia"],
      ["1973", "Designs The Rocky Horror Show on a £500 budget"],
      ["1975", "Designs The Rocky Horror Picture Show"],
      ["1970s", "Writes Do the Swim for Nell Campbell, with Richard Hartley"],
      ["1996", "Tony Award for The King and I on Broadway"],
    ],
    liftedUp: [],
    rooms: ["London"],
    said: [
      { episode: "s05e01", who: "Nell Campbell", time: "00:10:28", context: "Rocky Horror's budget", quote: "Brian Thomson, the brilliant set designer ... His budget was £500 and that £500 had to cover the lighting, the stage, the seating." },
    ],
  },
  // Delta Work - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Gabriel A. Villarreal" (read 22 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "delta-work": {
    first: "Delta",
    story:
      "The Los Angeles drag performer and hairstylist who was on season three of RuPaul's Drag Race and later won an Emmy for RuPaul's hair. Raja met her at a RuPaul look-alike contest at Ripples in Long Beach, back when Delta did Natalie Merchant drag. The two later hosted a podcast together.",
    timeline: [
      ["1976", "Born in Los Angeles County on 23 January"],
      ["1990s", "Meets Raja at a RuPaul contest at Ripples"],
      ["2011", "Season three of RuPaul's Drag Race"],
      ["2018", "Emmy for her work as RuPaul's hairstylist"],
    ],
    liftedUp: [],
    rooms: ["Ripples"],
    said: [
      { episode: "s06e04", who: "Raja", time: "00:50:14", context: "Meeting Delta", quote: "I met Delta actually at a RuPaul contest." },
    ],
  },
  // Gerard Malanga - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Gerard Joseph Malanga" (read 22 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "gerard-malanga": {
    first: "Gerard",
    story:
      "The poet, photographer and filmmaker who worked with Andy Warhol at the Factory from 1963 to 1970, called Warhol's most important associate. Dustin Pittman, who had just spoken to him the day of his episode, says Gerard did most of the silkscreens and passed on Factory stories about Viva.",
    timeline: [
      ["1943", "Born in New York City on 20 March"],
      ["1963", "Starts at the Factory as Warhol's silkscreen assistant"],
      ["1966", "Dances with the Velvet Underground in the Exploding Plastic Inevitable"],
      ["1969", "Helps start Interview"],
    ],
    liftedUp: [],
    rooms: ["The Factory", "Interview Magazine"],
    said: [
      { episode: "s04e05", who: "Dustin Pittman", time: "00:41:07", context: "A Factory story", quote: "Gerard did tell me a story about Viva, because, you know, Viva did a lot of films with Andy, and Andy would never pay them." },
    ],
  },
  // Harvey Fierstein - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Harvey Forbes Fierstein" (read 22 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "harvey-fierstein": {
    first: "Harvey",
    story:
      "The New York actor and playwright with the famous gravelly voice, who won Tonys for his Torch Song plays, for La Cage aux Folles and for Hairspray. His first stage role was in Andy Warhol's Pork, where, Jayne County says, he played the Jackie Curtis character.",
    timeline: [
      ["1952", "Born in New York City on 6 June"],
      ["1971", "First role, in Andy Warhol's Pork at La MaMa"],
      ["1983", "Two Tonys for his Torch Song plays"],
      ["1984", "Tony for the book of La Cage aux Folles"],
      ["2003", "Tony for Edna Turnblad in Hairspray"],
    ],
    liftedUp: [],
    rooms: ["La MaMa"],
    said: [
      { episode: "s02e02", who: "Jayne County", time: "00:27:19", context: "The cast of Pork", quote: "Harvey Fierstein played a Jackie Curtis character." },
    ],
  },
  // Holland Taylor - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Holland Taylor" (read 22 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "holland-taylor": {
    first: "Holland",
    story:
      "The American actress who won an Emmy for The Practice and played Evelyn Harper on Two and a Half Men. William Norwich calls her his best friend and 'the sister of my invention', and it was through Holland that he met Liz Smith.",
    timeline: [
      ["1943", "Born in Pennsylvania on 14 January"],
      ["1980s", "Introduces William Norwich to Liz Smith"],
      ["1999", "Emmy for The Practice"],
      ["2003", "Two and a Half Men"],
      ["2013", "Writes and stars in Ann on Broadway"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s06e08", who: "William Norwich", time: "00:11:49", context: "Meeting Liz Smith", quote: "Liz Smith, who I had met through my friend, the actress Holland Taylor ... I call her the sister of my invention." },
    ],
  },
  // Joan Collins - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Dame Joan Henrietta Collins" (read 23 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "joan-collins": {
    first: "Joan",
    story:
      "Dame Joan Collins, the London-born actress best known as Alexis Carrington in Dynasty. When Nikki Haskell was a Beverly Hills teenager in the early 1960s, Joan and Bob Hope judged the twist contest Nikki won, and she has been one of Nikki's closest friends ever since.",
    timeline: [
      ["1933", "Born in London on 23 May"],
      ["Early 1960s", "Judges the twist contest Nikki Haskell wins, with Bob Hope"],
      ["1981", "Joins Dynasty as Alexis Carrington"],
      ["1983", "Golden Globe for Dynasty"],
      ["2015", "Made a Dame"],
    ],
    liftedUp: [],
    rooms: ["Beverly Hills"],
    said: [
      { episode: "s02e04", who: "James St. James", time: "00:01:39", context: "Nikki's twist contest", quote: "When you were in high school, you were in a competition that was judged by Bob Hope and Joan Collins, and that you won." },
      { episode: "s02e04", who: "James St. James", time: "00:41:36", context: "Nikki's circle", quote: "So many of the people who have been by your side through thick and thin, forever and ever and ever. You think of Joan Collins." },
    ],
  },
  // Justin Strauss - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "justin-strauss": {
    first: "Justin",
    story:
      "The New York DJ who started at the Mudd Club in 1979, before Anita Sarko and Johnny Dynell. Richard Boch says the Ritz poached him to be its DJ when it opened in May 1980.",
    timeline: [
      ["1979", "Starts DJing at the Mudd Club"],
      ["1980", "Leaves to be the DJ at the Ritz when it opens in May"],
    ],
    liftedUp: [],
    rooms: ["Mudd Club", "Ritz"],
    said: [
      { episode: "s02e11", who: "Richard Boch", time: "00:37:48", context: "The Mudd Club DJs", quote: "We also had another DJ who started earlier than that in '79, a guy named Justin Strauss." },
      { episode: "s02e11", who: "Richard Boch", time: "00:38:08", context: "Off to the Ritz", quote: "Who went on to be the DJ of record at the Ritz when the Ritz opened." },
    ],
  },
  // Kate Harwood - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "kate-harwood": {
    first: "Kate",
    story:
      "One of New York's great door girls. Lincoln Palsgrove IV puts her in his top five: she did the door at the Pyramid, the Copacabana, Susanne Bartsch's parties and the club under Indochine, and she had no fear dressing down a group of eight guys. James St. James remembers a tough door to get past.",
    timeline: [
      ["1980s", "Works the door at the Pyramid"],
      ["1990s", "Does the door at the Copacabana and at Susanne Bartsch's parties"],
      ["1990s", "Works the door at the club under Indochine"],
    ],
    liftedUp: [],
    rooms: ["Pyramid Club", "Copacabana"],
    said: [
      { episode: "s06e06", who: "Lincoln Palsgrove IV", time: "00:03:55", context: "The great door girls", quote: "Kate was great. I mean, Kate did like Pyramid. She did Copacabana. She did like Susanne's parties for a while." },
      { episode: "s06e06", who: "James St. James", time: "00:04:10", context: "Kate on the door", quote: "You talk about a fierce door bitch. The look was there. The attitude was there." },
    ],
  },
  // Kim Jones - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Kim Niklas Jones" (read 23 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "kim-jones": {
    first: "Kim",
    story:
      "The London fashion designer who went on to run menswear at Louis Vuitton and then Dior Men. In the early 2000s he was one of the designers out at Nag Nag Nag with Jodie Harsh every Wednesday, dressing her up and lending her vintage Westwood.",
    timeline: [
      ["1973", "Born in London on 11 September"],
      ["2002", "Graduates from Central Saint Martins"],
      ["2000s", "Out at Nag Nag Nag every Wednesday with Jodie Harsh"],
      ["2011", "Menswear at Louis Vuitton"],
      ["2018", "Artistic director of Dior Men"],
    ],
    liftedUp: [],
    rooms: ["Nag Nag Nag", "London"],
    said: [
      { episode: "s05e02", who: "Jodie Harsh", time: "00:17:24", context: "Wednesdays at Nag Nag Nag", quote: "He was just going out to Nag Nag Nag with us every every Wednesday ... and they were dressing me up and, you know, Kim would lend me some vintage Westwood." },
    ],
  },
  // Linda Evans - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Linda Evans" (read 23 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "linda-evans": {
    first: "Linda",
    story:
      "The actress who played Krystle Carrington in Dynasty and Audra Barkley in The Big Valley. James St. James remembers turning round on the dance floor at a party and seeing her with the same blow-dried blonde haircut and the same Fabrice beaded dress as him.",
    timeline: [
      ["1942", "Born in Hartford, Connecticut, on 18 November"],
      ["1965", "The Big Valley, until 1969"],
      ["1981", "Krystle Carrington in Dynasty, until 1989"],
      ["1980s", "Wears the same Fabrice dress as James St. James at a party"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s03e06", who: "James St. James", time: "00:30:22", context: "The same dress", quote: "I turned around and I saw Linda Evans, Krystle Carrington from Dynasty. And we had the same haircut and we were both wearing Fabrice beaded dresses." },
      { episode: "s03e06", who: "Eric Goode", time: "00:30:57", context: "Remembering James's look", quote: "I do remember your blonde hair reminiscent of Linda Evans blow-dried blonde hair." },
    ],
  },
  // Marshall Jefferson - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Marshall Julius Jefferson" (read 23 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "marshall-jefferson": {
    first: "Marshall",
    story:
      "The Chicago house music pioneer behind Move Your Body, the house music anthem. Screamin' Rachael Cain worked with him, and they once performed together at The World on the night Prince came to watch.",
    timeline: [
      ["1959", "Born in Chicago on 19 September"],
      ["1986", "Move Your Body"],
      ["1980s", "Performs with Screamin' Rachael Cain at The World"],
    ],
    liftedUp: [],
    rooms: ["The World", "Chicago"],
    said: [
      { episode: "s05e09", who: "Screamin' Rachael Cain", time: "00:21:38", context: "A night at The World", quote: "One time Marshall Jefferson performed there with me and Prince came to the World." },
    ],
  },
  // Paul Bricker - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "paul-bricker": {
    first: "Paul",
    story:
      "Brian Belovitch's best friend from Rhode Island. When Paul finished beauty school he decided they would go to New York and become famous, and Brian went along. Paul was a designer too: he made Tish the Saint Laurent fantasy look with big puffy sleeves, and his picture hangs over Brian's shoulder in the episode.",
    timeline: [
      ["1970s", "Finishes beauty school in Rhode Island"],
      ["1970s", "Moves to New York with Brian Belovitch"],
      ["1980s", "Makes Tish a Saint Laurent fantasy look"],
    ],
    liftedUp: [],
    rooms: ["Rhode Island"],
    said: [
      { episode: "s02e10", who: "Brian Belovitch", time: "00:15:47", context: "Leaving Rhode Island", quote: "My best friend at the time, Paul Bricker, you know, he finished beauty school and then he thought ... we're going to go to New York and we're gonna, you know, we're gonna become famous." },
      { episode: "s02e10", who: "Brian Belovitch", time: "00:34:42", context: "The Saint Laurent look", quote: "Paul had made me this amazing, he was also a designer and he made me this like Saint Laurent knockoff of the fantasy look." },
    ],
  },
  // Sean Lennon - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Sean Tarō Ono Lennon" (read 23 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "sean-lennon": {
    first: "Sean",
    story:
      "The musician son of John Lennon and Yoko Ono. Richie Rich remembers spotting him at the back of the line one night and helping him into the club, asking why a Lennon was waiting at the back.",
    timeline: [
      ["1975", "Born in New York City on 9 October"],
      ["1998", "First album, Into the Sun"],
      ["1990s", "Richie Rich gets him in from the back of the line"],
      ["2015", "The Claypool Lennon Delirium"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s04e08", who: "Richie Rich", time: "00:39:06", context: "At the back of the line", quote: "We helped Sean get into the club one night. He was in the back of the line." },
      { episode: "s04e08", who: "Richie Rich", time: "00:39:12", context: "Getting Sean in", quote: "I'm like, you're Lennon, why you in the back of the line?" },
    ],
  },
  // Steve Aoki - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Steven Hiroyuki Aoki" (read 23 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "steve-aoki": {
    first: "Steve",
    story:
      "The Miami-born DJ and producer who started the label Dim Mak and became one of the top-earning DJs in the world. Larry Tee says his song Licky, with Princess Superstar, went gold on Steve's first compilation, and James St. James names him in the era of the millionaire DJ.",
    timeline: [
      ["1977", "Born in Miami on 30 November"],
      ["1996", "Starts Dim Mak Records"],
      ["2000s", "Puts Larry Tee's Licky on his first compilation"],
      ["2012", "The top-grossing dance act on tour in North America"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s03e08", who: "Larry Tee", time: "00:54:34", context: "Licky", quote: "My own hits like Licky with Princess Superstar ... It went gold on the Steve Aoki collection, his first collection." },
    ],
  },
  // Susan Berman - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "susan-berman": {
    first: "Susan",
    story:
      "The actress who played Wren, the pushy downtown dreamer at the centre of Susan Seidelman's first film Smithereens. James St. James had watched a video of her saying the part let her be something other than the sex symbol, the mother or the ingenue. She went to Cannes with Susan when the film was picked for competition.",
    timeline: [
      ["1982", "Plays Wren in Smithereens"],
      ["1982", "Goes to Cannes with Susan Seidelman"],
    ],
    liftedUp: [],
    rooms: ["Cannes"],
    said: [
      { episode: "s04e09", who: "James St. James", time: "00:07:11", context: "Playing Wren", quote: "Susan Berman, who is the actress who plays the main character, Wren. And she's talking about this same thing, saying that, you know, you are either the sex symbol, you're the mother, or the ingenue." },
    ],
  },
  // Suz (Columbia Pictures Music) - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "suz": {
    first: "Suz",
    story:
      "The Brit at Columbia Pictures Music who looked after the Fabulous Pop Tarts when they got their publishing deal there. Screamin' Rachael Cain says Suz helped her a lot in her first New York days, and the hosts remember her leopard, her sunglasses and her nails.",
    timeline: [
      ["1980s", "At Columbia Pictures Music, looks after the Pop Tarts' publishing"],
      ["1980s", "Helps Screamin' Rachael Cain in her first New York days"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s05e09", who: "Screamin' Rachael Cain", time: "00:08:13", context: "Her first New York days", quote: "She was one of the people in the very beginning that helped me out a lot." },
    ],
  },
  // Todd Tomorrow (Lulu) - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "todd-tomorrow": {
    first: "Todd",
    story:
      "Todd Tomorrow, also known as Lulu, a Broadway costume designer whose shows include Miss Saigon. Kenneth Hash gives him the credit for the club kid looks Kenny was known for, the French fries dress and the slice of pizza, starting with a McDonald's bed sheet Todd found.",
    timeline: [
      ["1990s", "Makes Lil' Kenny's French fries dress and pizza slice"],
      ["1990s", "Broadway costumes, Miss Saigon among them"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s06e10", who: "Kenneth Hash", time: "00:07:24", context: "The French fries dress", quote: "I have to give credit to Lulu or Todd Tomorrow. Todd Tomorrow was fun." },
      { episode: "s06e10", who: "Kenneth Hash", time: "00:07:41", context: "Who Todd was", quote: "The costume designer on Broadway for Miss Saigon and a whole bunch of other things and amazing. And he found a McDonald's bed sheet." },
    ],
  },
  // Trevor Horn - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Trevor Charles Horn" (read 23 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "trevor-horn": {
    first: "Trevor",
    story:
      "The English record producer called the man who invented the eighties, from the Buggles to Frankie Goes to Hollywood. He produced Malcolm McLaren's Duck Rock. Nick Egan says Malcolm had no demo, so he handed Trevor a Honduran merengue 78 and said that was it, and Trevor went with it.",
    timeline: [
      ["1949", "Born in County Durham, England, on 15 July"],
      ["1979", "Video Killed the Radio Star with the Buggles"],
      ["1983", "Produces Duck Rock with Malcolm McLaren"],
      ["1983", "Starts ZTT Records, and Frankie Goes to Hollywood's Relax"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s05e04", who: "Nick Egan", time: "00:24:55", context: "Making Duck Rock", quote: "Trevor Horn asked him if he had a demo of stuff, and Malcolm didn't. Malcolm just gave him this Honduran merengue kind of 78 RPM piece of vinyl and said, That's the demo." },
    ],
  },
  // Victor Weaver - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "victor-weaver": {
    first: "Victor",
    story:
      "Fenton Bailey's and Trey Speegle's friend, who took over the magazine Straight to Hell from its founder Boyd McDonald. In the Pyramid years, when Bobby Bradley and Brian Butterick ran the club, Victor and Trey ran nights there together for almost a year.",
    timeline: [
      ["1980s", "Takes over Straight to Hell from Boyd McDonald"],
      ["1980s", "Runs nights at the Pyramid with Trey Speegle"],
    ],
    liftedUp: [],
    rooms: ["Pyramid Club"],
    said: [
      { episode: "s04e07", who: "Trey Speegle", time: "00:17:47", context: "Friends at the Pyramid", quote: "My friend, our friend actually, Fenton, was Victor Weaver, and he had taken over Straight to Hell magazine from Boyd McDonald." },
    ],
  },
  // Adam Ant - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Stuart Leslie Goddard" (read 23 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "adam-ant": {
    first: "Adam",
    story:
      "Stuart Goddard, the London singer known as Adam Ant, who led Adam and the Ants and then went solo, with ten UK top ten hits in four years. Jayne County knew him from the film Jubilee and toured with the Ants before they were famous, and James St. James sneaked downstairs as a boy to watch them on late-night TV.",
    timeline: [
      ["1954", "Born in London on 3 November"],
      ["1977", "Starts Adam and the Ants"],
      ["1978", "In Derek Jarman's Jubilee, with Jayne County"],
      ["1980", "Kings of the Wild Frontier"],
      ["1981", "Stand and Deliver, a UK No. 1"],
    ],
    liftedUp: [],
    rooms: ["London"],
    said: [
      { episode: "s03e10", who: "James St. James", time: "00:16:07", context: "Seeing the Ants on TV", quote: "I remember seeing Adam and the Ants when they were on the late late show ... there are these ant people and they do ant music." },
      { episode: "s02e02", who: "Jayne County", time: "00:50:56", context: "From Jubilee", quote: "I knew Adam from when I did Jubilee, the movie Jubilee." },
    ],
  },
  // Alan Rish - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "alan-rish": {
    first: "Alan",
    story:
      "A face of 1980s New York nights. He worked on Nikki Haskell's TV show with Cornelia Guest and the DuPont twins, he was at the party after Andy Warhol's memorial, and Dean Johnson's song about James St. James asks who that boy is with Alan Rish.",
    timeline: [
      ["1980s", "Works on The Nikki Haskell Show"],
      ["1980s", "Named in Dean Johnson's song about James St. James"],
      ["1987", "At the party after Andy Warhol's memorial"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s02e04", who: "James St. James", time: "00:55:22", context: "Nikki's show", quote: "So many of the people who worked on your show ... is Alan Rish, is the DuPont Twins, is Cornelia Guest." },
      { episode: "s01e02", who: "James St. James", time: "00:13:20", context: "Dean Johnson's song", quote: "Who is that boy with Alan Rish? Here comes Andy." },
    ],
  },
  // Brian Eno - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Brian Eno" (read 23 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "brian-eno": {
    first: "Brian",
    story:
      "The English musician, producer and artist known for ambient music, for Roxy Music and for producing Bowie, Talking Heads and U2. Richard Boch says Brian was Steve Mass's roommate when the Mudd Club opened. He produced the No New York record with DNA, the band Johnny Dynell had been in.",
    timeline: [
      ["1948", "Born in Suffolk, England, on 15 May"],
      ["1971", "Joins Roxy Music"],
      ["1978", "Produces No New York, with DNA"],
      ["1978", "Steve Mass's roommate when the Mudd Club opens"],
      ["1980", "Remain in Light, with Talking Heads"],
    ],
    liftedUp: [],
    rooms: ["Mudd Club"],
    said: [
      { episode: "s02e11", who: "Richard Boch", time: "00:56:17", context: "The Mudd Club crowd", quote: "You know, Robert Rauschenberg coming there. We had Brian Eno, Steve Mass's roommate at the time the Mudd Club opened." },
    ],
  },
  // Cindy Crawford - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Cynthia Ann Crawford" (read 23 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "cindy-crawford": {
    first: "Cindy",
    story:
      "The Illinois-born model, one of the great supermodels of the 1980s and 1990s, and the host of MTV's House of Style. Susanne Bartsch put her on the celebrity judging panel at the Love Ball, alongside Jean-Paul Gaultier and Iman.",
    timeline: [
      ["1966", "Born in DeKalb, Illinois, on 20 February"],
      ["1989", "A judge at Susanne Bartsch's Love Ball"],
      ["1989", "Starts hosting House of Style on MTV"],
      ["1990", "On the British Vogue cover of the five supermodels"],
    ],
    liftedUp: [],
    rooms: ["Love Ball"],
    said: [
      { episode: "s02e03", who: "Susanne Bartsch", time: "00:42:37", context: "The Love Ball judges", quote: "The panel of judges was all celebs, Cindy Crawford, Jean-Paul Gaultier, Iman, all these big people, celebs." },
    ],
  },
  // Danny Tenaglia - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Daniel Tenaglia" (read 23 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "danny-tenaglia": {
    first: "Danny",
    story:
      "The Brooklyn DJ and producer behind the Be Yourself parties. Connie Fleming was doing the door for Danny at Be Yourself, in the old Area space, when 9/11 happened. Lincoln Palsgrove IV remembers him coming up with Junior Vasquez, and Screamin' Rachael Cain remembers him DJing at the Building.",
    timeline: [
      ["1961", "Born in Brooklyn on 7 March"],
      ["1980s", "DJs at the Building"],
      ["2001", "Be Yourself in the old Area space, with Connie Fleming on the door"],
    ],
    liftedUp: [],
    rooms: ["The Building", "Area"],
    said: [
      { episode: "s02e05", who: "Connie Fleming", time: "00:55:37", context: "When 9/11 happened", quote: "I was doing a door for Danny Tenaglia at Be Yourself in the old Area space." },
      { episode: "s06e06", who: "Lincoln Palsgrove IV", time: "00:56:18", context: "The new DJs", quote: "You kind of had Junior Vasquez coming up, you had Danny Tenaglia coming up." },
    ],
  },
  // Jane Fonda - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Jane Seymour Fonda" (read 23 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "jane-fonda": {
    first: "Jane",
    story:
      "The actress and activist who won Oscars for Klute and Coming Home. Connie Fleming says the legend at Boy Bar was that Jane came to Paul McGregor's salon upstairs, before it was Boy Bar, to get her Klute haircut. Cherry Vanilla remembers her at Max's.",
    timeline: [
      ["1937", "Born in New York City on 21 December"],
      ["1968", "Barbarella"],
      ["1971", "Klute, and the haircut from Paul McGregor's salon"],
      ["1979", "Coming Home wins her a second Oscar"],
      ["2015", "Grace and Frankie"],
    ],
    liftedUp: [],
    rooms: ["Boy Bar", "Max's Kansas City"],
    said: [
      { episode: "s02e05", who: "Connie Fleming", time: "00:11:00", context: "Before Boy Bar", quote: "Paul McGregor had the salon upstairs. Which legend has it when Jane Fonda was doing Klute, she went there to go and get the Klute cut." },
    ],
  },
  // John Argento - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "john-argento": {
    first: "John",
    story:
      "A partner and investor in the second Danceteria, the one that was legal and lasted. Rudolf Piper says John gave him access to money he didn't have the first time. Dianne Brill remembers him buying the old missile shell they filled with Danceteria memorabilia and buried as a time capsule.",
    timeline: [
      ["1982", "Partner in the second Danceteria, on 21st Street"],
      ["1980s", "Buys the shell for the Danceteria time capsule"],
    ],
    liftedUp: [],
    rooms: ["Danceteria"],
    said: [
      { episode: "s01e07", who: "Rudolf Piper", time: "00:25:26", context: "The second Danceteria", quote: "It lasted much longer ... And also, I had an access to capital through John Argento." },
    ],
  },
  // Juliette Lewis - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Juliette Lake Lewis" (read 23 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "juliette-lewis": {
    first: "Juliette",
    story:
      "The Los Angeles actress and singer from Cape Fear and Natural Born Killers, who later fronted Juliette and the Licks. James St. James remembers her among the celebrities who came to Squeezebox, and Tish & Snooky list her among Manic Panic's famous customers.",
    timeline: [
      ["1973", "Born in Los Angeles on 21 June"],
      ["1991", "Cape Fear brings an Oscar nomination"],
      ["1994", "Natural Born Killers"],
      ["1990s", "Comes to Squeezebox"],
      ["2003", "Starts Juliette and the Licks"],
    ],
    liftedUp: [],
    rooms: ["Squeezebox", "Manic Panic"],
    said: [
      { episode: "s03e10", who: "James St. James", time: "00:40:25", context: "Squeezebox regulars", quote: "I always remember seeing John Waters. Drew Barrymore, Juliette Lewis." },
    ],
  },
  // Mistress Formika - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "mistress-formika": {
    first: "Mistress Formika",
    story:
      "The hostess of Squeezebox, the rock and roll drag night of the 1990s. Michael Schmidt did one of his rare drag numbers, as Heidi Hole, on her birthday, and James St. James counts her in the Squeezebox family that took Bebe Buell in.",
    timeline: [
      ["1990s", "Hosts Squeezebox"],
      ["1990s", "Michael Schmidt performs as Heidi Hole on her birthday"],
    ],
    liftedUp: [],
    rooms: ["Squeezebox"],
    said: [
      { episode: "s04e03", who: "James St. James", time: "01:08:27", context: "The Squeezebox family", quote: "Gorgeous Miss Guy and Michael Schmidt and everybody at Squeezebox ... Mistress Formika ... They're all just family for you." },
    ],
  },
  // Tama Janowitz - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Tama Janowitz" (read 23 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "tama-janowitz": {
    first: "Tama",
    story:
      "The novelist whose stories Slaves of New York (1986) made her one of the brat pack writers, and became a Merchant Ivory film. Like Dianne Brill and Sally Randall, she did David Letterman's show in the 1980s, and James St. James remembers Letterman's jokey way with her.",
    timeline: [
      ["1986", "Slaves of New York"],
      ["1980s", "On Late Night with David Letterman"],
      ["1989", "Slaves of New York, the film"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s01e01", who: "James St. James", time: "00:41:01", context: "On Letterman", quote: "Did the same thing with, I remember, with Tama and with Sandra Bernhard. He always had that sort of like jokey relationship with women." },
      { episode: "s06e07", who: "Sally Randall", time: "00:35:38", context: "Letterman calls", quote: "I got a call from the Letterman Show inviting me on. It was after Diane had done her stint with them. Because I remember there was Diane and Tama." },
    ],
  },
  // Bernadette Peters - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Bernadette Peters" (read 23 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "bernadette-peters": {
    first: "Bernadette",
    story:
      "The Broadway star of Sunday in the Park with George, Into the Woods and Annie Get Your Gun. James St. James loves the news footage of her running into Thierry Mugler at the Love Ball, and Michelle Visage remembers her as a guest on The RuPaul Show.",
    timeline: [
      ["1948", "Born in New York City on 28 February"],
      ["1984", "Sunday in the Park with George"],
      ["1986", "Tony for Song and Dance"],
      ["1989", "At the Love Ball"],
      ["1999", "Tony for Annie Get Your Gun"],
    ],
    liftedUp: [],
    rooms: ["Love Ball"],
    said: [
      { episode: "s02e03", who: "James St. James", time: "00:43:28", context: "The Love Ball", quote: "To see the news footage of Bernadette Peters running into Thierry Mugler." },
    ],
  },
  // Beverly Johnson - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Beverly Ann Johnson" (read 23 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "beverly-johnson": {
    first: "Beverly",
    story:
      "The model who in 1974 became the first Black woman on the cover of American Vogue. She is one of Nikki Haskell's closest friends, and James St. James names her in Nikki's circle of friends through thick and thin.",
    timeline: [
      ["1952", "Born in Buffalo, New York, on 13 October"],
      ["1974", "First Black model on the cover of American Vogue"],
      ["2012", "Stars in her own reality series on OWN"],
    ],
    liftedUp: [],
    rooms: ["Vogue"],
    said: [
      { episode: "s02e04", who: "James St. James", time: "00:41:36", context: "Nikki's circle", quote: "So many of the people who have been by your side through thick and thin ... Robert Evans, Beverly Johnson." },
    ],
  },
  // Chris Stein - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Christopher Stein" (read 23 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "chris-stein": {
    first: "Chris",
    story:
      "The Brooklyn guitarist and photographer who started Blondie with Debbie Harry. Tish & Snooky say Chris and Debbie came to see them, came backstage after and invited them to rehearsal, and then they were in the band. Miss Guy remembers him and Debbie wearing the same paper fan-club jacket.",
    timeline: [
      ["1950", "Born in Brooklyn on 5 January"],
      ["1974", "Starts Blondie with Debbie Harry"],
      ["1970s", "Brings Tish & Snooky into Blondie as backing singers"],
      ["1983", "The Wild Style soundtrack"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s05e10", who: "Tish & Snooky", time: "00:09:42", context: "Joining Blondie", quote: "Chris and Debbie came and saw us and came backstage after and invited us to their rehearsal. And then we were in the band." },
    ],
  },
  // David Byrne - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "David Byrne" (read 23 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "david-byrne": {
    first: "David",
    story:
      "The Scottish-born singer and songwriter who started Talking Heads. He was a Mudd Club regular, with his photo on the club's wall, and Ann Magnuson says he is an extra in Making Mr. Right.",
    timeline: [
      ["1952", "Born in Dumbarton, Scotland, on 14 May"],
      ["1975", "Talking Heads start at CBGB"],
      ["1979", "A Mudd Club regular"],
      ["1984", "Stop Making Sense"],
      ["1987", "An extra in Making Mr. Right"],
    ],
    liftedUp: [],
    rooms: ["Mudd Club", "CBGB"],
    said: [
      { episode: "s02e11", who: "Richard Boch", time: "00:14:54", context: "The Mudd Club wall", quote: "On the wall, there were photos ... of some of the regulars who we know, people like Howie Pyro, David Byrne, Marcia Resnick." },
      { episode: "s04e10", who: "Ann Magnuson", time: "00:55:46", context: "Making Mr. Right", quote: "And David Byrne is an extra in that." },
    ],
  },
  // David Morales - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "David Morales" (read 23 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "david-morales": {
    first: "David",
    story:
      "The New York DJ, producer and remixer, a resident at the Red Zone and a Grammy winner for his remixes. Larry Tee names him with Frankie Knuckles among the DJs who went on to make millions, and Screamin' Rachael Cain remembers him at the IDRC record pool when she moved in next door.",
    timeline: [
      ["1961", "Born in New York City on 21 August"],
      ["1980s", "At the IDRC record pool on Ninth Avenue"],
      ["1989", "Resident DJ at the Red Zone"],
      ["1998", "Grammy for Remixer of the Year"],
    ],
    liftedUp: [],
    rooms: ["Red Zone"],
    said: [
      { episode: "s03e08", who: "Larry Tee", time: "00:29:32", context: "The DJs who made it", quote: "I thought since all the DJs went on to make $2 million, I had missed the boat somehow with Frankie Knuckles and David Morales and all that." },
    ],
  },
  // Maggie McCormick - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "maggie-mccormick": {
    first: "Maggie",
    story:
      "The Paper staffer who interviewed Mickey Boardman for his internship. Fenton Bailey remembers her as a human dynamo, and her motto was 'look busy'. She quit the same week Mickey failed his Parsons class, so he took over her phones.",
    timeline: [
      ["1990s", "Interviews Mickey Boardman for his Paper internship"],
      ["1990s", "Leaves, and Mickey takes over her phones"],
    ],
    liftedUp: [],
    rooms: ["Paper"],
    said: [
      { episode: "s04e02", who: "Fenton Bailey", time: "00:18:37", context: "Remembering Maggie", quote: "I absolutely do, yes, human dynamo." },
      { episode: "s04e02", who: "Mickey Boardman", time: "00:18:41", context: "Maggie's rule", quote: "Maggie's whole thing was like, you know, look busy." },
    ],
  },
  // Morgan Wood - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "morgan-wood": {
    first: "Morgan",
    story:
      "The Berlin drag star and stand-up comic who is Larry Tee's partner in Icons International, a festival stage they take to different cities.",
    timeline: [
      ["2010s", "A drag and stand-up star in Berlin"],
      ["2020s", "Starts Icons International with Larry Tee"],
    ],
    liftedUp: [],
    rooms: ["Berlin"],
    said: [
      { episode: "s03e08", who: "Larry Tee", time: "01:06:10", context: "Icons International", quote: "Me and Morgan now have a project called Icons, where it's Icons International, and we will take it to some different cities." },
    ],
  },
  // Ingrid Superstar - people pages sweep, living rules (Lisa, 23 Dec 2026, decision card: "Build it and add her films").
  // She went missing in December 1986 and has never been found; no source says she died, so no In memoriam label (Lisa's
  // rule, 15 Dec 2026). Facts from Wikipedia "Ingrid Superstar" (read 23 Dec 2026) and warholstars.org; quotes from the
  // S04E05 transcript. Left out under the living rules: the drug, nudity and Ultra Violet stories and the police's guesses.
  // Videos oEmbed-checked 23 Dec 2026. Her films are in made-by.ts (OTHER_WORKS "Ingrid Superstar").
  "ingrid-superstar": {
    first: "Ingrid",
    story:
      "Ingrid Von Scheven, the New Jersey secretary who became Andy Warhol's Ingrid Superstar. Chuck Wein brought her to the Factory in 1965; she was in six of the twelve reels of Warhol's split-screen film of 1966, went on stage with the Velvet Underground and read her poems in the clubs. Dustin Pittman says she bumped into him at Bethesda Fountain and dragged him down to the Factory, where he and Andy hit it off. She went missing in Kingston, New York, in December 1986 and has never been found.",
    timeline: [
      ["1945", "Born Ingrid Von Scheven in Haledon, New Jersey, on 11 November", undefined, "Wikipedia: Ingrid Superstar"],
      ["1963", "Finishes Ramapo Regional High School; works as a secretary and goes out to the Peppermint Lounge", undefined, "Wikipedia: Ingrid Superstar"],
      ["1965", "Chuck Wein brings her to the Factory in the fall; by the end of the year she is Ingrid Superstar", undefined, "Steven Watson, Factory Made (2003)"],
      ["1966", "Hedy, then six of the twelve reels of the split-screen film at the Hotel Chelsea; on stage with the Velvet Underground in the Exploding Plastic Inevitable", undefined, "Callie Angell, The Films of Andy Warhol, via Wikipedia"],
      ["1966", "Plays the First Lady to Ondine's President Johnson in Since", undefined, "Callie Angell, The Films of Andy Warhol, via Wikipedia"],
      ["1967", "Four Stars, I, a Man, The Loves of Ondine and Bike Boy", undefined, "Callie Angell, The Films of Andy Warhol, via Wikipedia"],
      ["1968", "Films a surf movie in California with Warhol; an extra in the Factory party scene of Midnight Cowboy", undefined, "Wikipedia: Ingrid Superstar"],
      ["1969", "Reads her poems at St. Mark's Church in-the-Bowery in March", undefined, "Earl Wilson, It Happened Last Night, March 1969"],
      ["1977", "In a revue at Anzalone's in High Falls, New York, in May", undefined, "The Daily Freeman, 16 May 1977"],
      ["1980", "Warhol's POPism calls her \"a riot\"", undefined, "Andy Warhol, POPism: The Warhol Sixties"],
      ["1986", "Goes out for cigarettes and a newspaper in Kingston, New York, on 7 December, and is never found", undefined, "Wikipedia: Ingrid Superstar"],
      ["2012", "The surf movie is shown for the first time, 44 years on", undefined, "Beaver County Times, 13 September 2012"],
    ],
    liftedUp: ["Dustin Pittman"],
    rooms: ["The Factory", "Bethesda Fountain", "Peppermint Lounge", "St. Mark's Church in-the-Bowery", "Gramercy Park"],
    also: { heading: "At the Factory with", names: ["Andy Warhol", "Edie Sedgwick", "Gerard Malanga", "Paul Morrissey", "Nico", "Brigid Berlin", "Candy Darling"] },
    said: [
      { episode: "s04e05", who: "James St. James", time: "00:19:15", context: "The superstar nobody writes about", quote: "Ingrid is one of those people who doesn't quite get as much press as the other superstars." },
      { episode: "s04e05", who: "Dustin Pittman", time: "00:19:46", context: "Off to the Factory", quote: "She said you're fabulous. ... She dragged my arm, grabbed my arm, dragged my arm, and we went down to 33 Union Square and factory then. And Andy was there. And Andy and I just hit it off." },
    ],
    videos: [
      { id: "Kb5B8DvqtYI", title: "Andy Warhol's Missing Star, Ingrid Superstar", by: "Retro Room" },
      { id: "7ScDVSld4f4", title: "Ingrid Superstar's Warhol screen test, set to Opal's Northern Line", by: "desertshore" },
      { id: "NlhvVPrviPA", title: "Britta Phillips - Ingrid Superstar (from Luck or Magic, 2016)", by: "Britta Phillips - Topic" },
    ],
  },
  // Debbie Gibson - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Debbie Gibson" (read 24 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "debbie-gibson": {
    first: "Debbie",
    story:
      "The New York singer who wrote and produced her own pop hits as a teenager: Foolish Beat made her the youngest woman to write, produce and sing a Billboard number one. Before the fame she played Club 1018 on a double bill with Rick Astley; James went in a scuba suit on the hottest night of the year and never saw her set.",
    timeline: [
      ["1970", "Born in New York City on 31 August"],
      ["1987", "Out of the Blue, her first album, written and largely produced by her at 16"],
      ["1988", "Foolish Beat goes to number one"],
      ["1989", "Electric Youth and Lost in Your Eyes, another number one"],
    ],
    liftedUp: [],
    rooms: ["Club 1018"],
    said: [
      { episode: "s06e06", who: "James St. James", time: "00:47:52", context: "The double bill at 1018", quote: "I went to the 1018 and Debbie Gibson and Rick Astley were on a double bill and it was before they were famous. And I passed out because I was so hot and I never got to see Debbie perform." },
      { episode: "s06e02", who: "Christina Visca", time: "00:51:52", context: "1018 in its day", quote: "I saw Debbie Gibson and Rick Astley perform there. There was a music seminar there. I mean, that was a major, that was a great club." },
    ],
  },
  // Dolph Lundgren - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Dolph Lundgren" (read 24 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "dolph-lundgren": {
    first: "Dolph",
    story:
      "The Swedish actor who played the Soviet boxer Ivan Drago in Rocky IV. When he and Grace Jones were a couple they held court in the upstairs library at the Limelight, and Michael Musto remembers that you could simply walk up and talk to them: no handlers.",
    timeline: [
      ["1957", "Born Hans Lundgren in Stockholm on 3 November"],
      ["1985", "Ivan Drago in Rocky IV"],
      ["2018", "Plays Drago again in Creed II"],
    ],
    liftedUp: [],
    rooms: ["Limelight"],
    also: { heading: "With", names: ["Grace Jones"] },
    said: [
      { episode: "s01e02", who: "Michael Musto", time: "01:02:02", context: "The Limelight library", quote: "Dolph Lundgren and Grace Jones, when they were a couple, they would hang out in the library and you could just talk to these people. They didn't have handlers." },
    ],
  },
  // Jenny Holzer - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Jenny Holzer" (read 24 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "jenny-holzer": {
    first: "Jenny",
    story:
      "The American artist of words in public: her Truisms went up on New York walls as posters from 1977, then on the Times Square Spectacolor board. James finds her on the list of Club 57's art shows; in Brad Gooch's book she is getting museum shows while Keith Haring is still 'in the gift shop'.",
    timeline: [
      ["1950", "Born in Gallipolis, Ohio, on 29 July"],
      ["1977", "Truisms, posted on the walls of New York, to 1979"],
      ["1982", "Her texts on the Times Square Spectacolor board"],
      ["1990", "Wins the Leone d'Oro at the Venice Biennale"],
    ],
    liftedUp: [],
    rooms: ["Club 57", "Times Square"],
    said: [
      { episode: "s04e10", who: "James St. James", time: "00:42:04", context: "Club 57's art shows", quote: "Because I see there were art shows by Nan Goldin, Marcus Leatherdale, Jenny Holzer, Barbara Kruger." },
      { episode: "s05e05", who: "James St. James", time: "01:04:48", context: "Museums for some", quote: "I remember there's a quote in here in your book about that Jenny Holzer and all these people are getting museum shows, and he's just in the gift shop." },
    ],
  },
  // Jimmy James - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "jimmy-james": {
    first: "Jimmy",
    story:
      "The singer and impersonator known for his Marilyn Monroe. Chi Chi Valenti remembers him getting up at the very first Night of a Thousand Stevies to sing Stevie Nicks's rarely heard Silent Night; Raja met him at Peanuts in Los Angeles.",
    timeline: [
      ["1990s", "Sings Stevie's Silent Night at the first Night of a Thousand Stevies"],
      ["1990s", "Raja meets him at Peanuts in Los Angeles"],
    ],
    liftedUp: [],
    rooms: ["Peanuts", "Night of a Thousand Stevies"],
    said: [
      { episode: "s06e03", who: "Chi Chi Valenti", time: "00:58:29", context: "The first Stevies", quote: "Because also Jimmy James came up and did something, sang Stevie's Silent Night, which is brilliant. I mean, that is rarely performed." },
      { episode: "s06e04", who: "Raja", time: "00:39:19", context: "Met at Peanuts", quote: "I met Jimmy James there. Oh, yeah. I also idolized through reality TV. Was seeing Jimmy James as Marilyn Monroe." },
    ],
  },
  // John Cale - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "John Cale" (read 24 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "john-cale": {
    first: "John",
    story:
      "The Welsh musician and composer who founded the Velvet Underground with Lou Reed and played viola and bass on their first two albums. Bebe Buell remembers him at Andy's table in the back room at Max's Kansas City; Jenny Talia says he came over to her family's house when she was growing up.",
    timeline: [
      ["1942", "Born in Garnant, Wales, on 9 March"],
      ["1965", "Founds the Velvet Underground with Lou Reed"],
      ["1967", "The Velvet Underground & Nico"],
      ["1968", "Leaves the band after White Light/White Heat"],
    ],
    liftedUp: [],
    rooms: ["Max's Kansas City"],
    also: { heading: "Played with", names: ["Velvet Underground", "Andy Warhol"] },
    said: [
      { episode: "s04e03", who: "Bebe Buell", time: "00:16:12", context: "Andy's table at Max's", quote: "Yes, John Cale, beautiful Patti D'Arbanville." },
      { episode: "s02e07", who: "Jenny Talia", time: "00:13:52", context: "At home", quote: "I mean, John Cale had come over to our house." },
    ],
  },
  // John Cameron Mitchell - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "John Cameron Mitchell" (read 24 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "john-cameron-mitchell": {
    first: "John",
    story:
      "The actor and director who wrote and starred in Hedwig and the Angry Inch. Michael Schmidt tells how John kept asking to try out his character in front of a real audience at Squeezebox, until Michael finally said yes, once: the whole show was already there, and Mike Potter, Michael's go-go dancer, went on to do Hedwig's hair.",
    timeline: [
      ["1963", "Born in El Paso, Texas, on 21 April"],
      ["1990s", "Workshops Hedwig on the Squeezebox stage"],
      ["1998", "Hedwig and the Angry Inch opens off-Broadway"],
      ["2001", "Directs and stars in the film of Hedwig"],
    ],
    liftedUp: [],
    rooms: ["Squeezebox"],
    also: { heading: "Made", names: ["Hedwig and the Angry Inch"] },
    said: [
      { episode: "s02e06", who: "Michael Schmidt", time: "00:55:43", context: "Just once", quote: "And he kept asking, kept asking. And I finally said, okay, we'll do it once." },
      { episode: "s02e06", who: "Michael Schmidt", time: "00:56:15", context: "Hedwig at Squeezebox", quote: "Anyway, so one night they workshopped Hedwig and the Angry Inch, and it was all the same songs, it was all the same. It was fully fleshed out." },
    ],
  },
  // Julian Schnabel - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Julian Schnabel" (read 24 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "julian-schnabel": {
    first: "Julian",
    story:
      "The New York painter of the broken-plate paintings, later the director of Before Night Falls and The Diving Bell and the Butterfly. He came to the Mudd Club with Ross Bleckner's crowd and the Mary Boone stable, and he is in Area's famous art-night invitation photo with Warhol, Hockney, Mapplethorpe and Keith Haring.",
    timeline: [
      ["1951", "Born in New York City on 26 October"],
      ["1979", "First show at Mary Boone's gallery"],
      ["1996", "Directs his first film, Basquiat"],
      ["2007", "Best director at Cannes for The Diving Bell and the Butterfly"],
    ],
    liftedUp: [],
    rooms: ["Mudd Club", "Area"],
    also: { heading: "Shown by", names: ["Mary Boone", "Ross Bleckner"] },
    said: [
      { episode: "s03e06", who: "James St. James", time: "00:18:33", context: "Area's art invitation", quote: "Julian Schnabel, Robert Mapplethorpe, Andy Warhol, David Hockney, Greer Lankton, Keith Haring. You had everybody. In the art scene in one photo." },
      { episode: "s02e11", who: "James St. James", time: "00:23:52", context: "Ross's crowd", quote: "I imagine with Ross, that's where you get Julian Schnabel and you get a lot of the other artists of the period coming. The whole Mary Boone stable would come there." },
    ],
  },
  // Kembra Pfahler - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Kembra Pfahler" (read 24 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "kembra-pfahler": {
    first: "Kembra",
    story:
      "The artist and singer who leads the Voluptuous Horror of Karen Black, the shock-rock band of body paint and glam. Desi Santiago says Boob played with them a lot; Randy, hearing her name, wants her on the show.",
    timeline: [
      ["1961", "Born in Hermosa Beach, California, on 4 August"],
      ["1990s", "The Voluptuous Horror of Karen Black play downtown with Boob"],
    ],
    liftedUp: [],
    rooms: [],
    also: { heading: "Played with", names: ["The Voluptuous Horror of Karen Black", "Boob"] },
    said: [
      { episode: "s06e09", who: "Desi Santiago", time: "00:48:04", context: "On the bill", quote: "We would perform with like Kembra and like the Voluptuous Horror of Karen Black a lot." },
      { episode: "s03e10", who: "Randy Barbato", time: "00:43:45", context: "Get her on the show", quote: "Oh, Kembra, we've got to get Kembra on the show." },
    ],
  },
  // Kris Jenner - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Kris Jenner" (read 24 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "kris-jenner": {
    first: "Kris",
    story:
      "The mother and manager behind Keeping Up with the Kardashians, which ran from 2007 to 2021. Lauren Ezersky gives Mama Kardashian the credit for her daughters' careers.",
    timeline: [
      ["1955", "Born in San Diego on 5 November"],
      ["2007", "Keeping Up with the Kardashians starts, with her as executive producer"],
      ["2021", "The show ends after 20 seasons"],
    ],
    liftedUp: [],
    rooms: [],
    also: { heading: "Family", names: ["Kim Kardashian", "Keeping Up with the Kardashians"] },
    said: [
      { episode: "s04e06", who: "Lauren Ezersky", time: "00:39:05", context: "Mama Kardashian", quote: "Mama Kardashian is like help them listen they'd be working in a mall if it wasn't for Mama Kardashian." },
    ],
  },
  // Kylie Minogue - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Kylie Minogue" (read 24 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "kylie-minogue": {
    first: "Kylie",
    story:
      "The Australian pop singer, the highest-selling Australian-born woman of all time. She is on James's list of the artists Nick Egan made videos for, and Jodie Harsh remembers her among the pop stars who did G-A-Y at the Astoria.",
    timeline: [
      ["1968", "Born in Melbourne on 28 May"],
      ["1987", "Her first hit, Locomotion, in Australia"],
      ["2001", "Can't Get You Out of My Head"],
      ["2024", "Her second Grammy, for Padam Padam"],
    ],
    liftedUp: [],
    rooms: ["G-A-Y"],
    also: { heading: "Worked with", names: ["Nick Egan"] },
    said: [
      { episode: "s05e04", who: "James St. James", time: "00:00:29", context: "Nick's videos", quote: "He's a director of music videos for Duran Duran, Oasis, INXS, Alanis Morissette, You Oughta Know. And Kylie." },
      { episode: "s05e02", who: "Jodie Harsh", time: "00:03:18", context: "G-A-Y", quote: "Kylie did it." },
    ],
  },
  // Macaulay Culkin - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Macaulay Culkin" (read 24 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "macaulay-culkin": {
    first: "Macaulay",
    story:
      "The child star of Home Alone, who grew up to play Michael Alig in Party Monster, the 2003 film of James's book. Cat Marnell had the paperback with Macaulay on the cover; Jodie Harsh remembers him in the VIP at the premiere party.",
    timeline: [
      ["1980", "Born in New York City on 26 August"],
      ["1990", "Home Alone"],
      ["2003", "Plays Michael Alig in Party Monster"],
      ["2023", "A star on the Hollywood Walk of Fame"],
    ],
    liftedUp: [],
    rooms: [],
    also: { heading: "Played", names: ["Michael Alig", "Party Monster"] },
    said: [
      { episode: "s03e09", who: "Cat Marnell", time: "00:26:24", context: "The paperback", quote: "And then I had it in paperback as the Macaulay Culkin cover." },
      { episode: "s05e02", who: "James St. James", time: "00:13:40", context: "The premiere party", quote: "And Macaulay sits." },
    ],
  },
  // Marc Berkley - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "marc-berkley": {
    first: "Marc",
    story:
      "The promoter of New York's big gay nights in the Gatien years. Peter Gatien says Marc ran the more traditional gay nights at the Limelight and later Bump, the Sunday night at Club USA; Christina Visca worked his Sundays.",
    timeline: [
      ["1990s", "Runs the gay nights at the Limelight"],
      ["1990s", "Bump, Sundays at Club USA"],
    ],
    liftedUp: [],
    rooms: ["Limelight", "Club USA"],
    said: [
      { episode: "s01e04", who: "Peter Gatien", time: "00:30:55", context: "The gay nights", quote: "And then we have more traditional gay nights with Marc Berkley." },
      { episode: "s06e02", who: "Christina Visca", time: "00:36:31", context: "Sundays at USA", quote: "And then I worked Sunday for Marc Berkley for the gay night that he did, Bump, remember that?" },
    ],
  },
  // Mark Wahlberg - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Mark Wahlberg" (read 24 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "mark-wahlberg": {
    first: "Mark",
    story:
      "The Boston actor and producer who started out as the rapper Marky Mark. Richie Rich looked after him at the Tunnel's Fridays while he and Leonardo DiCaprio were shooting The Basketball Diaries; Amanda Lepore says he was once lined up to play her husband in a David LaChapelle film of her life.",
    timeline: [
      ["1971", "Born in Boston on 5 June"],
      ["1991", "Good Vibrations, as Marky Mark and the Funky Bunch"],
      ["1995", "The Basketball Diaries"],
      ["1997", "Boogie Nights"],
    ],
    liftedUp: [],
    rooms: ["Tunnel"],
    also: { heading: "Worked with", names: ["Leonardo DiCaprio", "Basketball Diaries"] },
    said: [
      { episode: "s04e08", who: "Richie Rich", time: "00:42:51", context: "Fridays at the Tunnel", quote: "Tunnel on Fridays was great at that point because that's when Leonardo DiCaprio and Marky Mark and Juliette Lewis were doing a movie, Basketball Diaries. We were taking care of that." },
      { episode: "s05e03", who: "Amanda Lepore", time: "01:05:23", context: "The film that wasn't", quote: "David LaChapelle was going to do it at one time. I think Mark Wahlberg, you know, Marky Mark was supposed to play my husband." },
    ],
  },
  // Mary Boone - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Mary Boone" (read 24 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "mary-boone": {
    first: "Mary",
    story:
      "The art dealer whose SoHo gallery made Julian Schnabel and David Salle famous in the 1980s; New York magazine called her the new queen of the art scene. Her opening was a stop on James and Musto's evening circuit, and her stable of artists hung out at the Mudd Club and One University Place.",
    timeline: [
      ["1952", "Born in Erie, Pennsylvania"],
      ["1977", "Opens the Mary Boone Gallery in SoHo"],
      ["1982", "On the cover of New York magazine"],
    ],
    liftedUp: [],
    rooms: ["Mudd Club", "One University Place"],
    also: { heading: "Showed", names: ["Julian Schnabel"] },
    said: [
      { episode: "s01e02", who: "James St. James", time: "00:49:50", context: "The evening circuit", quote: "You would go to a gallery opening, the Fun Gallery, you'd go to Mary Boone, you'd go to Leo Castelli or something like that." },
      { episode: "s02e11", who: "Richard Boch", time: "00:54:12", context: "At One U", quote: "Mary Boone's stable of artists. Everybody hung out at One U." },
    ],
  },
  // Mel Ottenberg - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Mel Ottenberg" (read 24 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "mel-ottenberg": {
    first: "Mel",
    story:
      "The stylist who dressed Rihanna from 2011 to 2019 and became editor-in-chief of Interview Magazine in 2021. Mickey Boardman ran into him at Alexis Bittar's fake Park Avenue party; James saw him in one of its Instagram videos.",
    timeline: [
      ["1976", "Born on 25 April; grows up in Washington, D.C."],
      ["2011", "Becomes Rihanna's stylist, to 2019"],
      ["2018", "Creative director of Interview Magazine"],
      ["2021", "Editor-in-chief of Interview Magazine"],
    ],
    liftedUp: [],
    rooms: ["Interview Magazine"],
    also: { heading: "Dressed", names: ["Rihanna"] },
    said: [
      { episode: "s04e02", who: "Mickey Boardman", time: "00:03:14", context: "The fake party", quote: "Mel Ottenberg and Dara from Interview." },
      { episode: "s04e02", who: "James St. James", time: "00:03:48", context: "On Instagram", quote: "Oh, I saw it because Mel was in one of the Instagram things." },
    ],
  },
  // Monica Lewinsky - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Monica Lewinsky" (read 24 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "monica-lewinsky": {
    first: "Monica",
    story:
      "The activist who became known around the world at 24, in the 1998 Washington scandal around her White House internship. Since 2014 she has spoken out against public shaming and online bullying. James says Traci Lords reminds him of her: someone who has been through the worst and come out the other side wise.",
    timeline: [
      ["1973", "Born in San Francisco on 23 July"],
      ["1995", "White House intern, to 1997"],
      ["2014", "Her Vanity Fair essay; starts speaking out against online shaming"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s01e09", who: "James St. James", time: "00:54:56", context: "Out the other side", quote: "She reminds me a little bit of Monica Lewinsky in that she is someone who has experienced the worst that humanity can throw at you and she's come out on the other side such a wise woman." },
      { episode: "s04e08", who: "James St. James", time: "00:26:29", context: "The neighbour", quote: "I remember Carlin living in that building that Monica Lewinsky lived in. We would always see Monica going in and out of the door." },
    ],
  },
  // Nicole Kidman - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Nicole Kidman" (read 24 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "nicole-kidman": {
    first: "Nicole",
    story:
      "The Australian actress who broke through in Dead Calm with Billy Zane and won an Oscar for The Hours. Ask Jodie Harsh who should play her in the film of her life: Nicole Kidman, obviously.",
    timeline: [
      ["1967", "Born in Honolulu on 20 June"],
      ["1989", "Dead Calm, with Sam Neill and Billy Zane"],
      ["2003", "The Academy Award for The Hours"],
    ],
    liftedUp: [],
    rooms: [],
    also: { heading: "Starred with", names: ["Billy Zane", "Dead Calm"] },
    said: [
      { episode: "s05e02", who: "Jodie Harsh", time: "00:54:54", context: "Who plays Jodie", quote: "Oh, Nicole Kidman, obviously." },
      { episode: "s05e04", who: "James St. James", time: "00:50:43", context: "Billy Zane's film", quote: "Oh, um, with Nicole Kidman. Dead Calm." },
    ],
  },
  // Nina Hagen - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Nina Hagen" (read 24 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "nina-hagen": {
    first: "Nina",
    story:
      "The East Berlin-born singer they call the godmother of German punk. At a New Year show at the Tunnel she signed Jenny Talia's bald head in Arabic, and Jenny still can't believe she never had it tattooed; James remembers a famous picture of her in the Bad Boy T-shirt.",
    timeline: [
      ["1955", "Born in East Berlin on 11 March"],
      ["1976", "Leaves East Germany for the West"],
      ["1978", "Nina Hagen Band, her first album"],
      ["1982", "NunSexMonkRock"],
    ],
    liftedUp: [],
    rooms: ["Tunnel"],
    said: [
      { episode: "s02e07", who: "Jenny Talia", time: "00:16:57", context: "New Year at the Tunnel", quote: "She signed my head in Arabic. And the why I never got that tattooed right after she did it is beyond me. But I was just like, wow, Nina Hagen is signing my head in Arabic." },
      { episode: "s04e07", who: "James St. James", time: "00:27:37", context: "The Bad Boy T-shirt", quote: "I do remember those fabulous Bad Boy t-shirts that everyone had on. Yeah, there's a great picture of Nina Hagen." },
    ],
  },
  // Pamela Anderson - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Pamela Anderson" (read 24 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "pamela-anderson": {
    first: "Pamela",
    story:
      "The Canadian actress of Home Improvement and Baywatch, and a muse of Heatherette, Richie Rich and Traver Rains's label, working with Amanda Lepore, Paris and David LaChapelle. Raja did her make-up.",
    timeline: [
      ["1967", "Born in Ladysmith, British Columbia, on 1 July"],
      ["1991", "Home Improvement"],
      ["1992", "C. J. Parker in Baywatch"],
      ["2023", "Her memoir, Love, Pamela"],
    ],
    liftedUp: [],
    rooms: [],
    also: { heading: "Worked with", names: ["Heatherette", "Richie Rich", "Raja"] },
    said: [
      { episode: "s04e08", who: "James St. James", time: "00:45:57", context: "The Heatherette team", quote: "And then there was, you know, it became a team with Amanda and Paris and Pamela Anderson and everybody just sort of all working together." },
    ],
  },
  // Patti D'Arbanville - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Patti D'Arbanville" (read 24 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "patti-d-arbanville": {
    first: "Patti",
    story:
      "The New York actress of Warhol's Flesh and L'Amour, and the Lady D'Arbanville of Cat Stevens's song. Bebe Buell remembers her at Andy's table in the back room at Max's Kansas City: the most beautiful girl, so tiny Bebe asked if she could put her in her pocket and take her home.",
    timeline: [
      ["1951", "Born in New York City on 25 May"],
      ["1968", "In Warhol's Flesh"],
      ["1970", "Cat Stevens's Lady D'Arbanville"],
      ["1973", "In Warhol's L'Amour"],
    ],
    liftedUp: [],
    rooms: ["Max's Kansas City"],
    also: { heading: "At the table with", names: ["Andy Warhol", "John Cale"] },
    said: [
      { episode: "s04e03", who: "Bebe Buell", time: "00:16:12", context: "At Andy's table", quote: "Beautiful Patti D'Arbanville. Oh my God, was she the most beautiful girl you've ever seen. And she was like a tiny little girl. So you can put her in your pocket, you know." },
    ],
  },
  // Perry Farrell - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Perry Farrell" (read 24 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "perry-farrell": {
    first: "Perry",
    story:
      "The singer of Jane's Addiction and the founder of Lollapalooza. After Lollapalooza he started the ENIT festival and, Moby says, rounded up the odd electronic dance acts: Keoki, Moby and Traci Lords on the decks.",
    timeline: [
      ["1959", "Born Peretz Bernstein in New York City on 29 March"],
      ["1985", "Fronts Jane's Addiction in Los Angeles"],
      ["1991", "Founds Lollapalooza"],
    ],
    liftedUp: [],
    rooms: ["Lollapalooza", "ENIT Festival"],
    also: { heading: "On the bill", names: ["Moby", "DJ Keoki", "Traci Lords"] },
    said: [
      { episode: "s01e09", who: "Moby", time: "00:55:38", context: "The ENIT festival", quote: "Perry Farrell started this other festival called the ENIT Festival, and he rounded up all of these odd electronic music dance people like Keoki, myself." },
    ],
  },
  // Pharrell Williams - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Pharrell Williams" (read 24 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "pharrell-williams": {
    first: "Pharrell",
    story:
      "The producer, singer and designer, one half of the Neptunes and men's creative director at Louis Vuitton from 2023. Nick Egan says the big buffalo hat Pharrell made his own came straight from the Rock Steady Crew in Malcolm McLaren's Buffalo Gals video, the look Nick and Vivienne Westwood worked on.",
    timeline: [
      ["1973", "Born in Virginia Beach on 5 April"],
      ["1992", "Starts the Neptunes with Chad Hugo"],
      ["2013", "Happy"],
      ["2023", "Men's creative director at Louis Vuitton"],
    ],
    liftedUp: [],
    rooms: [],
    also: { heading: "The look from", names: ["Buffalo Gals"] },
    said: [
      { episode: "s05e04", who: "Nick Egan", time: "00:24:46", context: "The buffalo hat", quote: "And that was exactly what Pharrell took that look." },
    ],
  },
  // Sandra Bernhard - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Sandra Bernhard" (read 24 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "sandra-bernhard": {
    first: "Sandra",
    story:
      "The comedian, actress and singer of The King of Comedy and Without You I'm Nothing. James remembers her joking matches with Letterman; she turns up in Nora Burns's Candied Camera mockumentary telling how the show changed her life.",
    timeline: [
      ["1955", "Born in Flint, Michigan, on 6 June"],
      ["1982", "Masha in Scorsese's The King of Comedy"],
      ["1988", "Without You I'm Nothing off-Broadway; a film in 1990"],
      ["1991", "Joins Roseanne, to 1997"],
    ],
    liftedUp: [],
    rooms: [],
    also: { heading: "On", names: ["Late Night with David Letterman", "Candied Camera"] },
    said: [
      { episode: "s01e01", who: "James St. James", time: "00:41:01", context: "Letterman", quote: "I remember with Tama and with Sandra Bernhard he always had that sort of like jokey relationship with women who maybe he was a little threatened by." },
      { episode: "s06e05", who: "Nora Burns", time: "00:47:52", context: "The mockumentary", quote: "We had all these people like Sandra Bernhard and Marc Jacobs talking about how it changed their lives." },
    ],
  },
  // Seth Green - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Seth Green" (read 24 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "seth-green": {
    first: "Seth",
    story:
      "The actor and creator of Robot Chicken, who played James in Party Monster, the 2003 film of James's book. Fenton and Randy confess that James's sequin rainbow graffiti jacket was altered to fit him, and Seth Green is tiny.",
    timeline: [
      ["1974", "Born in Philadelphia on 8 February"],
      ["1997", "Scott Evil in Austin Powers"],
      ["2003", "Plays James St. James in Party Monster"],
      ["2005", "Starts Robot Chicken"],
    ],
    liftedUp: [],
    rooms: [],
    also: { heading: "Played", names: ["Party Monster"] },
    said: [
      { episode: "s06e07", who: "Fenton Bailey", time: "01:03:11", context: "James's jacket", quote: "For Seth Green and Seth Green is tiny. And we had it altered and by the time they were finished it was about the size of a handkerchief or something." },
    ],
  },
  // Simon Doonan - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Simon Doonan" (read 24 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "simon-doonan": {
    first: "Simon",
    story:
      "The British-born window dresser and writer, creative director of Barneys New York. When Susanne Bartsch had the idea for the Love Ball, he was the first person she called, the next morning, with Annie Flanders.",
    timeline: [
      ["1952", "Born in Reading, England"],
      ["1986", "Joins Barneys as window dresser; his windows become a sight of the city"],
      ["1989", "Helps launch the Love Ball with Susanne Bartsch"],
    ],
    liftedUp: [],
    rooms: ["Love Ball", "Barneys New York"],
    also: { heading: "With", names: ["Susanne Bartsch", "Annie Flanders"] },
    said: [
      { episode: "s02e03", who: "Susanne Bartsch", time: "00:38:57", context: "The first call", quote: "I called Simon Doonan the next morning and he never heard of the house ball. It's like love, the whole idea." },
    ],
  },
  // Simon Le Bon - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Simon Le Bon" (read 24 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "simon-le-bon": {
    first: "Simon",
    story:
      "The singer and lyricist of Duran Duran since 1980. Nick Egan, who made Duran Duran's sleeves and videos, says he is still really close to Simon and Nick.",
    timeline: [
      ["1958", "Born in Bushey, England, on 27 October"],
      ["1980", "Joins Duran Duran"],
      ["2024", "Made an MBE"],
    ],
    liftedUp: [],
    rooms: [],
    also: { heading: "In", names: ["Duran Duran"] },
    said: [
      { episode: "s05e04", who: "Nick Egan", time: "00:59:58", context: "Still close", quote: "I'm really close to Simon and Nick." },
    ],
  },
  // Steven Klein - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Steven Klein" (read 24 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "steven-klein": {
    first: "Steven",
    story:
      "The New York fashion photographer known for his work with Madonna. Zaldy says Sticky Vicky told Steven Klein to photograph him, and that Mathu Andersen bridged fashion and drag by doing make-up for Meisel and Klein; Richie Rich's Kabuki became one of the biggest make-up artists in the world with him.",
    timeline: [
      ["1965", "Born in Cranston, Rhode Island, on 30 April"],
      ["1990s", "Mathu Andersen does make-up on his shoots"],
    ],
    liftedUp: [],
    rooms: [],
    also: { heading: "Worked with", names: ["Madonna", "Mathu Andersen", "Zaldy"] },
    said: [
      { episode: "s04e04", who: "Zaldy", time: "00:28:52", context: "Fashion meets drag", quote: "Matthew was working with Steven Meisel, Steven Klein, you know, like that was what was also happening in fashion: this drag makeup." },
      { episode: "s04e08", who: "Richie Rich", time: "00:25:41", context: "Kabuki", quote: "Now he's one of the biggest makeup artists in the world with Steven Klein." },
    ],
  },
  // Vanessa Paradis - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Vanessa Paradis" (read 24 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "vanessa-paradis": {
    first: "Vanessa",
    story:
      "The French singer, model and actress who had Joe le taxi at 14. When Paper's managing editor asked a young Mickey Boardman to write about her, he was obsessed with her and still talked her out of it.",
    timeline: [
      ["1972", "Born in Saint-Maur-des-Fossés on 22 December"],
      ["1987", "Joe le taxi"],
      ["1990", "César for Most Promising Actress, for Noce Blanche"],
    ],
    liftedUp: [],
    rooms: ["Paper"],
    said: [
      { episode: "s04e02", who: "Mickey Boardman", time: "00:22:35", context: "The story he didn't write", quote: "We're doing this story on Vanessa Paradis and I need someone to write about her and I was obsessed with Vanessa Paradis at the time." },
    ],
  },
  // Afrojack - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Afrojack" (read 24 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "afrojack": {
    first: "Afrojack",
    story:
      "The Dutch DJ and producer, one of the big-room stars of the 2010s. Larry Tee had hits with him: Bounce, with Princess Superstar, came back as Bounce Little Kitty with Afrojack.",
    timeline: [
      ["1987", "Born Nick van de Wall in Spijkenisse on 9 September"],
      ["2007", "Founds Wall Recordings"],
      ["2011", "Grammy for his remix of Revolver"],
      ["2014", "Forget the World, his first album"],
    ],
    liftedUp: [],
    rooms: [],
    also: { heading: "Worked with", names: ["Larry Tee", "Princess Superstar"] },
    said: [
      { episode: "s03e08", who: "Larry Tee", time: "01:00:45", context: "Hits in Europe", quote: "I was DJing mostly in Europe because I'd had all these hits with Princess Superstar and Afrojack and all that." },
    ],
  },
  // Ali MacGraw - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Ali MacGraw" (read 24 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "ali-macgraw": {
    first: "Ali",
    story:
      "The American actress of Goodbye, Columbus, Love Story and The Getaway. In her Max's Kansas City days Cherry Vanilla dressed a lot like her, preppy from the advertising jobs, and people took Cherry for a rich girl.",
    timeline: [
      ["1939", "Born on 1 April"],
      ["1969", "Goodbye, Columbus, which wins her a Golden Globe"],
      ["1970", "Love Story"],
      ["1972", "The Getaway"],
    ],
    liftedUp: [],
    rooms: [],
    said: [
      { episode: "s03e05", who: "Cherry Vanilla", time: "00:26:35", context: "The look", quote: "I used to actually dress a lot like sort of Ali MacGraw in those days. I was kind of preppy because of the advertising jobs, I guess." },
      { episode: "s03e05", who: "Cherry Vanilla", time: "00:41:15", context: "The rich girl", quote: "That Ali MacGraw thing that I had going in those days a lot of people thought I was a very rich girl." },
    ],
  },
  // Anderson Cooper - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Anderson Cooper" (read 24 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "anderson-cooper": {
    first: "Anderson",
    story:
      "The CNN anchor of Anderson Cooper 360. Michael Musto put him on the cover of Out's The Glass Closet story with Jodie Foster, as people living gay lives who wouldn't say it on the record; he came out in 2012.",
    timeline: [
      ["1967", "Born in New York City on 3 June"],
      ["2003", "Anderson Cooper 360 starts on CNN"],
      ["2012", "Comes out publicly"],
    ],
    liftedUp: [],
    rooms: ["Out"],
    said: [
      { episode: "s01e02", who: "Michael Musto", time: "00:25:54", context: "The Glass Closet", quote: "I couldn't believe it took so long for Anderson to do it. And of course, now he's the hero." },
    ],
  },
  // Anthony Hopkins - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Anthony Hopkins" (read 24 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "anthony-hopkins": {
    first: "Anthony",
    story:
      "The Welsh actor of The Silence of the Lambs. Ann Magnuson fell for him in high school, watching the BBC's War and Peace on PBS, and her first trip to New York came with tickets to see him in Equus.",
    timeline: [
      ["1937", "Born in Port Talbot, Wales, on 31 December"],
      ["1974", "Equus on Broadway"],
      ["1992", "The Academy Award for The Silence of the Lambs"],
      ["2021", "His second Oscar, for The Father"],
    ],
    liftedUp: [],
    rooms: [],
    also: { heading: "In", names: ["Equus", "War and Peace", "The Silence of the Lambs"] },
    said: [
      { episode: "s04e10", who: "Ann Magnuson", time: "00:09:27", context: "Equus", quote: "I'd gotten tickets to see Equus with Anthony Hopkins, because I got obsessed with Anthony Hopkins when I was in high school." },
    ],
  },
  // Billy Zane - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Billy Zane" (read 24 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "billy-zane": {
    first: "Billy",
    story:
      "The Chicago actor of Dead Calm and Titanic. A friend of Nick Egan's, he came back from London with the message that John Taylor was looking for Nick to do a Duran Duran album cover.",
    timeline: [
      ["1966", "Born in Chicago on 24 February"],
      ["1989", "Dead Calm"],
      ["1997", "Cal Hockley in Titanic"],
    ],
    liftedUp: [],
    rooms: [],
    also: { heading: "Worked with", names: ["Nick Egan", "Dead Calm", "Titanic"] },
    said: [
      { episode: "s05e04", who: "Nick Egan", time: "00:50:46", context: "The message", quote: "He says, I've just been in London. John Taylor's looking for you because he wants you to do an album cover." },
    ],
  },
  // Bimini Bon Boulash - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Bimini Bon Boulash" (read 24 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "bimini-bon-boulash": {
    first: "Bimini",
    story:
      "The East London drag queen, author and singer, runner-up on the second series of RuPaul's Drag Race UK. Larry Tee remembers the first time Bimini came to his London club, with Smiley Virus.",
    timeline: [
      ["1993", "Born in Great Yarmouth on 12 May"],
      ["2021", "Runner-up on RuPaul's Drag Race UK"],
    ],
    liftedUp: [],
    rooms: ["London"],
    also: { heading: "On", names: ["RuPaul's Drag Race UK", "Larry Tee"] },
    said: [
      { episode: "s03e08", who: "Larry Tee", time: "01:01:57", context: "The first time", quote: "And Bimini, I remember the first time Bimini came to the club with Smiley Virus." },
    ],
  },
  // Christina Downing - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "christina-downing": {
    first: "Christina",
    story:
      "One of Area's own downtown superstars. On the night Marilyn, Boy George's best friend, played the club, she and Bernard Zette came as two Marilyns joined together, one Marilyn Monroe and one Marilyn the drag queen. Eric Goode says he owes people like her and Bernard.",
    timeline: [
      ["1980s", "Performs at Area"],
    ],
    liftedUp: [],
    rooms: ["Area"],
    also: { heading: "With", names: ["Bernard Zette", "Eric Goode"] },
    said: [
      { episode: "s03e06", who: "James St. James", time: "00:24:05", context: "Area's superstars", quote: "Area made its own superstars, its own downtown superstars. And there was Christina Downing and Bernard Zette." },
      { episode: "s03e06", who: "Eric Goode", time: "00:26:23", context: "What Eric owes", quote: "And I owe people like Bernard and Christina Downing." },
    ],
  },
  // Christopher Amazing - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "christopher-amazing": {
    first: "Christopher",
    story:
      "A New York club kid. Christopher Comp and Pebbles had their first New York place with him, on the block with the Hells Angels, and James lived with him too before they moved in: 'we could do a whole episode about Christopher'.",
    timeline: [
      ["1990s", "Christopher Comp and Pebbles share his place on the Hells Angels' block"],
      ["1990s", "Lives with James St. James"],
    ],
    liftedUp: [],
    rooms: [],
    also: { heading: "Lived with", names: ["Christopher Comp", "Pebbles"] },
    said: [
      { episode: "s05e07a", who: "James St. James", time: "00:06:46", context: "Amazing", quote: "We could do a whole episode about Christopher. But he really is amazing. He really is." },
      { episode: "s05e07a", who: "Christopher Comp", time: "00:11:27", context: "Losing the place", quote: "We lost our place with Christopher Amazing, was on the block with the Hell's Angels." },
    ],
  },
  // Christy Turlington - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Christy Turlington" (read 24 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "christy-turlington": {
    first: "Christy",
    story:
      "The supermodel of the late 1980s and 1990s, later the founder of the maternal-health charity Every Mother Counts. Larry Tee says she, Linda and Naomi came to Love Machine every week as a cluster and stood under the same light in the basement.",
    timeline: [
      ["1969", "Born in Walnut Creek, California, on 2 January"],
      ["1989", "Face of Calvin Klein's Eternity"],
      ["2010", "Founds Every Mother Counts"],
    ],
    liftedUp: [],
    rooms: ["Love Machine"],
    also: { heading: "With", names: ["Linda Evangelista", "Naomi Campbell"] },
    said: [
      { episode: "s03e08", who: "Larry Tee", time: "00:24:57", context: "The supermodel cluster", quote: "I call it a supermodel cluster with Linda, Christy, and Naomi every week, and they would stand under this light in the basement." },
    ],
  },
  // Daniel Roseberry - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Daniel Roseberry" (read 24 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "daniel-roseberry": {
    first: "Daniel",
    story:
      "The designer from Plano, Texas, creative director of the Paris couture house Schiaparelli. Lauren Ezersky wears him, calls his clothes amazing, and says he is the designer she would most love to interview now.",
    timeline: [
      ["1985", "Born in Plano, Texas, on 5 September"],
      ["2019", "Creative director of Schiaparelli"],
    ],
    liftedUp: [],
    rooms: [],
    also: { heading: "Designs for", names: ["Schiaparelli"] },
    said: [
      { episode: "s04e06", who: "Lauren Ezersky", time: "00:01:24", context: "What Lauren wears", quote: "I'm really into Schiaparelli now. This guy, Daniel Roseberry, does amazing, amazing clothing." },
      { episode: "s04e06", who: "Lauren Ezersky", time: "00:05:49", context: "The interview she wants", quote: "I'd love now to interview Daniel Roseberry for Schiaparelli." },
    ],
  },
  // Dotson Rader - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Dotson Rader" (read 24 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "dotson-rader": {
    first: "Dotson",
    story:
      "The American writer and playwright, friend of Tennessee Williams and author of Cry of the Heart about him. When Christopher Makos first came to New York, Dotson was one of the literary friends who took him around.",
    timeline: [
      ["1941", "Born in Evanston, Illinois, on 25 July"],
      ["1985", "Tennessee: Cry of the Heart, about his friendship with Williams"],
    ],
    liftedUp: [],
    rooms: [],
    also: { heading: "Friend of", names: ["Tennessee Williams"] },
    said: [
      { episode: "s05e06", who: "Christopher Makos", time: "00:10:10", context: "First in New York", quote: "When I first came to New York, I met like Dotson Rader, I met Tennessee Williams, Gore Vidal, and I was kind of in the literary circle." },
      { episode: "s05e06", who: "Christopher Makos", time: "00:13:37", context: "A good friend", quote: "So my life continued on in New York City with my good friend Dotson Rader." },
    ],
  },
  // Goldie Hawn - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Goldie Hawn" (read 25 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "goldie-hawn": {
    first: "Goldie",
    story:
      "The American actress who rose to fame on Laugh-In and won an Oscar for Cactus Flower. Miss Guy remembers the night she came to Squeezebox at the same time as Tura Satana, and how he went over to say hello because his mother would never have forgiven him otherwise.",
    timeline: [
      ["1945", "Born in Washington, D.C., on 21 November"],
      ["1968", "Rowan & Martin's Laugh-In, to 1970"],
      ["1969", "Cactus Flower wins her the Oscar for Best Supporting Actress"],
      ["1980", "Private Benjamin, an Oscar nomination for Best Actress"],
    ],
    liftedUp: [],
    rooms: ["Squeezebox"],
    also: { heading: "At Squeezebox with", names: ["Tura Satana", "Miss Guy"] },
    said: [
      { episode: "s03e10", who: "James St. James", time: "00:41:04", context: "Same room", quote: "Goldie Han came and Tora Satana. It was like Goldie Han and Tora Satana in the same room." },
      { episode: "s03e10", who: "Miss Guy", time: "00:41:11", context: "Hello for Mom", quote: "I said, I just have to say, you know, me and my mom have always been big fans. I'm the DJ, and I had to come over and Meet you because my mom would kill me if she knew that you were at my party and I didn't say hello and meet you. So she was very sweet." },
    ],
  },
  // Henny Garfunkel - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Henny Garfunkel" (read 25 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "henny-garfunkel": {
    first: "Henny",
    story:
      "The New York street and portrait photographer, known for her pictures of actors and directors at Cannes, Toronto and Sundance. In the 1970s she shared a loft on Franklin and Church with Johnny Dynell: she came back from the opening of Studio 54 raving about it, and Johnny was having none of it.",
    timeline: [
      ["1947", "Born on 17 April"],
      ["1977", "At the opening of Studio 54, sharing a loft with Johnny Dynell"],
      ["1993", "Starts photographing at the big film festivals"],
    ],
    liftedUp: [],
    rooms: ["Studio 54", "Mudd Club"],
    also: { heading: "Lived with", names: ["Johnny Dynell"] },
    said: [
      { episode: "s06e03", who: "Johnny Dynell", time: "00:14:09", context: "The Studio 54 opening", quote: "In this loft on Franklin in Church. She went to the opening of Studio 54 and she came back the next day. She goes, Oh, it's great. This place is so great. You would love it and everything like that." },
    ],
  },
  // Jeanne Beker - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Jeanne Beker" (read 25 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "jeanne-beker": {
    first: "Jeanne",
    story:
      "The Canadian television host and fashion editor, for years the face of Canada's long-running weekly fashion show on TV. Lauren Ezersky names her among the few who went backstage and interviewed designers, and says she should still be on TV.",
    timeline: [
      ["1952", "Born in Toronto on 19 March"],
      ["1985", "Starts hosting her weekly fashion show on Canadian TV, to 2012"],
    ],
    liftedUp: [],
    rooms: [],
    also: { heading: "With", names: ["Lauren Ezersky", "Elsa Klensch"] },
    said: [
      { episode: "s04e06", who: "Lauren Ezersky", time: "00:08:40", context: "Backstage TV", quote: "I love Jeannie. She was fabulous. She's great. And she's doing other things, but she should be on TV." },
    ],
  },
  // Jennifer Holliday - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Jennifer Holliday" (read 25 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "jennifer-holliday": {
    first: "Jennifer",
    story:
      "The American singer and actress, Broadway's original Effie in Dreamgirls. Her And I Am Telling You I'm Not Going won her a Grammy; when Michelle Visage auditioned for the girl group Seduction, the song she chose to land the job was Jennifer's I Am Love.",
    timeline: [
      ["1960", "Born on 19 October"],
      ["1981", "Effie White in Dreamgirls on Broadway"],
      ["1983", "Grammy for And I Am Telling You I'm Not Going"],
    ],
    liftedUp: [],
    rooms: [],
    also: { heading: "Sung by", names: ["Michelle Visage"] },
    said: [
      { episode: "s02e01", who: "Michelle Visage", time: "00:44:01", context: "The audition song", quote: "I Am Love by Jennifer Holiday." },
    ],
  },
  // Jessica (Diane B) - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "jessica": {
    first: "Jessica",
    story:
      "Michael Schmidt's friend who worked at Diane B in SoHo. She asked if her boss might put his chain-mail dress in the window, and that is how the dress came to be seen by Cher.",
    timeline: [
      ["1980s", "Works at Diane B in SoHo"],
      ["1980s", "Gets Michael's chain-mail dress into the shop window"],
    ],
    liftedUp: [],
    rooms: ["SoHo"],
    also: { heading: "Friend of", names: ["Michael Schmidt", "Cher"] },
    said: [
      { episode: "s02e06", who: "Michael Schmidt", time: "00:19:42", context: "The dress in the window", quote: "So my friend Jessica worked in Diane B, and she said, Oh, I think my boss would be interested in having this dress in the window. Would you mind? And I said, sure." },
    ],
  },
  // Kathy Hilton - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Kathy Hilton" (read 25 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "kathy-hilton": {
    first: "Kathy",
    story:
      "The New York-born socialite, designer and TV personality, mother of Paris Hilton and Nicky Hilton and later a face on The Real Housewives of Beverly Hills. Nikki Haskell threw her 21st birthday party at Studio 54, and remembers her pushing her first baby around in a buggy.",
    timeline: [
      ["1959", "Born in New York City on 13 March"],
      ["1980", "Her 21st birthday party at Studio 54, given by Nikki Haskell"],
      ["2011", "On The Real Housewives of Beverly Hills"],
    ],
    liftedUp: [],
    rooms: ["Studio 54"],
    also: { heading: "Family", names: ["Paris Hilton"] },
    said: [
      { episode: "s02e04", who: "Nikki Haskell", time: "00:42:07", context: "The 21st", quote: "I was there when Kathy was pushing Paris around in a baby buggy. I gave Kathy Holton a 21st birthday party at Studio 54." },
    ],
  },
  // Kenya - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "kenya": {
    first: "Kenya",
    story:
      "Richie Rich's best friend as a teenager in California. She did his make-up in a Burger King bathroom, called him 'Biscuit', and took him to the under-21 club One Step Beyond, his first taste of a night out dressed up.",
    timeline: [
      ["1980s", "Does Richie's make-up and takes him to One Step Beyond"],
    ],
    liftedUp: [],
    rooms: ["California"],
    also: { heading: "Best friend of", names: ["Richie Rich"] },
    said: [
      { episode: "s04e08", who: "Richie Rich", time: "00:06:56", context: "Burger King", quote: "I'd sneak out of my house, and my friend Kenya would like do my makeup at the Burger King bathroom. I don't know why she chose Burger King." },
      { episode: "s04e08", who: "Richie Rich", time: "00:10:18", context: "One Step Beyond", quote: "So she would do my makeup and everything and boom, glitter, glitter, glitter. And we'd go to one step beyond." },
    ],
  },
  // Kim Cattrall - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Kim Cattrall" (read 25 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "kim-cattrall": {
    first: "Kim",
    story:
      "The British-Canadian actress who played Samantha Jones in Sex and the City. Before that she was on Susan Seidelman's list of actresses for the Susan role in Desperately Seeking Susan, the part that went to Madonna.",
    timeline: [
      ["1956", "Born in Liverpool on 21 August"],
      ["1984", "On the list for Susan in Desperately Seeking Susan"],
      ["1998", "Samantha Jones in Sex and the City, to 2004"],
    ],
    liftedUp: [],
    rooms: [],
    also: { heading: "In the running with", names: ["Desperately Seeking Susan", "Madonna"] },
    said: [
      { episode: "s04e09", who: "James St. James", time: "00:29:40", context: "The list for Susan", quote: "Jason Lee, Jamie Lee Curtis, Kim Cattrall, Kelly MacGillis, Melanie Griffith." },
    ],
  },
  // Kitty Meow - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "kitty-meow": {
    first: "Kitty",
    story:
      "The drag star of South Beach. Kevin Aviance met her when he first got to Miami: she was only 16 or 17 and already a fabulous queen, the two were rivals at first, and today Kevin calls her the queen of South Beach.",
    timeline: [
      ["1990s", "A teenage drag star in South Beach when Kevin Aviance arrives"],
    ],
    liftedUp: [],
    rooms: ["Miami"],
    also: { heading: "With", names: ["Kevin Aviance"] },
    said: [
      { episode: "s03e03", who: "Kevin Aviance", time: "00:13:29", context: "The great diva", quote: "I was going to say the great diva Kitty Meow, who I remember. She was a child in those days, literally 16 or 17 years old in just the most fabulous drag queen. And now is the queen of South Beach." },
      { episode: "s03e03", who: "Kevin Aviance", time: "00:13:50", context: "Rivals", quote: "So Kitty and I, we were rivals when I first got there." },
    ],
  },
  // Kristian Hoffman - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Kristian Hoffman" (read 25 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "kristian-hoffman": {
    first: "Kristian",
    story:
      "The American musician, Klaus Nomi's first musical director and writer of many of his best-known songs. Ann Magnuson knew him first as Lance Loud's friend from Santa Barbara, seen with him in An American Family when they went to New York and stayed at the Hotel Chelsea.",
    timeline: [
      ["1952", "Born on 10 July"],
      ["1970s", "Plays with Lance Loud in the Mumps"],
      ["1970s", "Musical director for Klaus Nomi"],
    ],
    liftedUp: [],
    rooms: ["Hotel Chelsea"],
    also: { heading: "With", names: ["Lance Loud", "Klaus Nomi", "An American Family"] },
    said: [
      { episode: "s04e10", who: "Ann Magnuson", time: "00:13:10", context: "Lance's friend", quote: "So Lance seemed like a kindred spirit, as well as his friend Christian Hoffman. And they went to New York from Santa Barbara." },
    ],
  },
  // Linda Clifford - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Linda Clifford" (read 25 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "linda-clifford": {
    first: "Linda",
    story:
      "The New York disco and R&B singer of Runaway Love and Red Light. For the past ten years or so she has toured with Martha Wash as one of the First Ladies of Disco.",
    timeline: [
      ["1948", "Born in New York City on 14 June"],
      ["1978", "Runaway Love, number 3 on the R&B chart"],
      ["2010s", "Tours with Martha Wash as one of the First Ladies of Disco"],
    ],
    liftedUp: [],
    rooms: [],
    also: { heading: "On tour with", names: ["Martha Wash"] },
    said: [
      { episode: "s03e02", who: "Martha Wash", time: "00:44:17", context: "The First Ladies", quote: "The ladies who are with me now are Norma Jean Wright and Linda. When we originally started, it was Evelyn and Linda and myself." },
    ],
  },
  // Little Louie Vega - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Little Louie Vega" (read 25 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "little-louie-vega": {
    first: "Louie",
    story:
      "The Bronx-born DJ and producer, one half of Masters at Work. Screamin' Rachael Cain names him with Jellybean Benitez and Keoki among the New Yorkers who took up the new house music coming out of Chicago.",
    timeline: [
      ["1965", "Born in the Bronx on 12 June"],
      ["1980s", "Takes up house music in New York"],
      ["1990", "Masters at Work, with Kenny 'Dope' Gonzalez"],
    ],
    liftedUp: [],
    rooms: [],
    also: { heading: "With", names: ["John 'Jellybean' Benitez", "DJ Keoki"] },
    said: [
      { episode: "s05e09", who: "Screamin' Rachael Cain", time: "00:11:14", context: "New York takes up house", quote: "You know other New Yorkers like Jellybean Benitez, Little Louis Vega, of course, you know, Keoki and so many others got very interested in it." },
    ],
  },
  // Lynn Robinson - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "lynn-robinson": {
    first: "Lynn",
    story:
      "Anita Sarko's friend who moved up from Atlanta with her. Richard Boch remembers letting the two of them into the Mudd Club, and says Lynn tells her own version of how Anita got the DJ job.",
    timeline: [
      ["1979", "Moves from Atlanta to New York with Anita Sarko"],
    ],
    liftedUp: [],
    rooms: ["Mudd Club", "Atlanta"],
    also: { heading: "With", names: ["Anita Sarko"] },
    said: [
      { episode: "s02e11", who: "Richard Boch", time: "00:33:03", context: "From Atlanta", quote: "So she came to the mud club with another woman. They moved here from Atlanta together, a woman named Lynn, Lynn Robinson." },
      { episode: "s02e11", who: "Richard Boch", time: "00:33:37", context: "The door", quote: "They were not the kind of person who'd come to the door when it would be crowded that you would avoid. You know, they had a hip look about them." },
    ],
  },
  // Marie Osmond - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Marie Osmond" (read 25 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "marie-osmond": {
    first: "Marie",
    story:
      "The American singer and TV star of Paper Roses and the Donny & Marie show. To Mickey Boardman, meeting her in Las Vegas meant more than meeting Adele or Mariah: she was famous in the days of three TV channels, the kind of fame the club kids have to him.",
    timeline: [
      ["1959", "Born in Ogden, Utah, on 13 October"],
      ["1973", "Paper Roses, a country number one at 14"],
      ["1976", "The Donny & Marie show, to 1979"],
    ],
    liftedUp: [],
    rooms: ["Las Vegas"],
    said: [
      { episode: "s04e02", who: "Mickey Boardman", time: "00:39:37", context: "Three channels", quote: "I met Adele, great. I met Mariah, we've shot her between, great. But to meet Marie Osment, you know what I mean? Like, when I was a kid to watch the Donnie and Marie show and that was when there were three channels." },
      { episode: "s04e02", who: "Mickey Boardman", time: "01:01:36", context: "Like the club kids", quote: "Well, to me, it's like Marie Osman. It's like they were superstars. James and Michael and Walt and Desi." },
    ],
  },
  // May Pang - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "May Pang" (read 25 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "may-pang": {
    first: "May",
    story:
      "The New York-born music executive who worked for John Lennon and Yoko Ono, and was with Lennon during his 'Lost Weekend' of 1973 to 1975. Bebe Buell remembers arriving at their penthouse, where John took a Polaroid of every guest at the top of the stairs, and is glad May kept them all.",
    timeline: [
      ["1950", "Born in New York City on 24 October"],
      ["1973", "With John Lennon, to 1975"],
      ["1983", "Her memoir Loving John"],
      ["2008", "Instamatic Karma, her photographs of Lennon"],
    ],
    liftedUp: [],
    rooms: [],
    also: { heading: "With", names: ["John Lennon", "Bebe Buell"] },
    said: [
      { episode: "s04e03", who: "Bebe Buell", time: "00:56:22", context: "The Polaroids", quote: "So that Polaroid, if Mick and I are arriving, is all over the internet, if you ever wanted to look at it. But taken by John Lennon, can you imagine? Thank God, thank God, May Payne kept all that stuff." },
    ],
  },
  // Michael Stipe - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Michael Stipe" (read 25 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "michael-stipe": {
    first: "Michael",
    story:
      "The singer and lyricist of R.E.M. Larry Tee remembers him in Atlanta, when Larry was 18 and played keyboards in a new wave band: Michael, always a good talent scout, spotted him, and they shared a love of indie rock.",
    timeline: [
      ["1960", "Born in Decatur, Georgia, on 4 January"],
      ["1980", "R.E.M. starts in Athens, Georgia"],
    ],
    liftedUp: [],
    rooms: ["Atlanta"],
    also: { heading: "With", names: ["Larry Tee"] },
    said: [
      { episode: "s03e08", who: "Larry Tee", time: "00:09:10", context: "The Fans", quote: "So, you know, I was the young 18-year-old cutie with a skinny new wave tie playing the organ, the keyboards for the fans. And Michael Stipe, you know, always being a good talent scout that he is, he spotted me and we just had a mutual interest in indie rock." },
    ],
  },
  // Mike Albo - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Mike Albo" (read 25 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "mike-albo": {
    first: "Mike",
    story:
      "The American writer, comedian and performer who satirises celebrity and shopping culture. He is one of Nora Burns's partners in the comedy group Unitard, and in her sketch Retro Retouch he zaps the two old-timers back to the 70s they can't stop talking about.",
    timeline: [
      ["1969", "Born on 22 May"],
      ["2000", "Unitard with Nora Burns and David Ilku"],
      ["2020s", "Unitard's 25th anniversary show at Joe's Pub"],
    ],
    liftedUp: [],
    rooms: ["Joe's Pub"],
    also: { heading: "With", names: ["Nora Burns"] },
    said: [
      { episode: "s06e05", who: "Nora Burns", time: "00:54:47", context: "New boys", quote: "So that's when I started working with David Gilkew and Mike Albo in New York." },
      { episode: "s06e05", who: "Nora Burns", time: "00:57:31", context: "Retro Retouch", quote: "I did write a sketch for for unitard called retro retouch where it's like you know mike comes out And he's like, do you have those friends who were, you know, around in the 70s and 80s and can't stop talking about it?" },
    ],
  },
  // Patti Wilson - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "patti-wilson": {
    first: "Patti",
    story:
      "The fashion stylist, one of the biggest in the world in Richie Rich's words. For Heatherette's first show she brought in the supermodels, and it was Patti who called Naomi Campbell to walk.",
    timeline: [
      ["2000s", "Casts the supermodels for Heatherette's first show"],
    ],
    liftedUp: [],
    rooms: [],
    also: { heading: "With", names: ["Heatherette", "Naomi Campbell", "Richie Rich"] },
    said: [
      { episode: "s04e08", who: "Richie Rich", time: "00:48:29", context: "The first show", quote: "Paris, I put her on my first fashion show and and it was like all Patty Wilson got like all supermodels." },
      { episode: "s04e08", who: "Richie Rich", time: "00:48:50", context: "Naomi", quote: "And then she showed up. Boom. Patty Wilson called her." },
    ],
  },
  // Paul Cavaco - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "paul-cavaco": {
    first: "Paul",
    story:
      "The New York fashion stylist. With Kezia Keeble he did the fashion pages of the SoHo Weekly News, among the first to publish Bruce Weber's pictures; they came down to Texas to meet the teenage art director Trey Speegle, and Paul later called Trey about a job at GQ. He didn't get it, but it got him to New York.",
    timeline: [
      ["1970s", "Fashion pages of the SoHo Weekly News with Kezia Keeble"],
      ["1970s", "Calls Trey Speegle to New York for a GQ interview"],
    ],
    liftedUp: [],
    rooms: ["SoHo Weekly News"],
    also: { heading: "With", names: ["Trey Speegle", "Kezia Keeble"] },
    said: [
      { episode: "s04e07", who: "Trey Speegle", time: "00:05:39", context: "SoHo Weekly News", quote: "Her husband at the time was Paul Cavaco, and they did Soho Weekly News, and they were the first really to kind of publish Bruce Weber." },
      { episode: "s04e07", who: "Trey Speegle", time: "00:06:07", context: "The GQ call", quote: "So, not that long after that, Paul called me and said there was a job at GQ and you should come and interview. And I didn't get the job, but it got me to New York." },
    ],
  },
  // Paul Gobel - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "paul-gobel": {
    first: "Paul",
    story:
      "Boy George's make-up artist. At a SoHo party called Nickel Bag he found James in a state, lifted his head and did his face in three minutes; James says he has never looked more beautiful.",
    timeline: [
      ["1980s", "Boy George's make-up artist"],
    ],
    liftedUp: [],
    rooms: ["SoHo"],
    also: { heading: "Make-up for", names: ["Boy George"] },
    said: [
      { episode: "s01e03", who: "James St. James", time: "00:11:28", context: "Three minutes", quote: "And he picked up my head and he said, oh, darling, no, no, no. And he took out his makeup and he went boom, boom, boom, boom like that. And I have never been more beautiful in my life." },
      { episode: "s01e03", who: "Lisa Edelstein", time: "00:11:26", context: "Remembered", quote: "Oh, yes. I remember Paul. I remember Paul." },
    ],
  },
  // Penny Arcade - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Penny Arcade" (read 25 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "penny-arcade": {
    first: "Penny",
    story:
      "The New York performance artist, actress and playwright, a voice of the downtown underground; in 2026 she was named a Guggenheim Fellow. Jayne County calls her a good friend from the days of Jackie Curtis, when they all went up to a party as the freaks the hosts wanted.",
    timeline: [
      ["1950", "Born Susana Ventura in New Britain, Connecticut, on 15 July"],
      ["1970s", "With Jayne County and Jackie Curtis in the downtown theatre crowd"],
      ["2026", "Named a Guggenheim Fellow"],
    ],
    liftedUp: [],
    rooms: [],
    also: { heading: "Friend of", names: ["Jayne County", "Jackie Curtis"] },
    said: [
      { episode: "s02e02", who: "Jayne County", time: "00:02:42", context: "The party", quote: "And it was me and Jackie Curtis and Rita Redd and Patty Smith. And, uh, Robert Maplethorpe. Robert Maplethorpe. Yeah. And Penny Arcade was there, a good friend of ours." },
    ],
  },
  // Peter Smith (Ann's boyfriend) - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "peter-smith": {
    first: "Peter",
    story:
      "Ann Magnuson's boyfriend in her first New York days, a night crawler who took her to Max's Kansas City and CBGB all the time. One night at Max's in February 1978 he pointed out a fascinating character at the other end of the bar, and they went straight up to him.",
    timeline: [
      ["1978", "Takes Ann Magnuson to Max's and CBGB"],
    ],
    liftedUp: [],
    rooms: ["Max's Kansas City", "CBGB"],
    also: { heading: "With", names: ["Ann Magnuson"] },
    said: [
      { episode: "s04e10", who: "Ann Magnuson", time: "00:20:36", context: "The night crawler", quote: "Yeah, well, I got to New York and through this boyfriend I had Peter Smith, I met a whole group of people and he was quite the night crawler. And we went to MAX's Kansas City and CBGB all the time." },
      { episode: "s04e10", who: "Ann Magnuson", time: "00:21:13", context: "Check that guy out", quote: "Peter says, check that guy out. And we went right up to him. Peter was very good about that." },
    ],
  },
  // Philip Monaghan - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Philip Monaghan" (read 25 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "philip-monaghan": {
    first: "Philip",
    story:
      "The New York artist and art director, part of the 1980s East Village fashion and art scene. He was art director at Fiorucci when Trey Speegle met him at the Peppermint Lounge, watching Ming perform, and Trey moved in with him and Roberta Wagner on 61st and Lexington.",
    timeline: [
      ["1954", "Born on 27 September"],
      ["1980s", "Art director at Fiorucci"],
      ["1980s", "Meets Trey Speegle at the Peppermint Lounge"],
      ["2007", "Turns to fine art full time"],
    ],
    liftedUp: [],
    rooms: ["Fiorucci", "Peppermint Lounge"],
    also: { heading: "With", names: ["Trey Speegle", "Roberta Wagner"] },
    said: [
      { episode: "s04e07", who: "Trey Speegle", time: "00:06:07", context: "Fiorucci", quote: "And then, you know, sort of fast forward, I met this guy, Philip Monaghan. He was the art director at Fioruchi." },
      { episode: "s04e07", who: "Trey Speegle", time: "00:09:39", context: "How they met", quote: "But anyway, so I was seeing Ming perform and I saw this guy and who was Philip Monaghan, and that's actually how we met there." },
    ],
  },
  // Prince Carl Philip of Sweden - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Prince Carl Philip of Sweden" (read 25 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "prince-carl-philip-of-sweden": {
    first: "Carl Philip",
    story:
      "The Swedish prince, only son of King Carl XVI Gustaf and Queen Silvia. Mickey Boardman calls him the most dashing man he has ever seen, and follows the whole Swedish royal family on Instagram.",
    timeline: [
      ["1979", "Born at Stockholm Palace on 13 May"],
    ],
    liftedUp: [],
        rooms: [],
    also: { heading: "A fan", names: ["Mickey Boardman"] },
    said: [
      { episode: "s04e02", who: "Mickey Boardman", time: "01:09:23", context: "Most dashing", quote: "That Prince Karl Philippe is just the most dashing man I have ever seen on the planet. I literally, I follow him on Instagram. I follow all the Swedish royal family on Instagram." },
    ],
  },
  // Raul Rodriguez - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "raul-rodriguez": {
    first: "Raul",
    story:
      "The mail boy at Man Parrish's first record label, which ran out of a cleared-out broom closet. Raul listened to Man's tapes, said 'this is cool', and took him to the Funhouse to put some funk in him.",
    timeline: [
      ["1982", "Takes Man Parrish to the Funhouse"],
    ],
    liftedUp: [],
    rooms: ["Funhouse"],
    also: { heading: "With", names: ["Man Parrish"] },
    said: [
      { episode: "s03e04", who: "Man Parrish", time: "00:15:25", context: "The broom closet label", quote: "And this was the mailboy Raul Rodriguez he sent them to my law and said go listen to what this guy has I played a bunch of concepts and he said oh this is cool this is cool this is cool." },
      { episode: "s03e04", who: "Man Parrish", time: "00:16:05", context: "The Funhouse", quote: "Yeah, yeah. So, well, he said, you know, you're a white boy. I got to put the funk in you. He took me to the fun house." },
    ],
  },
  // Rihanna - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia "Rihanna" (read 25 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "rihanna": {
    first: "Rihanna",
    story:
      "The Barbadian singer, businesswoman and actress, one of the best-selling artists of all time. Michael Schmidt made her mesh Daisy Dukes for a Rolling Stone cover: he photographed a pair of thrift-shop denim shorts and printed the pictures onto metal mesh.",
    timeline: [
      ["1988", "Born in Saint Michael, Barbados, on 20 February"],
      ["2007", "Umbrella"],
      ["2017", "Launches Fenty Beauty"],
    ],
    liftedUp: [],
    rooms: [],
    also: { heading: "Dressed by", names: ["Michael Schmidt"] },
    said: [
      { episode: "s02e06", who: "James St. James", time: "00:40:33", context: "The Daisy Dukes", quote: "Let's say the mesh Daisy Duke shorts that you did for Rihanna on the cover of Rolling Stone." },
      { episode: "s02e06", who: "Michael Schmidt", time: "00:41:35", context: "How he did it", quote: "So I took a pair of thrift shop denim shorts, I took them apart, photographed all of the pieces, and then we developed a technique for feeding the mesh through a printer." },
    ],
  },
  // Roberta Wagner - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "roberta-wagner": {
    first: "Roberta",
    story:
      "A buyer at Bloomingdale's who shared the flat on 61st and Lexington with Philip Monaghan and Trey Speegle. Her best friend at Vogue gave Trey his interview, and he started at Vogue at 21.",
    timeline: [
      ["1980s", "Buyer at Bloomingdale's"],
      ["1980s", "Trey Speegle moves in; her friend gets him into Vogue"],
    ],
    liftedUp: [],
    rooms: ["Bloomingdale's"],
    also: { heading: "Lived with", names: ["Philip Monaghan", "Trey Speegle"] },
    said: [
      { episode: "s04e07", who: "Trey Speegle", time: "00:06:24", context: "The roommate", quote: "And uh his roommate was Roberta Wagner, who was a buyer at Bloomingdales." },
      { episode: "s04e07", who: "Trey Speegle", time: "00:06:36", context: "Into Vogue", quote: "So Roberta Wagner's best friend was at Vogue. I interviewed her, I got the job, I started at Vogue at 21." },
    ],
  },
  // Romeo (hairdresser) - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "romeo": {
    first: "Romeo",
    story:
      "The hairdresser with a salon on Thompson Street. When Susanne Bartsch opened her first little shop there, Romeo painted it bright baby blue and helped her glue on crumpled tissue paper: all made with laughs, by hand.",
    timeline: [
      ["1981", "Helps Susanne Bartsch decorate her first shop on Thompson Street"],
    ],
    liftedUp: [],
    rooms: ["Thompson Street"],
    also: { heading: "With", names: ["Susanne Bartsch"] },
    said: [
      { episode: "s02e03", who: "Susanne Bartsch", time: "00:19:25", context: "The baby-blue shop", quote: "He painted it like a really nice bright blue, a bright baby blue. And then we put this tissue paper. It was his technique with glue. Looked incredible. So it was all made with laughs, handmade." },
    ],
  },
  // Salim "Slam" Gauwloos - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "salim-slam-gauwloos": {
    first: "Slam",
    story:
      "The Belgian-born dancer on Madonna's Blond Ambition tour of 1990, seen in the film Truth or Dare and again in Strike a Pose, the 2016 documentary about the tour's dancers. James calls his kiss with Gabriel Trupin in Truth or Dare one of the first times pop culture showed two men kissing just for fun.",
    timeline: [
      ["1990", "Dances on Madonna's Blond Ambition tour"],
      ["1991", "In Truth or Dare"],
      ["2016", "Strike a Pose, the documentary about the dancers"],
    ],
    liftedUp: [],
    rooms: [],
    also: { heading: "With", names: ["Luis Xtravaganza Camacho", "Gabriel Trupin", "Madonna", "Truth or Dare"] },
    said: [
      { episode: "s01e08", who: "James St. James", time: "00:45:51", context: "The kiss", quote: "It was one of the first times you saw two men just going at it and kissing and just having fun." },
    ],
  },
  // Sharon Needles - full living page (Lisa, 25 Dec 2026: "Full Sharon oage"). Facts from Wikipedia "Sharon Needles" and
  // "PG-13 (album)" (read 25 Dec 2026) and the episode; quotes from the S02E02 transcript. Living rules: no unproven claims,
  // so the 2021 allegations are left out. Videos: her own YouTube channel (oEmbed 200 = embeddable, checked 25 Dec 2026).
  "sharon-needles": {
    first: "Sharon",
    story:
      "The drag performer and singer from Pittsburgh who won the fourth season of RuPaul's Drag Race in 2012 with a horror-punk look all of her own, and Pittsburgh's council named 12 June 2012 Sharon Needles Day. Her first album, PG-13, ends with Hail Satan!, sung with Jayne County: James was there in Los Angeles when the two recorded it.",
    timeline: [
      ["1981", "Born in Newton, Iowa, on 28 November"],
      ["2004", "Moves to Pittsburgh and starts performing as Sharon Needles"],
      ["2012", "Crowned America's Next Drag Superstar on season 4 of RuPaul's Drag Race"],
      ["2012", "Pittsburgh declares 12 June Sharon Needles Day"],
      ["2013", "PG-13, her first album, with Hail Satan! featuring Jayne County"],
      ["2015", "Taxidermy, her second album, out on Halloween"],
      ["2017", "Battle Axe, her third album"],
    ],
    liftedUp: [],
    rooms: ["Pittsburgh", "Los Angeles"],
    also: { heading: "Sang with", names: ["Jayne County"] },
    said: [
      { episode: "s02e02", who: "James St. James", time: "00:01:32", context: "In the studio", quote: "The last time I saw you, Jane, was here in Los Angeles and you were recording with Sharon Needles. Remember that?" },
      { episode: "s02e02", who: "Jayne County", time: "00:01:54", context: "The song", quote: "Hail Satan. That old song." },
    ],
    videos: [
      { id: "6mg_FDFekvE", title: "Sharon Needles - Call Me On The Ouija Board", kind: "Music video", by: "Sharon Needles" },
      { id: "ekISczT_d60", title: "Sharon Needles - Hail Satan! (feat. Jayne County)", kind: "Music video", by: "QUEENS Music Collection" },
      { id: "IB3cuPQ_bV0", title: "Sharon Needles - Dracula", kind: "Music video", by: "Sharon Needles" },
      { id: "bU_LBrAlemE", title: "Sharon Needles - Battle Axe", kind: "Music video", by: "Sharon Needles" },
      { id: "lo5ERI5nPbM", title: "Sharon Needles - Andy Warhol Is Dead", kind: "Music video", by: "Sharon Needles" },
    ],
    workVideos: { "PG-13": "6mg_FDFekvE", "Taxidermy": "IB3cuPQ_bV0", "Battle Axe": "bU_LBrAlemE" },
    workFirst: ["Music"],
  },
  // Tayce - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia (read 26 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "tayce": {
    first: "Tayce",
    story:
      "The Welsh drag queen, rapper and model from Newport, joint runner-up on the second series of RuPaul's Drag Race UK. Before that Tayce was a face at Larry Tee's London club, where he looked round the room for models for his clothes line Zuzii. He later found the old photos: Tayce in a full white mesh two-piece.",
    timeline: [
      ["1994", "Born in Newport, Wales, on 28 May"],
      ["2017", "Becomes a full-time drag queen in London"],
      ["2021", "Joint runner-up on RuPaul's Drag Race UK, series two"],
    ],
    liftedUp: [],
    rooms: [],
    also: { heading: "Modelled for", names: ["Larry Tee"] },
    said: [
      { episode: "s03e08", who: "Larry Tee", time: "01:01:57", context: "The old photos", quote: "I remember looking at trolling the club for models, and there's some pictures of Tayce in full white meshy two-piece suit." },
    ],
  },
  // The Snapple Lady - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia (read 26 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "snapple-lady": {
    first: "Wendy",
    story:
      "Wendy Kaufman, the Snapple Lady. She worked at the drinks company's Long Island office and answered the fan mail in her free time, until the ad agency put her in the commercials and made her famous. James remembers her at the club kids' nightlife awards, where a television star was invited to dinner and handed a prize: she had expected a proper ceremony, and it turned out to be a club thing.",
    timeline: [
      ["1980", "Graduates from Syracuse University"],
      ["1990s", "Reads the fan letters in Snapple's commercials"],
      ["2005", "On Celebrity Fit Club"],
    ],
    liftedUp: [],
    rooms: [],
    also: { heading: "Also given an award", names: ["Yvonne Craig", "Donna Douglas"] },
    said: [
      { episode: "s05e03", who: "James St. James", time: "00:38:29", context: "The nightlife awards", quote: "One of my favorites was they would do the nightlife awards where they would get some like TV star from the 50s or 60s or something like that, and they'd come and give them an award." },
    ],
  },
  // Tiny - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "tiny": {
    first: "Tiny",
    story:
      "Michael Musto's friend, later at Billboard magazine. In the Studio 54 days, before Steve Rubell knew Michael's name, the two of them stood outside the club together and just watched the stars go in.",
    timeline: [
      ["1970s", "Watches the door of Studio 54 with Michael Musto"],
      ["Later", "At Billboard magazine"],
    ],
    liftedUp: [],
    rooms: ["Studio 54"],
    also: { heading: "With", names: ["Michael Musto", "Sylvia Miles"] },
    said: [
      { episode: "s01e02", who: "Michael Musto", time: "00:07:26", context: "Outside the door", quote: "And then I would stand there with my friend Tiny outside Studio 54 and watch." },
      { episode: "s01e02", who: "Michael Musto", time: "00:07:45", context: "Take me in", quote: "We would watch Sylvia pull up and jush in. And I thought of being one of those people going, Sylvia, take me in." },
    ],
  },
  // Tom Scully - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the NYC LGBT Historic Sites Project (Club 57), Artforum and the episodes (read 26 Dec 2026);
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "tom-scully": {
    first: "Tom",
    story:
      "One of the founders of Club 57. Tom wanted to stage an old vaudeville show with punk acts, met Ann Magnuson at CBGB, and she asked to direct it. New Wave Vaudeville filled Irving Plaza in the autumn of 1978. Then Stanley Strychacki offered him and his girlfriend Susan Hannaford the little club on St. Marks Place. Tom programmed the films: juvenile delinquents first, then Jayne Mansfield and Russ Meyer, and from May 1979 the Monster Movie Club every Tuesday.",
    timeline: [
      ["1978", "New Wave Vaudeville at Irving Plaza"],
      ["1978", "Stanley Strychacki asks him to run Club 57"],
      ["1979", "Monster Movie Club starts, every Tuesday"],
    ],
    liftedUp: [],
    rooms: ["Club 57", "Irving Plaza", "CBGB"],
    also: { heading: "With", names: ["Ann Magnuson", "Susan Hannaford", "Stanley Strychacki"] },
    said: [
      { episode: "s04e10", who: "Ann Magnuson", time: "00:24:10", context: "The idea", quote: "He says, well, I want to do this, you know, vaudeville show with punk rock acts. And I said, that's great. Let me be part of it. Let me be the director." },
      { episode: "s04e10", who: "Ann Magnuson", time: "00:35:59", context: "The film nights", quote: "So Tom started to program films starting with a juvenile delinquent series." },
    ],
  },
  // Tommy Starker - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "tommy-starker": {
    first: "Tommy",
    story:
      "The doorman of Danceteria, with long hair, a big chest and his motorcycle parked out front. When James and Lincoln Palsgrove IV compare their lists of the best doormen in New York, Tommy is on it at once.",
    timeline: [
      ["1980s", "On the door at Danceteria"],
    ],
    liftedUp: [],
    rooms: ["Danceteria"],
    also: { heading: "Doormen on the list", names: ["Gilbert Stafford", "Darryl Elmore", "Chauncey"] },
    said: [
      { episode: "s06e06", who: "James St. James", time: "00:07:23", context: "Tarzan", quote: "Tommy who looked like Tarzan. Remember? He just had that long hair and the big chest." },
      { episode: "s06e06", who: "Lincoln Palsgrove IV", time: "00:07:31", context: "Out front", quote: "And the motorcycle. He was parked out front." },
    ],
  },
  // Tony Basil - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia (read 26 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "tony-basil": {
    first: "Toni",
    story:
      "Toni Basil, the singer of Mickey and one of the great pop choreographers: a founder member of the street-dance group The Lockers, she staged David Bowie's Diamond Dogs tour. In 1979 she was first in line for his Saturday Night Live with Klaus Nomi. Then the plan changed, and the phone rang for Joey Arias.",
    timeline: [
      ["1943", "Born Antonia Christina Basilotta in Pennsylvania on 22 September"],
      ["1974", "Choreographs David Bowie's Diamond Dogs tour"],
      ["1981", "Co-directs the video for Once in a Lifetime with David Byrne"],
      ["1982", "Mickey goes to number one"],
    ],
    liftedUp: [],
    rooms: [],
    also: { heading: "In the story", names: ["Klaus Nomi", "Joey Arias", "David Bowie"] },
    said: [
      { episode: "s01e10", who: "Joey Arias", time: "00:23:33", context: "The first plan", quote: "This is what I want to do. So he was, it was going to be Toni Basil and Klaus." },
      { episode: "s01e10", who: "Joey Arias", time: "00:23:58", context: "The call", quote: "He goes, we got rid of Toni Basil. I said, what? He goes, David wants to know if you'll do it." },
    ],
  },
  // Traci Lords - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia (read 26 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "traci-lords": {
    first: "Traci",
    story:
      "The American actress and singer of Cry-Baby, Melrose Place and Blade, and the dance album 1000 Fires. In the summer of 1995 she DJed on Perry Farrell's Enit Festival, on the same bill as Moby and Keoki. James adores her and calls her a wise woman.",
    timeline: [
      ["1968", "Born in Steubenville, Ohio, on 7 May"],
      ["1990", "In John Waters' Cry-Baby"],
      ["1995", "Releases 1000 Fires; DJs at the Enit Festival"],
    ],
    liftedUp: [],
    rooms: [],
    also: { heading: "On the bill", names: ["Moby", "DJ Keoki", "Perry Farrell"] },
    said: [
      { episode: "s01e09", who: "James St. James", time: "00:54:56", context: "A wise woman", quote: "I love Traci Lords so much. I think she's such a spectacular woman." },
      { episode: "s01e09", who: "Moby", time: "00:55:38", context: "The Enit Festival", quote: "Perry Farrell started this other festival called the Enit Festival, and he rounded up all of these odd electronic music dance people like Keoki, myself." },
    ],
  },
  // Valerie Steele - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia (read 26 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "valerie-steele": {
    first: "Valerie",
    story:
      "The fashion historian who runs the Museum at FIT, with books on corsets, fans and shoes. At a cosmetics dinner at the Odeon she was seated beside Susanne Bartsch, who asked why nobody had shown the clothes people really wore to the clubs. Two days later Valerie was in Susanne's apartment, looking at them. It became the exhibition Fashion Underground.",
    timeline: [
      ["1955", "Born"],
      ["1997", "Founds the journal Fashion Theory"],
      ["2003", "Director of the Museum at FIT"],
      ["2015", "Fashion Underground, the show of Susanne Bartsch's clothes, opens at the museum"],
    ],
    liftedUp: [],
    rooms: ["Odeon"],
    also: { heading: "With", names: ["Susanne Bartsch"] },
    said: [
      { episode: "s02e03", who: "Susanne Bartsch", time: "00:47:59", context: "The dinner", quote: "I go, why hasn't anybody done an exhibition with club looks, like clothes that people actually lived in and wore? And you could have like a story about each outfit. She goes, well, that's a great idea." },
      { episode: "s02e03", who: "James St. James", time: "00:47:56", context: "James on Valerie", quote: "I love Valerie. She's spectacular." },
    ],
  },
  // Wendy Gabriel - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "wendy-gabriel": {
    first: "Wendy",
    story:
      "The managing editor of Paper who opened the door for Mickey Boardman. They met through a friend; he told her how much he loved the magazine, and she asked if he wanted to be an intern. Later she came over with a story on Vanessa Paradis and wanted him to write it, although he kept saying he was no writer.",
    timeline: [
      ["1990s", "Managing editor of Paper; takes on Mickey Boardman as an intern"],
    ],
    liftedUp: [],
    rooms: ["Paper"],
    also: { heading: "Gave a start to", names: ["Mickey Boardman"] },
    said: [
      { episode: "s04e02", who: "Mickey Boardman", time: "00:15:08", context: "The offer", quote: "I mentioned to her, God, I love Paper, you're so lucky to work there. And she said, well, do you want to be an intern?" },
      { episode: "s04e02", who: "Mickey Boardman", time: "00:22:35", context: "The first story", quote: "Wendy the managing editor came over to me one day and said, you know, we're doing this story on Vanessa Paradis and I need someone to write about her." },
    ],
  },
  // Katrin Quinol - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia (read 26 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "katrin-quinol": {
    first: "Katrin",
    story:
      "The French model who was the face of Black Box, the Italian house group behind Ride on Time and Everybody Everybody. She danced and mimed in the videos; on several of the hits the voice was Martha Wash, who found out when she turned round to look at a hotel television.",
    timeline: [
      ["1989", "Joins Black Box as its face; Ride on Time is the UK's best-selling single of the year"],
      ["1990", "It comes out that she is miming to other singers' voices"],
    ],
    liftedUp: [],
    rooms: [],
    also: { heading: "The voice", names: ["Martha Wash"] },
    said: [
      { episode: "s03e02", who: "Martha Wash", time: "00:21:47", context: "The hotel room", quote: "And I happened to hear my voice before I looked at the TV because I was doing something else in my hotel room." },
    ],
  },
  // Alexis Del Lago - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from "A Gender Variance Who's Who" (Zagria, 2015) and the episodes (read 26 Dec 2026);
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "alexis-del-lago": {
    first: "Alexis",
    story:
      "The Puerto Rican-born performer and costume designer who took her stage name from Tennessee Williams' fading film star in Sweet Bird of Youth. She came to the Factory crowd through Jackie Curtis, played in Amerika Cleopatra and was on the cover of the photo book Idols. At the New York premiere party for Fellini's Ginger and Fred she walked up Fifth Avenue on a pink carpet with James, Dianne Brill and the rest.",
    timeline: [
      ["1938", "Born in Mayagüez, Puerto Rico"],
      ["1972", "In Jackie Curtis's Amerika Cleopatra"],
      ["1973", "On the cover of Gilles Larrain's Idols"],
      ["1986", "Opens her antique shop, the Gilded Lily"],
      ["1986", "On the pink carpet with Fellini"],
    ],
    liftedUp: [],
    rooms: ["Club 57"],
    also: { heading: "On the pink carpet", names: ["Dianne Brill", "Anita Sarko", "Annie Flanders"] },
    said: [
      { episode: "s02e10", who: "James St. James", time: "00:05:44", context: "The pink carpet", quote: "Every single one of us was done to the T because we all wanted to be in a Fellini movie." },
      { episode: "s04e10", who: "James St. James", time: "00:42:18", context: "At Club 57", quote: "I see The Sound of Muzak with Alexis Del Lago." },
    ],
  },
  // Angela Janklow - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Columbia Law School's notice on Morton Janklow and the episodes (read 26 Dec 2026);
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "angela-janklow": {
    first: "Angela",
    story:
      "The uptown It girl who came downtown. Her father was the literary agent Morton Janklow, her grandfather Mervyn LeRoy produced The Wizard of Oz. Angela gave her parents their 30th anniversary party in the basement of the Tunnel, and Lisa Edelstein went in James's red spandex dress with the fishtail.",
    timeline: [
      ["1980s", "Uptown, and downtown with the club crowd"],
      ["1990", "Her parents' 30th anniversary party in the Tunnel basement"],
    ],
    liftedUp: [],
    rooms: ["Tunnel"],
    also: { heading: "In the story", names: ["Lisa Edelstein", "Cornelia Guest"] },
    said: [
      { episode: "s01e02", who: "James St. James", time: "00:19:22", context: "Uptown girls", quote: "Like Angela Janklow and Cornelia Guest. They were some of those uptown girls who came downtown." },
      { episode: "s01e03", who: "James St. James", time: "00:32:46", context: "The red dress", quote: "She was having a 30th anniversary party for them. And it was this big to do ... and you borrowed that red dress." },
    ],
  },
  // Anthony Haden-Guest - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia (read 26 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "anthony-haden-guest": {
    first: "Anthony",
    story:
      "The English writer, reporter and cartoonist who wrote The Last Party, the history of Studio 54 and the discos around it. Rudolf Piper says he still remembers the one famous night of Pravda in SoHo. Years later James sat at dinner with him and Taylor Mead at Bowery Bar, on Beige night.",
    timeline: [
      ["1937", "Born in Paris on 2 February"],
      ["1979", "At Pravda's one and only night"],
      ["1997", "The Last Party: Studio 54, Disco, and the Culture of the Night"],
    ],
    liftedUp: [],
    rooms: ["Pravda", "Bowery Bar"],
    also: { heading: "At the table", names: ["Taylor Mead", "James St. James"] },
    said: [
      { episode: "s01e07", who: "Rudolf Piper", time: "00:17:45", context: "The Pravda night", quote: "The party was really so fabulous that it made my career in New York. It's unbelievable. And people still remember. I mean, Anthony Haden-Guest remembers." },
      { episode: "s06e06", who: "James St. James", time: "01:08:43", context: "Dinner at Beige", quote: "I always remember having dinner with Taylor Mead there and Anthony Haden-Guest. And you didn't really see legends like that anymore in the club scene." },
    ],
  },
  // Baby Jane Holzer - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia (read 26 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "baby-jane-holzer": {
    first: "Jane",
    story:
      "Andy Warhol's first superstar: the uptown model he put in his films in 1964, and whom Tom Wolfe named the Girl of the Year. She later collected art and helped finance Kiss of the Spider Woman. At Warhol's memorial at St. Patrick's Cathedral in 1987 James saw her in the front pew.",
    timeline: [
      ["1940", "Born in Palm Beach, Florida, on 23 October"],
      ["1964", "In Andy Warhol's films"],
      ["1978", "On the cover of Interview in August"],
      ["1985", "Helps finance Kiss of the Spider Woman"],
      ["1987", "At Warhol's memorial"],
    ],
    liftedUp: [],
    rooms: ["St. Patrick's Cathedral"],
    also: { heading: "In the front pew", names: ["Viva", "Brigid Berlin", "Keith Haring", "Francesco Clemente"] },
    said: [
      { episode: "s01e03", who: "James St. James", time: "00:41:42", context: "The front pew", quote: "Viva, Baby Jane Holzer and Brigid Polk were in the front pew with Keith Haring, Jean-Michel Basquiat and Francesco Clemente." },
    ],
  },
  // Bob Gruen - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia (read 26 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "bob-gruen": {
    first: "Bob",
    story:
      "The rock photographer who shot John Lennon in his New York City T-shirt, and the New York Dolls, Tina Turner, the Clash and the Sex Pistols. He was a friend of the downtown bands too: he brought Ace Frehley of Kiss to see Miss Guy's Toilet Boys, and he bought one of Tish and Snooky's handmade T-shirts.",
    timeline: [
      ["1945", "Born in New York City on 23 October"],
      ["1970", "Photographs Ike and Tina Turner"],
      ["1974", "John Lennon in the New York City T-shirt"],
    ],
    liftedUp: [],
    rooms: [],
    also: { heading: "Friend of", names: ["Miss Guy", "Tish & Snooky", "Ace Frehley"] },
    said: [
      { episode: "s03e10", who: "Miss Guy", time: "00:42:41", context: "Look who came", quote: "Bob Gruen brought Ace Frehley from Kiss to see us play. We started getting a lot of press." },
      { episode: "s05e10", who: "Tish & Snooky", time: "00:18:35", context: "The original", quote: "I think Bob Gruen bought the original one that I made because they were all handmade." },
    ],
  },
  // Bret Easton Ellis - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia (read 26 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "bret-easton-ellis": {
    first: "Bret",
    story:
      "The author of Less Than Zero and American Psycho, one of the Literary Brat Pack with Jay McInerney. When Lincoln Palsgrove IV describes MK, the art-filled club in an old bank, that is the crowd he sees. Cat Marnell read his novels so many times that she hears them in her own writing.",
    timeline: [
      ["1964", "Born in Los Angeles on 7 March"],
      ["1985", "Less Than Zero"],
      ["1991", "American Psycho"],
      ["2023", "The Shards"],
    ],
    liftedUp: [],
    rooms: ["MK"],
    also: { heading: "The crowd", names: ["Jay McInerney", "Cat Marnell"] },
    said: [
      { episode: "s06e06", who: "Lincoln Palsgrove IV", time: "00:50:13", context: "The MK crowd", quote: "It was very art focused. I'm thinking like Bret Easton Ellis type of crowd, Jay McInerney." },
      { episode: "s03e09", who: "Cat Marnell", time: "00:11:58", context: "Over and over", quote: "But his books, I read them so many times in my life that I know that my writing is derivative." },
    ],
  },
  // Dan Aykroyd - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia (read 26 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "dan-aykroyd": {
    first: "Dan",
    story:
      "The Canadian comedian of Saturday Night Live and Ghostbusters, and one half of the Blues Brothers with John Belushi. The two kept a hole-in-the-wall bar downtown, right above Canal Street, with drums and amps set up for whoever came by. They also parked the Bluesmobile outside to watch Tish and Snooky sing with the Sic F*cks.",
    timeline: [
      ["1952", "Born in Ottawa, Canada, on 1 July"],
      ["1975", "In the first cast of Saturday Night Live"],
      ["1980", "The Blues Brothers"],
      ["1984", "Ghostbusters"],
    ],
    liftedUp: [],
    rooms: [],
    also: { heading: "With", names: ["John Belushi", "Tish & Snooky", "Richard Boch"] },
    said: [
      { episode: "s02e11", who: "Richard Boch", time: "00:28:24", context: "The Blues Brothers bar", quote: "And we went down to the Blues Brothers Bar on Varick or Hudson Street, wherever the hell it was, right above Canal Street." },
      { episode: "s05e10", who: "Tish & Snooky", time: "00:42:33", context: "Out front", quote: "With Dan Aykroyd, and they'd park the Bluesmobile outside in front and come in." },
    ],
  },
  // Daniel Lismore - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia (read 26 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "daniel-lismore": {
    first: "Daniel",
    story:
      "The British artist who dresses as living sculpture, in couture, chainmail, armour and things he has found; Vogue called him England's most eccentric dresser. He started out hosting club nights in London. When James asks who is left to follow Isabella Blow and Anna Piaggi, his is one of the first names.",
    timeline: [
      ["1984", "Born in Bournemouth on 24 December"],
      ["2019", "Gives a TED talk on living as art"],
      ["2022", "His touring museum show comes home to Coventry"],
    ],
    liftedUp: [],
    rooms: [],
    also: { heading: "On James's list", names: ["Daphne Guinness", "Lynn Yaeger", "Patrick McDonald", "Boy George"] },
    said: [
      { episode: "s04e01", who: "James St. James", time: "00:45:39", context: "Independent thinkers", quote: "I look to see who the great independent thinkers are out there now. And I see Daniel Lismore. I see, you know, Boy George, Lynn Yaeger." },
      { episode: "s04e06", who: "James St. James", time: "00:12:03", context: "Who do we have now?", quote: "Well, we have Daphne Guinness. We have Daniel Lismore. We have Patrick McDonald. We have you." },
    ],
  },
  // Darren Star - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia (read 26 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "darren-star": {
    first: "Darren",
    story:
      "The creator of Beverly Hills, 90210, Melrose Place and Sex and the City. Sarah Jessica Parker brought Patricia Field in to meet him after the pilot, and Field dressed the show from then on. Susan Seidelman, who directed that pilot, knew hardly any of his earlier shows; she read the script and went with her gut.",
    timeline: [
      ["1961", "Born in Potomac, Maryland, on 25 July"],
      ["1990", "Beverly Hills, 90210"],
      ["1998", "Sex and the City"],
      ["2020", "Emily in Paris"],
    ],
    liftedUp: [],
    rooms: [],
    also: { heading: "In the story", names: ["Patricia Field", "Sarah Jessica Parker", "Susan Seidelman"] },
    said: [
      { episode: "s03e01", who: "Patricia Field", time: "00:41:13", context: "The meeting", quote: "And Sarah Jessica brought me in to meet Darren Star. And it worked out well for the opening credits when we shot that little tulle skirt." },
      { episode: "s04e09", who: "Susan Seidelman", time: "01:02:57", context: "The script", quote: "I read the script and I said, this is good. This is different." },
    ],
  },
  // David Guetta - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia (read 26 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "david-guetta": {
    first: "David",
    story:
      "The French DJ and producer of When Love Takes Over and Titanium, voted the world's number one several times. Rudolf Piper knew him long before the arenas: when Rudolf moved from New York to Paris, Guetta was one of his house DJs at Les Bains Douches.",
    timeline: [
      ["1967", "Born in Paris on 7 November"],
      ["2009", "When Love Takes Over, with Kelly Rowland"],
      ["2011", "Voted number one in the DJ Mag Top 100"],
    ],
    liftedUp: [],
    rooms: ["Les Bains Douches"],
    also: { heading: "Hired by", names: ["Rudolf Piper"] },
    said: [
      { episode: "s01e07", who: "Rudolf Piper", time: "00:50:25", context: "The house DJ", quote: "And that's when David Guetta, for instance, was one of my DJs at Bains Douches and other spaces, and he was basically a house DJ there." },
    ],
  },
  // Diane von Fürstenberg - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia (read 26 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "diane-von-fu-rstenberg": {
    first: "Diane",
    story:
      "The Belgian-born designer of the wrap dress, and for a while a princess: she married Egon von Furstenberg in 1969 and kept the name. William Norwich says she told him he was never more vibrant than when he wrote his society column. Cat Marnell wore her dresses too, cut short for the clubs.",
    timeline: [
      ["1946", "Born in Brussels on 31 December"],
      ["1969", "Marries Egon von Furstenberg"],
      ["1974", "The wrap dress"],
    ],
    liftedUp: [],
    rooms: [],
    also: { heading: "In the story", names: ["Egon von Furstenberg", "William Norwich"] },
    said: [
      { episode: "s06e08", who: "William Norwich", time: "00:35:36", context: "Most vibrant", quote: "Diane von Furstenberg said to me about a year ago, she said, I think you were your most vibrant when you wrote that column." },
      { episode: "s06e08", who: "William Norwich", time: "00:36:16", context: "His answer", quote: "And I said to her, I was vibrant for you." },
    ],
  },
  // Drew Barrymore - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia (read 26 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "drew-barrymore": {
    first: "Drew",
    story:
      "The actress of E.T., Charlie's Angels and The Wedding Singer, and now a talk-show host, from the old Barrymore acting family. In the 1990s she was one of the stars James remembers at Squeezebox, the rock and roll drag night where Miss Guy was the DJ.",
    timeline: [
      ["1975", "Born in Culver City, California, on 22 February"],
      ["1982", "E.T. the Extra-Terrestrial"],
      ["1990s", "In the crowd at Squeezebox"],
      ["2020", "The Drew Barrymore Show"],
    ],
    liftedUp: [],
    rooms: ["Squeezebox"],
    also: { heading: "In the same crowd", names: ["Miss Guy", "John Waters", "Debbie Harry", "Joan Jett"] },
    said: [
      { episode: "s03e10", who: "James St. James", time: "00:40:25", context: "The Squeezebox crowd", quote: "I always remember seeing John Waters, Drew Barrymore, Juliette Lewis." },
    ],
  },
  // Erik Estrada - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia (read 26 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "erik-estrada": {
    first: "Erik",
    story:
      "Ponch, the motorcycle officer of the television series CHiPs. When Nikki Haskell and Egon von Furstenberg gave a party at the Underground every Friday night, one of the big dinners was for him. Michelle Visage remembers his name from her acting school in New York, where he was one of its two famous graduates.",
    timeline: [
      ["1949", "Born in New York City on 16 March"],
      ["1977", "CHiPs starts; he plays Ponch until 1983"],
      ["1980s", "Nikki Haskell's party for him at the Underground"],
    ],
    liftedUp: [],
    rooms: ["Underground"],
    also: { heading: "Hosts", names: ["Nikki Haskell", "Egon von Furstenberg"] },
    said: [
      { episode: "s02e04", who: "Nikki Haskell", time: "00:23:58", context: "Every Friday night", quote: "Egon and I gave a party every Friday night at the Underground, and it would either be for a movie premiere or I gave a party for Erik Estrada." },
      { episode: "s02e01", who: "Michelle Visage", time: "00:07:37", context: "The famous graduates", quote: "I think it was Tyne Daly and Erik Estrada, and their claim to fame, nobody else." },
    ],
  },
  // Gwen Stefani - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia (read 26 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "gwen-stefani": {
    first: "Gwen",
    story:
      "The singer of No Doubt and Hollaback Girl, who started her fashion label L.A.M.B. in 2003. Two people from the New York clubs helped make her look: Zaldy was head consultant for L.A.M.B., and Danilo, the hairdresser who taught Richie Rich to airbrush wigs, does her hair.",
    timeline: [
      ["1969", "Born in Fullerton, California, on 3 October"],
      ["1995", "Tragic Kingdom with No Doubt"],
      ["2003", "Starts L.A.M.B."],
      ["2004", "Love. Angel. Music. Baby."],
    ],
    liftedUp: [],
    rooms: [],
    also: { heading: "Her look", names: ["Zaldy", "Danilo"] },
    said: [
      { episode: "s04e04", who: "James St. James", time: "00:00:52", context: "Zaldy and L.A.M.B.", quote: "He was the head consultant for Gwen Stefani's L.A.M.B. designs." },
      { episode: "s04e08", who: "Richie Rich", time: "00:17:02", context: "Danilo", quote: "Danilo, who does now Gwen Stefani's hair, like did Mugler and Coty, I met him through Dimitri." },
    ],
  },
  // Jerry Hall - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia (read 26 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "jerry-hall": {
    first: "Jerry",
    story:
      "The tall Texan who became one of the most famous models of the 1970s, the mermaid on Roxy Music's Siren. Antonio Lopez put her in the window of Fiorucci with Pat Cleveland, live, to model the clothes. Joey Arias worked in the shop and says nobody had seen that before.",
    timeline: [
      ["1956", "Born in Gonzales, Texas, on 2 July"],
      ["1975", "The mermaid on the cover of Roxy Music's Siren"],
      ["1970s", "A live model in Fiorucci's window"],
      ["1980", "In Urban Cowboy"],
    ],
    liftedUp: [],
    rooms: ["Fiorucci"],
    also: { heading: "In the window", names: ["Pat Cleveland", "Antonio Lopez", "Joey Arias"] },
    said: [
      { episode: "s01e10", who: "Joey Arias", time: "00:13:13", context: "In the window", quote: "And then he would put Pat Cleveland, Jerry Hall, in the window to model the look." },
      { episode: "s01e10", who: "Joey Arias", time: "00:13:32", context: "The first live windows", quote: "So that became the first windows of Fiorucci of live mannequins. So no one ever saw that before." },
    ],
  },
  // John Travolta - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia (read 26 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "john-travolta": {
    first: "John",
    story:
      "Tony Manero of Saturday Night Fever, Danny in Grease, Vincent in Pulp Fiction. Peter Gatien remembers sitting nervously at a table of New York club owners, one of them from 2001 Odyssey, the Brooklyn disco where the film was shot. When Area did its Disco theme, Jeffrey Strouth was John Travolta on the dance floor.",
    timeline: [
      ["1954", "Born in Englewood, New Jersey, on 18 February"],
      ["1977", "Saturday Night Fever"],
      ["1978", "Grease"],
      ["1994", "Pulp Fiction"],
    ],
    liftedUp: [],
    rooms: ["Area"],
    also: { heading: "In the story", names: ["Jeffrey Strouth", "Peter Gatien", "Eric Goode"] },
    said: [
      { episode: "s03e06", who: "Eric Goode", time: "00:28:04", context: "Area's Disco theme", quote: "He was John Travolta for the disco theme on the dance floor, and he was a fabulous caterpillar." },
      { episode: "s01e04", who: "Peter Gatien", time: "00:10:28", context: "The club in the film", quote: "I think it was called 2001 Space. The one the John Travolta movie was shot at." },
    ],
  },
  // Johnny Rotten - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia (read 26 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "johnny-rotten": {
    first: "John",
    story:
      "John Lydon, singer of the Sex Pistols and then of Public Image Ltd. In London he teased Jayne County, she teased him right back, and they were friends from then on. One night some men were threatening him and he came over to her; she stood in front of them until it passed.",
    timeline: [
      ["1956", "Born in London on 31 January"],
      ["1975", "Joins the Sex Pistols as Johnny Rotten"],
      ["1977", "Never Mind the Bollocks, Here's the Sex Pistols"],
      ["1978", "Starts Public Image Ltd"],
    ],
    liftedUp: [],
    rooms: [],
    also: { heading: "Friend of", names: ["Jayne County"] },
    said: [
      { episode: "s02e02", who: "Jayne County", time: "00:52:10", context: "The only woman", quote: "Somebody had interviewed him and he said that Wayne County would be the only woman he would ever marry. And he was just being funny though." },
      { episode: "s02e02", who: "Jayne County", time: "00:52:41", context: "The rescue", quote: "I was standing kind of in front of them. They're not gonna bother you. Just ignore them." },
    ],
  },
  // Katy Perry - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia (read 26 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "katy-perry": {
    first: "Katy",
    story:
      "The Californian singer of I Kissed a Girl, Teenage Dream and Firework. For the Met Gala of 2019, on the theme of camp, she came as a lit chandelier. Michael Schmidt built the dress with his team of women and the designer Jeremy Scott, and made it something a person could walk in.",
    timeline: [
      ["1984", "Born in Santa Barbara, California, on 25 October"],
      ["2010", "Teenage Dream"],
      ["2019", "Comes to the Met Gala as a chandelier"],
    ],
    liftedUp: [],
    rooms: [],
    also: { heading: "Dressed by", names: ["Michael Schmidt", "Jeremy Scott"] },
    said: [
      { episode: "s02e06", who: "Michael Schmidt", time: "01:03:25", context: "The Met Gala", quote: "I had done several things for the Met Gala. I did Katy Perry's chandelier." },
      { episode: "s02e06", who: "James St. James", time: "01:03:31", context: "How to wear a chandelier", quote: "You know how to make a chandelier wearable and you don't have to have a giant battery pack sticking on her back." },
    ],
  },
  // Lene Lovich - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia (read 26 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "lene-lovich": {
    first: "Lene",
    story:
      "The new wave singer of Lucky Number, with the long plaits she first tied up at art school to keep them out of the clay. Born in Detroit and grown up in Hull, she played Studio 54 in 1981, and Richard Boch, who mostly stayed downtown, went up to see her. Years later Michael Schmidt brought her over from London to play Squeezebox.",
    timeline: [
      ["1949", "Born in Detroit on 30 March"],
      ["1979", "Lucky Number reaches number three in the UK"],
      ["1981", "Plays Studio 54; the concert is filmed"],
      ["1990s", "Plays Squeezebox"],
    ],
    liftedUp: [],
    rooms: ["Squeezebox", "Studio 54"],
    also: { heading: "Brought over by", names: ["Michael Schmidt"] },
    said: [
      { episode: "s02e06", who: "Michael Schmidt", time: "00:58:24", context: "At Squeezebox", quote: "Like Joan Jett, or I brought Lene Lovich over from London." },
      { episode: "s02e11", who: "Richard Boch", time: "00:44:13", context: "At Studio 54", quote: "You know, maybe Lene Lovich actually played at Studio 54. I went to that." },
    ],
  },
  // Marisa Berenson - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia (read 26 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "marisa-berenson": {
    first: "Marisa",
    story:
      "The model and actress of Death in Venice, Cabaret and Barry Lyndon, granddaughter of the designer Elsa Schiaparelli and one of the faces of Studio 54's best years. James sees her in Nikki Haskell's old television tapes, with Liza and Halston, everybody just being themselves. He also has her in his diary of Andy Warhol's memorial.",
    timeline: [
      ["1971", "Death in Venice"],
      ["1972", "Cabaret"],
      ["1975", "Barry Lyndon"],
      ["1980s", "On The Nikki Haskell Show"],
      ["1987", "At Andy Warhol's memorial"],
    ],
    liftedUp: [],
    rooms: [],
    also: { heading: "In the time capsule", names: ["Nikki Haskell", "Liza Minnelli", "Halston"] },
    said: [
      { episode: "s02e04", who: "James St. James", time: "00:54:28", context: "The time capsule", quote: "It's such a time capsule of that period where you just have Marisa Berenson and Liza and Halston and everybody who are just there being themselves and being natural." },
    ],
  },
  // Martin Scorsese - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia (read 26 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "martin-scorsese": {
    first: "Martin",
    story:
      "The director of Mean Streets, Taxi Driver and Goodfellas, born and raised in New York. His films are how the guests explain what things felt like: Ann Magnuson's first visit to New York was pure Mean Streets, and Bebe Buell says walking into a club with Led Zeppelin was like that scene in Goodfellas, straight through the kitchen.",
    timeline: [
      ["1942", "Born in New York City on 17 November"],
      ["1973", "Mean Streets"],
      ["1976", "Taxi Driver"],
      ["1990", "Goodfellas"],
    ],
    liftedUp: [],
    rooms: [],
    also: { heading: "His films in their stories", names: ["Ann Magnuson", "Bebe Buell"] },
    said: [
      { episode: "s04e10", who: "Ann Magnuson", time: "00:11:15", context: "Welcome to New York", quote: "A welcome wagon for New York City at that time, which was very, very much like Scorsese's Mean Streets and Midnight Cowboy." },
      { episode: "s04e03", who: "Bebe Buell", time: "00:53:48", context: "With Led Zeppelin", quote: "Have you ever watched Goodfellas? You know what it was like when they would walk into a club with the wife and that scene in Goodfellas? There you go." },
    ],
  },
  // Michael Economy - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from artbook.com (Pansy Beat) and the episodes (read 26 Dec 2026);
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "michael-economy": {
    first: "Michael",
    story:
      "The artist who published Pansy Beat, the black-and-white fanzine of New York's gay and drag clubs: five issues in 1989 and 1990. Linda Simpson says he told her My Comrade was an influence. The issues later came back as a book, one of those that bring the era round again, says Larry Tee.",
    timeline: [
      ["1989", "Publishes the first Pansy Beat"],
      ["1990", "The fifth and last issue"],
    ],
    liftedUp: [],
    rooms: [],
    also: { heading: "In the zine network", names: ["Linda Simpson", "Vaginal Davis", "Bruce LaBruce"] },
    said: [
      { episode: "s02e09", who: "Linda Simpson", time: "00:37:14", context: "The zine network", quote: "They were influenced by My Comrade. I mean, Michael Economy, who was editor, said so." },
      { episode: "s03e08", who: "Larry Tee", time: "00:06:41", context: "The book", quote: "They are recycling that whole era so thoroughly with these new books, and there's a Michael Economy book, and there's a Linda Simpson book." },
    ],
  },
  // Missy Elliott - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia (read 26 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "missy-elliott": {
    first: "Missy",
    story:
      "The rapper, singer and producer of Get Ur Freak On and Work It. She was one of the first to wear Zuzii, Larry Tee's clothes line, in her videos, and other rappers followed. Raja also remembers her coming through Peanuts, the Los Angeles club where Raja was starting out.",
    timeline: [
      ["1971", "Born in Portsmouth, Virginia, on 1 July"],
      ["1997", "Supa Dupa Fly"],
      ["2001", "Get Ur Freak On"],
      ["2002", "Work It"],
    ],
    liftedUp: [],
    rooms: ["Peanuts"],
    also: { heading: "In the story", names: ["Larry Tee", "Raja"] },
    said: [
      { episode: "s03e08", who: "Larry Tee", time: "01:04:12", context: "In the videos", quote: "And that was like when Missy Elliott started wearing our clothes in the videos." },
      { episode: "s06e04", who: "Raja", time: "00:39:19", context: "At Peanuts", quote: "So many things happened at Peanuts. I remember meeting celebrities. And I think Missy Elliott came through." },
    ],
  },
  // Paige Powell - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia (read 26 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "paige-powell": {
    first: "Paige",
    story:
      "She left a job at the Portland zoo for New York in 1980, sold advertising for Interview and rose to associate publisher. She showed Jean-Michel Basquiat's paintings in a friend's empty apartment, photographed the whole crowd, and was Andy Warhol's constant companion in his last years. Christopher Makos says everybody had their personal Andy, and she had hers.",
    timeline: [
      ["1950", "Born; grows up in Portland, Oregon"],
      ["1981", "Starts at Interview"],
      ["1983", "Shows Jean-Michel Basquiat in an empty apartment"],
      ["1984", "First show of her photographs, at Beulah Land"],
      ["1994", "Goes home to Portland"],
    ],
    liftedUp: [],
    rooms: ["Interview Magazine"],
    also: { heading: "In the Warhol years", names: ["Andy Warhol", "Jean-Michel Basquiat", "Christopher Makos", "Sally Randall"] },
    said: [
      { episode: "s05e06", who: "Christopher Makos", time: "00:41:23", context: "Her personal Andy", quote: "And of course, everybody has their personal Andy. You know, Bob has his Andy. Fred Hughes had his Andy. Natasha Grenfell had her Andy. Paige Powell has hers." },
    ],
  },
  // Pat Cleveland - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia (read 26 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "pat-cleveland": {
    first: "Pat",
    story:
      "One of the first Black supermodels, who danced down the runway instead of walking: the Josephine Baker of the international runways. Antonio Lopez had her model live in the window of Fiorucci with Jerry Hall. Dustin Pittman's pictures have her at Studio 54, with Liza, Iman and André Leon Talley.",
    timeline: [
      ["1950", "Born in New York City on 23 June"],
      ["1973", "Walks in the Battle of Versailles fashion show"],
      ["1970s", "A live model in Fiorucci's window, and at Studio 54"],
    ],
    liftedUp: [],
    rooms: ["Fiorucci", "Studio 54"],
    also: { heading: "With", names: ["Jerry Hall", "Antonio Lopez", "Iman", "Dustin Pittman"] },
    said: [
      { episode: "s01e10", who: "Joey Arias", time: "00:13:13", context: "In the window", quote: "And then it was Antonio Lopez who was the first one who became the artistic director. And then he would put Pat Cleveland, Jerry Hall, in the window." },
      { episode: "s04e05", who: "James St. James", time: "00:36:02", context: "At Studio 54", quote: "Tell us about just hanging with Liza and André Leon Talley and Pat Cleveland and Iman and just everybody there that you have photos of." },
    ],
  },
  // R. Couri Hay - people pages sweep, living quick pass (Lisa, 21 Dec 2026: "All the way"). Facts from Wikipedia (read 26 Dec 2026) and the episodes;
  // quotes from the episode transcripts. Roll-out (works, videos) to follow.
  "r-couri-hay": {
    first: "Couri",
    story:
      "The gossip columnist and publicist who started at Andy Warhol's Interview. Michael Musto names him as one of the people who brought uptown and downtown together. His Upper East Side townhouse was full of Charles James gowns and huge pieces of art, and Christopher Comp still remembers walking in.",
    timeline: [
      ["1970s", "Contributing editor at Interview"],
      ["1980s", "Plans parties at Studio 54"],
      ["1985", "Boy George's 24th birthday party in his townhouse"],
    ],
    liftedUp: [],
    rooms: ["Interview Magazine", "Studio 54"],
    also: { heading: "In the story", names: ["Michael Musto", "Christopher Comp"] },
    said: [
      { episode: "s01e02", who: "Michael Musto", time: "00:17:40", context: "Uptown meets downtown", quote: "R. Couri Hay, I think, was one of the people who kind of brought uptown and downtown together." },
      { episode: "s05e07a", who: "Christopher Comp", time: "00:16:32", context: "The townhouse", quote: "So he had this Upper East Side townhouse that was filled with Charles James gowns and just huge pieces of, you know, masters that should be in museums." },
    ],
  },
};
