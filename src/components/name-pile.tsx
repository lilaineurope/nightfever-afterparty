import { useRef, useState, type ReactNode } from "react";
import { LevelMore, useLevelFit } from "@/components/level-columns";
import { Link } from "@tanstack/react-router";
import { EntityLink } from "@/components/entity-link";
import { linkToSlug, useLinks } from "@/lib/link-index";
import { NO_PAGE } from "@/data/no-page";
import { TicketPhoto } from "@/components/club-ticket";
import { StreetSign } from "@/components/street-sign";

const chip = "rounded-full border border-border bg-secondary px-3 py-1 text-xs text-secondary-foreground transition hover:border-pink hover:bg-pink hover:text-pink-foreground";

/** The names in a story box (rooms, who they lifted up, a club's stage, "also" lists) as a pile of small polaroids
 *  (Lisa, 27 Nov 2026: make the pages "cohesive and sticky"): every name that has a picture on the site - a person's
 *  polaroid, a guest's AFTERPARTY polaroid, a club's polaroid or ticket, a Library cover - shows it, so the next page
 *  is a face to tap instead of a word. A name without a picture gets the standard placeholder box for its kind - never a
 *  grey round chip (Lisa, 13 Dec 2026: "we need to turn the grey round items into items", all pages). */
export function NamePile({
  names,
  faces,
  boxes = true,
  kind = "person",
  uniform = false,
  play,
  level = false,
}: {
  names: string[];
  faces:
    | Record<string, PileFace>
    | undefined;
  /** Names without a picture get a box too, with their initials (Lisa, 4 Dec 2026, Palladium's stage). */ boxes?: boolean;
  /** The placeholder look for a name without a picture, when the server didn't say what it is. */ kind?: BlankKind;
  /** Every box the same shape and row height (living person story box, Lisa 9 Dec 2026). */ uniform?: boolean;
  /** Name -> a clip of them on the club's stage: a small pink ▶ on their polaroid plays it in the stage clips box (Lisa,
   *  4 Dec 2026: "can i click an item eg. liberace and it plays in the youtube box next to it"). */
  play?: Record<string, string> | undefined;
  /** In a `data-level` row: the pile ends level with the column beside it, the rest behind "+ N more" (balanced columns,
   *  Lisa 14 Dec 2026; club stage beside its clips, Mudd Club check 16 Dec 2026). */
  level?: boolean;
}) {
  const pics = names.filter((n) => faces?.[n]?.src || boxes);
  const rest = names.filter((n) => !faces?.[n]?.src && !boxes);
  const ref = useRef<HTMLDivElement>(null);
  const fit = useLevelFit(ref, pics.length, "div", { enabled: level, minRows: 2 });
  const [all, setAll] = useState(false);
  const cut = fit != null && fit < pics.length && !all;
  return (
    <>
      {pics.length > 0 && (
        <div ref={ref} className="mt-4 flex flex-wrap gap-x-3 gap-y-4">
          {(cut ? pics.slice(0, fit) : pics).map((n, i) => (
            <div key={n} className="relative">
              <EntityLink name={n} className={`group block w-[84px] text-center ${uniform ? "h-full" : ""}`}>
                {faces?.[n]?.src ? (
                  <Face face={faces[n]!} i={i} uniform={uniform}>
                    <span className={NAME}>{n}</span>
                  </Face>
                ) : (
                  <Blank name={n} i={i} kind={faces?.[n]?.kind ?? kind} uniform={uniform} />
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
      {fit != null && fit < pics.length && (
        <LevelMore all={all} hidden={pics.length - fit} onClick={() => setAll((a) => !a)} className="level-more mt-4" />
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

/** What a box needs to draw a name: its picture, or (src "") the kind of placeholder (card-view / name-face.server.ts). */
export type PileFace = {
  src: string;
  framed?: boolean;
  ticket?: boolean;
  mast?: "light" | "dark";
  kind?: BlankKind;
  /** A place's map tag (public/place-maps/<slug>.svg in src): the state, country or borough typed on it, "" for none. */
  map?: string;
  /** A place photo's small map in the corner (Lisa, 13 Dec 2026, option B). */
  inset?: string;
};
/** The link or button around one box, so pages that open a box underneath (the episode header timeline, /timeline, /guests)
 *  look like every story-box pile (Lisa, 13 Dec 2026: "apply all"). An open one gets a pink ring. */
export const PILE_ITEM = "group flex w-[84px] flex-col text-center aria-expanded:[&>span]:shadow-[3px_4px_0_var(--pink,#e0007a)] aria-expanded:[&>span]:outline aria-expanded:[&>span]:outline-2 aria-expanded:[&>span]:outline-pink";
/** One standard box on its own: the picture in its frame (polaroid, ticket, cover) or the placeholder for its kind, with the
 *  name inside the frame (no episode codes under small polaroids, #474). Always the uniform shape. */
export function PileBox({ name, face, kind = "person", i = 0 }: { name: string; face?: PileFace | undefined; kind?: BlankKind; i?: number }) {
  return face?.src ? (
    <Face face={face} i={i} uniform>
      <span className={NAME}>{name}</span>
    </Face>
  ) : (
    <Blank name={name} i={i} kind={face?.kind ?? kind} uniform />
  );
}
/** The row the boxes sit in. */
export const PILE_ROW = "mt-4 flex flex-wrap gap-x-3 gap-y-4";

/** The event a stage polaroid's ▶ sends with a clip id; the stage clips box (src/components/stage-clips.tsx) plays it. */
export const STAGE_PLAY = "afterparty:stage-play";

/** The same pile for the A–Z lists under a card ("Also named on these cards", "In the same rooms", "Pops up in the guests'
 *  stories", "On these AFTERPARTY pages" - Lisa, 28 Nov 2026: "don't we show them with picture boxes instead?"). Items link
 *  by slug. No episode codes under the names (Lisa, 13 Dec 2026: "take the episode numbers off the little polaroids on
 *  all pages"): an item's `sub` is not shown - the box is the picture and the name, nothing else. */
export function SlugPile({
  items,
  faces,
  boxes = true,
  kind = "person",
  uniform = false,
}: {
  items: { slug: string; name: string; sub?: string | undefined }[];
  faces:
    | Record<string, PileFace>
    | undefined;
  /** People without a polaroid get the placeholder box with their initials, never a grey chip (Lisa, 5 Dec 2026). */
  boxes?: boolean;
  /** The placeholder look for an item without a picture, when the server didn't say what it is. */
  kind?: BlankKind;
  /** Every box the same shape and row height (living person story box, Lisa 9 Dec 2026). */
  uniform?: boolean;
}) {
  const links = useLinks();
  const pics = items.filter((x) => faces?.[x.name]?.src || boxes);
  const rest = items.filter((x) => !faces?.[x.name]?.src && !boxes);
  return (
    <>
      {pics.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-x-3 gap-y-4">
          {pics.map((x, i) => {
            const box = faces?.[x.name]?.src ? (
              <Face face={faces![x.name]!} i={i} uniform={uniform}>
                <span className={NAME}>{x.name}</span>
              </Face>
            ) : (
              <Blank name={x.name} i={i} kind={faces?.[x.name]?.kind ?? kind} uniform={uniform} />
            );
            const cls = `group w-[84px] text-center ${uniform ? "flex flex-col" : "block"}`;
            // A name with no page of its own (NO_PAGE) shows its box without a link - a link there was a 404 (clean-up, 23 Dec 2026).
            if (NO_PAGE.has(x.slug))
              return (
                <span key={x.slug} className={cls}>
                  {box}
                </span>
              );
            return (
              <Link key={x.slug} {...linkToSlug(links, x.slug)} className={cls}>
                {box}
              </Link>
            );
          })}
        </div>
      )}
      {rest.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {rest.map((x) => (
            <Link key={x.slug} {...linkToSlug(links, x.slug)} className={chip}>
              {x.name}
            </Link>
          ))}
        </div>
      )}
    </>
  );
}

const FRAME = "block border border-[#111]/15 bg-white p-1 pb-1.5 shadow-[2px_3px_0_#111] transition-transform group-hover:rotate-0 group-hover:shadow-[3px_4px_0_var(--pink,#e0007a)]";
/** The same frame, as tall as the tallest box in its row (uniform piles). */
const FRAME_U = `${FRAME} h-full flex-1`;

// Lisa, 4 Dec 2026 ("like the main polaroid"): the name and its line are written INSIDE the white frame, under the photo.
const NAME =
  "mt-1.5 block break-words font-[family-name:var(--font-type)] text-[11px] leading-tight text-[#111] transition-colors group-hover:text-pink";

function Face({
  face,
  i,
  children,
  uniform = false,
}: {
  face: PileFace;
  i: number;
  children?: ReactNode;
  uniform?: boolean;
}) {
  // One shape for every box in a living person's story box (Lisa, 9 Dec 2026, "we need to make these more conform"): the
  // same paper frame, square picture and name underneath; a club keeps its ticket notches on the photo.
  if (uniform && face.ticket)
    return (
      <span className={FRAME_U}>
        <span className="nf-tix nf-tix-s block" style={{ boxShadow: "none" }}>
          <TicketPhoto src={face.src} framed={face.framed} />
        </span>
        {children}
      </span>
    );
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
    <span className={uniform ? FRAME_U : FRAME}>
      <span className="relative block aspect-square w-full overflow-hidden">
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
        {/* A place's map tag: the state, country or borough typed on the paper (Lisa, 13 Dec 2026, option B). */}
        {face.map && (
          <span className="absolute bottom-[3px] left-[4px] bg-[#f4efe6] px-[2px] py-px font-[family-name:var(--font-type)] text-[7px] uppercase leading-none tracking-[0.08em] text-[#111]">
            {face.map}
          </span>
        )}
        {/* A place photo keeps its photo, with the small map of where it is in the corner. */}
        {face.inset && (
          <img
            src={face.inset}
            alt=""
            loading="lazy"
            decoding="async"
            className="absolute bottom-[3px] right-[3px] block h-[30px] w-[30px] border border-[#111] shadow-[1.5px_1.5px_0_#111]"
          />
        )}
      </span>
      {children}
    </span>
  );
}

/** What a name without a picture is, for its placeholder box (living people baseline, Lisa 9 Dec 2026: the round chips
 *  "get turned into the standard box"): a person = the New York street sign with their name (Lisa, 14 Dec 2026); a club = a photo ticket with no
 *  photo yet; a place = the map tag with its pink pin; a night or event = a typed pink flyer; a work = a typed cover. */
export type BlankKind = "person" | "club" | "place" | "event" | "work";

const initialsOf = (name: string) =>
  name
    .split(/\s+/)
    .filter((w) => /^[A-Z0-9]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

/** Long single words ("INSTAGRAM", "WIGSTOCK") would run out of the small typed cover or flyer: step the type down so the
 *  whole word fits (Lisa, 13 Dec 2026). */
const fitType = (name: string, base: number, room = 56) => {
  const longest = Math.max(...name.split(/\s+/).map((w) => w.length));
  // Archivo Black capitals run about 0.8 em wide; the cover has ~56 px of room for a word (the flyer ~64 px).
  return Math.max(6, Math.min(base, Math.floor((room / (longest * 0.8)) * 2) / 2));
};

/** A name with no picture yet, in the same box as the pictured ones. */
function Blank({ name, i, kind = "person", uniform = false }: { name: string; i: number; kind?: BlankKind; uniform?: boolean }) {
  // Outside a uniform pile a club with no photo is the same dark door ticket as its neighbours, name printed on the band
  // (Limelight's rooms, 13 Dec 2026), not a paper frame with the name under it.
  if (kind === "club" && !uniform)
    return (
      <span className="nf-tix nf-tix-s">
        <span className="nf-tix-ph flex items-center justify-center bg-[#1a1a1a] font-[family-name:var(--font-flyer)] text-2xl text-white/30">
          {initialsOf(name)}
        </span>
        <span className="nf-tix-band">
          <span className={NAME}>{name}</span>
        </span>
      </span>
    );
  const face =
    kind === "club" ? (
      // A club with no photo yet: the dark ticket, notched, its initials where the photo goes.
      <span className="nf-tix nf-tix-s block" style={{ boxShadow: "none" }}>
        <span className="nf-tix-ph flex items-center justify-center bg-[#1a1a1a] font-[family-name:var(--font-flyer)] text-2xl text-white/30">
          {initialsOf(name)}
        </span>
      </span>
    ) : kind === "place" ? (
      // The map tag: paper with the pink pin.
      <span className="flex aspect-square w-full items-center justify-center bg-[#ece6dc] [background-image:repeating-linear-gradient(0deg,transparent_0_13px,rgba(17,17,17,.07)_13px_14px),repeating-linear-gradient(90deg,transparent_0_13px,rgba(17,17,17,.07)_13px_14px)]">
        <svg viewBox="0 0 24 32" className="h-9 w-7 drop-shadow-[1px_2px_0_#111]" aria-hidden>
          <path d="M12 0C5.4 0 0 5.2 0 11.7 0 20.5 12 32 12 32s12-11.5 12-20.3C24 5.2 18.6 0 12 0z" fill="var(--color-pink,#e0007a)" stroke="#111" strokeWidth="1.2" />
          <circle cx="12" cy="11.5" r="4.2" fill="#fff" stroke="#111" strokeWidth="1" />
        </svg>
      </span>
    ) : kind === "event" ? (
      // The matchbook flyer (Lisa, 15 Dec 2026, Roy Cohn, option C: the old pink flyer "is repeating the words - once in the
      // pink box and then in the bottom, typed"): black paper with pink dots, "NIGHT OUT" in pink flyer capitals and a yellow
      // star, the colours of the guest pages' nights out. The name is typed once, under it, like every photo box.
      <span className="flex aspect-square w-full flex-col items-start justify-center gap-[3px] bg-[#111] p-[7px] [background-image:radial-gradient(var(--color-pink,#e0007a)_1.1px,transparent_1.4px)] [background-size:7px_7px] [background-position:right_bottom]" aria-hidden>
        <span className="bg-[#111] px-0.5 py-px font-[family-name:var(--font-flyer)] text-[15px] uppercase leading-[0.95] text-pink">Night<br />out</span>
        <span className="bg-[#111] px-0.5 text-[13px] leading-none text-[#e3b300]">★</span>
      </span>
    ) : kind === "work" ? (
      // A typed cover: black title band on paper.
      <span className="flex aspect-square w-full flex-col justify-center bg-[#f4efe6] p-1.5 [background-image:radial-gradient(#111_0.9px,transparent_1.1px)] [background-size:6px_6px] [background-position:right_bottom]">
        <span className="line-clamp-3 break-words bg-[#111] px-1 py-0.5 text-left font-[family-name:var(--font-flyer)] uppercase leading-[1.05] text-white" style={{ fontSize: fitType(name, 11) }}>{name}</span>
      </span>
    ) : (
      // A person with no free photo: the New York street sign with their name (Lisa, 14 Dec 2026), never initials.
      <StreetSign name={name} className="w-full" />
    );
  return (
    <span className={uniform ? FRAME_U : FRAME}>
      {face}
      <span className={NAME}>{name}</span>
    </span>
  );
}
