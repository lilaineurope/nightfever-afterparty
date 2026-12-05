import { useEffect, useState } from "react";
import type { ClubSlide } from "@/data/club-slideshows";

const h = "text-xs font-semibold uppercase tracking-[0.2em] text-pink";

/** "<Club> in pictures" (Lisa, 6 Dec 2026, under the On film box): one big picture at a time with its caption and credit,
 *  arrows and dots to step through, and a slow turn of its own that stops as soon as someone clicks or hovers. */
export function ClubSlideshow({ slides, name }: { slides: ClubSlide[]; name: string }) {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  const [hover, setHover] = useState(false);
  const n = slides.length;
  useEffect(() => {
    if (!auto || hover || n < 2) return;
    const t = setInterval(() => setI((x) => (x + 1) % n), 5000);
    return () => clearInterval(t);
  }, [auto, hover, n]);
  useEffect(() => {
    if (n < 2) return;
    const next = new Image();
    next.src = slides[(i + 1) % n]!.src;
  }, [i, n, slides]);
  if (!n) return null;
  const go = (d: number) => {
    setAuto(false);
    setI((x) => (x + d + n) % n);
  };
  const s = slides[i]!;
  return (
    <section
      aria-labelledby="club-pictures"
      aria-roledescription="carousel"
      className="club-slides rounded-2xl border-2 border-[#111] bg-[#111] p-4 text-[#f3ede2] shadow-[6px_7px_0_#111] sm:p-6"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(-1);
        if (e.key === "ArrowRight") go(1);
      }}
    >
      <h2 id="club-pictures" className={`${h} text-center`}>
        {name} in pictures
      </h2>
      <figure className="mt-4" aria-roledescription="slide" aria-label={`${i + 1} of ${n}`}>
        <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-black">
          {/* Only the picture on show loads; the next one is fetched in the background (light on phones). */}
          <img
            key={s.src}
            src={s.src}
            alt={s.alt}
            decoding="async"
            className="club-slide-in absolute inset-0 m-auto max-h-full max-w-full object-contain"
          />
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous picture"
            className="absolute left-2 top-1/2 h-11 w-11 -translate-y-1/2 border-2 border-[#f3ede2] bg-[#111]/70 text-xl font-bold hover:bg-pink"
          >
            &larr;
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next picture"
            className="absolute right-2 top-1/2 h-11 w-11 -translate-y-1/2 border-2 border-[#f3ede2] bg-[#111]/70 text-xl font-bold hover:bg-pink"
          >
            &rarr;
          </button>
        </div>
        <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 font-sans text-sm">
          <span className="font-semibold">{s.caption}</span>
          <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-[11px] text-[#bdb4a5] hover:text-pink">
            {s.credit}, via its source &rarr;
          </a>
        </figcaption>
      </figure>
      <div className="mt-3 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Pictures">
        {slides.map((x, k) => (
          <button
            key={x.src}
            type="button"
            role="tab"
            aria-selected={k === i}
            aria-label={`Picture ${k + 1}: ${x.caption}`}
            onClick={() => {
              setAuto(false);
              setI(k);
            }}
            className={`h-2.5 w-2.5 rounded-full border border-[#f3ede2] ${k === i ? "bg-pink" : "bg-transparent hover:bg-[#f3ede2]/50"}`}
          />
        ))}
      </div>
    </section>
  );
}
