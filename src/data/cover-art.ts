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
import { screenBySlug } from "./moving-images";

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
  // A film poster or TV title card of a film or show with its own Moving Images page lives on that page (Lisa, 17 Dec 2026:
  // the two pages said the same thing and Google indexed neither) - see ArtPiece.screen.
  const screen = (group === "posters" || group === "title-cards") && screenBySlug[e.slug] ? e.slug : undefined;
  return [piece(e, group, { src: c.src, piece: what, credit: c.credit, screen }, name)];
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
  "area:extra1": { forWhat: "Joe Dolce, Card, AREA nightclub", date: "1980s", madeBy: [], onIt: [] },
  "area:extra2": { forWhat: "Halloween, Poster", date: "1980s", madeBy: [], onIt: [] },
  "area:extra3": { forWhat: "Details Magazine at AREA, 6-Page Miniature Magazine with Miniature Magnifying glass for viewing", date: "1 Nov 1983", madeBy: [], onIt: [] },
  "area:extra4": { forWhat: "Drink Ticket, Card", date: "1983-86", madeBy: [], onIt: [] },
  "area:extra5": { forWhat: "DETAILS Magazine, Vol. 2 No. 1, 1983, Bill Cunningham's “Fall Collections: New York” and “Plus Paris”", date: "1983", madeBy: [], onIt: ["Bill Cunningham"] },
  "area:extra6": { forWhat: "Matchbook", date: "1983-86", madeBy: [], onIt: [] },
  "area:extra7": { forWhat: "Confinement Invite, Card", date: "18 Apr 1984", madeBy: [], onIt: [] },
  "area:extra8": { forWhat: "After Party for the Exhibition Calligraffiti at Leila Taghinia Milani Gallery, Card", date: "9 May 1984", madeBy: [], onIt: [] },
  "area:extra9": { forWhat: "WilliWear, Artventure, Artist T-Shirts, Benefit for Public Art Fund, Folded Card + RSVP card", date: "16 May 1984", madeBy: [], onIt: [] },
  "area:extra10": { forWhat: "Art + Commerce, Invite for Exhibition with Leibovitz & Mapplethorpe, Printed on Dollar Bill", date: "6 Jun 1984", madeBy: [], onIt: [] },
  "area:extra11": { forWhat: "BAM, Honoring Pina Bausch, with Robert Wilson, Bianca Jagger, Card", date: "20 Jun 1984", madeBy: [], onIt: ["Bianca Jagger"] },
  "area:extra12": { forWhat: "Sports Opening Medal Invite", date: "4 Jul 1984", madeBy: [], onIt: [] },
  "area:extra13": { forWhat: "Sex: Introducing The New Male Contraceptive, Card with Fake Pills Attached", date: "9 Jul 1984", madeBy: [], onIt: [] },
  "area:extra14": { forWhat: "Body Oddities, Card with Nose Ring Attached to Image", date: "23 Jul 1984", madeBy: [], onIt: [] },
  "area:extra15": { forWhat: "Let There Be Religion: Holy Communion Corpus Christi, Card with Actual Communion Wafer", date: "6 Aug 1984", madeBy: [], onIt: [] },
  "area:extra16": { forWhat: "Matchbook Invitation for Fashion Designer Betsey Johnson's Birthday and Her Company's 6 Year Anniversary Party", date: "9 Aug 1984", madeBy: [], onIt: ["Betsey Johnson"] },
  "area:extra17": { forWhat: "Two Events: Status and Door to Door: A Tribute to Salesmen, Card", date: "17 Sep 1984", madeBy: [], onIt: [] },
  "area:extra18": { forWhat: "War, Card with Original Envelope", date: "8 Oct 1984", madeBy: [], onIt: [] },
  "area:extra19": { forWhat: "Antonio Lopez, A Celebration for Kevin, Folded Card", date: "10 Oct 1984", madeBy: [], onIt: ["Antonio Lopez"] },
  "area:extra20": { forWhat: "Fashion, Photo by Michael Halsband, Card", date: "17 Oct 1984", madeBy: [{ role: "Took the photo", name: "Michael Halsband" }], onIt: [] },
  "area:extra21": { forWhat: "Miniature, Small Invite Printed on Business Card with Small Envelope inside Large Envelope", date: "22 Oct 1984", madeBy: [], onIt: [] },
  "area:extra22": { forWhat: "Malcolm McClaren's Madame Butterfly and The Butterfly Ball, Invitation Card with Fan included", date: "24 Oct 1984", madeBy: [], onIt: [] },
  "area:extra23": { forWhat: "Fred Schneider & The Shake Society invite you to Celebrate the Release of Their Record “Monster,” Satirical 4-Page Folded Newspaper", date: "29 Oct 1984", madeBy: [], onIt: ["Fred Schneider"] },
  "area:extra24": { forWhat: "Halloween Invite, Silk Screen Bandana sent in Orange Envelope", date: "31 Oct 1984", madeBy: [], onIt: [] },
  "area:extra25": { forWhat: "Brooklyn Academy of Music, Gifts for The City of New York, Folded Card", date: "7 Nov 1984", madeBy: [], onIt: [] },
  "area:extra26": { forWhat: "Showbiz with Johnny Dynell, Poster", date: "19 Nov 1984", madeBy: [], onIt: [] },
  "area:extra27": { forWhat: "Tous Les Calecons, Customs RSVP Flyer with Envelope", date: "12 Dec 1984", madeBy: [], onIt: [] },
  "area:extra28": { forWhat: "Big Toys, Hosted by Alan Rish and Others, Card", date: "18 Dec 1984", madeBy: [], onIt: ["Alan Rish"] },
  "area:extra29": { forWhat: "Annina Nosei, Stephen Mueller, Card", date: "19 Dec 1984", madeBy: [], onIt: [] },
  "area:extra30": { forWhat: "Grace Jones Invites You to Celebrate Richard Bernstein's Book Megastar, Folded Card", date: "21 Dec 1984", madeBy: [], onIt: ["Grace Jones"] },
  "area:extra31": { forWhat: "Champagne and Continental Breakfast, Card with “Champagne Party Poppers” Bottle and Box", date: "31 Dec 1984", madeBy: [], onIt: [] },
  "area:extra32": { forWhat: "Science Fiction 3-D, Card with 3-D Video Glasses", date: "16 Jan 1985", madeBy: [], onIt: [] },
  "area:extra33": { forWhat: "Bye-Bye Breese: Farewell to the One and Only (Doorman Joe Brese), Card with Gold Sticker", date: "17 Jan 1985", madeBy: [], onIt: [] },
  "area:extra34": { forWhat: "Impulse Magazine, Death Issue, Plastic Bag Invite", date: "25 Jan 1985", madeBy: [], onIt: [] },
  "area:extra35": { forWhat: "AREA Retrospective Pictures from Past Events including Future, Confinement, Suburbia, 3-Fold Card", date: "30 Jan 1985", madeBy: [], onIt: [] },
  "area:extra36": { forWhat: "Party for Werner Herzog's Where The Green Ants Dream, Card with Envelope", date: "5 Feb 1985", madeBy: [], onIt: [] },
  "area:extra37": { forWhat: "Party for The Ramones, Invitation Card with Envelope", date: "6 Feb 1985", madeBy: [], onIt: [] },
  "area:extra38": { forWhat: "Mick Jagger & Mickey Rourke, Interview Magazine party, Folded Card", date: "14 Feb 1985", madeBy: [], onIt: ["Mick Jagger", "Mickey Rourke"] },
  "area:extra39": { forWhat: "Valentine's Party, Photo by E.J. Camp, Poster on Newsprint with Invite Attachment", date: "15 Feb 1985", madeBy: [{ role: "Took the photo", name: "E.J. Camp" }], onIt: [] },
  "area:extra40": { forWhat: "Way Bandy Welcomes Marilyn To NYC, Card with Additional Folded Banner", date: "20 Feb 1985", madeBy: [], onIt: ["Way Bandy", "Marilyn"] },
  "area:extra41": { forWhat: "End World Hunger Now: Benefit for East Africa, Folded Card with Insert", date: "11 Mar 1985", madeBy: [], onIt: [] },
  "area:extra42": { forWhat: "Carnival: Opening Party, Cracker Jack Box with Card", date: "20 Mar 1985", madeBy: [], onIt: [] },
  "area:extra43": { forWhat: "Details Magazine Invite You to Celebrate the Work of Stephan Lupino, With Deborah Turbeville & Annie Flanders, Card", date: "10 Apr 1985", madeBy: [], onIt: ["Stephan Lupino", "Annie Flanders"] },
  "area:extra44": { forWhat: "Party for Marc Jacobs and his Fall/Winter 85′ Sketch Book Collection, Card with Envelope", date: "24 Apr 1985", madeBy: [], onIt: ["Marc Jacobs"] },
  "area:extra45": { forWhat: "Fabrice Fall-Winter Collection, Folded Card with Envelope", date: "2 May 1985", madeBy: [], onIt: [] },
  "area:extra46": { forWhat: "Photo by Michael Halsband at Mr. Chow's, With Jean-Michel Basquiat, Keith Haring, Julian Schnabel and Others, Card with Envelope", date: "8 May 1985", madeBy: [{ role: "Took the photo", name: "Michael Halsband" }], onIt: ["Jean-Michel Basquiat", "Keith Haring", "Julian Schnabel"] },
  "area:extra47": { forWhat: "Body Map, Card with Alcohol Prep Pad and Two Temporary Tattoos", date: "9 May 1985", madeBy: [], onIt: [] },
  "area:extra48": { forWhat: "Randy Schindler and Hamptons Newspaper Magazine, Sunglasses with Invitation Tag", date: "16 May 1985", madeBy: [], onIt: [] },
  "area:extra49": { forWhat: "Thirtieth Anniversary of The Paris Review, 16-Page Booklet with Cartoons by Roz Chast", date: "29 May 1985", madeBy: [{ role: "Drew the cartoons", name: "Roz Chast" }], onIt: [] },
  "area:extra50": { forWhat: "John Lurie & The Lounge Lizards, Card with Envelope", date: "30 May 1985", madeBy: [], onIt: ["John Lurie"] },
  "area:extra51": { forWhat: "Gnarly: Opening Party, Card with Mousetrap and Box", date: "5 Jun 1985", madeBy: [], onIt: [] },
  "area:extra52": { forWhat: "Federico Fellini tribute, Two-Fold Card with Envelope", date: "10 Jun 1985", madeBy: [], onIt: ["Federico Fellini"] },
  "area:extra53": { forWhat: "Breakfast in Bed with Boy George, Invitation Stamped on Pink Napkin", date: "14 Jun 1985", madeBy: [], onIt: ["Boy George"] },
  "area:extra54": { forWhat: "The Ford Models and The Face of The 80's, Folded Card and 3-Fold Illustration by Madeline R. Weeks", date: "17 Jun 1985", madeBy: [{ role: "Drew it", name: "Madeline R. Weeks" }], onIt: [] },
  "area:extra55": { forWhat: "Michael Musto hosts The Opening Night of Vampire Lesbians of Sodom, Card with Envelope", date: "19 Jun 1985", madeBy: [], onIt: ["Michael Musto"] },
  "area:extra56": { forWhat: "Release Party for Bryan Ferry's Album “Boys and Girls,” Small Invite Printed on Business Card with Small Envelope inside Large Envelope", date: "24 Jun 1985", madeBy: [], onIt: ["Bryan Ferry"] },
  "area:extra57": { forWhat: "John Sex, Miss Jean Hill, Folded Card", date: "3 Jul 1985", madeBy: [], onIt: ["John Sex"] },
  "area:extra58": { forWhat: "Mad Max III: Beyond Thunderdone, Two-Fold Card", date: "11 Jul 1985", madeBy: [], onIt: [] },
  "area:extra59": { forWhat: "The Emperor's New Clothes, Invitation Flyer with Envelope", date: "17 Jul 1985", madeBy: [], onIt: [] },
  "area:extra60": { forWhat: "AREA Summer Closing with Maripol, Jeff Vaughan, Le Book Magazine, List of Other NYC Clubs, Card with Envelope", date: "5 Aug 1985", madeBy: [], onIt: ["Maripol"] },
  "area:extra61": { forWhat: "Saks Fifth Avenue, The Fashion Show of the Looks of 85′, Folded Card with Envelope", date: "15 Aug 1985", madeBy: [], onIt: [] },
  "area:extra62": { forWhat: "Tom Watson Watermelon, Party Invitation on Pack of Watermelon Seeds with Envelope", date: "4 Sep 1985", madeBy: [], onIt: [] },
  "area:extra63": { forWhat: "Sting, Folded Card with Envelope", date: "23 Sep 1985", madeBy: [], onIt: ["Sting"] },
  "area:extra64": { forWhat: "Benefit For Haitian Children, Group show with Basquiat, Haring, Warhol, Poster", date: "30 Sep 1985", madeBy: [], onIt: [] },
  "area:extra65": { forWhat: "Mary Wilson, Sergeant Slaughter, Rick Flair, and Others invite you to Wrestlin' at The Garden at AREA, Card", date: "1 Oct 1985", madeBy: [], onIt: [] },
  "area:extra66": { forWhat: "“Yoko Ono Lennon Invites You to Join Her at Area to Celebrate the Dedication of Strawberry Fields,” Card", date: "9 Oct 1985", madeBy: [], onIt: ["Yoko Ono"] },
  "area:extra67": { forWhat: "Psykh III The Musical, With John Kelly, Lettering by Stephen Tashjian (Taboo), Card", date: "11 Oct 1985", madeBy: [{ role: "Did the lettering", name: "Stephen Tashjian" }], onIt: ["John Kelly"] },
  "area:extra68": { forWhat: "Larissa & Bacchus, Pagan Celebration for Marcus Leatherdale's Ritual, 3-Fold Card", date: "15 Oct 1985", madeBy: [], onIt: ["Marcus Leatherdale"] },
  "area:extra69": { forWhat: "Premiere Screening of Andy Warhol's Fifteen Minutes, Don Munroe and Vincent Fremont, Poster", date: "20 Oct 1985", madeBy: [], onIt: ["Andy Warhol", "Don Munroe", "Vincent Fremont"] },
  "area:extra70": { forWhat: "Say Cheese Jean Pagliuso Shoots You For Publication in De Facto Studio No. 1 with Dean Ralston's New Photo Column, Folded Card", date: "6 Nov 1985", madeBy: [], onIt: [] },
  "area:extra71": { forWhat: "Celebrate Nightlife Chroniclers Stephen Saban, Michael Musto, Dinah Prince, Beauregard Houston-Montgomery, Folded Flyer with Envelope", date: "13 Nov 1985", madeBy: [], onIt: ["Stephen Saban", "Michael Musto", "Dinah Prince", "Beauregard Houston-Montgomery"] },
  "area:extra72": { forWhat: "Afterparty for the Exhibition Home Work at Holly Solomon Gallery, 2 Folded Cards", date: "5 Dec 1985", madeBy: [], onIt: [] },
  "area:extra73": { forWhat: "Once Upon a Time, Invitation on Thin Tissue Paper with Gold Tin-Foil and Cardboard Envelope", date: "18 Dec 1985", madeBy: [], onIt: [] },
  "area:extra74": { forWhat: "Jean-Michel Basquiat's and Eric Goode's Birthday Party, Folded Poster", date: "19 Dec 1985", madeBy: [], onIt: ["Jean-Michel Basquiat", "Eric Goode"] },
  "area:extra75": { forWhat: "New Years Eve Party, Invitation on Check from “Bor Shlaw” with Envelope", date: "31 Dec 1985", madeBy: [], onIt: [] },
  "area:extra76": { forWhat: "Soul Boys Presents Soulful Carribean Night, Card", date: "1985", madeBy: [], onIt: [] },
  "area:extra77": { forWhat: "Roland Hagenberg, Rodney Alan Greenblatt, Publishing Party for Eastvillage 86, Card", date: "8 Jan 1986", madeBy: [], onIt: [] },
  "area:extra78": { forWhat: "Larry Fuente, Acid Flashback, Card and Tab in Plastic Envelope", date: "19 Feb 1986", madeBy: [], onIt: [] },
  "area:extra79": { forWhat: "Harvey Wang, Victoria Balfour, William Marrow's Rock Wives, Card", date: "21 Feb 1986", madeBy: [], onIt: [] },
  "area:extra80": { forWhat: "Keith Haring, The 27th Birthday of Juan Dubose, Card", date: "27 Feb 1986", madeBy: [], onIt: ["Keith Haring", "Juan Dubose"] },
  "area:extra81": { forWhat: "Alex & Ada Katz invite you for cocktails following the Whitney Museum opening of Alex Katz, Card", date: "12 Mar 1986", madeBy: [], onIt: [] },
  "area:extra82": { forWhat: "Larry Fuente's “Acid Flash” Installation and Performance, Card with Envelope", date: "26 Mar 1986", madeBy: [], onIt: [] },
  "area:extra83": { forWhat: "Jim Carroll's Publication of “The Book of Nods,” Card", date: "24 Apr 1986", madeBy: [], onIt: [] },
  "area:extra84": { forWhat: "Party for the Exhibition Je Suis le Cahier: The Sketchbooks of Picasso and the 25th Anniversary of Pace Gallery, Folded Card", date: "1 May 1986", madeBy: [], onIt: [] },
  "area:extra85": { forWhat: "Grace Jones & Christian Jones, Folded Card", date: "7 May 1986", madeBy: [], onIt: ["Grace Jones"] },
  "area:extra86": { forWhat: "Civilian Warfare, Kimberly Du Ross, Mark Simpson, Card", date: "23 May 1986", madeBy: [], onIt: [] },
  "area:extra87": { forWhat: "Prizefight, Photos by Dana Buckley & Valerie Shaff, Official Ballot on Three-Fold Card", date: "18 Jun 1986", madeBy: [{ role: "Took the photo", name: "Dana Buckley" }, { role: "Took the photo", name: "Valerie Shaff" }], onIt: [] },
  "area:extra88": { forWhat: "Civilian Warfare Gallery, Grey Organisation, Card", date: "26 Jun 1986", madeBy: [], onIt: [] },
  "area:extra89": { forWhat: "Country, Card with a Handful of Hay and Envelope", date: "30 Jun 1986", madeBy: [], onIt: [] },
  "area:extra90": { forWhat: "Men in Uniform, Card with Envelope", date: "2 Jul 1986", madeBy: [], onIt: [] },
  "area:extra91": { forWhat: "Pain Hurts Wednesday Obsession Night #5, Photo by Victor Vitug, Card with Envelope", date: "9 Jul 1986", madeBy: [{ role: "Took the photo", name: "Victor Vitug" }], onIt: [] },
  "area:extra92": { forWhat: "Greetings from AREA Nightclub, Card", date: "26 Jul 1986", madeBy: [], onIt: [] },
  "area:extra93": { forWhat: "Super Fly: Fulfill Your Champale Wishes and Cadillac Dreams, Card with Envelope", date: "6 Aug 1986", madeBy: [], onIt: [] },
  "area:extra94": { forWhat: "American Highway, Postcard", date: "20 Aug 1986", madeBy: [], onIt: [] },
  "area:extra95": { forWhat: "Matsuda's Premiere of his Spring/Summer 86′ Collection, Folded Card", date: "30 Oct 1986", madeBy: [], onIt: [] },
  "area:extra96": { forWhat: "Childhood, Card with Bubble Gum Cigar announcing “It's a Boy,”", date: "5 Nov 1986", madeBy: [], onIt: [] },
  "area:extra97": { forWhat: "Third Anniversary Party, Card with Envelope", date: "31 Dec 1986", madeBy: [], onIt: [] },
  "area:extra98": { forWhat: "Muscle and Sweat: Wednesday Obsession Night #3, Card and Pill (Steroids: For Animal Use Only) with Envelope", date: "1986", madeBy: [], onIt: [] },
  "area:extra99": { forWhat: "Announcement for the Opening of AREA: \"On the Horizon at Night\", back-page advertisement in DETAILS Magazine Vol. II No. 1", madeBy: [], onIt: [] },
  "area:extra100": { forWhat: "Complimentary Admission, Card", madeBy: [], onIt: [] },
  "area:extra101": { forWhat: "Group Exhibition About AREA, Photo by Michael Halsband, With Jean-Michel Basquiat, Keith Haring, Julian Schnabel and Others, Flyer, The Hole, 2013", date: "2013", madeBy: [{ role: "Took the photo", name: "Michael Halsband" }], onIt: ["Jean-Michel Basquiat", "Keith Haring", "Julian Schnabel"] },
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
  "pyramid-club:extra1": { forWhat: "John Lurie, Arto Lindsay and Tony Norguera, a Monday night at the Pyramid", date: "c. 1980", madeBy: [], onIt: ["John Lurie", "Arto Lindsay"] },
  "pyramid-club:extra2": { forWhat: "The Taylor Mead Show, every Tuesday, with John Giorno and Richard Hell as guests", date: "1982", madeBy: [], onIt: ["Taylor Mead", "John Giorno", "Richard Hell"] },
  "pyramid-club:extra3": { forWhat: "A Crimson Coven, a Two Redheads soiree with DJ Ivan Ivan and Hysterica Passio", date: "1 Dec 1982", madeBy: [], onIt: ["Hysterica Passio"] },
  "pyramid-club:extra4": { forWhat: "Tina L'Hotsky's White Funk Southern Trash Night", date: "1982", madeBy: [], onIt: ["Tina L'Hotsky"] },
  "pyramid-club:extra5": { forWhat: "A Swell Soiree, a midnight reading with Terence Sellers", date: "c. 1982", madeBy: [], onIt: ["Terence Sellers"] },
  "pyramid-club:extra6": { forWhat: "John Sex's Polaroids show", date: "1983", madeBy: [{ role: "Made the photos", name: "John Sex" }], onIt: ["John Sex"] },
  "pyramid-club:extra7": { forWhat: "Jack Smith's performance Impacted Croissants of Outer Space", date: "1983", madeBy: [{ role: "Made the flyer", name: "Jack Smith" }], onIt: ["Jack Smith"] },
  "pyramid-club:extra8": { forWhat: "A week of bands at the Pyramid Cocktail Lounge", date: "c. 1983", madeBy: [], onIt: ["John Lurie", "Arto Lindsay"] },
  "pyramid-club:extra9": { forWhat: "Ballet of the Dolls, a musical parody with music and lyrics by John Epperson (Lypsinka)", date: "1985", madeBy: [{ role: "Wrote it", name: "Lypsinka" }], onIt: ["Lypsinka", "John Kelly"] },
  "pyramid-club:extra10": { forWhat: "Send Lawyers, Guns and Money - an art auction to save the Nolo Contendere gallery", date: "28 Sep 1986", madeBy: [], onIt: ["Martin Wong", "Mark Kostabi"] },
  "pyramid-club:extra11": { forWhat: "Shackwacky with Angel Dean, Lester P. Dray and Lianne Smith", date: "30 Apr 1988", madeBy: [], onIt: [] },
  "pyramid-club:extra12": { forWhat: "The Pyramid's Gay Pride weekend party, Passionfruitmix with Jose Ruiz", date: "28 Jun 1991", madeBy: [], onIt: [] },
  "pyramid-club:extra13": { forWhat: "Girlstown, every Tuesday", madeBy: [], onIt: [] },
  "pyramid-club:extra14": { forWhat: "Mod Tee Pee! with House of Usher and Tiny Lights", madeBy: [], onIt: [] },
  "pyramid-club:extra15": { forWhat: "Bite Like a Kitty", madeBy: [], onIt: [] },
  "pyramid-club:extra16": { forWhat: "Artists Talk on Art: a performance and historical overview of the Pyramid", date: "22 May", madeBy: [{ role: "Made the card", name: "Clayton Patterson" }], onIt: ["Clayton Patterson"] },
  "pyramid-club:extra17": { forWhat: "The Tattoo Society of New York's March photo contest", date: "c. 1990s", madeBy: [{ role: "Wrote it", name: "Clayton Patterson" }], onIt: ["Clayton Patterson"] },
  "pyramid-club:extra18": { forWhat: "The Bullys and the Mud City Manglers, presented by NY Decay and Punk Magazine", date: "2003", madeBy: [{ role: "Drew the card", name: "John Holmstrom" }], onIt: ["Punk Magazine"] },
  "tunnel:extra1": { forWhat: "The private opening of the Basement - Rudolf's Christmas letter to his friends", date: "Dec 1986", madeBy: [], onIt: ["Rudolf Piper"] },
  "tunnel:extra2": { forWhat: "Michael Musto's birthday party, as a front page of the Tunnel Tattler", date: "1986", madeBy: [{ role: "Took the photo", name: "Wolfgang Wesener" }], onIt: ["Michael Musto"] },
  "tunnel:extra3": { forWhat: "Giorno Poetry Systems' record release party for Smack My Crack", date: "1987", madeBy: [], onIt: ["John Giorno", "William S. Burroughs", "Tom Waits", "Butthole Surfers", "Nick Cave", "Diamanda Galás"] },
  "tunnel:extra4": { forWhat: "The world premiere of Nick Zedd's film Police State", date: "28 Nov 1987", madeBy: [{ role: "Made the film", name: "Nick Zedd" }], onIt: ["Nick Zedd"] },
  "tunnel:extra5": { forWhat: "Daze's City of Dreams art exhibition", date: "1987", madeBy: [{ role: "Made the art", name: "Daze" }], onIt: [] },
  "tunnel:extra6": { forWhat: "In With the Out, Out With the In - one month inside Tunnel, a celebration inside the Basement", date: "15 Jan 1987", madeBy: [], onIt: [] },
  "tunnel:extra7": { forWhat: "Rudolf's Thank You, America! party", date: "1987", madeBy: [], onIt: ["Rudolf Piper"] },
  "tunnel:extra8": { forWhat: "The Harmonic Convergence Aztec and Mayan calendar party", date: "Aug 1987", madeBy: [], onIt: [] },
  "tunnel:extra9": { forWhat: "A party for Sara Driver's film Sleepwalk", date: "1987", madeBy: [{ role: "Made the film", name: "Sara Driver" }], onIt: ["Sara Driver"] },
  "tunnel:extra10": { forWhat: "Jane Holzer's party for Rusty Holzer's graduation", date: "1987", madeBy: [], onIt: ["Baby Jane Holzer"] },
  "tunnel:extra11": { forWhat: "The Boring Trophys, a yearly award from the Boring Foundation, in the Chandelier Room", date: "2 Jul 1987", madeBy: [], onIt: [] },
  "tunnel:extra12": { forWhat: "The premiere of David Burns' Club She, with John Sex and Haoui Montaug", date: "8 Feb 1987", madeBy: [], onIt: ["John Sex", "Haoui Montaug"] },
  "tunnel:extra13": { forWhat: "Grey Organisation, Marcus Leatherdale and Maripol for Rudolf", date: "1987", madeBy: [{ role: "Took the photo", name: "Marcus Leatherdale" }], onIt: ["Rudolf Piper", "Maripol"] },
  "tunnel:extra14": { forWhat: "A surprise birthday party for James St. James and Michael Schmidt", date: "1987", madeBy: [], onIt: ["James St. James", "Michael Schmidt", "Michael Musto"] },
  "tunnel:extra15": { forWhat: "Objets Vend'art, a coin-operated art vending machine designed by Ona Lindquist", date: "1987", madeBy: [], onIt: [] },
  "tunnel:extra16": { forWhat: "The Tunnel Wall Mural Series, with Luis Frangella, Gregg Smith, Franc Palaia and Conrad Vogel", date: "1987", madeBy: [], onIt: ["Luis Frangella"] },
  "tunnel:extra17": { forWhat: "Salvador Dalí at Tunnel? An exhibition of Dalí prints, real or forged, and a performance by Joey Arias", date: "24 Mar 1988", madeBy: [], onIt: ["Joey Arias", "Salvador Dalí"] },
  "tunnel:extra18": { forWhat: "Rudolf's 42nd birthday: The Picture of Dorian Gray", date: "1988", madeBy: [], onIt: ["Rudolf Piper"] },
  "tunnel:extra19": { forWhat: "Rockers - Bob Gruen's rock and roll photographs", date: "1988", madeBy: [{ role: "Took the photo", name: "Bob Gruen" }], onIt: ["Bob Gruen"] },
  "tunnel:extra20": { forWhat: "Sexual Humor: Cartoon Imagery, an art show curated by Baird Jones with Basquiat, Haring, Kostabi, Scharf and others", date: "14 Sep 1988", madeBy: [], onIt: ["Baird Jones", "Joey Arias", "Rockets Redglare", "Jean-Michel Basquiat", "Keith Haring", "Kenny Scharf"] },
  "tunnel:extra21": { forWhat: "Art of Fabric, with Jenny Holzer, Keith Haring, Stephen Sprouse, Christo and others", date: "20 Oct 1988", madeBy: [], onIt: ["Marisol", "Rockets Redglare", "Cherry Vanilla", "Stephen Sprouse", "Keith Haring", "Kenny Scharf", "Jenny Holzer"] },
  "tunnel:extra22": { forWhat: "Taylor Mead's homage to Margo Howard-Howard, curated by Baird Jones", date: "5 Oct 1988", madeBy: [], onIt: ["Taylor Mead", "Margo Howard-Howard", "Baird Jones"] },
  "tunnel:extra23": { forWhat: "John Sex's Disco Superfly, the first big bash of 1988", date: "1988", madeBy: [], onIt: ["John Sex"] },
  "tunnel:extra24": { forWhat: "The third annual Filthy Mouth Contest, judged by Michael Musto", date: "1988", madeBy: [], onIt: ["Michael Musto"] },
  "tunnel:extra25": { forWhat: "Life Is Fresh! Crack Is Wack!! - Adam Sands and the Pop Shop host a performance by BIPO", date: "1988", madeBy: [{ role: "Made the art", name: "Keith Haring" }], onIt: ["Keith Haring", "Pop Shop"] },
  "tunnel:extra26": { forWhat: "Prolong Lust! A party to premiere the 1950s films of Irving Klaw", date: "late 1980s", madeBy: [], onIt: ["Irving Klaw"] },
  "tunnel:extra27": { forWhat: "Secret Mondays in a Basement", date: "late 1980s", madeBy: [], onIt: [] },
  "tunnel:extra28": { forWhat: "Figurative Works, an exhibition of figurative paintings curated by Marie Hines", date: "8 Jul 1992", madeBy: [], onIt: [] },
  "tunnel:extra29": { forWhat: "Kenny Scharf's Cosmic Cavern, with Susanne Bartsch, Maripol and Cindy Sherman", date: "1995", madeBy: [{ role: "Made the art", name: "Kenny Scharf" }], onIt: ["Kenny Scharf", "Susanne Bartsch", "Maripol", "Cindy Sherman"] },
  "danceteria:extra1": { forWhat: "The opening of Jim Fouratt and Rudolf's Danceteria on 30 West 21st Street, with Rough Trade and R.E.M.", date: "4 Feb 1982", madeBy: [], onIt: ["Jim Fouratt", "Rudolf Piper", "R.E.M."] },
  "danceteria:extra2": { forWhat: "Colette's Beautiful Dreamer benefit party at the first Danceteria", date: "8 Oct 1980", madeBy: [{ role: "Made the art", name: "Colette" }], onIt: ["Colette"] },
  "danceteria:extra3": { forWhat: "Yuki Watanabe's Museum of the Night IV, with Ikue Mori's ensemble", date: "1981", madeBy: [], onIt: ["Yuki Watanabe", "Ikue Mori"] },
  "danceteria:extra4": { forWhat: "The September programme: Kenneth Anger, James White, ESG and more", date: "Sep 1981", madeBy: [], onIt: ["Kenneth Anger", "James White", "ESG"] },
  "danceteria:extra5": { forWhat: "Colette's art on stage", date: "1982", madeBy: [{ role: "Made the art", name: "Colette" }], onIt: ["Colette"] },
  "danceteria:extra6": { forWhat: "The New Museum's Extended Sensibilities party, with Divine", date: "1982", madeBy: [], onIt: ["Divine"] },
  "danceteria:extra7": { forWhat: "BOMB magazine's publishing party", date: "30 Nov 1982", madeBy: [], onIt: [] },
  "danceteria:extra8": { forWhat: "Haoui Montaug's No Entiendes", date: "1982", madeBy: [], onIt: ["Haoui Montaug"] },
  "danceteria:extra9": { forWhat: "Zippy the Pinhead night with Bill Griffith", date: "1982", madeBy: [{ role: "Drew Zippy", name: "Bill Griffith" }], onIt: ["Bill Griffith"] },
  "danceteria:extra10": { forWhat: "New Wave Nostalgia Night with Tom Goodkind, Lenny Kaye and Roberta Bayley", date: "1982", madeBy: [], onIt: ["Tom Goodkind", "Lenny Kaye", "Roberta Bayley"] },
  "danceteria:extra11": { forWhat: "No Reservations, with Brian Saltern and Patricia Field", date: "1982", madeBy: [], onIt: ["Brian Saltern", "Patricia Field"] },
  "danceteria:extra12": { forWhat: "Sleepless Nights, with John Lurie, Gary Panter and Haoui Montaug", date: "1982", madeBy: [], onIt: ["John Lurie", "Gary Panter", "Haoui Montaug"] },
  "danceteria:extra13": { forWhat: "Ziegfield Girls, with Animal X, Nico and Klaus Nomi", date: "1982", madeBy: [], onIt: ["Animal X", "Nico", "Klaus Nomi"] },
  "danceteria:extra14": { forWhat: "Two If By Sea, Patricia Field and Brian Saltern's party with Animal X", date: "1982", madeBy: [], onIt: ["Patricia Field", "Brian Saltern", "Animal X"] },
  "danceteria:extra15": { forWhat: "R.T. Firefly, Inroads and Jon Waine, with William Pope.L and Franc Palaia", date: "Nov-Dec 1982", madeBy: [], onIt: ["William Pope.L", "Franc Palaia"] },
  "danceteria:extra16": { forWhat: "The Stranger Than Paradise screening party, with Jim Jarmusch, John Lurie and the Lounge Lizards", date: "1982", madeBy: [{ role: "Made the film", name: "Jim Jarmusch" }], onIt: ["Jim Jarmusch", "John Lurie", "Eszter Balint"] },
  "danceteria:extra17": { forWhat: "Haoui Montaug's No Entiendes, with a party for Gary Panter", date: "1982", madeBy: [], onIt: ["Haoui Montaug", "Gary Panter"] },
  "danceteria:extra18": { forWhat: "Strange Party, with Klaus Nomi and Tseng Kwong Chi", date: "1982", madeBy: [], onIt: ["Klaus Nomi", "Tseng Kwong Chi"] },
  "danceteria:extra19": { forWhat: "The performances of 21-25 April", date: "Apr 1982", madeBy: [], onIt: [] },
  "danceteria:extra20": { forWhat: "The performances of 14-18 April, with R.E.M.", date: "Apr 1982", madeBy: [], onIt: ["R.E.M."] },
  "danceteria:extra21": { forWhat: "Redtape magazine's Double Summer Issue release party", date: "1983", madeBy: [], onIt: [] },
  "danceteria:extra22": { forWhat: "Daze's Hip Hop Art Explosion", date: "1983", madeBy: [{ role: "Made the art", name: "Daze" }], onIt: ["Daze"] },
  "danceteria:extra23": { forWhat: "Colette's invitation", date: "1983", madeBy: [{ role: "Made the art", name: "Colette" }], onIt: ["Colette"] },
  "danceteria:extra24": { forWhat: "A Cuban orchestra and Yello", date: "1983", madeBy: [], onIt: ["Yello"] },
  "danceteria:extra25": { forWhat: "Baird Jones' 28th birthday, hosted by Johnny Rotten", date: "1983", madeBy: [], onIt: ["Baird Jones", "Johnny Rotten"] },
  "danceteria:extra26": { forWhat: "The party for the premiere of Laurie Anderson's United States, Parts I-IV", date: "6 Feb 1983", madeBy: [], onIt: ["Laurie Anderson", "John Lurie"] },
  "danceteria:extra27": { forWhat: "Sue Coe's book signing for How to Commit Suicide in South Africa", date: "1983", madeBy: [{ role: "Made the art", name: "Sue Coe" }], onIt: ["Sue Coe"] },
  "danceteria:extra28": { forWhat: "Haoui Montaug's No Entiendes", date: "1983", madeBy: [], onIt: ["Haoui Montaug"] },
  "danceteria:extra29": { forWhat: "Ann Magnuson's Pulsallama", date: "1983", madeBy: [], onIt: ["Ann Magnuson", "Pulsallama"] },
  "danceteria:extra30": { forWhat: "The Whitney Museum's after-party for its comics show: Chester Gould, George Herriman, R. Crumb, Keith Haring", date: "1983", madeBy: [], onIt: ["Keith Haring", "R. Crumb"] },
  "danceteria:extra31": { forWhat: "Rudolf presents Antonia and the Operators", date: "1983", madeBy: [], onIt: ["Rudolf Piper", "Antonia and the Operators"] },
  "danceteria:extra32": { forWhat: "Elvira: spend the weekend with me", date: "1983", madeBy: [], onIt: ["Elvira"] },
  "danceteria:extra33": { forWhat: "Haoui Montaug's No Entiendes: The Endless Cocktail Party, drawn by Serge Clerc", date: "1983", madeBy: [{ role: "Drew it", name: "Serge Clerc" }], onIt: ["Haoui Montaug"] },
  "danceteria:extra34": { forWhat: "Sade Adu's Danceteria card", date: "1983", madeBy: [], onIt: ["Sade"] },
  "danceteria:extra35": { forWhat: "A Christopher Makos night", date: "1983", madeBy: [{ role: "Took the photo", name: "Christopher Makos" }], onIt: ["Christopher Makos"] },
  "danceteria:extra36": { forWhat: "3 Teens Kill 4 and Konk", date: "Aug 1983", madeBy: [], onIt: ["3 Teens Kill 4", "Konk", "David Wojnarowicz"] },
  "danceteria:extra37": { forWhat: "A celebration of the Lower East Side galleries: Civilian Warfare, Fun Gallery, Nature Morte, P.P.O.W", date: "Sep 1983", madeBy: [], onIt: [] },
  "danceteria:extra38": { forWhat: "1000 balloons released from the roof, with designs by 100 artists", date: "1983", madeBy: [], onIt: [] },
  "danceteria:extra39": { forWhat: "The world premiere benefit party for Nick Zedd's Geek Maggot Bingo", date: "1983", madeBy: [{ role: "Made the film", name: "Nick Zedd" }], onIt: ["Nick Zedd"] },
  "danceteria:extra40": { forWhat: "The Fastest Show on Earth: 100 performances in 30 minutes, with Richard Hambleton, Stephen Sprouse and Haoui Montaug", date: "1983", madeBy: [], onIt: ["Richard Hambleton", "Stephen Sprouse", "Haoui Montaug", "Kwok Mang Ho"] },
  "danceteria:extra41": { forWhat: "Dutchie's debut: Amish fashion", date: "1983", madeBy: [], onIt: [] },
  "danceteria:extra42": { forWhat: "Mermaids on Heroin, with Joey Arias, Klaus Nomi and Brian Damage", date: "1983", madeBy: [], onIt: ["Joey Arias", "Klaus Nomi", "Brian Damage"] },
  "danceteria:extra43": { forWhat: "A benefit party for International Graffiti Times", date: "1984", madeBy: [], onIt: [] },
  "danceteria:extra44": { forWhat: "Redtape magazine's Art Damaged release party", date: "1984", madeBy: [], onIt: [] },
  "danceteria:extra45": { forWhat: "Redtape magazine's White Lies release party, with Certain General", date: "28 Aug 1984", madeBy: [], onIt: ["Certain General"] },
  "danceteria:extra46": { forWhat: "Bobby G's party", date: "1984", madeBy: [{ role: "Drew it", name: "Bobby G" }], onIt: ["Bobby G"] },
  "danceteria:extra47": { forWhat: "The East Village Look - Again! A fashion show and an art show", date: "11 Oct 1984", madeBy: [], onIt: [] },
  "danceteria:extra48": { forWhat: "Tuff City", date: "1984", madeBy: [], onIt: [] },
  "danceteria:extra49": { forWhat: "Marguerite Van Cook and James Romberger's Ground Zero Time Capsule", date: "1984", madeBy: [], onIt: ["Marguerite Van Cook", "James Romberger"] },
  "danceteria:extra50": { forWhat: "Stefano Castronovo's Fashion Impersonators", date: "1984", madeBy: [], onIt: ["Stefano Castronovo"] },
  "danceteria:extra51": { forWhat: "Fashion Moda's Art for Someone Else's Home", date: "1984", madeBy: [], onIt: [] },
  "danceteria:extra52": { forWhat: "Haoui Montaug's No Entiendes", date: "1984", madeBy: [], onIt: ["Haoui Montaug"] },
  "danceteria:extra53": { forWhat: "Haoui Montaug's No Entiendes", date: "1984", madeBy: [], onIt: ["Haoui Montaug"] },
  "danceteria:extra54": { forWhat: "The Debutantes for a Better Society Spring Ball", date: "1984", madeBy: [], onIt: [] },
  "danceteria:extra55": { forWhat: "A country and western benefit, with Michael J. Stewart and Ned Sublette", date: "1984", madeBy: [], onIt: ["Michael J. Stewart", "Ned Sublette"] },
  "danceteria:extra56": { forWhat: "The Black Designers' Collective", date: "1984", madeBy: [], onIt: [] },
  "danceteria:extra57": { forWhat: "The Pleasure Dome, Dianne Brill and Rudolf's party for Holly Johnson and Frankie Goes to Hollywood", date: "1984", madeBy: [], onIt: ["Dianne Brill", "Rudolf Piper", "Frankie Goes to Hollywood"] },
  "danceteria:extra58": { forWhat: "Balls and Convict Fame Cult, with Keiko Bonk", date: "1984", madeBy: [], onIt: ["Keiko Bonk"] },
  "danceteria:extra59": { forWhat: "Afrikan Abstrakts", date: "18 Feb 1984", madeBy: [], onIt: [] },
  "danceteria:extra60": { forWhat: "I Don't Go Out Much Anymore, a show in the Congo Bill room", date: "Mar 1984", madeBy: [], onIt: [] },
  "danceteria:extra61": { forWhat: "John Sex and i-D magazine", date: "1984", madeBy: [], onIt: ["John Sex"] },
  "danceteria:extra62": { forWhat: "Editions EG's release party for Arto Lindsay's Ambitious Lovers and their album Envy", date: "1984", madeBy: [], onIt: ["Arto Lindsay", "Brian Eno"] },
  "danceteria:extra63": { forWhat: "Glitz and Glamour, with John Sex and Katy K", date: "24 Mar 1984", madeBy: [], onIt: ["John Sex", "Katy K"] },
  "danceteria:extra64": { forWhat: "Dear John: Rites of Exegesis for the Paradigm of the Lost Cause, with Lydia Lunch and Ven Yu", date: "4 Oct 1984", madeBy: [], onIt: ["Lydia Lunch"] },
  "danceteria:extra65": { forWhat: "Dry Ireland, a group show with David Wojnarowicz, Richard Hambleton, Greer Lankton and others", date: "1984", madeBy: [{ role: "Made the cover", name: "Holly Anderson" }], onIt: ["David Wojnarowicz", "Richard Hambleton", "Greer Lankton"] },
  "danceteria:extra66": { forWhat: "The East Village Eye's 5th anniversary party", date: "1984", madeBy: [{ role: "Made the cover", name: "Futura" }], onIt: ["Futura"] },
  "danceteria:extra67": { forWhat: "Life as a Non-Stop Soap Opera!, with Christopher Makos, John Sex, Rudolf and Ruth Warrick", date: "27 Apr 1984", madeBy: [], onIt: ["Christopher Makos", "John Sex", "Rudolf Piper", "Ruth Warrick"] },
  "danceteria:extra68": { forWhat: "Redtape magazine's Art Damaged release party, with Greer Lankton and David Wojnarowicz", date: "1984", madeBy: [{ role: "Drew it", name: "Michael Roman" }], onIt: ["Greer Lankton", "David Wojnarowicz"] },
  "danceteria:extra69": { forWhat: "As Seen on TV!, weekly video nights curated by John Sanborn and Claire Wilson", date: "1984", madeBy: [], onIt: ["John Sanborn"] },
  "danceteria:extra70": { forWhat: "Danceteria's 2nd birthday party", date: "Feb 1984", madeBy: [], onIt: [] },
  "danceteria:extra71": { forWhat: "Mermaid Robot", date: "1984", madeBy: [], onIt: [] },
  "danceteria:extra72": { forWhat: "Mermaids on the Run, in the Congo Bill room", date: "1984", madeBy: [], onIt: [] },
  "danceteria:extra73": { forWhat: "New York Glamour, a fashion show by Natasha", date: "1984", madeBy: [], onIt: ["Natasha"] },
  "danceteria:extra74": { forWhat: "Straight to Hell: Boys' Night Out", date: "1984", madeBy: [], onIt: [] },
  "danceteria:extra75": { forWhat: "Congo Bill's Heat Wave: the Gaylords Carnival", date: "1984", madeBy: [], onIt: [] },
  "danceteria:extra76": { forWhat: "Danceteria's 2nd birthday week, every night listed - an ad in the East Village Eye", date: "Feb 1984", madeBy: [], onIt: ["The Lounge Lizards", "Bo Diddley", "Johnny Dynell"] },
  "danceteria:extra77": { forWhat: "Joey Arias and Ann Magnuson present Dali and Gala", date: "1985", madeBy: [], onIt: ["Joey Arias", "Ann Magnuson"] },
  "danceteria:extra78": { forWhat: "ABC No Rio's Dinero book party", date: "1985", madeBy: [], onIt: [] },
  "danceteria:extra79": { forWhat: "The Family!, with Joey Arias as Charlie and Ann Magnuson as Squeaky", date: "1985", madeBy: [], onIt: ["Joey Arias", "Ann Magnuson"] },
  "danceteria:extra80": { forWhat: "John Sex in concert", date: "c. 1985", madeBy: [], onIt: ["John Sex"] },
  "danceteria:extra81": { forWhat: "Haoui Montaug presents Jesus Christ Superstar, the lip-sync opera", date: "1985", madeBy: [], onIt: ["Haoui Montaug", "Sally Randall"] },
  "danceteria:extra82": { forWhat: "Eric Stanton's opening in the Congo Bill room", date: "1985", madeBy: [{ role: "Made the art", name: "Eric Stanton" }], onIt: ["Eric Stanton"] },
  "danceteria:extra83": { forWhat: "Peter Ily Huemer's film The Impossible Mission", date: "1985", madeBy: [{ role: "Made the film", name: "Peter Ily Huemer" }], onIt: [] },
  "danceteria:extra84": { forWhat: "PMRC Night: Vacuum Bag and Das Damen", date: "3 Apr 1986", madeBy: [], onIt: ["Das Damen"] },
  "danceteria:extra85": { forWhat: "Lower East Side of the Edge of Night", date: "1980s", madeBy: [], onIt: [] },
  "danceteria:extra86": { forWhat: "Are U Mod or Are U Rock - a Beatles-Rolling Stones extravaganza", date: "1980s", madeBy: [], onIt: [] },
  "danceteria:extra87": { forWhat: "Dondi White's Fun Gallery crew party", date: "1980s", madeBy: [{ role: "Made the art", name: "Dondi White" }], onIt: ["Dondi White"] },
  "danceteria:extra88": { forWhat: "The Reel Club: super evenings of super music and Super 8 films", date: "Early 1980s", madeBy: [], onIt: [] },
  "palladium:jukebox": { forWhat: "The Palladium, 23 November 1985 - his brushstroke poster", date: "23 Nov 1985", madeBy: [{ role: "Made the poster", name: "Roy Lichtenstein" }], onIt: [] },
  "boy-bar:jukebox": { forWhat: "The opening party of Boybar at 15 St. Marks Place - the back of the card is his photograph of the bar", date: "1984", madeBy: [{ role: "Took the photo", name: "Georges Piette" }], onIt: [] },
  "club-57:jukebox": { forWhat: "John Savas's (later Johnny Dynell) disco performance and dance party at Club 57", date: "1979", madeBy: [], onIt: ["Johnny Dynell"] },
  "paradise-garage:extra1": { forWhat: "A party favour from Keith Haring's First Annual Party of Life, his birthday party at the Paradise Garage, where Madonna sang", date: "16 May 1984", madeBy: [{ role: "Made it", name: "Keith Haring" }], onIt: [] },
  "paradise-garage:extra2": { forWhat: "Rain Dance, a benefit for the U.S. Committee for UNICEF's Africa Emergency Fund at the Paradise Garage, 84 King Street, presented by the Garage, Keith Haring and Larry Levan - with an exhibition of donated art at 292 Lafayette Street, 2-23 February", date: "30 Jan 1985", madeBy: [{ role: "Drew it", name: "Keith Haring" }], onIt: ["Larry Levan", "Andy Warhol", "Jean-Michel Basquiat", "Roy Lichtenstein", "Yoko Ono", "Kenny Scharf", "Cindy Sherman"] },
  "paradise-garage:extra3": { forWhat: "The Rain Dance benefit for the African Emergency Relief Fund at the Paradise Garage - the poster printed with the signatures of the artists who gave work", date: "1985", madeBy: [{ role: "Drew it", name: "Keith Haring" }], onIt: ["Andy Warhol", "Roy Lichtenstein", "Yoko Ono"] },
  "paradise-garage:extra4": { forWhat: "Larry Levan's Birthday Bash at the Paradise Garage, Friday 18 and Saturday 19 July - featuring Gwen Guthrie, showtime 4 am", date: "Jul 1986", madeBy: [{ role: "Made the drawing on the front", name: "Keith Haring" }], onIt: ["Larry Levan", "Gwen Guthrie"] },
  "club-usa:extra1": { forWhat: "A poster for Club USA by the graffiti artists Daze and Crash", date: "1994", madeBy: [{ role: "Made it", name: "Daze" }, { role: "Made it", name: "Crash" }], onIt: [] },
  "club-usa:extra2": { forWhat: "Gender Bender, Ann Bennett and Roz Winter's audio-visual night in the men's and women's bathroom at Club USA - the back of the mailed card", date: "Jun 1993", madeBy: [{ role: "Made it", name: "Ann Bennett" }, { role: "Made it", name: "Roz Winter" }], onIt: [] },
  "mudd-club:extra1": { forWhat: "Artists Space's sixth anniversary benefit party, dancing at the Mudd Club", date: "25 Oct 1979", madeBy: [], onIt: [] },
  "mudd-club:extra2": { forWhat: "The club's schedule with a drawn map of the way to 77 White Street", date: "1979", madeBy: [], onIt: ["Punk Magazine"] },
  "mudd-club:extra3": { forWhat: "The Joe Show, a cartoon show by John Holmstrom of Punk Magazine", date: "1979", madeBy: [], onIt: ["John Holmstrom"] },
  "mudd-club:extra4": { forWhat: "Lawrence Weiner's film Altered to Suit, with music by Peter Gordon's Love of Life Orchestra and David Van Tieghem", date: "23 Apr 1979", madeBy: [], onIt: ["Lawrence Weiner", "Peter Gordon"] },
  "mudd-club:extra5": { forWhat: "The Mudd Club's April newsletter, with William Burroughs, Richard Hell and Nico on the programme", date: "Apr 1979", madeBy: [], onIt: ["William S. Burroughs", "Richard Hell", "Nico"] },
  "mudd-club:extra6": { forWhat: "The Mudd Club's summer newsletter", date: "1979", madeBy: [], onIt: [] },
  "mudd-club:extra7": { forWhat: "Pajama Party, one of the club's theme nights", date: "1979", madeBy: [], onIt: [] },
  "mudd-club:extra8": { forWhat: "War Games, a theme party with Legs McNeil, Arturo Vega and Tina L'Hotsky", date: "1979", madeBy: [], onIt: ["Legs McNeil", "Arturo Vega", "Tina L'Hotsky"] },
  "mudd-club:extra9": { forWhat: "The February calendar: Marianne Faithfull plays on the 10th, Hanna Schygulla, Valentine's Day", date: "Feb 1980", madeBy: [], onIt: ["Marianne Faithfull", "Hanna Schygulla"] },
  "mudd-club:extra10": { forWhat: "Y Pants (Barbara Ess, Virginia Piersol, Gail Vachon) live, with Poofo, a film by Ellen Cooper, Kiki Smith and Cara Perlman", date: "1980", madeBy: [], onIt: ["Y Pants", "Kiki Smith"] },
  "mudd-club:extra11": { forWhat: "A benefit screening for The Long Island Four, Anders Grafström's film with Klaus Nomi", date: "28 Apr 1980", madeBy: [], onIt: ["Klaus Nomi"] },
  "mudd-club:extra12": { forWhat: "Two video nights: Nam June Paik's Lake Placid 1980 and tapes by Michael (Walter) Robinson, Edit DeAk and others, Walter Steding live", date: "May 1980", madeBy: [], onIt: ["Nam June Paik", "Walter Steding"] },
  "mudd-club:extra13": { forWhat: "The June calendar: Kenneth Anger, Tom Baker, Duncan Smith", date: "Jun 1980", madeBy: [], onIt: ["Kenneth Anger"] },
  "mudd-club:extra14": { forWhat: "Sleepless Nights, Becky Johnston's film with Rene Ricard, John Lurie and Eric Mitchell", date: "1980", madeBy: [], onIt: ["Rene Ricard", "John Lurie", "Eric Mitchell"] },
  "mudd-club:extra15": { forWhat: "The East Village Eye's benefit concert: the Revelons, Snuky Tate, Jill Kroesen, David McDermott and Nick Zedd's film They Eat Scum", date: "4 Aug 1980", madeBy: [], onIt: ["East Village Eye", "Nick Zedd", "David McDermott"] },
  "mudd-club:extra16": { forWhat: "Blond Night, Tina L'Hotsky's theme party - special admission for blondes", date: "c. 1980", madeBy: [], onIt: ["Tina L'Hotsky"] },
  "mudd-club:extra17": { forWhat: "Cold War Zeitgeist, a night of performance and film with Judy Rifka, Jeanne Quinne and Lynne Augeri", date: "1980", madeBy: [], onIt: ["Judy Rifka"] },
  "mudd-club:extra18": { forWhat: "Nina Hagen performs at the Mudd Club", date: "1980", madeBy: [], onIt: ["Nina Hagen"] },
  "mudd-club:extra19": { forWhat: "The Lower Manhattan Drawing Show in the gallery above the club, put together by Keith Haring and Steve Mass", date: "Feb 1981", madeBy: [], onIt: ["Keith Haring", "Steve Mass", "Jean-Michel Basquiat"] },
  "mudd-club:extra20": { forWhat: "The calendar for March and April 1981", date: "Mar-Apr 1981", madeBy: [], onIt: ["Ann Magnuson"] },
  "mudd-club:extra21": { forWhat: "Beyond Words, the graffiti show in the fourth-floor gallery", date: "9-24 Apr 1981", madeBy: [], onIt: ["Jean-Michel Basquiat", "Keith Haring", "Fab 5 Freddy", "Futura 2000"] },
  "mudd-club:extra22": { forWhat: "A card for Beyond Words, drawn by Futura 2000", date: "Apr 1981", madeBy: [], onIt: ["Futura 2000", "Jean-Michel Basquiat", "Rammellzee"] },
  "mudd-club:extra23": { forWhat: "Nam June Paik appears in person, with new video tapes", date: "19 Apr 1981", madeBy: [], onIt: ["Nam June Paik"] },
  "mudd-club:extra24": { forWhat: "ABC No Rio's Cardboard Air Band plays the Mudd Club", date: "26 Apr 1981", madeBy: [], onIt: ["ABC No Rio"] },
  "mudd-club:extra25": { forWhat: "Carole London sings", date: "2 Apr 1981", madeBy: [], onIt: [] },
  "mudd-club:extra26": { forWhat: "The May schedule: 3 Teens Kill 4, a File Magazine party, the Cramps, Martha Reeves", date: "May 1981", madeBy: [], onIt: ["3 Teens Kill 4", "Martha Reeves"] },
  "mudd-club:extra27": { forWhat: "There But For, a 20-minute colour video by Lawrence Weiner, shown on a loop all night", date: "c. 1980", madeBy: [], onIt: ["Lawrence Weiner"] },
  "mudd-club:extra28": { forWhat: "Designered to Death at the Mudd Club", date: "1981", madeBy: [], onIt: [] },
  "mudd-club:extra29": { forWhat: "A Mudd Films casting call for the film Fight for Life, with the Rolling Stones", date: "Nov 1981", madeBy: [], onIt: ["The Rolling Stones"] },
  "mudd-club:extra30": { forWhat: "The Mudd Club Office Party, a theme night for office workers and bosses alike", date: "20 Dec 1981", madeBy: [], onIt: [] },
  "mudd-club:extra31": { forWhat: "Charles Henri Ford's birthday party", date: "1982", madeBy: [], onIt: ["Charles Henri Ford"] },
  "mudd-club:extra32": { forWhat: "Glenn Branca, then John Lurie, John Cale, Konk and Keshavan", date: "Feb 1982", madeBy: [], onIt: ["Glenn Branca", "John Lurie", "John Cale", "Konk"] },
  "mudd-club:extra33": { forWhat: "Sonic Youth at the Mudd Club", date: "1 Apr 1982", madeBy: [], onIt: ["Sonic Youth"] },
  "mudd-club:extra34": { forWhat: "Brazil Night, one of the club's theme nights", date: "15 Apr 1982", madeBy: [], onIt: [] },
  "mudd-club:extra35": { forWhat: "A Halloween party in honour of Catherine Robbe-Grillet: Earth's End", date: "Halloween", madeBy: [], onIt: ["Steve Mass"] },
  "mudd-club:extra36": { forWhat: "Mudd Club Mind Blast! with the Fuzztones and the Chesterfield Kings", date: "early 1980s", madeBy: [], onIt: [] },
  "mudd-club:extra37": { forWhat: "The Paranoids' Ball, a masked ball for the Paranoids Anonymous Newsletter", date: "22 Mar", madeBy: [], onIt: ["Martha Wilson", "Rene Ricard"] },
  "mudd-club:extra38": { forWhat: "Animal X's show of Ultrawave fashions on a theme of fantasy", date: "early 1980s", madeBy: [], onIt: [] },
  "mudd-club:extra39": { forWhat: "Beware of the Dog, a show in the gallery above the club with Jenny Holzer and the Cave Canem book artists", date: "c. 1980", madeBy: [], onIt: ["Jenny Holzer"] },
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

/** Where a club piece sits in its club's own run: 0 the Clubs ticket, 1 the Jukebox picture, then the extra pieces in the
 *  order MORE_PIECES lists them (mostly by date) - so a piece page can show the pieces around it (17 Dec 2026). */
export const clubPieceIndex = (it: CollectionItem): number => {
  const extra = (MORE_PIECES[it.slug] ?? []).findIndex((t) => t.src === it.art?.src);
  if (extra >= 0) return 2 + extra;
  return Object.entries(JUKEBOX_PICTURES).some(([s, t]) => s === it.slug && t.src === it.art?.src) ? 1 : 0;
};
