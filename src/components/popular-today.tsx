import { useRouter } from "@tanstack/react-router";
import type { PopularPick } from "@/lib/popular-pages";
import { DoorTicket } from "@/components/club-ticket";
import { FilmFrame, LpCover, MailCover } from "@/components/media-covers";
import { PickFlyer, PickPolaroid, PickStamp } from "@/components/pick-polaroid";

// "Most popular today" on the home page (Lisa, 29 Nov 2026: "on home page - daily pick 3 episode most popular today - 3 boxes",
// "i would like to have a live for real that day most popular", "we refresh the most popular same time as the daily pick, at
// midnight"): right under the Daily pick, the three pages real visitors opened most in the 24 hours before midnight, from
// GoatCounter (src/lib/popular-pages.server.ts, worked out on the server with the rest of the home page). Every kind of page
// counts: AFTERPARTIES, people, clubs and every Library page. Quiet days are topped up with this week's most visited pages.
// No visit counts (Lisa: "dont show the amount of visits just the polaroid").
// Lisa, 4 Dec 2026 (AFTERPARTY styleguide): "keep most popular today on the homepage setup as it is but use this way how to
// show the boxes" - the same heading and row, but each pick in its own object with its name inside it: people polaroids,
// clubs door tickets, films and TV 35mm, music LP sleeves, books and magazines with a mailing label. No small labels on top.
// Random night out (random-pick.tsx) uses the same row and objects.

/** One pick as its styleguide object. Also used by Random night out. */
export function PickObject({
  p,
  tint = 0,
}: {
  p: Pick<PopularPick, "kind" | "tag" | "name" | "pic" | "media" | "line" | "ticket" | "post">;
  tint?: number;
}) {
  if (p.media === "lp")
    return (
      <LpCover name={p.name} src={p.pic?.src} tag={p.tag.replace(/^Library · /, "")} tint={tint} />
    );
  if (p.media === "35")
    return <FilmFrame name={p.name} src={p.pic?.src} tag={/TV/.test(p.tag) ? "TV" : "Film"} />;
  if (p.media === "post" && p.post)
    return <MailCover name={p.name} src={p.pic?.src} label={p.post} />;
  if (p.ticket || p.pic?.ticket)
    return (
      <DoorTicket
        src={p.pic?.src}
        framed={p.pic?.framed}
        name={p.name}
        line={p.ticket?.line ?? p.line}
        no={p.ticket?.no}
      />
    );
  // Polaroids are for people only (Lisa, 4 Dec 2026): an event is a flyer, anything else without a picture a stamp.
  if (p.kind === "card" && p.tag === "Event")
    return <PickFlyer pic={p.pic} name={p.name} line={p.line} />;
  if (p.kind === "card" && p.tag !== "Person" && !p.pic)
    return <PickStamp name={p.name} line={p.line} />;
  return (
    <PickPolaroid
      pic={p.pic}
      name={p.name}
      top={p.kind === "guest" ? p.tag : undefined}
      line={p.line}
    />
  );
}

/** The cell width per object, so a row of mixed things lines up (styleguide: polaroid and ticket full width, 35mm 90%,
 *  LP 94%, book or magazine 72%). */
export const cellClass = (p: Pick<PopularPick, "kind" | "tag" | "media" | "post">) =>
  p.media === "35"
    ? "k-35"
    : p.media === "lp"
      ? "k-lp"
      : p.media === "post" && p.post
        ? "k-post"
        : p.kind === "card" && p.tag === "Event"
          ? "k-fly"
          : "k-full";

export function PopularToday({ picks }: { picks: PopularPick[] }) {
  const router = useRouter();
  if (!picks.length) return null;
  const go = (href: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    void router.navigate({ href });
  };
  return (
    <section aria-labelledby="popular-today" className="mt-16">
      <h2 id="popular-today" className="border-b-[3px] border-gold pb-2 text-4xl sm:text-[44px]">
        Most popular today
      </h2>
      <div className="nf-row nf-row-3 mt-7">
        {picks.map((p, i) => (
          <div key={p.key} className={`nf-cell ${cellClass(p)}`}>
            <a
              href={p.href}
              onClick={go(p.href)}
              className="polaroid-link group block transition hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink"
            >
              <PickObject p={p} tint={i} />
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
