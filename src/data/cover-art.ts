// Cover art & posters (Lisa, 24 Nov 2026: "we should add a category cover art & posters to library"): a Library shelf of the
// artwork itself - record sleeves, film posters, TV title cards and the real club flyers, tickets and invitations - each
// with its credit and, where the sleeve's or poster's credits name them, who designed it (src/data/made-by.ts).
// Nothing new is downloaded here: it gathers the pictures already hosted on the site (src/data/library-covers.ts,
// src/data/work-covers.json and src/data/club-tickets.ts), so every new cover or ticket lands on the shelf by itself.
// Left out: band photos, logos, stills and book or magazine covers (those sit on their own shelves), pictures drawn for
// the AFTERPARTY, and the Boy Bar photo (Jillian Jonas and Village Preservation approved it for the Clubs page only).
import { toItem, type ArtPiece, type CollectionItem, type Shelf } from "./collections";
import { CLUB_TICKETS, JUKEBOX_PICTURES, MORE_PIECES, type ClubTicket } from "./club-tickets";
import { entityBySlug, entityFor, slugify, type Entity } from "./entities";
import { allCovers } from "./library-covers";
import { MADE_BY } from "./made-by";

/** The shelves of the category, in this order. */
export const ART_SHELVES: Shelf[] = [
  { key: "sleeves", label: "Record sleeves" },
  { key: "posters", label: "Film posters" },
  { key: "title-cards", label: "TV title cards" },
  { key: "club-pieces", label: "Club flyers & tickets" },
];
type ArtGroup = "sleeves" | "posters" | "title-cards" | "club-pieces";

// What the credit says the picture is -> its row. A poster for a TV show or a record joins that row.
function groupOf(credit: string, e: Entity): ArtGroup | undefined {
  if (/^(Sleeve|Sheet music cover)\b/.test(credit)) return "sleeves";
  if (/^Poster\b/.test(credit))
    return e.category === "TV" ? "title-cards" : e.category === "Music" ? "sleeves" : "posters";
  if (/^(Title card|Podcast art)\b/.test(credit)) return "title-cards";
  return undefined;
}

// Only well-documented design roles: the sleeve's or poster's own credits.
const DESIGN =
  /designed the (cover|sleeve|poster|artwork)|shot the cover|cover (art|photo)|poster/i;
const designersOf = (name: string): string[] =>
  (MADE_BY[name] ?? []).filter((m) => DESIGN.test(m.role)).map((m) => m.name);

function piece(
  e: Entity,
  shelf: ArtGroup,
  art: Omit<ArtPiece, "designers" | "page">,
  name = e.name,
  page = e.slug,
): CollectionItem {
  return {
    ...toItem(e, shelf, [e.category]),
    name,
    art: { ...art, page, designers: designersOf(e.name) },
  };
}

const fromCovers: CollectionItem[] = allCovers().flatMap(([name, c]) => {
  const e = entityFor(name);
  const group = e && c.kind === "book" ? groupOf(c.credit, e) : undefined;
  if (!e || !group) return [];
  const what =
    c.credit.match(/^(Sleeve|Poster|Title card|Sheet music cover|Podcast art)/)?.[1] ?? "Cover";
  return [piece(e, group, { src: c.src, piece: what, credit: c.credit }, name)];
});

// Club pieces: the real flyers, tickets, cards and posters (never a photo, never a picture drawn for the AFTERPARTY).
const realPiece = (t: ClubTicket) => !/^Photo:|drawn for the AFTERPARTY/i.test(t.credit);

/** What a club piece was for, who made it and who is on it (Lisa, 24 Nov 2026: "who created it for what and who else was
 *  involved"), only as the piece itself and its archive listing say - no guesses. Keyed by club slug + "ticket" (the Clubs
 *  ticket picture) or "jukebox" (the Jukebox picture). Names with an A–Z card link to it on the page. */
