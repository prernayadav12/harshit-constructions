import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Check } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { SellLandButton } from "@/components/home/LandSection";
import { landServices } from "@/data/services";
import { LandownerForm } from "@/components/forms/Forms";
import { PropertyCard } from "@/components/property/PropertyCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Container, DemoBadge } from "@/components/ui/Misc";
import { ArchReveal, Reveal, Stagger, StaggerItem } from "@/components/motion/Motion";
import { images } from "@/data/images";
import { getAllProperties } from "@/data/properties";

export const metadata: Metadata = {
  title: "Land Parcels for Sale & Land Acquisition in Uttar Pradesh",
  description:
    "Residential, agricultural, commercial and industrial land parcels in Lucknow and Uttar Pradesh. Buy land with on-ground evaluation, or sell your land confidentially.",
  alternates: { canonical: "/land-parcels" },
};

const landCategories = ["land-parcels", "industrial-agricultural", "residential-plots"] as const;

const buyerSteps = [
  { title: "Understand your purpose", text: "Home, plotted development, farm, warehouse or long-term holding — the purpose shapes the land." },
  { title: "Shortlist and visit", text: "We shortlist suitable parcels and walk the land with you: access, boundaries, surroundings, neighbours." },
  { title: "Review documents", text: "We share the documents available and help you organise independent legal verification." },
  { title: "Coordinate the transaction", text: "Terms, timelines and registration coordinated clearly between you and the landowner." },
];

const sellerSteps = [
  { title: "A confidential conversation", text: "Tell us about the land and your family's wishes. No obligation, no pressure." },
  { title: "Visit and assessment", text: "We visit the land and give an honest view of its potential and the market." },
  { title: "Discreet presentation", text: "Your land is presented only to serious, suitable buyers — never broadcast without consent." },
  { title: "Through to registration", text: "We coordinate negotiations, documentation and registration until the sale is complete." },
];

export default function LandParcelsPage() {
  const listings = getAllProperties()
    .filter((p) => (landCategories as readonly string[]).includes(p.category) && p.availability !== "sold")
    .sort((a, b) => landCategories.indexOf(a.category as (typeof landCategories)[number]) - landCategories.indexOf(b.category as (typeof landCategories)[number]));

  return (
    <>
      <PageHero
        image={images.landPatchworkWide}
        eyebrow="Land Acquisition & Sales"
        title={["Every Great Development", <span key="r" className="italic text-gold-soft">Begins with the Right Land.</span>]}
        intro="Residential, agricultural, commercial and industrial land across Lucknow and Uttar Pradesh — evaluated on the ground and transacted with care."
        crumbs={[{ label: "Land Parcels" }]}
      >
        <ButtonLink href="#land-listings" variant="gold" arrow>
          Looking to Buy Land?
        </ButtonLink>
        <SellLandButton />
      </PageHero>

      {/* Services */}
      <section aria-label="Land services" className="bg-ivory py-24 sm:py-32">
        <Container className="grid items-center gap-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="What We Help With"
              title={["Land is a decision", <span key="g" className="italic text-heritage">for generations.</span>]}
              intro="Whether you are acquiring land for a project or selling a family holding, you deserve someone who knows the ground — literally. We have walked these fields, roads and boundaries for decades."
            />
            <Stagger as="ul" className="mt-10 grid gap-x-8 gap-y-4 sm:grid-cols-2" stagger={0.06}>
              {landServices.map((s) => (
                <StaggerItem as="li" key={s} className="flex items-center gap-3 border-b border-sand pb-4">
                  <span className="grid size-6 shrink-0 rotate-45 place-items-center border border-gold/70">
                    <Check className="size-3 -rotate-45 text-gold-deep" strokeWidth={2} aria-hidden />
                  </span>
                  <span className="font-serif text-xl text-forest">{s}</span>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
          <div className="relative lg:col-span-5 lg:col-start-8">
            <ArchReveal className="aspect-[3/4] w-full" shape="pointed">
              <Image src={images.landHorizon.src} alt={images.landHorizon.alt} fill sizes="(min-width:1024px) 38vw, 90vw" className="object-cover" />
            </ArchReveal>
            <DemoBadge className="mt-3">Demonstration image</DemoBadge>
          </div>
        </Container>
      </section>

      {/* Listings */}
      <section id="land-listings" aria-label="Land listings" className="scroll-mt-20 bg-cream py-24 sm:py-32">
        <Container>
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading eyebrow="Available Land" title={["Land parcels &", <span key="p" className="italic text-heritage">plots.</span>]} />
            <p className="max-w-md text-sm leading-relaxed text-ink-soft">
              Demonstration listings shown. Many land opportunities are shared privately — <Link href="/contact?path=buy#enquiry" className="font-semibold text-forest underline underline-offset-4">tell us your requirement</Link>.
            </p>
          </div>
          <ul className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {listings.map((p) => (
              <li key={p.id}>
                <PropertyCard property={p} />
              </li>
            ))}
          </ul>
          <div className="mt-12 flex justify-center">
            <ButtonLink href="/properties?category=land-parcels" variant="outline-dark" arrow>
              Search All Land
            </ButtonLink>
          </div>
        </Container>
      </section>

      {/* Process: buyers and sellers */}
      <section aria-label="How it works" className="relative overflow-hidden bg-forest-deep py-24 text-cream sm:py-32">
        <div aria-hidden className="bg-jaali absolute inset-0 opacity-[0.05]" />
        <Container className="relative">
          <SectionHeading tone="dark" align="center" eyebrow="How It Works" title={["A clear path,", <span key="w" className="italic text-gold-soft">whichever side you are on.</span>]} />
          <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-16">
            {[
              { heading: "Buying land", steps: buyerSteps },
              { heading: "Selling land", steps: sellerSteps },
            ].map((col) => (
              <Reveal key={col.heading} className="border border-gold/25 p-8 sm:p-10">
                <h3 className="font-serif text-3xl text-gold-soft">{col.heading}</h3>
                <ol className="mt-8 space-y-7">
                  {col.steps.map((s, i) => (
                    <li key={s.title} className="grid grid-cols-[3rem_1fr] gap-4">
                      <span className="font-serif text-3xl leading-none text-gold/70">{String(i + 1).padStart(2, "0")}</span>
                      <span>
                        <span className="block font-serif text-2xl text-cream">{s.title}</span>
                        <span className="mt-1 block text-sm leading-relaxed text-cream/70">{s.text}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Sell your land form */}
      <section id="sell" aria-label="Sell your land" className="scroll-mt-20 bg-ivory py-24 sm:py-32">
        <Container className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="For Landowners" title={["Want to sell", <span key="y" className="italic text-heritage">your land?</span>]} />
            <Reveal delay={0.1}>
              <p className="mt-8 leading-relaxed text-ink-soft">Share a few details and we will call you for an initial conversation.</p>
              <p className="mt-6 border-l-2 border-gold pl-4 font-serif text-xl italic text-forest">Confidential enquiries. No-obligation initial discussion.</p>
            </Reveal>
          </div>
          <div className="border border-heritage/15 bg-cream p-6 sm:p-10 lg:col-span-8">
            <LandownerForm />
          </div>
        </Container>
      </section>
    </>
  );
}
