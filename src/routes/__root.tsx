import type { ErrorComponentProps } from "@tanstack/react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import { SiteMenu } from "../components/site-menu";
import { SiteStats } from "../components/site-stats";
import { EpisodePlayer } from "../components/episode-player";
import { PageSuggestionBox } from "../components/page-suggestion-box";
import { Breadcrumbs } from "../components/breadcrumbs";
import appCss from "../styles.css?url";
import archivoBlack from "@fontsource/archivo-black/files/archivo-black-latin-400-normal.woff2?url";
import specialElite from "@fontsource/special-elite/files/special-elite-latin-400-normal.woff2?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { isStaleBuildError, reloadForNewBuild, watchForNewBuild } from "../lib/stale-build";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-16">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">This page left the party</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          This page doesn't exist - or it's moved on to another club. Let's get you back!
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
        {/* The 404 has no footer, so it gets the page suggestion box here: "what were you looking for?" comes with the broken address. */}
        <PageSuggestionBox notFound className="mt-12 text-left" />
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  const stale = isStaleBuildError(error);
  useEffect(() => {
    // A page file from before the last publish: load the address again instead of showing the error (see stale-build.ts).
    if (stale && reloadForNewBuild()) return;
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error, stale]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          Oops - this page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on my end. Try again, or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  staticData: { sitemap: false },
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "google-site-verification", content: "D1N8TQwOz9IS3c8V40Mwe8r72YsHRgNF2sxzCSOvN5Y" },
      // Search Console property for the own domain https://nightfever-afterparty.com/ (27 Oct 2026) - keep both tags
      { name: "google-site-verification", content: "OSmYxOhIBmHN5GpMphTNxkQz4bBQpsoNDsKShQOGQ1k" },
      { title: "Night Fever AFTERPARTY - a fan page | an archive of NYC club kid culture" },
      {
        name: "description",
        content:
          "My fan-made archive of NYC club kid culture from the Night Fever podcast by World of Wonder - every name, club, song and story the guests drop, timestamped. Dive in!",
      },
      { name: "author", content: "Lisa Lang" },
      { property: "og:title", content: "Night Fever AFTERPARTY - a fan page" },
      {
        property: "og:description",
        content:
          "An archive of NYC club kid culture: every name, place, song and story dropped in the Night Fever interviews - indexed, timestamped and connected!",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Night Fever AFTERPARTY - a fan page" },
      { property: "og:image", content: "https://nightfever-afterparty.com/og/home.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://nightfever-afterparty.com/og/home.jpg" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          // Site name in Google results (Lisa, 4 Nov 2026): "Night Fever AFTERPARTY - a fan page", so it isn't mistaken for the show.
          name: "Night Fever AFTERPARTY - a fan page",
          alternateName: ["Night Fever AFTERPARTY", "Night Fever fan page"],
          url: "https://nightfever-afterparty.com/",
          description:
            "An unofficial fan-made archive of NYC club kid culture, built from the Night Fever podcast by World of Wonder: every name, club, place and look the guests mention, timestamped and connected.",
          inLanguage: "en",
          author: { "@type": "Person", name: "Lisa Lang" },
          about: {
            "@type": "PodcastSeries",
            name: "Night Fever",
            url: "https://www.wowpresentsplus.com/night-fever",
            publisher: { "@type": "Organization", name: "World of Wonder" },
          },
        }),
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      // The headline font, fetched with the page (daily check 28 Nov 2026: a CLS of 0.53 on an A–Z page whose title strip
      // reflowed when Archivo Black arrived late).
      { rel: "preload", as: "font", type: "font/woff2", href: archivoBlack, crossOrigin: "anonymous" },
      // The typewriter font every text uses, fetched with the page too (phone speed, Lisa 8 Dec 2026): text set in the
      // Courier fallback reflowed when Special Elite arrived (home page layout shift 0.14 on a slow phone).
      { rel: "preload", as: "font", type: "font/woff2", href: specialElite, crossOrigin: "anonymous" },
      { rel: "icon", href: "/favicon.ico", sizes: "any" },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  // Open tabs survive a publish: when a link needs a page file that is gone, reload once (src/lib/stale-build.ts).
  useEffect(() => watchForNewBuild(), []);

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <SiteMenu />
      <Breadcrumbs />
      <Outlet />
      <EpisodePlayer />
      <SiteStats />
    </QueryClientProvider>
  );
}