export type ClubPieceFacts = { forWhat: string; madeBy: { role: string; name: string }[]; onIt: string[]; date?: string };
export const CLUB_PIECES: Record<string, ClubPieceFacts> = {
  "xenon:ticket": { forWhat: "Everybody Hates Punk, Tad Shaffer's costume party at Xenon, 124 West 43rd Street, Sunday 29 October 1978 at 10 pm - costume a must, music by Larry Rossiello", date: "29 Oct 1978", madeBy: [{ role: "Threw the party", name: "Tad Shaffer" }], onIt: ["Xenon"] },
  "cbgb:ticket": { forWhat: "Blondie's three nights at CBGB, 17, 18 and 19 June 1976", date: "June 1976", madeBy: [], onIt: ["Blondie", "Debbie Harry"] },
  "max-s-kansas-city:ticket": { forWhat: "Theoretical Girls at Max's Kansas City, Wednesday 31 January, midnight - three xeroxes pasted into one flyer", date: "1979", madeBy: [], onIt: ["Theoretical Girls"] },
  "sound-factory:ticket": { forWhat: "The Sound Factory's Halloween costume party at 116 Crosby Street, 31 October 1988 - the year before the club opened on West 27th Street", date: "31 Oct 1988", madeBy: [{ role: "Drew it (his dancing skeletons)", name: "Keith Haring" }], onIt: ["Keith Haring", "Junior Vasquez"] },
  "danceteria:ticket": { forWhat: "A drink at Danceteria", date: "Early 1980s", madeBy: [], onIt: [] },
  "area:ticket": { forWhat: "The release party of Malcolm McLaren's Swamp Thing at Area, Halloween 1985", date: "31 Oct 1985", madeBy: [{ role: "Sent the invitation", name: "Johnny Dynell" }, { role: "Sent the invitation", name: "Nick Egan" }], onIt: ["Malcolm McLaren"] },
  "mudd-club:ticket": { forWhat: "A street poster for the Mudd Club: \"Did you say the Mudd Club is free!! 227-7777\"", date: "1979", madeBy: [{ role: "Made the poster", name: "Fernando Natalici" }], onIt: [] },
  "limelight:ticket": { forWhat: "A night at Limelight, Wednesday 2 October 1985", date: "2 Oct 1985", madeBy: [{ role: "Took the photo", name: "David LaChapelle" }], onIt: [] },
  "palladium:ticket": { forWhat: "Dianne Brill's \"Pinup Girl!\" birthday party at the Palladium", madeBy: [{ role: "Produced the party", name: "Rudolf Piper" }], onIt: ["Dianne Brill"] },
  "tunnel:ticket": { forWhat: "Ultra Violet's \"The Last Supper\" in the Tunnel's Chandelier Room", date: "22 Sep 1988", madeBy: [], onIt: ["Ultra Violet"] },
  "club-57:ticket": { forWhat: "Club 57 at 57 St. Mark's Place: a smiling woman holding a Heinz-style \"Club 57\" label", date: "Early 1980s", madeBy: [], onIt: [] },
  "pyramid-club:ticket": { forWhat: "\"Born to Be a Wild Night\", the Pyramid's benefit for Wendy Wild", date: "1995", madeBy: [], onIt: ["Wendy Wild", "Brian Butterick", "John Sex", "Lady Bunny", "Deee-Lite", "Joey Arias"] },
  "paradise-garage:ticket": { forWhat: "Vito and Roman's Charivari Christmas Party at the Paradise Garage, 84 King Street - a car stub and claim check", date: "12 Dec 1984", madeBy: [{ role: "Threw the party", name: "Charivari" }], onIt: [] },
  "les-bains-douches:ticket": { forWhat: "Joy Division's only concert in France, at the Bains-Douches, 7 rue du Bourg-l'Abbé, Tuesday 18 December 1979 at 20h30 - entry 40 francs, ticket no. 00194. The night was recorded and came out as Les Bains Douches 18 December 1979", date: "18 Dec 1979", madeBy: [], onIt: ["Joy Division"] },
  "studio-54:ticket": { forWhat: "Free entry to Studio 54: the silver and gold logo on a black card", madeBy: [], onIt: [] },
  "mudd-club:jukebox": { forWhat: "\"Here's Mudd in Your Ears\": a night of readings and music at the Mudd Club", date: "1981", madeBy: [], onIt: ["Nancy Reilly", "Cookie Mueller", "Chris Kraus", "Avant Squares"] },
  "palladium:extra1": { forWhat: "The Palladium party for Andy Warhol and Jean-Michel Basquiat's \"Paintings\" show at Tony Shafrazi Gallery", date: "14 Sep 1985", madeBy: [{ role: "Took the photo", name: "Michael Halsband" }], onIt: ["Andy Warhol", "Jean-Michel Basquiat"] },
  "palladium:extra2": { forWhat: "Boy George's birthday party at the Palladium - dress black", date: "14 Jun 1985", madeBy: [], onIt: ["Boy George"] },
  "palladium:extra3": { forWhat: "Holly Woodlawn's 40th birthday at the Palladium", date: "1986", madeBy: [{ role: "Made the insert", name: "Andy Warhol" }], onIt: ["Holly Woodlawn"] },
  "palladium:extra4": { forWhat: "Keith Haring's Third Annual Party of Life at the Palladium", date: "21 May 1986", madeBy: [{ role: "Made it", name: "Keith Haring" }], onIt: [] },
  "palladium:extra5": { forWhat: "Random House's publication party for Michael Musto's book \"Downtown\", with Gabriel Rotello's Downtown Follies", date: "28 May 1986", madeBy: [], onIt: ["Michael Musto", "John Kelly", "Tish & Snooky"] },
  "palladium:extra6": { forWhat: "A homecoming party for Madonna at the Palladium", date: "1985", madeBy: [], onIt: ["Madonna"] },
  "palladium:extra7": { forWhat: "A Grace Jones night at the Palladium", date: "20 Dec 1985", madeBy: [], onIt: ["Grace Jones"] },
  "palladium:extra8": { forWhat: "Dianne Brill's Men's Club at the Palladium", date: "1986", madeBy: [], onIt: ["Dianne Brill"] },
  "palladium:extra9": { forWhat: "Nikki Haskell's birthday at the Palladium, with a performance by Cindy Birdsong, formerly of the Supremes", date: "c. 1986", madeBy: [{ role: "Made the drawing", name: "LeRoy Neiman" }], onIt: ["Nikki Haskell", "Cindy Birdsong"] },
  "palladium:extra10": { forWhat: "Michael Alig's Filthy Mouth Contest at the Palladium", date: "1987", madeBy: [], onIt: ["Michael Alig"] },
  "palladium:extra11": { forWhat: "Liberace and The Rockettes, with Dancing Waters - the night saluting Liberace while he played Radio City", date: "1986", madeBy: [], onIt: ["Liberace", "The Rockettes"] },
  "palladium:extra12": { forWhat: "\"Fabulous Fantasy\" saluting Liberace and the Rockettes, produced by Jeffrey Sanker, presented by Steven Cohn, music by Robbie Leslie", date: "19 Oct 1986", madeBy: [], onIt: ["Liberace"] },
  "palladium:extra13": { forWhat: "Jean Paul Gaultier's evening at the Palladium with a Gaultier look-alike contest - the winner was flown to Paris to model in his show", date: "18 Feb 1987", madeBy: [], onIt: ["Jean Paul Gaultier"] },
  "palladium:extra14": { forWhat: "Drag-Aid, an AIDS research benefit hosted by Divine, Harvey Fierstein and others", date: "1986", madeBy: [], onIt: ["Divine", "Harvey Fierstein"] },
  "palladium:extra15": { forWhat: "Steven Cohn's Mother's Day Party, a Palladium Sunday, with a live show by The Weather Girls and music by Robbie Leslie", date: "11 May 1986", madeBy: [], onIt: ["The Weather Girls"] },
  "studio-54:extra1": { forWhat: "The party at Studio 54 for the first issue of Anton Perich's NIGHT magazine", date: "1 Aug 1978", madeBy: [{ role: "Made the art", name: "Victor Hugo" }, { role: "Published NIGHT", name: "Anton Perich" }], onIt: [] },
  "studio-54:extra2": { forWhat: "The first issue of NIGHT magazine, a Studio 54 special", date: "Sep 1978", madeBy: [{ role: "Published it", name: "Anton Perich" }], onIt: ["Rod Stewart", "Alana Hamilton", "Patti Hansen", "Huntington Hartford"] },
  "studio-54:extra3": { forWhat: "Europa's Fall Fashion Show Party at Studio 54", date: "22 Oct 1979", madeBy: [], onIt: [] },
  "studio-54:extra4": { forWhat: "Grace Jones' single \"Warm Leatherette\" - a paper mask of her face handed out at Studio 54", date: "c. 1980", madeBy: [{ role: "Made the picture", name: "Richard Bernstein" }], onIt: ["Grace Jones"] },
  "studio-54:extra5": { forWhat: "Malcolm McLaren's Bow Wow Wow party at Studio 54 - the record was the invitation", date: "30 Sep 1981", madeBy: [{ role: "Presented it", name: "Jim Fouratt" }, { role: "Presented it", name: "Rudolf Piper" }], onIt: ["Bow Wow Wow", "Malcolm McLaren"] },
  "studio-54:extra6": { forWhat: "Berlin Night at Studio 54, with Malaria and Nina Hagen", date: "7 Oct 1981", madeBy: [{ role: "Presented it", name: "Jim Fouratt" }, { role: "Presented it", name: "Rudolf Piper" }], onIt: ["Nina Hagen", "Malaria!"] },
  "studio-54:extra7": { forWhat: "Heaven 17's first and only show in the USA, a Modern Classix night at Studio 54", date: "11 Nov 1981", madeBy: [{ role: "Presented it", name: "Jim Fouratt" }, { role: "Presented it", name: "Rudolf Piper" }], onIt: ["Heaven 17"] },
  "studio-54:extra8": { forWhat: "Nona Hendryx and Mink DeVille, a Modern Classix night at Studio 54", date: "1981", madeBy: [{ role: "Presented it", name: "Jim Fouratt" }, { role: "Presented it", name: "Rudolf Piper" }], onIt: ["Nona Hendryx", "Mink DeVille"] },
  "studio-54:extra9": { forWhat: "A Franklin Furnace benefit at Studio 54 with Larry Rivers and the East 13th St. Band", date: "2 Apr 1982", madeBy: [{ role: "Made the drawing", name: "Larry Rivers" }], onIt: ["Larry Rivers"] },
  "studio-54:extra10": { forWhat: "FLIP Original American Clothing's second-anniversary midnight fashion show at Studio 54", date: "c. 1983", madeBy: [], onIt: ["Grandmaster Flash", "The Furious Five"] },
  "studio-54:extra11": { forWhat: "A Studio 54 sticker with the club's logo", date: "early 1980s", madeBy: [], onIt: [] },
  "studio-54:extra12": { forWhat: "A Studio 54 party for Madonna's sold-out tour, \"Desperately Seeking Madonna\"", date: "1985", madeBy: [], onIt: ["Madonna"] },
  "studio-54:extra13": { forWhat: "Jacques Morali's bash for two new songs, the Village People's \"Sex Over the Phone\" and April's \"Boys Come & Go\", both live, presented by WPLJ-FM", date: "15 Jun 1985", madeBy: [], onIt: ["Village People", "Jacques Morali"] },
  "studio-54:extra14": { forWhat: "\"Party Party\" at Studio 54 in honor of Nikki Haskell, \"The Queen of Parties\"", date: "1985", madeBy: [], onIt: ["Nikki Haskell"] },
  "limelight:extra1": { forWhat: "Alan Rish's engagement party for Teri Toye and Steven Meisel, in the club's first month", date: "14 Nov 1983", madeBy: [], onIt: ["Teri Toye", "Steven Meisel"] },
  "limelight:extra2": { forWhat: "The premiere party of Howard Brookner's film Burroughs at the Limelight", date: "1983", madeBy: [{ role: "Made the film", name: "Howard Brookner" }], onIt: ["William S. Burroughs"] },
  "limelight:extra3": { forWhat: "A complimentary drink at the Limelight - New York, London, Chicago", date: "early 1980s", madeBy: [], onIt: [] },
  "limelight:extra4": { forWhat: "Street Style VIPS, a Fashion Moda night with Walter Steading", date: "1984", madeBy: [], onIt: ["Walter Steading"] },
  "limelight:extra5": { forWhat: "Divine live at the Limelight", date: "1984", madeBy: [], onIt: ["Divine"] },
  "limelight:extra6": { forWhat: "Ann Magnuson's heavy-metal spoof band Vulcan Death Grip", date: "1984", madeBy: [], onIt: ["Ann Magnuson"] },
  "limelight:extra7": { forWhat: "Gallery Yves Arman's Marcel Duchamp night at the Limelight", date: "1984", madeBy: [], onIt: ["Marcel Duchamp"] },
  "limelight:extra8": { forWhat: "George Caroll Whipple's Carnaval in Rio party", date: "1984", madeBy: [], onIt: [] },
  "limelight:extra9": { forWhat: "Marisol's birthday party", date: "1984", madeBy: [], onIt: ["Marisol"] },
  "limelight:extra10": { forWhat: "William S. Burroughs' 70th birthday party", date: "6 Feb 1984", madeBy: [{ role: "Made the card", name: "Carl Apfelschnitt" }], onIt: ["William S. Burroughs"] },
  "limelight:extra11": { forWhat: "Video screenings at the Limelight", date: "12 Jun 1984", madeBy: [], onIt: [] },
  "limelight:extra12": { forWhat: "H.R. Giger and Ridley Scott's Dune night", date: "1984", madeBy: [{ role: "Made the art", name: "H.R. Giger" }], onIt: [] },
  "limelight:extra13": { forWhat: "Trey Speegle's birthday celebration, given by Alan Rish", date: "1984", madeBy: [{ role: "Took the photo", name: "Josef Astor" }], onIt: ["Trey Speegle"] },
  "limelight:extra14": { forWhat: "Grace Jones' party for Conan the Destroyer", date: "1984", madeBy: [], onIt: ["Grace Jones"] },
  "limelight:extra15": { forWhat: "Willi Smith's Fashionable Fast-Food Uniforms show", date: "29 Aug 1984", madeBy: [{ role: "Showed the uniforms", name: "Willi Smith" }], onIt: ["Willi Smith"] },
  "limelight:extra16": { forWhat: "Susanne Bartsch's New London in New York fashion show, with Vivienne Westwood", date: "1984", madeBy: [], onIt: ["Susanne Bartsch", "Vivienne Westwood"] },
  "limelight:extra17": { forWhat: "Maripol's Maripolitan night", date: "mid-1980s", madeBy: [], onIt: ["Maripol"] },
  "limelight:extra18": { forWhat: "White Trash leaves London, with Marilyn", date: "1985", madeBy: [], onIt: ["Marilyn"] },
  "limelight:extra19": { forWhat: "Miss Animal X's wedding to Mark Hartley", date: "1985", madeBy: [], onIt: [] },
  "limelight:extra20": { forWhat: "A Susanne Bartsch party", date: "1985", madeBy: [], onIt: ["Susanne Bartsch"] },
  "limelight:extra21": { forWhat: "Dances Sacred and Profane, Mark and Dan Jury's film, with Fakir Musafar", date: "1985", madeBy: [], onIt: ["Fakir Musafar"] },
  "limelight:extra22": { forWhat: "The publication party of Norman Parkinson's book Would You Let Your Daughter?, with a Susanne Bartsch fashion show", date: "27 Nov 1985", madeBy: [], onIt: ["Norman Parkinson", "Susanne Bartsch"] },
  "limelight:extra23": { forWhat: "John Sex's hair show", date: "1985", madeBy: [], onIt: ["John Sex"] },
  "limelight:extra24": { forWhat: "Summer Sunglasses, a fashion night", date: "1985", madeBy: [], onIt: ["Dianne Brill", "Issey Miyake"] },
  "limelight:extra25": { forWhat: "The publication party of Terence Sellers' The Correct Sadist", date: "21 Nov 1985", madeBy: [{ role: "Made the drawing", name: "Carl Apfelschnitt" }], onIt: ["Terence Sellers"] },
  "limelight:extra26": { forWhat: "Hairdo Heaven: Highlights in Hairdo History", date: "1985", madeBy: [], onIt: ["Joey Arias", "Katy K"] },
  "limelight:extra27": { forWhat: "St George and the Dragon, with John Kelly", date: "1985", madeBy: [], onIt: ["John Kelly"] },
  "limelight:extra28": { forWhat: "Morris Katz, the world's fastest painter", date: "1985", madeBy: [], onIt: [] },
  "limelight:extra29": { forWhat: "Le Papier, Andy Anderson's paper fashion show", date: "1985", madeBy: [], onIt: ["Andy Anderson"] },
  "limelight:extra30": { forWhat: "Gabriel Rotello's Downtown Divas", date: "16 May 1985", madeBy: [{ role: "Put it on", name: "Gabriel Rotello" }], onIt: ["Debbie Cole", "Michael Musto", "Holly Woodlawn", "Cookie Mueller", "Tish and Snooky", "Katy K"] },
  "limelight:extra31": { forWhat: "Dali and Gala's Mad Tea Party", date: "c. 1985", madeBy: [], onIt: ["Ann Magnuson", "Joey Arias"] },
  "limelight:extra32": { forWhat: "Complete Havoc!", date: "1986", madeBy: [], onIt: [] },
  "limelight:extra33": { forWhat: "Baci Italiani, an evening of Italian songs", date: "9 Mar 1986", madeBy: [], onIt: ["Joey Arias"] },
  "limelight:extra34": { forWhat: "A party for the Archive of Contemporary Music", date: "1986", madeBy: [{ role: "Made the poster", name: "Mark Kostabi" }], onIt: ["Laurie Anderson"] },
  "limelight:extra35": { forWhat: "The launch of TELLUS #13, the audio cassette magazine", date: "1986", madeBy: [{ role: "Presented it", name: "Joseph Nechvatal" }], onIt: [] },
  "limelight:extra36": { forWhat: "Willy DeVille's birthday", date: "1986", madeBy: [], onIt: ["Willy DeVille"] },
  "limelight:extra37": { forWhat: "Art Against Apartheid, a benefit", date: "Feb 1986", madeBy: [], onIt: ["Jean-Michel Basquiat", "Afrika Bambaataa"] },
  "limelight:extra38": { forWhat: "It's Springtime for Das Furlines, with Wendy Wild", date: "14 Apr 1986", madeBy: [], onIt: ["Wendy Wild"] },
  "limelight:extra39": { forWhat: "The Guiding Lite, bad music videos with Carlo McCormick and Karen Finley", date: "1986", madeBy: [], onIt: ["Carlo McCormick", "Karen Finley"] },
  "limelight:extra40": { forWhat: "Emanon - The Baby Beat Box", date: "1986", madeBy: [{ role: "Made the drawing", name: "Keith Haring" }], onIt: [] },
  "limelight:extra41": { forWhat: "A tribute to Dinah Prince", date: "2 Jun 1986", madeBy: [], onIt: ["Holly Woodlawn", "John Sex"] },
  "limelight:extra42": { forWhat: "Clayton Patterson at the Limelight", date: "1987", madeBy: [{ role: "Made the card", name: "Clayton Patterson" }], onIt: [] },
  "limelight:extra43": { forWhat: "A benefit for the 4th Coney Island Mermaid Parade", date: "1987", madeBy: [], onIt: ["Lady Bunny", "Holly Woodlawn", "John Sex", "Wendy Wild"] },
  "limelight:extra44": { forWhat: "007, a party", date: "1988", madeBy: [], onIt: ["John Sex"] },
  "limelight:extra45": { forWhat: "Timothy Leary at the Limelight", date: "1990", madeBy: [], onIt: ["Timothy Leary"] },
  "limelight:extra46": { forWhat: "The Voluptuous Horror of Karen Black", date: "1990", madeBy: [], onIt: ["Kembra Pfahler"] },
  "limelight:extra47": { forWhat: "Queer Nation presents the voguing superstars of Paris Is Burning", date: "1991", madeBy: [], onIt: ["Paris Is Burning"] },
  "limelight:extra48": { forWhat: "A photography night with Stephan Lupino, Eric Kroll and Garry Gross", date: "1991", madeBy: [], onIt: [] },
  "limelight:extra49": { forWhat: "Dancing into Pride Weekend, with the One Nation Under God screening", date: "1991", madeBy: [], onIt: [] },
  "limelight:extra50": { forWhat: "Jayne County live, with DJs Larry Tee and Tennessee", date: "21 Nov 1992", madeBy: [], onIt: ["Jayne County", "Larry Tee"] },
  "limelight:extra51": { forWhat: "Tom Jones and the Legendary Pink Dots at Communion", date: "May 1993", madeBy: [], onIt: ["Tom Jones"] },
  "limelight:extra52": { forWhat: "Colette's House of Olympia", date: "1999", madeBy: [], onIt: ["Colette"] },
  "palladium:jukebox": { forWhat: "The Palladium, 23 November 1985 - his brushstroke poster", date: "23 Nov 1985", madeBy: [{ role: "Made the poster", name: "Roy Lichtenstein" }], onIt: [] },
  "boy-bar:jukebox": { forWhat: "The opening party of Boybar at 15 St. Marks Place - the back of the card is his photograph of the bar", date: "1984", madeBy: [{ role: "Took the photo", name: "Georges Piette" }], onIt: [] },
  "club-57:jukebox": { forWhat: "John Savas's (later Johnny Dynell) disco performance and dance party at Club 57", date: "1979", madeBy: [], onIt: ["Johnny Dynell"] },
};

