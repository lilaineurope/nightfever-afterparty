/** A club's years for titles, tickets and lines: "1977–1986", or just "1990" when it opened and closed the same year
 *  (La Palace de Beauté, 13 Dec 2026 - never "1990–1990"). */
export function clubYears(c: { opened: string; closed: string }, sep = "–"): string {
  return c.opened === c.closed ? c.opened : `${c.opened}${sep}${c.closed}`;
}
