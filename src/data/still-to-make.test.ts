import { test } from "node:test";
import assert from "node:assert/strict";
import { entityFor } from "./entities";
import { BOOKS_TO_WRITE, FILMS_TO_MAKE, LIBRARY_CARDS } from "./still-to-make";

// The "Still to be made" box links an item's Library name through LIBRARY_CARDS instead of the whole A–Z (page weight,
// 28 Nov 2026): every `library` name must be listed there with the card the A–Z gives it.
test("LIBRARY_CARDS matches the A–Z for every Library name", () => {
  for (const it of [...BOOKS_TO_WRITE, ...FILMS_TO_MAKE]) {
    if (!it.library) continue;
    assert.equal(LIBRARY_CARDS[it.library], entityFor(it.library)?.slug, it.library);
  }
});
