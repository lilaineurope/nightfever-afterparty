import { StrictMode, startTransition } from "react";
import { hydrateRoot } from "react-dom/client";
import { StartClient } from "@tanstack/react-start/client";
import { reloadForNewBuild } from "./lib/stale-build";

// Our own browser entry (TanStack Start's default one plus a check first). Soft 404 fix, 3 Dec 2026.
//
// Every Lovable publish deletes the previous build's /assets/*.js files (see stale-build.ts). Google reads a page's HTML
// first and runs its scripts later, sometimes hours later; when a publish lands in between, the page's own code file is
// gone, the page swapped its full server-rendered content for "Oops - this page didn't load" and Google filed it as a
// soft 404 (Search Console, 1 Dec 2026: /explore/britney-spears, /episodes/s05e08, /library/moving-images/kids ...).
//
// So before the page comes to life, make sure every code file the server listed for it is still there. If one is gone,
// leave the server's page exactly as it is (every word and link already works without scripts) instead of breaking it.
// A real visitor also gets one quiet reload to fetch the new build; search engines just keep the full page.

const BOT =
  /bot|crawl|spider|slurp|google|bing|yandex|baidu|duckduck|facebookexternalhit|lighthouse|headless/i;

async function pageFilesThere(): Promise<boolean> {
  const files = [...document.querySelectorAll<HTMLLinkElement>('link[rel="modulepreload"]')].map(
    (l) => l.href,
  );
  const loaded = await Promise.allSettled(files.map((href) => import(/* @vite-ignore */ href)));
  return loaded.every((r) => r.status === "fulfilled");
}

void pageFilesThere().then((ok) => {
  if (!ok) {
    if (!BOT.test(navigator.userAgent)) reloadForNewBuild();
    return;
  }
  startTransition(() => {
    hydrateRoot(
      document,
      <StrictMode>
        <StartClient />
      </StrictMode>,
    );
  });
});
