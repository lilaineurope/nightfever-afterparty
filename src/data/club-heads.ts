// Club headers made for each club (Lisa, 4 Dec 2026: "more realistic, more customized to the spirit of each club";
// "all club pages should have real photos only, take the header background pixel raster designs away").
// One entry per club that has its own header; every other club keeps the old header until its turn.
import s54Bg from "@/assets/club-heads/studio-54-bg.webp";
import s54BgPhone from "@/assets/club-heads/studio-54-bg-phone.webp";
import s54Room from "@/assets/club-heads/studio-54-room.webp";
import s54Pass from "@/assets/club-heads/studio-54-pass.webp";
import muddCorner from "@/assets/club-heads/mudd-club-corner.webp";
import muddPoster from "@/assets/club-heads/mudd-club-free-poster.webp";
import muddCurators from "@/assets/club-heads/mudd-club-curators-1980.webp";
import muddRealEstate from "@/assets/club-heads/mudd-club-realestate-1980.webp";
// The next 10 (Lisa, 4 Dec 2026: next 10 headers with the photo ticket, real photos only). Flyers and cards from the
// Clubs page tickets (src/data/club-tickets.ts) are reused here.
import areaTicket from "@/assets/club-heads/area-ticket.webp";
import areaBandana from "@/assets/club-heads/area-bandana-1984.webp";
import areaSwampThing from "@/assets/club-tickets/area.webp";
import limelightTicket from "@/assets/club-heads/limelight-ticket.webp";
import limelightBg from "@/assets/club-heads/limelight-bg.webp";
import limelightBgPhone from "@/assets/club-heads/limelight-bg-phone.webp";
import limelightPoster from "@/assets/club-tickets/limelight.webp";
import tunnelTicket from "@/assets/club-heads/tunnel-ticket.webp";
import tunnelBg from "@/assets/club-heads/tunnel-bg.webp";
import tunnelBgPhone from "@/assets/club-heads/tunnel-bg-phone.webp";
import tunnelCard from "@/assets/club-tickets/tunnel.webp";
import dancePhoto from "@/assets/club-heads/danceteria-ticket.webp";
import danceDrinkTicket from "@/assets/club-tickets/danceteria.webp";
import danceOpening from "@/assets/club-heads/danceteria-opening-1980.webp";
import pyramidTicket from "@/assets/club-heads/pyramid-club-ticket.webp";
import pyramidBg from "@/assets/club-heads/pyramid-club-stage-bg.webp";
import pyramidBgPhone from "@/assets/club-heads/pyramid-club-stage-bg-phone.webp";
import pyramidCard from "@/assets/club-tickets/pyramid-club.webp";
import palladiumTicket from "@/assets/club-heads/palladium-ticket.webp";
import palladiumBg from "@/assets/club-heads/palladium-bg.webp";
import palladiumBgPhone from "@/assets/club-heads/palladium-bg-phone.webp";
import palladiumPinup from "@/assets/club-tickets/palladium.webp";
import palladiumClemente from "@/assets/club-heads/palladium-clemente-1985.webp";
import club57Ticket from "@/assets/club-heads/club-57-ticket.webp";
import club57Flyer from "@/assets/club-tickets/club-57.webp";
import club57Hip from "@/assets/club-tickets/club-57-jukebox.webp";
import boyBarTicket from "@/assets/club-heads/boy-bar-ticket.webp";
import boyBarCard from "@/assets/club-tickets/boy-bar-jukebox.webp";
import maxsTicket from "@/assets/club-heads/max-s-kansas-city-ticket.webp";
import maxsBg from "@/assets/club-heads/max-s-kansas-city-bg.webp";
import maxsBgPhone from "@/assets/club-heads/max-s-kansas-city-bg-phone.webp";
import maxsFlyer from "@/assets/club-tickets/max-s-kansas-city.webp";
import worldNoEntiendes from "@/assets/club-heads/world-no-entiendes.webp";
import worldOhJackie from "@/assets/club-heads/world-oh-jackie-oh.webp";
// Batch 3 (Lisa, 4 Dec 2026: the next 10 headers).
import sfTicket from "@/assets/club-heads/sound-factory-ticket.webp";
import sfBg from "@/assets/club-heads/sound-factory-bg.webp";
import sfBgPhone from "@/assets/club-heads/sound-factory-bg-phone.webp";
import sfHaring from "@/assets/club-tickets/sound-factory.webp";
import sfPride from "@/assets/club-heads/sound-factory-pride-1994.webp";
import pgTicket from "@/assets/club-heads/paradise-garage-ticket.webp";
import pgStub from "@/assets/club-tickets/paradise-garage.webp";
import pgLevan from "@/assets/club-heads/paradise-garage-levan-1986.webp";
import roxyTicket from "@/assets/club-heads/roxy-ticket.webp";
import roxyKnockout from "@/assets/club-heads/roxy-knockout-1983.webp";
import roxySaturdays from "@/assets/club-heads/roxy-saturdays.webp";
import xenonTicket from "@/assets/club-heads/xenon-ticket.webp";
import xenonPunk from "@/assets/club-tickets/xenon.webp";
import xenonFiorucci from "@/assets/club-heads/xenon-fiorucci-1982.webp";
import usaTicket from "@/assets/club-heads/club-usa-ticket.webp";
import jackieTicket from "@/assets/club-heads/jackie-60-ticket.webp";
import jackiePoetry from "@/assets/club-heads/jackie-60-poetry-burlesque.webp";
import squeezeTicket from "@/assets/club-heads/squeezebox-ticket.webp";
import cbgbTicket from "@/assets/club-heads/cbgb-ticket.webp";
import cbgbBg from "@/assets/club-heads/cbgb-bg.webp";
import cbgbBgPhone from "@/assets/club-heads/cbgb-bg-phone.webp";
import cbgbBlondie from "@/assets/club-tickets/cbgb.webp";
import cbgbErasers from "@/assets/club-heads/cbgb-erasers-1977.webp";
import pepTicket from "@/assets/club-heads/peppermint-lounge-ticket.webp";
import pepRaybeats from "@/assets/club-heads/peppermint-lounge-raybeats-1981.webp";
import hurrahTicket from "@/assets/club-heads/hurrah-ticket.webp";
// Elyssa Maxx Goodman's clubs (Lisa, 13 Dec 2026: "Club pages"): the speakeasy look, free pictures from Wikimedia Commons.
import clamTicket from "@/assets/club-heads/harry-hansberry-s-clam-house-ticket.webp";
import paresisTicket from "@/assets/club-heads/paresis-hall-ticket.webp";
import slideTicket from "@/assets/club-heads/slide-ticket.webp";
import c181Ticket from "@/assets/club-heads/club-181-ticket.webp";
import cottonTicket from "@/assets/club-heads/cotton-club-ticket.webp";
import websterTicket from "@/assets/club-heads/webster-hall-ticket.webp";
import c82Ticket from "@/assets/club-heads/club-82-ticket.webp";
// La Palace de Beauté (Lisa, 13 Dec 2026: "turn it into a real club page"): its own look, the building as the ticket.
import palaceTicket from "@/assets/club-heads/la-palace-de-beaute-ticket.webp";

