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
import pyramidBg from "@/assets/club-heads/pyramid-club-bg.webp";
import pyramidBgPhone from "@/assets/club-heads/pyramid-club-bg-phone.webp";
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
import worldTicket from "@/assets/club-heads/world-ticket.webp";
import worldNoEntiendes from "@/assets/club-heads/world-no-entiendes.webp";
import worldOhJackie from "@/assets/club-heads/world-oh-jackie-oh.webp";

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
    | "world";
  /** Real photo behind the header (desktop and phone), when the look has one. */
  bg?: { photo: string; phone: string };
  /** The polaroid: a real square photo; the name and its line are written in the white frame. */
  polaroid: ClubHeadPic & { line: string };
  /** The club's own name sign (Studio 54's admission pass, Danceteria's drink ticket) in place of the name in words. */
  titlePic?: ClubHeadPic;
  /** The club's own graphics pinned round the ticket (flyers, cards, invitations). */
  pieces: ClubHeadPic[];
  /** Up to two sentences of the club story shown in the header (the rest stays in the story box). */
  intro: string[];
  quote: ClubHeadQuote;
  /** Heading over the guest polaroids, and the address stamp line. */
  crowdHeading: string;
  stamp?: string;
  credit: string;
};

export const CLUB_HEADS: Record<string, ClubHead> = {
  // Studio 54 (Lisa, 4 Dec 2026: "studio 54 yes new", polaroid "p3"): the door at night - the admission pass as the name sign,
  // the room and its mirror ball as the polaroid, the marquee at night behind, the guests "on the list" behind the velvet rope.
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
      "Steve Rubell and Ian Schrager turned an old opera house and CBS television studio into the disco of the age: the velvet rope, the man in the moon with his spoon, a bridge that moved out over the dance floor.",
      "Getting in was the story - the guests tried every trick, from homemade outfits to ducking behind other people's limousines.",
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
  // Pyramid Club: the door on Avenue A - pink and black, the triangle over the door, the drag cabaret cards.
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
      "Photos: the Pyramid's door, Americasroof, 2009 (ticket, CC BY 3.0) and 101 Avenue A, Beyond My Ken, 2011 (behind, CC BY-SA 4.0, our version too), via Wikimedia Commons. Born to Be a Wild Night card, 1995 - Gallery 98.",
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
  // The World: the old catering hall on East 2nd Street - the Crystal Room's chandeliers in the colours, the room as the ticket.
  world: {
    look: "world",
    polaroid: {
      src: worldTicket,
      alt: "Inside the World: a dancer on a pedestal among gilded sofas in a red room, 1980s",
      w: 563,
      h: 479,
      line: "Inside the World, late 1980s",
    },
    pieces: [
      {
        src: worldNoEntiendes,
        alt: "Haoui Montaug's No Entiendes sixth anniversary flyer, the World, 254 East 2nd Street",
        w: 480,
        h: 358,
      },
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
      "Photo: inside the World, Kcboling, 1980s or early 90s, via Wikimedia Commons, public domain. Haoui Montaug's No Entiendes flyer and the Oh Jackie Oh! card - Gallery 98.",
  },
};
