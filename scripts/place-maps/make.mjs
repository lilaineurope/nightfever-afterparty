// The map tags in the place boxes (Lisa, 13 Dec 2026, option B "Real map of the spot"): every pinned Location card gets a
// small square map - the real outline of its country, US state or New York borough in pink halftone dots, with the pink pin
// on the spot. A country, state or borough card is its own solid pink outline. Written to public/place-maps/<slug>.svg, and
// src/data/place-maps.ts lists each slug with the typed tag shown on the box (the state, country or borough).
// Outlines: Natural Earth via world-atlas (countries), US Census via us-atlas (states), NYC Open Data borough boundaries
// (scripts/place-maps/nyc-boroughs.json, simplified) - all public domain / open data, nothing to licence.
//
// Usage (packages are not in package.json, install them for the run):
//   npm i --no-save --no-package-lock --ignore-scripts world-atlas us-atlas topojson-client d3-geo
//   node scripts/vite-run.mjs scripts/place-maps/data.ts rows > /tmp/place-rows.json
//   node scripts/place-maps/make.mjs /tmp/place-rows.json
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import * as topo from "topojson-client";
import { geoMercator, geoPath, geoContains, geoCentroid, geoArea, geoDistance } from "d3-geo";

const require = createRequire(import.meta.url);
const here = path.dirname(new URL(import.meta.url).pathname);
const root = path.resolve(here, "../..");
const rows = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
const world = require("world-atlas/countries-50m.json");
const us = require("us-atlas/states-10m.json");
const countries = topo.feature(world, world.objects.countries).features;
const states = topo.feature(us, us.objects.states).features;
const boroughs = JSON.parse(fs.readFileSync(path.join(here, "nyc-boroughs.json"), "utf8")).features;
const USA = countries.find((f) => f.properties.name === "United States of America");
const UK = countries.find((f) => f.properties.name === "United Kingdom");

const PINK = "#de0074"; // --pink, oklch(0.58 0.24 0)
const S = 100;
const PAD = 10;

const polysOf = (f) => (f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates);
const asFeature = (polys) => ({ type: "Feature", properties: {}, geometry: { type: "MultiPolygon", coordinates: polys } });

/** The main body of a shape: its biggest piece and the pieces near it, plus the piece with the pin (drops far-off islands
 *  and overseas territories, so France is France and not French Guiana too). */
function mainland(f, pin) {
  const polys = polysOf(f).map((c) => ({ c, f: asFeature([c]) }));
  polys.sort((a, b) => geoArea(b.f) - geoArea(a.f));
  const c0 = geoCentroid(polys[0].f);
  const big = geoArea(polys[0].f);
  const keep = polys.filter(
    (p, i) =>
      i === 0 ||
      (pin && geoContains(p.f, pin)) ||
      (geoDistance(geoCentroid(p.f), c0) < 0.12 && geoArea(p.f) > big * 0.002),
  );
  return asFeature(keep.map((p) => p.c));
}

/** Ramer-Douglas-Peucker on screen points, so each file stays a few KB. */
function simplify(pts, eps) {
  if (pts.length < 4) return pts;
  const keep = new Uint8Array(pts.length);
  keep[0] = keep[pts.length - 1] = 1;
  const stack = [[0, pts.length - 1]];
  while (stack.length) {
    const [a, b] = stack.pop();
    let max = 0;
    let at = -1;
    const [ax, ay] = pts[a];
    const [bx, by] = pts[b];
    const dx = bx - ax;
    const dy = by - ay;
    const len = Math.hypot(dx, dy) || 1;
    for (let i = a + 1; i < b; i++) {
      const d = Math.abs(dy * pts[i][0] - dx * pts[i][1] + bx * ay - by * ax) / len;
      if (d > max) (max = d), (at = i);
    }
    if (max > eps && at > 0) {
      keep[at] = 1;
      stack.push([a, at], [at, b]);
    }
  }
  return pts.filter((_, i) => keep[i]);
}

