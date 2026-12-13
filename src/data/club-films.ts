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
};
