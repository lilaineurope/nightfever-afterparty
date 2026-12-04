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
  look: "studio-54" | "mudd-club";
  /** Real photo behind the header (desktop and phone), when the look has one. */
  bg?: { photo: string; phone: string };
  /** The polaroid: a real square photo; the name and its line are written in the white frame. */
  polaroid: ClubHeadPic & { line: string };
  /** The club's own graphics on the header (admission pass, flyers). */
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
    pieces: [
      {
        src: s54Pass,
        alt: "Studio 54 admission pass: the silver and gold Studio 54 logo on a black card",
        w: 700,
        h: 449,
      },
    ],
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
};
