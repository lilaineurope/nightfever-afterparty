import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { RemoteEntityBox } from "@/components/remote-entity-box";
import { MomentsBox, plainClick } from "@/components/moments-box";
import { Timestamp } from "@/components/episode-player";
import { episodeById, episodePath } from "@/data/episodes";
import type { MentorLink } from "@/data/mentors";
import { KIND_LABEL, points } from "@/lib/mentor-tree";
import { HEADER_LAYOUT } from "@/data/header-layout";
import { cardTo } from "@/lib/card-link";
import { EntityText } from "@/components/entity-text";
import { EntityLink } from "@/components/entity-link";
import type { AboutChip, AboutPart, GuestAbout } from "@/lib/guest-about";

// The guest's About box in the episode page header (GuestAboutBox, headerColumns) - split from card-sections.tsx so the
// A–Z card page doesn't load the whole A–Z with it (page weight, 16 Nov 2026). Since 28 Nov 2026 the server works out what
// the parts show (src/lib/episode-view.server.ts) and the episode page passes it in with the name -> card answers.

const h = "text-xs font-semibold uppercase tracking-[0.2em] text-pink";
const chipOn = "rounded-full border border-pink bg-pink px-3 py-1 text-xs text-pink-foreground transition";
const chip = "rounded-full border border-border bg-secondary px-3 py-1 text-xs text-secondary-foreground transition hover:border-pink hover:bg-pink hover:text-pink-foreground";

/** A row of name chips where a plain tap opens the Library-style box underneath (cmd/ctrl-click still follows the link). */
function TapChips({ items, group, open, setOpen }: {
  items: AboutChip[];
  group: string;
  open: string | null;
  setOpen: (v: string | null) => void;
}) {
  const opened = items.find((x) => x.card && open === `${group}:${x.slug}`);
  return (
    <>
      <div className="mt-3 flex flex-wrap gap-2">
        {items.map((x) => {
          const key = `${group}:${x.slug}`;
          return x.card ? (
            <Link key={key} {...cardTo(x.slug)} aria-expanded={open === key}
              onClick={(ev) => { if (!plainClick(ev)) return; ev.preventDefault(); setOpen(open === key ? null : key); }}
              className={open === key ? chipOn : chip}>
              {x.label}
            </Link>
          ) : (
            <span key={key} className={chip}>{x.label}</span>
          );
        })}
      </div>
      {opened && <div className="mt-4"><RemoteEntityBox slug={opened.slug} onClose={() => setOpen(null)} /></div>}
    </>
  );
}

/** Top of the drop rows, cut short (Lisa, 21 Nov 2026, S6E1): on a wide screen the list stops level with the end of the
 *  right header column (for James St. James: the bottom of "Under the wing of"); on a phone, where the columns stack, it
 *  shows the first PHONE_ROWS. The rest sit behind a "more" line that opens a Library-style box underneath. */
