// Videos for a club page whose club has no night in the AFTERPARTY JUKEBOX (src/data/club-nights.ts holds only clubs with
// a documented playlist). `footage` joins "On film" under the quotes; `group` is a box of clips beside the club's stage.
// Embedding only: never stills from these tapes (Standard YouTube licence; Nelson Sullivan's tapes, Kinolibrary said no).

export type ClubFilm = { id: string; title: string; start?: number };
export type ClubFilms = {
  footage?: ClubFilm[];
  group?: { heading: string; note: string; /** Words after the count under the screen (default "clips of the group"). */ sub?: string; clips: (ClubFilm & { who?: string[] })[] };
};

export const CLUB_FILMS: Record<string, ClubFilms> = {
  // Red Zone (daily build-out 20 Dec 2026, Lisa "use all"): the one tape found from inside the club, Nelson Sullivan's
  // night there with James St. James as a clown. The same tape sits in La Palace de Beauté's group box, from the group's set.
  "red-zone": {
    footage: [
      { id: "8qHKpF3dYv0", title: "Going to Red Zone to see James St. James as a clown and La Palace de Beauté perform - Nelson Sullivan", start: 405 },
    ],
  },
  // The World (daily build-out 19-20 Dec 2026, Mac hunt; Lisa "use them all" 20 Dec). Devo's Disco Dancer video was shot
  // there in June 1988; Nelson Sullivan filmed the walk over with Michael Musto and the Tuesday Rock 'n' Roll Fag Bar nights
  // (the night has its own Event card, so its tapes sit in the box beside the stage, not on a tile). Embedding only.
  world: {
    footage: [
      { id: "D10fcw2_Plc", title: "Devo - Disco Dancer, the video shot at the World, June 1988", start: 42 },
      { id: "xgo9cE4nnzQ", title: "Going to the World with Michael Musto, 1987 - Nelson Sullivan", start: 390 },
      { id: "dIEvSaJh-ec", title: "Dean Johnson interviewed for MTV by Michael Musto, 29 March 1988 - Nelson Sullivan", start: 12 },
    ],
    group: {
      heading: "Filmed at the World",
      sub: "tapes from inside the club",
      note: "Nelson Sullivan's tapes from the World: Dean Johnson's Rock 'n' Roll Fag Bar nights, the bands on its stage and the Fashion Patrol's first show.",
      clips: [
        { id: "3XmogkTTA3w", title: "Dean & the Weenies - \"17\" at the World - Nelson Sullivan", start: 60, who: ["Dean Johnson"] },
        { id: "6WKRQv_Od_8", title: "Dean & the Weenies - \"One of the Girls\", 29 March 1988 - Nelson Sullivan", who: ["Dean Johnson"] },
        { id: "HzS4ftxbuy0", title: "James St. James go-go dances at the Rock 'n' Roll Fag Bar - Nelson Sullivan", start: 42, who: ["James St. James"] },
        { id: "llhJO0f7bSc", title: "French Twist at the Rock 'n' Roll Fag Bar - Nelson Sullivan" },
        { id: "I6H3GToNP60", title: "French Twist's encore at the Rock 'n' Roll Fag Bar - Nelson Sullivan" },
        { id: "EUFGTl91FWI", title: "The Fashion Patrol's birth show at the World - Nelson Sullivan", start: 145 },
      ],
    },
  },
  // Save the Robots (daily build-out 23 Dec 2026, Lisa "push"): the one tape found from inside, DJ Scotto's Thursday night
  // there in March 1993. Mondo New York's Robots scene and Nelson Sullivan at Robots are not on YouTube.
  robots: {
    group: {
      heading: "Filmed at Robots",
      sub: "tape from inside the club",
      note: "A Thursday after-hours at Save the Robots in March 1993, filmed by DJ Scotto: DJ Keoki and Astro Erle on Avenue B.",
      clips: [{ id: "NDV0A2HE_ew", title: "Save the Robots after-hours, March 1993, DJ Keoki - filmed by DJ Scotto", who: ["DJ Keoki"] }],
    },
  },
  // The Building (daily build-out 23 Dec 2026, Lisa "push"): DJ Scotto's own tapes cut together; his notes put the Building,
  // 1991, second, after Red Zone (about 0:20 to 1:30). Nothing on screen names the club, so it is On film only.
  building: {
    footage: [
      { id: "gAIxb2uouVs", title: "The Building, 1991, in DJ Scotto's 1990s nightlife tapes (after Red Zone)", start: 20 },
    ],
  },
  // Roxy (daily build-out 17 Dec 2026, Lisa "yes to your picks", 19 Dec): the one tape found from inside the rink in its
  // hip-hop years, Kool Lady Blue's Friday nights.
  roxy: {
    group: {
      heading: "Filmed at the Roxy",
      sub: "tape from inside the club",
      note: "Friday nights at the Roxy in 1983, when Kool Lady Blue's hip-hop party filled the old roller rink.",
      clips: [{ id: "1NRV9mXo_JI", title: "Rock Steady Crew and Wayne Blizz at the Roxy, 1983", who: ["Rock Steady Crew"] }],
    },
  },
  // La Palace de Beauté (Lisa, 13 Dec 2026: "do we have pictures, videos? turn it into a real club page"). No tape from
  // the club under its new name has turned up; Nelson Sullivan filmed Love Machine's opening night in the same rooms a
  // year before, when they were still the Underground (title card 27 Jun 1989), and the group the club was named after.
  "la-palace-de-beaute": {
    footage: [
      { id: "GIdXxdaeFR0", title: "The opening night of Larry Tee's Love Machine, in the same rooms, 27 June 1989 - Nelson Sullivan" },
      { id: "07zJxsBo5Kw", title: "Getting ready for the Love Machine, 27 June 1989 - Nelson Sullivan" },
    ],
    group: {
      heading: "The group behind the name",
      note: "Before it was a club, La Palace de Beauté was Larry Tee's group with RuPaul and Lahoma Van Zandt, playing the Pyramid Club and Red Zone. Nelson Sullivan filmed them.",
      clips: [
        { id: "8qHKpF3dYv0", title: "Larry Tee, RuPaul and Lahoma as La Palace de Beauté at Red Zone - Nelson Sullivan", start: 405, who: ["Larry Tee", "RuPaul"] },
        { id: "cr9zNp_-ttg", title: "La Palace de Beauté, \"Big Daddy\" featuring Lahoma, at the Pyramid - Nelson Sullivan" },
      ],
    },
  },
  // Club USA (daily build-out 16 Dec 2026, Lisa "publish"). The club's own TV spot of October 1992 joins On film; the tapes
  // filmed inside go in a box beside the stage. Left out: the second commercial (Michael Alig) and a 1994 Artfag night tape
  // (24 minutes, not watched through yet).
  "club-usa": {
    footage: [{ id: "4Q_J-PdzRyg", title: "Club USA's own TV spots, October 1992 - pig masks and the gold USA" }],
    group: {
      heading: "Filmed at Club USA",
      sub: "tapes from inside the club",
      note: "Tapes made inside the old Central Theatre at 47th Street and Broadway, from the opening year to the last.",
      clips: [
        { id: "NlXXJTXc6lQ", title: "Inside Club USA, 1992 - the stage, the lasers, the crowd (1 of 3)" },
        { id: "_JRpNASAwc8", title: "Inside Club USA, 1992 (2 of 3)" },
        { id: "iw8fe-Rbo1I", title: "Inside Club USA, 1992 - dancers on the stage (3 of 3)" },
        { id: "hcW18vygoDU", title: "Stephen Sprouse's CyberGlitter fashion show at Club USA, 1993" },
        { id: "WLbps8E2SQY", title: "DJ Corbett in the booth on a Friday, 1993-94" },
        { id: "8CLIGY6RGIc", title: "Ricardo Alvarado sings Comin' Down On Me live at Club USA, 1994" },
        { id: "sHcZZSGTWWU", title: "Partying at Club USA with the Club Kids, mid-1990s" },
      ],
    },
  },
  // Disco 2000 (Lisa, 15 Dec 2026: "go" for C1, C4, C7, C8, C9 from contact sheet 2). The pageant parts with nudity (C2, C3,
  // C5), the unnamed Limelight night (C6) and two more Alig talks (C10, C11) are left out. Embedded only, never stills.
  "disco-2000": {
    footage: [
      { id: "q_Bafuo0e3M", title: "The King & Queen of Manhattan Pageant at Disco 2000, March 1995 - Lady Bunny hosts (part 1)" },
      { id: "cPSiClO1FWg", title: "The King & Queen of Manhattan Pageant at Disco 2000, March 1995 - Richie Rich sings (part 4)", start: 45 },
      { id: "Maqyq6S40cM", title: "Michael Alig and Ernie Glam show the first Disco 2000 invitation - The Pee-ew #145, 2015 (talk)", start: 53 },
      { id: "Prrcq8uj2Xg", title: "DJ Keoki presents Disco 2000 - Let the Rave Begin, 1991 (the record)" },
      { id: "b1nfGowN4fw", title: "DJ Keoki live at the Limelight, July 1994 (a fan's tape, sound only)" },
    ],
  },
};