export type ClubHeadQuote = {
  who: string;
  episode: string;
  code: string;
  time: string;
  quote: string;
  on: string;
};
export type ClubHeadPic = { src: string; alt: string; w: number; h: number };
export type ClubHead = {
  /** Which look: each club has its own (src/components/club-head.tsx + club-head.css). */
  look:
    | "studio-54"
    | "mudd-club"
    | "area"
    | "limelight"
    | "tunnel"
    | "danceteria"
    | "pyramid-club"
    | "palladium"
    | "club-57"
    | "boy-bar"
    | "max-s-kansas-city"
    | "world"
    | "sound-factory"
    | "paradise-garage"
    | "roxy"
    | "xenon"
    | "club-usa"
    | "jackie-60"
    | "squeezebox"
    // EVENT BASELINE (Lisa, 12 Dec 2026: "Squeezebox look for all 42"): every party held at a club wears the Squeezebox
    // header in the AFTERPARTY pink - one look for all events (src/data/party-events.ts EVENT_HEADS).
    | "event"
    | "cbgb"
    | "peppermint-lounge"
    | "hurrah"
    // Elyssa Maxx Goodman's clubs (13 Dec 2026): one look for the early drag and queer venues, 1890s-1950s.
    | "speakeasy"
    // La Palace de Beauté (13 Dec 2026): a beauty parlour in black, rose and gold.
    | "palace-de-beaute";
  /** Real photo behind the header (desktop and phone), when the look has one. */
  bg?: { photo: string; phone: string };
  /** The polaroid: a real square photo; the name and its line are written in the white frame. An event with no picture
   *  yet has src "" and shows a typed pink flyer instead (club-head.tsx). */
  polaroid: ClubHeadPic & { line: string };
  /** The club's own name sign (Studio 54's admission pass, Danceteria's drink ticket) in place of the name in words. */
  titlePic?: ClubHeadPic;
  /** The club's own graphics pinned round the ticket (flyers, cards, invitations). */
  pieces: ClubHeadPic[];
  /** Up to two sentences of the club story shown in the header (the rest stays in the story box). */
  intro: string[];
  /** One guest quote; a small event without a quote of its own leaves it out. */
  quote?: ClubHeadQuote;
  /** Heading over the guest polaroids, and the address stamp line. */
  crowdHeading: string;
  stamp?: string;
  credit: string;
};

