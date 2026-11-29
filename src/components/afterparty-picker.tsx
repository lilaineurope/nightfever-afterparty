import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { afterpartyNumber, episodeShort, episodes, stageName } from "@/data/episodes";
import { polaroidThumb } from "@/lib/polaroids";

// The AFTERPARTY picker on the Map and the Library (Lisa, 29 Nov 2026, option B "Polaroid contact sheet"): a button that
// opens a dark contact sheet of the guests' polaroids, one season at a time. Black and white until the mouse is on one,
// then it lifts, turns colour and gets a strip of tape. The picked guest's polaroid sits in the button. One component for
// both pages, never a copy.

const SEASONS = [...new Set(episodes.map((e) => e.season))].sort((a, b) => a - b);
const ORDERED = [...episodes].sort(
  (a, b) => a.season - b.season || a.episode - b.episode || (a.part ?? "").localeCompare(b.part ?? ""),
);
// Three polaroids fanned in the closed button (the first AFTERPARTY guests of the show).
const FAN = ["s01e01", "s06e01", "s05e03"].map((id) => polaroidThumb(id, 240)).filter(Boolean) as string[];

export function AfterpartyPicker({
  value,
  onPick,
  label,
  clearLabel,
}: {
  /** The picked episode id, or null */
  value: string | null;
  onPick: (id: string) => void;
  /** Text in the closed button when nobody is picked, e.g. "Pick a guest's nights out" */
  label: string;
  /** Text of the link that clears the pick */
  clearLabel: string;
}) {
  const [open, setOpen] = useState(false);
  const picked = value ? episodes.find((e) => e.id === value) : undefined;
  const [season, setSeason] = useState<number | "all">(picked?.season ?? 1);
  const root = useRef<HTMLSpanElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [left, setLeft] = useState(0);
  const panelId = useId();

  // The sheet stays inside the screen: centred under the button, pushed in from the edges.
  useLayoutEffect(() => {
    if (!open) return;
    const place = () => {
      const r = root.current?.getBoundingClientRect();
      const w = panel.current?.offsetWidth ?? 0;
      if (!r) return;
      const vw = document.documentElement.clientWidth;
      const want = r.left + r.width / 2 - w / 2;
      const x = Math.max(16, Math.min(want, vw - w - 16));
      setLeft(x - r.left);
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const away = (e: MouseEvent | TouchEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btn.current?.focus();
      }
    };
    document.addEventListener("mousedown", away);
    document.addEventListener("touchstart", away);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", away);
      document.removeEventListener("touchstart", away);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  const toggle = () => {
    if (!open) setSeason(picked?.season ?? 1);
    setOpen((o) => !o);
  };
  const pick = (id: string) => {
    setOpen(false);
    onPick(id);
  };
  const shown = season === "all" ? ORDERED : ORDERED.filter((e) => e.season === season);
  const pickedThumb = picked ? polaroidThumb(picked.id, 240) : undefined;

  return (
    <span ref={root} className="ap-pick">
      <button
        ref={btn}
        type="button"
        className={`ap-pick-btn${picked ? " on" : ""}`}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        onClick={toggle}
      >
        {picked ? (
          <>
            {pickedThumb && <img className="ap-pick-one" src={pickedThumb} alt="" width={30} height={36} />}
            <span className="ap-pick-txt">
              <small>
                {episodeShort(picked.id)} · AFTERPARTY #{afterpartyNumber(picked.id)}
              </small>
              {stageName(picked.guest)}
            </span>
          </>
        ) : (
          <>
            <span className="ap-pick-fan" aria-hidden="true">
              {FAN.map((src) => (
                <img key={src} src={src} alt="" width={24} height={29} />
              ))}
            </span>
            <span className="ap-pick-txt">{label}</span>
          </>
        )}
        <span aria-hidden="true" className="ap-pick-caret">
          &#9662;
        </span>
      </button>
      {open && (
        <div
          ref={panel}
          id={panelId}
          role="dialog"
          aria-label={label}
          className="ap-pick-panel"
          style={{ left }}
        >
          <div className="ap-pick-tabs" role="group" aria-label="Season">
            <b>Season</b>
            {SEASONS.map((s) => (
              <button
                key={s}
                type="button"
                className={`ap-pick-tab${season === s ? " on" : ""}`}
                aria-pressed={season === s}
                onClick={() => setSeason(s)}
              >
                {s}
              </button>
            ))}
            <button
              type="button"
              className={`ap-pick-tab${season === "all" ? " on" : ""}`}
              aria-pressed={season === "all"}
              onClick={() => setSeason("all")}
            >
              All {episodes.length}
            </button>
            {picked && (
              <button type="button" className="ap-pick-clear" onClick={() => pick("")}>
                {clearLabel} &times;
              </button>
            )}
          </div>
          <ul className="ap-pick-grid">
            {shown.map((e) => {
              const src = polaroidThumb(e.id, 240);
              return (
                <li key={e.id}>
                  <button
                    type="button"
                    className={`ap-pick-pol${e.id === value ? " on" : ""}`}
                    aria-current={e.id === value ? "true" : undefined}
                    onClick={() => pick(e.id)}
                  >
                    {src ? (
                      <img src={src} alt="" width={120} height={130} loading="lazy" />
                    ) : (
                      <span className="ap-pick-blank" />
                    )}
                    <span className="ap-pick-cap">
                      {stageName(e.guest)}
                      <small>
                        {episodeShort(e.id)} · #{afterpartyNumber(e.id)}
                      </small>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </span>
  );
}
