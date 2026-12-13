import { useState, type ReactNode } from "react";
import type { MusicPicture } from "@/data/person-profiles";
import { ShowText } from "@/components/show-text";
import { VideoScreen } from "@/components/video-screen";

/** One place a designer look was on show (Lisa, 13 Dec 2026, Marlene Dietrich's dress: "boxes per exhibition"). */
export type LookShow = { year: string; title: string; venue: string; city: string; dates: string; note?: string; href?: string };

/** A designer look as its own box (Lisa, 13 Dec 2026, Marlene Dietrich: "turn this whole information about the marlene dress
 *  into it's own box with pictures slides show and boxes per exhibition. show me options"). The story and facts come in as
 *  children; the prints play as a slideshow; every exhibition gets its own box. Three layouts to choose from:
 *  "a" slideshow beside the story, exhibitions as a row of tickets under both;
 *  "b" the slideshow wide on top, the story under it, the exhibitions on a timeline;
 *  "c" a catalogue page: the story across the top, slideshow left, exhibition wall labels stacked right. */
export function DressBox({ heading, pictures, shows, layout = "a", children }: { heading: string; pictures: MusicPicture[]; shows: LookShow[]; layout?: "a" | "b" | "c" | undefined; children: ReactNode }) {
  const shown = pictures.filter((p) => p.src);
  const title = (
    <h2 className="text-center font-[family-name:var(--font-flyer)] text-2xl uppercase tracking-wide text-foreground md:text-3xl">{heading}</h2>
  );
  if (layout === "b") {
    return (
      <section className="dress-box rounded-2xl border-2 border-[#111] bg-card p-5 shadow-[6px_7px_0_#111] md:p-8">
        {title}
        <div className="mx-auto mt-6 max-w-3xl"><Slides pictures={shown} wide /></div>
        <div className="mt-6">{children}</div>
        <ol className="dress-line mt-10">
          {shows.map((s) => (
            <li key={s.title} className="dress-line-item">
              <span className="dress-pin" aria-hidden="true" />
              <ShowCard s={s} kind="line" />
            </li>
          ))}
        </ol>
      </section>
    );
  }
  if (layout === "c") {
    return (
      <section className="dress-box dress-c rounded-2xl border-2 border-[#111] bg-[#111] p-5 shadow-[6px_7px_0_#e6007e] md:p-8">
        <h2 className="text-center font-[family-name:var(--font-flyer)] text-2xl uppercase tracking-wide md:text-3xl">{heading}</h2>
        <div className="dress-dark mt-4">{children}</div>
        <div className="mt-8 grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <Slides pictures={shown} dark />
          <div className="flex flex-col gap-4">
            <p className="font-[family-name:var(--font-mono-body)] text-xs uppercase tracking-[0.2em] text-pink">On show</p>
            {shows.map((s) => <ShowCard key={s.title} s={s} kind="label" />)}
          </div>
        </div>
      </section>
    );
  }
  return (
    <section className="dress-box rounded-2xl border-2 border-[#111] bg-card p-5 shadow-[6px_7px_0_#111] md:p-8">
      {title}
      <div className="mt-6 grid items-start gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <Slides pictures={shown} />
        <div className="dress-left">{children}</div>
      </div>
      <p className="mt-10 text-center font-[family-name:var(--font-mono-body)] text-xs uppercase tracking-[0.2em] text-pink">Where the dress has been</p>
      <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {shows.map((s) => <ShowCard key={s.title} s={s} kind="ticket" />)}
      </div>
    </section>
  );
}

/** The film about the look in its own video box under the look's box (Lisa, 13 Dec 2026, Marlene Dietrich: "put a video box
 *  with the arte documentary underneath"). Nothing loads from YouTube until a visitor presses play. */
export function LookFilm({ film }: { film: { id: string; title: string; note?: string } }) {
  const [on, setOn] = useState(false);
  const [gone, setGone] = useState(false);
  if (gone) return null;
  return (
    <section aria-label={film.title} className="dress-film rounded-2xl border-2 border-[#111] bg-[#111] p-5 shadow-[6px_7px_0_#e6007e] md:p-8">
      <p className="text-center font-[family-name:var(--font-mono-body)] text-xs uppercase tracking-[0.2em] text-pink">The film</p>
      <h2 className="mt-2 text-center font-[family-name:var(--font-flyer)] text-xl uppercase tracking-wide text-[#f5f1ea] md:text-2xl">{film.title}</h2>
      {film.note && <p className="mx-auto mt-3 max-w-2xl text-center text-sm text-[#d9d3cb]">{film.note}</p>}
      <div className="mx-auto mt-6 max-w-3xl">
        <div className="nf-35-strip">
          <div className="lit-jbx-screen">
            {on ? (
              <VideoScreen vid={film.id} title={film.title} onEnd={() => setOn(false)} onFail={() => setGone(true)} />
            ) : (
              <button type="button" className="lit-jbx-press" onClick={() => setOn(true)} aria-label={`Play the film: ${film.title}`}>
                <span className="lit-jbx-k">Watch the film</span>
                <span className="lit-jbx-play" aria-hidden>▶</span>
                <span className="lit-jbx-nm">{film.title}</span>
              </button>
            )}
          </div>
          <span className="nf-35-edge" aria-hidden="true"><span>▸ 12A</span><span>NIGHT FEVER 400</span><span>▸ 13</span></span>
        </div>
      </div>
    </section>
  );
}

