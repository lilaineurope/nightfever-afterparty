import { cardTo } from "@/lib/card-link";
import { pageHead } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { HOME_HINTS } from "@/data/locations";
import { episodeShort } from "@/data/episodes";
import { getMapPage, getSpotLines } from "@/lib/map-page.functions";
import type { MapLine, MapPlace, MapSpot } from "@/lib/map-page.server";
import { episodeById, episodePath, episodes, stageName } from "@/data/episodes";
import { Timestamp } from "@/components/episode-player";
import { SiteFooter } from "@/components/site-footer";
import { MapHeader } from "@/components/map-header";
import { AfterpartyPicker } from "@/components/afterparty-picker";
import { RoomsMapSection } from "@/components/map-sections";
import { getEpisodeMap } from "@/lib/episode-map.functions";
import type { RoomsMap } from "@/lib/map-view";
import { TellMe } from "@/components/tell-me";

// Episodes with their own AFTERPARTY page (the rest stay plain text in the map boxes).
const BUILT = new Set<string>(episodes.map((e) => e.id));

/** `?at=<slug>` opens the big map at that club, place or event with its box open (Lisa, 27 Nov 2026: every page's map
 *  link goes straight to its pin); `?layer=home` opens the Bring us home list. */
type MapSearch = { at?: string; layer?: "home"; ep?: string };

export const Route = createFileRoute("/map")({
  staticData: { sitemap: true },
  validateSearch: (s: Record<string, unknown>): MapSearch => ({
    ...(typeof s["at"] === "string" && /^[a-z0-9-]+$/.test(s["at"]) ? { at: s["at"] } : {}),
    ...(s["layer"] === "home" ? { layer: "home" as const } : {}),
    // `?ep=<id>` shows one AFTERPARTY's places as numbered stops (Lisa, 27 Nov 2026: "on the map page itself ... per
    // afterparty").
    ...(typeof s["ep"] === "string" && BUILT.has(s["ep"]) ? { ep: s["ep"] } : {}),
  }),
  loader: () => getMapPage(),
  component: MapPage,
  head: () =>
    pageHead({
      path: "/map",
      title: "Map of NYC club kid history – every club in Night Fever",
      description:
        "Every real place named in Night Fever on one map - clubs, streets, schools and cities - with the people, music, books and stories connected to each. Dive in!",
      image: "/og/home.jpg",
    }),
});

// The pins, their boxes and the Bring us home list are worked out on the server (src/lib/map-page.server.ts, page weight
// 28 Nov 2026): only what the page shows reaches the browser, not the whole A–Z.
const DECADES = ["1960s", "1970s", "1980s", "1990s", "2000s"];

declare global {
  interface Window {
    // Leaflet, loaded from a CDN on this page only (free map tiles, no key: Lisa, 22 Nov 2026).
    L?: any;
  }
}

// Free tiles: the OpenStreetMap tile server (no key, credit shown), turned to the paper look in src/styles.css (.nf-map).
// The Google Maps key only worked on lovable.app, not on nightfever-afterparty.com; CARTO tiles now need a key too.
const LEAFLET = "https://unpkg.com/leaflet@1.9.4/dist/leaflet";
const TILES = "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
const CREDIT =
  '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';

const BRING_HOME = "Bring us home";

const HOME_HEADS: Record<string, string> = { Club: "Clubs", Event: "Events", Location: "Places" };

/** How many places the list draws at first, and how many more each time it is scrolled to the end. */
const LIST_STEP = 40;

type Layer = "All" | "Clubs" | "Events" | "Places" | "World" | typeof BRING_HOME;
const LAYERS: Layer[] = ["All", "Clubs", "Events", "Places", "World"];
// Events sit on their club's own pin, so they get a layer of their own; everywhere else the club's box lists them.
const inLayer = (s: MapSpot, l: Layer) =>
  l === "Events"
    ? !!s.event
    : s.event
      ? false
      : l === "All"
        ? true
        : l === "Clubs"
          ? s.club && !s.world
          : l === "Places"
            ? !s.club && !s.world
            : l === "World"
              ? s.world
              : false;

const chip = (on: boolean) =>
  `rounded-full border-2 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider transition ${
    on
      ? "border-[#111] bg-[#111] text-[#f6f0ea]"
      : "border-[#111] bg-[#f6f0ea] text-[#111] hover:bg-pink hover:text-pink-foreground"
  }`;

