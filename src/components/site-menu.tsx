import { Link, useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import { SiteSearch } from "@/components/site-search";

// The page list lives in src/lib/pages.ts (shared with search, contact form and guestbook).
export { PAGES } from "@/lib/pages";
import { HOME_MENU, PAGES } from "@/lib/pages";
// A small copy of the home collage (480px, ~40 KB): the menu shows it only as a 4px edge, and it loads on every page.
import logoShadow from "@/assets/menu-logo-shadow.webp";

export function SiteMenu() {
  const [open, setOpen] = useState(false);
  // Home shows only AFTERPARTY + Guestbook, on phones too, without search or the Menu button (Lisa, 4 Dec 2026).
  const onHome = useRouterState({ select: (s) => s.location.pathname }) === "/";
  const item =
    "block whitespace-nowrap rounded-lg px-1.5 py-2 text-sm font-medium text-cream/80 transition hover:text-pink xl:px-2";
  return (
    <header className="sticky top-0 z-50 border-b-[3px] border-gold bg-background/95 backdrop-blur">
      <nav aria-label="Site" className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-3 py-2 xl:px-4">
        {/* Logo: same treatment as the home AFTERPARTY box - black label, tilted, with a halftone collage offset shadow */}
        <Link to="/" className="group relative inline-block -rotate-2 whitespace-nowrap font-[family-name:var(--font-flyer)] text-sm uppercase">
          <span
            aria-hidden="true"
            className="absolute inset-0 translate-x-[4px] translate-y-[4px] bg-cover bg-center"
            style={{ backgroundImage: `url(${logoShadow})` }}
          />
          <span className="relative block bg-gold px-2 py-1 text-gold-foreground transition group-hover:bg-pink">Night Fever fan page</span>
        </Link>
        {onHome ? (
          <ul className="flex items-center gap-0.5">
            {HOME_MENU.map((p) => (
              <li key={p.to}>
                <Link to={p.to} className={item}>
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <>
        <div className="flex items-center gap-2 lg:hidden">
          <SiteSearch />
          <button
            type="button"
            className="rounded-lg border border-border px-3 py-1.5 text-sm text-cream"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            Menu
          </button>
        </div>
        <ul className="hidden items-center gap-0.5 lg:flex">
          {PAGES.map((p) => (
            <li key={p.to}>
              <Link to={p.to} className={item} activeOptions={{ exact: true }} activeProps={{ className: "text-gold" }}>
                {p.label}
              </Link>
            </li>
          ))}
          <li className="ml-1">
            <SiteSearch />
          </li>
        </ul>
          </>
        )}
      </nav>
      {open && !onHome && (
        <ul className="border-t border-border px-4 pb-3 lg:hidden">
          {PAGES.map((p) => (
            <li key={p.to}>
              <Link to={p.to} className={item} onClick={() => setOpen(false)} activeOptions={{ exact: true }} activeProps={{ className: "text-gold" }}>
                {p.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
