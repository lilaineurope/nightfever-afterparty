import { createFileRoute, notFound } from "@tanstack/react-router";
import { FashionNamePage } from "@/components/fashion-name-page";
import { getDesignerPage } from "@/lib/fashion-page.functions";
import type { FashionPageView } from "@/lib/fashion-page.server";
import { pageHead, siteTitle, fitDescription, libraryPageLd } from "@/lib/seo";

// One page per designer on the Library's Fashion & outfits shelf (Lisa, 27 Nov 2026). Drawn by src/components/fashion-name-page.tsx.

export const Route = createFileRoute("/library_/designer/$slug")({
  staticData: { sitemap: false },
  loader: async ({ params }) => {
    const v = await getDesignerPage({ data: params.slug });
    if (!v) throw notFound();
    return v;
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Not found" }, { name: "robots", content: "noindex" }] };
    const v = loaderData;
    const path = `/library/designer/${v.slug}`;
    const title = siteTitle([`${v.name} – ${v.tag.toLowerCase()}`, v.name]);
    const description = DESCRIPTION(v);
    // A designer with a person page of their own points search engines there; a thin page is noindex (17 Dec 2026, indexingOf).
    const head = pageHead({
      path,
      title,
      description,
      image: v.photo?.src ?? v.polaroid ?? "/og/library.jpg",
      canonical: v.indexing.canonical,
      noindex: v.indexing.thin,
    });
    // Page data, as on the A–Z cards (SEO check, 8 Dec 2026).
    return { ...head, scripts: [libraryPageLd(path, title, description, { "@type": "Brand", name: v.name })] };
  },
  component: Page,
});

const DESCRIPTION = (v: FashionPageView) =>
  fitDescription(`${v.name}${v.note ? ` - ${v.note}` : ""}${v.where ? `, ${v.where}` : ""}.`, [
    ` Every moment it comes up on Night Fever, ${v.mentions}× in ${v.afterparties} ${v.afterparties === 1 ? "AFTERPARTY" : "AFTERPARTIES"}.`,
    ` Every moment it comes up on Night Fever.`,
    "",
  ]);

function Page() {
  return <FashionNamePage v={Route.useLoaderData() as FashionPageView} />;
}
