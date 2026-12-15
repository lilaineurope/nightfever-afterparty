// Videos for a club page whose club has no night in the AFTERPARTY JUKEBOX (src/data/club-nights.ts holds only clubs with
// a documented playlist). `footage` joins "On film" under the quotes; `group` is a box of clips beside the club's stage.
// Embedding only: never stills from these tapes (Standard YouTube licence; Nelson Sullivan's tapes, Kinolibrary said no).

export type ClubFilm = { id: string; title: string; start?: number };
export type ClubFilms = {
  footage?: ClubFilm[];
  group?: { heading: string; note: string; clips: (ClubFilm & { who?: string[] })[] };
};

export const CLUB_FILMS: Record<string, ClubFilms> = {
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
