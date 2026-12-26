import { useEffect, useRef, useState, type ReactNode } from "react";
import { EntityText } from "@/components/entity-text";
import { VideoScreen } from "@/components/video-screen";
import { toSeconds } from "@/lib/time";
import type { MemoriamLook } from "@/data/memoriam";
import { SLOTS } from "@/data/fashion-slots";
import type { InstagramPost } from "@/components/instagram-box";
import { TellMe } from "@/components/tell-me";

const h = "text-xs font-semibold uppercase tracking-[0.2em] text-pink";

/** "<first>'s looks" (Lisa, 13 Dec 2026, Leigh Bowery: "collect all looks, projects, parties, everything you can find"): a
 *  lookbook of the looks we can date and source, each a typed card - no drawn or made-up pictures of a designer look (the
 *  real photos belong to their photographers). Click and expand like every box (Lisa, 5 Dec 2026): a look opens under its
 *  row with its story and, where it was filmed, the film at that moment - nothing loads from YouTube until a visitor
 *  presses play. */
export function LooksBox({ looks, first, self, instagram }: { looks: MemoriamLook[]; first: string; self: string; instagram?: { account: string; by?: string | undefined; posts: InstagramPost[] } | undefined }) {
  const [open, setOpen] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  // How many cards stand in a row (the grid below: 2, sm 3, lg 4 - or 5 for exactly five looks, so none stands alone), so an opened look shows under the END of its row.
  const wide = looks.length === 5 ? 5 : 4;
  const [cols, setCols] = useState(wide);
  useEffect(() => {
    const lg = window.matchMedia("(min-width: 1024px)");
    const sm = window.matchMedia("(min-width: 640px)");
    const set = () => setCols(lg.matches ? wide : sm.matches ? 3 : 2);
    set();
    lg.addEventListener("change", set);
    sm.addEventListener("change", set);
    return () => {
      lg.removeEventListener("change", set);
      sm.removeEventListener("change", set);
    };
  }, [wide]);
  if (looks.length === 0) return null;
  const rowEnd = open === null ? -1 : Math.min(looks.length - 1, Math.floor(open / cols) * cols + cols - 1);
  const pick = (i: number) => {
    setPlaying(false);
    setOpen(open === i ? null : i);
  };
  const cur = open === null ? null : looks[open];
  const whole = looks.some((l) => l.picture?.whole);
  return (
    <section aria-labelledby="their-looks" className="border-2 border-[#111] bg-[#fbf8f1] p-6 shadow-[6px_7px_0_#111] max-sm:p-4">
      <h2 id="their-looks" className={`${h} text-center`}>{first}'s looks</h2>
      <LookSlides looks={looks} first={first} instagram={instagram} onOpen={(i) => {
        setPlaying(false);
        setOpen(i);
        requestAnimationFrame(() => document.getElementById(`look-card-${i}`)?.scrollIntoView({ behavior: "smooth", block: "center" }));
      }} />
      <ol className={`mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 ${wide === 5 ? "lg:grid-cols-5" : "lg:grid-cols-4"}`}>
        {looks.map((l, i) => {
          // The photo fills the card behind the words, or stands whole above them (`whole`: photos we may not crop).
          const behind = Boolean(l.picture?.src && !l.picture.whole);
          return (
          <li key={l.name} className="contents">
            <button
              id={`look-card-${i}`}
              type="button"
              onClick={() => pick(i)}
              aria-expanded={open === i}
              className={`group relative flex flex-col overflow-hidden ${behind ? "min-h-[13rem]" : ""} border-2 border-[#111] bg-white text-left shadow-[4px_5px_0_#111] transition-transform hover:-translate-y-0.5 ${open === i ? "outline outline-4 outline-pink" : ""}`}
            >
              {/* The real photo of the look behind its card (Lisa, 13 Dec 2026), darkened at the bottom so the words read. */}
              {behind && l.picture && (
                <>
                  <img
                    src={l.picture.src}
                    alt={l.picture.alt}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    style={{ objectPosition: l.picture.focus ?? "center 25%" }}
                  />
                  <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10" />
                </>
              )}
              <span className="relative block h-2 flex-none bg-pink" aria-hidden="true" />
              {l.picture?.src && !behind && (
                <span className="relative block aspect-[3/4] w-full flex-none border-b-2 border-[#111] bg-[#1c1c1c]">
                  <img src={l.picture.src} alt={l.picture.alt} loading="lazy" className="absolute inset-0 h-full w-full object-contain" />
                </span>
              )}
              {/* Beside whole photos, a look we only have on film gets a black screen of the same size. */}
              {whole && l.video && !l.picture?.src && (
                <span aria-hidden="true" className="flex aspect-[3/4] w-full flex-none flex-col items-center justify-center gap-3 border-b-2 border-[#111] bg-[#111] text-[#f5f1ea]">
                  <span className="flex h-14 w-14 items-center justify-center border-2 border-[#f5f1ea] bg-pink pl-1 text-xl">▶</span>
                  <span className="font-[family-name:var(--font-mono-body)] text-[10px] uppercase tracking-[0.18em]">See it on film</span>
                </span>
              )}
              <span className="relative flex flex-1 flex-col p-3">
                <span className={`flex items-baseline justify-between gap-2 font-[family-name:var(--font-mono-body)] text-[10px] uppercase tracking-[0.18em] ${behind ? "text-white/85" : "text-[#6b6460]"}`}>
                  <span>Look {String(i + 1).padStart(2, "0")}</span>
                  {l.video && !(whole && !l.picture?.src) && <span className="text-pink">▶<span className="max-sm:hidden"> on film</span></span>}
                </span>
                <span className={`mt-1 font-[family-name:var(--font-flyer)] text-2xl leading-none ${behind ? "text-white" : "text-[#111]"}`}>{l.year}</span>
                <span className={`block text-[14px] font-semibold leading-snug group-hover:text-pink ${behind ? "mt-auto pt-2 text-white" : "mt-2 text-[#111]"}`}>{l.name}</span>
                {l.made && <span className={`block pt-2 text-[11px] leading-snug ${behind ? "text-white/80" : "mt-auto text-[#6b6460]"}`}>{l.made}</span>}
              </span>
            </button>
            {i === rowEnd && open !== null && cur && (
              <div className="col-span-full grid gap-5 border-2 border-[#111] bg-white p-4 shadow-[5px_6px_0_#111] md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
                <div>
                  <p className="font-[family-name:var(--font-mono-body)] text-[11px] uppercase tracking-[0.18em] text-[#6b6460]">
                    Look {String(open + 1).padStart(2, "0")} · {cur.year}
                  </p>
                  <h3 className="mt-1 font-[family-name:var(--font-flyer)] text-xl uppercase leading-tight text-[#111]">{cur.name}</h3>
                  <p className="mt-3 text-sm text-card-foreground/85"><EntityText text={cur.text} self={self} /></p>
                  <dl className="mt-3 space-y-1 text-sm">
                    {cur.made && <Fact k="Made by"><EntityText text={cur.made} self={self} /></Fact>}
                    {cur.where && <Fact k="Worn at"><EntityText text={cur.where} self={self} /></Fact>}
                  </dl>
                  {/* The pieces, rail by rail as the Wardrobe hangs them (Lisa, 13 Dec 2026: "start building the wardrobe"). */}
                  {cur.pieces && cur.pieces.length > 0 && (
                    <div className="mt-4">
                      <p className="font-[family-name:var(--font-mono-body)] text-[11px] uppercase tracking-[0.18em] text-[#6b6460]">The pieces</p>
                      <ul className="mt-2 space-y-1.5 text-sm">
                        {SLOTS.flatMap((sl) => cur.pieces!.filter((x) => x.slot === sl.id).map((x) => (
                          <li key={`${sl.id}-${x.label}`} className="flex items-baseline gap-2">
                            <span aria-hidden="true" className="inline-block h-3 w-3 flex-none translate-y-0.5 border border-[#111]" style={{ background: x.hex ?? "repeating-linear-gradient(45deg,#fff 0 3px,#ddd 3px 6px)" }} />
                            <span className="text-card-foreground">{x.label}</span>
                            <span className="font-type text-[11px] text-[#777]">· {sl.label}</span>
                          </li>
                        )))}
                      </ul>
                    </div>
                  )}
                  {cur.source && <p className="mt-3 font-type text-[11px] text-[#777]">Source: {cur.source}</p>}
                  {cur.picture?.src && cur.video && <p className="mt-1 font-type text-[11px] text-[#777]">Photo: {cur.picture.credit}</p>}
                </div>
                {cur.video ? (
                  <div className="nf-35-strip">
                    <div className="lit-jbx-screen">
                      {playing ? (
                        <VideoScreen vid={cur.video.id} title={cur.video.title} start={cur.video.start ? toSeconds(cur.video.start) : undefined} onEnd={() => setPlaying(false)} onFail={() => setPlaying(false)} />
                      ) : (
                        <button type="button" className="lit-jbx-press" onClick={() => setPlaying(true)} aria-label={`Play the video: ${cur.video.title}`}>
                          <span className="lit-jbx-k">See the look</span>
                          <span className="lit-jbx-play" aria-hidden>▶</span>
                          <span className="lit-jbx-nm">{cur.video.title}</span>
                        </button>
                      )}
                    </div>
                  </div>
                ) : cur.picture?.src ? (
                  <figure className="self-start border-2 border-[#111] bg-white p-2 shadow-[4px_5px_0_#111]">
                    <img src={cur.picture.src} alt={cur.picture.alt} loading="lazy" className="max-h-[28rem] w-full object-contain" />
                    <figcaption className="mt-1 font-type text-[11px] text-[#777]">Photo: {cur.picture.credit}</figcaption>
                  </figure>
                ) : (
                  <p className="self-center text-center font-type text-sm text-[#777]">
                    No film of this look that we can show yet. Have a photo you took? <TellMe about={`A photo of ${cur.name}`}>Tell us</TellMe>.
                  </p>
                )}
              </div>
            )}
          </li>
          );
        })}
      </ol>
    </section>
  );
}

