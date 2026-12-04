// Page cache (speed, Lisa "yes to all", 4 Dec 2026). Most of a page's wait was the server waking up and building it
// (time to first byte 1.9-2.8 s, 63-72% of the load time in Cloudflare's Web Vitals). The site runs on Cloudflare
// Workers through Lovable, so a finished page is kept in Cloudflare's cache in the data centre that served it and the next
// visitor there gets it without the server building it again.
//
// - Fresh after every publish: the cache key carries this build's id (BUILD_ID, set by vite.config.ts at build time), so a
//   new publish never serves an old page (old pages would also point at code files the publish deleted).
// - Fresh every day: a kept page counts as fresh until 00:20 Stockholm time ("Most popular today" and the daily picks change
//   at midnight) and never longer than 6 hours. After that the visitor still gets the kept page at once while a new one
//   is built in the background for the next visitor (stale-while-revalidate, done by hand: the Cache API can't).
// - Only plain page visits: GET, HTML, status 200, no cookie set, no login. Pages that show live entries (guestbook,
//   unsubscribe, shop test, contact) and server calls are never kept.
// - Where the cache isn't available (local dev, `vite preview`, a host without the Cache API) nothing changes.
// - Every page answer says what happened in the `x-afterparty-cache` header: hit, stale, miss or bypass.

declare const __AFTERPARTY_BUILD__: string | undefined;

const BUILD_ID = typeof __AFTERPARTY_BUILD__ === "string" ? __AFTERPARTY_BUILD__ : "dev";

/** Pages whose content changes without a publish, or that must never be shared between visitors. */
const NEVER_KEPT = [
  /^\/guestbook/,
  /^\/unsubscribe/,
  /^\/shop-test/,
  /^\/contact/,
  /^\/_serverFn/,
  /^\/api\//,
];

const MAX_FRESH_MS = 6 * 60 * 60_000;
const KEEP_SECONDS = 2 * 24 * 60 * 60; // how long Cloudflare may hold a copy at all (stale ones are refreshed on use)
const CACHED_AT = "x-afterparty-cached-at";

type WaitCtx = { waitUntil?: (p: Promise<unknown>) => void } | undefined;

/** Cloudflare's waitUntil, so a copy can be saved after the visitor has their page. Nitro hands the server entry only the
 *  request (ctx is empty there), with waitUntil put on the request itself (nitro's cloudflare preset, augmentReq). */
function backgroundTasks(
  request: Request,
  ctx: unknown,
): ((p: Promise<unknown>) => void) | undefined {
  const fromCtx = (ctx as WaitCtx)?.waitUntil;
  if (typeof fromCtx === "function") return fromCtx.bind(ctx);
  const req = request as Request & {
    waitUntil?: (p: Promise<unknown>) => void;
    runtime?: { cloudflare?: { context?: { waitUntil?: (p: Promise<unknown>) => void } } };
  };
  if (typeof req.waitUntil === "function") return req.waitUntil;
  const context = req.runtime?.cloudflare?.context;
  if (context && typeof context.waitUntil === "function") return context.waitUntil.bind(context);
  return undefined;
}

function edgeCache(): Cache | undefined {
  try {
    const store = (globalThis as { caches?: { default?: Cache } }).caches;
    return store?.default;
  } catch {
    return undefined;
  }
}

/** 00:20 Stockholm time, the next one after `now` (ms). */
export function nextStockholmRefresh(now: number): number {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Stockholm",
    hourCycle: "h23",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).formatToParts(new Date(now));
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value ?? 0);
  const sinceMidnight = ((get("hour") * 60 + get("minute")) * 60 + get("second")) * 1000;
  const refreshAt = 20 * 60_000;
  const wait =
    sinceMidnight < refreshAt
      ? refreshAt - sinceMidnight
      : 24 * 60 * 60_000 - sinceMidnight + refreshAt;
  return now + wait;
}

/** Whether a page kept at `cachedAt` still counts as fresh at `now`. */
export function isFresh(cachedAt: number, now: number): boolean {
  if (!Number.isFinite(cachedAt) || cachedAt > now) return false;
  return now < Math.min(cachedAt + MAX_FRESH_MS, nextStockholmRefresh(cachedAt));
}

