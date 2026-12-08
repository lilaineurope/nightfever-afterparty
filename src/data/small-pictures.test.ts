// Phone speed (Lisa 8 Dec 2026): the name piles, club tickets, place signs and polaroid rows load small copies, so every
// big picture needs one. A new polaroid batch or place picture without them falls back to the big file and slows phones.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";

const assets = join(import.meta.dirname, "..", "assets");
const missingIn = (folder: string, pattern: RegExp, copy: (f: string) => string) =>
  readdirSync(join(assets, folder))
    .filter((f) => pattern.test(f))
    .map(copy)
    .filter((c) => !existsSync(join(assets, c)));

test("every person photo has its 240px copy", () => {
  assert.deepEqual(
    missingIn("people", /-photo\.webp$/, (f) => `people-thumbs/${f.replace(/\.webp$/, "")}-240.webp`),
    [],
    "Run: python3 scripts/people-photo-thumbs.py",
  );
});

test("every polaroid card and place picture has its small copy", () => {
  const missing = [
    ...missingIn("people", /-polaroid\.webp$/, (f) => `small/people--${f}`),
    ...missingIn("clubs", /-polaroid\.webp$/, (f) => `small/clubs--${f}`),
    ...missingIn("place-pictures", /\.webp$/, (f) => `small/place-pictures--${f}`),
  ];
  assert.deepEqual(missing, [], "Run: python3 scripts/small-pictures.py");
});
