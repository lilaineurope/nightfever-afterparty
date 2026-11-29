// "Most popular today" on the home page (Lisa, 29 Nov 2026): the last fill-in for the three boxes - the pages real visitors
// opened most in the month before the row was built, from GoatCounter (it skips Lisa's ?me browsers and her home connection).
// The live counts come from GoatCounter itself (GOATCOUNTER_API_KEY in Lovable's secrets, src/lib/popular-pages.server.ts);
// this list is only used on a day (or week) with too few visits, or while GoatCounter can't be reached. Menu pages (/, /jukebox,
// /map...) are left out on purpose; only pages about one person, club, AFTERPARTY or Library item count.
export const POPULAR_SNAPSHOT: {
  from: string;
  to: string;
  pages: [path: string, visits: number][];
} = {
  from: "2026-10-30",
  to: "2026-11-29",
  pages: [
    ["/explore/jim-fouratt", 5],
    ["/explore/grandmaster-flash", 5],
    ["/explore/linda-evangelista", 4],
    ["/episodes/s01e10", 3],
    ["/episodes/s03e01", 3],
    ["/explore/sade", 2],
    ["/explore/nations", 2],
    ["/explore/kim-hastreiter", 2],
    ["/explore/cbgb", 2],
    ["/episodes/s04e07", 2],
    ["/explore/studio-54", 2],
    ["/episodes/s06e03", 2],
    ["/episodes/s01e07", 2],
    ["/explore/tunnel", 1],
    ["/explore/laurie-metcalf", 1],
    ["/explore/jen-gatien", 1],
    ["/explore/tramps-like-us", 1],
    ["/episodes/s02e09", 1],
    ["/explore/dean-johnson", 1],
    ["/episodes/s03e05", 1],
  ],
};
