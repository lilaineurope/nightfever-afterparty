// A person with no free photo (Lisa, 14 Dec 2026, decision card: "A New York street sign", then "make the background of
// the new york sign more in the style of this website"): instead of initials, a co-named New York street sign with their
// name, on a pole, over a small "AFTERPARTY" sign. Background: option 1 "Cream + pink shadow". Drawn in code so every name gets one at once. The colours come from
// .nf-sign in styles.css (cream paper with pink dots, black sign, hard pink shadow like the site's boxes), so the look can
// change in one place. It fills whatever square it is put in: Connections boxes, Most popular, AFTERPARTY lists.

import { getsSign, signLines } from "@/lib/street-sign";

export function StreetSign({ name, className = "" }: { name: string; className?: string }) {
  if (!getsSign(name))
    return <span className={`nf-sign nf-sign-plain ${className}`} aria-hidden="true" />;
  const { lines, size } = signLines(name);
  // Baselines: one line sits in the middle of the 68-unit sign; two lines share it.
  const ys = lines.length === 1 ? [120 + size * 0.36] : [119 - size * 0.12, 119 + size * 0.92];
  return (
    <span className={`nf-sign ${className}`} aria-hidden="true">
      <svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg" focusable="false">
        <rect className="nf-sign-pole" x="141" y="120" width="18" height="180" />
        <g className="nf-sign-shadow" transform="translate(7 8)">
          <rect x="18" y="86" width="264" height="68" rx="8" />
          <rect x="80" y="166" width="140" height="34" rx="6" />
        </g>
        <rect className="nf-sign-plate" x="18" y="86" width="264" height="68" rx="8" />
        <rect
          className="nf-sign-line"
          x="23"
          y="91"
          width="254"
          height="58"
          rx="5"
          strokeWidth="3"
        />
        {lines.map((l, i) => (
          <text
            key={i}
            className="nf-sign-name"
            x="150"
            y={ys[i]}
            textAnchor="middle"
            fontSize={size}
          >
            {l}
          </text>
        ))}
        <rect className="nf-sign-plate" x="80" y="166" width="140" height="34" rx="6" />
        <rect
          className="nf-sign-line"
          x="84"
          y="170"
          width="132"
          height="26"
          rx="4"
          strokeWidth="2"
        />
        <text className="nf-sign-sub" x="150" y="189" textAnchor="middle" fontSize="17">
          AFTERPARTY
        </text>
      </svg>
    </span>
  );
}
