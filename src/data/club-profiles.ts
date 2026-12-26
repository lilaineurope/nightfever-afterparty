// Club pages (Lisa, 13 Nov 2026: "make cbgb its own page on afterparty, like we do with people"): a club the guests keep
// coming back to gets a fuller A–Z page - the person-page header (photo + taped polaroid with its credit), dates, a short
// story, "What the guests say" (quote notes with play-from timestamps, max 9, max 2 per person unless a wall has room left), its story
// timeline, the people and bands of its stage, the rooms around it, and links to the map and the Timeline.
// Quotes are cleaned-up lines from the episode transcripts; show Lisa new quotes before they go live.
// Facts: Wikipedia "CBGB" (checked 13 Nov 2026). Photos: Wikimedia Commons, Category:CBGB (sources sheet in Lisa's folder).
import cbgbPhoto from "@/assets/clubs/cbgb-photo.webp";
import cbgbPhotoPhone from "@/assets/clubs/cbgb-photo-phone.webp";
import cbgbPolaroid from "@/assets/clubs/cbgb-polaroid.webp";
import maxsPhoto from "@/assets/clubs/max-s-kansas-city-photo.webp";
import maxsPhotoPhone from "@/assets/clubs/max-s-kansas-city-photo-phone.webp";
import maxsPolaroid from "@/assets/clubs/max-s-kansas-city-polaroid.webp";
import soundFactoryPhoto from "@/assets/clubs/sound-factory-photo.webp";
import soundFactoryPhotoPhone from "@/assets/clubs/sound-factory-photo-phone.webp";
import soundFactoryPolaroid from "@/assets/clubs/sound-factory-polaroid.webp";
import muddPhoto from "@/assets/clubs/mudd-club-photo.webp";
import muddPhotoPhone from "@/assets/clubs/mudd-club-photo-phone.webp";
import muddPolaroid from "@/assets/clubs/mudd-club-polaroid.webp";
import areaPhoto from "@/assets/clubs/area-photo.webp";
import areaPhotoPhone from "@/assets/clubs/area-photo-phone.webp";
import areaPolaroid from "@/assets/clubs/area-polaroid.webp";
import studio54Photo from "@/assets/clubs/studio-54-photo.webp";
import studio54PhotoPhone from "@/assets/clubs/studio-54-photo-phone.webp";
import studio54Polaroid from "@/assets/clubs/studio-54-polaroid.webp";
import limelightPhoto from "@/assets/clubs/limelight-photo.webp";
import limelightPhotoPhone from "@/assets/clubs/limelight-photo-phone.webp";
import limelightPolaroid from "@/assets/clubs/limelight-polaroid.webp";
import grapePhoto from "@/assets/clubs/gilded-grape-photo.webp";
import grapePhotoPhone from "@/assets/clubs/gilded-grape-photo-phone.webp";
import grapePolaroid from "@/assets/clubs/gilded-grape-polaroid.webp";
import continentalPhoto from "@/assets/clubs/continental-photo.webp";
import continentalPhotoPhone from "@/assets/clubs/continental-photo-phone.webp";
import continentalPolaroid from "@/assets/clubs/continental-polaroid.webp";
import donHillsPhoto from "@/assets/clubs/don-hills-photo.webp";
import mtrPhoto from "@/assets/clubs/michael-todd-room-photo.webp";
import mtrPhotoPhone from "@/assets/clubs/michael-todd-room-photo-phone.webp";
import mtrPolaroid from "@/assets/clubs/michael-todd-room-polaroid.webp";
import donHillsPhotoPhone from "@/assets/clubs/don-hills-photo-phone.webp";
import donHillsPolaroid from "@/assets/clubs/don-hills-polaroid.webp";
import jeffersonPhoto from "@/assets/clubs/jefferson-photo.webp";
import jeffersonPhotoPhone from "@/assets/clubs/jefferson-photo-phone.webp";
import jeffersonPolaroid from "@/assets/clubs/jefferson-polaroid.webp";
import quickPhoto from "@/assets/clubs/quick-photo.webp";
import quickPhotoPhone from "@/assets/clubs/quick-photo-phone.webp";
import quickPolaroid from "@/assets/clubs/quick-polaroid.webp";
import buildingPhoto from "@/assets/clubs/building-photo.webp";
import buildingPhotoPhone from "@/assets/clubs/building-photo-phone.webp";
import buildingPolaroid from "@/assets/clubs/building-polaroid.webp";
import hurrahPhoto from "@/assets/clubs/hurrah-photo.webp";
import hurrahPhotoPhone from "@/assets/clubs/hurrah-photo-phone.webp";
import hurrahPolaroid from "@/assets/clubs/hurrah-polaroid.webp";
import c82Photo from "@/assets/clubs/club-82-photo.webp";
import c82PhotoPhone from "@/assets/clubs/club-82-photo-phone.webp";
import c82Polaroid from "@/assets/clubs/club-82-polaroid.webp";
import bainsPhoto from "@/assets/clubs/les-bains-douches-photo.webp";
import bainsPhotoPhone from "@/assets/clubs/les-bains-douches-photo-phone.webp";
import bainsPolaroid from "@/assets/clubs/les-bains-douches-polaroid.webp";
import redZonePhoto from "@/assets/clubs/red-zone-photo.webp";
import redZonePhotoPhone from "@/assets/clubs/red-zone-photo-phone.webp";
import redZonePolaroid from "@/assets/clubs/red-zone-polaroid.webp";
import squeezePhoto from "@/assets/clubs/squeezebox-photo.webp";
import squeezePhotoPhone from "@/assets/clubs/squeezebox-photo-phone.webp";
import squeezePolaroid from "@/assets/clubs/squeezebox-polaroid.webp";
import marsPhoto from "@/assets/clubs/mars-photo.webp";
import marsPhotoPhone from "@/assets/clubs/mars-photo-phone.webp";
import marsPolaroid from "@/assets/clubs/mars-polaroid.webp";
import robotsPhoto from "@/assets/clubs/robots-photo.webp";
import robotsPhotoPhone from "@/assets/clubs/robots-photo-phone.webp";
import robotsPolaroid from "@/assets/clubs/robots-polaroid.webp";
import xenonPhoto from "@/assets/clubs/xenon-photo.webp";
import xenonPhotoPhone from "@/assets/clubs/xenon-photo-phone.webp";
import xenonPolaroid from "@/assets/clubs/xenon-polaroid.webp";
import reginesPhoto from "@/assets/clubs/re-gine-s-photo.webp";
import reginesPhotoPhone from "@/assets/clubs/re-gine-s-photo-phone.webp";
import reginesPolaroid from "@/assets/clubs/re-gine-s-polaroid.webp";
import elMoroccoPhoto from "@/assets/clubs/el-morocco-photo.webp";
import elMoroccoPhotoPhone from "@/assets/clubs/el-morocco-photo-phone.webp";
import elMoroccoPolaroid from "@/assets/clubs/el-morocco-polaroid.webp";
import leClubPhoto from "@/assets/clubs/le-club-photo.webp";
import leClubPhotoPhone from "@/assets/clubs/le-club-photo-phone.webp";
import leClubPolaroid from "@/assets/clubs/le-club-polaroid.webp";
import jimmyzPhoto from "@/assets/clubs/jimmy-z-photo.webp";
import jimmyzPhotoPhone from "@/assets/clubs/jimmy-z-photo-phone.webp";
import jimmyzPolaroid from "@/assets/clubs/jimmy-z-polaroid.webp";
import disco2000Photo from "@/assets/clubs/disco-2000-photo.webp";
import disco2000PhotoPhone from "@/assets/clubs/disco-2000-photo-phone.webp";
import disco2000Polaroid from "@/assets/clubs/disco-2000-polaroid.webp";
import worldPhoto from "@/assets/clubs/world-photo.webp";
import worldPhotoPhone from "@/assets/clubs/world-photo-phone.webp";
import worldPolaroid from "@/assets/clubs/world-polaroid.webp";
import copaPhoto from "@/assets/clubs/copacabana-photo.webp";
import copaPhotoPhone from "@/assets/clubs/copacabana-photo-phone.webp";
import copaPolaroid from "@/assets/clubs/copacabana-polaroid.webp";
import mkPhoto from "@/assets/clubs/mk-photo.webp";
import mkPhotoPhone from "@/assets/clubs/mk-photo-phone.webp";
import mkPolaroid from "@/assets/clubs/mk-polaroid.webp";
import pepperPhoto from "@/assets/clubs/peppermint-lounge-photo.webp";
import pepperPhotoPhone from "@/assets/clubs/peppermint-lounge-photo-phone.webp";
import pepperPolaroid from "@/assets/clubs/peppermint-lounge-polaroid.webp";
import jackiePhoto from "@/assets/clubs/jackie-60-photo.webp";
import jackiePhotoPhone from "@/assets/clubs/jackie-60-photo-phone.webp";
import jackiePolaroid from "@/assets/clubs/jackie-60-polaroid.webp";
import dancePhoto from "@/assets/clubs/danceteria-photo.webp";
import dancePhotoPhone from "@/assets/clubs/danceteria-photo-phone.webp";
import dancePolaroid from "@/assets/clubs/danceteria-polaroid.webp";
import tunnelPhoto from "@/assets/clubs/tunnel-photo.webp";
import tunnelPhotoPhone from "@/assets/clubs/tunnel-photo-phone.webp";
import tunnelPolaroid from "@/assets/clubs/tunnel-polaroid.webp";
import pyramidPhoto from "@/assets/clubs/pyramid-club-photo.webp";
import pyramidPhotoPhone from "@/assets/clubs/pyramid-club-photo-phone.webp";
import pyramidPolaroid from "@/assets/clubs/pyramid-club-polaroid.webp";
import palladiumPhoto from "@/assets/clubs/palladium-photo.webp";
import palladiumPhotoPhone from "@/assets/clubs/palladium-photo-phone.webp";
import palladiumPolaroid from "@/assets/clubs/palladium-polaroid.webp";
import boyBarPhoto from "@/assets/clubs/boy-bar-photo.webp";
import boyBarPhotoPhone from "@/assets/clubs/boy-bar-photo-phone.webp";
import boyBarPolaroid from "@/assets/clubs/boy-bar-polaroid.webp";
import club57Photo from "@/assets/clubs/club-57-photo.webp";
import club57PhotoPhone from "@/assets/clubs/club-57-photo-phone.webp";
import club57Polaroid from "@/assets/clubs/club-57-polaroid.webp";
import nellsPhoto from "@/assets/clubs/nell-s-photo.webp";
import nellsPhotoPhone from "@/assets/clubs/nell-s-photo-phone.webp";
import nellsPolaroid from "@/assets/clubs/nell-s-polaroid.webp";
import pgPhoto from "@/assets/clubs/paradise-garage-photo.webp";
import pgPhotoPhone from "@/assets/clubs/paradise-garage-photo-phone.webp";
import pgPolaroid from "@/assets/clubs/paradise-garage-polaroid.webp";
import clubUsaPhoto from "@/assets/clubs/club-usa-photo.webp";
import clubUsaPhotoPhone from "@/assets/clubs/club-usa-photo-phone.webp";
import clubUsaPolaroid from "@/assets/clubs/club-usa-polaroid.webp";
import roxyPhoto from "@/assets/clubs/roxy-photo.webp";
import roxyPhotoPhone from "@/assets/clubs/roxy-photo-phone.webp";
import roxyPolaroid from "@/assets/clubs/roxy-polaroid.webp";
import type { MemoriamQuote } from "./memoriam";
import type { PersonPortrait } from "./person-portraits";

export type ClubProfile = {
  opened: string;
  closed: string;
  address: string;
  aka?: string;
  /** A club outside New York (Les Bains Douches, Paris - Lisa 27 Nov 2026): the city and country for the title and markup. */
  city?: string;
  country?: string;
  story: string;
  /** [when, what, source?] - SEO fix 1 (Lisa, 21 Dec 2026): a dated fact names its outside source, shown "Source: ...". */
  timeline: [string, string, string?][];
  stage: string[]; // bands and people of its stage (A–Z names)
  rooms: string[]; // the clubs around it (A–Z names)
  said: MemoriamQuote[];
  /** More links under the rooms (Lisa, 27 Nov 2026, top Google search pages): a heading and A–Z names. */
  also?: { heading: string; names: string[] };
  portrait?: PersonPortrait; // header photo + taped polaroid, same shape as the person pages
  timelineEvent?: string; // scene.ts event id for "On the Timeline"
  // A documentary or podcast about the club. Shown only once its maker has said yes (approved: true).
  listen?: { title: string; by: string; href: string; note: string; approved: boolean };
  /** A party or theme night held at a club, not a club of its own (Lisa, 12 Dec 2026: "it shouldn't be labelled as club
   * when it is a theme at a club ... it should be an event"): its A–Z rows are Event, and the page says when and where it
   * ran instead of "club". `slug` = the venue's own page, when it has one. */
  heldAt?: { text: string; slug?: string; name?: string };
  /** The club, or its room, is open today (Lisa, 13 Dec 2026: "what about clubs? are there concerts, events? are they
   * still open?" -> an "Open today" box, kept up to date by the weekly tour check, /mnt/project-files/tours/RUNBOOK.md).
   * `kicker` e.g. "Still open" / "Open again"; `site` = its own website (outside link on purpose, Lisa picked the box). */
  openNow?: { kicker: string; name: string; note: string; stub: [string, string]; address: string; site: string; source: string };
};

const CBGB_CREDIT =
  "Photo: Adam Di Carlo, 2005, via Wikimedia Commons, CC BY-SA 3.0 (our version is CC BY-SA 3.0 too). Polaroid: The Erasers at CBGB flyer, May 1977 - Gallery 98";

const MAXS_CREDIT =
  "Photos: Eden, Janine and Jim, 2008 (header, CC BY 2.0) and Don Rubbo with his sculpture at Max's, 1971 (polaroid, Rubbo, CC BY-SA 3.0), via Wikimedia Commons; our polaroid is CC BY-SA 3.0 too";
const SOUND_FACTORY_CREDIT = "Photos: Leest3, the same room in its Twilo years (c. 2000), via Wikimedia Commons, public domain; our photocopy versions too";

const MUDD_CREDIT =
  "Photo: Wickkey, 2012, via Wikimedia Commons, CC BY-SA 3.0 (our version is CC BY-SA 3.0 too). Polaroid: Just Another Asshole benefit party flyer, Mudd Club, 1979 - Gallery 98";
const AREA_CREDIT = "Header: an Area night drawn for the AFTERPARTY. Polaroid: AREA Retrospective card, pictures from past themes, January 1985 - Gallery 98";
const STUDIO_54_CREDIT =
  "Photos: Epicgenius, the room in 2026 (header, CC BY-SA 4.0, via Wikimedia Commons; our version is CC BY-SA 4.0 too) and William Armstrong's Statue of Liberty head made for Studio 54 (polaroid, public domain)";
const LIMELIGHT_CREDIT = "Photo: Gryffindor, the church in 2007, via Wikimedia Commons, public domain. Polaroid: Queer Nation presents Voguing Superstars of Paris Is Burning at Limelight, card, 1991 - Gallery 98";

const DANCETERIA_CREDIT = "Header: a Danceteria night drawn for the AFTERPARTY. Polaroid: Jim Fouratt and Rudolf's opening invitation, 252 West 37th Street, May 1980 - Gallery 98";
const TUNNEL_CREDIT =
  "Photo: Beyond My Ken, the Terminal Stores building in 2011, via Wikimedia Commons, CC BY-SA 4.0 (our version is CC BY-SA 4.0 too). Polaroid: John Sex's Disco Superfly card, Tunnel, 1988 - Gallery 98";
const PYRAMID_CREDIT = "Photo: Americasroof, 101 Avenue A in 2009, via Wikimedia Commons, CC BY 3.0. Polaroid: Girlstown every Tuesday card, Pyramid - Gallery 98";
const PALLADIUM_CREDIT =
  "Photo: Bernard Gotfryd, Keith Haring painting the Palladium backdrop, May 1985, Library of Congress via Wikimedia Commons, public domain. Polaroid: Liberace party card, Palladium, 1986 - Gallery 98";
const BOY_BAR_CREDIT = "Header: a Boy Bar night drawn for the AFTERPARTY. Polaroid: photo by Jillian Jonas, \"Forever in Blue Jeans\" show, Boy Bar, 11 Nov 1994 · used with permission of Jillian Jonas and Village Preservation";
const CLUB_57_CREDIT = "Photo: Americasroof, 57 St. Mark's Place in 2009, via Wikimedia Commons, CC BY 3.0. Polaroid: Swingin' Singles Party card with John Sex and Wendy Wild, Club 57, 1982 - Gallery 98";
const NELLS_CREDIT = "Header: a Nell's night drawn for the AFTERPARTY. Polaroid: the black key Nell's mailed to its regulars, drawn for the AFTERPARTY";
const PARADISE_GARAGE_CREDIT = "Header: a Paradise Garage night drawn for the AFTERPARTY. Polaroid: Vito and Roman's car stub invitation, Paradise Garage, 1984 - Gallery 98";
const CLUB_USA_CREDIT = "Header: a Club USA night with its slide, drawn for the AFTERPARTY. Polaroid: Ann Bennett and Roz Winter's Gender Bender card, Club USA, 1993 - Gallery 98";
const ROXY_CREDIT = "Photo: Aloughman, the Roxy on West 18th Street, via Wikimedia Commons, public domain. Polaroid: Susanne Bartsch's New Year's Eve 2000 Fake Halloween Ball flyer, Roxy - Gallery 98";

const WORLD_CREDIT = "Photo: a card for Oh Jackie Oh! at the World, with Jackie Curtis and Taylor Mead - Gallery 98. Polaroid: Haoui Montaug's No Entiendes sixth anniversary flyer, the World - Gallery 98";
const COPACABANA_CREDIT = "Header: one of Susanne Bartsch's Copa nights, drawn for the AFTERPARTY. Polaroid: Cy Walter at the piano at the Copacabana, 1949, photo by Jack Wasserman (The Cy Walter Collection), via Wikimedia Commons, CC BY-SA 4.0";
const MK_CREDIT = "Header and polaroid: MK drawn for the AFTERPARTY - no photo of MK is free to use";
const PEPPERMINT_CREDIT = "Photo: M. Azzara, Joey and the Twisters at the Peppermint Lounge, c. 1962, via Wikimedia Commons, public domain. Polaroid: the Raybeats at the Peppermint Lounge flyer, 1981 - Gallery 98";
const JACKIE_60_CREDIT = "Header: a Jackie 60 Tuesday drawn for the AFTERPARTY. Polaroid: All-Star Poetry Burlesque flyer, Jackie 60, 432 West 14th Street - Gallery 98";

const RED_ZONE_CREDIT = "Header and polaroid: a Red Zone night drawn for the AFTERPARTY - no photo of Red Zone is free to use";
const SQUEEZEBOX_CREDIT = "Header: a Squeezebox night drawn for the AFTERPARTY. Polaroid: the stage at Don Hill's in 2010, photo by kimm613, via Wikimedia Commons, CC BY-SA 2.0";
const MARS_CREDIT = "Header and polaroid: a night at Mars drawn for the AFTERPARTY - no photo of Mars is free to use";
const ROBOTS_CREDIT = "Header: a Save the Robots morning drawn for the AFTERPARTY. Polaroid: Save the Robots after-hours Saturdays card - Gallery 98";
// No free period picture of Régine's New York exists (Commons has only today's building; the NIGHT Magazine 1978 Régine's issue
// at Gallery 98 shows real faces), so both are drawn (Lisa, 28 Nov 2026: "regine needs a background picture and a polaroid").
const REGINES_CREDIT = "Header: a night at Régine's drawn for the AFTERPARTY. Polaroid: the Régine's canopy at 502 Park Avenue, drawn for the AFTERPARTY after a period photo (new faces)";
const EL_MOROCCO_CREDIT = "Photo: Constance Bennett, Richard Brown and Eva Gabor on the zebra banquettes at El Morocco, February 1965, by Wally Heim for United Artists, via Wikimedia Commons, public domain; our photocopy versions too";
// No period picture of either club is free to use (Commons: nothing for Le Club, only a 2014 Jimmy'z), so both are drawn (28 Nov 2026).
// Polaroids redrawn 28 Nov 2026 by Gemini after period photos Lisa found (reference only, never shown): Régine's canopy, Le Club's
// 416 East 55 St canopy, the Jimmy'z door (Archives Monte-Carlo SBM). Lisa picked A, B (night), D.
const LE_CLUB_CREDIT = "Header: a night at Le Club in the 60s drawn for the AFTERPARTY. Polaroid: the canopy at 416 East 55th Street at night, drawn for the AFTERPARTY after a period photo";
const JIMMYZ_CREDIT = "Header: Jimmy'z by the sea in the 70s drawn for the AFTERPARTY. Polaroid: a champagne toast at the Jimmy'z door, drawn for the AFTERPARTY after a period photo (new faces)";
// No Disco 2000 flyer at Gallery 98 or on Commons (28 Nov 2026), so both are drawn.
const DISCO_2000_CREDIT = "Header: a Disco 2000 Wednesday at the Limelight drawn for the AFTERPARTY. Polaroid: Club Kids on the Limelight steps, drawn for the AFTERPARTY";
const XENON_CREDIT = "Header: a night at Xenon drawn for the AFTERPARTY. Polaroid: Everybody Hates Punk poster, Xenon, 1978 - Gallery 98";

const CONTINENTAL_CREDIT = "Header and polaroid: the room with its hanging plexiglass and the garage door on West 25th Street, drawn for the AFTERPARTY - no photo of the Continental is known";
const DON_HILLS_CREDIT = "Header and polaroid: the corner bar at Greenwich and Spring and its tiny stage, drawn for the AFTERPARTY - no photo of Don Hill's is free to use";
const JEFFERSON_CREDIT = "Header and polaroid: a night at the Jefferson and its marquee on 14th Street, drawn for the AFTERPARTY - no photo of the Jefferson is free to use";
const GILDED_GRAPE_CREDIT = "Header and polaroid: a night at the Gilded Grape drawn for the AFTERPARTY - no photo of the Gilded Grape is free to use";
const QUICK_CREDIT = "Header and polaroid: a night at Quick drawn for the AFTERPARTY - no photo of Quick is free to use";
const BUILDING_CREDIT = "Header and polaroid: a night at the Building drawn for the AFTERPARTY - no photo of the Building is free to use";
const HURRAH_CREDIT = "Header: a night at Hurrah drawn for the AFTERPARTY. Polaroid: Hurrah complimentary entry card - Gallery 98";
const CLUB_82_CREDIT = "Header and polaroid: a night at the 82 Club drawn for the AFTERPARTY - no photo of the 82 Club is free to use";
// Lisa, 27 Nov 2026 ("add header picture and polaroid as we did for all clubs"): no free photo of a night inside, so the header is
// drawn; the polaroid is the BAINS sign and mascaron over the door of the old Bains Guerbois.
const BAINS_CREDIT = "Header: a night at Les Bains Douches drawn for the AFTERPARTY. Polaroid: Thomon, the BAINS sign over the door at 7 rue du Bourg-l'Abbé in 2016, via Wikimedia Commons, CC BY-SA 4.0; our photocopy version is CC BY-SA 4.0 too";

