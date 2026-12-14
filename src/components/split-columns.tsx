import { isValidElement, useEffect, useRef, useState, type ReactNode } from "react";
import { LevelTrim } from "@/components/level-columns";

/** A piece of a long pile (People, rooms & nights...) that may sit in the other column from the piece before it. When it
 *  does, its column shows `head` again above it, so the reader still knows what the boxes are. */
export function PileChunk({ children }: { head: ReactNode; children: ReactNode }) {
  return <>{children}</>;
}

/** A long list cut into pieces of `size`, so the story box can balance its columns by moving part of a pile (Lisa, 13 Dec
 *  2026: "you need to adjust the balance of the collums"). The first piece carries the heading; the rest are PileChunks. */
export function pileChunks<T>(key: string, items: T[], size: number, head: ReactNode, render: (part: T[], first: boolean) => ReactNode): ReactNode[] {
  const out: ReactNode[] = [];
  for (let i = 0; i < items.length; i += size) {
    const part = items.slice(i, i + size);
    out.push(
      i === 0 ? (
        <div key={key}>{render(part, true)}</div>
      ) : (
        <PileChunk key={`${key}-${i}`} head={head}>
          {render(part, false)}
        </PileChunk>
      ),
    );
  }
  return out;
}

const SPLIT_COST = 120;

const contHead = (b: ReactNode): ReactNode | null =>
  isValidElement(b) && b.type === PileChunk ? ((b.props as { head: ReactNode }).head ?? null) : null;

/** The story box's two LEVEL columns on living person and In memoriam pages (Lisa, 9 Dec 2026: "make sure the two columns
 *  are balanced, if one is longer than the other, then move a section to the other side"; 13 Dec 2026, Keith Haring, after
 *  rooms & nights became one box: "works and more move to the right column"). The story always opens the left column;
 *  every other section may go to either side, and each column keeps the sections in reading order. A long pile comes in
 *  pieces (pileChunks): its first part may stay left and the rest go right (never back), and a piece that starts a column
 *  away from its pile repeats the pile's heading. The browser measures the real heights and picks the split where the
 *  longer column is shortest. Below md the columns are display: contents and every section keeps its reading order (CSS
 *  order), so a phone reads one column top to bottom.
 *  `pinRight` (a block index) always opens the right column on desktop - the official site box on living person pages (Lisa,
 *  13 Dec 2026, option B: "top of the story box's right column") - and keeps its reading-order place on phones. */
/** A section's full height: what shows, plus what a balanced list inside it has folded behind "more" (LevelList). */
const fullHeight = (el: HTMLElement | null | undefined) => {
  if (!el) return 0;
  let h = el.offsetHeight;
  for (const l of el.querySelectorAll<HTMLElement>("[data-level-extra]")) h += Number(l.dataset["levelExtra"]) || 0;
  return h;
};

