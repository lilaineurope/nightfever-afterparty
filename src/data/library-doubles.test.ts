import { test } from "node:test";
import assert from "node:assert/strict";
import { DESIGNER_FACTS } from "./designer-facts";
import { FASHION_DESIGNERS } from "./library-fashion";

// Thread "Fix thin and doubled pages Google skips" (17 Dec 2026): every designer fact belongs to a designer on the shelf.
// (The poster fold - ArtPiece.screen in cover-art.ts - can't be loaded here: cover-art imports the pictures.)
test("every designer fact is for a designer or label on the shelf, with a source", () => {
  const slugs = new Set(FASHION_DESIGNERS.map((d) => d.slug));
  for (const [slug, f] of Object.entries(DESIGNER_FACTS)) {
    assert.ok(slugs.has(slug), `${slug} is not on the Designers & labels shelf`);
    assert.ok(f.source && f.about.length > 40, `${slug} needs an about line and a source`);
  }
});
