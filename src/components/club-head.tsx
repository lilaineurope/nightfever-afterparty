import { Fragment, useState, type CSSProperties } from "react";
import { Link } from "@tanstack/react-router";
import { Timestamp } from "@/components/episode-player";
import { QuoteName } from "@/components/quote-name";
import { ShareButton } from "@/components/share-button";
import { EntityText } from "@/components/entity-text";
import { episodePath } from "@/data/episodes";
import type { ClubHead } from "@/data/club-heads";
import type { ClubCrowdView } from "@/lib/card-view";

/** One <span> per word for the flyer look, with a real space between them: without it Google and screen readers read the
 *  heading as "TheTunnel" / "Max'sKansasCity" (search pages, 5 Dec 2026). Every title look is a flex row (or block
 *  spans), where a bare space takes no room, so nothing moves on screen. */
function TitleWords({ name }: { name: string }) {
  return (
    <>
      {name.split(" ").map((w, i) => (
        <Fragment key={i}>
          {i > 0 && " "}
          <span>{w}</span>
        </Fragment>
      ))}
    </>
  );
}

type Props = {
  h: ClubHead;
  slug: string;
  name: string;
  years: string;
  address: string;
  area?: string | null | undefined;
  rank?: { rank: number; of: number; mentions: number; episodes: number } | null | undefined;
  crowd?: ClubCrowdView | null | undefined;
  songs?: number | undefined;
  heldAt?: { text: string; slug?: string | undefined; name?: string | undefined } | undefined;
};

/** A club header made for its own club (Lisa, 4 Dec 2026, club headers round 2): real photos only, the club's own graphics,
 *  then the same facts on every club - rank, address and years, two sentences of the story, Listen + Share, one guest quote and
 *  the Night Fever guests who talk about it most (polaroids with the name and line inside the white frame). */
