import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";

/* BALANCED COLUMNS (baseline, Lisa 14 Dec 2026, on Michelangelo Signorile S02E08: "baseline rule for all pages - balance
 * columns out with 'more' and click and expand rule"). Two boxes side by side always end level: whichever column runs
 * LONGER shows the whole rows of its list that end where the other column ends, and the rest wait behind "+ N more",
 * which opens them in place ("less" folds them back). The shorter column is never cut, nothing is dropped, and every
 * box keeps its click and expand. Stacked columns (phones) are not cut.
 *
 * Two ways in:
 * - A row marked `data-level` (one child per column): the list's column measures itself against its neighbours
 *   (useLevelFit). Both columns are measured in the same pass with every item shown, so they never chase each other.
 * - Inside the story box's SplitColumns (living person and In memoriam pages), which first moves whole sections to the
 *   shorter side: when the story alone is still longer, SplitColumns hands it the pixels to trim (LevelTrim) and the
 *   story list (LevelList) folds its last lines behind "more". */

const useIso = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** Height a "+ N more" button takes under a list (button + its margin). */
export const MORE_H = 38;

/** Where a column's content ends: the lowest bottom of its children that show. */
function contentEnd(col: HTMLElement) {
  let end = col.getBoundingClientRect().top;
  for (const c of col.children) {
    const r = c.getBoundingClientRect();
    if (r.height > 0 && getComputedStyle(c).position !== "absolute") end = Math.max(end, r.bottom);
  }
  return end;
}

/** How many of a list's items show so its column ends level with the column beside it (see the note at the top).
 *  `ref` is the list (or the column itself), `item` the CSS selector of its items (direct children). The column is the
 *  list's ancestor that is a direct child of the `[data-level]` row. Measured once the page has laid out, when the
 *  fonts and pictures are in and when the window changes size; opening a box does not re-measure.
 *  Returns how many items to show; undefined = all. On stacked columns it returns `stacked` (undefined = all). */
export function useLevelFit(
  ref: RefObject<HTMLElement | null>,
  count: number,
  item: string,
  opts: { stacked?: number | undefined; minRows?: number; enabled?: boolean } = {},
): number | undefined {
  const { stacked, minRows = 1, enabled = true } = opts;
  const [fit, setFit] = useState<number | undefined>(undefined);
  const [pass, setPass] = useState(0);
  const measuring = useRef(true);
  useIso(() => {
    if (!measuring.current) return;
    measuring.current = false;
    const list = ref.current;
    const col = list?.closest<HTMLElement>("[data-level] > *");
    const row = col?.parentElement;
    if (!enabled || !list || !col || !row) return;
    const top = col.getBoundingClientRect().top;
    const side = [...row.children].filter(
      (c): c is HTMLElement =>
        c !== col &&
        c instanceof HTMLElement &&
        c.getBoundingClientRect().height > 0 &&
        Math.abs(c.getBoundingClientRect().top - top) <= 4,
    );
    if (!side.length) {
      setFit(stacked != null && stacked < count ? stacked : undefined);
      return;
    }
    const mine = contentEnd(col);
    const theirs = Math.max(...side.map(contentEnd));
    if (mine <= theirs + 24) {
      setFit(undefined);
      return;
    }
    // Room for the list: up to the other column's end, minus what sits under the list in this column and the
    // "+ N more" button the cut adds.
    const room = theirs - Math.max(0, mine - list.getBoundingClientRect().bottom) - MORE_H;
    const n = fitRows(list, item, room, minRows);
    setFit(n >= count ? undefined : n);
  }, [pass, count, enabled]);
  useEffect(() => {
    if (!enabled) return;
    const again = () => {
      measuring.current = true;
      setFit(undefined);
      setPass((p) => p + 1);
    };
    void document.fonts?.ready.then(again);
    window.addEventListener("resize", again);
    window.addEventListener("load", again);
    return () => {
      window.removeEventListener("resize", again);
      window.removeEventListener("load", again);
    };
  }, [enabled]);
  return fit;
}

/** How many items to show (whole rows, at least `minRows`): the rows whose end comes closest to `room` (a page y) - a
 *  tall row (a flyer) may end a little past it rather than leave a gap bigger than itself. */
function fitRows(list: HTMLElement, item: string, room: number, minRows: number) {
  const items = [...list.children].filter(
    (c): c is HTMLElement => c instanceof HTMLElement && c.matches(item),
  );
  let best = 0;
  let bestOff = Infinity;
  let rows = 0;
  for (let i = 0; i < items.length;) {
    const t = items[i]!.getBoundingClientRect().top;
    let j = i;
    let bottom = 0;
    while (j < items.length && Math.abs(items[j]!.getBoundingClientRect().top - t) < 4) {
      bottom = Math.max(bottom, items[j]!.getBoundingClientRect().bottom);
      j++;
    }
    rows++;
    const off = Math.abs(bottom - room);
    if (rows <= minRows || off < bestOff) {
      best = j;
      bestOff = rows < minRows ? Infinity : off;
    }
    if (bottom > room && rows >= minRows) break;
    i = j;
  }
  return best;
}

