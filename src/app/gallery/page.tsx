import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Gallery } from "@/components/gallery/Gallery";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Misc";
import { images } from "@/data/images";

export const metadata: Metadata = {
  title: "Gallery — Homes, Land & Construction",
  description: "A gallery of residential homes, villas, land parcels, plotted developments, construction and commercial spaces.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        compact
        image={images.marbleArches}
        eyebrow="Gallery"
        title={["Spaces That Inspire.", <span key="b" className="italic text-gold-soft">Homes That Belong.</span>]}
        intro="A visual journey through homes, land and construction. Images currently shown are demonstration photographs and will be replaced with our own project photography."
        crumbs={[{ label: "Gallery" }]}
      />
      <section aria-label="Photo gallery" className="bg-ivory py-16 sm:py-24">
        <Container>
          <Gallery />
        </Container>
      </section>
      <section aria-label="Next steps" className="bg-cream py-20 text-center">
        <Container>
          <p className="mx-auto max-w-2xl font-serif text-4xl leading-snug text-forest">Seen something that feels like home?</p>
          <div className="mt-8 flex flex-col justify-center gap-3 xs:flex-row">
            <ButtonLink href="/properties" variant="forest" arrow>
              Explore Properties
            </ButtonLink>
            <ButtonLink href="/build-your-home" variant="outline-dark">
              Build Your Home
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
