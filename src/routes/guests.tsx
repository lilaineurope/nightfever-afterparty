import { pageHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { GuestsSection } from "@/components/guests-section";
import { SiteFooter } from "@/components/site-footer";
import { getGuestsPageFaces } from "@/lib/guests-page.functions";

export const Route = createFileRoute("/guests")({
  staticData: { sitemap: true },
  // Each scene's and guest's box picture (no grey round chips, Lisa 13 Dec 2026).
  loader: () => getGuestsPageFaces(),
  component: GuestsPage,
  head: () => pageHead({ path: "/guests", title: "Night Fever guests – nightlife legends of the 70s, 80s & 90s", description: "Every Night Fever guest, one by one! The AFTERPARTIES show how they are all connected, step by step.", image: "/og/guests.jpg" }),
});

function GuestsPage() {
  const faces = Route.useLoaderData();
  return (
    <main className="min-h-screen bg-background text-foreground">
      <section className="relative px-6 pb-12 pt-14">
        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <h1 className="mt-6 text-balance text-5xl font-bold leading-[1] tracking-tight text-cream text-glow sm:text-6xl">
            The <span className="text-pink text-glow-pink">guests</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Meet the gang interviewed by the three World of Wonder founders!
            Step by step, the AFTERPARTIES show how they're all
            connected. Pick a guest and dive in!
          </p>
        </div>
      </section>
      <GuestsSection faces={faces} />
      <SiteFooter />
    </main>
  );
}
