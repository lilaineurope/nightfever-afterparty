import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { isBroadPlace } from "../lib/place-kind";

// Baseline v3 (Lisa 4 Dec 2026): cities, countries, states and neighbourhoods stay out of the place ranking.
describe("isBroadPlace", () => {
  test("cities, countries, states and neighbourhoods are broad", () => {
    for (const n of [
      "New York",
      "San Francisco",
      "Los Angeles",
      "Miami",
      "Berlin",
      "New Jersey",
      "Las Vegas",
      "Gramercy",
      "East Village",
      "Toledo, Ohio",
      "Japan",
    ])
      assert.equal(isBroadPlace(n), true, n);
  });
  test("real spots stay in the ranking", () => {
    for (const n of [
      "Hotel 17",
      "Hotel Chelsea",
      "Burger King",
      "Times Square",
      "Columbus Circle",
      "Grand Central",
      "Claridge's",
      "Bungalow 8",
      "University of Pennsylvania",
      "Coxsackie Correctional Facility",
      "Union Square, San Francisco",
      "Berlin Wall",
      "St. Marks Place",
      "Walt Disney World",
      "Heritage USA (PTL)",
      "Hôtel de Paris Monte-Carlo",
      "Camp Lejeune",
      "Elks Lodge (Harlem)",
    ])
      assert.equal(isBroadPlace(n), false, n);
  });
});
