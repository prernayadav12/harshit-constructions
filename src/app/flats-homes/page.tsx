import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PageHero } from "@/components/layout/PageHero";
import { PropertyCard } from "@/components/property/PropertyCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Container, DemoBadge } from "@/components/ui/Misc";
import { ArchReveal, Reveal, Stagger, StaggerItem } from "@/components/motion/Motion";
import { images } from "@/data/images";
import { getAllProperties, type Property } from "@/data/properties";

export const metadata: Metadata = {
  title: "Flats, Apartments & Independent Homes in Lucknow",
  description:
    "Find a flat, apartment or independent house in Lucknow with a family-run property house that checks the neighbourhood, the paperwork and the details before you commit.",
  alternates: { canonical: "/flats-homes" },
};

const checks = [
  { title: "The neighbourhood", text: "Schools, hospitals, markets, daily commute, water and power supply — the things that decide everyday life." },
  { title: "The building", text: "Construction quality, ventilation, natural light, parking and maintenance — seen in person, not only in brochures." },
  { title: "The paperwork", text: "We share the documents available and encourage independent legal verification of title and approvals before purchase." },
  { title: "The fair price", text: "Honest comparison with similar homes nearby, so you negotiate with confidence." },
];

function Listing({ title, eyebrow, items, href }: { title: React.ReactNode[]; eyebrow: string; items: Property[]; href: string }) {
  return (
    <div>
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeading eyebrow={eyebrow} title={title} />
        <ButtonLink href={href} variant="ghost-dark" arrow>
          See all
        </ButtonLink>
      </div>
      {items.length > 0 ? (
        <ul className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {items.map((p) => (
            <li key={p.id}>
              <PropertyCard property={p} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-10 border border-dashed border-heritage/30 bg-cream p-8 text-ink-soft">
          No listings in this category right now. <Link href="/contact?path=buy#enquiry" className="font-semibold text-forest underline underline-offset-4">Share your requirement</Link> and we will look for you.
        </p>
      )}
    </div>
  );
}

export default function FlatsHomesPage() {
  const all = getAllProperties().filter((p) => p.availability !== "sold");
  const flats = all.filter((p) => p.category === "flats-apartments");
  const houses = all.filter((p) => p.category === "independent-houses");

  return (
    <>
      <PageHero
        image={images.villaDusk}
        eyebrow="Flats & Homes"
        title={["A Home Is Where", <span key="s" className="italic text-gold-soft">the Story Continues.</span>]}
        intro="Apartments and independent houses in Lucknow's established and growing neighbourhoods — chosen with the care you would give your own family's home."
        crumbs={[{ label: "Flats & Homes" }]}
      >
        <ButtonLink href="#homes" variant="gold" arrow>
          View Homes
        </ButtonLink>
        <ButtonLink href="/contact?path=buy#enquiry" variant="outline-light">
          Share Your Requirement
        </ButtonLink>
      </PageHero>

      <section id="homes" aria-label="Homes for sale" className="scroll-mt-20 bg-ivory py-24 sm:py-32">
        <Container className="space-y-24">
          <p className="border-l-2 border-terracotta bg-terracotta/[0.07] px-4 py-3 text-sm leading-relaxed text-heritage">
            <strong className="font-semibold">Demonstration listings.</strong> The homes below illustrate how listings will appear; they are not current offers.
          </p>
          <Listing eyebrow="Apartments" title={["Flats &", <span key="a" className="italic text-heritage">apartments.</span>]} items={flats} href="/properties?category=flats-apartments" />
          <Listing eyebrow="Independent Homes" title={["Houses &", <span key="v" className="italic text-heritage">villas.</span>]} items={houses} href="/properties?category=independent-houses" />
        </Container>
      </section>

      <section aria-label="What we check" className="bg-cream py-24 sm:py-32">
        <Container className="grid items-center gap-16 lg:grid-cols-12">
          <div className="relative lg:col-span-5">
            <ArchReveal className="aspect-[3/4] w-full max-w-md" shape="round">
              <Image src={images.interiorLiving.src} alt={images.interiorLiving.alt} fill sizes="(min-width:1024px) 36vw, 90vw" className="object-cover" />
            </ArchReveal>
            <DemoBadge className="mt-3">Demonstration image</DemoBadge>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <SectionHeading eyebrow="Before You Decide" title={["What we look at", <span key="w" className="italic text-heritage">on your behalf.</span>]} />
            <Stagger as="ul" className="mt-10 divide-y divide-sand border-y border-sand">
              {checks.map((c, i) => (
                <StaggerItem as="li" key={c.title} className="grid grid-cols-[3rem_1fr] gap-4 py-6">
                  <span className="font-serif text-3xl leading-none text-gold/70">{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    <span className="block font-serif text-2xl text-forest">{c.title}</span>
                    <span className="mt-1 block leading-relaxed text-ink-soft">{c.text}</span>
                  </span>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </Container>
      </section>

      <section aria-label="Build instead" className="relative overflow-hidden bg-forest py-24 text-cream">
        <div aria-hidden className="bg-jaali absolute inset-0 opacity-[0.05]" />
        <Container className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <Reveal className="max-w-2xl">
            <p className="eyebrow text-gold-soft">Already own a plot?</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl">Build a home designed around your family instead.</h2>
          </Reveal>
          <ButtonLink href="/build-your-home" variant="gold" arrow>
            Build Your Home
          </ButtonLink>
        </Container>
      </section>
    </>
  );
}