export function ClubHeadSection({
  h,
  slug,
  name,
  years,
  address,
  area,
  rank,
  crowd,
  songs,
  heldAt,
}: Props) {
  const guests = (crowd?.told ?? []).filter((t) => t.pol).slice(0, 6);
  // Everyone else who told us about it, in the same order (most mentions first), opened in place by "+ N more" (Lisa,
  // 13 Dec 2026, Mudd Club: the link jumped down to On the list instead of expanding; baseline A7 "show everything + more").
  const rest = (crowd?.told ?? []).filter((t) => !guests.includes(t));
  const mentions = rank?.mentions ?? 0;
  const eps = rank?.episodes ?? crowd?.told.length ?? 0;
  const where = [address, area].filter(Boolean).join(", ");
  const q = h.quote;
  const bg = h.bg
    ? ({ "--ch-bg": `url(${h.bg.photo})`, "--ch-bg-phone": `url(${h.bg.phone})` } as CSSProperties)
    : undefined;

  const polaroid = (
    // A photo ticket, not a polaroid: polaroids are for people (Lisa, 4 Dec 2026, "3": the photo is the ticket).
    <figure className="ch-pol ch-tix">
      {h.polaroid.src ? (
        <img
          src={h.polaroid.src}
          alt={h.polaroid.alt}
          width={h.polaroid.w}
          height={h.polaroid.h}
          fetchPriority="high"
        />
      ) : (
        // No picture of the party or its club yet: a typed pink flyer (styleguide, 4 Dec 2026: events = real flyer or typed
        // pink flyer), until a real one turns up.
        <div className="ch-tix-typed" aria-hidden="true">
          <span className="ch-tix-typed-kind">{heldAt ? "★ Event ★" : "★ Club ★"}</span>
          <span className="ch-tix-typed-name">{name}</span>
          <span className="ch-tix-typed-at">{heldAt?.text ?? address}</span>
        </div>
      )}
      <figcaption>
        <span className="ch-pol-name">{name}</span>
        <span className="ch-pol-line">{h.polaroid.line}</span>
        {mentions > 0 && (
          <span className="ch-rf">
            <b>{mentions}</b> {mentions === 1 ? "mention" : "mentions"} · <i>{eps}</i> {eps === 1 ? "AFTERPARTY" : "AFTERPARTIES"}
          </span>
        )}
      </figcaption>
      <span className="ch-tix-stub" aria-hidden="true">
        {rank && rank.rank > 0 && (
          <span className="ch-tix-no">
            Nº<b>{rank.rank}</b>of {rank.of}
          </span>
        )}
      </span>
    </figure>
  );

  return (
    <header className={`ch ch-${h.look}`} style={bg}>
      {h.bg && <div className="ch-bg" aria-hidden="true" />}
      <div className="ch-in">
        <div className="ch-main">
          {heldAt?.slug ? (
            <Link to="/explore/$slug" params={{ slug: heldAt.slug }} className="ch-back">
              &larr; {heldAt.name ?? heldAt.slug}
            </Link>
          ) : heldAt ? (
            <Link to="/explore" className="ch-back">
              &larr; Everything A–Z
            </Link>
          ) : (
            <Link to="/inside-the-clubs" className="ch-back">
              &larr; All the clubs
            </Link>
          )}
          {h.titlePic ? (
            <h1 className="ch-title">
              <img
                className="ch-pass"
                src={h.titlePic.src}
                alt={h.titlePic.alt}
                width={h.titlePic.w}
                height={h.titlePic.h}
              />
              <span className="sr-only">{name}</span>
            </h1>
          ) : (
            <h1 className="ch-title">
              <TitleWords name={name} />
            </h1>
          )}
          {h.stamp && <p className="ch-stamp">{h.stamp}</p>}
          {rank && heldAt ? (
            // A party at a club is an event, not a club (Lisa, 12 Dec 2026).
            <p className="ch-label">★ Event · {heldAt.text}</p>
          ) : rank ? (
            <p className="ch-label">
              ★ Club · #{rank.rank} most talked about of {rank.of}
            </p>
          ) : null}
          <p className="ch-facts">
            {(() => {
              // An event with no address or years on file (a small party) skips that line and keeps its counts.
              const line = h.stamp ? (years ? `Open ${years}` : "") : [where, years].filter(Boolean).join(" · ");
              return line ? (
                <>
                  {line}
                  <br />
                </>
              ) : null;
            })()}
            Talked about in {eps} {eps === 1 ? "AFTERPARTY" : "AFTERPARTIES"} · {mentions} {mentions === 1 ? "mention" : "mentions"}
          </p>
          {h.intro.length > 0 && <p className="ch-story">
            {h.intro.map((s, i) => (
              <span key={i} className={i > 0 ? "ch-s2" : undefined}>
                {i > 0 ? " " : ""}
                <EntityText text={s} self={name} story />
              </span>
            ))}
          </p>}
          <div className="ch-btns">
            {songs ? (
              <Link to="/jukebox" search={{ club: slug }} className="ch-listen">
                ▶ Listen<span className="ch-wide"> · A night at {name}</span> · {songs} songs
              </Link>
            ) : null}
            <ShareButton path={`/explore/${slug}`} title={name} className="ch-share" />
          </div>
          {q && <blockquote className="ch-q">
            <p>&ldquo;{q.quote}&rdquo;</p>
            <footer>
              - <QuoteName who={q.who} episodeId={q.episode} className="ch-nm" /> ·{" "}
              <Link to={episodePath(q.episode as never)} className="ch-ep">
                {q.code}
              </Link>{" "}
              <Timestamp episodeId={q.episode} time={q.time} /> · {q.on}
            </footer>
          </blockquote>}
        </div>
        <div className="ch-side">
          {h.pieces.length > 0 ? (
            <div className={`ch-wall ch-wall-${h.pieces.length}`}>
              {polaroid}
              {h.pieces.map((p, i) => (
                <img
                  key={i}
                  className={`ch-fl ch-fl${i + 1}`}
                  src={p.src}
                  alt={p.alt}
                  width={p.w}
                  height={p.h}
                  loading="lazy"
                />
              ))}
            </div>
          ) : (
            polaroid
          )}
        </div>
      </div>
      {guests.length > 0 && (
        <div className="ch-crowd">
          <h2>
            {h.crowdHeading} <span>· the Night Fever guests, most mentions first</span>
          </h2>
          <CrowdRow guests={guests} rest={rest} />
        </div>
      )}
      {h.credit && <p className="ch-credit">{h.credit}</p>}
    </header>
  );
}

