// Videos for a club page whose club has no night in the AFTERPARTY JUKEBOX (src/data/club-nights.ts holds only clubs with
// a documented playlist). `footage` joins "On film" under the quotes; `group` is a box of clips beside the club's stage.
// Embedding only: never stills from these tapes (Standard YouTube licence; Nelson Sullivan's tapes, Kinolibrary said no).

export type ClubFilm = { id: string; title: string; start?: number };
export type ClubFilms = {
  footage?: ClubFilm[];
  group?: { heading: string; note: string; /** Words after the count under the screen (default "clips of the group"). */ sub?: string; clips: (ClubFilm & { who?: string[] })[] };
};

export const CLUB_FILMS: Record<string, ClubFilms> = {
  // Mars (daily build-out 26 Dec 2026, Lisa "publish"): Nelson Sullivan lived round the corner at 5 Ninth Avenue and filmed
  // Mars' gay nights in 1988-89 - RuPaul, Lahoma's bingo, Lady Bunny, John Sex and Chip Duckett's boy in a cake. DJ Duke's
  // own tapes of his residency, a TV news visit and a New Year's Eve clip join them. Held back: three "Larry Levan live at
  // Club Mars 1989" uploads (sound only - Larry Levan's night there is on the Derek Jarman card).
  mars: {
    footage: [{ id: "ur4liGxcqCI", title: "Glimpses of Mars after the John Sex show, floor by floor - Nelson Sullivan" }],
    group: {
      heading: "Filmed at Mars",
      sub: "tapes from inside the club",
      note: "Nights at Mars, 1988-90, most of them filmed by Nelson Sullivan: RuPaul's show, Lahoma van Zandt's last bingo game, Lady Bunny, John Sex and Chip Duckett's boy in a cake, plus DJ Duke in the booth.",
      clips: [
        { id: "wuUs2gBSx7g", title: "A night at Mars in 1989: RuPaul's nightclub show - Nelson Sullivan", who: ["RuPaul"] },
        { id: "U2DOn0j5l64", title: "A night at Mars in 1989: Lahoma's last bingo game - Nelson Sullivan", who: ["Lahoma Van Zandt"] },
        { id: "fqKUBFFeCj8", title: "John Sex performs at Mars, one of his last club shows - Nelson Sullivan", who: ["John Sex"] },
        { id: "6HHcnmtPXs8", title: "Lady Bunny's quick trip to Mars, for a Chip Duckett night - Nelson Sullivan", who: ["Lady Bunny", "Chip Duckett"] },
        { id: "7qhJ5VeUs_s", title: "The boy in the cake at Mars, Chip Duckett's party, 1989 - Nelson Sullivan", who: ["Chip Duckett"] },
        { id: "ukFz9eU8mO4", title: "Club kids at Mars, Love Machine and Lotto - a TV news visit" },
        { id: "kZWFoMf9jSM", title: "New Year's Eve at Mars, 31 December 1988" },
        { id: "kLTzH4spXRQ", title: "DJ Duke live at Mars, his residency, 1989-90" },
        { id: "AkMzs6EKNKE", title: "DJ Duke live at Mars, January 1990 (raw tape)" },
      ],
    },
  },
  // Hurrah (daily build-out 25 Dec 2026, Lisa "yes" to the suggested picks): Merrill Aldighieri was Hurrah's own video
  // jockey in 1980-81 and filmed the bands with the house camera; her tapes are on her channel VJ#1. The rest are fans' and
  // bands' uploads of shows at Hurrah. Held back: a second copy of the Cure show and six uploads that may be sound only.
  hurrah: {
    footage: [
      { id: "kXUsvpcChP4", title: "Hurrah highlights - Merrill Aldighieri, the club's video jockey, 1980-81" },
      { id: "5TrP7L62awM", title: "Hurrah - entrance study, Merrill Aldighieri" },
      { id: "jPmEqAdOpmQ", title: "Nelson George: follow the sound - 36 West 62nd Street, aka Hurrah" },
    ],
    group: {
      heading: "Filmed at Hurrah",
      sub: "tapes from the club's stage",
      note: "Bands on Hurrah's stage, 1978-81, most of them filmed by Merrill Aldighieri, the club's own video jockey: New Order, the Cure, Gang of Four, Suicide, the Go-Go's, Klaus Nomi and more.",
      clips: [
        { id: "ATojIEeyLUc", title: "Klaus Nomi - Keys of Life, Hurrah 1979", who: ["Klaus Nomi"] },
        { id: "DNgQ9OTG61E", title: "Klaus Nomi - Samson and Delilah aria, live at Hurrah 1979", who: ["Klaus Nomi"] },
        { id: "7S1LijhiJs4", title: "New Order - Dreams Never End, live at Hurrah, Sept 1980 - Merrill Aldighieri" },
        { id: "hRHUZ0Fxv6Q", title: "The Cure - live at Hurrah, 15 April 1980 (pro-shot, Charles Libin and Paul Cameron)" },
        { id: "sJw0PPvWW_w", title: "Gang of Four - live at Hurrah - Merrill Aldighieri" },
        { id: "BtUS_wcrafc", title: "Psychedelic Furs - live at Hurrah - Merrill Aldighieri", who: ["The Psychedelic Furs"] },
        { id: "zaJ8_HMbumI", title: "Bauhaus - live at Hurrah (excerpt) - Merrill Aldighieri", who: ["Bauhaus"] },
        { id: "5muUpJKBoFc", title: "Suicide (Alan Vega, Martin Rev) - Ghost Rider, live at Hurrah - Merrill Aldighieri", who: ["Suicide"] },
        { id: "4vCckRlT40Y", title: "Bush Tetras - live at Hurrah, 30 Jan 1981 - Merrill Aldighieri" },
        { id: "S57KVof5wiU", title: "The Go-Go's - How Much More, live at Hurrah, 3 Oct 1980 - Merrill Aldighieri" },
        { id: "E9LGdE_NBlA", title: "Defunkt - Make Them Dance, live at Hurrah, 7 Feb 1981 - Merrill Aldighieri" },
        { id: "HcdfOiJBp7o", title: "Dexys Midnight Runners - live at Hurrah - Merrill Aldighieri", who: ["Dexys Midnight Runners"] },
        { id: "YXsuuPzcXeE", title: "Mission of Burma - live at Hurrah - Merrill Aldighieri", who: ["Mission of Burma"] },
        { id: "UaWDGoMxgP0", title: "Liquid Liquid - live at Hurrah 1980 - Merrill Aldighieri" },
        { id: "qbWM4T1EWyU", title: "The Raybeats with George Scott - live at Hurrah - Merrill Aldighieri" },
        { id: "IHCEb1jluvM", title: "The Fleshtones - live at Hurrah 1980 - Merrill Aldighieri" },
        { id: "a9KbdTW7upw", title: "The Feelies - Forces at Work, live at Hurrah - Merrill Aldighieri" },
        { id: "zJsj6vIO-qY", title: "Sun Ra - live at Hurrah - Merrill Aldighieri" },
        { id: "el-JKt34WTM", title: "A Certain Ratio - live at Hurrah - Merrill Aldighieri" },
        { id: "Bi26s4ajIIQ", title: "XEX - live at Hurrah - Merrill Aldighieri" },
        { id: "ZI_PqyDs3Rk", title: "The Dance - She Likes to Beat, live at Hurrah - Merrill Aldighieri" },
        { id: "8QVaPuWzI6I", title: "The Bongos - live at Hurrah - Merrill Aldighieri" },
        { id: "fz4bRTB40XQ", title: "Minny Pops - live at Hurrah 1980 - Merrill Aldighieri" },
        { id: "zYuYIfiTVCE", title: "Yellow Magic Orchestra - complete Hurrah show 1979" },
        { id: "bWdgd8R9Ohc", title: "Young Marble Giants - live at Hurrah (full set)" },
        { id: "U4LHT3HOyGk", title: "The Flashcubes - Hurrah, 19 Feb 1980" },
        { id: "2XaPwVqroJ8", title: "Tina Peel - Hurrah 1978" },
      ],
    },
  },
  // Xenon (daily build-out 25 Dec 2026, with Hurrah): Nelson George's walk past the old Henry Miller's Theatre. The club's
  // night (club-nights.ts) already holds the opening-night and 1979 tapes; this joins them under On film.
  xenon: {
    footage: [{ id: "guFHSBcSPd8", title: "Nelson George: follow the sound - Xenon and the Diplomat hotel" }],
  },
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
