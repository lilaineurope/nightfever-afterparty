import type { OfficialSite } from "@/data/memoriam-official";
import type { GuestLooksView } from "@/lib/guest-looks.server";
// The AFTERPARTY guest page redesign (frozen baseline spec v1, 1 Dec 2026 - REDESIGN/Lock baseline): three tabs
// "Who is <first>" | "Timeline" | "Timestamp" under a polaroid header. Built once as a template (step 2 of the rollout),
// first behind ?redesign; since Lisa's "publish" (4 Dec 2026) it IS the page for every episode in REDESIGN_EPISODES
// (all six seasons). Types only - the data is worked out on the server (afterparty-v2.server.ts).
import type { CoverDesign } from "@/lib/cover-design";
import type { RoomsMap } from "@/lib/map-view";

/** Episodes that show the redesigned page (live 4 Dec 2026; first runs: season 1, Lisa 1 Dec 2026; season 2, season 3 and season 4, Lisa 2 Dec 2026; season 5 and season 6, 3 Dec 2026). */
export const REDESIGN_EPISODES = new Set([
  "s01e01",
  "s01e02",
  "s01e03",
  "s01e04",
  "s01e05",
  "s01e06",
  "s01e07",
  "s01e08",
  "s01e09",
  "s01e10",
  "s02e01",
  "s02e02",
  "s02e03",
  "s02e04",
  "s02e05",
  "s02e06",
  "s02e07",
  "s02e08",
  "s02e09",
  "s02e10",
  "s02e11",
  "s03e01",
  "s03e02",
  "s03e03",
  "s03e04",
  "s03e05",
  "s03e06",
  "s03e07",
  "s03e08",
  "s03e09",
  "s03e10",
  "s04e01",
  "s04e02",
  "s04e03",
  "s04e04",
  "s04e05",
  "s04e06",
  "s04e07",
  "s04e08",
  "s04e09",
  "s04e10",
  "s04e11",
  "s05e01",
  "s05e02",
  "s05e03",
  "s05e05",
  "s05e06",
  "s05e07a",
  "s05e07b",
  "s05e08",
  "s05e09",
  "s05e10",
  // Step 2 pilots (Lisa's "go", 1 Dec 2026): the two finished mock-ups to check the code against.
  "s05e04",
  "s06e01",
  // Season 6 first run (Lisa 3 Dec 2026).
  "s06e02",
  "s06e03",
  "s06e04",
  "s06e05",
  "s06e06",
  "s06e07",
  "s06e08",
  "s06e09",
  "s06e10",
]);

/** A name that may have a page: slug when it has one. */
export type Ap2Name = { name: string; slug?: string | undefined };

export type Ap2Quote = {
  who: string;
  slug?: string | undefined;
  /** The speaker's polaroid (240px). */
  face?: string | undefined;
  /** The second host's polaroid when the transcript can't tell Fenton and Randy apart ("Fenton Bailey or Randy Barbato"). */
  face2?: string | undefined;
  episode: string;
  code: string;
  time: string;
  quote: string;
  on: string;
  host?: boolean | undefined;
};

export type Ap2Person = Ap2Name & {
  face?: string | undefined;
  /** The square photo for a polaroid frame (name + line written in the frame, like the main polaroids). */
  pic?: string | undefined;
  mentions: number;
  line: string;
  time: string;
  /** What the guest said about them (click and expand under the polaroid). */
  said?: string | undefined;
  /** Their own AFTERPARTY, when they were a guest (their actual polaroid). */
  guestEp?: string | undefined;
};

export type Ap2Work = {
  name: string;
  /** Off-show work that lives online (an article, a newsletter): its name in the open box links there. */
  url?: string | undefined;
  slug?: string | undefined;
  type: string;
  by?: string | undefined;
  year?: string | undefined;
  cover?: string | undefined;
  time?: string | undefined;
  /** What was said about it in the episode (click and expand). */
  said?: string | undefined;
};

export type Ap2Ticket = Ap2Name & {
  line: string;
  bg?: string | undefined;
  pos?: string | undefined;
  time: string;
};

export type Ap2Line = Ap2Name & {
  line: string;
  time: string;
  mentions?: number | undefined;
  area?: string | undefined;
  /** A picture or logo behind the box (Lisa 5 Dec 2026). */
  pic?:
    | {
        src: string;
        pos?: string | undefined;
        credit?: string | undefined;
        logo?: boolean | undefined;
      }
    | undefined;
};