export const CLUB_HEADS: Record<string, ClubHead> = {
  // Studio 54 (Lisa, 4 Dec 2026: "studio 54 yes new", polaroid "p3"): the door at night - the admission pass as the name sign,
  // the room and its mirror ball as the polaroid, the marquee at night behind, the guests "on the list" (velvet rope drawing removed, Lisa 5 Dec 2026: "take those ropes away").
  "studio-54": {
    look: "studio-54",
    bg: { photo: s54Bg, phone: s54BgPhone },
    polaroid: {
      src: s54Room,
      alt: "Inside Studio 54: the stage, the theatre ceiling and the mirror ball",
      w: 720,
      h: 720,
      line: "The room and its mirror ball",
    },
    titlePic: {
      src: s54Pass,
      alt: "Studio 54 admission pass: the silver and gold Studio 54 logo on a black card",
      w: 700,
      h: 449,
    },
    pieces: [],
    intro: [
      // Search pages, 26 Dec 2026: the two-line answer first ("54 studio new york", "what year did studio 54 close").
      "Studio 54 was a disco at 254 West 54th Street in New York, opened by Steve Rubell and Ian Schrager on 26 April 1977. It closed in early 1980, after they went to prison for tax evasion and it lost its liquor licence, reopened under Mark Fleischman in September 1981 and closed again in April 1986; today the room is a Broadway theatre.",
      "The velvet rope, the man in the moon with his spoon, a bridge that moved out over the dance floor: getting in was the story, and the guests tried every trick, from homemade outfits to ducking behind other people's limousines.",
    ],
    quote: {
      who: "Martha Wash",
      episode: "s03e02",
      code: "S3 E2",
      time: "00:10:08",
      quote: "I remember being afraid to perform on that bridge because the bridge moved.",
      on: "on the bridge over the dance floor",
    },
    crowdHeading: "On the list tonight",
    credit:
      "Photos: the marquee at night, Alan Light, 2014 (CC BY 2.0); the room, Epicgenius, 2026 (CC BY-SA 4.0), both via Wikimedia Commons. Admission pass - Gallery 98.",
  },
  // Mudd Club (Lisa, 4 Dec 2026: "mudd club new yes"): a photocopy wall on White Street - the corner of 77 White Street as
  // the polaroid, the club's own flyers pasted round it.
  "mudd-club": {
    look: "mudd-club",
    polaroid: {
      src: muddCorner,
      alt: "77 White Street at Cortlandt Alley, where the Mudd Club was",
      w: 720,
      h: 720,
      line: "77 White Street at Cortlandt Alley, today",
    },
    pieces: [
      {
        src: muddPoster,
        alt: "Did you say the Mudd Club is free!! 227-7777 - Fernando Natalici's street poster, 1979",
        w: 380,
        h: 496,
      },
      {
        src: muddCurators,
        alt: "The Curators present Art at the Mudd, flyer, 1980",
        w: 320,
        h: 411,
      },
      {
        src: muddRealEstate,
        alt: "Real Estate at Mud Club, 77 White St., flyer, 1980",
        w: 400,
        h: 304,
      },
    ],
    intro: [
      "Steve Mass opened it in a Tribeca loft with Diego Cortez and Anya Phillips, and named it after Dr Samuel Mudd, who set John Wilkes Booth's broken leg.",
      "Downtown's answer to Studio 54 - a door, a disco ball and a DJ, but punk: bands, readings, theme nights and Keith Haring's gallery on the fourth floor.",
    ],
    quote: {
      who: "Johnny Dynell",
      episode: "s06e03",
      code: "S6 E3",
      time: "00:28:50",
      quote: "Pretty much New York clubs, the downtown clubs, everyone came out of the Mudd.",
      on: "on where downtown came from",
    },
    crowdHeading: "Who came out of the Mudd",
    stamp: "77 WHITE STREET · TRIBECA · 227-7777",
    credit:
      "Photo: the corner of 77 White Street, Wickkey, 2012, via Wikimedia Commons (CC BY-SA 3.0, our version too). Flyers: Mudd Club, 1979-80 - Gallery 98.",
  },
  // Area: a gallery at night - the corridor of lit vitrines, the club's own invitations shown in them.
  area: {
    look: "area",
    polaroid: {
      src: areaTicket,
      alt: "Area's opening invitation, On the Horizon at Night, 1983: figures walking across a snowfield under the letters A R E A",
      w: 760,
      h: 646,
      line: "The opening invitation, 1983",
    },
    pieces: [
      {
        src: areaBandana,
        alt: "Area Halloween bandana, 1984: a skull and crossbones and the words Area Halloween on black cloth",
        w: 440,
        h: 440,
      },
      {
        src: areaSwampThing,
        alt: "Johnny Dynell and Nick invite you to Malcolm McLaren's Swamp Thing at Area, 31 October 1985",
        w: 800,
        h: 1258,
      },
    ],
    intro: [
      "Eric and Christopher Goode, Shawn Hausman, Darius Azari and Zwi Wasserstein opened it in an old American Express stable in Tribeca.",
      "Every six weeks the whole club changed theme - Art, Suburbia, Confinement, Natural History, Night - with live people posed in the vitrines along the entrance corridor.",
    ],
    quote: {
      who: "Michael Schmidt",
      episode: "s02e06",
      code: "S2 E6",
      time: "00:09:13",
      quote:
        "Area was a club that had all of these windows, like a store window lining the halls. Each one was a different scenario.",
      on: "on the windows along the hall",
    },
    crowdHeading: "Who came to see the windows",
    stamp: "157 HUDSON STREET · TRIBECA · 226-8423",
    credit:
      "Pictures: Area's opening invitation, On the Horizon at Night, 1983, the Halloween bandana, 1984, and Malcolm McLaren's Swamp Thing invitation, 1985 - Gallery 98.",
  },
  // Limelight: the church - the old Church of the Holy Communion behind, the church as the ticket, stained glass colours.
  limelight: {
    look: "limelight",
    bg: { photo: limelightBg, phone: limelightBgPhone },
    polaroid: {
      src: limelightTicket,
      alt: "The Limelight: the old Church of the Holy Communion at Sixth Avenue and 20th Street",
      w: 760,
      h: 646,
      line: "The church at Sixth Avenue and 20th Street",
    },
    pieces: [
      {
        src: limelightPoster,
        alt: "David LaChapelle poster for the Limelight, 1985: a blurred figure in red and blue",
        w: 611,
        h: 900,
      },
    ],
    intro: [
      "Peter Gatien opened his New York Limelight in the deconsecrated Church of the Holy Communion, with staircases climbing from the nave to lounges, chapels and VIP rooms.",
      "It had a different crowd every night - Rock and Roll Church, industrial, gay nights, fashion shows - and on Wednesdays Disco 2000, the Club Kids' wildest party.",
    ],
    quote: {
      who: "Peter Gatien",
      episode: "s01e04",
      code: "S1 E4",
      time: "00:30:55",
      quote:
        "We developed a night like Rock and Roll Church that lasted literally nine, ten years. To those people, Disco 2000 didn't exist.",
      on: "on the church's many crowds",
    },
    crowdHeading: "Who went to church",
    stamp: "SIXTH AVENUE AT 20TH STREET",
    credit:
      "Photos: the church, Beyond My Ken, 2010 (ticket, CC BY-SA 4.0, our version too) and Gryffindor, 2007 (behind, public domain), via Wikimedia Commons. David LaChapelle poster, 1985 - Gallery 98.",
  },
  // Tunnel: the freight warehouse by the Hudson - the long lobby behind, steel and hazard stripes, the railroad tracks.
  tunnel: {
    look: "tunnel",
    bg: { photo: tunnelBg, phone: tunnelBgPhone },
    polaroid: {
      src: tunnelTicket,
      alt: "The Terminal Stores warehouse on Eleventh Avenue: brick walls painted with Free, Bonded, Cold Storage and the arched entrance",
      w: 760,
      h: 646,
      line: "The Terminal Stores warehouse, Eleventh Avenue",
    },
    pieces: [
      {
        src: tunnelCard,
        alt: "The world premiere of Ultra Violet's The Last Supper, Chandelier Room, Tunnel, 22 September 1988",
        w: 800,
        h: 1130,
      },
    ],
    intro: [
      "A long, narrow club in an old freight warehouse by the Hudson, named for its main room - railroad tracks still ran through a sunken part of the dance floor.",
      "Rudolf Piper ran it in the early years, and in its basement the Club Kids were born; Peter Gatien took it over in 1992, with hip-hop on Sundays and house on the weekend.",
    ],
    quote: {
      who: "Peter Gatien",
      episode: "s01e04",
      code: "S1 E4",
      time: "00:53:20",
      quote:
        "If you got to be on stage at Tunnel Sunday nights, you had bragging rights. You were big dog in the neighborhood.",
      on: "on Sunday nights",
    },
    crowdHeading: "Who came down the tracks",
    stamp: "220 TWELFTH AVENUE AT 27TH STREET",
    credit:
      "Photos: the Terminal Stores, Beyond My Ken, 2011 (ticket) and its lobby, Jim.henderson, 2020 (behind), both CC BY-SA 4.0 via Wikimedia Commons (our versions too). Ultra Violet's The Last Supper card, 1988 - Gallery 98.",
  },
  // Danceteria: new wave on four floors - the green drink ticket as the name sign, a band on its stage as the ticket.
  danceteria: {
    look: "danceteria",
    polaroid: {
      src: dancePhoto,
      alt: "The band Certain General on stage at Danceteria in blue light, 1983",
      w: 350,
      h: 298,
      line: "Certain General on stage, 1983",
    },
    titlePic: {
      src: danceDrinkTicket,
      alt: "Danceteria drink ticket: the green Danceteria logo, 30 W 21st St",
      w: 800,
      h: 310,
    },
    pieces: [
      {
        src: danceOpening,
        alt: "Jim Fouratt and Rudolf invite you to the opening of Danceteria, 252 West 37th Street, May 1980: We serve the best music",
        w: 480,
        h: 320,
      },
    ],
    intro: [
      "Rudolf Piper and Jim Fouratt opened it as an after-hours club on West 37th Street; after a liquor raid it came back on four floors of a 21st Street loft building.",
      "A dance floor, a video lounge, the Congo Bill room and a bar on the roof - Madonna sang her first song on its stage, and Keith Haring cleared the tables.",
    ],
    quote: {
      who: "Rudolf Piper",
      episode: "s01e07",
      code: "S1 E7",
      time: "00:53:39",
      quote:
        "We passed in front of a cafeteria and somebody said, Oh, I don't want a cafeteria, I want a dancing area. And I said, This is the name, this is the name.",
      on: "on the name",
    },
    crowdHeading: "Who went up all four floors",
    stamp: "30 WEST 21ST STREET · FLATIRON",
    credit:
      "Photo: Certain General at Danceteria, Parker Dulany, 1983, via Wikimedia Commons (attribution). Drink ticket and Jim Fouratt and Rudolf's opening invitation, 1980 - Gallery 98.",
  },
  // Pyramid Club: the door on Avenue A as the ticket, a band on its stage in 1989 behind (Lisa 10 Dec 2026) - pink and black, the triangle over the door.
  "pyramid-club": {
    look: "pyramid-club",
    bg: { photo: pyramidBg, phone: pyramidBgPhone },
    polaroid: {
      src: pyramidTicket,
      alt: "The Pyramid Club's door at 101 Avenue A, with its yellow pyramid sign",
      w: 760,
      h: 646,
      line: "The door at 101 Avenue A",
    },
    pieces: [
      {
        src: pyramidCard,
        alt: "Born to Be a Wild Night card for Wendy Wild's benefit at the Pyramid, 1995, with a list of performers",
        w: 600,
        h: 800,
      },
    ],
    intro: [
      "A small bar on Avenue A with a pyramid over the door that became the home of East Village drag - not pageant drag but punk, witty, pop-culture drag.",
      "RuPaul played his first New York show there, Lady Bunny started Wigstock from it, and you had to make an effort to get there - which was the point.",
    ],
    quote: {
      who: "Linda Simpson",
      episode: "s02e09",
      code: "S2 E9",
      time: "00:16:51",
      quote:
        "It seemed very insider-y. You either got the humor or you didn't. And first of all, you had to make an effort to get there, because it was way the hell over on Avenue A.",
      on: "on getting there",
    },
    crowdHeading: "Who made the trip to Avenue A",
    stamp: "101 AVENUE A · EAST VILLAGE",
    credit:
      "Photos: the Pyramid's door, Americasroof, 2009 (ticket, CC BY 3.0) and Swamp Zombies on the Pyramid stage, Maicocpa, June 1989 (behind, CC0), via Wikimedia Commons. Born to Be a Wild Night card, 1995 - Gallery 98.",
  },
  // Palladium: the movie palace on 14th Street - the marquee behind, Keith Haring painting the backdrop as the ticket.
  palladium: {
    look: "palladium",
    bg: { photo: palladiumBg, phone: palladiumBgPhone },
    polaroid: {
      src: palladiumTicket,
      alt: "Keith Haring kneeling on the Palladium backdrop he is painting, May 1985",
      w: 760,
      h: 646,
      line: "Keith Haring paints the backdrop, May 1985",
    },
    pieces: [
      {
        src: palladiumPinup,
        alt: "Pinup Girl! Dianne Brill poster for the Palladium",
        w: 682,
        h: 1050,
      },
      {
        src: palladiumClemente,
        alt: "Francesco Clemente in front of his fresco at the Palladium, May 1985",
        w: 420,
        h: 560,
      },
    ],
    intro: [
      "After prison and Studio 54, Steve Rubell and Ian Schrager took over a 1927 movie palace on 14th Street and had Arata Isozaki build a club inside it.",
      "Keith Haring painted the backdrop, Basquiat and Francesco Clemente made art for the Mike Todd Room - and for the teenagers who got in, it was Babylon.",
    ],
    quote: {
      who: "Lincoln Palsgrove IV",
      episode: "s06e06",
      code: "S6 E6",
      time: "00:09:57",
      quote:
        "I can remember the Mike Todd Room like it was yesterday because it was just like Babylon, seeing all of the people in this huge space.",
      on: "on the Mike Todd Room",
    },
    crowdHeading: "Who got past the door",
    stamp: "126 EAST 14TH STREET",
    credit:
      "Photos: Bernard Gotfryd, Keith Haring painting the backdrop (ticket) and Francesco Clemente with his fresco, May 1985, Library of Congress; Louise Egan, the Palladium in 1987 (behind) - all via Wikimedia Commons, public domain. Dianne Brill Pinup Girl poster - Gallery 98.",
  },
  // Club 57: the basement under the church on St. Mark's Place - monster movie nights, flyers on a church-hall floor.
  "club-57": {
    look: "club-57",
    polaroid: {
      src: club57Ticket,
      alt: "57 St. Mark's Place, the church building with Club 57 in its basement, 2009",
      w: 760,
      h: 646,
      line: "57 St. Mark's Place - the club was in the basement",
    },
    pieces: [
      {
        src: club57Flyer,
        alt: "Original Club 57 flyer: a smiling 1950s woman and a can labelled Club 57, net wt. 12 oz.",
        w: 800,
        h: 479,
      },
      {
        src: club57Hip,
        alt: "John Savas, Got to Be Hip flyer, disco performance dance party at 57 Club, 1979",
        w: 800,
        h: 1050,
      },
    ],
    intro: [
      "Stanley Strychacki opened it in the basement of the Holy Cross Polish National Church, and Ann Magnuson ran it.",
      "The School of Visual Arts kids made it their playground - Keith Haring, Kenny Scharf and John Sex, monster movies on Tuesdays, Lady Wrestling and Putt-Putt Reggae, all done on five cents.",
    ],
    quote: {
      who: "Ann Magnuson",
      episode: "s04e10",
      code: "S4 E10",
      time: "00:37:29",
      quote:
        "It was all done on five cents, basically. And I just liked that. I like things that are not money driven and that require ingenuity.",
      on: "on running Club 57",
    },
    crowdHeading: "Who was in the basement",
    stamp: "57 ST. MARK'S PLACE · DOWNSTAIRS",
    credit:
      "Photo: 57 St. Mark's Place, Americasroof, 2009, via Wikimedia Commons (CC BY 3.0). Club 57 flyer - 1stDibs; John Savas, Got to Be Hip flyer, 1979 - Gallery 98.",
  },
  // Boy Bar: the little upstairs stage - Jillian Jonas's photo of the cast as the ticket, curtains and a spotlight.
  "boy-bar": {
    look: "boy-bar",
    polaroid: {
      src: boyBarTicket,
      alt: "The cast of Forever in Blue Jeans with Varla Jean Merman on the Boy Bar stage, 11 November 1994, photo by Jillian Jonas",
      w: 760,
      h: 646,
      line: "Forever in Blue Jeans, 11 Nov 1994",
    },
    pieces: [
      {
        src: boyBarCard,
        alt: "Georges Piette, boybar opening card (detail), 1984",
        w: 800,
        h: 224,
      },
    ],
    intro: [
      "A gay bar on St. Marks Place whose little upstairs stage became a school for drag supermodels.",
      "Matthew Kasten made the Boy Bar Beauties into a polished ensemble with house rules - no wonky shoes, no wonky hair - and on Thursdays the East Village came to watch.",
    ],
    quote: {
      who: "Connie Fleming",
      episode: "s02e05",
      code: "S2 E5",
      time: "00:17:00",
      quote:
        "I think shoes had to match the outfit or go with the outfit or have an element of the outfit. No wonky hair.",
      on: "on the house rules",
    },
    crowdHeading: "Who took the stage",
    stamp: "15 ST. MARKS PLACE · UPSTAIRS",
    credit:
      "Photo: Jillian Jonas, Forever in Blue Jeans show, Boy Bar, 11 Nov 1994 · used with permission of Jillian Jonas and Village Preservation. Georges Piette, boybar opening card (detail), 1984 - Gallery 98.",
  },
  // Max's Kansas City: the back room under Dan Flavin's red light - the building behind, Rubbo's photo inside Max's as the ticket.
  "max-s-kansas-city": {
    look: "max-s-kansas-city",
    bg: { photo: maxsBg, phone: maxsBgPhone },
    polaroid: {
      src: maxsTicket,
      alt: "Inside Max's Kansas City, 1971: Don Rubbo's sculpture on the wall above the tables",
      w: 337,
      h: 287,
      line: "Inside Max's, 1971",
    },
    pieces: [
      {
        src: maxsFlyer,
        alt: "Theoretical Girls at Max's, Wed. Jan. 31, midnite - flyer, 1979",
        w: 800,
        h: 301,
      },
    ],
    intro: [
      "Mickey Ruskin opened it near Union Square as a steakhouse for artists, who paid their tabs with art.",
      "Andy Warhol's crowd took over the back room under Dan Flavin's red light, and upstairs became a stage for the Velvet Underground, Iggy and the New York Dolls.",
    ],
    quote: {
      who: "Cherry Vanilla",
      episode: "s03e05",
      code: "S3 E5",
      time: "00:33:56",
      quote:
        "Once you got in, you wanted to go there like every night... It was the kind of place you could go alone. Even as a woman you felt fine stopping in by yourself.",
      on: "on Max's",
    },
    crowdHeading: "Who sat in the back room",
    stamp: "213 PARK AVENUE SOUTH",
    credit:
      "Photos: Don Rubbo with his sculpture at Max's, 1971 (ticket, Rubbo, CC BY-SA 3.0, our version too) and 213 Park Avenue South, Eden, Janine and Jim, 2008 (behind, CC BY 2.0), via Wikimedia Commons. Theoretical Girls flyer, 1979 - Gallery 98.",
  },
  // The World: the old catering hall on East 2nd Street - the Crystal Room's chandeliers in the colours.
  // Ticket = Haoui Montaug's No Entiendes flyer (19 Dec 2026: the Commons "inside the World" photo was taken down - topless
  // dancer, and Wikipedia ties it to Stephan Lupino, so its public-domain claim is doubtful). No free photo of the club is known.
  world: {
    look: "world",
    polaroid: {
      src: worldNoEntiendes,
      alt: "Haoui Montaug's No Entiendes sixth anniversary flyer, the World, 254 East 2nd Street",
      w: 480,
      h: 358,
      line: "No Entiendes at the World",
    },
    pieces: [
      {
        src: worldOhJackie,
        alt: "Oh Jackie Oh! at the World: Jackie Curtis and Taylor Mead, black and white photo card",
        w: 440,
        h: 315,
      },
    ],
    intro: [
      "An old catering hall and theatre on East 2nd Street, out by Avenue C, with a chandeliered ballroom - the Crystal Room - and a balcony.",
      "It opened and closed as it liked and drew everyone: artists, Prince and Madonna, the voguing houses and the first Club Kids, with Frankie Knuckles and David Morales playing house.",
    ],
    quote: {
      who: "Lincoln Palsgrove IV",
      episode: "s06e06",
      code: "S6 E6",
      time: "00:56:18",
      quote:
        "I remember meeting Frankie Knuckles, because he DJed at the World in the early days when it opened. And I thought, my God, this house music is just going to be everything.",
      on: "on house music at the World",
    },
    crowdHeading: "Who danced in the Crystal Room",
    stamp: "254 EAST 2ND STREET · EAST VILLAGE",
    credit:
      "Haoui Montaug's No Entiendes flyer and the Oh Jackie Oh! card - Gallery 98.",
  },
  // Batch 3 (Lisa, 4 Dec 2026: "1. And 2. Yes" - the next 10 headers): real photos or the club's own cards only.
  // Sound Factory: the room at 530 West 27th Street (the same room in its Twilo years), the booth behind.
  "sound-factory": {
    look: "sound-factory",
    bg: { photo: sfBg, phone: sfBgPhone },
    polaroid: {
      src: sfTicket,
      alt: "The dance floor at 530 West 27th Street under neon rings and the mirror ball, the Sound Factory room in its Twilo years",
      w: 564,
      h: 480,
      line: "The room at 530 West 27th Street",
    },
    pieces: [
      {
        src: sfHaring,
        alt: "Keith Haring's dancing skeletons: Keith Haring and Sound Factory invite you to a costume party on Halloween, 1988",
        w: 800,
        h: 594,
      },
      {
        src: sfPride,
        alt: "Celebrating Life, Gay Pride Weekend at Sound Factory poster, two men in pink, photo by Hans Fahrmeyer, 1994",
        w: 440,
        h: 655,
      },
    ],
    intro: [
      "An after-hours house club in a Chelsea warehouse, opened by Christina Visca and Junior Vasquez: members only, no alcohol, midnight to noon.",
      "Junior played songs that lasted forever under one mirror ball and four stacks of speakers, and the ballroom houses - the Xtravaganzas first - walked its runway in the morning.",
    ],
    quote: {
      who: "Kevin Aviance",
      episode: "s03e03",
      code: "S3 E3",
      time: "00:17:16",
      quote:
        "Sound Factory had the most incredible music... The songs would last forever and ever, and people would lose their mind.",
      on: "on Junior's music",
    },
    crowdHeading: "Who danced till noon",
    stamp: "530 WEST 27TH STREET · CHELSEA",
    credit:
      "Photos: the room in its Twilo years, Leest3, c. 2000, via Wikimedia Commons, public domain. Keith Haring + Sound Factory Halloween card, 1988, and the Gay Pride Weekend poster, 1994 - Gallery 98.",
  },
  // Paradise Garage: the old parking garage on King Street - the building as the ticket, the car stub invitation beside it.
  "paradise-garage": {
    look: "paradise-garage",
    polaroid: {
      src: pgTicket,
      alt: "84 King Street, the brick garage building where the Paradise Garage was, 2006",
      w: 432,
      h: 367,
      line: "84 King Street, the garage",
    },
    pieces: [
      {
        src: pgStub,
        alt: "Paradise Garage car stub and claim check, 84 King Street: Vito and Roman present the Charivari Christmas Party, 12 December 1984",
        w: 560,
        h: 1418,
      },
      {
        src: pgLevan,
        alt: "Keith Haring's drawing of Larry Levan on a dark blue card: Larry Levan's birthday invitation, 1986",
        w: 480,
        h: 319,
      },
    ],
    intro: [
      "Michael Brody built it in an old parking garage in SoHo around a sound system by Richard Long, and Larry Levan played there every weekend for ten years.",
      "Members only, mostly Black and Latino and gay, no alcohol, dancing till noon - and on summer nights the garage door stood open.",
    ],
    quote: {
      who: "William Norwich",
      episode: "s06e08",
      code: "S6 E8",
      time: "00:03:11",
      quote:
        "It was exquisite. In the summer, particularly, you'd open the garage door. I'd never seen anything like it in my life.",
      on: "on the Paradise Garage",
    },
    crowdHeading: "Who went to the Garage",
    stamp: "84 KING STREET · SOHO",
    credit:
      "Photo: 84 King Street, Dpinnyc, 2006, via Wikimedia Commons, public domain. Car stub invite, 1984, and Larry Levan birthday invitation, 1986 - Gallery 98.",
  },
  // Roxy: the roller rink by the West Side Highway - the building as the ticket, the rink's own cards.
  roxy: {
    look: "roxy",
    polaroid: {
      src: roxyTicket,
      alt: "The Roxy at 515 West 18th Street: a low brick building with a black canopy over the door and ROXY on the wall",
      w: 760,
      h: 646,
      line: "515 West 18th Street",
    },
    pieces: [
      {
        src: roxyKnockout,
        alt: "Roxy presents Knockout Night, 15 rounds of fun - it's dancing, it's skating - invitation card with red boxing gloves, 1983",
        w: 520,
        h: 344,
      },
      {
        src: roxySaturdays,
        alt: "John Blair presents Saturdays at Roxy membership card, 1990s",
        w: 480,
        h: 285,
      },
    ],
    intro: [
      "A roller disco by the West Side Highway that turned into a club: in 1982 Kool Lady Blue brought hip-hop downtown on Fridays with Afrika Bambaataa and the Rock Steady Crew.",
      "In the early 90s Saturdays belonged first to the club kids' Locomotion, then to John Blair's muscle boys, with Lincoln Palsgrove IV on the door.",
    ],
    quote: {
      who: "Lincoln Palsgrove IV",
      episode: "s06e06",
      code: "S6 E6",
      time: "00:42:45",
      quote:
        "I can remember vividly having to go down into a massive crowd and pull in Linda Evangelista... To have 400 people out front waiting to get in at midnight was no big deal.",
      on: "on the Roxy door",
    },
    crowdHeading: "Who rolled in",
    stamp: "515 WEST 18TH STREET · 10TH AVENUE",
    credit:
      "Photo: the Roxy, Aloughman, via Wikimedia Commons, public domain. Knockout Night invitation, 1983, and Saturdays at Roxy membership card, 1990s - Gallery 98.",
  },
  // Xenon: silver walls and the giant X of light - the membership card as the ticket.
  xenon: {
    look: "xenon",
    polaroid: {
      src: xenonTicket,
      alt: "Xenon membership card: the name in silver outline letters on green",
      w: 582,
      h: 495,
      line: "The membership card",
    },
    pieces: [
      {
        src: xenonPunk,
        alt: "Hand-lettered poster: Tad Shaffer invites you to Everybody Hates Punk!! at Xenon, 124 W 43rd, costume a must, 1978",
        w: 800,
        h: 1130,
      },
      {
        src: xenonFiorucci,
        alt: "Fiorucci, Natural Feeling in Summer, folded card for Xenon by Philip Monaghan, 1982: little faces on yellow",
        w: 420,
        h: 651,
      },
    ],
    intro: [
      "Howard Stein and Peppo Vanini opened it in the old Henry Miller's Theatre - xenon is element 54, a wink at Studio 54.",
      "The fashion crowd's disco: silver walls, rays of light from a giant X over the dance floor, dancers in swimsuits, and FIT students in free on Thursdays.",
    ],
    quote: {
      who: "Christina Visca",
      episode: "s06e02",
      code: "S6 E2",
      time: "00:10:33",
      quote:
        "On Thursday nights, they would let FIT students in for free, which was a genius idea. We were fashioned out, we got in for free, so when the regular patrons came in, it was filled with good-looking people.",
      on: "on Thursdays at Xenon",
    },
    crowdHeading: "Who got in for free",
    stamp: "124 WEST 43RD STREET · TIMES SQUARE",
    credit:
      "Pictures: Xenon membership card, Everybody Hates Punk poster, 1978, and Fiorucci's Natural Feeling card, 1982 - Gallery 98.",
  },
  // Club USA: Times Square neon - the Gender Bender card as the ticket.
  "club-usa": {
    look: "club-usa",
    polaroid: {
      src: usaTicket,
      alt: "Ann Bennett and Roz Winter present Gender Bender, an audio-visual experience in the men's and women's bathroom at USA, 218 W 47th St, 1993",
      w: 760,
      h: 646,
      line: "Gender Bender, in the bathrooms, 1993",
    },
    pieces: [],
    intro: [
      "Peter Gatien's Times Square megaclub in an old theatre: Eric Goode and Serge Becker built it, with a giant slide, a room by Thierry Mugler, one by Jean Paul Gaultier and furniture by H.R. Giger.",
      "Fenton Bailey calls it the Club Kids' greatest creation - and there was a bar in the bathrooms.",
    ],
    quote: {
      who: "Eric Goode",
      episode: "s03e06",
      code: "S3 E6",
      time: "00:37:10",
      quote:
        "We built USA. I put a bar in a bathroom for the first time ever - a bar in the men's and women's bathroom. We had a lot of fun with Peter Gatien's dollars.",
      on: "on building Club USA",
    },
    crowdHeading: "Who slid down",
    stamp: "218 WEST 47TH STREET · TIMES SQUARE",
    credit:
      "Picture: Ann Bennett and Roz Winter's Gender Bender card, Club USA, 1993 - Gallery 98.",
  },
  // Jackie 60: Tuesdays in the Meatpacking District - the Jackie 60 family photo card as the ticket.
  "jackie-60": {
    look: "jackie-60",
    polaroid: {
      src: jackieTicket,
      alt: "Jackie 60 card, 2000: a black and white group photo of the Jackie 60 crowd in costume",
      w: 615,
      h: 523,
      line: "The Jackie 60 family",
    },
    pieces: [
      {
        src: jackiePoetry,
        alt: "All-Star Poetry Burlesque flyer, Jackie 60, 432 West 14th Street: John Giorno, Richard Hell, Chi Chi Valenti and more",
        w: 520,
        h: 471,
      },
    ],
    intro: [
      "Chi Chi Valenti and Johnny Dynell's Tuesday night, made with Kitty Boots and Richard Move: a few tables at Nell's, then a room at 14th and Washington they later bought and called Mother.",
      "A new theme every week on a thirty-dollar budget, for dominant women, poets, gay men, lesbians, fetish-dressers and everyone who loved them.",
    ],
    quote: {
      who: "Chi Chi Valenti",
      episode: "s06e03",
      code: "S6 E3",
      time: "00:50:15",
      quote:
        "Some of these nights we would put together for, say, $30, really. When it began, it was just a few tables at Nell's on a Tuesday night when absolutely no one was there.",
      on: "on how Jackie 60 began",
    },
    crowdHeading: "Who came on Tuesdays",
    stamp: "432 WEST 14TH STREET · MEATPACKING",
    credit:
      "Pictures: Jackie 60 card, 2000, and the All-Star Poetry Burlesque flyer, Jackie 60 - Gallery 98.",
  },
  // Disco 2000: Michael Alig's Wednesday at the Limelight - an event, so the event look (Lisa, 12 Dec 2026). No free picture
  // of the party exists that the Limelight page doesn't already show (Lisa, 12 Dec 2026: "don't use pictures which are already
  // on limelight" - the church photo is the Limelight's ticket), so its ticket is the typed pink flyer (src ""), until a real
  // one is cleared (Project X ads, the first invitation: Ernie Glam).
  "disco-2000": {
    look: "event",
    polaroid: { src: "", alt: "", w: 760, h: 646, line: "Wednesdays at the Limelight" },
    pieces: [],
    intro: [
      "Michael Alig's Wednesday night at Peter Gatien's Limelight, the Club Kids' party in the old church on Sixth Avenue.",
      "Clara the Carefree Chicken came out of her egg on opening night; DJ Keoki was the resident, and behind the effortless look were fourteen-hour days.",
    ],
    quote: {
      who: "Ernie Glam",
      episode: "s01e05",
      code: "S1 E5",
      time: "00:17:45",
      quote:
        "People think that we were just partying all the time, but in the early years of Disco 2000, when we arrived at the Limelight, from the summer of 1990 to 1992, we were literally working 14-hour days.",
      on: "on making Wednesdays happen",
    },
    crowdHeading: "Who came on Wednesdays",
    stamp: "WEDNESDAYS · LIMELIGHT · SIXTH AVENUE AT 20TH",
    credit: "",
  },
  // Squeezebox: drag queens with a live punk band at Don Hill's - the Don Hill's stage as the ticket.
  squeezebox: {
    look: "squeezebox",
    polaroid: {
      src: squeezeTicket,
      alt: "The stage at Don Hill's, 511 Greenwich Street, under red and yellow lights: a singer with the crowd's hands reaching up, 2010",
      w: 760,
      h: 646,
      line: "The Don Hill's stage, 2010",
    },
    pieces: [],
    intro: [
      "A Friday night at Don Hill's rock club on the edge of SoHo, started in April 1994 by Michael Schmidt, Miss Guy, Mistress Formika and Pat Briggs.",
      "Drag queens sang live with a punk band, go-go dancers of every kind, gay and straight together - and nobody could get a cab there.",
    ],
    quote: {
      who: "Michael Schmidt",
      episode: "s02e06",
      code: "S2 E6",
      time: "00:57:20",
      quote:
        "John Waters, in his act to this day, still says Squeezebox was the greatest club in New York City history. He says that on stage.",
      on: "on Squeezebox's name",
    },
    crowdHeading: "Who sang with the band",
    stamp: "DON HILL'S · 511 GREENWICH STREET",
    credit:
      "Photo: the stage at Don Hill's, kimm613, 2010, via Wikimedia Commons, CC BY-SA 2.0; our version is CC BY-SA 2.0 too.",
  },
  // CBGB: the Bowery rock club - a band on the CBGB stage behind, Metropolis Video filming inside as the ticket.
  cbgb: {
    look: "cbgb",
    bg: { photo: cbgbBg, phone: cbgbBgPhone },
    polaroid: {
      src: cbgbTicket,
      alt: "Pat Ivers of Metropolis Video filming Orchestra Luna on the CBGB stage, 1975",
      w: 760,
      h: 646,
      line: "Inside CBGB, 1975",
    },
    pieces: [
      {
        src: cbgbBlondie,
        alt: "Hand-lettered flyer with a photo of Debbie Harry: Blondie at CBGB's, June 17, 18, 19, 1976",
        w: 800,
        h: 621,
      },
      {
        src: cbgbErasers,
        alt: "The Erasers at CBGB OMFUG, 315 Bowery, flyer, May 1977",
        w: 520,
        h: 391,
      },
    ],
    intro: [
      // Search pages, 25 Dec 2026: the two-line answer first ("what does cbgb stand for", "cbgbs new york").
      "CBGB was a music club at 315 Bowery in New York, open from 10 December 1973 to 15 October 2006; CBGB & OMFUG, the letters on its awning, stand for Country, BlueGrass, Blues and Other Music For Uplifting Gourmandizers.",
      "Hilly Kristal opened it for that music, but within months it was the stage of the first punk wave: Television, the Ramones, Patti Smith, Blondie, Talking Heads.",
    ],
    quote: {
      who: "Tish & Snooky",
      episode: "s05e10",
      code: "S5 E10",
      time: "00:35:04",
      quote:
        "We were hanging out at Max's first... then CBGB. CBGB became the real haunt of almost everyone.",
      on: "on the Bowery",
    },
    crowdHeading: "Who saw the bands",
    stamp: "315 BOWERY · AT BLEECKER",
    credit:
      "Photos: Metropolis Video at CBGB's, MichaelDOwen, 1975 (CC BY-SA 3.0), and Big Stick live at CBGB, Plaudit (CC BY-SA 4.0), via Wikimedia Commons; our versions keep those licences. Blondie flyer, 1976, and the Erasers flyer, 1977 - Gallery 98.",
  },
  // Peppermint Lounge: the Twist - Joey and the Twisters on the Peppermint Lounge stage as the ticket, candy stripes.
  "peppermint-lounge": {
    look: "peppermint-lounge",
    polaroid: {
      src: pepTicket,
      alt: "Joey and the Twisters on the stage under the World Famous Peppermint Lounge sign, c. 1962",
      w: 760,
      h: 646,
      line: "The stage, c. 1962",
    },
    pieces: [
      {
        src: pepRaybeats,
        alt: "The Raybeats at the Peppermint Lounge flyer, Saturday 7 February 1981, mint green with black stripes",
        w: 440,
        h: 570,
      },
    ],
    intro: [
      "A small bar off Times Square where Joey Dee and the Starliters started the Twist in 1961, and Jackie Kennedy, Garbo and Sinatra came to do it.",
      "It came back in November 1980 as a new wave club, with the Go-Go's, the Cramps, the Raybeats and Grandmaster Flash on its stage.",
    ],
    quote: {
      who: "Susan Seidelman",
      episode: "s04e09",
      code: "S4 E9",
      time: "00:18:58",
      quote:
        "In 1980 or 81, for a couple of months, the Peppermint Lounge got groovy. They put a trapeze above the dance floor, so there would be trapeze artists doing their trapeze stuff.",
      on: "on the new wave Peppermint Lounge",
    },
    crowdHeading: "Who did the Twist",
    stamp: "128 WEST 45TH STREET · TIMES SQUARE",
    credit:
      "Photo: Joey and the Twisters at the Peppermint Lounge, M. Azzara, c. 1962, via Wikimedia Commons, public domain. The Raybeats flyer, 1981 - Gallery 98.",
  },
  // Hurrah: the first rock disco, uptown by Lincoln Center - its own entry card as the ticket.
  hurrah: {
    look: "hurrah",
    polaroid: {
      src: hurrahTicket,
      alt: "Hurrah complimentary entry card: the name in red script across a cream halftone photo",
      w: 760,
      h: 646,
      line: "The entry card",
    },
    pieces: [],
    intro: [
      "The first rock disco in New York, uptown by Lincoln Center, opened by Arthur Weinstein months before Studio 54.",
      "Punk, new wave and no wave on the dance floor, the first music videos on monitors round the room a year before MTV, and Ruth Polsky booking the British bands' first American shows.",
    ],
    quote: {
      who: "Michael Musto",
      episode: "s01e02",
      code: "S1 E2",
      time: "00:09:56",
      quote: "We debuted at Hurrah, this uptown nightclub, and we were doing great.",
      on: "on his band's debut",
    },
    crowdHeading: "Who came uptown",
    stamp: "36 WEST 62ND STREET · LINCOLN CENTER",
    credit: "Picture: Hurrah complimentary entry card - Gallery 98.",
  },
  // ELYSSA MAXX GOODMAN'S CLUBS (Lisa, 13 Dec 2026: "Club pages and background pictures in club boxes"): the speakeasy look for
  // the early drag and queer venues of her episode (S4 E11). Facts: NYC LGBT Historic Sites Project, Wikipedia (checked 13 Dec 2026).
  "harry-hansberry-s-clam-house": {
    look: "speakeasy",
    polaroid: { src: clamTicket, alt: "Gladys Bentley in a white tuxedo, tails and top hat, about 1930", w: 760, h: 646, line: "Gladys Bentley, its star" },
    pieces: [],
    intro: [
      "A speakeasy on 133rd Street in Harlem, opened in 1928 and one of the most notorious queer spots of the Prohibition years.",
      "Gladys Bentley played piano there in a white tuxedo and top hat, singing her own risqué words to the popular songs.",
    ],
    quote: {
      who: "James St. James",
      episode: "s04e11",
      code: "S4 E11",
      time: "00:59:15",
      quote: "Harry Hansberry's Clam House was the lesbian bar at the time.",
      on: "on the Clam House",
    },
    crowdHeading: "Who told us about it",
    stamp: "146 WEST 133RD STREET · HARLEM",
    credit: "Photo: Gladys Bentley, about 1930, unknown photographer, public domain (Wikimedia Commons).",
  },
  "paresis-hall": {
    look: "speakeasy",
    polaroid: { src: paresisTicket, alt: "Newspaper drawing of the crowded hall at 392 Bowery, 1894", w: 760, h: 646, line: "The Evening World, 1894" },
    pieces: [],
    intro: [
      "Columbia Hall on the Bowery, nicknamed Paresis Hall, was the 1890s meeting place for men who dressed as women and the men who met them.",
      "Upstairs the Cercle Hermaphroditos, one of the first known trans groups, rented a room to keep its clothes - dressing as a woman in the street was against the law.",
    ],
    quote: {
      who: "James St. James",
      episode: "s04e11",
      code: "S4 E11",
      time: "00:06:00",
      quote: "Paresis Hall, which was named after syphilis.",
      on: "on the name",
    },
    crowdHeading: "Who told us about it",
    stamp: "392 BOWERY · BY COOPER UNION",
    credit: "Drawing: inside Columbia (Paresis) Hall, The Evening World, 9 June 1894 - public domain (Wikimedia Commons).",
  },
  slide: {
    look: "speakeasy",
    polaroid: { src: slideTicket, alt: "157 Bleecker Street in 2009, then the music bar Kenny's Castaways", w: 760, h: 646, line: "157 Bleecker Street, 2009" },
    pieces: [],
    intro: [
      "A Bleecker Street dive that by 1890 the papers called the worst in New York, famous for its 'fairies' - young men dressed as women who met other men there.",
      "Police shut it in 1892. A century later the same house was the music bar Kenny's Castaways.",
    ],
    quote: {
      who: "James St. James",
      episode: "s04e11",
      code: "S4 E11",
      time: "00:05:27",
      quote: "A place called The Slide, which was the wickedest place in New York City.",
      on: "on the Slide",
    },
    crowdHeading: "Who told us about it",
    stamp: "157 BLEECKER STREET · GREENWICH VILLAGE",
    credit: "Photo: Jazz Guy, 2009, CC BY 2.0 (Wikimedia Commons) - 157 Bleecker Street as Kenny's Castaways; our version is CC BY 2.0 too.",
  },
  "club-181": {
    look: "speakeasy",
    polaroid: { src: c181Ticket, alt: "The old Yiddish Art Theatre at 181 Second Avenue in 1985 - Club 181 was downstairs", w: 760, h: 646, line: "181 Second Avenue, 1985" },
    pieces: [],
    intro: [
      "A plush nightclub downstairs in the old Yiddish Art Theatre on Second Avenue, run by Vito Genovese's family from 1945.",
      "Every night a revue of female impersonators with an orchestra, drag kings waiting tables, and an uptown crowd paying for it all - until the state took its liquor licence in 1951.",
    ],
    quote: {
      who: "Elyssa Maxx Goodman",
      episode: "s04e11",
      code: "S4 E11",
      time: "00:29:28",
      quote: "These venues like the Club 82 and the Club 181 before it were run by the Genovese family. And they were making money hand over fist.",
      on: "on who ran it",
    },
    crowdHeading: "Who told us about it",
    stamp: "181 SECOND AVENUE · EAST VILLAGE",
    credit: "Photo: the theatre at 181 Second Avenue, Albert Winn, 1985, public domain (Wikimedia Commons).",
  },
  "club-abbey": {
    look: "speakeasy",
    polaroid: { src: "", alt: "", w: 760, h: 646, line: "No free picture yet" },
    pieces: [],
    intro: [
      "A Times Square club where Jean Malin, the star of the Pansy Craze, headlined from 1930.",
      "A mob shooting there in 1931, and a police raid on a pansy club days later, scared the smart crowd away - the start of drag going underground.",
    ],
    quote: {
      who: "Elyssa Maxx Goodman",
      episode: "s04e11",
      code: "S4 E11",
      time: "00:36:17",
      quote: "The first one at Club Abbey was mob related... No matter what the cause was, it scared people from going to venues like these.",
      on: "on the shooting and the raid",
    },
    crowdHeading: "Who told us about it",
    stamp: "WEST 46TH STREET AT EIGHTH AVENUE",
    credit: "No free picture of Club Abbey has turned up yet.",
  },
  "cotton-club": {
    look: "speakeasy",
    polaroid: { src: cottonTicket, alt: "Advertisement: the Cotton Club Revue of 1934 with Adelaide Hall", w: 760, h: 646, line: "The Cotton Club Revue, 1934" },
    pieces: [],
    intro: [
      "Owney Madden's Harlem nightclub on Lenox Avenue, with Duke Ellington's and then Cab Calloway's orchestras on the stage.",
      "The greatest Black entertainers of the day played to a whites-only audience - and now and then a female impersonator was on the bill.",
    ],
    quote: {
      who: "Elyssa Maxx Goodman",
      episode: "s04e11",
      code: "S4 E11",
      time: "00:53:47",
      quote: "At the Cotton Club, you could have a female impersonator or a drag artist from time to time.",
      on: "on the Cotton Club's bill",
    },
    crowdHeading: "Who told us about it",
    stamp: "142ND STREET AND LENOX AVENUE · HARLEM",
    credit: "Advertisement: Cotton Club Revue of 1934, CC BY-SA 4.0 (Wikimedia Commons); our version is CC BY-SA 4.0 too.",
  },
  "lulu-belle-s": {
    look: "speakeasy",
    polaroid: { src: "", alt: "", w: 760, h: 646, line: "No free picture yet" },
    pieces: [],
    intro: [
      "A Harlem club on Lenox Avenue in the late 1920s, named after the title character of the Broadway hit Lulu Belle.",
      "Police raided it twice in early 1928; nobody knows how long it lasted.",
    ],
    quote: {
      who: "James St. James",
      episode: "s04e11",
      code: "S4 E11",
      time: "00:59:15",
      quote: "...and also a drag club called Lulu Belle.",
      on: "on Lulu Belle's",
    },
    crowdHeading: "Who told us about it",
    stamp: "341 LENOX AVENUE · HARLEM",
    credit: "No free picture of Lulu Belle's has turned up yet.",
  },
  "webster-hall": {
    look: "speakeasy",
    polaroid: { src: websterTicket, alt: "A costume ball in Webster Hall in the 1920s: dancers in a long line across the floor", w: 760, h: 646, line: "A ball in the 1920s" },
    pieces: [],
    intro: [
      "Charles Rentz's 1886 hall on East 11th Street was the Village's masquerade-ball palace in the 1910s and 20s - the Devil's Playhouse, The Masses called it.",
      "Later the Ritz rock club, then Webster Hall again from 1992: a 90s Club Kid stop with its own makeup room crew.",
    ],
    quote: {
      who: "Richie Rich",
      episode: "s04e08",
      code: "S4 E8",
      time: "00:40:56",
      quote: "I was roller skating probably like the first month I lived in New York at Webster Hall at a party.",
      on: "on how Susanne Bartsch found him",
    },
    crowdHeading: "Who went to the balls and the parties",
    stamp: "125 EAST 11TH STREET · EAST VILLAGE",
    credit: "Photo: drag ball in Webster Hall, 1920s, unknown photographer, public domain (Wikimedia Commons).",
  },
  "club-82": {
    look: "speakeasy",
    polaroid: { src: c82Ticket, alt: "A Club 82 night drawn for the AFTERPARTY: performers in gowns on the little stage, the crowd at tables", w: 760, h: 646, line: "A night at the 82" },
    pieces: [],
    intro: [
      "A basement nightclub on East 4th Street that was New York's great drag cabaret, run by the Genovese family after Club 181.",
      "Female impersonators and early trans women on stage and behind the bar, and an uptown audience in furs.",
    ],
    quote: {
      who: "Cherry Vanilla",
      episode: "s03e05",
      code: "S3 E5",
      time: "00:14:36",
      quote: "Instead of applauding, you banged your knockers on the table... The 82 Club was like, wow, this is the coolest ever.",
      on: "on her 17th birthday there",
    },
    crowdHeading: "Who went downstairs",
    stamp: "82 EAST 4TH STREET · EAST VILLAGE",
    credit: "A Club 82 night, drawn for the AFTERPARTY.",
  },
  // La Palace de Beauté (Lisa, 13 Dec 2026: "do we have pictures, videos? turn it into a real club page"). No free photo from
  // inside the club and no flyer of its own exist, so the ticket is the building, 860 Broadway, in 2012.
  "la-palace-de-beaute": {
    look: "palace-de-beaute",
    polaroid: { src: palaceTicket, alt: "860 Broadway on Union Square, the building that held La Palace de Beauté, in 2012", w: 760, h: 646, line: "860 Broadway, Union Square" },
    pieces: [],
    intro: [
      "Maurice Brahms's club of 1990 in the rooms of the Underground, named after Larry Tee's group with RuPaul and Lahoma Van Zandt - Larry was its host and music director.",
      "Tuesdays were Larry's Love Machine with RuPaul at the mic; Thursdays were John 'Jellybean' Benitez's night, full of models.",
    ],
    quote: {
      who: "Larry Tee",
      episode: "s03e08",
      code: "S3 E8",
      time: "00:21:33",
      quote: "Love Machine had become such a magnet for, you know, the Liza Minnellis and the Tom Hanks and the supermodel trilogy.",
      on: "on why the rooms got a new name",
    },
    crowdHeading: "Who went to the Palace",
    stamp: "860 BROADWAY · UNION SQUARE",
    credit: "Photo: Beyond My Ken, 860 Broadway in 2012, CC BY-SA 4.0 (Wikimedia Commons); our version is CC BY-SA 4.0 too.",
  },
};
