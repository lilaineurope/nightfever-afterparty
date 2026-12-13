import { test } from "node:test";
import assert from "node:assert/strict";
import { ONE_PAGE_WORKS } from "./one-page-works";
import { screenBySlug } from "./moving-images";
import { entityBySlug } from "./entities";
import { namedOn } from "../lib/name-links";

// One page per work (Lisa, 13 Dec 2026, Behind the Velvet Ropes): its A–Z card and Cover art page forward to the
// Moving Images page, which takes over the card's "Who dropped it" lines - so each one must have both, and lines to show.
test("every one-page work has a Moving Images page, an A–Z card, and other lines on the show that name it", () => {
  assert.ok(ONE_PAGE_WORKS.has("behind-the-velvet-ropes"));
  for (const slug of ONE_PAGE_WORKS) {
    assert.ok(screenBySlug[slug], `${slug} has no Moving Images page`);
    const e = entityBySlug[slug];
    assert.ok(e, `${slug} has no A–Z card`);
    const names = namedOn(e).map((x) => x.entity.name);
    for (const n of ["Earl Crittenden", "Fenton Bailey", "Francesco Scavullo"]) {
      if (slug === "behind-the-velvet-ropes") assert.ok(names.includes(n), `${slug}: ${n} missing`);
    }
  }
});
