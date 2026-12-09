// Prints the Library art and film/TV pages that can get their own share picture (the piece or poster, its name, its kind)
// as JSON for scripts/og-library.py (SEO check, 8 Dec 2026: these 853 pages all shared the one Library picture).
// Run through Vite (the data imports pictures): node scripts/vite-run.mjs scripts/og-library-data.ts rows > /tmp/og-library.json
import { artByPage } from "../src/data/cover-art";
import { screenBySlug } from "../src/data/moving-images";
import { allTapes } from "../src/lib/tapes.server";
import { artPageData } from "../src/lib/art-page.server";
import { screenPageData } from "../src/lib/screen-page.server";

export function rows() {
  const art = Object.keys(artByPage).flatMap((page) => {
    const v = artPageData(page);
    if (!v?.src) return [];
    const kicker = [v.kind.toUpperCase(), v.date?.match(/\d{4}/)?.[0]].filter(Boolean).join(" · ");
    return [{ out: `art/${page}`, name: v.piece !== v.name && v.kind.startsWith("Club") ? v.piece : v.name, kicker, pic: v.src }];
  });
  const film = [...Object.keys(screenBySlug), ...allTapes().map((t) => t.slug)].flatMap((slug) => {
    const v = screenPageData(slug);
    if (!v?.poster?.src) return [];
    const year = v.line.match(/\d{4}/)?.[0];
    return [{ out: `film/${slug}`, name: v.name, kicker: [v.kind.toUpperCase(), year].filter(Boolean).join(" · "), pic: v.poster.src }];
  });
  return [...art, ...film];
}