/** The shape as an SVG path in the 100 x 100 box, simplified and rounded. Rings that end up smaller than a dot are left out. */
function pathOf(feature, proj) {
  let d = "";
  const stream = [];
  const ring = [];
  // geoPath gives clipped, projected rings; parse its output back into points to simplify them.
  const raw = geoPath(proj)(feature) ?? "";
  for (const part of raw.split("Z")) {
    const nums = part.match(/-?\d+(\.\d+)?(e-?\d+)?/g);
    if (!nums || nums.length < 6) continue;
    const pts = [];
    for (let i = 0; i + 1 < nums.length; i += 2) pts.push([+nums[i], +nums[i + 1]]);
    const xs = pts.map((p) => p[0]);
    const ys = pts.map((p) => p[1]);
    if (Math.max(...xs) - Math.min(...xs) < 1.2 && Math.max(...ys) - Math.min(...ys) < 1.2) continue;
    const s = simplify(pts, 0.35);
    if (s.length < 3) continue;
    d += "M" + s.map((p) => `${+p[0].toFixed(1)},${+p[1].toFixed(1)}`).join("L") + "Z";
  }
  void stream;
  void ring;
  return d;
}

const pinSvg = (x, y, solid) => {
  // The styleguide's pink pin (a white one with a pink dot on a solid pink shape), point on the spot.
  const body = solid ? "#fff" : PINK;
  const dot = solid ? PINK : "#fff";
  return `<g transform="translate(${(x - 7).toFixed(1)} ${(y - 19).toFixed(1)})"><path d="M7 0C3.1 0 0 3 0 6.8 0 12 7 18.7 7 18.7S14 12 14 6.8C14 3 10.9 0 7 0z" fill="${body}" stroke="#111" stroke-width="1.3"/><circle cx="7" cy="6.7" r="2.4" fill="${dot}" stroke="#111" stroke-width="1"/></g>`;
};

function svgOf(d, pin, solid) {
  const fill = solid ? PINK : "url(#d)";
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${S} ${S}">` +
    `<defs><pattern id="g" width="12.5" height="12.5" patternUnits="userSpaceOnUse"><path d="M12.5 0V12.5H0" fill="none" stroke="#111" stroke-opacity=".07"/></pattern>` +
    `<pattern id="d" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="4" fill="#f4efe6"/><circle cx="2" cy="2" r="1.35" fill="${PINK}"/></pattern></defs>` +
    `<rect width="${S}" height="${S}" fill="#f4efe6"/><rect width="${S}" height="${S}" fill="url(#g)"/>` +
    `<path d="${d}" fill="#111" transform="translate(1.5 2)"/>` +
    `<path d="${d}" fill="${fill}" stroke="#111" stroke-width="1.4" stroke-linejoin="round"/>` +
    (pin ? pinSvg(pin[0], pin[1], solid) : "") +
    `</svg>`
  );
}

const norm = (s) => s.toLowerCase().replace(/^the\s+/, "").replace(/[^a-z]/g, "");
const COUNTRY_ALIAS = { usa: "United States of America", unitedstates: "United States of America", america: "United States of America", england: "United Kingdom", scotland: "United Kingdom", wales: "United Kingdom", britain: "United Kingdom", greatbritain: "United Kingdom", uk: "United Kingdom", holland: "Netherlands", czechrepublic: "Czechia" };
const countryByName = new Map(countries.map((f) => [norm(f.properties.name), f]));
const stateByName = new Map(states.map((f) => [norm(f.properties.name), f]));
const boroughByName = new Map(boroughs.map((f) => [norm(f.properties.name), f]));
boroughByName.set("thebronx", boroughByName.get("bronx"));
const SHORT = { "United States of America": "USA", "United Kingdom": "UK", "Dominican Rep.": "Dominican Rep.", "Bosnia and Herz.": "Bosnia", "Central African Rep.": "C. African Rep." };
const nycBox = ([lng, lat]) => lat > 40.49 && lat < 40.93 && lng > -74.27 && lng < -73.68;
const near = (fs_, p) => fs_.slice().sort((a, b) => geoDistance(geoCentroid(a), p) - geoDistance(geoCentroid(b), p))[0];

