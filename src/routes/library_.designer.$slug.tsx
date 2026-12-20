import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { getFashionPath } from "@/lib/fashion-page.functions";

// A designer's Library page (Lisa, 27 Nov 2026) and its A–Z card told the same story twice. One page per name (Lisa, 20 Dec
// 2026: "/library/designer/zandra-rhodes and /explore/zandra-rhodes should be the same page"): this address forwards to
// the card - or to the guest's AFTERPARTY - which now carries what only this page showed (fashionCardOf).
export const Route = createFileRoute("/library_/designer/$slug")({
  staticData: { sitemap: false },
  loader: async ({ params }) => {
    const to = await getFashionPath({ data: { kind: "designer", slug: params.slug } });
    if (!to) throw notFound();
    throw redirect({ href: to, statusCode: 301 });
  },
});
