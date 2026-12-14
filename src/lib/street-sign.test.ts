import { test } from "node:test";
import assert from "node:assert/strict";
import { getsSign, signLines } from "./street-sign";

test("short names stay on one big line", () => {
  const r = signLines("Halston");
  assert.deepEqual(r.lines, ["HALSTON"]);
  assert.ok(r.size >= 40);
});

test("long names break into two readable lines", () => {
  const r = signLines("Christopher Amazing");
  assert.deepEqual(r.lines, ["CHRISTOPHER", "AMAZING"]);
  assert.ok(r.size >= 25);
});

test("brackets are dropped and every line fits the sign", () => {
  for (const n of [
    "Joey Ramone",
    "Bootsy Collins",
    "Funkmaster Flex",
    "Harley Quinn (DJ)",
    "Olivier Coquelin de Lisle",
  ]) {
    const r = signLines(n);
    assert.ok(!r.lines.join(" ").includes("("));
    for (const l of r.lines) assert.ok(l.length * 0.78 * r.size <= 228.5, `${n}: ${l} @ ${r.size}`);
  }
});

test("people on the no-polaroid list get no sign", () => {
  for (const n of [
    "Donald Trump",
    "Robert 'Freeze' Riggs",
    "Sean Combs",
    "The Pine Sisters",
    "Lauren Pine",
  ])
    assert.equal(getsSign(n), false, n);
  assert.equal(getsSign("Halston"), true);
});
