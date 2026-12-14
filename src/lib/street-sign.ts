// The name on a no-free-photo street sign (src/components/street-sign.tsx, Lisa 14 Dec 2026).

/** Archivo Black capitals run about 0.78 em wide; the sign has 228 of 300 units of room for the name. */
const ROOM = 228;
const EM = 0.78;
const sizeFor = (text: string) => ROOM / (Math.max(1, text.length) * EM);

/** The name on one line, or on two balanced lines when one line would make the type too small to read. */
export function signLines(name: string): { lines: string[]; size: number } {
  const n = name
    .replace(/\(.*?\)/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .toUpperCase();
  const one = Math.min(60, sizeFor(n));
  const words = n.split(" ");
  if (one >= 30 || words.length < 2) return { lines: [n], size: Math.round(one * 10) / 10 };
  let best = { lines: [n], size: one };
  for (let i = 1; i < words.length; i++) {
    const a = words.slice(0, i).join(" ");
    const b = words.slice(i).join(" ");
    const size = Math.min(30, sizeFor(a.length > b.length ? a : b));
    if (size > best.size) best = { lines: [a, b], size };
  }
  return { lines: best.lines, size: Math.round(best.size * 10) / 10 };
}

/** People who never get a picture of their own (standing "no polaroid" rules; Trump, Giuliani and Freeze Riggs also stay out
 *  of the Hall of Fame). A co-named street sign reads like an honour, so they get the plain paper square instead. */
const NO_SIGN = new Set(
  [
    "Lee Harvey Oswald",
    "Bruce Weber",
    "Donald Trump",
    "Eric Trump",
    "Ivanka Trump",
    "Robert Trump",
    "Freeze Riggs",
    "Robert 'Freeze' Riggs",
    "Rudy Giuliani",
    "Sean Combs",
    "Adolf Hitler",
    "Andrew Crispo",
    "Lauren Pine",
  ].map((n) => n.toLowerCase()),
);

export const getsSign = (name: string) =>
  !NO_SIGN.has(name.replace(/\s+/g, " ").trim().toLowerCase()) && !/\bpine sisters?\b/i.test(name);