/** What a card is drawn on: the shape, whether it is the card's own (solid), and the tag. */
function frameOf(r) {
  const p = [r.lng, r.lat];
  const n = norm(r.name);
  if (n === "newyork" || n === "newyorkcity" || n === "nyc")
    return { shape: asFeature(boroughs.flatMap((b) => polysOf(mainland(b)))), solid: false, tag: "Five boroughs", pin: p };
  const ownBorough = boroughByName.get(n);
  if (ownBorough) return { shape: mainland(ownBorough), solid: true, tag: "", pin: null };
  const ownState = stateByName.get(n) && n !== "newyork" ? stateByName.get(n) : undefined;
  if (ownState) return { shape: mainland(ownState), solid: true, tag: "", pin: null };
  const alias = COUNTRY_ALIAS[n];
  const ownCountry = countryByName.get(n) ?? (alias ? countries.find((f) => f.properties.name === alias) : undefined);
  if (ownCountry && ownCountry !== USA) {
    // England, Scotland, Wales: the whole UK with the pin on the part, tagged UK.
    if (alias === "United Kingdom" && n !== "unitedkingdom" && n !== "uk") return { shape: mainland(UK, p), solid: false, tag: "UK", pin: p };
    return { shape: mainland(ownCountry), solid: true, tag: "", pin: null };
  }
  if (nycBox(p)) {
    const b = boroughs.find((f) => geoContains(f, p)) ?? near(boroughs, p);
    return { shape: mainland(b, p), solid: false, tag: b.properties.name, pin: p };
  }
  if (geoContains(USA, p) || (p[0] < -60 && p[0] > -170 && p[1] > 18 && p[1] < 72 && !countries.some((f) => f !== USA && geoContains(f, p)))) {
    const st = states.find((f) => geoContains(f, p)) ?? near(states, p);
    return { shape: mainland(st, p), solid: false, tag: st.properties.name, pin: p };
  }
  const c = countries.find((f) => geoContains(f, p)) ?? near(countries, p);
  return { shape: mainland(c, p), solid: false, tag: SHORT[c.properties.name] ?? c.properties.name, pin: p };
}

const outDir = path.join(root, "public/place-maps");
fs.mkdirSync(outDir, { recursive: true });
const tags = {};
let bytes = 0;
for (const r of rows) {
  const f = frameOf(r);
  const proj = geoMercator().fitExtent([[PAD, PAD + 4], [S - PAD, S - PAD - 2]], f.shape);
  const d = pathOf(f.shape, proj);
  const pin = f.solid ? geoPath(proj).centroid(f.shape) : f.pin ? proj(f.pin) : null;
  const svg = svgOf(d, pin, f.solid);
  fs.writeFileSync(path.join(outDir, `${r.slug}.svg`), svg);
  bytes += svg.length;
  tags[r.slug] = f.tag;
}
const lines = Object.entries(tags)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([s, t]) => `  ${JSON.stringify(s)}: ${JSON.stringify(t)},`);
fs.writeFileSync(
  path.join(root, "src/data/place-maps.ts"),
  `// Written by scripts/place-maps/make.mjs - do not edit by hand. Every pinned Location card -> the tag typed on its map box
// (its US state, country or New York borough; "" when the card is that country, state or borough itself). The map itself is
// public/place-maps/<slug>.svg (Lisa, 13 Dec 2026: place boxes = "B Real map of the spot").
export const PLACE_MAPS: Record<string, string> = {
${lines.join("\n")}
};
`,
);
console.log(`${rows.length} maps, ${(bytes / 1024).toFixed(0)} KB in all`);
