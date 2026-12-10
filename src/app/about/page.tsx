import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/layout/PageHero";
import { Legacy } from "@/components/home/Legacy";
import { WhyChoose } from "@/components/home/WhyChoose";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Container, DemoBadge } from "@/components/ui/Misc";
import { ArchReveal, Reveal, Stagger, StaggerItem } from "@/components/motion/Motion";
import { Floral } from "@/components/ornaments/Ornaments";
import { images } from "@/data/images";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "About Us — A Lucknow Family Legacy in Real Estate",
  description:
    "Harshit Constructions carries a family legacy of around four decades in Lucknow's property market — land, plots, homes and construction, built on trust and local understanding.",
  alternates: { canonical: "/about" },
};

const values = [
  { title: "Trust before transaction", text: "We would rather lose a sale than lose a family's confidence. Advice comes first; the deal follows only if it is right." },
  { title: "Clarity at every step", text: "Documents, terms, timelines and costs are explained plainly — in English or Hindi — before anything is signed." },
  { title: "Respect for the land", text: "Land often carries a family's history. We handle every acquisition and sale with patience and discretion." },
  { title: "Relationships for generations", text: "Many of the families we work with return for their children's homes. That continuity is our measure of success." },
];

const services = [
  { title: "Land parcels & acquisition", text: "Identifying, evaluating and coordinating the purchase or sale of residential, agricultural, commercial and industrial land." },
  { title: "Plots, flats & homes", text: "Helping families find a residential plot, an apartment or a ready home in the right neighbourhood." },
  { title: "Commercial & industrial", text: "Land and premises for showrooms, offices, warehouses and industrial use around Lucknow." },
  { title: "Home construction", text: "Planning and coordinating the construction of a home on your land — from layout to handover." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        image={images.rumiDarwazaDay}
        eyebrow="About Harshit Constructions"
        title={["A Family Legacy,", <span key="l" className="italic text-gold-soft">Grounded in Lucknow.</span>]}
        intro="For around four decades, our family has helped people in Lucknow buy, sell and build on land they can trust. Harshit Constructions carries that legacy forward."
        crumbs={[{ label: "About Us" }]}
      />

      <Legacy />

      {/* Philosophy */}
      <section aria-label="Our philosophy" className="relative overflow-hidden bg-forest py-24 text-cream sm:py-32">
        <div aria-hidden className="bg-jaali absolute inset-0 opacity-[0.05]" />
        <Container className="relative grid items-center gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <ArchReveal className="aspect-[3/4] w-full max-w-md" shape="pointed">
              <Image src={images.jaaliWindow.src} alt={images.jaaliWindow.alt} fill sizes="(min-width:1024px) 35vw, 90vw" className="object-cover" />
            </ArchReveal>
            <DemoBadge className="mt-3">Demonstration image</DemoBadge>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <SectionHeading tone="dark" eyebrow="Our Philosophy" title={["Real estate is about", <span key="p" className="italic text-gold-soft">people, not just property.</span>]} />
            <Reveal delay={0.1}>
              <div className="mt-8 space-y-5 text-lg leading-relaxed text-cream/80">
                <p>
                  Real estate is not just about buying and selling land. It is about building relationships, creating opportunities, and helping families find a
                  place they can truly call their own.
                </p>
                <p>
                  That is why we work the way a family would: we listen first, we visit the land ourselves, we explain everything clearly, and we stay
                  available long after the paperwork is done.
                </p>
              </div>
              <p className="mt-10 flex items-center gap-4 font-deva text-xl text-gold-soft">
                <Floral className="size-5 shrink-0" />
                {siteConfig.taglineHindi}
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Values */}
      <section aria-label="Our values" className="bg-ivory py-24 sm:py-32">
        <Container>
          <SectionHeading align="center" eyebrow="What We Stand For" title={["Values we have", <span key="v" className="italic text-heritage">inherited and keep.</span>]} />
          <Stagger as="ul" className="mt-16 grid gap-6 md:grid-cols-2">
            {values.map((v, i) => (
              <StaggerItem as="li" key={v.title} className="relative border border-heritage/15 bg-cream p-8 sm:p-10">
                <span className="font-serif text-5xl text-gold/50">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 font-serif text-3xl text-forest">{v.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-soft">{v.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* What we do */}
      <section aria-label="What we do" className="bg-cream py-24 sm:py-32">
        <Container className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="What We Do" title={["One trusted house", <span key="f" className="italic text-heritage">for every foundation.</span>]} />
            <Reveal delay={0.15} className="mt-10">
              <ButtonLink href="/contact" variant="forest" arrow>
                Speak with Our Family Team
              </ButtonLink>
            </Reveal>
          </div>
          <Stagger as="ul" className="divide-y divide-sand border-y border-sand lg:col-span-7">
            {services.map((s) => (
              <StaggerItem as="li" key={s.title} className="grid gap-2 py-7 sm:grid-cols-[14rem_1fr] sm:gap-8">
                <h3 className="font-serif text-2xl text-forest">{s.title}</h3>
                <p className="leading-relaxed text-ink-soft">{s.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <WhyChoose />

      <section aria-label="Get in touch" className="bg-ivory py-24 text-center">
        <Container>
          <p className="mx-auto max-w-3xl font-serif text-4xl italic leading-snug text-forest sm:text-5xl">“{siteConfig.tagline}”</p>
          <div className="mt-10 flex flex-col justify-center gap-3 xs:flex-row">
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
