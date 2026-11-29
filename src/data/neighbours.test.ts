import { test } from "node:test";
import assert from "node:assert/strict";
import { neighbours } from "../lib/neighbours";

// "More on this shelf" (SEO check, 29 Nov 2026): every item on a shelf is linked from at least one other item's page.
test("neighbours links every item from another page and never the page itself", () => {
  for (const size of [1, 2, 5, 9, 40]) {
    const list = Array.from({ length: size }, (_, i) => i);
    const linked = new Set<number>();
    for (const self of list) {
      const more = neighbours(list, (x) => x === self, 8);
      assert.ok(!more.includes(self), `${size}: item ${self} links itself`);
      assert.equal(new Set(more).size, more.length, `${size}: item ${self} repeats a neighbour`);
      assert.equal(more.length, Math.min(8, size - 1));
      more.forEach((x) => linked.add(x));
    }
    if (size > 1) assert.equal(linked.size, size, `${size}: some items are linked from no page`);
  }
});