function MapPage() {
  const { spots, homeless } = Route.useLoaderData();
  // What happened at each pin, for the "Events here" line in its box.
  const eventsAt = useMemo(() => {
    const m = new Map<string, MapPlace[]>();
    for (const s of spots) if (s.event) m.set(s.key.slice(3), s.places);
    return m;
  }, [spots]);
  const headerPins = useMemo(
    () =>
      spots.map((s) => ({
        lat: s.lat,
        lng: s.lng,
        club: s.club,
        event: s.event,
        world: s.world,
        mentions: s.mentions,
        name: s.places[0]?.name ?? "",
      })),
    [spots],
  );
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  // One AFTERPARTY at a time (?ep=): its clubs and places as numbered pins, the nights-out list beside the map.
  const ep = search.ep;
  const [epMap, setEpMap] = useState<{ id: string; map: RoomsMap | null } | null>(null);
  useEffect(() => {
    if (!ep || epMap?.id === ep) return;
    getEpisodeMap({ data: ep })
      .then((m) => setEpMap({ id: ep, map: m }))
      .catch(() => setEpMap({ id: ep, map: null }));
  }, [ep, epMap]);
  const epStops = ep && epMap?.id === ep ? (epMap.map?.stops ?? []) : [];
  const pickEpisode = (id: string) =>
    void navigate({ search: id ? { ep: id } : {}, replace: true, resetScroll: false });
  const [layer, setLayer] = useState<Layer>(search.layer === "home" ? BRING_HOME : "All");
  const [decade, setDecade] = useState<string>("any");
  const [active, setActive] = useState<string | null>(null);
  // A pin's "In the episodes" lines load when its box opens (page weight, 28 Nov 2026).
  const [spotLines, setSpotLines] = useState<Record<string, MapLine[]>>({});
  useEffect(() => {
    if (!active || spotLines[active]) return;
    let live = true;
    getSpotLines({ data: active })
      .then((l) => live && setSpotLines((m) => ({ ...m, [active]: l })))
      .catch(() => undefined);
    return () => {
      live = false;
    };
  }, [active, spotLines]);
  const mapEl = useRef<HTMLDivElement>(null);
  const mapRef = useRef<any>(null);
  const markers = useRef<any[]>([]);
  const canDrawPins = useRef(true);
  const [ready, setReady] = useState(false);
  // The list starts with the first places and adds more as it is scrolled (or a pin is tapped) - speed, 16 Nov 2026.
  const [limit, setLimit] = useState(LIST_STEP);
  useEffect(() => setLimit(LIST_STEP), [layer, decade]);

  const inDecade = (s: MapSpot) => decade === "any" || s.decades.includes(decade);
  const visible = useMemo(
    () => (layer === BRING_HOME ? [] : spots.filter((s) => inLayer(s, layer) && inDecade(s))),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [spots, layer, decade],
  );
  const layerCount = (l: Layer) => spots.filter((s) => inLayer(s, l) && inDecade(s)).length;
  const decadeCount = (d: string) =>
    spots.filter(
      (s) =>
        inLayer(s, layer === BRING_HOME ? "All" : layer) && (d === "any" || s.decades.includes(d)),
    ).length;

  useEffect(() => {
    if (!mapEl.current) return;
    const init = () => {
      if (!mapEl.current || !window.L || mapRef.current) return;
      const L = window.L;
      // Pins are drawn with SVG, or with canvas where the browser says it has no SVG. Without either, Leaflet has nothing to
      // draw them with and crashed the whole page on the first pin (Lovable monitoring, 13 Dec 2026: 77 of 123 map visits
      // since 6 Dec, automated Chrome visitors from Singapore and China). Then the map shows its streets and the list works.
      const renderer = L.Browser.svg ? L.svg() : L.Browser.canvas ? L.canvas() : null;
      canDrawPins.current = !!renderer;
      mapRef.current = L.map(mapEl.current, {
        zoomControl: true,
        worldCopyJump: true,
        ...(renderer ? { renderer } : {}),
      }).setView(
        [40.735, -73.99],
        13,
      );
      L.tileLayer(TILES, { attribution: CREDIT, maxZoom: 19 }).addTo(mapRef.current);
      setReady(true);
    };
    if (window.L) return init();
    if (!document.querySelector(`link[href="${LEAFLET}.css"]`)) {
      const css = document.createElement("link");
      css.rel = "stylesheet";
      css.href = `${LEAFLET}.css`;
      document.head.appendChild(css);
    }
    // Load Leaflet once: a second copy would replace window.L under a map built with the first, and its pins crash.
    const loading = document.querySelector<HTMLScriptElement>(`script[src="${LEAFLET}.js"]`);
    if (loading) {
      loading.addEventListener("load", init);
      return;
    }
    const js = document.createElement("script");
    js.src = `${LEAFLET}.js`;
    js.async = true;
    js.onload = init;
    document.head.appendChild(js);
  }, []);

  // World shows the whole world; the other layers go back to downtown New York.
  useEffect(() => {
    if (!ready || layer === BRING_HOME) return;
    if (layer === "World" && visible.length) {
      mapRef.current.fitBounds(
        visible.map((s) => [s.lat, s.lng]),
        { padding: [30, 30] },
      );
    } else {
      mapRef.current.setView([40.735, -73.99], 13);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, layer]);

  useEffect(() => {
    if (!ready) return;
    const L = window.L;
    markers.current.forEach((m) => m.remove());
    if (ep) {
      markers.current = epStops.map((s) =>
        L.marker([s.lat, s.lng], {
          icon: L.divIcon({
            className: "",
            html: `<span class="map-stop${s.club ? " map-stop-club" : ""}">${s.n}</span>`,
            iconSize: [26, 26],
            iconAnchor: [13, 13],
          }),
        })
          .bindTooltip(`${s.n} · ${s.name}`, { direction: "top", offset: [0, -12] })
          .on("click", () =>
            document
              .getElementById(`stop-${s.n}`)
              ?.scrollIntoView({ behavior: "smooth", block: "nearest" }),
          )
          .addTo(mapRef.current),
      );
      if (epStops.length)
        mapRef.current.fitBounds(
          epStops.map((s) => [s.lat, s.lng]),
          { padding: [40, 40], maxZoom: 15 },
        );
      return;
    }
    // No SVG or canvas in this browser: no club and place pins (the list beside the map still works).
    if (!canDrawPins.current) {
      markers.current = [];
      return;
    }
    // Biggest first, so small pins sit on top and stay clickable; the picked pin last of all.
    const order = [...visible].sort(
      (a, b) => Number(a.key === active) - Number(b.key === active) || b.mentions - a.mentions,
    );
    markers.current = order.map((s) => {
      const on = s.key === active;
      const m = L.circleMarker([s.lat, s.lng], {
        radius: on ? 9 : 4 + Math.min(Math.log2(1 + s.mentions), 5),
        color: "#111111",
        weight: 2,
        fillColor: on ? "#e6007e" : s.event ? "#f6e06a" : s.club ? "#111111" : "#f6f0ea",
        fillOpacity: 1,
      })
        .bindTooltip(s.places.map((p) => p.name).join(" / "), { direction: "top", offset: [0, -6] })
        .addTo(mapRef.current);
      m.on("click", () => {
        setActive(s.key);
        const at = visible.indexOf(s);
        setLimit((l) => Math.max(l, at + 1));
        // wait a frame so a place further down the list is drawn before scrolling to it
        requestAnimationFrame(() =>
          document
            .getElementById(`spot-${s.key}`)
            ?.scrollIntoView({ behavior: "smooth", block: "nearest" }),
        );
      });
      return m;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, visible, active, ep, epMap]);

  const focus = (s: MapSpot) => {
    setActive(s.key);
    mapRef.current?.setView([s.lat, s.lng], Math.max(mapRef.current.getZoom(), 15));
  };

  // Opened from a page's map (?at=<slug>): its layer, its box open and scrolled into view, then (once the map has
  // loaded) its pin in the middle.
  const target = useMemo(
    () =>
      search.at
        ? (spots.find((x) => !x.event && x.places.some((p) => p.slug === search.at)) ??
          spots.find((x) => x.places.some((p) => p.slug === search.at)))
        : undefined,
    [spots, search.at],
  );
  useEffect(() => {
    if (!target) return;
    const l: Layer = target.event ? "Events" : target.world ? "World" : "All";
    setLayer(l);
    setDecade("any");
    setActive(target.key);
    // after the layer's own list reset (the effect above)
    const t = setTimeout(() => {
      setLimit((n) => Math.max(n, spots.filter((x) => inLayer(x, l)).indexOf(target) + 1));
      setTimeout(
        () =>
          document
            .getElementById(`spot-${target.key}`)
            ?.scrollIntoView({ behavior: "smooth", block: "nearest" }),
        60,
      );
    }, 100);
    return () => clearTimeout(t);
  }, [target, spots]);
  useEffect(() => {
    if (!ready || !target) return;
    // after the layer's own zoom (the effect above), so the pin wins
    const t = setTimeout(() => mapRef.current?.setView([target.lat, target.lng], 16), 150);
    return () => clearTimeout(t);
  }, [ready, target]);

  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* The header (Lisa, 27 Nov 2026, "H1"): the drawn city with every pin, the title over uptown. */}
      <div className="map-hdr">
        <MapHeader pins={headerPins} />
        <h1 className="timeline-title map-hdr-title">
          <span className="timeline-strip timeline-strip-ink">The scene,</span>
          {" "}
          <br />
          <span className="timeline-strip timeline-strip-pink">pinned</span>
        </h1>
      </div>
      <section className="place-hero px-4 pb-8 pt-8 text-center">
        <p className="mx-auto max-w-2xl text-base text-muted-foreground">
          Every club and place named in Night Fever, one pin each. Clubs are black, places are open,
          events are yellow, and each pin opens its own page with the guests who were there. Pick a
          layer, or a decade from the Timeline.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {LAYERS.map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => {
                setLayer(l);
                if (ep) pickEpisode("");
              }}
              aria-pressed={layer === l && !ep}
              className={chip(layer === l && !ep)}
            >
              {l === "All" ? "Everything" : l}{" "}
              <span className={layer === l ? "text-pink" : "text-[#777]"}>{layerCount(l)}</span>
            </button>
          ))}
          {homeless.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setLayer(BRING_HOME);
                if (ep) pickEpisode("");
              }}
              aria-pressed={layer === BRING_HOME && !ep}
              className={chip(layer === BRING_HOME && !ep)}
            >
              {BRING_HOME}{" "}
              <span className={layer === BRING_HOME ? "text-pink" : "text-[#777]"}>
                {homeless.length}
              </span>
            </button>
          )}
        </div>
        {layer !== BRING_HOME && !ep && (
          <div className="mt-3 flex flex-wrap justify-center gap-2" aria-label="Decade">
            {["any", ...DECADES].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDecade(d)}
                aria-pressed={decade === d}
                className={chip(decade === d)}
              >
                {d === "any" ? "Any year" : d === "2000s" ? "2000s +" : d}{" "}
                <span className={decade === d ? "text-pink" : "text-[#777]"}>{decadeCount(d)}</span>
              </button>
            ))}
          </div>
        )}
        <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#111]">AFTERPARTY</span>
          <AfterpartyPicker
            value={ep ?? null}
            onPick={pickEpisode}
            label="Pick a guest’s nights out"
            clearLabel="Everyone"
          />
        </div>
      </section>

      <section className="px-4 pb-20">
        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[1.5fr_1fr]">
          <div className="h-[460px] overflow-hidden border-2 border-[#111] bg-[#ece6da] shadow-[5px_6px_0_#111] lg:h-[640px]">
            <div
              ref={mapEl}
              className="nf-map h-full w-full"
              aria-label="Map of Night Fever places"
            />
          </div>
          {ep ? (
            <div className="place-box max-h-[640px] overflow-y-auto">
              {epMap?.id !== ep ? (
                <p className="text-sm text-muted-foreground">Finding the places&hellip;</p>
              ) : epMap.map ? (
                <RoomsMapSection
                  r={epMap.map}
                  first={stageName(episodeById(ep as never).guest)}
                  id="map-nights-out"
                  title={`Follow ${stageName(episodeById(ep as never).guest)}'s nights out`}
                  intro={`${epStops.length} New York stops, numbered in the order they come up in the episode. Tap a number on the map to find it here.`}
                  noMap
                />
              ) : (
                <p className="text-sm text-muted-foreground">
                  No New York clubs or places to put on the map in this AFTERPARTY.
                </p>
              )}
              <p className="mt-5">
                <Link to={episodePath(ep as never)} className="map-btn">
                  Back to {stageName(episodeById(ep as never).guest)}&rsquo;s AFTERPARTY &rarr;
                </Link>
              </p>
            </div>
          ) : layer === BRING_HOME ? (
            <div className="place-box max-h-[640px] overflow-y-auto">
              <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-pink">
                Bring us home
              </h2>
              <p className="mt-3 text-sm text-muted-foreground">
                These clubs, events and places come up in the episodes, but we don&apos;t know where
                they were yet:
              </p>
              <ul className="mt-4 space-y-3">
                {homeless.map((e, i) => (
                  <li key={e.slug}>
                    {e.category !== homeless[i - 1]?.category && (
                      <h3 className="mb-2 mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground first:mt-0">
                        {HOME_HEADS[e.category]}
                      </h3>
                    )}
                    <div className="flex flex-wrap items-baseline gap-x-2">
                      <span className="home-tag">Bring us home</span>
                      <Link
                        {...cardTo(e.slug)}
                        className="font-semibold transition-colors hover:text-pink"
                      >
                        {e.name}
                      </Link>
                      <span className="text-xs text-muted-foreground">{e.eps.join(" · ")}</span>
                    </div>
                    {HOME_HINTS[e.name] && (
                      <p className="mt-0.5 text-xs italic text-muted-foreground">
                        What we know: {HOME_HINTS[e.name]}
                      </p>
                    )}
                    <Link
                      to="/contact"
                      search={{ about: `${BRING_HOME}: ${e.name}` }}
                      className="mt-0.5 inline-block text-xs font-semibold text-[#111] transition-colors hover:text-pink"
                    >
                      I know where it was &rarr;
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm text-muted-foreground">
                Do you know where one of them was? <TellMe about="Where a lost place was" /> and we bring it home together.
              </p>
              <Link
                to="/contact"
                search={{ about: BRING_HOME }}
                className="mt-4 inline-block rounded-full bg-pink px-5 py-2 text-sm font-semibold text-pink-foreground hover:opacity-90"
              >
                Send me a message
              </Link>
            </div>
          ) : (
            <ol
              className="max-h-[640px] space-y-3 overflow-y-auto pr-2"
              onScroll={(ev) => {
                const el = ev.currentTarget;
                if (
                  limit < visible.length &&
                  el.scrollTop + el.clientHeight > el.scrollHeight - 600
                )
                  setLimit((l) => l + LIST_STEP);
              }}
            >
              {visible.length === 0 && (
                <li className="text-sm text-muted-foreground">No pins for this pick yet.</li>
              )}
              {visible.slice(0, limit).map((s) => {
                // Click a card and its box opens underneath (Lisa, 22 Nov 2026); the headline itself goes to the page.
                const open = active === s.key;
                const lines = open ? (spotLines[s.key] ?? []) : [];
                return (
                  <li
                    key={s.key}
                    id={`spot-${s.key}`}
                    className={`border-2 bg-[#f6f0ea] text-[#111] transition ${open ? "border-pink shadow-[4px_4px_0_#e6007e]" : "border-[#111] shadow-[4px_4px_0_#111]"}`}
                  >
                    <div
                      role="button"
                      tabIndex={0}
                      aria-expanded={open}
                      aria-controls={`box-${s.key}`}
                      onClick={() => (open ? setActive(null) : focus(s))}
                      onKeyDown={(ev) => {
                        if (ev.key === "Enter" || ev.key === " ") {
                          ev.preventDefault();
                          if (open) setActive(null);
                          else focus(s);
                        }
                      }}
                      className="flex cursor-pointer items-start justify-between gap-3 p-4"
                    >
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.2em] text-pink">
                          <span
                            aria-hidden="true"
                            className={
                              s.event
                                ? "place-key place-key-event"
                                : s.club
                                  ? "place-key place-key-club"
                                  : "place-key"
                            }
                          />{" "}
                          {s.event
                            ? `Event · ${s.venue?.name ?? s.venueName}`
                            : `${s.club ? "Club" : "Place"} · ${s.area}`}
                        </p>
                        <Link
                          {...cardTo(s.places[0]!.slug)}
                          onClick={(ev) => ev.stopPropagation()}
                          className="mt-1 inline-block font-semibold text-[#111] transition-colors hover:text-pink"
                        >
                          {s.places[0]!.name}
                        </Link>
                      </div>
                      <span
                        aria-hidden="true"
                        className={`mt-4 text-sm transition-transform ${open ? "rotate-180 text-pink" : ""}`}
                      >
                        &#9662;
                      </span>
                    </div>
                    {open && (
                      <div
                        id={`box-${s.key}`}
                        className="mx-4 mb-4 border-t-2 border-dashed border-[#111] pt-3 text-sm"
                      >
                        <p className="text-xs text-[#555]">
                          {s.episodes} {s.episodes === 1 ? "episode" : "episodes"} · {s.mentions}{" "}
                          {s.mentions === 1 ? "mention" : "mentions"}
                          {s.decades.length > 0 && <> · {[...s.decades].sort().join(", ")}</>}
                        </p>
                        {s.tip && <p className="mt-1 text-xs italic text-[#555]">{s.tip}</p>}
                        {s.places.length > 1 && (
                          <p className="mt-2 text-xs">
                            <span className="uppercase tracking-[0.15em] text-[#555]">
                              {s.event ? "Also here:" : "Same door:"}{" "}
                            </span>
                            {s.places.slice(1).map((p, i) => (
                              <span key={p.slug}>
                                {i > 0 && ", "}
                                <Link
                                  {...cardTo(p.slug)}
                                  className="nf-name text-[#111] transition-colors hover:text-pink"
                                >
                                  {p.name}
                                </Link>
                              </span>
                            ))}
                          </p>
                        )}
                        {!s.event && (eventsAt.get(s.key)?.length ?? 0) > 0 && (
                          <p className="mt-2 text-xs">
                            <span className="uppercase tracking-[0.15em] text-[#555]">
                              Events here:{" "}
                            </span>
                            {eventsAt.get(s.key)!.map((p, i) => (
                              <span key={p.slug}>
                                {i > 0 && ", "}
                                <Link
                                  {...cardTo(p.slug)}
                                  className="nf-name text-[#111] transition-colors hover:text-pink"
                                >
                                  {p.name}
                                </Link>
                              </span>
                            ))}
                          </p>
                        )}
                        {lines.length > 0 && (
                          <ul className="mt-3 space-y-2">
                            {lines.map((l) => (
                              <li key={l.ep} className="text-[13px] leading-snug">
                                {/* Like every other "In the episodes" list (Lisa, 22 Nov 2026): the episode opens its
                                    AFTERPARTY page (black to pink), the time plays the episode from that moment. */}
                                <div className="flex flex-wrap items-baseline gap-x-2">
                                  {BUILT.has(l.ep) ? (
                                    <Link
                                      to={episodePath(l.ep as never)}
                                      className="nf-name text-[#111] transition-colors hover:text-pink focus-visible:text-pink"
                                    >
                                      {episodeShort(l.ep)} · {episodeById(l.ep).guest}
                                    </Link>
                                  ) : (
                                    <span className="font-semibold">{episodeShort(l.ep)}</span>
                                  )}
                                  {l.time && l.time !== "On camera" && (
                                    <Timestamp episodeId={l.ep} time={l.time} className="text-xs" />
                                  )}
                                </div>
                                <p className="mt-0.5">{l.context}</p>
                              </li>
                            ))}
                          </ul>
                        )}
                        <Link
                          {...cardTo(s.places[0]!.slug)}
                          className="mt-3 inline-block text-xs font-semibold text-[#111] underline decoration-dotted underline-offset-2 transition-colors hover:text-pink"
                        >
                          Open the page &rarr;
                        </Link>
                      </div>
                    )}
                  </li>
                );
              })}
              {limit < visible.length && (
                <li className="text-center">
                  <button
                    type="button"
                    onClick={() => setLimit((l) => l + LIST_STEP)}
                    className={chip(false)}
                  >
                    Show more places ({visible.length - limit} left)
                  </button>
                </li>
              )}
            </ol>
          )}
        </div>
        <p className="mx-auto mt-6 max-w-3xl text-center text-xs text-muted-foreground">
          Pins are approximate, from the public address of each venue. Decades come from the
          Timeline, so a place without a Timeline moment only shows under Any year. Spot a wrong
          pin? <TellMe about="A wrong pin" />!
        </p>
      </section>
      <SiteFooter />
    </main>
  );
}
