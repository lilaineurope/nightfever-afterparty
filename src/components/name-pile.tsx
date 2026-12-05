import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { EntityLink } from "@/components/entity-link";
import { linkToSlug, useLinks } from "@/lib/link-index";
import { TicketPhoto } from "@/components/club-ticket";

const chip = "rounded-full border border-border bg-secondary px-3 py-1 text-xs text-secondary-foreground transition hover:border-pink hover:bg-pink hover:text-pink-foreground";

/** The names in a story box (rooms, who they lifted up, a club's stage, "also" lists) as a pile of small polaroids
 *  (Lisa, 27 Nov 2026: make the pages "cohesive and sticky"): every name that has a picture on the site - a person's
 *  polaroid, a guest's AFTERPARTY polaroid, a club's polaroid or ticket, a Library cover - shows it, so the next page
 *  is a face to tap instead of a word. Names without a picture stay chips, after the pictures. */
export function NamePile({
  names,
  faces,
  boxes = false,
  play,
}: {
  names: string[];
  faces:
    | Record<string, { src: string; framed?: boolean; ticket?: boolean; mast?: "light" | "dark" }>
    | undefined;
  /** Names without a picture get a box too, with their initials (Lisa, 4 Dec 2026, Palladium's stage). */ boxes?: boolean;
  /** Name -> a clip of them on the club's stage: a small pink ▶ on their polaroid plays it in the stage clips box (Lisa,
   *  4 Dec 2026: "can i click an item eg. liberace and it plays in the youtube box next to it"). */
  play?: Record<string, string> | undefined;
}) {
  const pics = names.filter((n) => faces?.[n] || boxes);
  const rest = names.filter((n) => !faces?.[n] && !boxes);
  return (
    <>
      {pics.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-x-3 gap-y-4">
          {pics.map((n, i) => (
            <div key={n} className="relative">
              <EntityLink name={n} className="group block w-[84px] text-center">
                {faces?.[n] ? (
                  <Face face={faces[n]!} i={i}>
                    <span className={NAME}>{n}</span>
                  </Face>
                ) : (
                  <Blank name={n} i={i} />
                )}
              </EntityLink>
              {play?.[n] && (
                <button
                  type="button"
                  onClick={() => window.dispatchEvent(new CustomEvent(STAGE_PLAY, { detail: play[n]! }))}
                  aria-label={`Play ${n} on stage`}
                  title={`Play ${n} on stage`}
                  className="absolute -right-2 -top-2 z-10 flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#111] bg-pink text-[11px] text-white shadow-[2px_2px_0_#111] transition-transform hover:scale-110"
                >
                  <span aria-hidden>▶</span>
                </button>
              )}
            </div>
          ))}
        </div>
      )}
      {rest.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {rest.map((x) => (
            <EntityLink key={x} name={x} className={chip} />
          ))}
        </div>
      )}
    </>
  );
}

/** The event a stage polaroid's ▶ sends with a clip id; the stage clips box (src/components/stage-clips.tsx) plays it. */
export const STAGE_PLAY = "afterparty:stage-play";

/** The same pile for the A–Z lists under a card ("Also named on these cards", "In the same rooms", "Pops up in the guests'
 *  stories", "On these AFTERPARTY pages" - Lisa, 28 Nov 2026: "don't we show them with picture boxes instead?"). Items link
 *  by slug; `sub` is the small grey line under the name (the episode code, or what kind of page it is). */
