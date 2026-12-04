import { test } from "node:test";
import assert from "node:assert/strict";
import { isFresh, mayKeep, nextStockholmRefresh, withPageCache } from "../lib/page-cache";

// The page cache (speed, 4 Dec 2026, src/lib/page-cache.ts).

test("page cache: a kept page is fresh until 00:20 Stockholm time, never longer than 6 hours", () => {
  // 3 Dec 2026 23:00 Stockholm (CET, UTC+1) = 22:00 UTC -> next refresh 4 Dec 00:20 Stockholm = 3 Dec 23:20 UTC.
  const at = Date.UTC(2026, 11, 3, 22, 0);
  assert.equal(nextStockholmRefresh(at), Date.UTC(2026, 11, 3, 23, 20));
  assert.ok(isFresh(at, at + 60 * 60_000));
  assert.ok(!isFresh(at, Date.UTC(2026, 11, 3, 23, 21)));
  // Kept at 00:10 Stockholm: the counts of the night aren't in yet, so it is refreshed at 00:20 the same night.
  const justAfterMidnight = Date.UTC(2026, 11, 3, 23, 10);
  assert.equal(nextStockholmRefresh(justAfterMidnight), Date.UTC(2026, 11, 3, 23, 20));
  // Kept at noon: fresh for 6 hours, not until midnight.
  const noon = Date.UTC(2026, 11, 4, 11, 0);
  assert.ok(isFresh(noon, noon + 5 * 60 * 60_000));
  assert.ok(!isFresh(noon, noon + 6 * 60 * 60_000 + 1));
  // Summer time (CEST, UTC+2): 00:20 Stockholm = 22:20 UTC.
  assert.equal(nextStockholmRefresh(Date.UTC(2026, 6, 1, 20, 0)), Date.UTC(2026, 6, 1, 22, 20));
  assert.ok(!isFresh(Number.NaN, noon));
});

test("page cache: only plain page visits are kept", () => {
  const page = (path: string, init?: RequestInit) =>
    new Request(`https://nightfever-afterparty.com${path}`, init);
  assert.ok(mayKeep(page("/explore/studio-54", { headers: { accept: "text/html" } })));
  assert.ok(mayKeep(page("/jukebox?club=paradise-garage")));
  assert.ok(!mayKeep(page("/explore/studio-54", { method: "POST" })));
  assert.ok(!mayKeep(page("/guestbook")));
  assert.ok(!mayKeep(page("/guestbook/admin")));
  assert.ok(!mayKeep(page("/unsubscribe")));
  assert.ok(!mayKeep(page("/contact")));
  assert.ok(!mayKeep(page("/shop-test")));
  assert.ok(!mayKeep(page("/_serverFn/abc")));
  assert.ok(!mayKeep(page("/", { headers: { authorization: "Bearer x" } })));
  assert.ok(!mayKeep(page("/", { headers: { cookie: "a=1; sb-access-token=x" } })));
  assert.ok(!mayKeep(page("/", { headers: { accept: "application/json" } })));
});

test("page cache: without Cloudflare's cache nothing changes", async () => {
  const response = new Response("<p>hi</p>", { headers: { "content-type": "text/html" } });
  const out = await withPageCache(
    new Request("https://nightfever-afterparty.com/"),
    undefined,
    async () => response,
  );
  assert.equal(out, response);
  assert.equal(out.headers.get("x-afterparty-cache"), null);
});
