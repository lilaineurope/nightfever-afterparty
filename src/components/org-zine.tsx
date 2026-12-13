import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { NamePile } from "@/components/name-pile";
import { EntityText } from "@/components/entity-text";
import { EntityLink } from "@/components/entity-link";
import { Timestamp } from "@/components/episode-player";
import { QuoteName } from "@/components/quote-name";
import { ProfileVideos } from "@/components/profile-videos";
import { OnTheShowList } from "@/components/said-wall";
import { storyWithScene } from "@/components/person-profile";
import { polaroidThumb } from "@/lib/polaroids";
import { episodeById, episodePath } from "@/data/episodes";
import type { PersonProfile } from "@/data/person-profiles";
import type { CardView, SaidBox } from "@/lib/card-view";
import type { SceneEvent } from "@/data/scene";

const h = "text-xs font-semibold uppercase tracking-[0.2em] text-pink";
type Faces = CardView["faces"];

/** ORGANISATION PAGES (Lisa, 13 Dec 2026, House of Magnifique: "need to do something stylish with organisations pages",
 *  then "option d but i want a family tree" and "d2"): the page is a photocopied zine front page. Masthead and dateline,
 *  then three columns - the lead photo (a real photo, credited), the story with one guest quote pulled out, and the family
 *  tree (house mother / father on top, a pink rail down to the children, each a polaroid with the name in its frame and the
 *  role beside it). Under it the other houses on the floor in a film strip, then Headlines (the story timeline with its
 *  scene moments), What the guests say (the other quotes) and Where to find them (rooms, clubs, balls) with the page's
 *  Connections. Nothing tilted; every name links to its page. Replaces the A–Z header and the person story box. */
export function OrgZine({ m, v, name, faces, more = [], events = [], crowd = [], side }: {
  m: PersonProfile & { house: NonNullable<PersonProfile["house"]> };
  v: NonNullable<CardView["house"]>;
  name: string;
  faces?: Faces;
  more?: SaidBox[];
  events?: SceneEvent[];
  crowd?: { slug: string; name: string }[];
  side?: ReactNode;
}) {
  const H = m.house;
  const pull = m.said[H.pull] ?? m.said[0];
  const quotes = m.said.filter((q) => q !== pull);
  const notes = more.filter((b) => !b.quote);
  const shown = new Set([...H.parents.map((x) => x[0]), ...H.children.map((x) => x[0]), ...H.houses, ...m.rooms, name]);
  // People the page knows about who aren't in the tree or the strip: the house's crowd ("also" names and Connections' People).
  const others = [...new Set([...(m.also?.names ?? []), ...m.liftedUp, ...crowd.map((p) => p.name)])].filter((n) => !shown.has(n));
  const first = m.first ?? name;
  return (
    <>
      <article className="zine" aria-labelledby="zine-title">
        <header className="zine-mast">
          <p className="zine-kicker">The AFTERPARTY · Organisation · {H.kind}</p>
          <p className="zine-title">{H.masthead}</p>
        </header>
        <div className="zine-dateline">
          <h1 id="zine-title" className="zine-name">{name}</h1>
          <span><EntityText text={H.where} self={name} /> · {H.when}</span>
          <span>{v.quotes} quote{v.quotes === 1 ? "" : "s"} · {v.episodes} AFTERPARTIES</span>
        </div>

        <div className="zine-front">
          {v.lead && (
            <figure className="zine-lead">
              <picture>
                {v.lead.phone && <source media="(max-width: 640px)" srcSet={v.lead.phone} />}
                <img src={v.lead.src} alt="" />
              </picture>
              <figcaption>{v.lead.credit}</figcaption>
            </figure>
          )}
          <div className="zine-story">
            <p className="zine-drop"><EntityText text={m.story} self={name} story /></p>
            {pull && <PullQuote q={pull} name={name} />}
          </div>
          <section className="zine-tree" aria-labelledby="zine-tree">
            <h2 id="zine-tree" className={h}>The family tree</h2>
            <ul className="zine-parents">
              {H.parents.map(([n, role]) => <TreeRow key={n} n={n} role={role} faces={faces} />)}
            </ul>
            {H.children.length > 0 && (
              <>
                <span className="zine-down" aria-hidden />
                <ul className="zine-kids">
                  {H.children.map(([n, role]) => <TreeRow key={n} n={n} role={role} faces={faces} />)}
                </ul>
              </>
            )}
          </section>
        </div>

        {H.houses.length > 0 && (
          <section className="mt-10" aria-labelledby="zine-houses">
            <h2 id="zine-houses" className={h}>The other houses on the floor</h2>
            <div className="zine-film">
              <NamePile names={H.houses} faces={faces} boxes uniform />
            </div>
          </section>
        )}

        <div className="zine-lower">
          <section aria-labelledby="zine-headlines">
            <h2 id="zine-headlines" className={h}>Headlines</h2>
            <ul className="zine-headlines">
              {storyWithScene(m.timeline, events).map((row, i) => row.ev ? (
                <li key={`ev-${row.ev.id}`}>
                  <span className="zine-yr">{row.ev.when}</span>
                  <span className="font-semibold"><EntityText text={row.ev.title} self={name} story /></span>{" "}
                  <span className="text-card-foreground/75"><EntityText text={row.ev.text} self={name} story /></span>
                </li>
              ) : (
                <li key={i}>
                  <span className="zine-yr">{row.t![0]}</span>
                  <EntityText text={row.t![1]} self={name} story />
                </li>
              ))}
            </ul>
          </section>
          <section aria-labelledby="zine-said">
            <h2 id="zine-said" className={h}>What the guests say</h2>
            <QuoteColumn said={quotes} name={name} />
            {notes.length > 0 && (
              <div className="mt-10">
                <h3 className={h}>Also on the show</h3>
                <OnTheShowList items={notes} name={name} bare />
              </div>
            )}
          </section>
          <section className="zine-side" aria-labelledby="zine-where">
            <h2 id="zine-where" className={h}>Where to find {first === name ? "it" : "them"}</h2>
            <NamePile names={m.rooms} faces={faces} boxes uniform kind="place" />
            {others.length > 0 && (
              <div className="mt-8">
                <h2 className={h}>Connections</h2>
                <NamePile names={others} faces={faces} boxes uniform />
              </div>
            )}
            {/* One "Connections" heading: when the crowd pile above already has it, the groups after it keep only their labels. */}
            {side && <div className={`mt-8 space-y-8 ${others.length > 0 ? "zine-conn-more" : ""}`}>{side}</div>}
          </section>
        </div>
      </article>
      {m.videos && m.videos.length > 0 && <ProfileVideos videos={m.videos} playlist={m.playlist} first={first} />}
    </>
  );
}