export function SlugPile({
  items,
  faces,
  boxes = false,
}: {
  items: { slug: string; name: string; sub?: string | undefined }[];
  faces:
    | Record<string, { src: string; framed?: boolean; ticket?: boolean; mast?: "light" | "dark" }>
    | undefined;
  /** People without a polaroid get the placeholder box with their initials, never a grey chip (Lisa, 5 Dec 2026). */
  boxes?: boolean;
}) {
  const links = useLinks();
  const pics = items.filter((x) => faces?.[x.name] || boxes);
  const rest = items.filter((x) => !faces?.[x.name] && !boxes);
  return (
    <>
      {pics.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-x-3 gap-y-4">
          {pics.map((x, i) => (
            <Link
              key={x.slug}
              {...linkToSlug(links, x.slug)}
              className="group block w-[84px] text-center"
            >
              {faces?.[x.name] ? (
                <Face face={faces![x.name]!} i={i}>
                  <span className={NAME}>{x.name}</span>
                  {x.sub && (
                    <span className="mt-0.5 block text-[10px] leading-tight text-[#555]">
                      {x.sub}
                    </span>
                  )}
                </Face>
              ) : (
                <Blank name={x.name} i={i} sub={x.sub} />
              )}
            </Link>
          ))}
        </div>
      )}
      {rest.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {rest.map((x) => (
            <Link key={x.slug} {...linkToSlug(links, x.slug)} className={chip}>
              {x.name}
              {x.sub && <span className="ml-1.5 text-muted-foreground">{x.sub}</span>}
            </Link>
          ))}
        </div>
      )}
    </>
  );
}

// Lisa, 4 Dec 2026 ("like the main polaroid"): the name and its line are written INSIDE the white frame, under the photo.
const NAME =
  "mt-1.5 block break-words font-[family-name:var(--font-type)] text-[11px] leading-tight text-[#111] transition-colors group-hover:text-pink";

function Face({
  face,
  i,
  children,
}: {
  face: { src: string; framed?: boolean; ticket?: boolean; mast?: "light" | "dark" };
  i: number;
  children?: ReactNode;
}) {
  // A club: a photo ticket, ADMIT ONE and its name printed over the photo (Lisa, 4 Dec 2026, "3": polaroids are for people).
  if (face.ticket)
    return (
      <span className="nf-tix nf-tix-s">
        <TicketPhoto src={face.src} framed={face.framed} />
        <span className="nf-tix-band">
          {children}
        </span>
      </span>
    );
  return (
    <span
      className="block border border-[#111]/15 bg-white p-1 pb-1.5 shadow-[2px_3px_0_#111] transition-transform group-hover:rotate-0 group-hover:shadow-[3px_4px_0_var(--pink,#e0007a)]"
    >
      <span className="block aspect-square w-full overflow-hidden">
        {face.mast ? (
          // A magazine masthead: the whole logo on paper (or on black for a white logo).
          <span
            className={`flex h-full w-full items-center justify-center p-1.5 ${face.mast === "dark" ? "bg-[#111]" : "bg-[#f4efe6]"}`}
          >
            <img
              src={face.src}
              alt=""
              loading="lazy"
              decoding="async"
              className="block max-h-full w-full object-contain"
            />
          </span>
        ) : face.framed ? (
          // A whole polaroid card: show only its photo (40-680 px of the 720 px wide card).
          <img
            src={face.src}
            alt=""
            loading="lazy"
            decoding="async"
            className="block w-[112.5%] max-w-none"
            style={{ margin: "-6.25% 0 0 -6.25%" }}
          />
        ) : (
          <img
            src={face.src}
            alt=""
            loading="lazy"
            decoding="async"
            className="block h-full w-full object-cover"
          />
        )}
      </span>
      {children}
    </span>
  );
}

/** A name with no picture yet, in the same white frame: its initials on paper (Lisa, 4 Dec 2026). */
function Blank({ name, i, sub }: { name: string; i: number; sub?: string | undefined }) {
  const initials = name
    .split(/\s+/)
    .filter((w) => /^[A-Z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
  return (
    <span
      className="block border border-[#111]/15 bg-white p-1 pb-1.5 shadow-[2px_3px_0_#111] transition-transform group-hover:rotate-0 group-hover:shadow-[3px_4px_0_var(--pink,#e0007a)]"
    >
      <span className="flex aspect-square w-full items-center justify-center bg-[#ece6dc] font-[family-name:var(--font-flyer)] text-2xl text-[#111]/45 transition-colors group-hover:text-pink">
        {initials}
      </span>
      <span className={NAME}>{name}</span>
      {sub && <span className="mt-0.5 block text-[10px] leading-tight text-[#555]">{sub}</span>}
    </span>
  );
}
