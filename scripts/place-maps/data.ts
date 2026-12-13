// Every Location card with its pin, for scripts/place-maps/make.mjs (the map tags in the place boxes, Lisa 13 Dec 2026).
// Usage: node scripts/vite-run.mjs scripts/place-maps/data.ts rows > /tmp/place-rows.json
import { entities, entityFor } from "@/data/entities";
import { LOCATIONS } from "@/data/locations";

export function rows() {
  const pin = new Map<string, { lat: number; lng: number }>();
  for (const l of LOCATIONS) {
    const e = entityFor(l.name);
    if (e && !pin.has(e.slug)) pin.set(e.slug, { lat: l.lat, lng: l.lng });
  }
  return entities
    .filter((e) => e.category === "Location" && pin.has(e.slug))
    .map((e) => ({ slug: e.slug, name: e.name, ...pin.get(e.slug)! }));
}
