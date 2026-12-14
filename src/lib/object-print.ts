import { clubYears } from "@/lib/club-years";
// What the styleguide objects print on themselves (Lisa, 4 Dec 2026, AFTERPARTY styleguide): a club's door ticket carries
// "address · years" and a ticket number on its tear-off stub; a book or magazine carries a typed mailing label that says
// what it is. Plain data, worked out on the server and sent to the page.

/** The door ticket's print: "254 West 54th Street · 1977–1986" and "Nº 254-1977" (house number + opening year). */
export type TicketPrint = { line: string; no: string };

export function ticketPrint(c: { address: string; opened: string; closed: string }): TicketPrint {
  const house = c.address.match(/^\s*(\d+)/)?.[1];
  const opened = c.opened.match(/\d{4}/)?.[0] ?? c.opened;
  return {
    line: [c.address, clubYears(c)].filter(Boolean).join(" · "),
    no: `Nº ${house ? `${house}-` : ""}${opened}`,
  };
}

/** The mailing label on a book or magazine: its kind for the ID line, a second line, and where it is talked about. */
export type PostLabel = {
  kind: "Book" | "Magazine" | "Newspaper" | "Column" | "Article" | "Diary" | "Library";
  sub?: string | undefined;
  /** "S1 E2" */
  code?: string | undefined;
  /** "00:12:34" */
  time?: string | undefined;
};

/** Library shelf -> what the label's ID line says it is. */
export const postKind = (shelf: string): PostLabel["kind"] =>
  (({
    books: "Book",
    magazines: "Magazine",
    newspapers: "Newspaper",
    columns: "Column",
    diaries: "Diary",
  })[shelf] as PostLabel["kind"] | undefined) ?? "Library";

/** "s01e02" / "S1E2" -> "S1 E2". */
export const epCode = (id: string): string => {
  const m = id.match(/s0*(\d+)\s*e0*(\d+)([a-z]?)/i);
  return m ? `S${m[1]} E${m[2]}${m[3] ?? ""}` : id;
};
