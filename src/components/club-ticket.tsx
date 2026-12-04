// Clubs are photo tickets, people are polaroids (Lisa, 4 Dec 2026: "it has to be like a ticket design but i want the picture
// as big as the 35mm", then "3": the photo is the ticket). The club's photo fills the ticket, ADMIT ONE and the name are
// printed over its lower part, cut-out notches and a perforated stub. Styles: .nf-tix in src/styles.css.

/** The photo on a ticket. `framed`: an old whole polaroid card, so only its photo part (40-680 px of 720) shows. */
export function TicketPhoto({ src, framed, alt = "", eager }: { src: string; framed?: boolean | undefined; alt?: string; eager?: boolean }) {
  return (
    <span className="nf-tix-ph">
      {/* An old polaroid card is 720 x 892: its size keeps the lazy image from collapsing to 0 px before it loads. */}
      <img src={src} alt={alt} loading={eager ? undefined : "lazy"} decoding="async" className={framed ? "nf-tix-crop" : undefined} {...(framed ? { width: 720, height: 892 } : {})} />
    </span>
  );
}