const PHONE_ROWS = 10;
const MIN_ROWS = 5;
function DropList({ rows }: { rows: { key: string; node: ReactNode }[] }) {
  const ref = useRef<HTMLUListElement>(null);
  const [fit, setFit] = useState(PHONE_ROWS);
  const [more, setMore] = useState(false);
  useEffect(() => {
    const ul = ref.current;
    if (!ul) return;
    const measure = () => {
      // Leave it alone while a box is open in the list (its height is not a row's height).
      if (ul.querySelector('[aria-expanded="true"]')) return;
      if (!window.matchMedia("(min-width: 768px)").matches) return setFit(PHONE_ROWS);
      // Wide screen: only a list in the left column is cut, level with the end of the right column. A list under the
      // Timeline in the right column is the long column by design, so it stays whole.
      const side = ul.closest(".ep-head-text")?.parentElement?.querySelector(".ep-head-side");
      const end = (side?.lastElementChild ?? side)?.getBoundingClientRect().bottom;
      const first = ul.querySelector("li");
      if (!end || !first) return setFit(Infinity);
      const row = first.getBoundingClientRect().height + 6; // space-y-1.5
      // Room for the rows plus the "more" line, down to the end of the other column.
      setFit(Math.max(MIN_ROWS, Math.floor((end - ul.getBoundingClientRect().top + 6) / row) - 1));
    };
    measure();
    void document.fonts?.ready.then(measure);
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);
  // One hidden row is not worth a "more" line: it takes the same room.
  const cut = rows.length > fit + 1 ? fit : rows.length;
  const rest = rows.slice(cut);
  return (
    <>
      <ul ref={ref} className="mt-3 space-y-1.5">
        {rows.slice(0, cut).map((r) => r.node)}
        {rest.length > 0 && (
          <li className="text-sm">
            <button type="button" aria-expanded={more} onClick={() => setMore(!more)}
              className={`font-semibold text-pink hover:underline ${more ? "underline" : ""}`}>
              More… <span className="text-xs font-normal text-muted-foreground">· {rest.length} more {rest.length === 1 ? "AFTERPARTY" : "AFTERPARTIES"}</span>
            </button>
          </li>
        )}
      </ul>
      {more && rest.length > 0 && (
        <div className="moments-box mt-3 border-2 border-gold bg-card p-5 text-left shadow-[6px_6px_0_var(--color-gold)]">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h4 className="text-xl font-bold uppercase text-cream">More AFTERPARTIES</h4>
            <button type="button" onClick={() => setMore(false)} className="text-xs uppercase tracking-widest text-muted-foreground hover:text-pink">Close ✕</button>
          </div>
          <ul className="mt-3 space-y-1.5">{rest.map((r) => r.node)}</ul>
        </div>
      )}
    </>
  );
}

/** One page per guest (Lisa, 1 Nov 2026): everything from the guest's A–Z card in ONE box above the Mood of the episode -
 *  their timeline merged with the scene timeline, what they are doing now, scenes & rooms, connections, the other
 *  AFTERPARTIES that name them, the cards that name them and the gang. Every name chip opens the Library-style box
 *  underneath (tap-to-open, src/components/moments-box.tsx). */
/** Which header column each part goes in (Lisa, 2 Nov 2026: "dynamic ... to avoid blanks"). The Timeline always opens the
 *  right column; Mentor score and Top of the drop each go under whichever column is shorter so far, measured in rough
 *  text lines (left: the header text and buttons; right: the Timeline, long lines wrapping). */
export function headerColumns(a: GuestAbout, episode: string, blurb: string): { left: AboutPart[]; right: AboutPart[] } {
  // Lisa's own choice for this episode wins (src/data/header-layout.ts).
  const set = HEADER_LAYOUT[episode];
  if (set) return { left: [...set.left], right: [...set.right] };
  const { rows, byEpisode, mentor } = a;
  // Rough heights in pixels at desktop width, measured on the live layout (header text ~420px, a line ~26px).
  const lines = (chars: number, perLine: number) => Math.max(1, Math.ceil(chars / perLine));
  const left = 382 + 28 * lines(blurb.length, 62);
  const right = 32 + rows.reduce((n, r) => n + 6 + 20 * lines(r.when.length + 3 + (r.title ?? r.text).length, 48), 0);
  const sizes: [AboutPart, number][] = [];
  if (mentor) sizes.push(["mentor", (mentor.rank > 0 ? 50 + 26 * mentor.mentees.length : 0) + (mentor.mentors.length ? 50 + 26 * mentor.mentors.length : 0)]);
  if (byEpisode.length) sizes.push(["drop", 80 + 24 * byEpisode.length]);
  // Try every way of sharing the parts out (each goes left or right) and keep the most even one, so the taller column is
  // as short as it can be (Lisa, 2 Nov 2026: James's long drop list belongs on the left, his Mentor score on the right).
  let best = { left: [] as AboutPart[], right: ["timeline"] as AboutPart[] };
  let bestHeight = Infinity;
  for (let mask = 0; mask < 1 << sizes.length; mask++) {
    let l = left,
      r = right;
    const pick = { left: [] as AboutPart[], right: ["timeline"] as AboutPart[] };
    sizes.forEach(([part, size], i) => {
      if (mask & (1 << i)) {
        pick.right.push(part);
        r += size + 24;
      } else {
        l += size + (pick.left.length ? 24 : 60);
        pick.left.push(part);
      }
    });
    // Ties go to the arrangement with more on the left (the reading order Lisa approved first).
    if (Math.max(l, r) < bestHeight) {
      best = pick;
      bestHeight = Math.max(l, r);
    }
  }
  return best;
}

export function GuestAboutBox({ a, parts = ["timeline", "mentor", "drop"] }: {
  /** The guest's About parts, worked out on the server (src/lib/episode-view.server.ts). */
  a: GuestAbout;
  /** Which parts to show, in this order (the episode header splits them over its two columns with headerColumns). */
  parts?: AboutPart[];
}) {
  const [open, setOpen] = useState<string | null>(null);
  const [openRow, setOpenRow] = useState<string | null>(null);
  const e = a;
  const { rows, byEpisode, dropMentions, mentor, dropRanking } = a;
  const timelineBlock = (
      <div>
        <h3 className={h}>Timeline</h3>
        {/* One line per moment (Lisa, 1 Nov 2026); tap it and the Library-style box opens underneath with the whole story,
            the names (each opens its own box) and the link to the Timeline. */}
        <ol className="mt-4 space-y-1.5 border-l border-gold/25 pl-5">
          {rows.map((r) => {
            const on = openRow === r.key;
            const line = r.title ?? r.text.replace(/\.$/, "");
            return (
              <li key={r.key} className="text-sm">
                <button type="button" aria-expanded={on} onClick={() => setOpenRow(on ? null : r.key)}
                  className={`text-left hover:text-pink ${on ? "text-pink" : "text-card-foreground"}`}>
                  <span className="font-semibold text-gold">{r.when}</span>{" · "}{line}
                </button>
                {on && (
                  <div className="moments-box mt-3 border-2 border-gold bg-card p-5 text-left shadow-[6px_6px_0_var(--color-gold)]">
                    <div className="flex flex-wrap items-baseline justify-between gap-3">
                      <h4 className="text-xl font-bold uppercase text-cream">{line}</h4>
                      <button type="button" onClick={() => setOpenRow(null)} className="text-xs uppercase tracking-widest text-muted-foreground hover:text-pink">Close ✕</button>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">{r.when}{r.place && <> · {r.place}</>}</p>
                    {r.title && <p className="mt-3 text-sm text-card-foreground/80"><EntityText text={r.text} self={e.name} /></p>}
                    {r.chips.length > 0 && (
                      <TapChips group={`tl-${r.key}`} items={r.chips} open={open} setOpen={setOpen} />
                    )}
                    {r.event && (
                      <p className="mt-4 text-xs">
                        <Link to="/timeline" hash={`ev-${r.event}`} className="text-gold hover:text-pink">On the Timeline →</Link>
                      </p>
                    )}
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </div>
  );
  // Mentor direction (Lisa, 2 Nov 2026): the mentor score belongs to the one who took someone under their wing. So a page
  // shows "Mentor score" only for people this guest mentored; the people who mentored this guest get their own heading,
  // "Under the wing of", and count towards THEIR score, never this guest's.
  // One line per mentor link (Lisa, 2 Nov 2026), like In the other AFTERPARTIES: "<label> <Name> · S5E1"; one tap opens
  // a box underneath with the moment (timestamp and line), the name's own link and the episode.
  const mentorRow = (l: MentorLink, who: string, label?: string) => {
    const ep = episodeById(l.episode);
    const name = who.replace(/ \(as heard\)$/, "");
    const key = `mentor:${l.mentor}-${l.mentee}-${l.episode}`;
    const on = open === key;
    return (
      <div key={key} className="mt-2 text-sm">
        <button type="button" aria-expanded={on} onClick={() => setOpen(on ? null : key)}
          className="group text-left">
          {label && <><span className="text-xs uppercase tracking-wider text-muted-foreground">{label}</span>{" "}</>}
          <span className={`font-semibold text-pink ${on ? "underline" : "group-hover:underline"}`}>S{ep.season}E{ep.episode}{ep.part} · {name}</span>
        </button>
        {on && (
          <div className="moments-box mt-3 border-2 border-gold bg-card p-5 text-left shadow-[6px_6px_0_var(--color-gold)]">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h4 className="text-xl font-bold uppercase text-cream">
                <EntityLink name={name} className="hover:text-pink" />
              </h4>
              <button type="button" onClick={() => setOpen(null)} className="text-xs uppercase tracking-widest text-muted-foreground hover:text-pink">Close ✕</button>
            </div>
            <p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{label ?? "Under the wing of"}</p>
            <p className="mt-3 text-sm text-muted-foreground">
              <Link to={episodePath(ep.id)} className="font-medium text-gold hover:text-pink">S{ep.season}E{ep.episode}{ep.part} · {ep.guest}</Link>
              {" · "}<Timestamp episodeId={ep.id} time={l.time} className="text-xs" />{" - "}<EntityText text={l.line} self={name} />
            </p>
          </div>
        )}
      </div>
    );
  };
  const mentorBlock = mentor ? (
    <div className="space-y-6">
      {mentor.rank > 0 && (
        <div>
          {/* Mentor score (Lisa, 1 Nov 2026): the Hall of Fame count - people this guest took under their wing, and mentions -
              with the rank among all mentors. Michael Alig stays out (NOT_IN_HALL_OF_FAME). */}
          <h3 className={h}>Mentor score</h3>
          {/* Mentor score (Lisa, 21 Nov 2026): points for the people helped (lifted 3, stood by 2, opened a door 1), voices
              (others who tell it) and the family tree - src/lib/mentor-rank.ts, explained on /hall-of-fame-rules. */}
          <p className="mt-3 text-sm text-card-foreground">
            <span className="font-semibold text-pink">{points(mentor.score)} points</span>
            {" · "}{mentor.people} helped · {mentor.voices} {mentor.voices === 1 ? "voice" : "voices"}
            {" · "}<span className="font-semibold">#{mentor.rank} of {mentor.of}</span>
            {mentor.hallOfFame && <>{" · "}<Link to="/hall-of-fame" className="text-gold hover:text-pink">Hall of Fame</Link></>}
            {" · "}<Link to="/hall-of-fame-rules" className="text-gold hover:text-pink">How it's worked out</Link>
          </p>
          {mentor.mentees.map((l) => mentorRow(l, l.mentee, KIND_LABEL[l.kind ?? "lifted"]))}
        </div>
      )}
      {mentor.mentors.length > 0 && (
        <div>
          <h3 className={h}>Under the wing of</h3>
          {mentor.mentors.map((l) => mentorRow(l, l.mentor))}
        </div>
      )}
    </div>
  ) : null;
  const dropRow = ({ id, host, mentions, moments, count }: GuestAbout["byEpisode"][number]) => {
    const ep = episodeById(id);
    const key = `ep:${id}`;
    return (
      <li key={id} className="text-sm">
        <Link to={episodePath(ep.id)} aria-expanded={open === key}
          onClick={(ev) => { if (!plainClick(ev)) return; ev.preventDefault(); setOpen(open === key ? null : key); }}
          className={`font-semibold hover:text-pink ${open === key ? "text-pink" : "text-gold"}`}>
          S{ep.season}E{ep.episode}{ep.part} · {ep.guest}
        </Link>
        <span className="text-xs text-muted-foreground">
          {" · "}{mentions > 0 ? `${mentions} mention${mentions === 1 ? "" : "s"}` : "named"}
          {count > 1 && ` · ${count} moments`}
        </span>
        {open === key && (
          <div className="mt-3">
            <MomentsBox
              name={`S${ep.season}E${ep.episode}${ep.part ?? ""} · ${ep.guest}`}
              slug={host ?? e.slug}
              mentions={mentions}
              moments={moments}
              note={`${e.name} in this AFTERPARTY`}
              onClose={() => setOpen(null)}
            />
          </div>
        )}
      </li>
    );
  };
  const othersBlock = byEpisode.length > 0 ? (
    <div>
            {/* "In the other AFTERPARTIES" and "Also named in these episodes" in one list (Lisa, 1 Nov 2026), episode by episode:
                the guest's own rows, then the other cards whose line names them (tap the name for its box). */}
            {/* Top of the drop (Lisa, 2 Nov 2026): the heading, then one line with the guest's total mentions in the other
                AFTERPARTIES and how many AFTERPARTIES drop them; the episode rows stay as they were. */}
            <h3 className={h}>Top of the drop</h3>
            <p className="mt-3 text-sm text-card-foreground">
              <span className="font-semibold text-pink">{dropMentions} {dropMentions === 1 ? "mention" : "mentions"}</span>
              {" · "}in {byEpisode.length} {byEpisode.length === 1 ? "AFTERPARTY" : "AFTERPARTIES"}
              {/* Rank among all guests by drops, then AFTERPARTIES (src/lib/drop-rank.ts); the host is not ranked. */}
              {" · "}<span className="font-semibold">{dropRanking ? `#${dropRanking.rank} of ${dropRanking.of} guests` : a.isHost ? "the host, not ranked" : "not ranked"}</span>
            </p>
            {/* Short list (Lisa, 21 Nov 2026): the episode rows stop level with the bottom of the right header column (on
                S6E1 the end of "Under the wing of"); the rest sit behind a "more" line that opens a box underneath. */}
            <DropList rows={byEpisode.map((x) => ({ key: x.id, node: dropRow(x) }))} />
    </div>
  ) : null;

  const blocks = { timeline: timelineBlock, mentor: mentorBlock, drop: othersBlock };
  const shown = parts.filter((p) => blocks[p]);
  if (!shown.length) return null;
  return <div className="space-y-6 text-left">{shown.map((p) => <div key={p}>{blocks[p]}</div>)}</div>;
}
