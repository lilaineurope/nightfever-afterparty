import { Link } from "@tanstack/react-router";
import { SiteSearch } from "@/components/site-search";

// The page list lives in src/lib/pages.ts (shared with search, contact form and guestbook).
export { PAGES } from "@/lib/pages";
import { TOP_MENU } from "@/lib/pages";
// A small copy of the home collage (480px, ~40 KB): the menu shows it only as a 4px edge, and it loads on every page.
import logoShadow from "@/assets/menu-logo-shadow.webp";

// Top menu (Lisa, 4 Dec 2026: "top menu will only have afterparty and guestbook" on Home, then "every other pages follow
// the home page menu update"): on EVERY page only AFTERPARTY and Guestbook, on phones too, plus the search button (Lisa 14:20: "search button in all menus and home page, keep"); no Menu button.
export function SiteMenu() {
  const item =
    "block whitespace-nowrap rounded-lg px-[3px] py-2 text-xs font-medium text-cream/80 transition hover:text-pink sm:px-1.5 sm:text-sm xl:px-2";
  return (
    <header className="sticky top-0 z-50 border-b-[3px] border-gold bg-background/95 backdrop-blur">
      {/* Phones (4 Dec 2026): smaller logo and links so logo + AFTERPARTY + Guestbook + search fit 360px; below that the
          links wrap under the logo instead of making the page scroll sideways. */}
      <nav aria-label="Site" className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-2 gap-y-1 px-3 py-2 sm:gap-x-3 xl:px-4">
        {/* Logo: same treatment as the home AFTERPARTY box - black label, straight (Lisa 4 Dec 2026: no tilted boxes), with a halftone collage offset shadow */}
        <Link to="/" className="group relative inline-block whitespace-nowrap font-[family-name:var(--font-flyer)] text-[10.5px] uppercase sm:text-sm">
          <span
            aria-hidden="true"
            className="absolute inset-0 translate-x-[4px] translate-y-[4px] bg-cover bg-center"
            style={{ backgroundImage: `url(${logoShadow})` }}
          />
          <span className="relative block bg-gold px-1.5 py-1 text-gold-foreground transition group-hover:bg-pink sm:px-2">Night Fever fan page</span>
        </Link>
        <ul className="ml-auto flex items-center gap-0.5">
          {TOP_MENU.map((p) => (
            <li key={p.to}>
              <Link to={p.to} className={item} activeOptions={{ exact: true }} activeProps={{ className: "text-gold" }}>
                {p.label}
              </Link>
            </li>
          ))}
          <li className="ml-0.5 sm:ml-1">
            <SiteSearch />
          </li>
        </ul>
      </nav>
    </header>
  );
}
