// Films about a Library item's writer or subject that come up on the show, played first in the item page's "On film" box
// with a link to the film on WOW (Lisa, 14 Dec 2026, Close to the Knives: "add a video box with the trailer to the movie and
// a link to wow movie"). Keyed by the Library item's A–Z slug. Only WOW links show (outside-links rule, showsReadMore).
//
// Wojnarowicz (2020, dir. Chris McKim, World of Wonder; US release Kino Lorber, March 2021). Checked 14 Dec 2026: the film
// is NOT on WOW Presents Plus (its search finds nothing for "wojnarowicz"); World of Wonder lists it on its documentaries
// page. Videos checked with YouTube oEmbed (both embeddable): the official US trailer (Kino Lorber) and WOW's own
// "WOW NOW: Wojnarowicz" (WOWPresents).

export type FilmAbout = {
  /** The film's title and year, as the box names it. */
  title: string;
  /** Where it comes up on the show (shown under the play button). */
  episode: string;
  note: string;
  videos: { id: string; title: string }[];
  /** The film on WOW: World of Wonder or WOW Presents Plus only. */
  wow: { url: string; text: string };
};

export const FILMS_ABOUT: Record<string, FilmAbout[]> = {
  "close-to-the-knives": [
    {
      title: "Wojnarowicz (2020)",
      episode: "s01e10",
      note: "World of Wonder's film about him - Fenton offers it to Joey in S1E10",
      videos: [
        { id: "PJWIylD7xqA", title: "Wojnarowicz (2020) - official trailer" },
        { id: "pWpbjJ6IE0M", title: "WOW NOW: Wojnarowicz, the premiere" },
      ],
      wow: { url: "https://www.worldofwonder.com/documentaries/", text: "Wojnarowicz on World of Wonder" },
    },
  ],
};
