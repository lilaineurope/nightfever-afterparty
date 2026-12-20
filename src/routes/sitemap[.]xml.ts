// The [.] in this file name is TanStack Router's escape for a literal dot, so the route is served at /sitemap.xml.
import { NO_PAGE } from "@/data/no-page";
import { ONE_PAGE_WORKS } from "@/data/one-page-works";
import { createFileRoute } from "@tanstack/react-router";
import { getRouterInstance } from "@tanstack/react-start";
import { sitemapPathForLocation, sitemapStaticPaths, sitemapXML, type SitemapEntry } from "@/lib/sitemap";
import { episodePath, episodes } from "@/data/episodes";
import { publishedDay } from "@/lib/seo";
// Speed (4 Dec 2026): a server route's file is loaded on EVERY server start, whatever page is asked for, so the A–Z
// (entities, 3.8 MB) and the Library lists are imported inside the GET handler below, never at the top of this file.
// At the top they added about half a second to the first visit after each quiet spell (server time-to-first-byte).

// The public site origin.
const BASE_URL = "https://nightfever-afterparty.com";

export const Route = createFileRoute("/sitemap.xml")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: async () => {
        if (!BASE_URL) {
          return new Response("Sitemap domain not configured", {
            status: 503,
            headers: { "Cache-Control": "no-store" },
          });
        }
        const [
          router,
          { entities, guestOfEpisode, inSitemap, afterpartyOf },
          { SHOWN_LOOKS },
          { ISSUES },
          { artByPage },
          { screenBySlug },
          { allTapes },
        ] = await Promise.all([
          getRouterInstance(),
          import("@/data/entities"),
          import("@/data/library-fashion"),
          import("@/data/issues"),
          import("@/data/cover-art"),
          import("@/data/moving-images"),
          import("@/lib/tapes.server"),
        ]);
        // lastmod (SEO check, 4 Nov 2026): an episode page changes when its AFTERPARTY goes up; Home and the
        // Afterparty list change with the newest one. Every other page takes its kind's date (src/lib/sitemap-dates.ts).
        const dated = episodes.flatMap((e) => {
          const day = publishedDay(e.afterpartyLive); // the real day, not the ordering date (clean-up, 28 Nov 2026)
          return day ? [[episodePath(e.id), day] as [string, string]] : [];
        });
        const lastmod = new Map<string, string>(dated);
        const newest = dated.map(([, day]) => day).sort().at(-1);
        if (newest) for (const p of ["/", "/episodes"]) lastmod.set(p, newest);
        const entries: SitemapEntry[] = sitemapStaticPaths(router).map((path) => {
          const date = lastmod.get(path);
          return date ? { path, lastmod: date } : { path };
        });
        // Entity overview cards under /explore/$slug: local collection, all public.
        // A designer's or shop's card with facts or a pin of its own is indexed even from one AFTERPARTY (fashionOwn) - its
        // Library page forwards to it since 20 Dec 2026, so it is listed once, here.
        const { fashionOwn } = await import("@/lib/fashion-page.server");
        for (const entity of entities) {
          const indexed = inSitemap(entity) || (!afterpartyOf(entity) && fashionOwn(entity.slug));
          // A film or show is listed once, at its Moving Images page below: its card forwards there (20 Dec 2026).
          if (!indexed || NO_PAGE.has(entity.slug) || ONE_PAGE_WORKS.has(entity.slug) || screenBySlug[entity.slug]) continue; // every indexable card; thin cards (noindex) and guests with an AFTERPARTY stay out
          const location = router.buildLocation({
            to: "/explore/$slug",
            params: { slug: entity.slug },
            search: () => ({}),
            hash: "",
          });
          const path = sitemapPathForLocation(router, location, "/explore/$slug");
          if (path) entries.push({ path });
        }
        // Issue pages (/issues/$slug, Lisa 22 Nov 2026): one per entry in src/data/issues.ts.
        for (const issue of ISSUES) entries.push({ path: `/issues/${issue.slug}` });
        // Guest Library pages (/library/$slug, "Visit <name>'s Library", Lisa 22 + 28 Nov 2026): one per AFTERPARTY guest
        // whose page shows that button. They were never in the sitemap (sitemap check, 29 Nov 2026). Same test as the
        // button (src/lib/episode-view.server.ts hasLibrary). Loaded here, inside the request, not at module level.
        const { libraryOf } = await import("@/lib/works");
        const guestLibraries = new Set<string>();
        for (const ep of episodes) {
          const g = guestOfEpisode(ep.id);
          if (!g?.guest || guestLibraries.has(g.slug)) continue;
          const { works, picks, ideas, tips } = libraryOf(g.slug);
          if (works.length + picks.length + ideas.length + tips.length > 0) guestLibraries.add(g.slug);
        }
        for (const slug of guestLibraries) entries.push({ path: `/library/${slug}` });
        // Cover art & posters pages (/library/art/$slug, Lisa 24 Nov 2026): one per piece on the Library shelf.
        // One page per work (13 Dec 2026): a work in ONE_PAGE_WORKS keeps only its Moving Images page - and so does every
        // film poster or TV title card of a film or show with one (17 Dec 2026, ArtPiece.screen).
        for (const [page, it] of Object.entries(artByPage))
          if (!ONE_PAGE_WORKS.has(page) && !it.art?.screen) entries.push({ path: `/library/art/${page}` });
        // Look pages (/library/look/$slug, Lisa 24 Nov 2026): one per look and outfit on the Fashion & outfits shelf.
        // Off while outfits are in development (Lisa, 28 Nov 2026): SHOWN_LOOKS is empty until LOOKS_SHOWN is true.
        for (const look of SHOWN_LOOKS) entries.push({ path: `/library/look/${look.slug}` });
        // Designer, label and shop pages (Lisa, 27 Nov 2026) are not listed: since 20 Dec 2026 each lives on its A–Z card
        // (one page per name), which the loop above lists, and the Library address forwards there.
        // Moving Images pages (/library/moving-images/$slug, Lisa 24 Nov 2026): one per film or show on the Library shelves.
        for (const slug of Object.keys(screenBySlug)) entries.push({ path: `/library/moving-images/${slug}` });
        for (const t of allTapes()) entries.push({ path: `/library/moving-images/${t.slug}` });
        // Dynamic overview cards (/explore/$slug) are included via the route's
        // staticData.sitemap decision; all slugs come from the router inventory.
        // Every page gets a last-changed date (SEO check, 8 Dec 2026): its kind's date or its own, whichever is newer.
        const { sitemapLastmod } = await import("@/lib/sitemap-dates");
        for (const e of entries) e.lastmod = sitemapLastmod(e.path, e.lastmod);
        // Thin pages (noindex, src/data/thin-pages.ts, 20 Dec 2026) stay out of the sitemap.
        const { THIN_PAGES } = await import("@/data/thin-pages");
        const indexable = entries.filter((e) => !THIN_PAGES.has(e.path));
        if (indexable.length === 0) {
          return new Response(
            'No pages are included in this sitemap. Check route decisions and ancestor exclusions. Setting "exclude-subtree" on the root excludes the entire site.',
            { status: 404, headers: { "Cache-Control": "no-store" } },
          );
        }
        return new Response(sitemapXML(BASE_URL, indexable), {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});
