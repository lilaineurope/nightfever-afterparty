import { Fragment, type CSSProperties } from "react";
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
}: Props) {
  const guests = (crowd?.told ?? []).filter((t) => t.pol).slice(0, 6);
  const more = Math.max(0, (crowd?.told.length ?? 0) - guests.length);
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
      <img
        src={h.polaroid.src}
        alt={h.polaroid.alt}
        width={h.polaroid.w}
        height={h.polaroid.h}
        fetchPriority="high"
      />
      <figcaption>
        <span className="ch-pol-name">{name}</span>
        <span className="ch-pol-line">{h.polaroid.line}</span>
        {mentions > 0 && (
          <span className="ch-rf">
            <b>{mentions}</b> mentions · <i>{eps}</i> AFTERPARTIES
          </span>
        )}
      </figcaption>
      <span className="ch-tix-stub" aria-hidden="true">
        {rank && (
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
          <Link to="/inside-the-clubs" className="ch-back">
            &larr; All the clubs
          </Link>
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
          {rank && (
            <p className="ch-label">
              ★ Club · #{rank.rank} most talked about of {rank.of}
            </p>
          )}
          <p className="ch-facts">
            {h.stamp ? `Open ${years}` : `${where} · ${years}`}
            <br />
            Talked about in {eps} AFTERPARTIES · {mentions} mentions
          </p>
          <p className="ch-story">
            {h.intro.map((s, i) => (
              <span key={i} className={i > 0 ? "ch-s2" : undefined}>
                {i > 0 ? " " : ""}
                <EntityText text={s} self={name} />
              </span>
            ))}
          </p>
          <div className="ch-btns">
            {songs ? (
              <Link to="/jukebox" search={{ club: slug }} className="ch-listen">
                ▶ Listen<span className="ch-wide"> · A night at {name}</span> · {songs} songs
              </Link>
            ) : null}
            <ShareButton path={`/explore/${slug}`} title={name} className="ch-share" />
          </div>
          <blockquote className="ch-q">
            <p>&ldquo;{q.quote}&rdquo;</p>
            <footer>
              - <QuoteName who={q.who} episodeId={q.episode} className="ch-nm" /> ·{" "}
              <Link to={episodePath(q.episode as never)} className="ch-ep">
                {q.code}
              </Link>{" "}
              <Timestamp episodeId={q.episode} time={q.time} /> · {q.on}
            </footer>
          </blockquote>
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
          <div className="ch-list">
            {guests.map((g) => (
              <Link
                key={`${g.episode}-${g.guest}`}
                to={episodePath(g.episode as never)}
                className="ch-gp"
              >
                <img src={g.pol} alt="" width={240} height={240} loading="lazy" />
                <span className="ch-gp-name">
                  {g.guest.replace("Chi Chi Valenti & Johnny Dynell", "Chi Chi & Johnny")}
                </span>
                <span className="ch-gp-line">
                  {g.code.replace(/^S(\d+)E(\d+)$/, "S$1 E$2")} · {g.mentions}{" "}
                  {g.mentions === 1 ? "mention" : "mentions"}
                </span>
              </Link>
            ))}
            {more > 0 && (
              <a href="#who-else" className="ch-more">
                + {more} more
                <br />
                AFTERPARTIES &rarr;
              </a>
            )}
          </div>
          {h.look === "studio-54" && (
            <svg
              className="ch-rope"
              viewBox="0 0 1200 120"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="ch-vel" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#e2324a" />
                  <stop offset=".45" stopColor="#9c0f24" />
                  <stop offset="1" stopColor="#4a0510" />
                </linearGradient>
                <linearGradient id="ch-brass" x1="0" x2="1">
                  <stop offset="0" stopColor="#7a5a17" />
                  <stop offset=".35" stopColor="#f6dc8c" />
                  <stop offset=".6" stopColor="#c79a35" />
                  <stop offset="1" stopColor="#6d4f12" />
                </linearGradient>
              </defs>
              <path
                d="M70 52 C 330 125, 470 125, 600 60 C 730 125, 870 125, 1130 52"
                fill="none"
                stroke="#2a0207"
                strokeWidth="20"
                strokeLinecap="round"
                opacity=".5"
                transform="translate(0,6)"
              />
              <path
                d="M70 52 C 330 125, 470 125, 600 60 C 730 125, 870 125, 1130 52"
                fill="none"
                stroke="url(#ch-vel)"
                strokeWidth="16"
                strokeLinecap="round"
              />
              <g fill="url(#ch-brass)">
                <rect x="60" y="44" width="20" height="80" rx="4" />
                <circle cx="70" cy="40" r="14" />
                <rect x="590" y="52" width="20" height="72" rx="4" />
                <circle cx="600" cy="48" r="14" />
                <rect x="1120" y="44" width="20" height="80" rx="4" />
                <circle cx="1130" cy="40" r="14" />
              </g>
            </svg>
          )}
        </div>
      )}
      <p className="ch-credit">{h.credit}</p>
    </header>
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
