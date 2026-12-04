import { test } from "node:test";
import assert from "node:assert/strict";
import { entities, slugify, wiringRules } from "./entities";
import { sceneEvents } from "./scene";
import { guests } from "./guests";

// Speed (4 Dec 2026): entities.ts files events and guest stories under 5-letter pieces of their text so each card checks
// only the few that can match. This is the old, slow way (every card against every event and guest): both must agree.
test("entities: indexed event and guest-story wiring matches the full check for every card", () => {
  const { clean, placesOf } = wiringRules;
  const evs = sceneEvents.map((ev) => ({
    ev,
    slugs: new Set([...ev.figures.map(slugify), ...placesOf(ev.place).map(slugify)]),
    text: (ev.title + " " + ev.text).toLowerCase(),
  }));
  const gs = guests.map((g) => ({
    g,
    scenes: new Set(g.scenes.map(slugify)),
    text: [g.now, ...g.timeline.map((t) => t.text)].join(" ").toLowerCase(),
  }));
  for (const e of entities) {
    const n = clean(e.name);
    const loose = n.length >= 5 ? n : null;
    const self = slugify(e.name);
    const events = evs
      .filter(
        ({ ev, slugs, text }) =>
          (e.guest && ev.people.includes(e.guest.slug)) ||
          slugs.has(self) ||
          (!!loose && text.includes(loose)),
      )
      .map((x) => x.ev);
    const stories = gs
      .filter(
        ({ g, scenes, text }) =>
          g !== e.guest && (scenes.has(self) || (!!loose && text.includes(loose))),
      )
      .map((x) => x.g);
    assert.deepEqual(e.events, events, `${e.slug}: events`);
    assert.deepEqual(e.inGuestStories, stories, `${e.slug}: guest stories`);
  }
});
