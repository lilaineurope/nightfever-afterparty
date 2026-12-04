// A person as a polaroid in a row of mixed things (Most popular today, Random night out - Lisa, 4 Dec 2026, AFTERPARTY
// styleguide): the photo in the square, the name INSIDE the white strip in typewriter. A guest shows its S·E above the
// name and no third line; anyone else the name and one short line. No picture yet: initials on paper in the same frame.
// Styles: .polaroid (styles.css) + .pk-cap.

type Pic = { src: string; framed?: boolean | undefined } | undefined;

const initials = (name: string) =>
  name
    .replace(/[^\p{L}\s'-]/gu, " ")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");

export function PickPolaroid({
  pic,
  name,
  top,
  line,
}: {
  pic: Pic;
  name: string;
  top?: string | undefined;
  line?: string | undefined;
}) {
  return (
    <span className="polaroid pk-pol">
      {pic ? (
        <span className="polaroid-photo">
          {pic.framed ? (
            // A whole polaroid card (person pages): only its photo part (40-680 px of the 720 px wide card).
            <img
              src={pic.src}
              alt={name}
              loading="lazy"
              decoding="async"
              className="!h-auto max-w-none"
              style={{ margin: "-6.25% 0 0 -6.25%", width: "112.5%" }}
            />
          ) : (
            <img src={pic.src} alt={name} loading="lazy" decoding="async" />
          )}
        </span>
      ) : (
        <span className="polaroid-photo pk-ini" aria-hidden="true">
          {initials(name)}
        </span>
      )}
      <span className="pk-cap">
        {top && <span className="pk-top">{top}</span>}
        <span className="pk-nm">{name}</span>
        {!top && line && <span className="pk-ln">{line}</span>}
      </span>
    </span>
  );
}
