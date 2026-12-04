import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";
import { withPageCache } from "./lib/page-cache";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

// Route ids from the router's code ("/library_/moving-images/$slug") leak into the JS bundle, and Google tried one as an
// address (404, daily check 30 Nov 2026). Send any such address to the real page it points at: "library_" -> "library",
// and an unfilled "$param" segment drops off, so "/library_/moving-images/$slug" lands on the Moving Images shelf.
function leakedRouteTarget(pathname: string): string | null {
  let path: string;
  try {
    path = decodeURIComponent(pathname);
  } catch {
    return null;
  }
  if (!/(^|\/)[a-z-]+_(\/|$)|\/\$/.test(path)) return null;
  const parts = path.split("/").filter(Boolean);
  const kept = parts.map((p) => p.replace(/_$/, "")).filter((p) => !p.startsWith("$"));
  const [top, shelf] = kept;
  if (top === "library" && kept.length === 2 && (shelf === "moving-images" || shelf === "art"))
    return `/library?cat=${shelf}`;
  if (
    top === "library" &&
    kept.length === 2 &&
    shelf &&
    ["designer", "look", "shop"].includes(shelf)
  )
    return "/library";
  const target = "/" + kept.join("/");
  return target === path ? null : target;
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      const leaked = leakedRouteTarget(new URL(request.url).pathname);
      if (leaked) return new Response(null, { status: 301, headers: { location: leaked } });
      // Page cache (speed, 4 Dec 2026, src/lib/page-cache.ts): a kept page is answered before the server code is even
      // loaded, so a visit that hits the cache skips the server waking up as well as building the page.
      return await withPageCache(request, ctx, async () => {
        const handler = await getServerEntry();
        const response = await handler.fetch(request, env, ctx);
        return await normalizeCatastrophicSsrResponse(response);
      });
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
