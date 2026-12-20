// Thin pages kept out of Google (20 Dec 2026): the list only holds real pages, and never a page that grew into a full one.
import { test } from "node:test";
import assert from "node:assert/strict";
import { THIN_PAGES } from "./thin-pages";
import { entityBySlug } from "./entities";
import { PERSON_PROFILES } from "./person-profiles";
import { MEMORIAM } from "./memoriam";
import { screenBySlug } from "./moving-images";
import { artByPage } from "./cover-art";
import { allTapes } from "../lib/tapes.server";
import { pageHead } from "../lib/seo";

test("every thin page is a real page, never a guest, person page or In memoriam page", () => {
  assert.ok(THIN_PAGES.size > 0);
  for (const path of THIN_PAGES) {
    const [, kind, a, b] = path.split("/");
    if (kind === "explore") {
      const e = entityBySlug[a];
      assert.ok(e && e.slug === a, `${path}: no A–Z card with this address - take it off src/data/thin-pages.ts`);
      assert.ok(!e.guest, `${path} is a guest - take it off src/data/thin-pages.ts`);
      assert.ok(!PERSON_PROFILES[a] && !MEMORIAM[a], `${path} is now a full person or In memoriam page - take it off src/data/thin-pages.ts`);
    } else if (kind === "library" && a === "art") {
      assert.ok(artByPage[b], `${path}: no such art page`);
    } else if (kind === "library" && a === "moving-images") {
      assert.ok(screenBySlug[b] || allTapes().some((t) => t.slug === b), `${path}: no such film page`);
    } else assert.fail(`${path}: only A–Z cards and Library art/film pages belong on the thin list`);
  }
});

test("a thin page says noindex, other pages don't", () => {
  const robots = (path: string) => pageHead({ path, title: "t", description: "d" }).meta.find((m) => "name" in m && m.name === "robots");
  const [first] = THIN_PAGES;
  assert.equal((robots(first) as { content: string } | undefined)?.content, "noindex, follow");
  assert.equal(robots("/explore/peppo-vanini"), undefined);
});
