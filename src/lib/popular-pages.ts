import type { PostLabel, TicketPrint } from "@/lib/object-print";

// "Most popular today" on the home page (Lisa, 29 Nov 2026): what the browser gets for one box. Types only - the counting
// lives on the server (src/lib/popular-pages.server.ts).
export type PopularPick = {
  /** The page's key (episode id or A–Z slug), for React. */
  key: string;
  kind: "guest" | "club" | "card" | "library";
  /** The small line above the name: "S1 · E10" for an AFTERPARTY, "Club", "Person", "Publication"... */
  tag: string;
  name: string;
  /** Always a page on this site. */
  href: string;
  /** framed: the picture is already a whole polaroid card (person and club pages), so only its photo is shown. */
  pic?: { src: string; framed?: boolean; ticket?: boolean; phone?: string | undefined } | undefined;
  /** Music shows as an LP sleeve, films and TV as a 35mm frame (Lisa, 4 Dec 2026). */
  media?: "lp" | "35" | "post" | undefined;
  /** A club's door ticket print: "address · years" and the stub's ticket number (styleguide, 4 Dec 2026). */
  ticket?: TicketPrint | undefined;
  /** A book or magazine's mailing label (media "post"). */
  post?: PostLabel | undefined;
  /** Who or what it is, in a few words. */
  line: string;
  /** Visits (GoatCounter) in the time `when` says: the 24 hours before midnight, the week before it, or the snapshot month
   *  (quiet-day fill-ins). Not shown on the site (Lisa: "just the polaroid"). */
  visits: number;
  when: "yesterday" | "week" | "month";
};
