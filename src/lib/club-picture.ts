import { CLUB_HEADS } from "@/data/club-heads";
import { CLUB_PROFILES } from "@/data/club-profiles";
import { CLUB_TICKETS } from "@/data/club-tickets";

/** A club's picture, shown as a photo ticket wherever the club appears (Lisa, 4 Dec 2026: polaroids are for people
 *  only; "3": the photo is the ticket). Its own real photo when its new header has one (src/data/club-heads.ts); until a club gets
 *  its header, today's picture (`framed`: a whole old polaroid card, so only its photo part shows). */
export type ClubPicture = { src: string; framed?: boolean; ticket: true };

export function clubPicture(slug: string): ClubPicture | undefined {
  const head = CLUB_HEADS[slug];
  if (head?.polaroid.src) return { src: head.polaroid.src, ticket: true };
  const polaroid = CLUB_PROFILES[slug]?.portrait?.polaroid;
  if (polaroid) return { src: polaroid, framed: true, ticket: true };
  const ticket = CLUB_TICKETS[slug]?.src;
  if (ticket) return { src: ticket, ticket: true };
  return undefined;
}

/** A club's real picture for a cover (a night's box, an event next door, a guest's work): its new header's photo, else its
 *  ticket - never the old polaroid card (baseline v3, 4 Dec 2026: polaroids are for people only). None: the cover is typed. */
export function clubPhoto(slug: string): string | undefined {
  return CLUB_HEADS[slug]?.polaroid.src || CLUB_TICKETS[slug]?.src;
}