/** The prints one at a time: ← → buttons, the dots, a strip of small ones to jump to; arrow keys work when it has focus. */
function Slides({ pictures, wide = false, dark = false }: { pictures: MusicPicture[]; wide?: boolean; dark?: boolean }) {
  const [i, setI] = useState(0);
  const n = pictures.length;
  if (n === 0) return null;
  const go = (d: number) => setI((x) => (x + d + n) % n);
  const p = pictures[i]!;
  return (
    <div
      className={`dress-slides ${dark ? "dress-slides-dark" : ""}`}
      tabIndex={0}
      role="region"
      aria-roledescription="slideshow"
      aria-label="Pictures of the dress"
      onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}
    >
      <figure className="dress-slide">
        <div className={`dress-frame ${wide ? "dress-frame-wide" : ""}`}>
          <img src={p.src} alt={p.caption} decoding="async" />
          {n > 1 && (
            <>
              <button type="button" className="dress-arrow dress-prev" onClick={() => go(-1)} aria-label="Previous picture">←</button>
              <button type="button" className="dress-arrow dress-next" onClick={() => go(1)} aria-label="Next picture">→</button>
            </>
          )}
          <span className="dress-count">{i + 1} / {n}</span>
        </div>
        <figcaption className="mt-3 text-sm">
          <span className="block">{p.caption}</span>
          <span className="pg-credit">Picture: <ShowText text={p.credit} /></span>
        </figcaption>
      </figure>
      {n > 1 && (
        <div className="dress-thumbs">
          {pictures.map((q, j) => (
            <button key={q.src} type="button" onClick={() => setI(j)} aria-label={`Picture ${j + 1}: ${q.caption}`} aria-current={j === i} className={j === i ? "on" : ""}>
              <img src={q.src} alt="" loading="lazy" decoding="async" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function ShowCard({ s, kind }: { s: LookShow; kind: "ticket" | "line" | "label" }) {
  const name = s.href ? (
    <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-pink">{s.title} <span aria-hidden="true">↗</span></a>
  ) : s.title;
  if (kind === "label") {
    return (
      <div className="dress-label">
        <p className="font-[family-name:var(--font-flyer)] text-3xl leading-none text-pink">{s.year}</p>
        <p className="mt-2 font-[family-name:var(--font-flyer)] text-lg uppercase leading-tight">{name}</p>
        <p className="mt-1 text-sm">{s.venue}, {s.city}</p>
        <p className="mt-1 font-[family-name:var(--font-mono-body)] text-xs text-[#6b6460]">{s.dates}</p>
        {s.note && <p className="mt-2 text-sm text-card-foreground/85">{s.note}</p>}
      </div>
    );
  }
  if (kind === "line") {
    return (
      <div className="dress-stop">
        <p className="font-[family-name:var(--font-mono-body)] text-xs uppercase tracking-[0.15em] text-pink">{s.year} · {s.city}</p>
        <p className="mt-1 font-[family-name:var(--font-flyer)] text-base uppercase leading-tight">{name}</p>
        <p className="mt-1 text-sm">{s.venue}</p>
        <p className="mt-1 font-[family-name:var(--font-mono-body)] text-xs text-[#6b6460]">{s.dates}</p>
        {s.note && <p className="mt-2 text-sm text-card-foreground/85">{s.note}</p>}
      </div>
    );
  }
  return (
    <div className="dress-ticket">
      <div className="dress-ticket-top">
        <span className="font-[family-name:var(--font-flyer)] text-2xl leading-none">{s.year}</span>
        <span className="font-[family-name:var(--font-mono-body)] text-[11px] uppercase tracking-[0.15em]">{s.city}</span>
      </div>
      <div className="p-4">
        <p className="font-[family-name:var(--font-flyer)] text-base uppercase leading-tight">{name}</p>
        <p className="mt-1 text-sm">{s.venue}</p>
        <p className="mt-1 font-[family-name:var(--font-mono-body)] text-xs text-[#6b6460]">{s.dates}</p>
        {s.note && <p className="mt-2 text-sm text-card-foreground/85">{s.note}</p>}
      </div>
    </div>
  );
}
