import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/layout/PageHero";
import { PropertyExplorer, PropertyExplorerFallback } from "@/components/property/PropertyExplorer";
import { Container } from "@/components/ui/Misc";
import { ButtonLink } from "@/components/ui/Button";
import { images } from "@/data/images";

export const metadata: Metadata = {
  title: "Properties for Sale — Land, Plots, Flats & Homes",
  description:
    "Browse land parcels, residential plots, flats, independent homes, commercial and industrial land in Lucknow and across Uttar Pradesh. Filter by location, type, budget, area and availability.",
  alternates: { canonical: "/properties" },
};

export default function PropertiesPage() {
  return (
    <>
      <PageHero
        compact
        image={images.husainabad}
        eyebrow="Property Listings"
        title={["Exceptional Properties.", <span key="t" className="italic text-gold-soft">Thoughtfully Selected.</span>]}
        intro="Land, plots, homes and commercial spaces across Lucknow and Uttar Pradesh. Every listing currently shown is a demonstration example of how verified properties will be presented."
        crumbs={[{ label: "Properties" }]}
      />
      <section className="bg-ivory py-12 sm:py-16" aria-label="Property search">
        <Container>
          <p className="mb-8 border-l-2 border-terracotta bg-terracotta/[0.07] px-4 py-3 text-sm leading-relaxed text-heritage">
            <strong className="font-semibold">Demonstration listings.</strong> Titles, prices, sizes and availability below are illustrative and do not represent
            properties currently offered. Real listings will replace them before launch.
          </p>
          <Suspense fallback={<PropertyExplorerFallback />}>
            <PropertyExplorer />
          </Suspense>
        </Container>
      </section>
      <section className="bg-forest py-20 text-cream" aria-label="Request a property">
        <Container className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="eyebrow text-gold-soft">Not every property is listed online</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl">Tell us what you are looking for — we will search on your behalf.</h2>
          </div>
          <ButtonLink href="/contact?path=buy#enquiry" variant="gold" arrow>
            Share Your Requirement
          </ButtonLink>
        </Container>
      </section>
    </>
  );
}
