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

/** The club's door ticket (Lisa, 4 Dec 2026, styleguide T5: "can we make it same height, like we move the ticket bit from the
 *  right to the bottom", then "yes"): the real photo on cream ticket card, red ★ ADMIT ONE ★, the name, "address · years",
 *  and a tear-off stub along the bottom with ADMIT ONE, a barcode and the ticket number. As tall as a polaroid. Styles: .nf-dt. */
export function DoorTicket({
  src,
  framed,
  name,
  line,
  no,
  small,
}: {
  src?: string | undefined;
  framed?: boolean | undefined;
  name: string;
  line?: string | undefined;
  no?: string | undefined;
  small?: boolean | undefined;
}) {
  return (
    <span className={`nf-dt${small ? " s" : ""}`}>
      <span className="nf-dt-card">
        <span className="nf-dt-ph">
          {src ? (
            <img src={src} alt={name} loading="lazy" decoding="async" className={framed ? "nf-tix-crop" : undefined} {...(framed ? { width: 720, height: 892 } : {})} />
          ) : (
            <span className="nf-dt-none" aria-hidden="true">{name}</span>
          )}
        </span>
        <span className="nf-dt-pr">
          <span className="nf-dt-adm" aria-hidden="true">★ Admit one ★</span>
          <span className="nf-dt-nm">{name}</span>
          {line && <span className="nf-dt-ln">{line}</span>}
        </span>
        <span className="nf-dt-stub" aria-hidden="true">
          <span className="a">Admit one</span>
          <span className="bar" />
          {no && <span className="n">{no}</span>}
        </span>
      </span>
    </span>
  );
}