type Told = ClubCrowdView["told"][number];

function CrowdCard({ g }: { g: Told }) {
  return (
    <Link to={episodePath(g.episode as never)} className="ch-gp">
      {g.pol ? (
        <img src={g.pol} alt="" width={240} height={240} loading="lazy" />
      ) : (
        <span className="ch-gp-blank" aria-hidden="true" />
      )}
      <span className="ch-gp-name">
        {g.guest.replace("Chi Chi Valenti & Johnny Dynell", "Chi Chi & Johnny")}
      </span>
      <span className="ch-gp-line">
        {g.code.replace(/^S(\d+)E(\d+)$/, "S$1 E$2")} · {g.mentions}{" "}
        {g.mentions === 1 ? "mention" : "mentions"}
      </span>
    </Link>
  );
}

/** The guests' polaroid row under a club or event header: the first six, then "+ N more AFTERPARTIES" opens every other
 *  guest who talks about it right under the row, and "less" folds them back (baseline A7, Lisa 6 Dec 2026; fixed on Mudd
 *  Club 13 Dec 2026, where the link only jumped down the page to On the list). */
function CrowdRow({ guests, rest }: { guests: Told[]; rest: Told[] }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="ch-list">
        {guests.map((g) => (
          <CrowdCard key={`${g.episode}-${g.guest}`} g={g} />
        ))}
        {rest.length > 0 && (
          <button
            type="button"
            className="ch-more"
            aria-expanded={open}
            aria-controls="ch-list-rest"
            onClick={() => setOpen(!open)}
          >
            {open ? (
              <>less &uarr;</>
            ) : (
              <>
                + {rest.length} more
                <br />
                {rest.length === 1 ? "AFTERPARTY" : "AFTERPARTIES"} &darr;
              </>
            )}
          </button>
        )}
      </div>
      {rest.length > 0 && (
        <div id="ch-list-rest" className="ch-list ch-list-rest" hidden={!open}>
          {rest.map((g) => (
            <CrowdCard key={`${g.episode}-${g.guest}`} g={g} />
          ))}
        </div>
      )}
    </>
  );
}

/** A night or party at a club that has its own header (Lisa, 4 Dec 2026: the night pages get their club's new look - real
 *  photo, photo ticket, no halftone, no club polaroid). The club's colours and lettering, the night's name, the club's ticket. */
export function NightHeadSection({
  h,
  club,
  clubName,
  name,
  kind,
  address,
  years,
}: {
  h: ClubHead;
  club: string;
  clubName: string;
  name: string;
  kind: string;
  address: string;
  years: string;
}) {
  const bg = h.bg
    ? ({ "--ch-bg": `url(${h.bg.photo})`, "--ch-bg-phone": `url(${h.bg.phone})` } as CSSProperties)
    : undefined;
  return (
    <header className={`ch ch-${h.look} ch-night`} style={bg}>
      {h.bg && <div className="ch-bg" aria-hidden="true" />}
      <div className="ch-in">
        <div className="ch-main">
          <Link to="/explore/$slug" params={{ slug: club }} className="ch-back">
            &larr; {clubName}
          </Link>
          <p className="ch-label">
            ★ {kind} at {clubName}
          </p>
          <h1 className="ch-title">
            <TitleWords name={name} />
          </h1>
          <p className="ch-facts">
            At{" "}
            <Link to="/explore/$slug" params={{ slug: club }} className="ch-nm">
              {clubName}
            </Link>
            , {address} · the club {years}
          </p>
        </div>
        <div className="ch-side">
          <figure className="ch-pol ch-tix">
            <img
              src={h.polaroid.src}
              alt={h.polaroid.alt}
              width={h.polaroid.w}
              height={h.polaroid.h}
              fetchPriority="high"
            />
            <figcaption>
              <span className="ch-pol-name">{clubName}</span>
              <span className="ch-pol-line">{name}</span>
            </figcaption>
            <span className="ch-tix-stub" aria-hidden="true">
            </span>
          </figure>
        </div>
      </div>
      <p className="ch-credit">{h.credit}</p>
    </header>
  );
}
