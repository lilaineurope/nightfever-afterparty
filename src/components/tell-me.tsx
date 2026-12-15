import type { MouseEvent, ReactNode } from "react";

// "Tell me" links to the page's suggestion box (Lisa, 15 Dec 2026, on an art page's "Who made the art": "instead of Tell me
// in the box at the bottom of the page - link 'tell me' and connect to contact box of the page"). BASELINE, all pages and
// hereafter: every "Tell me / Tell us" that asks a visitor for something the page's suggestion box takes is a <TellMe>, and
// the text never says where the box is ("in the box at the bottom of the page" is dropped). A press glides down to
// "Got a suggestion for this page?" (PageSuggestionBox, id="suggest", at the top of SiteFooter) and puts the cursor in its
// text field; `about` names what was asked ("Who made the art"), so the box shows it as a tag and the note says what it
// answers. Without JavaScript (or with cmd/ctrl-click) it is a plain #suggest anchor link.

export const SUGGEST_ID = "suggest";
export const SUGGEST_FIELD_ID = "suggest-message";
export const SUGGEST_EVENT = "afterparty:suggest";
export type SuggestDetail = { about?: string | undefined };

/** Scroll to the page's suggestion box and ask it to focus its field. False when the page has no box. */
export function openSuggestionBox(about?: string): boolean {
  const box = document.getElementById(SUGGEST_ID);
  if (!box) return false;
  const still = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  box.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "start" });
  window.dispatchEvent(new CustomEvent<SuggestDetail>(SUGGEST_EVENT, { detail: { about } }));
  return true;
}

export function TellMe({
  children = "Tell me",
  about,
  className = "text-gold underline underline-offset-2 hover:text-pink",
}: {
  children?: ReactNode;
  /** What the visitor is asked, shown as a tag on the suggestion box and sent with the note. */
  about?: string | undefined;
  className?: string;
}) {
  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (openSuggestionBox(about)) e.preventDefault();
  };
  return (
    <a href={`#${SUGGEST_ID}`} onClick={onClick} className={className}>
      {children}
    </a>
  );
}

/** Story rows in the data that end with an ask ("... Have one? Tell me.") get the last words as a <TellMe> link. */
const ASK_AT_END = /^(.*?)\b(Tell (?:me|us))([.!]?)$/;
export function withTellMe(text: string, render: (t: string) => ReactNode, about?: string): ReactNode {
  const m = ASK_AT_END.exec(text);
  if (!m) return render(text);
  const [, before = "", ask = "Tell me", stop = ""] = m;
  return (
    <>
      {render(before)}
      <TellMe about={about}>{ask}</TellMe>
      {stop}
    </>
  );
}
