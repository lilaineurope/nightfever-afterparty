import { NIGHT_FEVER_URL, WOW_URL } from "@/data/guests";
import { TimeText } from "@/components/time-text";

export const LINK_CLASS =
  "text-gold underline decoration-gold/50 underline-offset-2 transition hover:text-pink";

/** Text where every visible mention of the show or its production company links out. No card links, so it doesn't load
 *  the A–Z data (page weight, 16 Nov 2026) - the footer and the About, Terms and Privacy pages use it. EntityText with
 *  `self` also links every other known name to its card. */
/** The text cut around the show's names - EntityText links names inside each plain part (the server cuts it the same way). */
export const showParts = (text: string) => text.split(/(Night Fever|World of Wonder|ElektroCouture)/g);

/** ElektroCouture links to its own site wherever the word shows (Lisa, 13 Dec 2026, Marlene Dietrich's dress: "set a link to
 *  elektrocouture website when the word elektrocouture"). */
export const ELEKTROCOUTURE_URL = "https://elektrocouture.com/";

export function ShowText({ text, className = LINK_CLASS, episodeId }: { text: string; className?: string; episodeId?: string | undefined }) {
  const parts = showParts(text);
  return (
    <>
      {parts.map((part, i) =>
        part === "Night Fever" ? (
          <a
            key={i}
            href={NIGHT_FEVER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={className}
          >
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
          <TimeText key={i} text={part} episodeId={episodeId} />
        ),
      )}
    </>
  );
}
