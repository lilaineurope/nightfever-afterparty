import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { linkTo, useLinks } from "@/lib/link-index";

/** Links any name/place/title to its single overview card; plain text if unknown. */
export function EntityLink({
  name,
  className,
  children,
}: {
  name: string;
  className?: string;
  children?: ReactNode;
}) {
  const card = useLinks().cardForName(name);
  // A plain name gets the site's name style: bold sans, pink on hover (baseline, Lisa 5 Dec 2026).
  const cls = children ? className : `nf-name ${className ?? ""}`;
  if (!card) return <span className={cls}>{children ?? name}</span>;
  return (
    <Link {...linkTo(card)} className={cls}>
      {children ?? name}
    </Link>
  );
}