export type Ap2Tile = {
  key: string;
  name: string;
  to: string;
  slug: string;
  design: CoverDesign;
  why?: string | undefined;
  time?: string | undefined;
};

export type Ap2Clip = { time: string; name: string; title: string };

export type Ap2Idea = {
  kind: string;
  title: string;
  status: string;
  text: string;
  time: string;
  note?: string | undefined;
  /** Made and in the Library: its Library page, its published title and its real cover. */
  slug?: string | undefined;
  madeAs?: string | undefined;
  cover?: string | undefined;
};

export type Ap2Tip = {
  name: string;
  slug?: string | undefined;
  tag: string;
  part?: string | undefined;
  why: string;
  time: string;
};

/** One Timeline row. who: g = the guest, h = a host, o = another Night Fever guest (episode + polaroid), d = our own data. */
export type Ap2TimeRow = {
  era: string;
  sort: number;
  when: string;
  who: "g" | "h" | "o" | "d";
  speaker?: string | undefined;
  face?: string | undefined;
  episode?: string | undefined;
  code?: string | undefined;
  time?: string | undefined;
  text: string;
  quote?: string | undefined;
  source?: string | undefined;
};

export type Ap2Ref = {
  time: string;
  category: string;
  chip: string;
  name: string;
  slug?: string | undefined;
  context: string;
  heard?: string | undefined;
  mentions: number;
  everywhere: number;
};

export type Ap2View = {
  id: string;
  first: string;
  name: string;
  pronoun: { they: string; their: string; them: string };
  code: string;
  number: number;
  line: string;
  polaroid?: string | undefined;
  references: number;
  mentions: number;
  /** The special line in the pink label: host, Hall of Fame top 10 or top 100. */
  badge?: string | undefined;
  rank?: string | undefined;
  released: string;
  runtime: string;
  since: string;
  drop?: string | undefined;
  intro: string[];
  quote?: { quote: string; time: string; on: string; who?: string | undefined } | undefined;
  colours: { name: string; hex: string }[];
  guestQuotes: Ap2Quote[];
  hostQuotes: Ap2Quote[];
  dropRows: {
    episode: string;
    code: string;
    guest: string;
    slug?: string | undefined;
    face?: string | undefined;
    mentions: number;
    count: number;
    said: { time: string; text: string }[];
  }[];
  andNames: Ap2Quote[];
  story: {
    when: string;
    text: string;
    time?: string | undefined;
    source?: string | undefined;
    slug?: string | undefined;
  }[];
  under: Ap2Line[];
  took: Ap2Line[];
  mentorScore?:
    { score: number; helped: number; voices: number; rank: number; of: number } | undefined;
  gang: Ap2Person[];
  peopleAll: Ap2Person[];
  top: Ap2Person[];
  peopleTotal: number;
  andPeople: Ap2Name[];
  work: Ap2Work[];
  /** Every club of the episode (baseline, Lisa 6 Dec 2026: "always show all clubs"). */
  clubs: Ap2Ticket[];
  /** How many tickets show before "more" (they line up with Places and nights out). */
  clubsFit: number;
  /** Every spot of the episode; placesFit show before "more". */
  places: Ap2Line[];
  placesFit: number;
  placesAlso: Ap2Name[];
  /** Every night out of the episode; eventsFit show before "more". */
  events: Ap2Line[];
  eventsFit: number;
  inside: Ap2Tile[];
  library: Ap2Tile[];
  /** "<first>'s looks": what a guest who is also a designer made, or what they wore in their own photos - real photos only
   *  (src/data/guest-looks.ts). */
  looks?: GuestLooksView | undefined;
  hasLibraryPage: boolean;
  slug: string;
  /** The guest's own website for the box beside "Who is <first>" (Lisa, 13 Dec 2026, option B); null = the "Know a site?" box. */
  official: OfficialSite | null;
  /** Characters the guest plays that have a page of their own (Lisa, 16 Dec 2026, src/data/characters.ts). */
  characters: { name: string; slug: string; line: string }[];
  cutout?: string | undefined;
  clips: Ap2Clip[];
  episodeVideo?: string | undefined;
  watchUrl: string;
  youtube?: { url?: string | undefined; count: number } | undefined;
  spotify?: { url: string; count: number } | undefined;
  tips: Ap2Tip[];
  ideas: Ap2Idea[];
  map: RoomsMap | null;
  timeline: Ap2TimeRow[];
  refs: Ap2Ref[];
};
