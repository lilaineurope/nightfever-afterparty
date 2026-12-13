import { useCallback, useEffect, useState, type ReactNode } from "react";
import { EntityText } from "@/components/entity-text";
import { ShowText } from "@/components/show-text";
import type { MusicPicture } from "@/data/person-profiles";

const h = "text-xs font-semibold uppercase tracking-[0.2em] text-pink";

/** "<first> in pictures" on music pages (Lisa, 12 Dec 2026: "add ... a picture gallery to the music page, test with poptarts
 *  page"): real pictures only (sleeves' backs, labels, press sheets, flyers, photos), each a print with a white border and its
 *  caption and source under it; a press opens it big, with ← → to the next one and Esc to close. Nothing tilted. */
export function PictureGallery({ pictures, first, self, heading, children }: { pictures: MusicPicture[]; first: string; self: string; heading?: string; children?: ReactNode }) {
  const shown = pictures.filter((p) => p.src);
  const [open, setOpen] = useState<number | null>(null);
  const go = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + shown.length) % shown.length)), [shown.length]);
  useEffect(() => {
    if (open === null) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", key);
    const was = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", key);
      document.body.style.overflow = was;
    };
  }, [open, go]);
  if (shown.length === 0) return null;
  const big = open === null ? null : shown[open];
  return (
    <section aria-labelledby="in-pictures">
      <h2 id="in-pictures" className={`${h} text-center`}>{heading ?? `${first} in pictures`}</h2>
      {children}
      <ul className="pg-grid mt-8">
        {shown.map((p, i) => (
          <li key={p.file}>
            <figure className="pg-print">
              <button type="button" className="pg-open" onClick={() => setOpen(i)} aria-label={`See it big: ${p.record ? `${p.record} - ` : ""}${p.caption}`}>
                <img src={p.src} alt={p.caption} loading="lazy" decoding="async" />
              </button>
              <figcaption>
                <span className="pg-cap">{p.record && <b className="pg-rec">{p.record}</b>}<EntityText text={p.caption} self={self} /></span>
                <span className="pg-credit">Picture: <ShowText text={p.credit} /></span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      {big && (
        <div className="pg-light" role="dialog" aria-modal="true" aria-label={big.caption} onClick={() => setOpen(null)}>
          <figure className="pg-light-fig" onClick={(e) => e.stopPropagation()}>
            <img src={big.src} alt={big.caption} />
            <figcaption>
              <span className="pg-cap">{big.record && <b className="pg-rec">{big.record}</b>}<EntityText text={big.caption} self={self} /></span>
              <span className="pg-credit">Picture: <ShowText text={big.credit} /> · {open! + 1} of {shown.length}</span>
            </figcaption>
            {shown.length > 1 && (
              <>
                <button type="button" className="pg-nav pg-prev" onClick={() => go(-1)} aria-label="The picture before">←</button>
                <button type="button" className="pg-nav pg-next" onClick={() => go(1)} aria-label="The next picture">→</button>
              </>
            )}
            <button type="button" className="pg-close" onClick={() => setOpen(null)} aria-label="Close">×</button>
          </figure>
        </div>
      )}
    </section>
  );
}