function Fact({ k, children }: { k: string; children: ReactNode }) {
  return (
    <div>
      <dt className="inline font-[family-name:var(--font-mono-body)] text-[11px] uppercase tracking-wide text-[#6b6460]">{k} </dt>
      <dd className="inline text-foreground">{children}</dd>
    </div>
  );
}

/** Every still and photo of the looks as one slide show (Lisa, 14 Dec 2026, Leigh Bowery: "turn all still and pictures into a
 *  picture slide show"): one big picture at a time on black, ← → and the arrow keys, a strip of small ones to jump to, and it
 *  moves on by itself every few seconds until a visitor touches it (never for visitors who ask for less motion). "Open this
 *  look" opens the look's own card in the lookbook below.
 *  The Instagram posts follow the photos (Lisa, 14 Dec 2026: "can't we show the pictures from instagram?"), each in Instagram's
 *  own embed - the pictures stay on Instagram, credited to the account, never copied. A post's embed loads as soon as its
 *  slide is reached (Lisa, 17 Dec 2026, picked "Load them when reached": "can't we show the actual photo?"); nothing loads
 *  from Instagram while a visitor only looks at the photos. The slide show only plays the photos by itself. */
type Slide =
  | { kind: "look"; l: MemoriamLook; i: number; src: string }
  | { kind: "ig"; p: InstagramPost };
