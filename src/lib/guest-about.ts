// What an AFTERPARTY page shows from the whole A–Z, worked out on the server (src/lib/episode-view.server.ts, page weight
// 28 Nov 2026): the reference list with its cross-links, and the guest's About parts in the header. Types only - this
// file loads nothing, so the episode page itself stays light.
import type { Moment } from "@/components/moments-box";
import type { MentorLink } from "@/data/mentors";
import type { LinkData } from "@/lib/link-index";
import type { MentorTreeData } from "@/lib/mentor-tree";

/** Episode header parts (Lisa, 2 Nov 2026): the guest's Timeline, Mentor score / Under the wing of, and Top of the drop. */
export type AboutPart = "timeline" | "mentor" | "drop";

/** One row of an episode's reference JSON (src/data/s<nn>e<nn>.json). */
export type Ref = {
  rank: number;
  mentions: number;
  category: string;
  name: string;
  heard: string;
  time: string;
  context: string;
  link: string;
  status: string;
  fashion?: string;
  colours?: string[];
};

/** A reference row with what the rest of the show says about the name. */
export type EpisodeRef = Ref & {
  /** The name is a Night Fever guest: their card. */
  guestSlug?: string | undefined;
  /** The first three Timeline moments it is in. */
  events: { id: string; year: number; title: string }[];
  /** Mentions across every AFTERPARTY (its card's total, or this row's when it has no card). */
  everywhere: number;
  /** How many other cards' lines name it. */
  namedOn: number;
};

/** A name in a Timeline box: its card, its label, whether it has a card to open, and its box picture (no grey chips, Lisa
 *  13 Dec 2026). */
export type AboutChip = { slug: string; label: string; card: boolean; face?: import("@/components/name-pile").PileFace | undefined };

export type GuestAbout = {
  slug: string;
  name: string;
  rows: { key: string; event?: string | undefined; when: string; title?: string | undefined; text: string; place?: string | undefined; chips: AboutChip[] }[];
  /** Top of the drop: the other AFTERPARTIES that name the guest, each as its box. */
  byEpisode: { id: string; host?: string | undefined; mentions: number; moments: Moment[]; count: number }[];
  dropMentions: number;
  dropRanking?: { rank: number; of: number } | undefined;
  isHost: boolean;
  mentor?:
    | {
        rank: number;
        mentees: MentorLink[];
        mentors: MentorLink[];
        score: number;
        people: number;
        voices: number;
        of: number;
        hallOfFame: boolean;
      }
    | undefined;
};

export type EpisodeView = {
  /** How many references (for the page head). */
  references: number;
  refs: EpisodeRef[];
  about: GuestAbout | null;
  tree: MentorTreeData | null;
  connector: number | null;
  hasLibrary: boolean;
  links: LinkData;
};
