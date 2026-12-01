// The hidden switch for the AFTERPARTY page redesign (src/lib/afterparty-v2.ts): with ?redesign in the address, a season 1
// page loads the new template and its data; without it nothing extra is downloaded and the live page shows as always.
import { lazy, Suspense, useEffect, useState, type ReactNode } from "react";
import { redesignOn, type Ap2View } from "@/lib/afterparty-v2";
import { getAfterpartyV2 } from "@/lib/afterparty-v2.functions";

const Page = lazy(() => import("./afterparty-v2").then((m) => ({ default: m.AfterpartyV2Page })));

/** The redesigned page when the switch is on and its data has loaded, else null (show the live page). */
export function useRedesign(id: string): ReactNode | null {
  const [on, setOn] = useState(false);
  const [v, setV] = useState<Ap2View | null>(null);
  useEffect(() => {
    if (!redesignOn(id, window.location.search)) return;
    setOn(true);
    document.documentElement.setAttribute("data-ap2", "");
    getAfterpartyV2({ data: id })
      .then((x) => setV(x))
      .catch(() => setV(null));
    return () => document.documentElement.removeAttribute("data-ap2");
  }, [id]);
  if (!on) return null;
  if (!v)
    return <main className="min-h-screen" style={{ background: "#ebe6dc" }} aria-busy="true" />;
  return (
    <Suspense
      fallback={
        <main className="min-h-screen" style={{ background: "#ebe6dc" }} aria-busy="true" />
      }
    >
      <Page v={v} />
    </Suspense>
  );
}