/** Pixels the story list inside SplitColumns should give up so its column ends level (0 = none). */
export const LevelTrim = createContext<number | null>(null);

/** The "+ N more" / "less" button under a cut list. */
export function LevelMore({
  all,
  hidden,
  onClick,
  className,
}: {
  all: boolean;
  hidden: number;
  onClick: () => void;
  className?: string | undefined;
}) {
  return (
    <button
      type="button"
      className={className ?? "level-more"}
      aria-expanded={all}
      onClick={onClick}
    >
      {all ? "less" : `+ ${hidden} more`}
    </button>
  );
}

/** A plain list (story lines, wing lines, places around the corner...) that balances its column: in a `data-level` row
 *  against the column beside it, inside SplitColumns by the pixels it is asked to trim. The cut lines open in place with
 *  "+ N more". */
export function LevelList({
  as = "ul",
  className,
  enabled = true,
  moreClass,
  stacked,
  minRows,
  children,
}: {
  as?: "ul" | "ol";
  className?: string | undefined;
  enabled?: boolean;
  moreClass?: string | undefined;
  /** How many lines show when the columns are stacked (phones); undefined = all. */
  stacked?: number | undefined;
  /** Never fewer lines than this when cut (default 1). */
  minRows?: number | undefined;
  children: ReactNode[];
}) {
  const ref = useRef<HTMLOListElement & HTMLUListElement>(null);
  const trim = useContext(LevelTrim);
  const rowFit = useLevelFit(ref, children.length, "li", {
    enabled: enabled && trim === null,
    stacked,
    ...(minRows ? { minRows } : {}),
  });
  const [all, setAll] = useState(false);
  const trimFit = useTrimFit(ref, children.length, trim ?? 0, enabled && trim !== null, all);
  const fit = trim === null ? rowFit : trimFit;
  const cut = fit != null && fit < children.length && !all;
  const Tag = as;
  return (
    <>
      <Tag className={className} ref={ref}>
        {cut ? children.slice(0, fit) : children}
      </Tag>
      {fit != null && fit < children.length && (
        <LevelMore
          all={all}
          hidden={children.length - fit}
          onClick={() => setAll(!all)}
          className={moreClass}
        />
      )}
    </>
  );
}

/** Inside SplitColumns: how many lines to show so the list is `trim` pixels shorter (with the "more" button). The lines'
 *  full heights are measured with every line shown (on mount and when the window changes size); the hidden height is
 *  written on the list (data-level-extra) so SplitColumns can still see the story's full height. */
function useTrimFit(
  ref: RefObject<HTMLElement | null>,
  count: number,
  trim: number,
  enabled: boolean,
  all: boolean,
): number | undefined {
  const [bottoms, setBottoms] = useState<number[] | null>(null);
  const [pass, setPass] = useState(0);
  useIso(() => {
    const list = ref.current;
    if (!enabled || !list || bottoms) return;
    const top = list.getBoundingClientRect().top;
    const items = [...list.children].filter((c): c is HTMLElement => c instanceof HTMLElement);
    setBottoms(items.map((c) => c.getBoundingClientRect().bottom - top));
  }, [enabled, pass, bottoms]);
  useEffect(() => {
    if (!enabled) return;
    const again = () => {
      setBottoms(null);
      setPass((p) => p + 1);
    };
    void document.fonts?.ready.then(again);
    window.addEventListener("resize", again);
    return () => window.removeEventListener("resize", again);
  }, [enabled]);
  let fit: number | undefined;
  if (enabled && bottoms && trim > 24 && bottoms.length === count) {
    const full = bottoms[bottoms.length - 1] ?? 0;
    const room = full - trim - MORE_H;
    // The line whose end comes closest to the room (a long line may end a little past it).
    let k = 1;
    for (let i = 1; i < bottoms.length; i++)
      if (Math.abs(bottoms[i]! - room) < Math.abs(bottoms[k - 1]! - room)) k = i + 1;
    if (k < count) fit = k;
  }
  // Tell SplitColumns how much taller the list is without the cut: the folded lines, minus the "more"/"less" button
  // that sits under it.
  useIso(() => {
    const list = ref.current;
    if (!list) return;
    const folded =
      fit != null && bottoms && !all
        ? (bottoms[bottoms.length - 1] ?? 0) - (bottoms[fit - 1] ?? 0)
        : 0;
    list.dataset["levelExtra"] = String(fit != null ? folded - MORE_H : 0);
  });
  return bottoms ? fit : undefined;
}