export const CLUB_PROFILES: Record<string, ClubProfile> = {
  cbgb: {
    opened: "1973",
    closed: "2006",
    address: "315 Bowery",
    aka: "CBGB & OMFUG",
    story:
      "Hilly Kristal opened it on the Bowery for country, bluegrass and blues - hence the letters on the awning, CBGB & OMFUG, \"Other Music For Uplifting Gourmandizers\". Within months it was the stage of the first punk wave. For the guests it was the rock club of downtown: the place to see a band before the night moved on to the Mudd Club.",
    // Search pages, 25 Dec 2026 (SEO fix 1, Search Console 17-23 Dec: /explore/cbgb the most seen page, "cbgbs new york",
    // "cbgb", "cbgb music", "what does cbgb stand for"): every dated row names one outside source. Facts: Wikipedia "CBGB",
    // "Ramones", "Talking Heads", "Hilly Kristal" and the sources they cite (checked 25 Dec 2026).
    timeline: [
      ["10 Dec 1973", "Hilly Kristal and Karen Kristal open CBGB & OMFUG at 315 Bowery, on the ground floor of the old Palace Lodging House - Country, BlueGrass, Blues and Other Music For Uplifting Gourmandizers; Karen draws the logo", "Wikipedia, CBGB (citing Q magazine, 2002, and amNewYork, 5 Jun 2014)"],
      ["Spring 1974", "Richard Hell and Tom Verlaine talk Hilly into a Sunday-night slot for Television - the booking that starts CBGB's punk era", "Daniel Kane, Contemporary Literature, vol. 52, 2011"],
      ["14 Apr 1974", "Patti Smith and Lenny Kaye are in the audience at Television's third gig", "Wikipedia, CBGB"],
      ["16 Aug 1974", "The Ramones play CBGB for the first time; Angel and the Snake, soon renamed Blondie, arrive the same month", "Wikipedia, Ramones and CBGB"],
      ["14 Feb 1975", "The Patti Smith Group plays its first CBGB show", "Wikipedia, CBGB"],
      ["5 Jun 1975", "Talking Heads play their first gig, opening for the Ramones", "Rock and Roll Hall of Fame (via Wikipedia, Talking Heads)"],
      ["1975-76", "Pat Ivers and Metropolis Video film shows on its stage; from 1977 she and Emily Armstrong go on as GoNightclubbing, and the tapes are now at NYU's Fales Library", "NYU Fales Library, Nightclubbing Archive (MSS 305) finding aid"],
      ["1976", "Atlantic releases Live at CBGB's, an album of the bands of its stage - Mink DeVille, the Shirts and more", "AllMusic, Live at CBGB's (Atlantic, 1976)"],
      ["Apr 1977", "The Damned play, the first British punk band in America", "HuffPost, Binky Philips, 2 Nov 2010"],
      ["1980s", "Sunday hardcore matinees take over the afternoons", "Wikipedia, CBGB"],
      ["Aug 2005", "A judge rules that CBGB does not owe its landlord, the Bowery Residents' Committee, $90,000 in back rent", "MTV News, Chris Harris, 10 Aug 2005"],
      ["Jul 2006", "Hilly Kristal and the landlord agree that CBGB will leave the Bowery", "Billboard, 6 Jul 2006"],
      ["15 Oct 2006", "CBGB closes with Patti Smith: three and a half hours on stage, live on Sirius radio, ending with Elegie", "Yahoo Music, Oct 2006 (via Wikipedia, CBGB); CNN, 16 Oct 2006"],
      ["28 Aug 2007", "Hilly Kristal dies, aged 75", "Wikipedia, Hilly Kristal"],
      ["Apr 2008", "John Varvatos opens a clothes shop in the old club room at 315 Bowery", "Racked, Apr 2008; The Washington Post, 2 Nov 2007"],
      ["20 Feb 2013", "315 Bowery joins the National Register of Historic Places, as part of the Bowery Historic District", "National Park Service, National Register registration form, The Bowery Historic District"],
      ["11 Oct 2013", "The film CBGB comes out, with Alan Rickman as Hilly Kristal", "Variety, Scott Foundas, 15 Oct 2013"],
      ["Dec 2016", "The awning that hung over the door when it closed sells at auction for $30,000", "Rolling Stone, Jon Blistein, 14 Dec 2016"],
    ],
    stage: ["Hilly Kristal", "Television", "Patti Smith", "Ramones", "Blondie", "Talking Heads", "Debbie Harry", "Richard Hell", "James Chance and the Contortions", "The Sic F*cks", "Jayne County", "Tish & Snooky", "Lance Loud"],
    rooms: ["Max's Kansas City", "Club 82", "Mudd Club"],
    said: [
      { episode: "s02e11", who: "Richard Boch", time: "00:07:42", quote: "I had been coming into the city to go to shows at CBGB, to see Television and Talking Heads and Ramones and Patti Smith." },
      { episode: "s05e10", who: "Tish & Snooky", time: "00:35:04", quote: "We were hanging out at Max's first... then CBGB. CBGB became the real haunt of almost everyone." },
      { episode: "s01e10", who: "Joey Arias", time: "00:15:55", context: "His first week in New York", quote: "The first week I met Debbie Harry. Blondie wasn't even signed yet. They were doing this thing at CBGB's for a German TV show. And we're sitting there, and the Ramones and people gave me this look like, who was I? Because I was new to New York." },
      { episode: "s04e10", who: "Ann Magnuson", time: "00:07:27", quote: "Went straight to CBGB's. It was too crowded, so we couldn't get in." },
      { episode: "s03e05", who: "Cherry Vanilla", time: "01:06:14", context: "Was everybody at CBGB's in it together?", quote: "It wasn't as political and it wasn't as serious, and it was a pose and we knew it... I remember Debbie Harry, for instance. She's the only one who had a car, so she carried people's amps for them in her car." },
      { episode: "s06e03", who: "Johnny Dynell", time: "00:31:18", quote: "Alan Vega from Suicide was like, no, you got to be in a band, everyone's in a band. I didn't play any instruments or anything like that. He took me to a pawn shop, I bought a bass, and I was in a punk band and I was playing at CBGBs and Max's." },
      { episode: "s05e08", who: "April Palmieri", time: "00:20:31", context: "The B-52s on their first tour", quote: "They go, we gotta see this band, we gotta see the B-52s. And they were all at CBGB... A dozen people in the house. And it was amazing." },
      { episode: "s03e10", who: "Miss Guy", time: "00:44:17", context: "Debbie Harry and the Toilet Boys", quote: "She came to see us at CB's, opening for somebody... We were done playing and it was packed. And she said to me, I'm gonna sneak out, I just came to see you guys. And I was like, oh my gosh, she really likes it." },
      { episode: "s05e08", who: "James St. James", time: "00:37:25", quote: "Blondie was sort of interesting, 'cause they were able to play Studio 54 and CBGBs. They could straddle both worlds in a way that a lot of people couldn't." },
      { episode: "s02e11", who: "Richard Boch", time: "00:12:26", quote: "CBGB's really was a place to go to see a band, as Max's was." },
      { episode: "s04e10", who: "Ann Magnuson", time: "00:20:36", quote: "I got to New York and through this boyfriend I had, Peter Smith, I met a whole group of people, and he was quite the night crawler. And we went to Max's Kansas City and CBGB all the time." },
      { episode: "s05e10", who: "Tish & Snooky", time: "00:36:13", quote: "On Bleecker, right down the block from CBGB, it was this Yippie building, Yippie headquarters. It was totally hippies and Yippies, and there were signs on the wall saying, well, you could crash here for three days..." },
      { episode: "s03e01", who: "Patricia Field", time: "00:13:35", context: "Was she a CBGB girl?", quote: "CBGB's, I don't think so. I wasn't aesthetically in that zone, rock and roll. I was more fashion, jazz." },
      { episode: "s04e10", who: "Ann Magnuson", time: "00:24:10", quote: "Tony Pastor's vaudeville house had just been down the street from CBGB... And he says, well, I want to do this vaudeville show with punk rock acts. And I said, that's great. Let me be part of it. Let me be the director." },
      { episode: "s02e11", who: "Richard Boch", time: "00:31:34", quote: "William S. Burroughs had been playing out at CBGBs, like he's a band - doing shows at CBGBs, doing readings." },
    ],
    portrait: { photo: cbgbPhoto, phone: cbgbPhotoPhone, polaroid: cbgbPolaroid, focus: "4%", credit: CBGB_CREDIT },
    timelineEvent: "cbgb-opens",
    // Jillian Jonas's audio documentary (Lisa, 13 Nov 2026: "already add jilian's box") - shown from the start.
    listen: {
      title: "This Ain't No Disco, This IS CBGB",
      by: "Jillian Jonas",
      href: "https://www.youtube.com/@thisaintnodiscoauddoc",
      note: "CBGB's first wave, 1973-78, told by about a hundred people who were there. Made for WBAI by Jillian Jonas, who worked in the CBGB Record Canteen.",
      approved: true,
    },
  },
  // Max's Kansas City (Lisa, 14 Nov 2026: "two more club boxes" - the most-mentioned clubs not yet on the page). Facts: Wikipedia
  // "Max's Kansas City" (checked 14 Nov 2026). Photos: Wikimedia Commons (sources sheet, Round 6).
  "max-s-kansas-city": {
    opened: "1965",
    closed: "1981",
    address: "213 Park Avenue South",
    story:
      "Mickey Ruskin opened it near Union Square as a steakhouse for artists, who paid their tabs with art. Andy Warhol's crowd took over the back room under Dan Flavin's red light, and upstairs became a stage for the Velvet Underground, Iggy, Springsteen and the New York Dolls. From 1975 Tommy Dean Mills ran it as a punk club. For the guests it was where the night started - Bebe Buell calls it a rock and roll gallery.",
    timeline: [
      ["Dec 1965", "Mickey Ruskin opens Max's Kansas City at 213 Park Avenue South"],
      ["Summer 1970", "The Velvet Underground play their last shows with Lou Reed upstairs - taped as Live at Max's Kansas City"],
      ["1972-73", "Bruce Springsteen plays, Bob Marley & the Wailers open for him; Iggy and the Stooges play a run in July and August 1973"],
      ["Dec 1974", "Ruskin goes bankrupt and the power is cut off"],
      ["1975", "Tommy Dean Mills reopens it; Jayne County DJs in both eras"],
      ["1976", "Max's Kansas City 1976, an album of the bands of its stage, comes out"],
      ["1977", "David Bowie introduces Devo on its stage"],
      ["1978", "Sid Vicious plays his New York solo shows there"],
      ["12 Dec 1981", "Max's closes"],
    ],
    stage: ["Andy Warhol", "Lou Reed", "Iggy Pop", "David Bowie", "Bruce Springsteen", "Patti Smith", "New York Dolls", "Debbie Harry", "Jayne County", "Cherry Vanilla", "Candy Darling", "Holly Woodlawn", "Jackie Curtis", "Aerosmith", "Devo", "Sid Vicious", "Johnny Thunders", "Mumps (band)", "Ramones", "Talking Heads", "Lydia Lunch"],
    rooms: ["The Underground", "The Factory", "CBGB", "Club 82", "Mudd Club", "Union Square"],
    said: [
      { episode: "s04e03", who: "Bebe Buell", time: "00:04:47", quote: "Max's sort of became, to me, a gallery, a rock and roll gallery. It just was so chic. It had everything." },
      { episode: "s02e02", who: "Jayne County", time: "00:34:41", quote: "I was the DJ there during the first run of Max's and the second run of Max's. It was a rock disco kind of atmosphere. And I played Bowie and Mott the Hoople." },
      { episode: "s03e05", who: "Cherry Vanilla", time: "00:33:56", quote: "Once you got in, you wanted to go there like every night... It was the kind of place you could go alone. Even as a woman you felt fine stopping in by yourself." },
      { episode: "s04e03", who: "Bebe Buell", time: "00:05:47", quote: "The first time Way Bandy ever did my makeup was in the bathroom of Max's. He told me I needed more of a cat eye." },
      { episode: "s04e10", who: "Ann Magnuson", time: "00:20:36", quote: "We went to Max's Kansas City and CBGB all the time." },
      { episode: "s06e03", who: "Chi Chi Valenti", time: "00:04:39", quote: "They all converge at the Mudd Club... So Max's was a place that certainly fed in." },
      { episode: "s04e05", who: "Dustin Pittman", time: "00:03:46", quote: "Mickey Ruskin, who was the owner, was at the door. In the beginning you had to really be accepted by Mickey. And especially the back room in the days of the Warhol crowd... People just didn't get into that back room." },
      { episode: "s04e05", who: "Dustin Pittman", time: "00:31:34", quote: "Lou did a residency upstairs at Max's in August of '70 and it was amazing because it was so intimate. There was like 30 people there... You didn't sit there. You danced next to Lou Reed and the Velvet Underground." },
      { episode: "s03e05", who: "Cherry Vanilla", time: "00:31:49", quote: "As soon as anybody walked into the back, everybody in there looked up at them... with that look of, if you don't belong here, don't come in. It was like a velvet rope before the velvet rope." },
    ],
    portrait: { photo: maxsPhoto, phone: maxsPhotoPhone, polaroid: maxsPolaroid, focus: "30%", credit: MAXS_CREDIT },
    timelineEvent: "maxs-upstairs",
  },
  // Sound Factory (Lisa, 14 Nov 2026). Facts: Wikipedia "The Sound Factory (nightclub)" and "Junior Vasquez", DJhistory's
  // "The life and death of the Sound Factory" (checked 14 Nov 2026), and co-founder Christina Visca's episode (S06E02).
  "sound-factory": {
    opened: "1989",
    closed: "1995",
    address: "530 West 27th Street",
    story:
      "An after-hours house club in a Chelsea warehouse, opened by Christina Visca and Junior Vasquez with two partners: members only, no alcohol, a dance hall licence, midnight to noon. Junior played songs that lasted forever under one mirror ball and four stacks of speakers, and the ballroom houses - the Xtravaganzas first - walked its runway in the morning. Luis Xtravaganza Camacho calls it home.",
    timeline: [
      ["31 Oct 1988", "Keith Haring and the Sound Factory throw a Halloween costume party at 116 Crosby Street, Junior Vasquez on the decks"],
      ["1989", "Sound Factory opens at 530 West 27th Street, Junior Vasquez in the booth"],
      ["31 Oct 1989", "Grace Jones plays a two-hour Halloween concert"],
      ["Late 1993", "Junior plays So Get Up and its a cappella again and again - it becomes the club's theme"],
      ["1994", "Junior's own Get Your Hands Off My Man and X come out in Sound Factory mixes"],
      ["Early 1995", "After police and fire department raids, the Sound Factory closes"],
      ["1995", "The room reopens as Twilo"],
    ],
    stage: ["Junior Vasquez", "Christina Visca", "Kevin Aviance", 'Luis "Xtravaganza" Camacho', "Angie Xtravaganza", "David Ian Xtravaganza", "House of Xtravaganza", "Willi Ninja", "Grace Jones", "Keith Haring", "Larry Tee"],
    rooms: ["Paradise Garage", "Twilo", "Funhouse", "Robots", "Red Zone", "The Tunnel", "Club USA"],
    said: [
      { episode: "s03e03", who: "Kevin Aviance", time: "00:16:27", quote: "So Sound Factory, you walked in, you paid $20 to get in. There was no guest list." },
      { episode: "s03e03", who: "Kevin Aviance", time: "00:17:16", quote: "Sound Factory had the most incredible music... The songs would last forever and ever, and people would lose their mind." },
      { episode: "s06e02", who: "Christina Visca", time: "00:04:21", quote: "Sound Factory was home, you know, and it was a home away from home for so many of those kids." },
      { episode: "s06e02", who: "Christina Visca", time: "00:13:03", quote: "Sound Factory was like, you know, going to church. And what's wrong with being social?" },
      { episode: "s01e08", who: 'Luis "Xtravaganza" Camacho', time: "00:54:36", quote: "Our home was, of course, Sound Factory. We were there before Junior even opened it up." },
      { episode: "s06e02", who: "Christina Visca", time: "00:06:22", quote: "That's why Sound Factory to me was really - I pat myself on the shoulder about that - it was just everybody. You want a mix of people, and that's what the 80s and early 90s were so good at." },
      { episode: "s06e02", who: "Christina Visca", time: "00:29:31", quote: "It was the first Halloween at Sound Factory, and Junior and I wanted to do Halloween. Our partners did not... Junior and I were like, how can we not do Halloween? We're the new hot club in town. So basically Junior and I rented the club from our partners." },
      { episode: "s06e02", who: "Christina Visca", time: "00:39:28", quote: "The years that he [Junior Vasquez] and I were at Sound Factory were really quite just incredible, groundbreaking, really." },
    ],
    portrait: { photo: soundFactoryPhoto, phone: soundFactoryPhotoPhone, polaroid: soundFactoryPolaroid, focus: "40%", credit: SOUND_FACTORY_CREDIT },
    timelineEvent: "sound-factory",
  },
  // Batch 1 of the club pages for every Jukebox club (Lisa, 14 Nov 2026: "rebuild every club page like CBGB"), most-mentioned
  // first. Facts: Wikipedia "Mudd Club", "Area (nightclub)", "Studio 54", "The Limelight" and "Peter Gatien" (checked 14 Nov 2026)
  // and the guests' episodes. Pictures: sources sheet, Round 7.
  "mudd-club": {
    opened: "1978",
    closed: "1983",
    address: "77 White Street",
    story:
      "Steve Mass opened it in a Tribeca loft with Diego Cortez and Anya Phillips, and named it after Dr Samuel Mudd, who set John Wilkes Booth's broken leg. It was downtown's answer to Studio 54 - a door, a disco ball and a DJ, but punk: bands, readings, theme nights and Keith Haring's gallery on the fourth floor. Richard Boch and Chi Chi Valenti worked the door, Anita Sarko and Johnny Dynell the decks - and, as Johnny says, everyone came out of the Mudd.",
    timeline: [
      ["1978", "Steve Mass, Diego Cortez and Anya Phillips open the Mudd Club at 77 White Street; the B-52's play its opening night"],
      ["1979", "Richard Boch starts on the door; Talking Heads play songs from Fear of Music, and People magazine compares it to 1920s Berlin"],
      ["1980", "Johnny Dynell joins Anita Sarko and David Azarch in the DJ booth; Chi Chi Valenti works the rope to the second floor"],
      ["1981", "Keith Haring's shows fill the fourth-floor gallery - Beyond Words brings in Basquiat, Futura and Fab Five Freddy"],
      ["1983", "The Mudd Club closes in the spring"],
      ["2007", "Creative Time puts a plaque on the building"],
    ],
    stage: ["Steve Mass", "Anya Phillips", "Diego Cortez", "Richard Boch", "Chi Chi Valenti & Johnny Dynell", "Anita Sarko", "Keith Haring", "Jean-Michel Basquiat", "Debbie Harry", "Lauren Hutton", "Klaus Nomi", "John Sex", "Cookie Mueller", "Lydia Lunch", "Nico", "James Chance and the Contortions", "DNA", "Talking Heads", "The B-52's", "William S. Burroughs", "Allen Ginsberg", "Madonna", "Johnny Thunders", "Kid Creole and the Coconuts", "Glenn O'Brien"],
    rooms: ["CBGB", "Max's Kansas City", "Club 57", "Studio 54", "Hurrah", "Danceteria", "Area"],
    said: [
      { episode: "s06e03", who: "Johnny Dynell", time: "00:05:56", quote: "The Mudd Club was just such a genius concept... We were sort of making fun of Studio 54 and disco and the whole idea of a door person and a disco ball and a DJ, but with a punk sensibility." },
      { episode: "s02e11", who: "Richard Boch", time: "01:02:46", quote: "Undeniably, even if it was in a subconscious kind of way, the Mudd Club definitely influenced everybody who went through those doors, who had anything to do with nightlife moving forward." },
      { episode: "s06e03", who: "Chi Chi Valenti", time: "00:22:07", quote: "You would sometimes get people that really weren't going to mix well with the people inside at all. And Richard and I famously, we were shot at, we had a dead frozen bird thrown at us." },
      { episode: "s04e10", who: "Ann Magnuson", time: "00:45:11", quote: "A lot of us from Club 57 would do things at the Mudd Club. And then people from the Mudd Club would do things at Club 57. These were like primal caves that we could all go into." },
      { episode: "s03e06", who: "Eric Goode", time: "00:01:45", quote: "I shopped at Canal Rubber and Canal Plastics and spent all day long trying to make outrageous outfits to get into Studio 54 and then the Mudd Club." },
      { episode: "s06e03", who: "Johnny Dynell", time: "00:28:50", quote: "The guys that did Area, they started at the Mudd. Pretty much New York clubs, the downtown clubs, everyone came out of the Mudd." },
      { episode: "s01e02", who: "Michael Musto", time: "00:53:58", quote: "Mudd Club was the anti-Studio 54 and it was every bit as exciting... It was like a new wave, posey kind of club. Everybody there was an indie filmmaker or a rocker." },
      { episode: "s01e07", who: "Rudolf Piper", time: "00:45:24", quote: "Even Steve Mass at the Mudd Club, weirdo as he was... he had some charisma." },
      { episode: "s03e06", who: "Eric Goode", time: "00:05:49", quote: "This drawing show at the Mudd Club that Keith [Haring] curated - I want to say that was in 1980 or 81. It's funny when you think back, it felt like such a small community." },
      { episode: "s05e05", who: "Brad Gooch", time: "00:32:00", context: "Mudd Club or Club 57", quote: "I was more kind of Mudd Club. The slightly darker kind... Basquiat was a Mudd Club kid. There was a lot of division between which you were." },
      { episode: "s05e05", who: "Brad Gooch", time: "00:35:08", context: "Steve Mass hires the Club 57 kids", quote: "Steve Mass decides to kind of siphon off all this talent. He gets Keith to curate shows at the Mudd Club and Kenny to be a doorman, even though he doesn't let in David Bowie by mistake." },
    ],
    portrait: { photo: muddPhoto, phone: muddPhotoPhone, polaroid: muddPolaroid, focus: "60%", credit: MUDD_CREDIT },
    timelineEvent: "mudd-club",
  },
  area: {
    opened: "1983",
    closed: "1987",
    address: "157 Hudson Street",
    story:
      "Eric and Christopher Goode, Shawn Hausman, Darius Azari and Zwi Wasserstein opened it in an old American Express stable in Tribeca. Every six weeks the whole club changed theme - Art, Suburbia, Confinement, Natural History, Night - with live people posed in the vitrines along the entrance corridor. The invitations came in capsules, eggs and bandanas, and Steve Rubell brought uptown down every night. For the guests it was everything they loved about the 70s in one building.",
    timeline: [
      ["Sep 1983", "Area opens at 157 Hudson Street; 5,000 invitations go out in capsules"],
      ["1983-87", "A new theme every six weeks, about 25 in all, each built by the art department and thrown away after"],
      ["Feb 1985", "Jonathan Larson dreams up his musical Superbia in Area's projection booth"],
      ["May 1985", "The Art theme: Warhol stands in a vitrine, David Hockney paints the pool"],
      ["1985", "Steve Rubell and Ian Schrager open the Palladium - in Eric Goode's words, a bigger, better Area"],
      ["1987", "Area closes"],
    ],
    stage: ["Eric Goode", "Shawn Hausman", "Serge Becker", "Michael Clancy", "Andy Warhol", "Jean-Michel Basquiat", "Keith Haring", "David Hockney", "Grace Jones", "Steve Rubell", "Boy George", "Bernard Zette", "Christina Downing", "Lady Bunny", "Michael Musto", "Chi Chi Valenti & Johnny Dynell", "Lady Miss Kier"],
    rooms: ["Mudd Club", "Palladium", "Danceteria", "Limelight", "Nell's", "MK", "Club USA"],
    said: [
      { episode: "s03e06", who: "Eric Goode", time: "00:14:41", quote: "I know that I did over 20 themes in the course of three years, 25 themes. And we always tried to make the themes very different than one another." },
      { episode: "s04e03", who: "Bebe Buell", time: "00:48:57", quote: "Area was as close as you could get to everything that we loved about everything else in the 70s. It was like everything in one building." },
      { episode: "s02e06", who: "Michael Schmidt", time: "00:09:13", quote: "Area was a club that had all of these windows, like a store window lining the halls. Each one was a different scenario, and they were highly theatrical and wonderful and changed every month." },
      { episode: "s03e06", who: "Eric Goode", time: "00:22:05", quote: "I felt like Steve Rubell was my head of PR, because he brought everyone down to Area: Farrah Fawcett and Andy Warhol and Ryan O'Neal and Liza Minnelli." },
      { episode: "s04e07", who: "Trey Speegle", time: "00:37:42", quote: "Bunny and Zette performing at Area as a suburban housewife with an ironing board, or with a ball gag in S&M gear." },
      { episode: "s01e05", who: "Ernie Glam", time: "00:02:52", quote: "Some of the first clubs that I went to when I came to New York were Crisco Disco, Pyramid Club, and Area." },
      { episode: "s01e05", who: "Ernie Glam", time: "00:05:37", quote: "I remember seeing him [Michael Alig] there and then later on seeing him as a busboy at Area, and thinking, oh, well, you're not so cool." },
      { episode: "s04e07", who: "Trey Speegle", time: "00:29:14", quote: "It got fancier when Area opened, and then later MK and Nell's. It got more sort of nightclubby and less about dancing." },
      { episode: "s02e11", who: "Richard Boch", time: "00:58:54", quote: "Area opened about six months after Mudd closed... Eric was always kind to me when I went there." },
      { episode: "s05e05", who: "Brad Gooch", time: "00:37:22", context: "Keith Haring's wall", quote: "One of the themes was art, and Keith came in and did a whole wall, and then they threw it away. And Basquiat had done this piece. They threw it all away." },
    ],
    portrait: { photo: areaPhoto, phone: areaPhotoPhone, polaroid: areaPolaroid, focus: "50%", credit: AREA_CREDIT },
    timelineEvent: "area-opens",
  },
  "studio-54": {
    opened: "1977",
    closed: "1986",
    address: "254 West 54th Street",
    story:
      "Steve Rubell and Ian Schrager turned an old opera house and CBS television studio into the disco of the age: the velvet rope, the man in the moon with his spoon, a bridge that moved out over the dance floor. Getting in was the story - the guests tried every trick, from homemade outfits to ducking behind other people's limousines. Rubell and Schrager went to prison for tax evasion in 1980; Mark Fleischman ran it from 1981 until it closed in 1986. Downtown, the Mudd Club was built as its punk answer. Since 1998 the room is a Broadway theatre.",
    // Search pages, 26 Dec 2026 (SEO fix 1, Search Console 18-24 Dec: /explore/studio-54 the most seen page, "54 studio new
    // york" two weeks running, "what year did studio 54 close"): every dated row names one outside source. "via Wikipedia" =
    // the fact is in Wikipedia "Studio 54" with that reference, the original itself was not opened (checked 26 Dec 2026).
    timeline: [
      ["1927", "The Gallo Opera House opens on West 54th Street, designed by Eugene De Rosa, with 1,400 seats", "Wikipedia, Studio 54"],
      ["1949", "CBS turns the theatre into its television Studio 52: What's My Line?, The $64,000 Question and Captain Kangaroo are made there before CBS moves out in 1976", "Wikipedia, Studio 54"],
      ["26 Apr 1977", "Steve Rubell and Ian Schrager open Studio 54, and some 4,000 people come; Nikki Haskell is so early that a workman is still up his ladder, painting", "Museum of the City of New York, 16 Jun 2015; The Washington Post, 28 Apr 1977 (via Wikipedia); Nikki Haskell, S2E4"],
      ["2 May 1977", "Bianca Jagger is photographed on a white horse at her birthday party. She did not ride it in, she says: \"I just got on it\"", "Rolling Stone, Jordan Runtagh, 26 Apr 2017; The Guardian, 25 Apr 2015"],
      ["21 May 1977", "The State Liquor Authority raids it for selling drinks without a licence; the next night it serves fruit juice and soda", "The New York Times, 22 May 1977, and Billboard, 4 Jun 1977 (via Wikipedia)"],
      ["31 Dec 1977", "Nile Rodgers and Bernard Edwards of Chic are turned away at the door, though Grace Jones invited them; they go home and start Le Freak", "Sound On Sound, Richard Buskin, Apr 2005"],
      ["Oct 1978", "Reopens after nine days and a $500,000 makeover that adds mirrored walls and the moving bridge", "Billboard, 7 Oct 1978 (via Wikipedia)"],
      ["Dec 1978", "IRS agents raid the club", "The New York Times, 15 Dec 1978 (via Wikipedia)"],
      ["Jan 1980", "Rubell and Schrager are sentenced to three and a half years in prison for tax evasion", "Rolling Stone, Jordan Runtagh, 26 Apr 2017; The New York Times, 19 Jan 1980 (via Wikipedia)"],
      ["2-3 Feb 1980", "The last party before prison: Diana Ross sings to the owners from the DJ booth, and Liza Minnelli sings too", "Rolling Stone, Jordan Runtagh, 26 Apr 2017"],
      ["Mar 1980", "The liquor licence is gone from 1 March, and by the end of the month the first Studio 54 is closed", "Museum of the City of New York, 16 Jun 2015; Variety, 2 Apr 1980 (via Wikipedia)"],
      ["15 Sep 1981", "Mark Fleischman reopens it, with invitations on silver light bulbs and Rudolf Piper and Jim Fouratt as managers", "The Washington Post, 17 Sep 1981, and Rolling Stone, 15 Oct 1981 (via Wikipedia)"],
      ["Apr 1986", "Fleischman's Studio 54 closes, five months after he files for bankruptcy: it can't get liability insurance", "The Washington Post, 12 Apr 1986 (via Wikipedia)"],
      ["Jan 1989", "A later club under the old name, run by Shalom Weiss, loses its cabaret licence; in April the Ritz rock club moves in", "Los Angeles Times, 27 Jan 1989, and The New York Times, 5 Apr 1989 (via Wikipedia)"],
      ["25 Jul 1989", "Steve Rubell dies, aged 45", "Wikipedia, Steve Rubell"],
      ["23 May 1996", "One last disco night in the room, with Gloria Gaynor, Crystal Waters and RuPaul", "Billboard, 8 Jun 1996, and Las Vegas Review-Journal, 25 May 1996 (via Wikipedia)"],
      ["Nov 1998", "Roundabout Theatre Company moves in with a hit musical, and the room is a Broadway theatre again; Roundabout buys it on 22 July 2003", "Playbill, Ernio Hernandez, 24 Jul 2003"],
      ["5 Jun 2012", "The cabaret 54 Below opens in the basement", "The New York Times, 3 Jun 2022 (via Wikipedia)"],
      ["Jan 2017", "President Obama pardons Ian Schrager", "CNN Style, Steve Dool, 9 Oct 2017"],
      ["Oct 2018", "Matt Tyrnauer's documentary Studio 54 comes out, with Schrager interviewed", "The New York Times, Glenn Kenny, 4 Oct 2018 (via Wikipedia)"],
      ["2020", "Studio 54: Night Magic, an exhibition at the Brooklyn Museum", "Rolling Stone, Angie Martoccio, 21 Oct 2020"],
    ],
    stage: ["Steve Rubell", "Ian Schrager", "Carmen D'Alessio", "Bianca Jagger", "Andy Warhol", "Halston", "Liza Minnelli", "Grace Jones", "Antonio Lopez", "Fiorucci", "Nikki Haskell", "Martha Wash", "Mark Benecke", "Michael Overington", "Mark Fleischman", "Rudolf Piper", "Jim Fouratt"],
    rooms: ["Xenon", "Régine's", "Copacabana", "Peppermint Lounge", "Mudd Club", "Paradise Garage", "Palladium"],
    said: [
      // Search pages, 26 Dec 2026: six more voices from the transcripts; the first nine boxes are nine different people.
      { episode: "s02e04", who: "Nikki Haskell", time: "00:13:49", quote: "So I dragged them to the opening of Studio 54. I said, oh, this is going to be the greatest club. You're going to just love it. So we get there. It was very early. It was like 10:30." },
      { episode: "s01e10", who: "Joey Arias", time: "00:58:15", quote: "54 is blocked off... We were in the front, with Fiorucci, all the Italians. People squashing to get in. And when he opened the velvet rope, we were kind of the first ones walking in, and we just could not believe it. It was like the Palace of Versailles." },
      { episode: "s03e02", who: "Martha Wash", time: "00:10:08", quote: "I remember being afraid to perform on that bridge because the bridge moved. Sometimes the bridge would move forward out over the audience while we were performing." },
      { episode: "s03e04", who: "Man Parrish", time: "00:12:07", quote: "We would go to Studio 54 like three times a week, but we couldn't get in. So we would park our Gremlin next door. And when a limousine came to unload, we would duck down, run along..." },
      { episode: "s06e05", who: "Nora Burns", time: "00:17:11", quote: "This limousine pulled up and the driver was like, do you guys want to go to Studio 54? ... He opened our door, held up his fingers, two, and everyone sort of parted. And we walked in." },
      { episode: "s03e06", who: "Eric Goode", time: "00:01:45", context: "Before he opened Area", quote: "I was spending most of my days making clothing to get into Studio 54. I shopped at Canal Rubber and Canal Plastics... and spent all day long trying to make outrageous outfits to get into Studio 54 and then the Mudd Club." },
      { episode: "s01e02", who: "Michael Musto", time: "00:06:36", context: "Sent by his features editor, Cynthia Heimel", quote: "She sent me to Studio 54 to interview Steve Rubell... I looked like a wire hanger that had been unspooled with like some Brillo on my head in a zippered turtleneck my mother had got me from Sears Roebuck... And every time after that, when Steve Rubell saw me at the door, he would pull me in." },
      { episode: "s04e05", who: "Dustin Pittman", time: "00:07:48", context: "The celebrities' side of the curtain", quote: "I knew Ian and Steve very well... There was a separate area for celebrities, whether it's Halston or Calvin or Bianca, and then there would be a curtain that came down. Every once in a while they would raise the curtain and people could dance with the celebrities." },
      { episode: "s02e10", who: "Brian Belovitch", time: "00:37:08", context: "Sent by Antonio Lopez before the opening", quote: "I sat down in the middle of all of this construction and all of this craziness going on. And I kept saying, where's Carmen? Is Carmen here? ... Antonio had sent me to be one of the girls descending on the swings... And she's like, oh, it's too late. We did that. We're done with that." },
      { episode: "s04e06", who: "Lauren Ezersky", time: "00:12:48", quote: "I went to Studio 54. I was there opening night... Then the doors open and we all just ran in, and the music was great. It was just like, this place is amazing." },
      { episode: "s03e01", who: "Patricia Field", time: "00:14:46", context: "Her go-to club in the 70s", quote: "I have a lot of memories of Studio 54. I used to go there. That was my go-to place... At a certain point, they knew me." },
      { episode: "s02e11", who: "Richard Boch", time: "00:43:41", context: "On the door at the Mudd Club", quote: "When the Mudd Club opened, a guy named Michael Overington, who was the manager of Studio 54, used to come down to Mudd a lot... He would always give me drink tickets or tell me if there was going to be some kind of event and say, you know, you got to come." },
      { episode: "s02e04", who: "Nikki Haskell", time: "00:15:47", quote: "A lot of people didn't get in, a lot of celebrities, and that was like the front page of the paper, couldn't get into Studio 54, and that's how it became famous." },
      { episode: "s01e10", who: "Joey Arias", time: "00:57:56", quote: "I remember Antonio Lopez was one of the art directors for the opening. And we were part of the opening." },
      { episode: "s05e01", who: "Nell Campbell", time: "00:30:18", quote: "That of course was a giant discotheque in an old theater. Tons of people could fit into Studio 54. Whereas we were much smaller." },
      { episode: "s05e05", who: "Brad Gooch", time: "00:08:24", context: "Uptown or downtown", quote: "Studio 54 is a little early for me. I did go to Studio 54 a few times, but I was more like a downtown person." },
      { episode: "s06e03", who: "Johnny Dynell", time: "00:14:34", context: "A downtown DJ", quote: "I never went to Studio. People... think I was a DJ at Studio. I was like, I never even went to Studio." },
    ],
    portrait: { photo: studio54Photo, phone: studio54PhotoPhone, polaroid: studio54Polaroid, focus: "45%", credit: STUDIO_54_CREDIT },
    timelineEvent: "studio-54",
  },
  // Disco 2000 (Lisa via the coordinator, 14 Nov 2026) belongs on the Limelight page: it was the Club Kids' Wednesday there.
  limelight: {
    opened: "1983",
    closed: "2001",
    address: "Sixth Avenue at 20th Street",
    aka: "home of Disco 2000",
    story:
      "Peter Gatien opened his New York Limelight in the deconsecrated Church of the Holy Communion, with five staircases climbing from the nave to lounges, chapels and VIP rooms. It ran for eighteen years and had a different crowd every night - Rock and Roll Church, industrial, gay nights, fashion shows - and on Wednesdays Disco 2000, the Club Kids' wildest party, where the guests worked fourteen-hour days to look that effortless. Raids and closures came in the 90s; Gatien sold the church in 2001.",
    timeline: [
      ["1845", "Richard Upjohn's Church of the Holy Communion is finished on Sixth Avenue"],
      ["Nov 1983", "Peter Gatien opens the New York Limelight in the old church"],
      ["1984", "Willi Smith shows his Fashionable Fast-Food Uniforms there"],
      ["1986", "Joey Arias first sings as Billie Holiday at the Limelight"],
      ["1990", "Disco 2000 takes over Wednesdays; Ernie Glam, Waltpaper, Jenny Talia and Amanda Lepore are its stars"],
      ["Oct 1995", "Police raid the club; it is closed from 1996 to 1998"],
      ["2001", "Gatien sells the church; in 2003 it reopens as Avalon"],
    ],
    stage: ["Peter Gatien", "Disco 2000", "Club Kids", "Ernie Glam", "Waltpaper", "Amanda Lepore", "Larry Tee", "Richie Rich", "Kenny Kenny", "James St. James", "Marc Berkley", "Joey Arias", "Jayne County", "Susanne Bartsch", "Lady Bunny", "Trey Speegle", "Linda Simpson"],
    rooms: ["Disco 2000", "The Tunnel", "Club USA", "Palladium", "Pyramid Club", "Roxy", "Webster Hall", "Area"],
    said: [
      { episode: "s01e04", who: "Peter Gatien", time: "00:30:55", quote: "We developed a night like Rock and Roll Church that lasted literally nine, ten years. To those people, Disco 2000 didn't exist." },
      { episode: "s01e05", who: "Ernie Glam", time: "00:17:45", quote: "People think that we were just partying all the time, but in the early years of Disco 2000 when we arrived at the Limelight... we were literally working 14-hour days." },
      { episode: "s01e06", who: "Waltpaper", time: "00:28:41", quote: "I was on the stage at Limelight and I used to roll my eyes in the back of my head and pretend I was a dragonfly. And so I was always fluttering my wings." },
      { episode: "s02e07", who: "Jenny Talia", time: "00:15:07", quote: "I have so many incredible memories. Disco 2000, all of us just kind of merrily running through the club and running through the streets in the main room." },
      { episode: "s02e09", who: "Linda Simpson", time: "00:26:02", quote: "Because I think Disco 2000 went later than we did, people would hop over from the Pyramid to the Limelight." },
      { episode: "s04e07", who: "Trey Speegle", time: "00:26:23", quote: "This guy had his bag, and out of the bag, a gun fell on the ground, like at my feet. And I looked up at him and he said, You didn't see that. And I said, I didn't see that." },
      { episode: "s05e07a", who: "Christopher Comp", time: "00:02:50", quote: "I have always been a behind-the-scenes kind of guy. I think that's why I fell into the role at Limelight with Michael Alig that I did - a lot of the planning and a lot of the office grunt work. But I got to be really creative in doing that." },
      { episode: "s01e09", who: "Moby", time: "00:07:02", quote: "I had just DJ'd for the first time at Limelight. And Michael took me to Peter Gatien's office... Michael said, Moby, this is Peter. Peter, this is Moby. He's a new DJ. And Peter just looked at me and went back to what he was doing." },
      { episode: "s01e02", who: "Michael Musto", time: "00:00:01", quote: "Once when I showed up at Limelight, Tom, the manager, on the walkie-talkie: Michael Musto's here, have his drink ready when he reaches the top of the stairs at the library." },
      { episode: "s05e09", who: "Screamin' Rachael Cain", time: "00:07:12", context: "Meeting Michael Alig", quote: "He was having a little party. I believe it was at the Limelight and it was really small. We thought it was going to be big inside because there were people waiting." },
    ],
    portrait: { photo: limelightPhoto, phone: limelightPhotoPhone, polaroid: limelightPolaroid, focus: "35%", credit: LIMELIGHT_CREDIT },
    timelineEvent: "limelight",
  },
  // Batch 2 (Lisa, 16 Nov 2026). Facts: Wikipedia "Danceteria", "Tunnel (New York nightclub)", "Pyramid Club (New York City)",
  // "Palladium (New York City)" (checked 16 Nov 2026), Gallery 98 cards, Village Preservation (Jillian Jonas) and the guests'
  // episodes. Pictures: sources sheet, Round 8.
  danceteria: {
    opened: "1980",
    closed: "1986",
    address: "30 West 21st Street",
    story:
      "Rudolf Piper and Jim Fouratt opened it as an after-hours club on West 37th Street - named, Rudolf says, when they walked past a cafeteria and someone wanted a dancing area instead. After a liquor raid it came back on four floors of a 21st Street loft building: a dance floor, a video lounge, the Congo Bill room and a bar on the roof. Ruth Polsky booked the new bands, Haoui Montaug ran No Entiendes, Madonna sang her first song on its stage, and Keith Haring cleared the tables.",
    timeline: [
      ["May 1980", "Rudolf Piper and Jim Fouratt open the first Danceteria at 252 West 37th Street, with a video lounge"],
      ["Oct 1980", "A liquor raid: 35 staff arrested, and the club is shut down"],
      ["1982", "It reopens on four floors of 30 West 21st Street - Congo Bill on the fourth, Wuthering Heights on the roof"],
      ["1982", "Madonna's first show, Everybody, at Haoui Montaug's No Entiendes night"],
      ["1983-84", "Ruth Polsky books the new wave - New Order, the Smiths, the Beastie Boys, Sade"],
      ["1985", "Desperately Seeking Susan films its disco scene there; Sally Randall stages a lip-sync Jesus Christ Superstar"],
      ["1986", "The 21st Street Danceteria closes"],
    ],
    stage: ["Rudolf Piper", "Jim Fouratt", "Haoui Montaug", "Madonna", "Keith Haring", "Jean-Michel Basquiat", "Ann Magnuson", "Joey Arias", "Pulsallama", "Sally Randall", "Trey Speegle", "Mark Kamins", "Sean Cassette", "Karen Finley", "Beastie Boys", "LL Cool J", "RuPaul", "Martin Burgoyne", "Klaus Nomi", "John Sex", "Lady Bunny", "Tish Gervais"],
    rooms: ["Mudd Club", "Studio 54", "Club 57", "Pyramid Club", "Area", "Palladium", "Peppermint Lounge", "The Ritz"],
    said: [
      { episode: "s01e07", who: "Rudolf Piper", time: "00:53:39", quote: "We passed in front of a cafeteria and somebody said, Oh, I don't want a cafeteria, I want a dancing area. And I said, This is the name, this is the name." },
      { episode: "s04e07", who: "Trey Speegle", time: "00:11:17", quote: "The second Danceteria was on 21st Street, but the first one was on 37th Street. It was illegal. Keith Haring was a busboy. You couldn't buy drinks directly. You had to buy a drink ticket." },
      { episode: "s01e10", who: "Joey Arias", time: "00:40:39", quote: "We did the Andy Edie Show at Danceteria, the Congo Bill room. We put up all tinfoil and silver balloons and television monitors. And we came out singing I Got You Babe." },
      { episode: "s01e07", who: "Rudolf Piper", time: "01:01:57", quote: "Ann Magnuson came and said, I want to make an accordion show inside the elevator. I said, Great... It was the first elevator in the world that had live music in it." },
      { episode: "s06e02", who: "Christina Visca", time: "00:50:32", quote: "Oh, I went to Danceteria all the time. I lived in Chelsea almost my whole life. I loved it... I think we all saw Madonna perform there." },
      { episode: "s06e07", who: "Sally Randall", time: "00:26:24", quote: "My absolutely favorite memory of you was when I did Jesus Christ Superstar, the lip sync drag queen opera." },
      { episode: "s01e09", who: "Moby", time: "00:49:11", quote: "In 1983, I went to Danceteria to see Mission of Burma and Bad Brains... then I walked upstairs and there was the hip-hop DJ, and then the gay DJ. It was the first time I'd been exposed to celebratory dance culture." },
      { episode: "s01e01", who: "Dianne Brill", time: "00:17:29", quote: "I remember once there was a roof party, all white tablecloths and fancy dinner, on the roof of Danceteria, which was quite rough and you could actually fall over... And the elevator was going up to heaven and down to hell. They never worked." },
      { episode: "s01e05", who: "Ernie Glam", time: "00:05:24", quote: "I recognized him [Michael Alig] from Danceteria, because I remember he used to do those... They weren't called hot body contests, they were called like bad boy nights." },
    ],
    portrait: { photo: dancePhoto, phone: dancePhotoPhone, polaroid: dancePolaroid, focus: "50%", credit: DANCETERIA_CREDIT },
    timelineEvent: "danceteria",
  },
  tunnel: {
    opened: "1986",
    closed: "2001",
    address: "220 Twelfth Avenue",
    story:
      "A long, narrow club in an old freight warehouse by the Hudson, named for its main room - railroad tracks still ran through a sunken part of the dance floor. Rudolf Piper ran it in the early years, and in its basement the Club Kids were born: Larry Tee, Lady Bunny and friends throwing parties in what Larry calls a dump room. Peter Gatien took it over in 1992; Sunday nights belonged to hip-hop, the weekend to house, with Junior Vasquez in the booth after the Sound Factory closed.",
    timeline: [
      ["1986", "Tunnel opens in the Terminal Stores warehouse at 220 Twelfth Avenue, train tracks still in the floor"],
      ["1987", "Rudolf Piper's years: the Club Kids start in the basement, Larry Tee's Celebrity Club among the first parties"],
      ["1992", "Peter Gatien takes over the club"],
      ["1990s", "Sunday nights become New York's hip-hop showcase - Peter Gatien remembers Nas and Lil' Kim on its stage"],
      ["1995", "Junior Vasquez plays there after the Sound Factory closes"],
      ["2001", "Tunnel closes"],
    ],
    stage: ["Rudolf Piper", "Peter Gatien", "Club Kids", "Larry Tee", "Lady Bunny", "Amanda Lepore", "RuPaul", "John Sex", "Kenny Scharf", "Chi Chi Valenti & Johnny Dynell", "Junior Vasquez", "Danny Tenaglia", "Funkmaster Flex", "Christina Visca", "Really Denise", "Nina Hagen"],
    rooms: ["Limelight", "Club USA", "Palladium", "Sound Factory", "Roxy", "The World", "Twilo", "Nell's"],
    said: [
      { episode: "s01e04", who: "Peter Gatien", time: "00:53:20", quote: "If you got to be on stage at Tunnel Sunday nights, you had bragging rights. You were big dog in the neighborhood." },
      { episode: "s03e08", who: "Larry Tee", time: "00:17:54", quote: "In the basement. And it was a dump room. It really wasn't a place where you would put a big party. But they liked the energy that we had." },
      { episode: "s02e07", who: "Jenny Talia", time: "00:12:46", quote: "In the back of Tunnel, Lady Bunny did a game show. And my mother was one of the contestants, and my mother won." },
      { episode: "s02e07", who: "Jenny Talia", time: "00:16:57", quote: "It was a New Year show at Tunnel, and she signed my head in Arabic... I was just like, wow, Nina Hagen is signing my head in Arabic." },
      { episode: "s05e07b", who: "Really Denise", time: "00:46:59", quote: "Do you remember the softball parties we used to have? Like, Tunnel would have a team. World would have a team." },
      { episode: "s06e02", who: "Christina Visca", time: "00:15:43", quote: "I also worked for Peter later on. I managed USA and the Tunnel in the big 90s." },
      { episode: "s05e07b", who: "Really Denise", time: "00:40:07", quote: "It was so hard to get into clubs. So I got a job at Tunnel as a cocktail waitress. That's how I figured I'm going to get in... I was cocktail waitressing on the platform where the upstairs DJ was." },
      { episode: "s06e03", who: "Chi Chi Valenti", time: "00:34:08", quote: "Around 1986, '87, Johnny was playing on the main dance floor of the Tunnel. The voguers were the first kind of children that came down to dance in the big club. Occasionally they would have a trophy with them... and they would be voguing outside Johnny's booth." },
      { episode: "s01e07", who: "Rudolf Piper", time: "00:39:18", quote: "Did you ever see that there was another tunnel below the Tunnel? ... Another tunnel exactly the same size as the tunnel we know, underneath the Tunnel." },
      { episode: "s06e10", who: "Kenneth Hash", time: "00:25:22", context: "Hosting the bathroom with Walt", quote: "My favorite club aesthetically was when me and Walt hosted in the bathroom at Tunnel. It was like 25 stalls, 15 urinals and a DJ booth and a dance floor and like three couches. And Lady Bunny was in there with us." },
    ],
    portrait: { photo: tunnelPhoto, phone: tunnelPhotoPhone, polaroid: tunnelPolaroid, focus: "45%", credit: TUNNEL_CREDIT },
    timelineEvent: "tunnel-reopens",
  },
  "pyramid-club": {
    opened: "1979",
    closed: "2020",
    address: "101 Avenue A",
    story:
      "A small bar on Avenue A with a pyramid over the door that became the home of East Village drag: not pageant drag but punk, witty, pop-culture drag, as Linda Simpson puts it. RuPaul played his first New York show there, Lady Bunny started Wigstock from it, and the stage belonged to Hattie Hathaway, John Sex, Wendy Wild, Ann Magnuson and later Linda's own parties. You had to make an effort to get there - which was the point.",
    timeline: [
      ["1979", "The Pyramid Cocktail Lounge opens at 101 Avenue A"],
      ["1982", "RuPaul plays his first New York show there; John Jesurun starts his serial play Chang in a Void Moon"],
      ["1985", "Pyramid performer Lady Bunny hosts the first Wigstock in Tompkins Square Park"],
      ["Mid-80s", "Whispers, the Sunday gay party, is the night to be at the Pyramid"],
      ["1990", "Linda Simpson and DJ Dany Johnson start their Wednesday party, Bunny hosting"],
      ["1992-95", "ANOHNI's Blacklips Performance Cult plays every Monday at midnight"],
      ["2020", "The Pyramid closes during the pandemic"],
    ],
    stage: ["Linda Simpson", "Lady Bunny", "RuPaul", "Lypsinka", "Brian Butterick", "John Sex", "Wendy Wild", "Ann Magnuson", "Tina L'Hotsky", "Taylor Mead", "John Kelly", "Trey Speegle", "Waltpaper", "Miss Guy", "Chi Chi Valenti & Johnny Dynell", "Keith Haring", "Jean-Michel Basquiat", "Ethyl Eichelberger", "Deee-Lite", "Hapi Phace"],
    rooms: ["Boy Bar", "Club 57", "Danceteria", "Mudd Club", "Limelight", "Disco 2000", "Roxy", "Wigstock"],
    said: [
      { episode: "s02e09", who: "Linda Simpson", time: "00:11:29", quote: "It had like a punkish quality in that it was taking a genre that was stale and shaking it up... There wasn't anything like that happening anywhere else in the world." },
      { episode: "s02e09", who: "Linda Simpson", time: "00:16:51", quote: "It seemed very insider-y. You either got the humor or you didn't. And first of all, you had to make an effort to get there, because it was way the hell over on Avenue A." },
      { episode: "s04e07", who: "Trey Speegle", time: "00:04:28", quote: "When I did Straight to Hell at the Pyramid, John Waters was one of the first people to do the show." },
      { episode: "s01e06", who: "Waltpaper", time: "00:18:32", quote: "We were like, oh my God, Diahann Carroll's here. And it took me a while... after I met Linda Simpson and saw Rube perform at Pyramid. I was like, oh, it's not Diahann Carroll." },
      { episode: "s04e09", who: "Susan Seidelman", time: "00:02:24", quote: "There was a great wall on St. Mark's Place that was fly-posted with posters for bands, for the Pyramid Club, for anyone who wanted to put a Xerox of themselves up." },
      { episode: "s03e10", who: "Miss Guy", time: "00:32:45", quote: "There was a journal entry from March of 89, at like 5:45 in the morning. And I wrote, Me and Bunny went to Pyramid, the Building and the Roxy tonight." },
      { episode: "s04e10", who: "Ann Magnuson", time: "00:23:16", quote: "I met Kestutis Nakas, who's one of the authors of the new Pyramid book. He was a young theater student at NYU, and I ended up being in his production of Titus Andronicus at the Pyramid a few years later." },
      { episode: "s03e08", who: "Larry Tee", time: "00:07:51", quote: "We were going up to the Pyramid Club a lot. So we kind of opened our own Pyramid Club, called the Celebrity Club, in Atlanta." },
      { episode: "s06e03", who: "Johnny Dynell", time: "00:42:43", quote: "I was the DJ at the Pyramid. I was the DJ at the Boy Bar. And I watched drag." },
      { episode: "s04e11", who: "Elyssa Maxx Goodman", time: "01:04:35", context: "Why she writes about drag", quote: "I knew about the Pyramid Club early on. I knew about Club 82 and I knew all the people who were moving in these scenes, but I wanted everyone else to know it too." },
    ],
    portrait: { photo: pyramidPhoto, phone: pyramidPhotoPhone, polaroid: pyramidPolaroid, focus: "45%", credit: PYRAMID_CREDIT },
    timelineEvent: "pyramid",
  },
  palladium: {
    opened: "1985",
    closed: "1997",
    address: "126 East 14th Street",
    story:
      "After prison and Studio 54, Steve Rubell and Ian Schrager took over a 1927 movie palace on 14th Street and had Arata Isozaki build a club inside it. Keith Haring painted the backdrop, Basquiat and Francesco Clemente made art for the Mike Todd Room, Andy Warhol designed the drink tickets - Eric Goode calls it a bigger, better Area. Sally Randall and Christina Visca worked its door, and for the teenagers who got in it was Babylon. Peter Gatien ran it from 1992 until NYU bought it.",
    timeline: [
      ["1927", "Thomas Lamb's Academy of Music opens as a movie palace"],
      ["1976", "Renamed the Palladium, it becomes a rock concert hall"],
      ["May 1985", "Steve Rubell and Ian Schrager open the club, with Arata Isozaki's interior and Keith Haring's backdrop"],
      ["Sep 1985", "Azzedine Alaïa shows his collection there"],
      ["Oct 1986", "Rudolf Piper's party for Liberace, white pianos all over the club"],
      ["1992", "Peter Gatien takes over"],
      ["Aug 1997", "The Palladium closes; NYU tears it down for a dormitory"],
    ],
    stage: ["Steve Rubell", "Ian Schrager", "Arata Isozaki", "Keith Haring", "Jean-Michel Basquiat", "Francesco Clemente", "Kenny Scharf", "Andy Warhol", "Rudolf Piper", "Sally Randall", "Christina Visca", "Lincoln Palsgrove IV", "Jennifer Rubell", "Martha Plimpton", "Liberace", "Michael Musto", "Dianne Brill", "Madonna", "Boy George", "Peter Gatien"],
    rooms: ["Area", "Studio 54", "Danceteria", "Limelight", "The Tunnel", "Club USA", "Nell's"],
    said: [
      { episode: "s06e06", who: "Lincoln Palsgrove IV", time: "00:09:57", quote: "I can remember the Mike Todd Room like it was yesterday because it was just like Babylon, seeing all of the people in this huge space. I've never experienced anything like it." },
      { episode: "s03e06", who: "Eric Goode", time: "00:22:49", quote: "He did the Mike Todd Room with Jean-Michel Basquiat, and the Keith Haring on the dance floor, and the Kenny Scharf, and the Francesco Clemente. He set a bigger, better mousetrap." },
      { episode: "s06e07", who: "Sally Randall", time: "00:40:24", quote: "Especially at Palladium, you did have to have your social graces, because you weren't just letting in downtown kids." },
      { episode: "s01e07", who: "Rudolf Piper", time: "01:05:14", quote: "We rented eight or ten white pianos, with the pianists dressed in white tuxedos, playing all over the club. And only two thousand people came. Would you not go to a Liberace party?" },
      { episode: "s06e02", who: "Christina Visca", time: "00:44:36", quote: "I met most of the club kids when I was doing the door at Palladium. I would say 85, 86 is when you guys started coming around." },
      { episode: "s06e05", who: "Nora Burns", time: "00:13:46", quote: "He did this giant thing called Drag Aid, a drag queen AIDS benefit at Palladium... You had 50 drag queens who were supposed to go on between two and four." },
      { episode: "s06e02", who: "Christina Visca", time: "00:37:58", quote: "Sometimes I would do the door for a private party at the Basquiat Room and in Palladium as well. So, you know, those were incredible years." },
      { episode: "s01e05", who: "Ernie Glam", time: "00:26:38", quote: "I remember seeing James at clubs like Area and Palladium - this was like 1985 - and he was always jumping around, hopping, and he would wear his hair in these pigtails like Pippi Longstocking." },
      { episode: "s06e06", who: "Lincoln Palsgrove IV", time: "00:14:20", quote: "We would go together to the Palladium with Jennifer [Rubell], and of course Jennifer had carte blanche being Steve's niece. We would just scooch up the 13th Street entrance and go right into the Mike Todd Room." },
      { episode: "s06e10", who: "Kenneth Hash", time: "00:03:51", context: "His first club job", quote: "Kenny Kenny was working the door and Steve Lewis was over there, so Steve Lewis hired me... And then I started working on Saturdays at Palladium. That was my first club and my first thing." },
    ],
    portrait: { photo: palladiumPhoto, phone: palladiumPhotoPhone, polaroid: palladiumPolaroid, focus: "40%", credit: PALLADIUM_CREDIT },
    timelineEvent: "palladium",
  },
  "boy-bar": {
    opened: "1984",
    closed: "c. 1995",
    address: "15 St. Marks Place",
    story:
      "A gay bar on St. Marks Place whose little upstairs stage became a school for drag supermodels. Matthew Kasten made the Boy Bar Beauties into a polished ensemble with house rules - no wonky shoes, no wonky hair - and shared wigs, outfits and hairdressers. Connie Fleming, Miss Guy and Zaldy all took its crown or its stage, Johnny Dynell played the records, and on Thursdays the East Village came to watch. Jillian Jonas was its house photographer in the 90s.",
    timeline: [
      ["Oct 1984", "Boybar opens at 15 St. Marks Place with a Georges Piette photograph party"],
      ["Mid-80s", "Matthew Kasten starts the Boy Bar Beauties shows; Connie Fleming is pushed onto the stage at her first one"],
      ["Late 80s", "Thursday drag shows draw the East Village - Ernie Glam and Miss Guy watch every week"],
      ["1990s", "Miss Boy Bar crowns go to Shannon, Perfidia, Zaldy and more"],
      ["15 Sep 1994", "Boy Bar reopens; Jillian Jonas photographs its shows all year"],
    ],
    stage: ["Connie Fleming", "Miss Guy", "Zaldy", "Lady Bunny", "Lypsinka", "Sherry Vine", "Raven O", "Varla Jean Merman", "Coco Peru", "International Chrysis", "Kevin Aviance", "Chi Chi Valenti & Johnny Dynell", "Ernie Glam", "Nora Burns", "Lahoma Van Zandt", "Matthew Glamorre", "Cody Ravioli"],
    rooms: ["Pyramid Club", "Club 57", "Wigstock", "Limelight", "The Tunnel"],
    said: [
      { episode: "s02e05", who: "Connie Fleming", time: "00:13:19", quote: "'But you're going to be in the shows.' And the train pulled off... I went to the first rehearsal. I was super, super, super nervous and ran downstairs, threw up a little bit, I think, and then ran back up." },
      { episode: "s02e05", who: "Connie Fleming", time: "00:17:00", quote: "I think shoes had to match the outfit or go with the outfit or have an element of the outfit. No wonky hair." },
      { episode: "s03e10", who: "Miss Guy", time: "00:33:55", quote: "I never hesitated to walk down to Boy Bar from the Chelsea Hotel, where I was living for a while, in high heels, and walk home at the end of the night." },
      { episode: "s04e04", who: "Zaldy", time: "00:23:46", quote: "I don't see myself as a performer... Being forced on that stage was really nerve-wracking. I just remember how nervous I was, but I did do it. And I ended up winning." },
      { episode: "s06e05", who: "Nora Burns", time: "00:46:14", quote: "Matthew Kasten from Boy Bar would always call me and tell me the latest drag queen off the bus." },
      { episode: "s01e05", who: "Ernie Glam", time: "00:28:50", quote: "I used to go to this club called Boy Bar on St. Mark's Place in the East Village, and I would go there every Thursday to watch the drag shows." },
      { episode: "s03e10", who: "Miss Guy", time: "00:26:06", quote: "Every Thursday, I'd go to Boy Bar and watch the queens perform... So one night, Matthew Kasten came up to me at Boy Bar after the show and said, I like the way you look, you're always dressed up. Would you ever want to do a show here?" },
      { episode: "s04e04", who: "Zaldy", time: "00:24:11", quote: "There was this amazing person, International Crisis, who I loved. And Crisis was like, oh, as the new Miss Boy Bar, your duties are on." },
      { episode: "s06e03", who: "Johnny Dynell", time: "00:42:43", quote: "I was the DJ at the Pyramid. I was the DJ at the Boy Bar. And I watched drag." },
    ],
    portrait: { photo: boyBarPhoto, phone: boyBarPhotoPhone, polaroid: boyBarPolaroid, focus: "50%", credit: BOY_BAR_CREDIT },
  },
  // Batch 3 (Lisa, 16 Nov 2026: "keep building"). Facts: Wikipedia "Club 57 (nightclub)", "Nell's", "Paradise Garage",
  // "The Roxy (New York City)" (checked 16 Nov 2026); Club USA has no Wikipedia page - Peter Gatien's, Eric Goode's and Christina
  // Visca's episodes and a 1993 Gallery 98 card. Pictures: sources sheet, Round 9.
  "club-57": {
    opened: "1978",
    closed: "1983",
    address: "57 St. Mark's Place",
    story:
      "Stanley Strychacki opened it in the basement of the Holy Cross Polish National Church - a little Polish hall under a church, as Joey Arias puts it - and Ann Magnuson ran it. The School of Visual Arts kids made it their playground: Keith Haring, Kenny Scharf and John Sex, monster movies on Tuesdays, Lady Wrestling, Putt-Putt Reggae and Model World of Glue nights, all done on five cents. Johnny Dynell calls it kooky and kinky next to the dark Mudd Club, and the guests went to both.",
    timeline: [
      ["1978", "Stanley Strychacki opens Club 57 in the church basement at 57 St. Mark's Place"],
      ["1979", "Ann Magnuson becomes its manager; Tuesday is Monster Movie Club"],
      ["1979-81", "Theme nights: Lady Wrestling, Putt-Putt Reggae, Model World of Glue, a salute to NASA"],
      ["1981", "Keith Haring curates his Black Light show there"],
      ["Early 80s", "Holly Woodlawn plays Maria in A Sound of Muzak, with Michael Musto in three roles"],
      ["1983", "Club 57 closes"],
      ["2017-18", "MoMA shows Club 57: Film, Performance, and Art in the East Village"],
    ],
    stage: ["Ann Magnuson", "Stanley Strychacki", "Keith Haring", "Kenny Scharf", "John Sex", "Wendy Wild", "Pulsallama", "Joey Arias", "Michael Musto", "Holly Woodlawn", "Marc Shaiman", "Scott Wittman", "Klaus Nomi", "Tseng Kwong Chi", "Lypsinka", "Charles Busch", "Cyndi Lauper", "Madonna", "Dany Johnson"],
    rooms: ["Mudd Club", "Pyramid Club", "Danceteria", "Area", "Max's Kansas City", "CBGB"],
    also: { heading: "On the Library shelf", names: ["Club 57: Film, Performance, and Art in the East Village"] },
    said: [
      { episode: "s04e10", who: "Ann Magnuson", time: "00:37:29", quote: "It was all done on five cents, basically. And I just liked that. I like things that are not money driven and that require ingenuity. So Club 57 was a perfect place for that." },
      { episode: "s04e10", who: "Ann Magnuson", time: "00:58:01", quote: "At Club 57, we recreated a spaceship and had a salute to NASA where we all landed on the moon." },
      { episode: "s01e10", who: "Joey Arias", time: "00:28:26", quote: "It opened up as a monster movie club, because we were all the neighborhood, so it was just the gang. It was a little shitty Polish hall underneath the church." },
      { episode: "s06e03", who: "Johnny Dynell", time: "00:29:54", quote: "57 was kooky and kinky and just like, you know, zippity doo-dah. It was really fun. Mudd was like heroin, it was black." },
      { episode: "s01e02", who: "Michael Musto", time: "00:55:54", quote: "This was when you had to be a real insider, like an outlaw party, and that's what Club 57 was all about. And then MoMA had an exhibit a couple years ago of Club 57, and like, what?" },
      { episode: "s02e11", who: "Richard Boch", time: "00:55:23", quote: "Not to take anything away from Club 57, it was like the Mudd Club in the sense that it was sort of this petri dish, this incubator for a lot of talent." },
      { episode: "s01e02", who: "Michael Musto", time: "00:55:24", quote: "I was in A Sound of Muzak by Marc Shaiman and Scott Wittman. Holly Woodlawn was Maria von Trapp at Club 57... I played a triple role. I was Sister Morphine, one of the nuns. I wanted to be Sister Sledge, but that was taken." },
      { episode: "s03e06", who: "Eric Goode", time: "00:18:10", quote: "We took a page out of the early, very funky theme nights that the Mudd Club did and Club 57 did. And then we just took it to a much higher level." },
      { episode: "s01e10", who: "Joey Arias", time: "00:57:19", quote: "We never had phones at home. We just all hung out in the street. Club 57, the Mudd Club, Studio 54, or whatever." },
      { episode: "s05e05", who: "Brad Gooch", time: "00:33:42", context: "Keith Haring and Kenny Scharf", quote: "They didn't just discover Club 57, they kind of invented it. They went into it one afternoon after SVA: what's this little bar down here?" },
      { episode: "s05e08", who: "April Palmieri", time: "00:09:22", context: "How she found it", quote: "I went to Club 57 because they had the Monster Movie Club. That was the first incarnation of their reaching out to the local kids. And John Sex was there with Wendy." },
    ],
    portrait: { photo: club57Photo, phone: club57PhotoPhone, polaroid: club57Polaroid, focus: "55%", credit: CLUB_57_CREDIT },
  },
  "nell-s": {
    opened: "1986",
    closed: "2004",
    address: "246 West 14th Street",
    story:
      "Keith McNally and Lynn Wagenknecht of the Odeon asked their friend Nell Campbell, Columbia in The Rocky Horror Show, whether she wanted to do a nightclub. They took an old store on 14th Street and made it a shabby-grand English gentleman's club: overstuffed sofas, dinner, jazz upstairs, a dance floor downstairs, a black key mailed to the regulars. It held about 400 people, so the door was hard - Cher was turned away - and after the giant clubs it changed the whole scenario, as Rudolf Piper says. Jackie 60 started there.",
    timeline: [
      ["Fall 1986", "Nell Campbell, Keith McNally and Lynn Wagenknecht open Nell's on West 14th Street"],
      ["Feb 1987", "Andy Warhol's last night out is at Nell's"],
      ["Jun 1987", "Robert Mapplethorpe and Susan Sarandon host an amfAR dinner there"],
      ["1990", "Chi Chi Valenti and Johnny Dynell's Jackie 60 starts with a few tables on Tuesdays"],
      ["1990s", "Nell's turns into a jazz, reggae and hip-hop room; Biggie films Big Poppa there in 1995"],
      ["30 May 2004", "Nell's closes"],
    ],
    stage: ["Nell Campbell", "Keith McNally", "Lynn Wagenknecht", "Andy Warhol", "Robert Mapplethorpe", "Susan Sarandon", "Jessica Rosenblum", "Chi Chi Valenti & Johnny Dynell", "Jackie 60", "Run-DMC", "Michael Musto"],
    rooms: ["MK", "Area", "Palladium", "The Tunnel", "Studio 54", "Odeon"],
    said: [
      { episode: "s05e01", who: "Nell Campbell", time: "00:34:39", quote: "The joy of Nell's was the combination of uptown, downtown, arty, bankers, you know, the whole mix: rich, poor, gay, straight, cross-dressing." },
      { episode: "s05e01", who: "Nell Campbell", time: "00:35:10", quote: "Well, famously, Cher was turned away at the door. And you know what? I bumped into her in Barney's three days later." },
      { episode: "s01e07", who: "Rudolf Piper", time: "00:35:30", quote: "A few weeks before Tunnel opened, Nell's opened. And Nell's changed the whole scenario, because the whole scenario was always big clubs like Palladium." },
      { episode: "s04e07", who: "Trey Speegle", time: "00:29:14", quote: "It got fancier when Area opened and then later MK and Nell's. It got more sort of nightclubby and less about dancing." },
      { episode: "s02e08", who: "Michelangelo Signorile", time: "00:41:03", quote: "It started to split. And that's how we sort of saw Nell's come on the scene, and it was much more sedate." },
      { episode: "s03e06", who: "Eric Goode", time: "00:31:53", quote: "Nell's was a product of suddenly, you know, there being straight clubs. Nell's was very much that." },
    ],
    portrait: { photo: nellsPhoto, phone: nellsPhotoPhone, polaroid: nellsPolaroid, focus: "50%", credit: NELLS_CREDIT },
  },
  "paradise-garage": {
    opened: "1977",
    closed: "1987",
    address: "84 King Street",
    story:
      "Michael Brody built it in an old parking garage in SoHo around a sound system by Richard Long, and Larry Levan played there every weekend for ten years - the first club to put the DJ at the centre. Members only, mostly Black and Latino and gay, no alcohol, dancing till noon. The guests remember the garage door open on summer nights, meeting the ball kids there, and the closing weekend in September 1987, when people sat in the street afterwards.",
    timeline: [
      ["1977", "Michael Brody opens the 84 King Street Garage"],
      ["Jan 1978", "After a year of work it officially opens as the Paradise Garage, Larry Levan in the booth"],
      ["1978", "The main dance floor opens; the club holds 1,400"],
      ["1984", "A rooftop lounge in the style of Fire Island Pines is added"],
      ["Sep 1987", "The closing weekend; the lease ends on 1 October"],
      ["1992", "Larry Levan dies at 38"],
      ["2018", "The building is torn down for condominiums"],
    ],
    stage: ["Larry Levan", "Grace Jones", "Madonna", "Diana Ross", "Keith Haring", "Gwen Guthrie", "Boy George", "Christina Visca", "Luis \"Xtravaganza\" Camacho", "Patricia Field", "Chi Chi Valenti & Johnny Dynell", "Nick Egan"],
    rooms: ["The Loft", "The Saint", "Studio 54", "Sound Factory", "Funhouse", "Mudd Club"],
    said: [
      { episode: "s06e08", who: "William Norwich", time: "00:03:11", quote: "The next one was Paradise Garage, which was a gay club. It was exquisite. In the summer, particularly, you'd open the garage door. I'd never seen anything like it in my life." },
      { episode: "s01e08", who: "Luis \"Xtravaganza\" Camacho", time: "00:55:56", quote: "I went to Paradise Garage once, at the end. There was that big weekend when they were closing, and there was a big sit-in outside afterwards... So I lied to my mom that I was going somewhere else." },
      { episode: "s06e02", who: "Christina Visca", time: "00:05:00", quote: "First of all, I was a member of the Paradise Garage - you know, mostly Black and Hispanic." },
      { episode: "s05e04", who: "Nick Egan", time: "00:28:51", quote: "We had Heaven in England, but the Paradise Garage had some great music coming out of it, like Gwen Guthrie. So there was this like cultural perfect storm about to happen." },
      { episode: "s02e07", who: "Jenny Talia", time: "00:20:01", quote: "This gorgeous, glorious French woman - she danced at Paradise Garage, she was a Paradise Garage girl, and she was also a modeling agent. She found me behind the counter and said I should model." },
      { episode: "s06e03", who: "Johnny Dynell", time: "00:37:56", quote: "I would meet the kids at the Garage years ago, the ball kids, and also on the pier." },
      { episode: "s06e03", who: "Johnny Dynell", time: "00:12:33", quote: "The clubs were down here. The Paradise Garage was here, the Loft was here... The DJs were all playing here. It really was the center of the universe for a few years." },
      { episode: "s03e01", who: "Patricia Field", time: "00:15:13", context: "Larry Levan and the snowstorm", quote: "The Paradise Garage with Larry Levan. Of course. I love that place... You go in there like 2 a.m. You go out there like at 8 a.m. And it was daytime." },
      { episode: "s05e05", who: "Brad Gooch", time: "00:53:48", context: "Keith Haring's first Party of Life", quote: "At Keith's first Party of Life at Paradise Garage, Madonna performs, and this is before her album has come out. And it doesn't even go over that well." },
      { episode: "s05e09", who: "Screamin' Rachael Cain", time: "00:10:34", context: "Her first New York performance", quote: "Paradise Garage loved me and loved everything from Trax Records... Larry Levan was always very sweet." },
    ],
    portrait: { photo: pgPhoto, phone: pgPhotoPhone, polaroid: pgPolaroid, focus: "50%", credit: PARADISE_GARAGE_CREDIT },
  },
  "club-usa": {
    opened: "1992",
    closed: "c. 1995",
    address: "218 West 47th Street",
    story:
      "Peter Gatien's Times Square megaclub in an old theatre, the biggest of his empire: Eric Goode and Serge Becker built it, with a giant slide, a room by Thierry Mugler, one by Jean Paul Gaultier, furniture by H.R. Giger, Kenny Scharf - and a bar in the bathrooms. Fenton Bailey calls it the Club Kids' greatest creation. Christina Visca managed it with the Tunnel, Marc Berkley's Bump filled it with sweaty boys on Sundays, and the police came often.",
    timeline: [
      ["1992", "Peter Gatien opens Club USA in a Times Square theatre at 218 West 47th Street; 60 Minutes films the Club Kids before the opening"],
      ["1993", "Gender Bender, Ann Bennett and Roz Winter's audio-visual night in the men's and women's bathroom"],
      ["1994-95", "Christina Visca manages it alongside the Tunnel; Marc Berkley's Bump on Sundays"],
      ["c. 1995", "Club USA closes as the raids on Gatien's clubs begin"],
    ],
    stage: ["Peter Gatien", "Eric Goode", "Serge Becker", "Thierry Mugler", "Jean Paul Gaultier", "H. R. Giger", "Kenny Scharf", "Club Kids", "Christina Visca", "Marc Berkley", "Richie Rich", "Waltpaper", "Kenny Kenny", "Lady Bunny", "Junior Vasquez"],
    rooms: ["Limelight", "The Tunnel", "Palladium", "Sound Factory", "Roxy", "The World"],
    said: [
      { episode: "s01e04", who: "Peter Gatien", time: "00:42:20", quote: "When I opened Club USA, a captain from the local precinct came in and said, You know, Gatien, I'm happy you're here. Because any night I'm in a pissed-off mood, I know I can go in one of your places and torture you to death." },
      { episode: "s03e06", who: "Eric Goode", time: "00:37:10", quote: "We built USA. I put a bar in a bathroom for the first time ever - a bar in the men's and women's bathroom. We had a lot of fun with Peter Gatien's dollars." },
      { episode: "s06e02", who: "Christina Visca", time: "00:36:31", quote: "You had the Mugler room upstairs that Thierry Mugler designed. You had the Gaultier room. H.R. Giger designed some of the furniture... It was legendary, and it was gorgeous." },
      { episode: "s04e08", who: "Richie Rich", time: "00:39:37", quote: "Polly was a bartender, she had a shaved head... and she's like, to make money, I'm going to go to acting auditions. And she ended up being Pauley Perrette." },
      { episode: "s01e04", who: "Peter Gatien", time: "00:55:56", quote: "Just totally sweaty people having the best times of their life." },
      { episode: "s01e06", who: "Waltpaper", time: "00:48:52", quote: "I remember doing an interview for the pre-opening of Club USA. I think it was 60 Minutes. And we were all gathered in the stairwell." },
      { episode: "s04e02", who: "Mickey Boardman", time: "00:24:58", quote: "Jeffrey Fulvimari, remember that illustrator, who used to do these party invites for Club USA that I was obsessed with and would always save them all." },
      { episode: "s01e04", who: "Peter Gatien", time: "00:00:07", quote: "When I opened up USA, a captain from the local precinct came in and said, you know, Gatien, I'm happy you're here and I'll tell you why. Any night I'm in a pissed-off mood, I know I can go to one of your places and torture you to death." },
    ],
    portrait: { photo: clubUsaPhoto, phone: clubUsaPhotoPhone, polaroid: clubUsaPolaroid, focus: "50%", credit: CLUB_USA_CREDIT },
    timelineEvent: "club-usa",
  },
  roxy: {
    opened: "1978",
    closed: "2007",
    address: "515 West 18th Street",
    story:
      "A roller disco by the West Side Highway that turned into a club: in 1982 Kool Lady Blue brought hip-hop downtown on Friday nights with Afrika Bambaataa and the Rock Steady Crew, and Susanne Bartsch staged her first New London in New York show behind a curtain in a third of the room. In the early 90s Saturdays belonged first to the club kids' Locomotion, then to John Blair's muscle boys, with Lincoln Palsgrove IV on the door and Larry Tee as its big DJ.",
    timeline: [
      ["1978", "The Roxy opens as a roller disco at 515 West 18th Street"],
      ["Jun 1982", "Kool Lady Blue turns it into a hip-hop club on Fridays - Afrika Bambaataa, the Rock Steady Crew"],
      ["1983", "Knockout Night: it's dancing, it's skating"],
      ["1985", "Gene DiNino buys the Roxy"],
      ["Early 90s", "Saturday nights: Locomotion, then John Blair's muscle-boy party; Larry Tee is the big Roxy DJ"],
      ["Mar 2007", "The Roxy closes"],
    ],
    stage: ["Afrika Bambaataa", "Rock Steady Crew", "Madonna", "Susanne Bartsch", "John Blair", "Lincoln Palsgrove IV", "Larry Tee", "Miss Guy", "Lady Bunny", "Patricia Field", "Peter Allen", "Nora Burns", "Linda Evangelista"],
    rooms: ["Sound Factory", "Pyramid Club", "Disco 2000", "Limelight", "The World", "Red Zone"],
    said: [
      { episode: "s06e06", who: "Lincoln Palsgrove IV", time: "00:41:28", quote: "The Roxy is a very interesting spot, because it was one of the first instances where club life was starting to change en masse... It was a roller skating rink." },
      { episode: "s06e06", who: "Lincoln Palsgrove IV", time: "00:42:45", quote: "I can remember vividly having to go down into a massive crowd and pull in Linda Evangelista... To have 400 people out front waiting to get in at midnight was no big deal." },
      { episode: "s03e08", who: "Larry Tee", time: "00:54:14", quote: "I was the big DJ at the Roxy, and then I just blew it all." },
      { episode: "s02e03", who: "Susanne Bartsch", time: "00:12:03", quote: "The worst part of it is the Roxy is huge, as you know. I took a third of the Roxy, put up this curtain." },
      { episode: "s06e05", who: "Nora Burns", time: "00:08:35", quote: "Then we went to Roxy. Roller disco is fun! Poor Luwala, though, she kept falling and her space outfit fell off." },
      { episode: "s01e02", who: "Michael Musto", time: "00:25:59", quote: "He [Peter Allen] would be at the Roxy dancing around with his shirt off." },
      { episode: "s03e08", who: "Larry Tee", time: "00:31:20", quote: "By the time I got to Disco 2000, I didn't really know how to take being the big Roxy DJ to the next level of business." },
      { episode: "s06e06", who: "Lincoln Palsgrove IV", time: "00:44:08", quote: "You had these club kids that were going to Roxy on Saturday, which kind of owned the space, and then all these big muscle guys came in and took over. So I think that led to the birth of Disco 2000." },
      { episode: "s06e10", who: "Kenneth Hash", time: "00:05:10", context: "His first New York club", quote: "The first club when I went to New York was Roxy. This woman was running back and forth with toilet paper and covered the whole dance floor of Roxy in toilet paper. And it was Lahoma." },
    ],
    portrait: { photo: roxyPhoto, phone: roxyPhotoPhone, polaroid: roxyPolaroid, focus: "50%", credit: ROXY_CREDIT },
  },
  // Batch 4 (Lisa, 18 Nov 2026: "next batch") - the first clubs without a Jukebox night. Facts: Wikipedia "The World (nightclub)",
  // "Copacabana (nightclub)", "Peppermint Lounge", "Jackie 60"; MK from Queer Happened Here and Vanity Fair (May 1988) via search,
  // checked 18 Nov 2026. Pictures: sources sheet, Round 10.
  world: {
    opened: "Mid-80s",
    closed: "1991",
    address: "254 East 2nd Street",
    story:
      "An old catering hall and theatre on East 2nd Street, out by Avenue C, with a chandeliered ballroom - the Crystal Room - and a balcony. It opened and closed as it liked, mostly outside the law, and drew everyone: artists, Prince and Madonna, banjee boys, the voguing houses and the first Club Kids. Frankie Knuckles and David Morales played house there before house was everywhere. Michelle Visage went every weekend, Lincoln Palsgrove IV and James St. James worked its door. It ended in June 1991, when co-owner Steven Venizelos was shot in the balcony.",
    timeline: [
      ["Mid-80s", "The World opens in a former catering hall and theatre at 254 East 2nd Street"],
      ["1987", "Lincoln Palsgrove IV works the rope to the Crystal Room; Frankie Knuckles DJs in the early days"],
      ["1988", "Devo film their Disco Dancer video there"],
      ["Late 80s", "Weekends at the World, then on to Robots - the Club Kids, the It Twins and the voguing houses"],
      ["1990-91", "Christina and Junior Take Over the World, a short-lived night under new management"],
      ["27 Jun 1991", "Co-owner Steven Venizelos is found shot in the balcony; the World closes for good"],
    ],
    stage: ["Frankie Knuckles", "David Morales", "Larry Tee", "Lady Bunny", "Dean Johnson", "Kenny Kenny", "The It Twins", "Michelle Visage", "Lincoln Palsgrove IV", "James St. James", "Christina Visca", "Junior Vasquez", "Haoui Montaug", "Anita Sarko", "Jackie Curtis", "Taylor Mead", "Stephen Sprouse", "Madonna", "RuPaul", "Keith Haring"],
    rooms: ["Robots", "Red Zone", "Roxy", "Pyramid Club", "Area", "Palladium", "Webster Hall"],
    said: [
      { episode: "s02e01", who: "Michelle Visage", time: "00:28:41", quote: "I was at the World every weekend... We'd go to the World and then we'd go to Robots. Kenny Kenny and I were like buddy-buddy. I knew the It Twins, I knew Michael, all the legends." },
      { episode: "s06e06", who: "Lincoln Palsgrove IV", time: "00:16:47", quote: "I was doing the door to the Crystal Room at the World in 87. I think Eve somehow had the concept that I wasn't quite old enough - I shouldn't put this kid out at the front door." },
      { episode: "s06e06", who: "Lincoln Palsgrove IV", time: "00:56:18", quote: "I remember meeting Frankie Knuckles, because he DJed at the World in the early days when it opened. And I thought, my God, this house music is just going to be everything." },
      { episode: "s06e01", who: "James St. James", time: "00:26:24", quote: "And then from there I went on to do the door of the World." },
      { episode: "s01e05", who: "Ernie Glam", time: "00:22:02", quote: "There were other scenes, like the club kids scene at the Makeup Room at the World, the party that Peter A and Rain Voltaire used to do. That party wasn't dark." },
      { episode: "s06e02", who: "Christina Visca", time: "00:33:16", quote: "It was very short-lived. It was called Christina and Junior Take Over the World. It's a nightclub, it's the World, it's Avenue C, Second Street. It's me and Junior!" },
    ],
    portrait: { photo: worldPhoto, phone: worldPhotoPhone, polaroid: worldPolaroid, focus: "40%", credit: WORLD_CREDIT },
  },
  copacabana: {
    opened: "1940",
    closed: "1992",
    address: "10 East 60th Street",
    story:
      "The supper club by Central Park that Frank Costello's money opened in 1940: Brazilian palm trees, Chinese food, the Copa Girls, Martin and Lewis, Sinatra. Cherry Vanilla remembers it from the 1950s by its smell - expensive perfume and the kitchen. In the late 80s Susanne Bartsch rented its two floors once a month and filled the old mafia home with hookers, go-go boys, Brazilian samba dancers and the Club Kids, RuPaul on the mic and Sister Dimension on the decks. Leaving at six in the morning, opposite the Pierre, felt like Jackie Kennedy, move over.",
    timeline: [
      ["10 Nov 1940", "The Copacabana opens at 10 East 60th Street, Monte Proser out front, Frank Costello behind him"],
      ["1940s-50s", "Martin and Lewis make their New York debut there; the Copa Girls, Brazilian decor, Chinese food"],
      ["1978", "Barry Manilow's Copacabana makes it a song"],
      ["Late 80s", "Susanne Bartsch's monthly Copa parties - the Village People open the first night, RuPaul is the MC"],
      ["1992", "The Copacabana leaves East 60th Street; it lives on at other addresses"],
    ],
    stage: ["Susanne Bartsch", "RuPaul", "Sister Dimension (Alan Mace)", "Village People", "Andy Warhol", "Michelle Visage", "Cherry Vanilla", "Christopher Comp", "Barry Manilow"],
    rooms: ["Studio 54", "Peppermint Lounge", "Roxy", "Limelight", "Bentley's"],
    said: [
      { episode: "s02e03", who: "Susanne Bartsch", time: "00:34:59", quote: "I went to see it and I fell in love... The Copa was so glamorous. And it was a mafia home. Upstairs by the banquettes they had all these compartments where you could put money and pass it on to the next booth." },
      { episode: "s02e03", who: "Susanne Bartsch", time: "00:35:52", quote: "I brought in everything, from the hookers to the go-go boys to the Brazilians, all the Brazilian samba culture, and then the club kids, of course... Coming out at six in the morning by the hotel and the park - Jackie Kennedy, move over." },
      { episode: "s03e05", who: "Cherry Vanilla", time: "00:04:40", quote: "There was a mixture of expensive perfume, not cheap perfume, and the Copa food - they cooked a combination of Chinese and French food... It was the 1950s, so a lot of women were in strapless dresses." },
      { episode: "s05e07a", who: "Christopher Comp", time: "00:09:16", quote: "The first party I went to was Susanne Bartsch's Copacabana party... And RuPaul was the first club kid person that I ever met on that trip." },
      { episode: "s02e01", who: "Michelle Visage", time: "00:29:20", quote: "She walked back into an unused dressing room at the Copa. And RuPaul had two drinks in her hand, busted into the room... I think that was the first time we exchanged words." },
      { episode: "s03e05", who: "Cherry Vanilla", time: "00:06:55", quote: "The men all had that Dean Martin kind of black shiny hair... white crisp shirts and tuxedos. It was a very sexy night out to go to the Copa. Always a big night out, always expensive." },
    ],
    portrait: { photo: copaPhoto, phone: copaPhotoPhone, polaroid: copaPolaroid, focus: "50%", credit: COPACABANA_CREDIT },
  },
  mk: {
    opened: "1988",
    closed: "1990",
    address: "204 Fifth Avenue",
    story:
      "After Area, Eric Goode and Serge Becker took over an old neoclassical bank on Fifth Avenue at 25th Street and made it a supper club - Lincoln Palsgrove IV calls it their answer to Nell's, a gentleman's club for the art and Bret Easton Ellis crowd. Andy Warhol wanted to be a partner; after he died, Fred Hughes came in instead. Keith Haring had his last birthday party there. Eric remembers it as a club that opened under the shadow of all the funerals, at the end of the 80s.",
    timeline: [
      ["1987", "Andy Warhol wants to invest in MK, and dies before it opens; Fred Hughes becomes a partner in his place"],
      ["Mar 1988", "Eric Goode and Serge Becker open MK in an old bank at 204 Fifth Avenue"],
      ["1988-89", "Dinner upstairs, dancing in the vault; Lincoln Palsgrove IV works there"],
      ["May 1989", "Keith Haring's last birthday party is at MK"],
      ["Aug 1989", "Duncan Hannah's birthday party on MK's 3rd floor"],
      ["Jun 1990", "A book party for Jeanette Friedman's Rock Hudson: The Story of a Giant - MK is still open"],
      ["1990", "MK closes"],
    ],
    stage: ["Eric Goode", "Serge Becker", "Andy Warhol", "Fred Hughes", "Keith Haring", "Jean-Michel Basquiat", "Lincoln Palsgrove IV", "Bret Easton Ellis", "Jay McInerney", "Trey Speegle", "Duncan Hannah"],
    rooms: ["Area", "Nell's", "Club USA", "Palladium", "Limelight"],
    said: [
      { episode: "s06e06", who: "Lincoln Palsgrove IV", time: "00:50:13", quote: "I did work at MK, which was on like 25th Street in an old bank, and it was an amazing space. It was really his answer to Nell's. It was like a gentleman's club. It was very art focused." },
      { episode: "s03e06", who: "Eric Goode", time: "00:34:30", quote: "Andy wanted to invest in MK and be a partner in MK. And of course, he died in 1987... I threw Keith's last birthday party at MK. It just felt like the end of the 80s." },
      { episode: "s03e06", who: "Eric Goode", time: "00:46:33", quote: "Throughout most of my career, Area, MK, we were not druggy... We were these kind of clean-cut kids from California that didn't know what we were doing." },
      { episode: "s04e07", who: "Trey Speegle", time: "00:29:14", quote: "It got fancier when Area opened and then later MK and Nell's. It got more sort of nightclubby and less about dancing." },
    ],
    portrait: { photo: mkPhoto, phone: mkPhotoPhone, polaroid: mkPolaroid, focus: "50%", credit: MK_CREDIT },
  },
  "peppermint-lounge": {
    opened: "1958",
    closed: "1985",
    address: "128 West 45th Street",
    story:
      "A small bar off Times Square where Joey Dee and the Starliters started the Twist in 1961, and Jackie Kennedy, Garbo and Sinatra came to do it. It was run by the mob, closed in 1965, and came back in November 1980 as a new wave club - Rudolf Piper and Jim Fouratt sparked it - with the Go-Go's, the Cramps, the Raybeats and Grandmaster Flash on its stage. Richard Boch worked its door for six months and calls it a money laundry for the Midtown mob, with great music. In 1982 it moved to Fifth Avenue.",
    timeline: [
      ["1958", "The Peppermint Lounge opens at 128 West 45th Street"],
      ["1961", "Joey Dee and the Starliters' Peppermint Twist starts a craze; Jackie Kennedy brings it to the White House"],
      ["Dec 1965", "It loses its liquor licence and closes"],
      ["Nov 1980", "The name comes back for a new wave club in the same room, sparked by Rudolf Piper and Jim Fouratt"],
      ["Mar 1981", "Yoko Ono delivers Walking on Thin Ice there in person"],
      ["1982", "The Peppermint Lounge moves downtown to 100 Fifth Avenue"],
      ["1985", "It closes"],
    ],
    stage: ["Rudolf Piper", "Jim Fouratt", "Richard Boch", "The Go-Go's", "The Raybeats", "Grandmaster Flash", "Afrika Bambaataa", "Yoko Ono", "Susan Seidelman", "Trey Speegle"],
    rooms: ["Studio 54", "Danceteria", "Mudd Club", "Copacabana", "The Ritz"],
    said: [
      { episode: "s01e07", who: "Rudolf Piper", time: "00:30:42", quote: "Peppermint Lounge was at the old Knickerbocker Hotel, which then had a gay club called G.G. Barnum's. I'm sure you didn't go there, because it's before your time." },
      { episode: "s02e11", who: "Richard Boch", time: "00:57:31", quote: "The Peppermint Lounge at that point was basically a money laundering place for the Midtown mob... That's what it was when it was the G.G. Barnum's Room prior to that." },
      { episode: "s02e11", who: "Richard Boch", time: "00:57:58", quote: "There was some great music that came through the Peppermint Lounge when I was there. And I only lasted six months." },
      { episode: "s04e09", who: "Susan Seidelman", time: "00:18:58", quote: "In 1980 or 81, for a couple of months, the Peppermint Lounge got groovy. They put a trapeze above the dance floor, so there would be trapeze artists doing their trapeze stuff." },
      { episode: "s04e07", who: "Trey Speegle", time: "00:08:17", quote: "He was going to give me a birthday party at Peppermint Lounge uptown." },
      { episode: "s02e10", who: "Brian Belovitch", time: "00:19:04", quote: "The original Gilded Grape was on 8th Avenue and 45th Street... Eventually, the Gilded Grape moved up the street to where the Peppermint Lounge was." },
    ],
    portrait: { photo: pepperPhoto, phone: pepperPhotoPhone, polaroid: pepperPolaroid, focus: "35%", credit: PEPPERMINT_CREDIT },
  },
  "jackie-60": {
    heldAt: { text: "Tuesdays at Nell's, then Mother", slug: "mother", name: "Mother" },
    opened: "1990",
    closed: "1999",
    address: "432 West 14th Street",
    aka: "Tuesdays, later at Mother",
    story:
      "Chi Chi Valenti and Johnny Dynell's Tuesday night, made with Kitty Boots and Richard Move and later Hattie Hathaway: a few tables at Nell's when nobody went out on Tuesdays, then a room at 14th and Washington in the Meatpacking District that they bought in 1994 and called Mother. A theme every week on a thirty-dollar budget - the Stevie Nicks night became an annual - for dominant women, poets, gay men, lesbians, fetish-dressers and everyone who loved them.",
    timeline: [
      ["1990", "Jackie 60 starts with a few tables at Nell's on Tuesday nights"],
      ["1990", "It moves to 14th Street and Washington, in the Meatpacking District"],
      ["1990s", "A new theme every Tuesday; the Stevie Nicks night with Dean Johnson becomes an annual"],
      ["1994", "Chi Chi and Johnny buy Bar Room 432 and rename it Mother"],
      ["c. 1995", "Hattie Hathaway joins as the fourth producer"],
      ["28 Dec 1999", "Mother closes"],
    ],
    stage: ["Chi Chi Valenti & Johnny Dynell", "Kitty Boots", "Richard Move", "Brian Butterick", "Joey Arias", "Dean Johnson", "Miss Guy", "Richard Hell", "Stevie Nicks"],
    rooms: ["Nell's", "Squeezebox", "Pyramid Club", "Mudd Club", "Boy Bar"],
    said: [
      { episode: "s06e03", who: "Chi Chi Valenti", time: "00:50:15", quote: "Jackie 60 was weekly on Tuesdays, and there were four producers... Some of these nights we would put together for, say, $30, really. When it began, it was just a few tables at Nell's on a Tuesday night when absolutely no one was there." },
      { episode: "s06e03", who: "Chi Chi Valenti", time: "00:55:57", quote: "I ran into Dean Johnson, Joey Arias and several other people from the whole drag performance scene, and they were all Stevie fans... We should do this Stevie Nicks night. And it just really caught on and became an annual." },
      { episode: "s01e10", who: "Joey Arias", time: "00:50:30", quote: "It became, you know, that we'd go to Jackie 60 and meet people there." },
      { episode: "s03e10", who: "Miss Guy", time: "00:32:12", quote: "That was at the very beginning, when it was at Nell's. And I slipped in it and fell on the stage. I think there's photos somewhere." },
      { episode: "s05e04", who: "Nick Egan", time: "00:27:23", quote: "Johnny started Jackie 60... New York had it bigger, but it wasn't as integrated as it was in London. It was much more segregated, until people like Johnny started to bring it together." },
    ],
    portrait: { photo: jackiePhoto, phone: jackiePhotoPhone, polaroid: jackiePolaroid, focus: "50%", credit: JACKIE_60_CREDIT },
  },
  // Batch 5 (Lisa, 18 Nov 2026: "yes start"). Facts: Wikipedia "Save the Robots" and "Xenon (nightclub)"; Squeezebox from Red Bull
  // Music Academy's oral history and the Village Voice's Don Hill obituary; Red Zone and Mars have no Wikipedia page and no
  // reliable dates online, so their pages lean on the guests' own stories (checked 18 Nov 2026). Pictures: sources sheet, Round 11.
  // Daily build-out 20 Dec 2026: opening date, address and owner from the Grand Opening invitation (19 Jan 1989) shown on
  // disco-disco.com's Maurice Brahms page and the club's own 1989 poster (Boo-Hooray); residents from the same page.
  "red-zone": {
    opened: "1989",
    closed: "90s",
    address: "440 West 54th Street",
    story:
      "Maurice Brahms's last club, opened in January 1989 at 440 West 54th Street: a big West Side club in a former garage, open on weekends, with a restaurant and VIP room up the stairs, a raised stage on the dance floor and David Morales and Lenny Fontana as resident DJs. It was where the voguers and the Club Kids met - Luis Xtravaganza Camacho remembers everyone becoming family there - and where the House of Ecstasy held a ball. James St. James worked there, Lincoln Palsgrove IV and Kenny Kenny did the door, Michael Alig hosted parties, and one midweek night Lincoln introduced RuPaul to Michelle Visage on its dance floor.",
    timeline: [
      ["19 Jan 1989", "Grand opening: Maurice Brahms opens Red Zone in a former garage at 440 West 54th Street, weekends only"],
      ["1989", "Ernie Glam shows up in his LED smiley hat - the era of acid house"],
      ["1989", "The House of Ecstasy ball; voguers and Club Kids share the floor"],
      ["23 Jun 1989", "Adventures in Red Zone: 26 parties in one night, on the club's own board-game poster"],
      ["Early 90s", "A midweek night with a raised stage, the Lincoln Lounge - where Lincoln introduces RuPaul to Michelle Visage"],
    ],
    stage: ["James St. James", "Lincoln Palsgrove IV", "Kenny Kenny", "Ernie Glam", "RuPaul", "Michelle Visage", "Luis \"Xtravaganza\" Camacho", "Linda Simpson", "Really Denise", "Club Kids"],
    rooms: ["The World", "The Tunnel", "Limelight", "Roxy", "Robots", "Sound Factory"],
    said: [
      { episode: "s06e06", who: "Lincoln Palsgrove IV", time: "00:30:55", quote: "I was doing the door first at the bottom of the stairs up to the restaurant, to the VIP room... Red Zone wasn't every night. It was like the weekends." },
      { episode: "s06e06", who: "Lincoln Palsgrove IV", time: "00:31:30", quote: "I'll never forget, because Ru talks about it on his podcast: that was one of those nights I introduced Michelle and RuPaul on the dance floor of Red Zone. And Ru was like, who is that?" },
      { episode: "s01e05", who: "Ernie Glam", time: "00:08:41", quote: "When he was hosting a party at the Red Zone, I had started experimenting with LED lights and soldering guns... I figured out how to make a smile, because that was the era of acid house." },
      { episode: "s05e07b", who: "Really Denise", time: "00:39:10", quote: "It was Tunnel, the World, Limelight, Red Zone, the Building, Roxy." },
      { episode: "s03e01", who: "Patricia Field", time: "00:26:57", context: "Princess Diandra's House of Ecstasy ball", quote: "This place was basically a garage on the west side, a big garage. And over there is where the horses that take you around Central Park are stabled. So I said to Rebecca: Lady Godiva, naked on a horse. And of course, she went for it." },
    ],
    portrait: { photo: redZonePhoto, phone: redZonePhotoPhone, polaroid: redZonePolaroid, focus: "50%", credit: RED_ZONE_CREDIT },
  },
  squeezebox: {
    heldAt: { text: "Fridays at Don Hill's", slug: "don-hill-s", name: "Don Hill's" },
    opened: "1994",
    closed: "2000s",
    address: "Don Hill's, 511 Greenwich Street",
    story:
      "A Friday night at Don Hill's rock club on the edge of SoHo, started in April 1994 by Michael Schmidt, Miss Guy, Mistress Formika and Pat Briggs: drag queens singing live with a punk band, local rock bands opening for them, go-go dancers of every kind, gay and straight together. Nobody could get a cab there and nobody complained about the noise. Debbie Harry and John Waters came early - John Waters still calls it the greatest club in New York history - and it gave Bebe Buell her stage back.",
    timeline: [
      ["15 Apr 1994", "Squeezebox opens at Don Hill's, 511 Greenwich Street"],
      ["Summer 1994", "On fire: Debbie Harry, John Waters, Joan Jett and Jayne County come down"],
      ["Mid-90s", "The Squeezebox band backs drag queens singing live; Bebe Buell joins them on stage"],
      ["2001", "John Cameron Mitchell's Hedwig and the Angry Inch, born at Squeezebox, reaches the cinema"],
    ],
    stage: ["Michael Schmidt", "Miss Guy", "Mistress Formika", "Debbie Harry", "John Waters", "Joan Jett", "Jayne County", "Bebe Buell", "Lady Bunny"],
    rooms: ["Pyramid Club", "Boy Bar", "Jackie 60", "Cat Club", "CBGB"],
    said: [
      { episode: "s02e06", who: "Michael Schmidt", time: "00:52:54", quote: "You couldn't get a cab there. It was a no-man's land, which worked in our favor because there was nobody to complain about the noise... And Don Hill was so wonderful, he just let me do whatever the hell I wanted." },
      { episode: "s02e06", who: "Michael Schmidt", time: "00:57:20", quote: "John Waters, in his act to this day, still says Squeezebox was the greatest club in New York City history. He says that on stage." },
      { episode: "s03e10", who: "Miss Guy", time: "00:39:25", quote: "He gave us full freedom to do whatever we wanted and full support. And so we started Squeezebox in April of 94." },
      { episode: "s03e10", who: "Miss Guy", time: "00:40:20", quote: "Celebrities started coming. I think, you know, of course Debbie Harry was one of the first." },
      { episode: "s04e03", who: "Bebe Buell", time: "01:09:20", quote: "And they repaired me, put me back together again, gave me my soul back. I owe my life to those guys. I owe my life to Don Hill." },
      { episode: "s06e10", who: "Kenneth Hash", time: "00:25:12", context: "Its energy", quote: "I performed with the Squeezebox band once or twice. I didn't work there, but I enjoyed that energy and that space." },
    ],
    portrait: { photo: squeezePhoto, phone: squeezePhotoPhone, polaroid: squeezePolaroid, focus: "50%", credit: SQUEEZEBOX_CREDIT },
  },
  mars: {
    opened: "1988",
    closed: "c. 1990",
    address: "13th Street & Tenth Avenue",
    story:
      "Rudolf Piper's five-floor club in a Meatpacking District warehouse by the river, just as hip-hop was taking over the city: Rudolf didn't like the music but knew the trend would go far. It banned Club Kids, hired an unknown Moby off a demo tape, had Chip Duckett's Sunday gay night and a basement where Willi Ninja would turn up. Rudolf also saw how the dealers took it over - a packet dropped onto the roof from next door - and calls it the beginning of what later happened at the Limelight.",
    timeline: [
      ["1988", "Rudolf Piper opens Mars on five floors of a Meatpacking District warehouse"],
      ["1988", "Moby drops off a demo tape and a DJ resume; the booker Yuki calls him back"],
      ["1988-89", "Willi Ninja vogues in the basement; Chip Duckett's Sunday nights"],
      ["1988-89", "Nelson Sullivan films the gay nights: RuPaul's show, Lahoma van Zandt's bingo, John Sex"],
      ["9 Jun 1989", "The New Festival's party for Derek Jarman on the 4th floor; Larry Levan DJs the 1st floor"],
      ["c. 1990", "Mars closes; for Rudolf it marks the end of his New York years"],
    ],
    stage: ["Rudolf Piper", "Moby", "Willi Ninja", "Chip Duckett", "Lady Bunny", "RuPaul", "Lahoma Van Zandt", "John Sex", "Larry Levan", "Derek Jarman", "Mark Kamins", "Jenny Talia"],
    rooms: ["Danceteria", "Palladium", "Limelight", "The Tunnel", "Quick", "Sound Factory"],
    said: [
      { episode: "s01e09", who: "Moby", time: "00:18:03", quote: "There's this new club opening called Mars and they're hiring. So I made a demo tape with house music on one side and hip-hop on the other, and I actually wrote out a resume of my DJ experience... and she laughed at me, understandably." },
      { episode: "s01e09", who: "Moby", time: "00:20:26", quote: "Chip's Sunday nights at Mars were phenomenal... Nightlife was a refuge for so many people, almost literally and figuratively." },
      { episode: "s01e07", who: "Rudolf Piper", time: "00:42:04", quote: "While I was building Mars, hip-hop came. This was a new trend. And I felt that this new trend was gonna go far. I didn't like the music... but I thought, well, it's a new trend." },
      { episode: "s01e07", who: "Rudolf Piper", time: "00:07:58", quote: "Suddenly I see a guy coming from the rooftop of the building next door, and he dropped a packet onto the rooftop of Mars... And who was picking up that packet? My manager." },
      { episode: "s02e07", who: "Jenny Talia", time: "00:04:47", quote: "I think I snuck out and went to Mars. So that was my first club experience. I think I had a cocktail and tried to smoke a cigarette." },
      { episode: "s06e02", who: "Christina Visca", time: "00:03:10", quote: "A lot of them were just beginning to come downtown. They would go to the World and they'd go to Mars and Tunnel." },
      { episode: "s01e09", who: "Moby", time: "00:18:56", quote: "I listened to my answering machine and there was a message from Yuki asking me to call him about working at Mars. It still is the most exciting thing that's ever happened to me professionally." },
    ],
    timelineEvent: "mars-club",
    portrait: { photo: marsPhoto, phone: marsPhotoPhone, polaroid: marsPolaroid, focus: "50%", credit: MARS_CREDIT },
  },
  robots: {
    opened: "1983",
    closed: "1993",
    address: "25 Avenue B",
    aka: "Save the Robots",
    story:
      "An illegal after-hours club in a storefront and basement on Avenue B: sand on the floor, only vodka, soda and fruit juice at the bar, nobody arriving before four in the morning and the party going on until eight. Shut for fire violations in 1984, it came back as a social club in January 1986 and became where every night ended - after the World, after Red Zone - for drag queens, Club Kids, bartenders off shift and the rest of downtown.",
    timeline: [
      ["1983", "Save the Robots opens illegally in a storefront and basement at 25 Avenue B"],
      ["Mid-1984", "Closed for fire safety violations"],
      ["Jan 1986", "Reopens with a social club licence; vodka, soda and juice only, 4 to 8 a.m."],
      ["Jul 1986", "Swingin' Wednesdays: James White's Sardonic Sincopators play at midnight"],
      ["Late 80s", "The end of every night - the World, then Robots"],
      ["Mar 1993", "DJ Keoki and Astro Erle play the Thursday after-hours"],
      ["1993", "The last year of Robots"],
    ],
    stage: ["Dean Johnson", "Lady Bunny", "DJ Keoki", "Club Kids", "Michelle Visage", "Jenny Talia", "Richie Rich", "James St. James", "Michelangelo Signorile"],
    rooms: ["The World", "Pyramid Club", "Red Zone", "Limelight", "The Tunnel"],
    said: [
      { episode: "s02e01", who: "Michelle Visage", time: "00:28:41", quote: "I was at the World every weekend... We'd go to the World and then we'd go to Robots." },
      { episode: "s02e07", who: "Jenny Talia", time: "00:17:41", quote: "And then, until you finally made it to Save the Robots, it was like, you know." },
      { episode: "s04e08", who: "Richie Rich", time: "00:37:26", quote: "I remember going to Robots with you, and everybody would go in the sand looking for their stuff." },
    ],
    portrait: { photo: robotsPhoto, phone: robotsPhotoPhone, polaroid: robotsPolaroid, focus: "50%", credit: ROBOTS_CREDIT },
  },
  xenon: {
    opened: "1978",
    closed: "1984",
    address: "124 West 43rd Street",
    story:
      "Howard Stein and Peppo Vanini opened it in the old Henry Miller's Theatre - xenon is element 54, a wink at Studio 54. The fashion crowd's disco: silver walls, rays of light from a giant X over the dance floor, dancers in swimsuits. Nikki Haskell threw her Christmas party there, it let FIT students in free on Thursdays so the room was full of good-looking people, and Nora Burns's 1980 diary goes there night after night - New York New York, Xenon, then on to Magique.",
    timeline: [
      ["Jun 1978", "Howard Stein and Peppo Vanini open Xenon in the former Henry Miller's Theatre"],
      ["Oct 1978", "Everybody Hates Punk night - costume a must"],
      ["1979", "Gloria Gaynor films the I Will Survive video on the dance floor; Tony Smith becomes the resident DJ"],
      ["Feb 1980", "Klaus Nomi gives a forty-minute show on the Xenon stage"],
      ["1980", "Nora Burns's diary: the Kennedy party, five dollars and a limo to Magique"],
      ["Early 80s", "Free for FIT students on Thursdays; Nikki Haskell's Christmas party"],
      ["1984", "Xenon closes; the building is now the Stephen Sondheim Theatre"],
    ],
    stage: ["Peppo Vanini", "Howard Stein", "Nikki Haskell", "Christina Visca", "Nora Burns", "Andy Warhol", "Halston", "Brooke Shields", "Klaus Nomi", "Gloria Gaynor", "John \"Jellybean\" Benitez", "Fiorucci"],
    rooms: ["Studio 54", "Régine's", "Le Club", "New York, New York", "Magique", "Hurrah", "Copacabana", "Danceteria", "Roxy"],
    said: [
      { episode: "s06e02", who: "Christina Visca", time: "00:10:33", quote: "Xenon was very smart. On Thursday nights, they would let FIT students in for free, which was a genius idea. We were fashioned out, we got in for free, so when the regular patrons came in, it was filled with good-looking people." },
      { episode: "s02e04", who: "Nikki Haskell", time: "00:48:10", quote: "And I gave a very famous party - I don't know if you might have been on one of the tapes - the Xenon Christmas party." },
      { episode: "s02e04", who: "Nikki Haskell", time: "00:47:38", quote: "We gave a party at Xenon. It was the first time anybody had ever given a party because of all the newspapers and everything." },
      { episode: "s06e05", who: "Nora Burns", time: "00:06:14", quote: "I took $5 and went to Xenon, and then got into a limo with some actors and we went to Magique... Wednesday night with Bonds, Xenon, Magique, Xenon and Bonds again." },
      { episode: "s06e05", who: "Nora Burns", time: "00:16:33", quote: "Our evening would start at New York, New York... And then we'd move on to Xenon." },
      { episode: "s01e07", who: "Rudolf Piper", time: "00:22:38", quote: "Howard Stein is a guy from Xenon." },
    ],
    portrait: { photo: xenonPhoto, phone: xenonPhotoPhone, polaroid: xenonPolaroid, focus: "50%", credit: XENON_CREDIT },
  },
  // Batch 6 (Lisa, 19 Nov 2026: "yes"). Facts: Wikipedia "Hurrah (nightclub)" and "Peppermint Lounge"; the Building from
  // Standard Hotels, W Magazine and Vice (opened 1989 in a former Con Ed substation); the Gilded Grape, Quick and Club 82 from
  // the guests' own stories (checked 19 Nov 2026). Pictures: sources sheet, Round 12.
  // Top Google search pages (Lisa, 28 Nov 2026: "do all 1-5"). Facts: Cinema Treasures, the Daily Beast's after-hours story,
  // Arthur Weinstein's NYT obituary (16 Jul 2008) and the episodes. Header and polaroid drawn for the AFTERPARTY (Gemini, 28 Nov).
  jefferson: {
    opened: "New Year's 1981",
    closed: "c. 1982",
    address: "214 East 14th Street, upstairs in the old Jefferson Theatre",
    story:
      "Arthur Weinstein's illegal after-hours club, upstairs above the marquee of the old Jefferson Theatre on 14th Street near Third Avenue, run with his wife Colleen. A party he threw for Colleen in their loft there turned into a club the same night. For Susanne Bartsch, just arrived in New York, it was the one place that felt fabulous. Arthur's first after-hours club, before the Continental and The World.",
    timeline: [
      ["1913", "B.F. Keith's Jefferson opens as a vaudeville theatre at 214 East 14th Street; later the RKO Jefferson cinema"],
      ["1977", "Still showing films, then it stands empty"],
      ["c. 1980", "Arthur Weinstein throws a party for his wife Colleen in their loft in the building, and it turns into a club that night"],
      ["New Year's 1981", "The Jefferson opens as an after-hours club, upstairs above the marquee"],
      ["1981", "Susanne Bartsch, new in New York, finds it in her first weeks"],
      ["c. 1982", "Arthur moves on: the Continental, in a garage on West 25th Street"],
      ["2000", "The Jefferson Theatre is torn down"],
    ],
    stage: ["Arthur Weinstein", "Colleen Weinstein", "Susanne Bartsch", "Eric Goode"],
    rooms: ["The Continental", "The World", "Hurrah", "Mudd Club", "Club 57"],
    said: [
      { episode: "s02e03", who: "James St. James", time: "00:17:53", context: "James to Susanne Bartsch about her first nights in New York, 1981", quote: "When you came to New York, it was '81. And I remember you saying that one of the first places you went to was the Jefferson, Arthur Weinstein's after-hours club. It felt European to you. It was the one place in New York that felt fabulous." },
      { episode: "s03e06", who: "Eric Goode", time: "00:13:32", context: "Arthur Weinstein's after-hours clubs", quote: "So Arthur did the Jefferson, which was in the Jefferson Theater, then the Continental. And we all thought Arthur was going to get shot by the police, because he brought down the Ninth and Tenth Precinct, basically wearing a wire and busting corrupt cops. That was the time when the cops were corrupt, the mafia, of course, was corrupt, the whole city was corrupt, and it was incredible." },
    ],
    portrait: { photo: jeffersonPhoto, phone: jeffersonPhotoPhone, polaroid: jeffersonPolaroid, focus: "50%", credit: JEFFERSON_CREDIT },
  },
  // Lisa, 28 Nov 2026 on the Jefferson page: "make picture for the continental and create page". Facts: Colleen Weinstein in
  // PIN-UP 27 (2019/20), Bedford + Bowery's "Nightclubbing: After-Hours, 1980", the Daily Beast's after-hours story and
  // Eric Goode (S03E06). No street number found: no pin on the map (Bring us home).
  continental: {
    opened: "c. 1981",
    closed: "Mid-80s",
    address: "A garage on West 25th Street, Chelsea",
    story:
      "Arthur and Colleen Weinstein's illegal after-hours club after the Jefferson, in an old garage on West 25th Street, in the same building as Eric Goode's first club, the one with no name. Colleen hung big sheets of plexiglass from the ceiling, after the film Blow-Up, to make rooms along a centre aisle, and the back room was the old loading bay. It opened at two in the morning, when the uptown crowd came looking for somewhere to go: Mick Jagger once turned up early and offered to sweep the floor. Eric Goode says Arthur later wore a wire to help bust corrupt cops.",
    timeline: [
      ["1980", "The Jefferson, Arthur and Colleen's first after-hours, opens in their loft on 14th Street"],
      ["Early 1980s", "The Continental opens in a garage on West 25th Street, in the same building as Eric Goode's first club"],
      ["Early 1980s", "Doors at 2 am; Colleen's hanging plexiglass rooms, and the loading bay out back"],
      ["Early 1980s", "Arthur pays off police and fire officials to stay open, then wears a wire against corrupt cops"],
      ["Mid-80s", "Arthur and Colleen's next club: The World, on East 2nd Street"],
    ],
    stage: ["Arthur Weinstein", "Colleen Weinstein", "Eric Goode"],
    rooms: ["The Jefferson", "Club With No Name", "The World", "Studio 54"],
    said: [
      { episode: "s03e06", who: "James St. James", time: "00:13:24", context: "James remembers Arthur Weinstein's clubs", quote: "I remember it well, yes. Like the Continental, wasn't it? It was Arthur Weinstein's. Was that an after-hours?" },
      { episode: "s03e06", who: "Eric Goode", time: "00:13:32", context: "The Continental shared a building with Eric's first club", quote: "So the Continental was in the same building as my club with no name. And I gave Arthur that space, but he was in the loading bay. And that's a whole other story." },
    ],
    also: { heading: "Who came", names: ["Mick Jagger", "Billy Idol"] },
    portrait: { photo: continentalPhoto, phone: continentalPhotoPhone, polaroid: continentalPolaroid, focus: "50%", credit: CONTINENTAL_CREDIT },
  },
  // Lisa, 28 Nov 2026 on Howie Pyro's page: "add picture for don hills and create page". Facts: Hudson Square BID history,
  // the Village Voice's and Interview's Don Hill obituaries, The Real Deal and BrooklynVegan on the closing (Apr 2011), and
  // the guests (S02E06, S03E10, S04E03).
  // Lisa, 28 Nov 2026: "are the quotes for michael todd?" - Palladium's upstairs room, every mention as a quote (max 2 per guest).
  "michael-todd-room": {
    opened: "1985",
    closed: "1997",
    address: "Upstairs at the Palladium, 126 East 14th Street",
    portrait: { photo: mtrPhoto, phone: mtrPhotoPhone, polaroid: mtrPolaroid, focus: "50%", credit: "Header and polaroid: the VIP room upstairs at the Palladium, drawn for the AFTERPARTY - no photo of the room is free to use" },
    story:
      "Palladium's upstairs VIP room, the glam room above the dance floor: Jean-Michel Basquiat's paintings over the bar and above the DJ, Anita Sarko on the decks and Lisa Edelstein behind the bar. James calls it always spectacular, always filled; for Lincoln Palsgrove it was Babylon, a crash course in downtown.",
    timeline: [
      ["May 1985", "Steve Rubell and Ian Schrager open Palladium in the old Academy of Music on East 14th Street"],
      ["1985", "Upstairs, the Michael Todd Room, with two Basquiats: one above the bar, one above the DJ"],
      ["1985", "Lisa Edelstein moves up to its bar after her first two weeks; Anita Sarko DJs"],
      ["1985", "Miss Guy's first night in New York ends up here, with Boy George"],
      ["1980s", "The Grace Jones party; Madonna and Keith Haring in the crowd, James remembers"],
      ["1997", "Palladium closes"],
    ],
    stage: ["Anita Sarko", "Lisa Edelstein", "Steve Rubell", "Jean-Michel Basquiat", "Keith Haring", "Grace Jones"],
    rooms: ["Palladium", "Area", "Boy Bar"],
    said: [
      { episode: "s01e07", who: "James St. James", time: "01:04:23", context: "Talking to Rudolf Piper about Palladium: the upstairs VIP room was where the best parties happened", quote: "There might have been some middling people on the dance floor, but that Michael Todd Room was always spectacular, always filled. I remember the Grace Jones party. I remember Madonna and Keith Haring. Some of my best memories are at Palladium." },
      { episode: "s04e07", who: "James St. James", time: "00:30:54", context: "With Trey Speegle: the two Basquiats, Anita Sarko on the decks and Lisa Edelstein behind the bar", quote: "There was the one above the bar, and then there was the one above Anita. Absolutely spectacular. The Mike Todd Room, that was totally glam. That was Anita Sarko, and Lisa Edelstein was doing the bar." },
      { episode: "s04e07", who: "Randy Barbato", time: "00:29:53", context: "How Palladium took the art-in-a-club idea from Area to the next level", quote: "As great as Area was, the Palladium took that to the nth degree, where you had the Michael Todd Room with those Jean-Michel Basquiats and you had Keith Haring doing the dance floor." },
      { episode: "s04e07", who: "Fenton Bailey", time: "00:30:36", context: "Trey asks about the long Basquiat painting", quote: "In the Michael Todd Room. I mean, that alone would be worth more than the value of the building." },
      { episode: "s03e06", who: "Eric Goode", time: "00:22:49", context: "Area's Eric Goode on how Steve Rubell answered Area with Palladium", quote: "He did the Mike Todd Room with Jean-Michel Basquiat, and Keith Haring on the dance floor, and Kenny Scharf, and Francesco Clemente. He built a bigger, better mousetrap." },
      { episode: "s01e03", who: "Lisa Edelstein", time: "00:22:50", context: "Her Palladium job: after trailing on opening night she was moved upstairs", quote: "I wasn't officially working the opening night. I was trailing, watching somebody else do it. And I was moved to the Michael Todd Room after the first two weeks or something. It was such a funny job." },
      { episode: "s03e10", who: "Miss Guy", time: "00:18:09", context: "Her first night in New York, 1985: a show at Boy Bar, then on to Palladium", quote: "After the show, we went into the Palladium and went up to the Mike Todd Room. I feel like Warhol was there, and Boy George was definitely there." },
      { episode: "s06e06", who: "Lincoln Palsgrove IV", time: "00:09:57", context: "His first time at Palladium as a teenager from the Upper East Side", quote: "I can remember the Mike Todd Room like it was yesterday, because it was just like Babylon, seeing all of the people in this huge space. I've never experienced anything like it. It was a crash course in downtown." },
      { episode: "s06e06", who: "Lincoln Palsgrove IV", time: "00:14:20", context: "Going with Jennifer Rubell, Steve Rubell's niece, through the 13th Street door", quote: "We would go together to the Palladium with Jennifer. We would just scooch up the 13th Street entrance and go right into the Mike Todd Room. That is where I met Rudolf and Steve Lewis and David Knapp and Anita Sarko." },
    ],
  },
  "don-hill-s": {
    opened: "1993",
    closed: "Apr 2011",
    address: "511 Greenwich Street, at Spring Street",
    story:
      "Don Hill's rock club on the corner of Greenwich and Spring, a no-man's land where you couldn't get a cab and nobody complained about the noise. The building had been the Munson Diner and then Canal Bar. Don gave his promoters full freedom, and in April 1994 Michael Schmidt and Miss Guy started Squeezebox there on Fridays: drag queens singing with a live punk band, with Howie Pyro on the decks. Bebe Buell says she owes Don Hill her life.",
    timeline: [
      ["Before 1993", "The corner building is the Munson Diner, then Brian McNally's restaurant Canal Bar"],
      ["1993", "Don Hill opens his rock club at 511 Greenwich Street"],
      ["Apr 1994", "Squeezebox starts on Fridays: Michael Schmidt and Miss Guy, Mistress Formika hosting, Howie Pyro the first DJ"],
      ["Summer 1994", "Squeezebox is on fire; Debbie Harry is one of the first famous faces"],
      ["2008", "A benefit there in memory of Dean Johnson"],
      ["Early 2011", "Don Hill dies, aged 66, a few months after selling the club"],
      ["Apr 2011", "Don Hill's closes for good"],
      ["2014", "The space reopens as The Hills"],
    ],
    stage: ["Don Hill", "Michael Schmidt", "Miss Guy", "Howie Pyro", "Bebe Buell", "Patrick Briggs"],
    rooms: ["Squeezebox", "Canal Bar", "Cat Club"],
    said: [
      { episode: "s02e06", who: "Michael Schmidt", time: "00:50:39", context: "How Squeezebox began: Patrick Briggs was managing Don Hill's and wanted a gay night", quote: "He called me up and he said, I'm managing this club called Don Hill's and we want to do a gay night. And would you be interested in promoting it? And I said no, because I had never done that before and it sounded like a lot of work." },
      { episode: "s02e06", who: "Michael Schmidt", time: "00:52:54", context: "Greenwich and Spring was a no-man's land, and Don Hill let them do anything", quote: "You couldn't get a cab there... it was a no-man's land, which worked in our favor because there was nobody to complain about the noise. So this was uniquely situated, and it was absolutely perfect. And Don Hill was so wonderful, and he just let me do whatever the hell I wanted." },
      { episode: "s03e10", who: "Miss Guy", time: "00:39:25", context: "Miss Guy on the space before Don Hill's, and starting Squeezebox there", quote: "When he got involved with the space that became Don Hill's, it was a restaurant. I think it was called Canal Bar... So when that closed, then Don got it and he had it for about six months before we started Squeezebox and nothing was really happening there. So he gave us full freedom to do whatever we wanted and full support. And so we started Squeezebox in April of '94." },
      { episode: "s03e10", who: "Miss Guy", time: "00:40:00", context: "The first nights at Don Hill's", quote: "It got off to a slow start. It wasn't making any money. Every night was magical. There was that feeling in the air where you knew it was something special. And then I think by that summer, it was pretty much on fire, and celebrities started coming. Of course, Debbie Harry was one of the first." },
      { episode: "s04e03", who: "Bebe Buell", time: "01:09:20", context: "Bebe on the Squeezebox family and Don Hill bringing her back on stage", quote: "And they repaired me, put me back together again, gave me my soul back. I owe my life to those guys. I owe my life to Don Hill, Hilly Kristal, my New York community, my friends, my musicians, the people that have loved me and welcomed me back." },
    ],
    portrait: { photo: donHillsPhoto, phone: donHillsPhotoPhone, polaroid: donHillsPolaroid, focus: "50%", credit: DON_HILLS_CREDIT },
  },
  "gilded-grape": {
    opened: "Early 70s",
    closed: "1977",
    address: "Eighth Avenue at 45th Street",
    story:
      "A Midtown bar for trans women and drag queens on Eighth Avenue, under the Camelot apartment building, run - like the Peppermint Lounge - by the Midtown mob. Brian Belovitch practically lived there: girls worked the street outside, there was a free buffet if you bought a drink, drag shows and lip-syncs on the stage, pageants, fights over stolen husbands, and trans apartment buildings upstairs and around the corner. The name later moved up the street to the old Peppermint Lounge, which became G.G. Barnum's Room.",
    timeline: [
      ["Early 70s", "The Gilded Grape opens on Eighth Avenue at 45th Street, under the Camelot building"],
      ["1976", "Brian Belovitch, newly arrived, makes it home; Joey Arias tours it with every other club in town"],
      ["1977", "The Gilded Grape closes on Eighth Avenue"],
      ["Jul 1978", "Its owners reopen the old Peppermint Lounge as G.G. Barnum's Room, with trapeze artists over the dance floor"],
    ],
    stage: ["Brian Belovitch", "Joey Arias", "Tish & Snooky", "Richard Boch"],
    rooms: ["Peppermint Lounge", "Club 82", "Studio 54", "Max's Kansas City"],
    said: [
      { episode: "s02e10", who: "Brian Belovitch", time: "00:20:00", quote: "I lived at the Gilded Grape. I mean, in fact, they had a buffet - they knew the girls were gonna come and work. So they had a free buffet. You could go in and have a meal if you bought a drink." },
      { episode: "s02e10", who: "Brian Belovitch", time: "00:22:28", quote: "There was always a younger, newer, prettier girl coming up... And then there was a DJ, there were drag shows, trans women doing lip-syncs. The script just writes itself." },
      { episode: "s02e11", who: "Richard Boch", time: "00:57:31", quote: "The Peppermint Lounge at that point was basically a money laundering place for the Midtown mob... That's what it was when it was the G.G. Barnum's Room prior to that. The Gilded Grape, all of those places." },
      { episode: "s02e10", who: "Brian Belovitch", time: "00:14:10", quote: "I ended up hooking up with another trans woman who introduced me to the whole New York transgender scene, which was at the G.G., the Gilded Grape." },
      { episode: "s02e10", who: "Brian Belovitch", time: "00:19:04", quote: "The original Gilded Grape was on 8th Avenue and 45th Street, underneath the Camelot apartment buildings... Eventually, the Gilded Grape moved up the street to where the Peppermint Lounge was." },
    ],
    portrait: { photo: grapePhoto, phone: grapePhotoPhone, polaroid: grapePolaroid, focus: "50%", credit: GILDED_GRAPE_CREDIT },
  },
  quick: {
    opened: "c. 1990",
    closed: "c. 1991",
    address: "157 Hudson Street",
    story:
      "Rudolf Piper's club after Mars, in the old Area building on Hudson and Hubert Street. He picked the name because of how fast things moved - a quick moment, a quickie - and it lived up to it: it didn't succeed, and it pushed Rudolf to move on to other crowds and cities. Moby played there; Lincoln Palsgrove IV remembers it as one more short life for the Area room, which went on to other names.",
    timeline: [
      ["1987", "Area closes at 157 Hudson Street"],
      ["c. 1990", "After Mars, Rudolf Piper opens Quick in the old Area space"],
      ["c. 1990", "Moby plays there among his other clubs"],
      ["c. 1991", "Quick closes; Rudolf moves on to Tatu, Aspen and LA"],
    ],
    stage: ["Rudolf Piper", "Moby", "Lincoln Palsgrove IV", "RuPaul"],
    rooms: ["Area", "Mars", "Danceteria", "Palladium"],
    said: [
      { episode: "s01e07", who: "Rudolf Piper", time: "00:46:25", quote: "Quick was quick, right? It was just after Mars. That club did not succeed. And that was one of the things that made me basically change crowds." },
      { episode: "s01e07", who: "Rudolf Piper", time: "00:47:33", quote: "I'm sort of a name fetishist... At the time I thought this was an interesting name, considering how fast things move. A quick moment, a quickie. The club was not successful." },
      { episode: "s01e09", who: "Moby", time: "00:28:07", quote: "I always forget what to call it because it's been so many different things: Shelter, Area, B Squared, Quick. It was Quick for a while - that was Rudolf's place, basically, the club on Hubert Street." },
      { episode: "s06e06", who: "Lincoln Palsgrove IV", time: "00:54:57", quote: "I think Quick was quick as well, because that had been the former Area." },
    ],
    portrait: { photo: quickPhoto, phone: quickPhotoPhone, polaroid: quickPolaroid, focus: "50%", credit: QUICK_CREDIT },
  },
  building: {
    opened: "1989",
    closed: "1991",
    address: "a former Con Ed substation on 26th Street",
    story:
      "A big club in an old Con Ed electrical substation: raw industrial space, and a glass cube above the dance floor as the VIP room, where you could look out over the crowd. It mixed hip-hop - Q-Tip, Fab 5 Freddy, Naomi Campbell came through - with the Club Kids: Keoki's Groove Thing, Kenny Kenny and Lincoln Palsgrove IV on the door, Amanda Lepore go-go dancing on the stairs. Jenny Talia was turned away at the door, came back redone, and found her tribe inside.",
    timeline: [
      ["1989", "The Building opens in a former Con Ed substation"],
      ["1989", "Keoki's Groove Thing; Waltpaper's first club job"],
      ["1989-91", "Hip-hop Thursdays to Saturdays: Kid Capri, Clark Kent and Red Alert on the decks"],
      ["1989", "Jenny Talia is turned away by Kenny Kenny, comes back, and finds her tribe in the glass cube"],
      ["1991", "The Building closes after about two years"],
    ],
    stage: ["DJ Keoki", "Kenny Kenny", "Lincoln Palsgrove IV", "Jenny Talia", "Amanda Lepore", "Waltpaper", "Club Kids", "Miss Guy", "Really Denise"],
    rooms: ["The World", "Red Zone", "Roxy", "Pyramid Club", "Limelight", "The Tunnel"],
    said: [
      { episode: "s02e07", who: "Jenny Talia", time: "00:05:12", quote: "Carlin and I went to the Building and we were rejected by Kenny Kenny. And then we went to Pat Field's, redid ourselves." },
      { episode: "s02e07", who: "Jenny Talia", time: "00:09:00", quote: "It was such an incredible space, that kind of raw industrial. And that glass cube that was basically the VIP area - you could look out amongst the crowd and then just be in this kind of womb." },
      { episode: "s05e03", who: "Amanda Lepore", time: "00:02:15", quote: "Back then I wore very spiky heels all the time, and they were pretty high, and I wouldn't hold on to the railing... and my heel got caught - the Building had metal stairs with holes in it." },
      { episode: "s05e03", who: "Amanda Lepore", time: "00:47:44", quote: "I was really shy. And actually, at the Building, when I go-go danced there, they had Topless Night." },
      { episode: "s01e06", who: "Waltpaper", time: "00:26:39", quote: "There were divisions even within the club kids - there were Keoki people and there were Michael people... My first job was at the Building, for Keoki's Groove Thing." },
    ],
    portrait: { photo: buildingPhoto, phone: buildingPhotoPhone, polaroid: buildingPolaroid, focus: "50%", credit: BUILDING_CREDIT },
  },
  hurrah: {
    opened: "1976",
    closed: "1981",
    address: "36 West 62nd Street",
    story:
      "The first rock disco in New York, uptown by Lincoln Center, opened by Arthur Weinstein months before Studio 54: punk, new wave and no wave on the dance floor, the first music videos on monitors around the room a year before MTV, and Ruth Polsky booking the British bands' first American shows. Haoui Montaug worked the door, Divine played The Neon Woman there, Michael Musto's band made its debut - and for Nikki Haskell it was a little too downtown.",
    timeline: [
      ["Nov 1976", "Arthur Weinstein and partners open Hurrah at 36 West 62nd Street"],
      ["Apr 1978", "Divine opens in Tom Eyen's The Neon Woman at Hurrah"],
      ["Dec 1978", "Sid Vicious fights Todd Smith there and lands on Rikers Island"],
      ["1980", "Merrill Aldighieri becomes the club's video jockey and films the bands on its stage with the house camera"],
      ["1980", "David Bowie films his Fashion video at Hurrah"],
      ["Early 1981", "Hurrah closes"],
    ],
    stage: ["Arthur Weinstein", "Jim Fouratt", "Ruth Polsky", "Haoui Montaug", "Anita Sarko", "Divine", "David Bowie", "Klaus Nomi", "Suicide", "The Psychedelic Furs", "Bauhaus", "Mission of Burma", "Dexys Midnight Runners", "Michael Musto", "Nikki Haskell", "William Norwich", "Chi Chi Valenti & Johnny Dynell", "Lauren Ezersky"],
    rooms: ["Studio 54", "Danceteria", "Mudd Club", "Peppermint Lounge", "The World"],
    said: [
      { episode: "s01e02", who: "Michael Musto", time: "00:09:56", quote: "We debuted at Hurrah, this uptown nightclub, and we were doing great." },
      { episode: "s06e08", who: "William Norwich", time: "00:04:07", quote: "And it goes on: Hurrah, seeing Divine and a pig in the crib... and the Egg Lady." },
      { episode: "s02e04", who: "Nikki Haskell", time: "00:49:08", quote: "Hurrah, it was a little bit too downtown for me." },
      { episode: "s06e03", who: "Chi Chi Valenti", time: "00:04:11", quote: "I was on a different axis, of like G.G. Barnum's and Hurrah and Flamingo - that trajectory of nightlife at the time." },
      { episode: "s04e06", who: "Lauren Ezersky", time: "00:20:37", quote: "There was Area, which I loved... I pretty much went everywhere. Hurrah - there were just a lot of fun places to go." },
    ],
    portrait: { photo: hurrahPhoto, phone: hurrahPhotoPhone, polaroid: hurrahPolaroid, focus: "50%", credit: HURRAH_CREDIT },
  },
  "club-82": {
    opened: "1950s",
    closed: "1970s",
    address: "82 East 4th Street",
    aka: "the 82 Club",
    story:
      "A basement nightclub on East 4th Street that was New York's great drag cabaret: female impersonators and early trans women on stage and behind the bar, the Jewel Box Revue, and an uptown audience in furs. Cherry Vanilla went for her seventeenth birthday and thought it was the coolest ever - you banged your knockers on the table instead of clapping. In the 70s Jayne County brought Tish & Snooky there in somebody's van, and later the room went downstairs and darker.",
    timeline: [
      ["1950s", "The 82 Club opens in a basement at 82 East 4th Street"],
      ["1950s-60s", "Female impersonators, the Jewel Box Revue, an uptown crowd at little tables"],
      ["Early 60s", "Cherry Vanilla celebrates her 17th birthday there"],
      ["70s", "Jayne County takes Tish & Snooky there; the room turns into a rock club"],
    ],
    stage: ["Cherry Vanilla", "Jayne County", "Tish & Snooky", "Brian Belovitch", "Man Parrish"],
    rooms: ["The Gilded Grape", "Max's Kansas City", "CBGB", "Le Club"],
    said: [
      { episode: "s03e05", who: "Cherry Vanilla", time: "00:13:50", quote: "I went to the 82 Club for my, I think it was my 17th birthday... And the 82 Club then was staffed by transsexuals, I think a lot of early transsexuals, not just drag queens." },
      { episode: "s03e05", who: "Cherry Vanilla", time: "00:14:36", quote: "Instead of applauding, you banged your knockers on the table... The 82 Club was like, wow, this is the coolest ever." },
      { episode: "s05e10", who: "Tish & Snooky", time: "00:35:17", quote: "Jayne County brought us all there in somebody's van and turned us on to the 82 Club." },
      { episode: "s02e10", who: "Brian Belovitch", time: "00:27:58", quote: "She also was a male impersonator and worked at the Club 82, at the Jewel Box Revue on East 4th Street." },
      { episode: "s03e04", who: "Man Parrish", time: "00:41:01", quote: "It used to be Club 82... it was the 82 Club, and it went downstairs." },
      { episode: "s04e11", who: "Elyssa Maxx Goodman", time: "00:29:28", context: "Who ran it", quote: "These venues like the Club 82 and the Club 181 before it were run by the Genovese family. And they were making money hand over fist. $500,000 a year in the 1940s is nothing to sneeze at." },
    ],
    portrait: { photo: c82Photo, phone: c82PhotoPhone, polaroid: c82Polaroid, focus: "50%", credit: CLUB_82_CREDIT },
  },
  // Lisa, 28 Nov 2026 (Régine's page): "le club and jimmy's need a box for themselves like studio 54 and xenon and also its own
  // pages". Facts: Wikipedia Le Club + Olivier Coquelin, DJ History (Slim Hyatt), American Heritage (birth of disco), read 28 Nov;
  // quotes from the Mac transcripts (S2E4 Nikki Haskell, S3E5 Cherry Vanilla). Closing date not found - last known: the Waldorf, 1996.
  "le-club": {
    opened: "1960",
    closed: "after 1996",
    address: "416 East 55th Street, near Sutton Place",
    portrait: { photo: leClubPhoto, phone: leClubPhotoPhone, polaroid: leClubPolaroid, focus: "50%", credit: LE_CLUB_CREDIT },
    story:
      "Olivier Coquelin, a young Frenchman, opened Le Club on New Year's Eve 1960 in a converted garage on East 55th Street near Sutton Place - one of the first discotheques in New York, a private club with a board that counted Oleg Cassini, Rex Harrison and Alan Jay Lerner, two hundred dollars to join and sixty-five a year. Slim Hyatt played the records from the first night. When Nikki Haskell moved to New York in 1965, that's where she went: a townhouse done like an English carriage house, a fireplace with sofas, a small dance floor, European disco records, men in jackets and ties and girls in cocktail dresses. Cherry Vanilla lived down the street - for her it was the first discotheque she ever heard of: a French dinner, then the lights went lower and a guy played records.",
    timeline: [
      ["31 Dec 1960", "Olivier Coquelin opens Le Club on East 55th Street, Slim Hyatt at the turntables"],
      ["1965", "Nikki Haskell moves to New York - Le Club is where she goes"],
      ["70s", "Nikki goes on from Le Club to Régine's and Studio 54, two or three clubs a night"],
      ["1981", "Le Club moves to 313 East 58th Street"],
      ["1996", "Le Club at the Waldorf Astoria"],
    ],
    stage: ["Nikki Haskell", "Cherry Vanilla", "Oleg Cassini"],
    rooms: ["Régine's", "El Morocco", "Studio 54"],
    said: [
      { episode: "s02e04", who: "Nikki Haskell", time: "00:09:13", quote: "Men always wore jackets and ties and girls always wore cocktail dresses. It was in a townhouse... very high ceilings. It was done like an English carriage house. It had a fireplace with sofas on one side. And it had a dance floor." },
      { episode: "s03e05", who: "Cherry Vanilla", time: "00:14:36", quote: "Right down the street towards Sutton Place was this little, intimate French club, the first discotheque I ever heard of in New York, called Le Club. You would have a beautiful French dinner, and then as the lights got a little lower, you would dance to... a guy playing records." },
      { episode: "s02e04", who: "Nikki Haskell", time: "00:05:13", quote: "Le Club - when I moved to New York, that's where I went. Almost every night. Everybody was in cocktail dresses, everything... That was sort of in the 60s, because I moved to New York in '65." },
      { episode: "s02e04", who: "Nikki Haskell", time: "00:09:48", quote: "Not so much disco, but like Raindrops... not really full-blown disco songs. They had their own sound, and they played a lot of European disco music, which was very fashionable in the clubs in those days. And it was great. Everybody went there." },
      { episode: "s03e05", who: "Cherry Vanilla", time: "00:17:37", context: "Opus, the club she compares it with", quote: "That was also a place where you could have dinner... He cooked French meals, and it was the same idea like Le Club. The lights went down, the music got louder." },
      { episode: "s02e04", who: "Nikki Haskell", time: "00:47:03", quote: "I went to all the clubs. I would go to Le Club, then we'd go to Régine's, then we'd go to Studio. So you could go to two, three clubs in a night." },
    ],
  },
  // Lisa, 28 Nov 2026: "el morrocco needs a picture and a page". Facts: Wikipedia El Morocco, Bowery Boys (2007), InsideHook
  // (2022), read 28 Nov 2026. Only James St. James names it on the show (S2E5, S6E6 intro), so the history carries the page.
  "el-morocco": {
    opened: "1931",
    closed: "1970",
    address: "154 East 54th Street, then 307 East 54th Street",
    aka: "Elmo",
    portrait: { photo: elMoroccoPhoto, phone: elMoroccoPhotoPhone, polaroid: elMoroccoPolaroid, focus: "50%", credit: EL_MOROCCO_CREDIT },
    story:
      "John Perona opened El Morocco on 5 October 1931 as a speakeasy at 154 East 54th Street, named for the Third Avenue El that ran past it - Elmo to its regulars. The decorator Vernon MacFarlane gave it the blue-and-white zebra-stripe banquettes, and Perona's photographer Jerome Zerbe made them famous: his pictures ran in the papers the next morning, and the stripes told everyone where they had been taken. Lucille Ball and Desi Arnaz held their wedding reception there in 1940; Truman Capote, Audrey Hepburn, Marilyn Monroe, Frank Sinatra and Salvador Dalí came through the door. In 1961 El Morocco moved to a townhouse at 307 East 54th Street, and after Perona died it went through new owners until it closed on 23 May 1970. James St. James calls it the historic club - New York has always been about nighttime - and Lincoln Palsgrove worked the door when it was revived in the 80s.",
    timeline: [
      ["5 Oct 1931", "John Perona opens The Morocco, a speakeasy at 154 East 54th Street"],
      ["30s", "Vernon MacFarlane's zebra-stripe banquettes; Jerome Zerbe photographs the room from 1935 to 1939"],
      ["1940", "Lucille Ball and Desi Arnaz's wedding reception"],
      ["Jan 1961", "El Morocco moves to a townhouse at 307 East 54th Street"],
      ["Jun 1961", "John Perona dies; his son Edwin sells the club to John Mills"],
      ["1964", "Maurice Uchitel and Sheldon Hazeltine take over"],
      ["23 May 1970", "El Morocco closes"],
      ["1987", "El Morocco reopens - Lincoln Palsgrove IV is one of its doormen"],
    ],
    stage: ["Truman Capote", "Audrey Hepburn", "Marilyn Monroe", "Frank Sinatra", "Salvador Dalí", "Marlene Dietrich", "Humphrey Bogart", "Lincoln Palsgrove IV"],
    rooms: ["Le Club", "Copacabana", "Régine's", "Delmonico's"],
    said: [
      { episode: "s02e05", who: "James St. James", time: "00:57:04", quote: "...at this historic club, the El Morocco. Like, I mean, New York has always been about nighttime... Delmonico's in the 1880s. That was always part of what made New York special." },
      { episode: "s06e06", who: "James St. James", time: "00:00:38", context: "Lincoln's doors", quote: "A few of the doors he's worked on include The World... Red Zone, The Roxy, Cha-Cha Room at Stringfellows, Palladium, El Morocco, Twilo, Milk Bar, MK..." },
    ],
  },
  // Lisa, 28 Nov 2026 (Roxy page): "disco 2000 needs a picture and a page update". Michael Alig's Wednesday at the Limelight, a
  // Club card in the A–Z, so it gets the club standard. Facts: NPR (Limelight documentary, 2011), Wikipedia DJ Keoki, Club Kids and
  // Michael Alig; years and the rest from the guests (Mac transcripts). Living-people rule: no sex stories, nothing unproven.
  "disco-2000": {
    heldAt: { text: "Wednesdays at the Limelight", slug: "limelight", name: "Limelight" },
    opened: "c. 1989",
    closed: "c. 1996",
    address: "Wednesdays at the Limelight, Sixth Avenue at 20th Street",
    aka: "Michael Alig's Wednesday at the Limelight",
    portrait: { photo: disco2000Photo, phone: disco2000PhotoPhone, polaroid: disco2000Polaroid, focus: "50%", credit: DISCO_2000_CREDIT },
    story:
      "Disco 2000 was Michael Alig's Wednesday night at Peter Gatien's Limelight, the Club Kids' party in the old church on Sixth Avenue. James St. James dates the first one to '89 or '90, when Clara the Carefree Chicken came out of her egg on opening night; Ernie Glam, who was Clara, worked it every week. DJ Keoki was the resident, Amanda Lepore go-go danced, Larry Tee hosted the hot body contest, and the Pyramid's Wednesday crowd hopped over because Disco 2000 went later. Behind the effortless look were fourteen-hour days, Ernie says - noon to seven at the club, home to get ready, back by eleven. Lincoln Palsgrove thinks the muscle boys taking over the Roxy led to its birth; after it, he says, the 90s scene splintered. By the mid-90s it had turned dark, and it ended with the Club Kids' world in 1996.",
    timeline: [
      ["1988", "Peter Gatien hires Michael Alig at the Limelight"],
      ["c. 1989", "The first Disco 2000 - Clara the Carefree Chicken hatches on opening night"],
      ["1990-1992", "Ernie Glam and the Club Kids work fourteen-hour days to make Wednesdays happen"],
      ["Early 90s", "Disco 2000 and Channel 69 at the Pyramid share Wednesday night"],
      ["1991", "DJ Keoki Presents Disco 2000 - Keoki's records named after the party"],
      ["1995", "Gatien sends Michael Alig to rehab; Alig says he was fired"],
      ["1996", "The Limelight is closed by federal agents, and the Club Kids' world ends with Alig's arrest"],
    ],
    stage: ["Michael Alig", "Clara the Carefree Chicken", "DJ Keoki", "Ernie Glam", "Amanda Lepore", "Larry Tee", "Richie Rich", "Waltpaper", "James St. James", "Kevin Aviance", "Desi Santiago", "Floyd"],
    rooms: ["Limelight", "Pyramid Club", "Roxy", "Club USA", "The Tunnel", "Palladium", "The World"],
    said: [
      { episode: "s01e05", who: "Ernie Glam", time: "00:17:45", quote: "People think that we were just partying all the time, but in the early years of Disco 2000, when we arrived at the Limelight, from the summer of 1990 to 1992, we were literally working 14-hour days. We would go to the Limelight at noon and be there until seven o'clock at night." },
      { episode: "s02e07", who: "Jenny Talia", time: "00:15:07", quote: "Disco 2000, all of us just kind of merrily running through the club... the transcendental experience of dance and dancing with a group of people in this church, which was really like a religious experience." },
      { episode: "s01e04", who: "James St. James", time: "00:30:28", context: "How it started", quote: "There was a lull, and then that's when Michael came in to do the first Disco 2000. I guess that was '89, probably. '89, '90." },
      { episode: "s02e09", who: "Linda Simpson", time: "00:26:02", quote: "I wouldn't say it was competing, but we were on the same night. Because I think Disco 2000 went later than we did, people would hop over from the Pyramid to the Limelight." },
      { episode: "s06e06", who: "Lincoln Palsgrove IV", time: "00:44:08", quote: "You had these club kids that were going to Roxy on Saturday, which kind of owned the space, and then all these big muscle guys came in and took over. So I think that led to the birth of Disco 2000." },
      { episode: "s05e07a", who: "Christopher Comp", time: "00:28:06", context: "His 20th birthday party", quote: "Disco 2000 was everybody, everybody was there... And Floyd is on stage with this wig, with this This Mortal Coil song, this shrieking, and black blood rolling down his body. Chef's kiss. So good." },
      { episode: "s01e04", who: "Peter Gatien", time: "00:30:49", quote: "Wednesday was really great for the Club Kids and the gays. But we developed a night like Rock and Roll Church that lasted literally nine, ten years. To those people, Disco 2000 didn't exist." },
      { episode: "s03e08", who: "Larry Tee", time: "00:31:20", quote: "By the time I got to Disco 2000, I didn't really know how to take being the big Roxy DJ to the next level of business." },
      { episode: "s06e09", who: "Desi Santiago", time: "00:10:22", quote: "I saw Larry Tee... I saw RuPaul walking in, and then it was also simultaneous with the birth of Disco 2000." },
    ],
  },
  // Régine's club in Monaco, still open (Lisa, 28 Nov 2026, as above). Facts: Monte-Carlo SBM "The story of Jimmy'z" and
  // "Régine" pages, Monaco Life (50 years, July 2024), read 28 Nov 2026; Nikki Haskell from the S2E4 transcript.
  "jimmy-z": {
    opened: "1971",
    closed: "today",
    openNow: {
      kicker: "Still open",
      name: "Jimmy'z Monte-Carlo",
      stub: ["Summer", "season"],
      note: "Open every spring and summer. The 2026 season ran from 20 March to 25 September, with Disco Club nights, rap and electro, and Bob Sinclar on the closing night. The 2027 dates are not out yet.",
      address: "Monte-Carlo Sporting Club, Avenue Princesse Grace, Monaco",
      site: "https://www.montecarlosbm.com/en/nightlife/jimmyz-monte-carlo",
      source: "Monaco Life, April 2026 (2026 season)",
    },
    address: "Monte-Carlo Sporting Club, Monaco",
    portrait: { photo: jimmyzPhoto, phone: jimmyzPhotoPhone, polaroid: jimmyzPolaroid, focus: "50%", credit: JIMMYZ_CREDIT },
    city: "Monte Carlo",
    country: "MC",
    story:
      "Régine opened The Jimmy'z in Monte Carlo on 9 July 1971, below the summer Sporting club - decor by André Levasseur, and only with a club card. When the new Monte-Carlo Sporting Club opened on 22 June 1974, Jimmy'z moved in by the sea, with a lagoon, fountains and a Japanese garden, and Mick Jagger, Rudolf Nureyev and Farrah Fawcett came to dance. Nikki Haskell followed Régine's clubs from Paris to Monte Carlo: for her, Monte Carlo had the best discos in Europe and Jimmy'z was one of the great discotheques of all time. Régine left in 1986; the club is still there, and turned fifty in July 2024 with Prince Albert II.",
    timeline: [
      ["9 Jul 1971", "Régine opens The Jimmy'z below the summer Sporting, decor by André Levasseur"],
      ["1973", "A winter Jimmy'z at the Café de Paris"],
      ["22 Jun 1974", "Jimmy'z reopens in the new Monte-Carlo Sporting Club, with a lagoon and a Japanese garden"],
      ["1986", "Régine leaves, and the club is redone"],
      ["2004", "The lagoon is filled in for the Monte-Carlo Bay hotel"],
      ["Jul 2024", "Fifty years of Jimmy'z, with Prince Albert II"],
    ],
    stage: ["Régine", "Nikki Haskell", "Mick Jagger", "Rudolf Nureyev", "Farrah Fawcett"],
    rooms: ["Régine's", "Les Bains Douches"],
    said: [
      { episode: "s02e04", who: "Nikki Haskell", time: "00:45:12", quote: "Europe always had a lot of really fabulous discos. Of course, Monte Carlo being the best." },
      { episode: "s02e04", who: "Nikki Haskell", time: "00:45:32", quote: "When she first opened, I was there every night. I used to go to Paris all the time. Jimmy'z was one of my favorites in Monte Carlo. I mean, that's one of the great discotheques of all time." },
    ],
  },
  // Régine's (Lisa, 28 Nov 2026: "make a page for regine's", from Xenon's rooms around it). Facts: Wikipedia "Regine's" and
  // "Régine Zylberberg", read 28 Nov 2026; quotes from the Mac transcripts (S2E4 Nikki Haskell, S6E8 William Norwich),
  // "regimes"/"Regines" spelled right. Header + polaroid drawn on the Mac (28 Nov 2026), no free period photo exists.
  "re-gine-s": {
    opened: "1976",
    closed: "1991",
    address: "Delmonico Hotel, 502 Park Avenue at 59th Street",
    aka: "Regine's",
    portrait: { photo: reginesPhoto, phone: reginesPhotoPhone, polaroid: reginesPolaroid, focus: "50%", credit: REGINES_CREDIT },
    story:
      "Régine Zylberberg, the queen of the night from Paris, opened her New York club in May 1976 on the ground floor of the Delmonico Hotel at Park Avenue and 59th Street: Art Deco mirrors and brocade couches, a heart-shaped neon she called the Heart of New York, ten dollars at the door or a table booked for the year. Nikki Haskell went all the time - Le Club, then Régine's, then Studio, two or three clubs a night. Peppo Vanini ran Régine's clubs in Europe before he opened Xenon, and James St. James's diary has him at Régine's with Michael Musto for a Gaultier party, taken upstairs to the uptown crowd by William Norwich.",
    timeline: [
      ["1958", "Régine opens Chez Régine in Paris"],
      ["1971", "Jimmy'z opens in Monte Carlo - one of the great discotheques of all time, says Nikki Haskell"],
      ["Mar 1976", "A benefit night before the opening, in the Delmonico Hotel"],
      ["May 1976", "Régine's opens to the public: ten dollars at the door, or a table for the year"],
      ["1977", "Café Reginette opens next door to take on Studio 54"],
      ["80s", "A Gaultier party: William Norwich takes James St. James upstairs to the uptown crowd"],
      ["1986", "A kitchen and waiters' strike"],
      ["1991", "Régine's New York closes"],
    ],
    stage: ["Régine", "Nikki Haskell", "Peppo Vanini", "Jean Paul Gaultier", "William Norwich", "James St. James", "Michael Musto", "Andy Warhol"],
    rooms: ["Le Club", "Studio 54", "Xenon", "Copacabana", "Jimmy'z"],
    said: [
      { episode: "s02e04", who: "Nikki Haskell", time: "00:45:32", quote: "When she first opened, I was there every night. I used to go to Paris all the time. Jimmy's in Monte Carlo was one of my favorites - one of the great discotheques of all time." },
      { episode: "s02e04", who: "Nikki Haskell", time: "00:47:03", quote: "I loved Régine's in New York. I went there all the time... I would go to Le Club, then we'd go to Régine's, then we'd go to Studio. So you could go to two, three clubs in a night." },
      { episode: "s06e08", who: "James St. James", time: "00:46:46", quote: "We were at Régine's with Musto, for Gaultier. You brought me upstairs to this chic uptown party, and it was another case of record skip - the whole place turned and looked at me with horror in their face." },
      { episode: "s02e04", who: "James St. James", time: "00:44:48", quote: "My first job as a student, out of school, was working in Régine's in London." },
    ],
  },
  // Les Bains Douches (Lisa, 27 Nov 2026: a top Google search). Facts: Wikipedia "Les Bains Douches (nightclub)", read
  // 27 Nov 2026; the rest from the guests' own stories. No picture yet, so it keeps the plain header.
  "les-bains-douches": {
    opened: "1978",
    closed: "2010",
    openNow: {
      kicker: "Open again",
      name: "Les Bains",
      stub: ["Day", "& night"],
      note: "The old baths reopened in 2015 as Les Bains - a hotel with a restaurant, a bar and a club in the same building, with nights out again.",
      address: "7 rue du Bourg-l'Abbé, 75003 Paris",
      site: "https://www.lesbains-paris.com/",
      source: "Les Bains' own site and Time Out Paris, December 2026",
    },
    address: "7 rue du Bourg-l'Abbé, Paris",
    city: "Paris",
    country: "FR",
    story:
      "Paris's answer to Studio 54, in the Guerbois bathhouse of 1885 in the Marais. Antique dealer Jacques Renault and Fabrice Coat opened it in December 1978 and Philippe Starck tiled it black and white. Rudolf Piper did events there and, he says, David Guetta was a house DJ; Page Six threw the club kids' Paris dinner there, as James St. James recalls.",
    timeline: [
      ["1885", "The Guerbois baths open at 7 rue du Bourg-l'Abbé"],
      ["Dec 1978", "Jacques Renault and Fabrice Coat open Les Bains Douches as a club"],
      ["1979", "Joy Division play the live set released as Les Bains Douches 18 December 1979"],
      ["1981", "Depeche Mode's first concert in France"],
      ["80s", "Rudolf Piper does events there; David Guetta is a house DJ, Rudolf says"],
      ["90s", "Page Six throws the club kids' dinner in Paris there - and Gloria Gaynor leaves in tears, as James tells it"],
      ["2010", "The club closes"],
    ],
    stage: ["Rudolf Piper", "David Guetta", "James St. James", "Jenny Talia", "Gloria Gaynor"],
    rooms: ["Le Palace", "Page Six (New York Post)"],
    // Lisa, 27 Nov 2026: every guest line that names the club (S1E7 Rudolf, S2E7 the Page Six dinner with Gloria Gaynor),
    // with more context around each line ("for quotes give them more context").
    said: [
      { episode: "s01e07", who: "Rudolf Piper", time: "00:50:25", quote: "I did the Bains Douches. I did many events - at the Bains Douches, at the end of Le Palace, which was really the greatest club... And that's when David Guetta, for instance, was one of my DJs at the Bains Douches. He was basically a house DJ there. Somehow he catapulted himself into this monster that he is." },
      { episode: "s02e07", who: "James St. James", time: "00:23:31", quote: "We couldn't find any drugs, so we went to a sex shop and got poppers. And this is important to the story, because that night Page Six threw a dinner party for us. And we were seated at a long table at Les Bains Douches." },
      { episode: "s02e07", who: "James St. James", time: "00:24:04", quote: "And for some reason, I said to Gloria, it's always been my disco dream to do poppers while you sing I Will Survive... I did poppers, and Gloria Gaynor burst into tears and said, I'm a Christian woman, I'm a good Christian woman - and ran out, horrified that we had completely destroyed the dinner party." },
      { episode: "s02e07", who: "Jenny Talia", time: "00:24:39", quote: "What we think is entertaining, just bringing it up a notch, is actually offensive to some people. I learned that in my older days... You made Gloria Gaynor cry. Oh my God." },
    ],
    portrait: { photo: bainsPhoto, phone: bainsPhotoPhone, polaroid: bainsPolaroid, focus: "50%", credit: BAINS_CREDIT },
  },
  // ELYSSA MAXX GOODMAN'S CLUBS (Lisa, 13 Dec 2026: "Club pages"): the early drag and queer venues of her episode (S4 E11),
  // each with its story, timeline and the guests' words; headers in src/data/club-heads.ts (speakeasy look). Facts: NYC LGBT
  // Historic Sites Project (nyclgbtsites.org) and Wikipedia, checked 13 Dec 2026.
  "harry-hansberry-s-clam-house": {
    opened: "1928",
    closed: "1930s",
    address: "146 West 133rd Street",
    aka: "the Clam House",
    story:
      "A speakeasy on 133rd Street, Harlem's Jungle Alley, and one of the most notorious queer spots of the Prohibition years. Gladys Bentley was its star: at the piano in a white tuxedo and top hat, singing her own risqué words to the popular songs of the day. James calls it the lesbian bar of its time, and Elyssa says Bentley's openness made room for everyone who didn't fit, on stage or off.",
    timeline: [
      ["1928", "The Clam House opens at 146 West 133rd Street"],
      ["Late 1920s", "Gladys Bentley headlines in tuxedo and top hat"],
    ],
    stage: ["Gladys Bentley"],
    rooms: ["Lulu Belle's", "Cotton Club"],
    said: [
      { episode: "s04e11", who: "James St. James", time: "00:59:15", context: "Gladys Bentley's clubs", quote: "Harry Hansberry's Clam House was the lesbian bar at the time, and also a drag club called Lulu Belle." },
      { episode: "s04e11", who: "Elyssa Maxx Goodman", time: "00:59:27", context: "Gladys Bentley", quote: "Gladys Bentley was not a male impersonator and she was not a drag king. She was a person who wore gender non-conforming clothes on stage. And that created more space for people who were also gender non-conforming, either on stage or off, to exist as themselves." },
    ],
  },
  "paresis-hall": {
    opened: "1890s",
    closed: "c. 1899",
    address: "392 Bowery",
    aka: "Columbia Hall",
    story:
      "A saloon and dance hall on the Bowery by Cooper Union, run by the gangster James T. Ellison: in the 1890s the best-known place in New York for men who dressed as women, and the men who came to meet them. Upstairs the Cercle Hermaphroditos, one of the first known trans groups, rented a room to keep its clothes, since dressing as a woman in the street was against the law. Its nickname came from a symptom of syphilis, and it was a regular target of the police and the anti-vice crusaders.",
    timeline: [
      ["1890s", "Columbia Hall, nicknamed Paresis Hall, is the Bowery's best-known meeting place for 'fairies'"],
      ["June 1894", "The Evening World draws the crowded hall"],
      ["1899", "Still open, and still a target of the police and anti-vice campaigners"],
    ],
    stage: [],
    rooms: ["The Slide"],
    said: [
      { episode: "s04e11", who: "James St. James", time: "00:05:27", context: "Anthony Comstock's vice society", quote: "There was the Society for the Suppression of Vice, founded by somebody named Anthony Comstock. And that was something that was used to close down places like Paresis Hall and gay clubs." },
      { episode: "s04e11", who: "James St. James", time: "00:06:00", context: "The name", quote: "Paresis Hall, which was named after syphilis." },
    ],
  },
  slide: {
    opened: "1880s",
    closed: "1892",
    address: "157 Bleecker Street",
    story:
      "A dive on Bleecker Street that by 1890 the papers called the worst in New York, famous for its 'fairies': young men dressed as women who met other men there. Police shut it in 1892 and its keeper was convicted of running a disorderly house. The house itself, built in 1835, was the music bar Kenny's Castaways a century later.",
    timeline: [
      ["1835", "The house at 157 Bleecker Street is built"],
      ["May 1890", "A newspaper calls it 'the wickedest place in New York'"],
      ["1892", "Police close it; its keeper is convicted of keeping a disorderly house"],
      ["Until 2012", "The house is the music bar Kenny's Castaways"],
    ],
    stage: [],
    rooms: ["Paresis Hall"],
    said: [
      { episode: "s04e11", who: "James St. James", time: "00:05:27", context: "Closed by the vice laws", quote: "A place called The Slide, which was the wickedest place in New York City." },
    ],
  },
  "club-181": {
    opened: "1945",
    closed: "1951",
    address: "181 Second Avenue",
    aka: "the 181 Club",
    story:
      "A plush nightclub downstairs in the old Yiddish Art Theatre building on Second Avenue, opened by Vito Genovese's family and run by Anna Genovese and her brothers. Every night a revue of female impersonators with an orchestra, drag kings like Buddy Kent waiting tables and performing, and an uptown crowd paying for it - Elyssa says the family made sure few other places could show drag. The state took its liquor licence in 1951 after undercover police watched it, and the operation moved on to Club 82.",
    timeline: [
      ["1941-42", "A first Club 181 at the address"],
      ["1945", "Club 181 opens downstairs at 181-189 Second Avenue, run by the Genovese family"],
      ["1948", "Kitt Russell joins the show"],
      ["1950", "Undercover police watch the club"],
      ["Apr 1951", "The state revokes its liquor licence"],
      ["1953", "The operation moves to Club 82"],
    ],
    stage: [],
    rooms: ["Club 82"],
    said: [
      { episode: "s04e11", who: "Elyssa Maxx Goodman", time: "00:29:28", context: "Who ran it", quote: "These venues like the Club 82 and the Club 181 before it were run by the Genovese family. And they were making money hand over fist... After a certain time, to continue to exist, drag had to be geared towards straight audiences. And the way that that was done was in these kinds of spaces." },
    ],
  },
  "club-abbey": {
    opened: "c. 1930",
    closed: "1931",
    address: "West 46th Street at Eighth Avenue",
    story:
      "A Times Square club owned by Louis Schwartz, where Jean Malin, the star of the Pansy Craze, headlined from spring 1930. In 1931 a mob shooting broke out in the club, and a police raid on a pansy club followed days later. Elyssa says it scared the smart crowd away from clubs like these - the start of drag going underground.",
    timeline: [
      ["Spring 1930", "Jean Malin becomes the headline act"],
      ["1931", "A mob shooting at the club; a police raid on a pansy club follows days later"],
      ["1930s", "The Pansy Craze ends and drag goes underground"],
    ],
    stage: ["Gene Malin"],
    rooms: ["Cotton Club"],
    said: [
      { episode: "s04e11", who: "James St. James", time: "00:35:11", context: "The shooting", quote: "You talk about there was a shooting at the Club Abbey... and a pansy raid five days later. This is the early 1930s. Does that sort of begin the end of the pansy craze?" },
      { episode: "s04e11", who: "Elyssa Maxx Goodman", time: "00:36:17", context: "Mob, then police", quote: "The first one at Club Abbey was mob related. And then the second one was a raid by police... No matter what the cause was, it scared people from going to venues like these. So that was the beginning of it going underground." },
    ],
  },
  "cotton-club": {
    opened: "1923",
    closed: "1940",
    address: "142nd Street and Lenox Avenue",
    story:
      "Owney Madden's Harlem nightclub on the corner where boxer Jack Johnson had run his Club Deluxe. Duke Ellington's orchestra was the house band from 1927, then Cab Calloway's, and the greatest Black entertainers of the day played there - to a whites-only audience. Elyssa says it was a slumming club for the sophisticates, and that now and then a female impersonator was on the bill. It moved to Broadway and 48th Street in 1936 and closed in 1940.",
    timeline: [
      ["1920", "Jack Johnson opens Club Deluxe on the corner"],
      ["1923", "Owney Madden takes it over and renames it the Cotton Club"],
      ["Dec 1927", "Duke Ellington's orchestra becomes the house band"],
      ["1931", "Cab Calloway's orchestra takes over"],
      ["1936", "The club moves to Broadway and 48th Street"],
      ["1940", "It closes for good"],
    ],
    stage: ["Lena Horne"],
    rooms: ["Harry Hansberry's Clam House", "Lulu Belle's"],
    said: [
      { episode: "s04e11", who: "Elyssa Maxx Goodman", time: "00:52:22", context: "Slumming", quote: "Those were the nightclubs that were very much rooted in the slumming phenomenon, where the sophisticate would go to see how the other half lives. But Black people, for example, at the Cotton Club were not allowed as patrons." },
      { episode: "s04e11", who: "Elyssa Maxx Goodman", time: "00:53:47", context: "On the bill", quote: "At the Cotton Club, you could have a female impersonator or a drag artist from time to time." },
    ],
  },
  "lulu-belle-s": {
    opened: "Late 1920s",
    closed: "c. 1928",
    address: "341 Lenox Avenue",
    story:
      "A Harlem club on Lenox Avenue, named after the title character of Lulu Belle, the Broadway hit of 1926-27, and known for its drag crowd. Police raided it twice in early 1928, and nobody knows how long it lasted.",
    timeline: [
      ["1926", "Lulu Belle opens on Broadway; the club takes its name"],
      ["29 Jan 1928", "Police raid the club"],
      ["11 Feb 1928", "A second raid"],
    ],
    stage: [],
    rooms: ["Harry Hansberry's Clam House", "Cotton Club"],
    said: [
      { episode: "s04e11", who: "James St. James", time: "00:59:15", context: "Gladys Bentley's Harlem", quote: "Harry Hansberry's Clam House was the lesbian bar at the time, and also a drag club called Lulu Belle." },
    ],
  },
  "webster-hall": {
    opened: "1886",
    closed: "today",
    address: "125 East 11th Street",
    story:
      "Charles Rentz's 1886 hall on East 11th Street, rented out for union meetings and dances, became the Village's masquerade-ball palace in the 1910s and 20s - The Masses called it the Devil's Playhouse. Drag balls ran there under police permit, safe only until the permit's hour ran out, Elyssa says. In the 80s it was the Ritz rock club; reopened as Webster Hall in 1992, it was a 90s Club Kid stop, where Richie Rich roller-skated into Susanne Bartsch's life and Kenny Hash ran a makeup room with Candis Cayne and Amanda Lepore.",
    timeline: [
      ["1886", "Webster Hall is built, designed by Charles Rentz"],
      ["1910s-20s", "Masquerade and drag balls - the 'Devil's Playhouse'"],
      ["1980", "Jerry Brandt opens the Ritz rock club there"],
      ["1992", "The Ballinger brothers reopen it as Webster Hall"],
      ["90s", "Club Kid nights; Richie Rich roller-skates there and Susanne Bartsch hears about him"],
      ["Aug 2017", "It closes for renovation"],
      ["Apr 2019", "Webster Hall reopens"],
    ],
    stage: ["Richie Rich", "Susanne Bartsch", "Kenneth Hash", "Candis Cayne", "Amanda Lepore", "Kevin Aviance"],
    rooms: ["Palladium", "Limelight", "Sound Factory", "Disco 2000"],
    said: [
      { episode: "s04e11", who: "Elyssa Maxx Goodman", time: "00:50:30", context: "The balls under permit", quote: "When you filed for one of these permits, you received the permit, but you also received police protection. However, once the clock struck, however long they had gotten the permit for, people could be arrested... So it was allowed, but very precarious." },
      { episode: "s04e08", who: "Richie Rich", time: "00:40:56", context: "How Susanne found him", quote: "I was roller skating probably like the first month I lived in New York at Webster Hall at a party. And somebody saw me, and then Susanne Bartsch called Michael Alig." },
      { episode: "s06e10", who: "Kenneth Hash", time: "00:26:41", context: "His makeup room", quote: "When everyone was at Limelight I was at Palladium, and then Webster Hall, because Webster Hall had opened." },
      { episode: "s03e03", who: "James St. James", time: "00:16:08", context: "Kevin's scenes", quote: "You played with the club kids, you came to Disco 2000, you were at Webster Hall, you were at Sound Factory." },
    ],
  },
  // LA PALACE DE BEAUTÉ (Lisa, 13 Dec 2026: "do we have pictures, videos? turn it into a real club page"). Facts: Project X
  // issues 14, 15, 16 and 19 (projectxarchive.com), Larry Tee in DJ Mag ("Take 10", 2014), Wikipedia "860 Broadway", the
  // title card of Nelson Sullivan's Love Machine tape; worked through on the Mac, /mnt/project-files/clubs/daily-buildout/
  // la-palace-de-beaute/facts.md. The opening year is "1990" as Project X prints it (one later source says 1989). Larry Tee
  // was host and music director, not the owner (Maurice Brahms). Quotes from the S3E8, S4E4, S1E9 and S6E9 transcripts.
  "la-palace-de-beaute": {
    opened: "1990",
    closed: "1990",
    address: "860 Broadway, Union Square",
    aka: "the Palace",
    story:
      "Maurice Brahms reopened the Underground's rooms at 860 Broadway, on the north side of Union Square, as La Palace de Beauté in 1990. The name came from Larry Tee's group with RuPaul and Lahoma Van Zandt, and Larry was the club's host and music director, with Steve Lewis as director and Anita Sarko on the decks upstairs. Tuesdays were Larry's Love Machine with RuPaul at the mic - the night that had already brought Liza Minnelli, Tom Hanks and the supermodels to the Underground - and Thursdays were John 'Jellybean' Benitez's, full of models. James places one of Moby's first solo shows there: 30 people came, two of them Madonna and O.J. Simpson. Zaldy met RuPaul there, and Desi Santiago, in a dorm across the square, started going. The club lost its liquor licence at the end of the year and never clearly reopened.",
    timeline: [
      ["28 Feb 1980", "The Underground opens at 860 Broadway"],
      ["27 Jun 1989", "Larry Tee's Love Machine opens at the Underground on a Tuesday - Nelson Sullivan films the night"],
      ["1990", "The rooms reopen as La Palace de Beauté: Maurice Brahms owns it, Steve Lewis directs, Larry Tee hosts"],
      ["1990", "Tuesdays are Love Machine with RuPaul; Thursdays are John 'Jellybean' Benitez's night"],
      ["Late 1990", "The liquor licence is suspended; the club tries to go on without alcohol, then shuts"],
      ["1991", "Maurice Brahms won't say when it will reopen - it never clearly does"],
    ],
    stage: ["Larry Tee", "RuPaul", "John 'Jellybean' Benitez", "Anita Sarko", "Moby"],
    rooms: ["The Underground", "Love Machine", "Celebrity Club", "Red Zone", "Pyramid Club", "Limelight"],
    said: [
      { episode: "s03e08", who: "James St. James", time: "00:21:09", context: "After Celebrity Club", quote: "So after Celebrity Club, there was Love Machine at the Underground, and that was your club La Palace de Beauté." },
      { episode: "s03e08", who: "Larry Tee", time: "00:21:33", context: "Why the new name", quote: "La Palace de Beauté, because Love Machine had become such a magnet for, you know, the Liza Minnellis and the Tom Hanks and the supermodel trilogy." },
      { episode: "s03e08", who: "James St. James", time: "00:21:45", context: "Liza in the DJ booth", quote: "Liza Minnelli came and she ran up to the booth... she was dancing in the booth with you. That was just so fabulous." },
      { episode: "s04e04", who: "Zaldy", time: "00:46:40", context: "Where he met RuPaul", quote: "I met Ru at Palace de Beauté. And I just remember seeing Ru and being like mesmerized by the hair, the makeup, everything." },
      { episode: "s01e09", who: "Moby", time: "00:52:53", context: "His second solo show", quote: "We promoted it so much, and I think 30 people showed up, but two of the 30 people in the audience were OJ Simpson and Madonna." },
      { episode: "s06e09", who: "Desi Santiago", time: "00:10:22", context: "Across the square", quote: "My dorm was on Union Square, across the street from La Palace de Beauté, and so I started going there... I saw RuPaul walking in, and then it was also simultaneous with the birth of Disco 2000." },
    ],
  },
};

// Quote walls (Lisa, 21 Nov 2026): the first 9 boxes hold as many different guests as possible, max 2 per guest.
// Only when a wall still has room after every guest's quotes may the same guests fill it with more. Since 28 Nov 2026
// (Xenon as the blueprint) every quote is shown: after the first 9, a "N more quotes" button opens the rest (said-wall.tsx).
// Never throw here for a long wall: this runs when the module loads, so a throw takes down every page.
for (const [slug, c] of Object.entries(CLUB_PROFILES)) {
  const seen = new Set<string>();
  for (const s of c.said) {
    const k = `${s.episode} ${s.time}`;
    if (seen.has(k)) throw new Error(`club-profiles: the same quote twice on ${slug} (${k})`);
    seen.add(k);
  }
}
