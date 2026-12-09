import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { LIBRARY_SHARE_PICTURES } from "./library-share-pictures";

// SEO check, 8 Dec 2026: Library art and film/TV pages share their own picture (scripts/og-library.py) when it is listed.
const root = new URL("../../", import.meta.url);

test("every listed Library share picture is there", () => {
  assert.ok(LIBRARY_SHARE_PICTURES.size > 600);
  const missing = [...LIBRARY_SHARE_PICTURES].filter((k) => !existsSync(new URL(`public/og/library/${k}.jpg`, root)));
  assert.deepEqual(missing, [], "run scripts/og-library-data.ts + scripts/og-library.py");
});