const clubPiece = (slug: string, t: ClubTicket, which: string): CollectionItem[] => {
  const e = entityBySlug[slug];
  if (!e || !realPiece(t)) return [];
  const [what] = t.credit.split(/ - (?=[^-]+$)/);
  const facts = CLUB_PIECES[`${slug}:${which}`];
  const item = piece(
    e,
    "club-pieces",
    { src: t.src, piece: what ?? t.credit, credit: t.credit, href: t.href, alt: t.alt, w: t.w, h: t.h },
    e.name,
    `${slug}-${slugify(what ?? which)}`.slice(0, 80).replace(/-+$/, ""),
  );
  // The people who made a club piece are on its card too (the sleeves get theirs from made-by.ts).
  if (facts && item.art) item.art.designers = facts.madeBy.filter((m) => /drew|made|photo/i.test(m.role)).map((m) => m.name);
  return [item];
};
const fromClubs: CollectionItem[] = [
  ...Object.entries(CLUB_TICKETS).flatMap(([slug, t]) => clubPiece(slug, t, "ticket")),
  ...Object.entries(JUKEBOX_PICTURES).flatMap(([slug, t]) => clubPiece(slug, t, "jukebox")),
  ...Object.entries(MORE_PIECES).flatMap(([slug, ts]) => ts.flatMap((t, i) => clubPiece(slug, t, `extra${i + 1}`))),
];

const byMentions = (a: CollectionItem, b: CollectionItem) =>
  b.mentions - a.mentions || a.name.localeCompare(b.name);

export const coverArt: CollectionItem[] = [...fromCovers, ...fromClubs].sort(byMentions);

/** Every piece by its page slug (/library/art/<page>). */
export const artByPage: Record<string, CollectionItem> = Object.fromEntries(coverArt.map((it) => [it.art!.page, it]));
/** Which CLUB_PIECES entry a club piece is. */
export const clubPieceFacts = (it: CollectionItem): ClubPieceFacts | undefined => {
  if (it.shelf !== "club-pieces") return undefined;
  const extra = (MORE_PIECES[it.slug] ?? []).findIndex((t) => t.src === it.art?.src);
  const which =
    extra >= 0
      ? `extra${extra + 1}`
      : Object.entries(JUKEBOX_PICTURES).some(([s, t]) => s === it.slug && t.src === it.art?.src)
        ? "jukebox"
        : "ticket";
  return CLUB_PIECES[`${it.slug}:${which}`];
};
