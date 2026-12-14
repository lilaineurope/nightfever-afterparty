import "@fontsource/covered-by-your-grace/400.css";
import type { ReactNode } from "react";
import { TimestampLabel } from "@/components/episode-player";
import type { PostLabel } from "@/lib/object-print";

// Music is an LP sleeve, films and TV are a 35mm frame (Lisa, 4 Dec 2026: "make everything music like a lp cover like with
// Martha's work" and "make everything movie a box with 35mm design"). People stay polaroids, clubs stay photo tickets.
// LpCover is the "Martha's work" tile (/episodes/s03e02) made square: the real sleeve fills it, a stamp label carries the
// title, the type tag sits bottom left. Without a real sleeve the stamp sits on plain paper - never invented art.
// FilmFrame is the black 35mm strip from the club headers (option C, 4 Dec 2026): sprocket holes, amber edge numbers,
// the poster or title card whole in the frame, the name in wax pencil. Without a picture the frame shows the title.
// The caller wraps either one in its link, so the whole cover opens the item's page. Styles: .nf-lp / .nf-35 in src/styles.css.

/** "Sylvester – 'You Make Me Feel (Mighty Real)'" -> title "You Make Me Feel (Mighty Real)", artist "Sylvester". */
export function splitSong(name: string): { title: string; artist?: string | undefined } {
  const a = name.match(/^(.+?)\s+[–-]\s+['‘’](.+)['‘’]$/);
  if (a) return { title: a[2]!, artist: a[1]! };
  const b = name.match(/^['‘’](.+)['‘’]\s+[–-]\s+(.+)$/);
  if (b) return { title: b[1]!, artist: b[2]! };
  return { title: name };
}

/** "Shampoo Horns (1998)", "Orlando (1992 film)" -> the title alone, for the one-line name under a 35mm frame. */
const shortName = (s: string) => s.replace(/\s*\((?:\d{4}(?:\s+\w+)?|film|TV series|TV)\)\s*$/i, "") || s;

const size = (s: string) => (s.length > 40 ? " xl" : s.length > 22 ? " l" : "");

export function LpCover({
  name,
  artist,
  year,
  src,
  tag = "Music",
  tint = 0,
  corner,
}: {
  name: string;
  /** Shown under the title; left out, it is read from "Artist – 'Title'". */
  artist?: string | undefined;
  year?: string | number | undefined;
  src?: string | undefined;
  tag?: string | undefined;
  /** Pink stamp on even tiles, black on odd ones, like Martha's row. */
  tint?: number;
  /** Bottom right: a ▶ timestamp or a play button. */
  corner?: ReactNode;
}) {
  const s = splitSong(name);
  const by = artist ?? s.artist;
  return (
    <span className={`nf-lp${src ? " cv" : ""}`}>
      <span className="nf-lp-disc" aria-hidden="true" />
      <span className="nf-lp-sl">
        {src && <img src={src} alt={`Sleeve of ${name}`} loading="lazy" decoding="async" />}
        <span className={`nf-lp-st ${tint % 2 ? "k" : "p"}${size(s.title)}`}>
          <b>{s.title}</b>
          {(by || year) && (
            <small>
              {by}
              {by && year ? " · " : ""}
              {year}
            </small>
          )}
        </span>
        {tag && <span className="nf-lp-tag">{tag}</span>}
      </span>
      {corner && <span className="nf-lp-cn">{corner}</span>}
    </span>
  );
}