function LookSlides({ looks, first, instagram, onOpen }: { looks: MemoriamLook[]; first: string; instagram?: { account: string; by?: string | undefined; posts: InstagramPost[] } | undefined; onOpen: (i: number) => void }) {
  const photos: Slide[] = looks.flatMap((l, i) => (l.picture?.src ? [{ kind: "look" as const, l, i, src: l.picture.src }] : []));
  const shown: Slide[] = [...photos, ...(instagram?.posts ?? []).map((p) => ({ kind: "ig" as const, p }))];
  const [at, setAt] = useState(0);
  const [auto, setAuto] = useState(true);
  const strip = useRef<HTMLDivElement>(null);
  const n = shown.length;
  const np = photos.length;
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setAuto(false);
  }, []);
  useEffect(() => {
    if (!auto || np < 2) return;
    const t = window.setTimeout(() => setAt((x) => (x + 1) % np), 4500);
    return () => window.clearTimeout(t);
  }, [auto, at, np]);
  useEffect(() => {
    const box = strip.current;
    const b = box?.children[at] as HTMLElement | undefined;
    if (box && b) box.scrollTo({ left: b.offsetLeft - box.clientWidth / 2 + b.clientWidth / 2, behavior: "smooth" });
  }, [at]);
  if (n === 0) return null;
  const go = (d: number) => {
    setAuto(false);
    setAt((x) => (x + d + n) % n);
  };
  const cur = shown[at]!;
  const account = instagram?.account ?? "";
  return (
    <div
      className="look-slides mt-6"
      tabIndex={0}
      role="region"
      aria-roledescription="slideshow"
      aria-label={`Pictures of ${first}'s looks`}
      onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}
    >
      <figure className="look-slides-figure">
        <div className={`look-slides-frame ${cur.kind === "ig" ? "look-slides-frame-ig" : ""}`}>
          {cur.kind === "look" ? (
            <img key={cur.src} src={cur.src} alt={cur.l.picture!.alt} decoding="async" />
          ) : (
            <>
              <span className="look-slides-ig-wait" aria-hidden="true">Loading the post from Instagram…</span>
              <iframe
                key={cur.p.id}
                src={`https://www.instagram.com/p/${cur.p.id}/embed/captioned/`}
                title={`${cur.p.label} - a post by @${account} on Instagram`}
                className="look-slides-ig"
                allowTransparency
              />
            </>
          )}
          <button type="button" className="dress-arrow dress-prev" onClick={() => go(-1)} aria-label="Previous picture">←</button>
          <button type="button" className="dress-arrow dress-next" onClick={() => go(1)} aria-label="Next picture">→</button>
          <span className="dress-count">{at + 1} / {n}</span>
          {cur.kind === "look" && np > 1 && (
            <button type="button" className="look-slides-auto" onClick={() => setAuto(!auto)} aria-label={auto ? "Stop the slide show" : "Play the slide show"}>
              {auto ? "❚❚" : "▶"}
            </button>
          )}
        </div>
        {cur.kind === "look" ? (
          <figcaption className="look-slides-caption">
            <span className="look-slides-k">Look {String(cur.i + 1).padStart(2, "0")} · {cur.l.year}</span>
            <span className="look-slides-name">{cur.l.name}</span>
            <button type="button" className="look-slides-open" onClick={() => { setAuto(false); onOpen(cur.i); }}>Open this look ↓</button>
            <span className="look-slides-credit">Picture: {cur.l.picture!.credit}</span>
          </figcaption>
        ) : (
          <figcaption className="look-slides-caption">
            <span className="look-slides-k">From @{account} on Instagram</span>
            <span className="look-slides-name">{cur.p.label}</span>
            <a className="look-slides-open" href={`https://www.instagram.com/p/${cur.p.id}/`} target="_blank" rel="noopener">Open on Instagram ↗</a>
            {instagram?.by && <span className="look-slides-credit">{instagram.by}. The picture stays on Instagram.</span>}
          </figcaption>
        )}
      </figure>
      <div className="look-slides-thumbs" ref={strip}>
        {shown.map((q, j) =>
          q.kind === "look" ? (
            <button key={q.src} type="button" onClick={() => { setAuto(false); setAt(j); }} aria-label={`Picture ${j + 1}: ${q.l.name}`} aria-current={j === at} className={j === at ? "on" : ""}>
              <img src={q.src} alt="" loading="lazy" decoding="async" style={q.l.picture!.whole ? { objectFit: "contain" } : { objectPosition: q.l.picture!.focus ?? "center 25%" }} />
            </button>
          ) : (
            <button key={q.p.id} type="button" onClick={() => { setAuto(false); setAt(j); }} aria-label={`Instagram post ${j + 1}: ${q.p.label}`} aria-current={j === at} className={`look-slides-thumb-ig ${j === at ? "on" : ""}`}>
              <span>IG</span>
            </button>
          ),
        )}
      </div>
    </div>
  );
}
