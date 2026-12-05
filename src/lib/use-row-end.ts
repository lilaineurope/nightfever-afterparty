import { useLayoutEffect, useState, type RefObject } from "react";

/** Click and expand under the row (baseline, Lisa 5 Dec 2026: "the click and expand box should show directly underneath
 *  the clicked box"): for stickers that wrap like text, the key of the last sticker on the opened sticker's line, so the
 *  box can go straight after it. Stickers carry `data-key`; measured while the box is closed, again after a resize. */
export function useRowEnd(
  root: RefObject<HTMLElement | null>,
  open: string | null,
  selector: string,
) {
  const [rowEnd, setRowEnd] = useState<string | null>(null);
  useLayoutEffect(() => {
    setRowEnd(null);
    if (!open) return;
    const again = () => setRowEnd(null);
    window.addEventListener("resize", again);
    return () => window.removeEventListener("resize", again);
  }, [open]);
  useLayoutEffect(() => {
    if (!open || rowEnd) return;
    const at = root.current?.querySelector<HTMLElement>(
      `${selector}[data-key="${CSS.escape(open)}"]`,
    );
    if (!at) return;
    let end = at;
    for (
      let n = at.nextElementSibling as HTMLElement | null;
      n?.matches(selector);
      n = n.nextElementSibling as HTMLElement | null
    ) {
      if (n.offsetTop !== at.offsetTop) break;
      end = n;
    }
    setRowEnd(end.dataset["key"] ?? open);
  }, [open, rowEnd, root, selector]);
  return rowEnd;
}