export function FilmFrame({
  name,
  line,
  src,
  tag = "Film",
  edge = "NIGHT FEVER 400",
  corner,
  bare,
}: {
  name: string;
  /** Not shown any more (Lisa, 4 Dec 2026); kept so callers can pass it without effect. */
  line?: string | undefined;
  /** Not shown any more (Lisa, 5 Dec 2026: same-height frames); kept so callers can pass it without effect. */
  year?: string | number | undefined;
  src?: string | undefined;
  tag?: string | undefined;
  edge?: string | undefined;
  corner?: ReactNode;
  /** Only the frame and its edge, when the name is printed next to it anyway (Random night out). */
  bare?: boolean | undefined;
}) {
  return (
    <span className={`nf-35${src ? " cv" : ""}${bare ? " bare" : ""}`}>
      <span className="nf-35-fr">
        {src ? (
          <img src={src} alt={`${tag === "TV" ? "Title card" : "Poster"} - ${name}`} loading="lazy" decoding="async" />
        ) : (
          <span className={`nf-35-tt${size(shortName(name))}`} aria-hidden="true">
            {shortName(name)}
          </span>
        )}
        {tag && <span className="nf-35-tag">{tag}</span>}
      </span>
      <span className="nf-35-edge" aria-hidden="true">
        <span>▸ 12A</span>
        <span>{edge}</span>
        <span>▸ 13</span>
      </span>
      {/* Short and all the same height (Lisa, 5 Dec 2026, styleguide baseline: "we need to make the conform shorter"): the
          name on ONE line (cut with … when long, the "(1998)" / "(film)" tag left off), no year line, the edge strip on one
          line. The episode and its ▶ timestamp sit under the frame (Lisa, 4 Dec 2026: "just add the episode and timestamp"). */}
      {!bare && (
        <span className={`nf-35-nm${shortName(name).length > 16 ? " s" : ""}`} title={name}>
          {shortName(name)}
        </span>
      )}
      {corner && <span className="nf-35-cn">{corner}</span>}
    </span>
  );
}

/** Books and magazines (Lisa, 4 Dec 2026, styleguide: "yes for books and magazine - the ID code line should also say book or
 *  magazine and add the pink bookmark"): the real cover whole, as it came in the post - a typed white mailing label on the
 *  lower cover (AFTERPARTY · BOOK / MAGAZINE, title, a second line, episode ▶ time; no barcode - "take the registration code line away") and a pink ribbon bookmark
 *  the length of the cover ("fit the bookmark to the length of the item, don't overrun"). Books stand 2:3, magazines and newspapers 3:4. No cover: a typed photocopy cover in the same
 *  object, never invented art. Styles: .nf-ml in src/styles.css. */
/** `mast` (publication pages, Lisa 14 Dec 2026, option B): a paper or magazine we only have the masthead of gets a typed
 *  front page - the masthead printed at the top, the title and its second line typed under a double rule. */
export function MailCover({ name, src, label, mast }: { name: string; src?: string | undefined; label: PostLabel; mast?: { src: string; light?: boolean | undefined } | undefined }) {
  const wide = label.kind === "Magazine" || label.kind === "Newspaper" || label.kind === "Column" || label.kind === "Article";
  return (
    <span className={`nf-ml${wide ? " mag" : ""}`}>
      <span className="nf-ml-cv">
        {src ? (
          <img src={src} alt={`Cover of ${name}`} loading="lazy" decoding="async" />
        ) : mast ? (
          <span className={`nf-ml-ty nf-ml-front${mast.light ? " dark" : ""}`}>
            <img src={mast.src} alt="" className="nf-ml-mast" loading="lazy" decoding="async" />
            <span className="k" aria-hidden="true">{label.kind}</span>
            <b aria-hidden="true">{name}</b>
            {label.sub && <i aria-hidden="true">{label.sub}</i>}
            <span className="nf-ml-cols" aria-hidden="true"><span /><span /><span /></span>
          </span>
        ) : (
          <span className="nf-ml-ty" aria-hidden="true">
            <span className="k">{label.kind}</span>
            <b>{name}</b>
            {label.sub && <i>{label.sub}</i>}
          </span>
        )}
        <span className="nf-ml-rb" aria-hidden="true" />
        <span className="nf-ml-lbl">
          <span className="h">AFTERPARTY · {label.kind}</span>
          <b>{name}</b>
          {label.sub && <i>{label.sub}</i>}
          {label.code && (
            <span className="cd">
              <span className="ep">{label.code}</span> {label.time && <TimestampLabel time={label.time} />}
            </span>
          )}
        </span>
      </span>
    </span>
  );
}
