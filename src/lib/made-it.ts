// Kept small and on its own so the guest Library page can use it in the browser.
// Made by, or inside (Lisa, 28 Nov 2026 on Raja's Library: "made by raja should be raja inside as she is not the creator of
// these"): a work counts as made by them when one of their roles made it - wrote, directed, produced, designed, edited,
// founded, opened, played or sang it in the band... Starring, hosting, judging, winning, make-up, costumes, singing on
// someone else's record and the like put them inside it instead.
const MAKER =
  /wrote|writing|writer|written|directed|\bmade\b(?! costumes)|making it|created|produced|producers?\b|founded|founding|started (it|the band)|opened it|designed|edit(ed|or)|columnist|critic|reviews|reporter|illustrat|photograph|shot (the|them)|pictures|foreword|introduction|\bran (it|the)|runs it|in the (band|duo|group)|fronted|played bass|sang it|^music$|put on|production designer|composed|kept it|column|\bfound|art director|creative director/i;
/** True when they made the work (not only appear or work in it). */
export const madeIt = (w: { roles: string[] }): boolean => w.roles.some((r) => MAKER.test(r));
