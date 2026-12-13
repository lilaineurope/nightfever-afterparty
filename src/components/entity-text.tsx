import { Link } from "@tanstack/react-router";
import { NIGHT_FEVER_URL, WOW_URL } from "@/data/guests";
import { linkToSlug, useLinks } from "@/lib/link-index";
import { ELEKTROCOUTURE_URL, LINK_CLASS, ShowText, showParts } from "@/components/show-text";
import { TimeText } from "@/components/time-text";

const NAME_CLASS =
  "nf-name text-cream/90 transition hover:text-pink";

// Every visible mention of the show or its production company links out.
// With `self` set (the card's own name), every other known name in the text links to its own card.
export function EntityText({
  text,
  className = LINK_CLASS,
  self,
  episodeId,
  story = false,
}: {
  text: string;
  className?: string;
  self?: string;
  /** The episode the text is about: "(00:33:16)" in it becomes a ▶ time code. */
  episodeId?: string | undefined;
  /** A story box (Lisa, 12 Dec 2026): every name with a page links, everyday words like Palladium or Paper too. */
  story?: boolean;
}) {
  const links = useLinks();
  if (self === undefined) return <ShowText text={text} className={className} episodeId={episodeId} />;
  const parts = showParts(text);
  const selfSlug = links.cardForName(self)?.slug ?? "";
  return (
    <>
      {parts.map((part, i) =>
        part === "Night Fever" ? (
          <a key={i} href={NIGHT_FEVER_URL} target="_blank" rel="noopener noreferrer" className={className}>
            Night Fever
          </a>
        ) : part === "World of Wonder" ? (
          <a key={i} href={WOW_URL} target="_blank" rel="noopener noreferrer" className={className}>
            World of Wonder
          </a>
        ) : part === "ElektroCouture" ? (
          <a key={i} href={ELEKTROCOUTURE_URL} target="_blank" rel="noopener noreferrer" className={className}>
            ElektroCouture
          </a>
        ) : (
          links.linkNames(part, selfSlug, story).map((seg, j) =>
            seg.slug ? (
              <Link key={`${i}-${j}`} {...linkToSlug(links, seg.slug)} className={NAME_CLASS}>
                {seg.text}
              </Link>
            ) : (
              <span key={`${i}-${j}`}><TimeText text={seg.text} episodeId={episodeId} /></span>
            ),
          )
        ),
      )}
    </>
  );
}
