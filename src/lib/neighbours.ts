// "More on this shelf" boxes (SEO check, 29 Nov 2026): every Library page used to show the first few items of its shelf,
// so those few got linked from hundreds of pages and most items from none. Showing the items around the page instead
// (a ring: the last item's neighbours wrap round to the first) links every item from the pages next to it.

/** Up to `n` items around the one `isSelf` picks (about half before it, half after), without it; the first `n` when it isn't there. */
export function neighbours<T>(list: T[], isSelf: (x: T) => boolean, n: number): T[] {
  const at = list.findIndex(isSelf);
  const others = list.filter((x) => !isSelf(x));
  if (at < 0 || others.length <= n) return others.slice(0, n);
  // In `others`, the page's own place is `at` (the item after it); start half a box before that.
  const start = at - Math.floor(n / 2);
  return Array.from(
    { length: n },
    (_, k) => others[(((start + k) % others.length) + others.length) % others.length]!,
  );
}