export function mayKeep(request: Request): boolean {
  if (request.method !== "GET") return false;
  const url = new URL(request.url);
  if (NEVER_KEPT.some((re) => re.test(url.pathname))) return false;
  if (request.headers.has("authorization")) return false;
  if (/(^|;\s*)sb-/.test(request.headers.get("cookie") ?? "")) return false; // a signed-in Supabase session
  const accept = request.headers.get("accept") ?? "";
  return accept === "" || accept.includes("text/html") || accept.includes("*/*");
}

function cacheKey(request: Request): Request {
  const url = new URL(request.url);
  url.searchParams.set("__afterparty_build", BUILD_ID);
  return new Request(url.toString(), { method: "GET" });
}

// Why the cache answered as it did (4 Dec 2026: live pages said "miss" on every load). Shown in x-afterparty-cache-note:
// whether Cloudflare's waitUntil was found, how the last save of a page into the cache went, and why a page wasn't kept.
let lastSave = "none yet";
let lastLookup = "none yet";

function withCacheHeader(response: Response, state: string, note?: string): Response {
  const out = new Response(response.body, response);
  out.headers.set("x-afterparty-cache", state);
  if (note) out.headers.set("x-afterparty-cache-note", note);
  out.headers.delete(CACHED_AT);
  return out;
}

function keepable(response: Response): boolean {
  return (
    response.status === 200 &&
    (response.headers.get("content-type") ?? "").includes("text/html") &&
    !response.headers.has("set-cookie") &&
    !/no-store|private/.test(response.headers.get("cache-control") ?? "")
  );
}

async function store(cache: Cache, key: Request, response: Response): Promise<void> {
  const copy = new Response(response.body, response);
  copy.headers.set("cache-control", `public, max-age=${KEEP_SECONDS}`);
  copy.headers.set(CACHED_AT, String(Date.now()));
  try {
    await cache.put(key, copy);
    lastSave = `ok ${new Date().toISOString()}`;
  } catch (err) {
    lastSave = `failed: ${err instanceof Error ? err.message : String(err)}`.slice(0, 200);
  }
}

/** Answers a page visit from the cache when it can; otherwise `render` builds it (and a copy is kept). */
export async function withPageCache(
  request: Request,
  ctx: unknown,
  render: () => Promise<Response>,
): Promise<Response> {
  const cache = edgeCache();
  if (!cache || !mayKeep(request)) {
    const response = await render();
    return cache ? withCacheHeader(response, "bypass") : response;
  }
  const wait = backgroundTasks(request, ctx);
  const key = cacheKey(request);
  let kept: Response | undefined;
  try {
    kept = await cache.match(key);
    lastLookup = kept ? "found" : "not found";
  } catch (err) {
    kept = undefined;
    lastLookup = `failed: ${err instanceof Error ? err.message : String(err)}`.slice(0, 200);
  }
  if (kept) {
    const fresh = isFresh(Number(kept.headers.get(CACHED_AT)), Date.now());
    if (!fresh && wait) {
      // Refresh in the background; the visitor gets the kept page now.
      wait(
        render()
          .then((r) => (keepable(r) ? store(cache, key, r) : undefined))
          .catch(() => undefined),
      );
    }
    if (fresh || wait) return withCacheHeader(kept, fresh ? "hit" : "stale");
  }
  const response = await render();
  if (!keepable(response)) {
    const cc = response.headers.get("cache-control") ?? "-";
    const why = `not kept: status ${response.status}, type ${response.headers.get("content-type") ?? "-"}, cookie ${response.headers.has("set-cookie") ? "yes" : "no"}, cache-control ${cc}`;
    return withCacheHeader(response, "miss", why);
  }
  const [forVisitor, forCache] = response.body ? response.body.tee() : [null, null];
  const visitorResponse = new Response(forVisitor, response);
  const saving = store(cache, key, new Response(forCache, response)).catch(() => undefined);
  if (wait) wait(saving);
  return withCacheHeader(
    visitorResponse,
    "miss",
    `waitUntil ${wait ? "yes" : "no"}; lookup ${lastLookup}; last save ${lastSave}; build ${BUILD_ID}`,
  );
}