export function SplitColumns({ blocks, pinRight }: { blocks: ReactNode[]; pinRight?: number | undefined }) {
  const n = Math.min(blocks.length, 16);
  const pin = pinRight !== undefined && pinRight > 0 && pinRight < n ? pinRight : -1;
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  const heads = blocks.map(contHead);
  const headMask = heads.reduce<number>((m, h, i) => (h && i < 31 ? m | (1 << i) : m), 0);
  // A bitmask of the sections in the right column (bit i = block i). First guess: the second half on the right.
  const [right, setRight] = useState(() => {
    let m = 0;
    for (let i = Math.max(1, Math.ceil(n / 2)); i < n; i++) m |= 1 << i;
    if (pin > 0) m |= 1 << pin;
    return m;
  });
  // BALANCED COLUMNS (baseline, Lisa 14 Dec 2026: "balance columns out with 'more'"): when the story alone is still longer
  // than everything in the right column, it folds its last lines behind "+ N more" (LevelList) by this many pixels.
  const [trim, setTrim] = useState(0);
  useEffect(() => {
    const measure = () => {
      if (window.innerWidth < 768 || n < 2) {
        setTrim(0);
        return;
      }
      const hs = refs.current.slice(0, n).map(fullHeight);
      const headH = 40; // a repeated pile heading
      const gap = 24;
      let best = right;
      let bestMax = Infinity;
      let bestDiff = Infinity;
      let bestLeft = 0;
      let bestRight = 0;
      // Block 0 (the story) stays left, so only the other blocks are switched.
      for (let mask = 0; mask < 1 << n; mask += 2) {
        if (pin > 0 && !(mask & (1 << pin))) continue;
        let ok = true;
        let splits = 0;
        let l = 0, r = 0, nl = 0, nr = 0;
        for (let i = 0; i < n; i++) {
          const onRight = !!(mask & (1 << i));
          if (heads[i]) {
            const prevRight = !!(mask & (1 << (i - 1)));
            if (prevRight && !onRight) { ok = false; break; } // a pile never runs from the right back to the left
          }
          const across = !!heads[i] && onRight !== !!(mask & (1 << (i - 1)));
          if (across) splits++;
          const extra = heads[i] ? (across ? headH : -gap) : 0;
          if (onRight) { r += (hs[i] ?? 0) + extra; nr++; } else { l += (hs[i] ?? 0) + extra; nl++; }
        }
        if (!ok) continue;
        l += gap * Math.max(0, nl - 1);
        r += gap * Math.max(0, nr - 1);
        // A pile cut over both columns is harder to read: it has to win by more than SPLIT_COST pixels.
        const max = Math.max(l, r) + splits * SPLIT_COST;
        const diff = Math.abs(l - r);
        // Ties (within a few pixels) keep the split that is already shown, so the page doesn't jump.
        if (max < bestMax - 4 || (Math.abs(max - bestMax) <= 4 && (mask === right || (best !== right && diff < bestDiff)))) {
          best = mask;
          bestMax = max;
          bestDiff = diff;
          bestLeft = l;
          bestRight = r;
        }
      }
      if (best !== right) setRight(best);
      // The story opens the left column; only a balanced story list can give up lines.
      const canTrim = !!refs.current[0]?.querySelector("[data-level-extra]");
      const over = canTrim && bestRight > 0 && bestLeft - bestRight > 24 ? Math.round(bestLeft - bestRight) : 0;
      setTrim((t) => (Math.abs(t - over) > 4 ? over : t));
    };
    measure();
    window.addEventListener("resize", measure);
    // Pictures load after the first measure and change the heights: measure again when any section changes size.
    const ro = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(() => measure());
    for (const el of refs.current.slice(0, n)) if (el && ro) ro.observe(el);
    return () => {
      window.removeEventListener("resize", measure);
      ro?.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [n, right, headMask, pin]);
  const idx = Array.from({ length: blocks.length }, (_, i) => i);
  const isRight = (i: number) => i < n && !!(right & (1 << i));
  const cell = (i: number) => (
    // A piece in the same column as the piece before it closes up to the pile's normal row gap (md:-mt-6 = the column's gap-6).
    // On phones every piece follows the one before it, so it always closes up by the box's grid gap (gap-8).
    <div
      key={i}
      style={{ order: i }}
      className={heads[i] && i > 0 ? (isRight(i) === isRight(i - 1) ? "max-md:-mt-8 md:-mt-6" : "max-md:-mt-8") : undefined}
    >
      {/* The pile's heading again when this piece opens its part in the other column (desktop only - on phones the
          pieces follow each other). */}
      {heads[i] && i > 0 && isRight(i) !== isRight(i - 1) && <div className="mb-[-0.5rem] max-md:hidden">{heads[i]}</div>}
      <div
        ref={(el) => {
          refs.current[i] = el;
        }}
      >
        {i === 0 ? <LevelTrim.Provider value={trim}>{blocks[i]}</LevelTrim.Provider> : blocks[i]}
      </div>
    </div>
  );
  const leftCol = idx.filter((i) => !isRight(i));
  const rightCol = idx.filter((i) => isRight(i));
  if (pin > 0 && isRight(pin)) rightCol.sort((a, b) => (a === pin ? -1 : b === pin ? 1 : a - b));
  return (
    <>
      <div className="flex flex-col gap-6 max-md:contents">{leftCol.map(cell)}</div>
      {rightCol.length > 0 && <div className="flex flex-col gap-6 max-md:contents">{rightCol.map(cell)}</div>}
    </>
  );
}
