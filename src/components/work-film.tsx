import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { TheirWork } from "@/components/their-work";
import { ProfileVideos } from "@/components/profile-videos";
import type { PersonWork } from "@/lib/works";

const useIso = typeof window === "undefined" ? useEffect : useLayoutEffect;
const SLACK = 60; // px: a difference smaller than this leaves both boxes whole

/** "<first>'s work" next to "<first> on film" (living people baseline rule 4). The two boxes are the same length on
 *  desktop (Lisa, 13 Dec 2026, Fenton/Randy: "adjust the youtube playlist length to the work list - if either of them is
 *  longer, shorten it"): the longer one is cut to the other's length - the work list loses its last tiles, the video list
 *  its last rows - and a "+ N more" button opens it in place (show-everything rule, spec v3 A7). Phones stack them whole. */
export function WorkFilm({ works, first, play, groupsFirst, groupOf, noNote, videos, playlist }: {
  works: PersonWork[]; first: string; play?: Record<string, string> | undefined; groupsFirst?: string[] | undefined; groupOf?: Record<string, string> | undefined; noNote?: boolean | undefined;
  videos: { id: string; title: string }[]; playlist?: string | undefined;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [cut, setCut] = useState<{ work: number; film: number }>({ work: 0, film: 0 });
  const [open, setOpen] = useState(false);

  const fit = useCallback(() => {
    const root = ref.current;
    if (!root) return;
    root.querySelectorAll(".wf-hide").forEach((el) => el.classList.remove("wf-hide"));
    root.classList.remove("wf-fit", "wf-cut-film", "wf-film-open");
    const none = { work: 0, film: 0 };
    const set = (c: { work: number; film: number }) => setCut((o) => (o.work === c.work && o.film === c.film ? o : c));
    if (window.innerWidth < 1024) return set(none);
    const work = root.querySelector<HTMLElement>(".their-work");
    const film = root.querySelector<HTMLElement>(".on-film");
    const list = film?.querySelector<HTMLElement>(".lit-jbx-sel");
    if (!work || !film) return set(none);
    // Opened: everything shows, and the row is as tall as the longer box needs.
    if (open) { root.classList.add("wf-film-open"); return; }
    root.classList.add("wf-fit", "wf-measure");
    const W = work.offsetHeight;
    // The video box's own height: the stretched box minus the empty room at the foot of its list.
    let F = Infinity;
    const rows = list ? [...list.querySelectorAll<HTMLElement>("li")] : [];
    if (list && rows.length) {
      const used = rows[rows.length - 1]!.getBoundingClientRect().bottom - list.getBoundingClientRect().top + list.scrollTop;
      F = film.offsetHeight - list.clientHeight + used;
    }
    root.classList.remove("wf-measure");
    let w = 0, f = 0;
    if (W > F + SLACK) {
      // Work list longer: tiles go from the bottom up, the ones without a ▶ first (Lisa, 13 Dec 2026: "work items with a
      // play button the preference"), until the list is about the video box's length (room left for "+ N more");
      // groups left empty lose their heading.
      const groups = () => work.querySelectorAll<HTMLElement>("ul.their-work-grid").forEach((ul) => {
        const empty = !ul.querySelector("li.lib-item:not(.wf-hide)");
        ul.classList.toggle("wf-hide", empty);
        const head = ul.previousElementSibling;
        if (head?.classList.contains("their-work-group")) head.classList.toggle("wf-hide", empty);
      });
      const tiles = [...work.querySelectorAll<HTMLElement>("li.lib-item")];
      const order = [...tiles.filter((li) => !li.dataset["play"]).reverse(), ...tiles.filter((li) => li.dataset["play"]).reverse()];
      const gone: HTMLElement[] = [];
      root.classList.add("wf-measure");
      for (const li of order) {
        if (work.offsetHeight <= F - 64 + 160 || gone.length === tiles.length - 1) break;
        li.classList.add("wf-hide");
        gone.push(li);
        groups();
      }
      root.classList.remove("wf-measure");
      // If that leaves the video list a few rows too long, the last tile taken comes back instead.
      if (list && rows.length && gone.length) {
        const end = list.getBoundingClientRect().top + list.clientHeight;
        const over = rows.filter((li) => li.getBoundingClientRect().bottom > end + 1).length;
        if (over > 0) {
          // ...when the work list then runs at most a short way past the video box (a little empty room under the videos
          // reads better than a video list cut by a row or two).
          const back = gone.pop()!;
          back.classList.remove("wf-hide");
          groups();
          root.classList.add("wf-measure");
          const longer = work.offsetHeight - F;
          root.classList.remove("wf-measure");
          if (over > 3 && longer > 320) { back.classList.add("wf-hide"); gone.push(back); groups(); }
        }
      }
      w = gone.length;
    }
    // Tiles go by whole rows, so the work list can end up shorter than the video box: the video rows that no longer fit
    // the work list's length are hidden too (and the same when the video list was the longer one from the start).
    if (list && rows.length) {
      root.classList.add("wf-cut-film");
      const end = list.getBoundingClientRect().top + list.clientHeight;
      // Room for the "+ N more" button only when something has to go anyway.
      const fits = rows[rows.length - 1]!.getBoundingClientRect().bottom <= end + 1;
      if (!fits) for (const li of rows) if (li.getBoundingClientRect().bottom > end - 44) { li.classList.add("wf-hide"); f++; }
      if (!f) root.classList.remove("wf-cut-film");
      // A work list too short to leave the video box even one video (a single tile): the video box is not cut at all
      // and shows whole, as when opened; the work column ends short instead (In memoriam catch-up, 20 Dec 2026).
      if (f && f === rows.length) {
        rows.forEach((li) => li.classList.remove("wf-hide"));
        root.classList.remove("wf-cut-film", "wf-fit");
        root.classList.add("wf-film-open");
        f = 0;
      }
    }
    set({ work: w, film: f });
  }, [open]);

  useIso(() => { fit(); }, [fit, works, videos]);
  useEffect(() => {
    let t = 0;
    const later = () => { window.clearTimeout(t); t = window.setTimeout(fit, 120); };
    window.addEventListener("resize", later);
    window.addEventListener("load", later);
    void document.fonts?.ready.then(later);
    return () => { window.removeEventListener("resize", later); window.removeEventListener("load", later); window.clearTimeout(t); };
  }, [fit]);

  const more = (n: number) =>
    n > 0 || (open && cut.work + cut.film > 0) ? (
      <p className="wf-more">
        <button type="button" className="map-btn" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? "less \u2191" : `+ ${n} more \u2193`}
        </button>
      </p>
    ) : null;

  return (
    <div ref={ref} className="work-film">
      <TheirWork works={works} first={first} play={play} groupsFirst={groupsFirst} groupOf={groupOf} noNote={noNote} foot={cut.work > 0 ? more(cut.work) : null} />
      <ProfileVideos videos={videos} playlist={playlist} first={first} listFoot={cut.film > 0 || (open && cut.film) ? more(cut.film) : null} />
    </div>
  );
}
