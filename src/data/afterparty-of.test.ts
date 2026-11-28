import { test } from "node:test";
import assert from "node:assert/strict";
import { afterpartyOf, entities } from "./entities";
import { afterpartyForSlug } from "./afterparty-of";

// The light lookup the name links use must agree with the A–Z for every card (clean-up, 28 Nov 2026).
test("afterparty-of: the light guest lookup matches entities.ts for every card", () => {
  for (const e of entities) assert.equal(afterpartyForSlug(e.slug), afterpartyOf(e), e.slug);
});
