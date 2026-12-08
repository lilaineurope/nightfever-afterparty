import { test } from "node:test";
import assert from "node:assert/strict";
// @ts-expect-error plain .mjs script without types
import { changedUrls, daysAgo } from "../../scripts/indexnow-daily.mjs";

const xml = `<?xml version="1.0"?><urlset>
<url><loc>https://nightfever-afterparty.com/</loc><lastmod>2026-12-05</lastmod></url>
<url><loc>https://nightfever-afterparty.com/episodes/s06e01</loc><lastmod>2026-12-08</lastmod></url>
<url><loc>https://nightfever-afterparty.com/library/x</loc><lastmod>2026-12-07T10:00:00Z</lastmod></url>
<url><loc>https://other.example/a</loc><lastmod>2026-12-08</lastmod></url>
<url><loc>https://nightfever-afterparty.com/no-date</loc></url>
</urlset>`;

test("IndexNow daily: only our pages changed since the given day", () => {
  assert.deepEqual(changedUrls(xml, "2026-12-07"), [
    "https://nightfever-afterparty.com/episodes/s06e01",
    "https://nightfever-afterparty.com/library/x",
  ]);
  assert.equal(changedUrls(xml, null).length, 4);
  assert.equal(daysAgo(new Date("2026-12-09T05:17:00Z"), 1), "2026-12-08");
});
