// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import fs from "node:fs";
import path from "node:path";
import type { Plugin } from "vite";
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

/**
 * Pictures that only server code imports (Lisa, 20 Nov 2026: Kim Hastreiter's page had no header photo and a broken polaroid).
 * Since the page-weight change of 16 Nov, the A–Z person portraits (src/data/person-portraits.ts) and the club headers and
 * polaroids (src/data/club-profiles.ts) are imported only by src/lib/card-view.server.ts. The server build works out their
 * /assets/<name>-<hash>.webp addresses, but only the browser build writes picture files to the site, so every person and club
 * page asked for pictures that were never uploaded (404). This copies those folders into the browser build under the same
 * names (same content -> same hash, and identical files are written once), so the addresses the server hands out exist.
 */
const SERVER_ONLY_PICTURE_DIRS = [
  "src/assets/people",
  "src/assets/clubs",
  // The redesigned AFTERPARTY pages (src/lib/afterparty-v2.server.ts): Jukebox cut-outs and people thumbnails.
  "src/assets/jukebox-cutouts",
  "src/assets/people-thumbs",
  // Real record sleeves for the LP covers (src/data/song-sleeves.ts, used only by *.server.ts).
  "src/assets/sleeves",
  // Music pages (Lisa, 12 Dec 2026): the YouTube box's video stills and the picture gallery (src/data/music-media.ts).
  "src/assets/yt-thumbs",
  "src/assets/music-pictures",
  // Pictures behind the places and nights out on the AFTERPARTY guest pages (src/data/place-pictures.ts) and the drawn event
  // covers (src/data/event-covers.ts) - both read only by *.server.ts (Lisa 5 Dec 2026: the live boxes asked for 404s).
  "src/assets/place-pictures",
  "src/assets/events",
  // Designer looks (src/data/designer-looks.ts and friends), also read only by *.server.ts (5 Dec 2026: 9 looks were 404).
  "src/assets/looks",
  // The small copies of polaroid cards and place pictures (src/lib/small-pic.ts, scripts/small-pictures.py), handed out only
  // by *.server.ts: missing here from 8 Dec 2026 (PR #392) until 9 Dec, so every person polaroid and club ticket in the name
  // piles, place signs and nights out on the live site was an empty box (Lisa 9 Dec: Andy Warhol blank on Xenon's stage).
  "src/assets/small",
];

function serverOnlyPictures(): Plugin {
  let root = process.cwd();
  return {
    name: "afterparty:server-only-pictures",
    apply: "build",
    applyToEnvironment: (environment) => environment.name === "client",
    configResolved(config) {
      root = config.root;
    },
    generateBundle(_options, bundle) {
      // Two files with the same content (e.g. two songs on one album share a sleeve) are written once, under the first
      // name only - but the server hands out both names (5 Dec 2026: 19 sleeves were 404). So every other name gets its own
      // copy, with the same content hash.
      for (const dir of SERVER_ONLY_PICTURE_DIRS) {
        const abs = path.join(root, dir);
        for (const file of fs.readdirSync(abs).sort()) {
          if (!/\.(webp|jpe?g|png|avif|gif)$/i.test(file)) continue;
          const source = fs.readFileSync(path.join(abs, file));
          const ref = this.emitFile({ type: "asset", name: file, originalFileName: `${dir}/${file}`, source });
          const written = this.getFileName(ref);
          const ext = path.extname(file);
          // "<name>-<hash>": the hash is the last 8 characters (it can contain "-" itself).
          const hash = path.basename(written, ext).slice(-8);
          const wanted = `${path.dirname(written)}/${path.basename(file, ext)}-${hash}${ext}`;
          if (wanted !== written && !bundle[wanted]) this.emitFile({ type: "asset", fileName: wanted, source });
        }
      }
    },
  };
}

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
    // Our browser entry (src/client.tsx): checks the page's code files are all there before it comes to life, so a page
    // Google renders after a publish keeps its full content instead of "Oops - this page didn't load" (soft 404, 3 Dec 2026).
    client: { entry: "client" },
  },
  vite: {
    plugins: [serverOnlyPictures()],
  },
});
