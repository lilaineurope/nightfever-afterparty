// Phone speed (Lisa 8 Dec 2026): the name piles, club tickets, place signs and polaroid rows load small copies, so every
// big picture needs one. A new polaroid batch or place picture without them falls back to the big file and slows phones.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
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

// Cher, 12 Dec 2026: her polaroid was replaced but the small copies kept the old picture, because the scripts only
// compared file dates (all equal in a fresh clone). The scripts now record a hash of each original; a changed original
// whose copy was not redone fails here.
const sha = (f: string) => createHash("sha1").update(readFileSync(f)).digest("hex").slice(0, 16);
const staleIn = (manifest: string, original: (copy: string) => string) => {
  const seen: Record<string, string> = JSON.parse(readFileSync(join(assets, "..", "..", "scripts", manifest), "utf8"));
  return Object.entries(seen)
    .filter(([copy]) => existsSync(join(assets, original(copy))))
    .filter(([copy, h]) => sha(join(assets, original(copy))) !== h)
    .map(([copy]) => copy);
};

test("no small copy is older than a changed picture", () => {
  const stale = [
    ...staleIn("people-photo-thumbs.sources.json", (c) => `people/${c.replace(/-240\.webp$/, ".webp")}`),
    ...staleIn("small-pictures.sources.json", (c) => c.replace("--", "/")),
  ];
  assert.deepEqual(stale, [], "Run: python3 scripts/people-photo-thumbs.py and python3 scripts/small-pictures.py");
});

test("every polaroid card and place picture has its small copy", () => {
  const missing = [
    ...missingIn("people", /-polaroid\.webp$/, (f) => `small/people--${f}`),
    ...missingIn("clubs", /-polaroid\.webp$/, (f) => `small/clubs--${f}`),
    ...missingIn("place-pictures", /\.webp$/, (f) => `small/place-pictures--${f}`),
  ];
  assert.deepEqual(missing, [], "Run: python3 scripts/small-pictures.py");
});

// Only server code hands out the small copies, so the browser build has to be told to write them (vite.config.ts,
// SERVER_ONLY_PICTURE_DIRS) - without it the live site asked for 1,050 pictures that were never uploaded (9 Dec 2026).
test("the browser build writes the small copies", async () => {
  const { readFileSync } = await import("node:fs");
  const config = readFileSync(join(import.meta.dirname, "..", "..", "vite.config.ts"), "utf8");
  for (const dir of ["small", "people", "clubs", "place-pictures"])
    assert.ok(config.includes(`"src/assets/${dir}"`), `vite.config.ts SERVER_ONLY_PICTURE_DIRS needs src/assets/${dir}`);
});