/** One person in the tree: their polaroid (name inside the frame, as everywhere) and their role in the house beside it. */
function TreeRow({ n, role, faces }: { n: string; role: string; faces?: Faces | undefined }) {
  return (
    <li>
      <NamePile names={[n]} faces={faces} boxes uniform />
      <span className="zine-role">
        <EntityLink name={n} className="zine-role-name">{n}</EntityLink>
        <span>{role}</span>
      </span>
    </li>
  );
}

function PullQuote({ q, name }: { q: PersonProfile["said"][number]; name: string }) {
  const ep = episodeById(q.episode);
  return (
    <blockquote className="zine-pull">
      <p>&ldquo;{q.quote}&rdquo;</p>
      <footer>
        <span>
          <QuoteName who={q.who} episodeId={q.episode} /> ·{" "}
          <Link to={episodePath(ep.id)} className="hover:text-pink">{`S${ep.season}E${ep.episode}${ep.part ?? ""}`}{q.who === ep.guest ? "" : ` · ${ep.guest}`}</Link>
        </span>
        {q.time && q.time !== "On camera" && <Timestamp episodeId={q.episode} time={q.time} />}
      </footer>
      <span className="sr-only">About {name}</span>
    </blockquote>
  );
}

/** The other quotes, one under the other, as the taped quote notes of every page (max 4, then a More button). */
function QuoteColumn({ said, name }: { said: PersonProfile["said"]; name: string }) {
  const [all, setAll] = useState(false);
  const shown = all ? said : said.slice(0, 4);
  return (
    <div className="mt-6 flex flex-col gap-10">
      {shown.map((s) => {
        const ep = episodeById(s.episode);
        const code = `S${ep.season}E${ep.episode}${ep.part ?? ""}`;
        const pol = polaroidThumb(s.episode, 240);
        return (
          <figure key={`${s.episode}-${s.time}`} className="relative border-2 border-[#111] bg-[#f6f0ea] p-5 pt-8 text-[#111] shadow-[5px_6px_0_#111]">
            <span aria-hidden="true" className="absolute -top-4 left-1/2 h-7 w-24 -translate-x-1/2 bg-[rgba(240,230,200,.9)] shadow" />
            {pol && <img src={pol} alt="" loading="lazy" className="absolute -right-4 -top-6 w-16 border-2 border-[#111] shadow-[3px_3px_0_#111]" />}
            <blockquote className="font-[family-name:var(--font-type)] text-[15px] leading-relaxed">
              {pol && <span aria-hidden="true" className="float-right -mr-2 ml-2 h-11 w-14" />}
              {s.context && <span className="mb-2 block font-[family-name:var(--font-mono-body)] text-[11px] uppercase leading-snug tracking-wide text-[#6b6460]">{s.context}</span>}
              &ldquo;{s.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-4 flex items-end justify-between gap-2 text-xs">
              <span className="font-semibold">
                <QuoteName who={s.who} episodeId={s.episode} />
                <br />
                <Link to={episodePath(ep.id)} className="font-normal text-[#555] hover:text-pink">{s.who === ep.guest ? code : `${code} · ${ep.guest}`}</Link>
              </span>
              {s.time && s.time !== "On camera" && <Timestamp episodeId={s.episode} time={s.time} />}
            </figcaption>
          </figure>
        );
      })}
      {said.length > 4 && (
        <p className="text-center">
          <button type="button" className="map-btn" aria-expanded={all} onClick={() => setAll(!all)}>
            {all ? "Fewer quotes ↑" : `${said.length - 4} more quotes ↓`}
          </button>
        </p>
      )}
      <span className="sr-only">Quotes about {name}</span>
    </div>
  );
}
