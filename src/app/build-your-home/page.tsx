import type { Metadata } from "next";
import Link from "next/link";
import { Compass, Hammer, Home, KeyRound, Ruler, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { BuildSteps, StylesCarousel } from "@/components/home/BuildSection";
import { ConstructionForm } from "@/components/forms/Forms";
import { Gallery } from "@/components/gallery/Gallery";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Misc";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Motion";
import { images } from "@/data/images";

export const metadata: Metadata = {
  title: "Build Your Home — Custom Home Construction in Lucknow",
  description:
    "Planning, design coordination and construction of custom homes on your land in Lucknow and Uttar Pradesh — from the first conversation to handover.",
  alternates: { canonical: "/build-your-home" },
};

const services = [
  { icon: Compass, title: "Planning & layout", text: "Understanding your plot, family and budget to shape a practical, beautiful layout." },
  { icon: Ruler, title: "Design coordination", text: "Working with architects and structural engineers so drawings, approvals and costs stay aligned." },
  { icon: Hammer, title: "Construction", text: "Foundation to finishing, with materials and workmanship checked at each stage." },
  { icon: ShieldCheck, title: "Transparent updates", text: "Regular site updates and clear cost tracking — no surprises at the end." },
  { icon: Home, title: "Interiors & finishing", text: "Flooring, joinery, lighting and the details that make a house feel like home." },
  { icon: KeyRound, title: "Handover", text: "A careful walk-through and handover, and we remain a phone call away afterwards." },
];

export default function BuildYourHomePage() {
  return (
    <>
      <PageHero
        image={images.constructionFrame}
        eyebrow="Build Your Home"
        title={["Your Land.", "Your Vision.", <span key="o" className="italic text-gold-soft">Our Expertise.</span>]}
        intro="Own a plot and dream of a home designed around your family? We plan, coordinate and build homes that balance beauty, function and long-term value."
        crumbs={[{ label: "Build Your Home" }]}
      >
        <ButtonLink href="#plan" variant="gold" arrow>
          Let&rsquo;s Build Your Home
        </ButtonLink>
        <ButtonLink href="#process" variant="outline-light">
          See the Process
        </ButtonLink>
      </PageHero>

      <section aria-label="Construction services" className="bg-ivory py-24 sm:py-32">
        <Container>
          <SectionHeading
            align="center"
            eyebrow="What We Do"
            title={["From the first sketch", <span key="k" className="italic text-heritage">to the final key.</span>]}
            intro="One accountable team for the whole journey, so you can focus on the home rather than the logistics."
          />
          <Stagger as="ul" className="mt-16 grid gap-px border border-sand bg-sand sm:grid-cols-2 lg:grid-cols-3">
            {services.map(({ icon: Icon, title, text }) => (
              <StaggerItem as="li" key={title} className="group bg-cream p-8 transition-colors hover:bg-ivory sm:p-10">
                <span className="grid size-14 place-items-center border border-gold/50 text-gold-deep transition-colors group-hover:bg-forest group-hover:text-gold-soft">
                  <Icon className="size-6" strokeWidth={1.3} aria-hidden />
                </span>
                <h3 className="mt-6 font-serif text-2xl text-forest">{title}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <section id="process" aria-label="Our process" className="scroll-mt-20 bg-cream py-24 sm:py-32">
        <Container>
          <SectionHeading eyebrow="The Process" title={["Four steps,", <span key="s" className="italic text-heritage">one trusted team.</span>]} />
          <div className="mt-16">
            <BuildSteps />
          </div>
        </Container>
      </section>

      <section aria-label="Design inspirations" className="relative overflow-hidden bg-forest-deep py-24 text-cream sm:py-32">
        <div aria-hidden className="bg-jaali absolute inset-0 opacity-[0.05]" />
        <Container className="relative">
          <SectionHeading tone="dark" eyebrow="Design Inspirations" title={["Homes in every", <span key="c" className="italic text-gold-soft">character.</span>]} intro="From Awadhi courtyards to contemporary villas — a starting point for the conversation about your own home." />
          <div className="mt-14">
            <StylesCarousel tone="dark" />
          </div>
        </Container>
      </section>

      <section aria-label="Construction gallery" className="bg-ivory py-24 sm:py-32">
        <Container>
          <SectionHeading eyebrow="Gallery" title={["Homes taking", <span key="t" className="italic text-heritage">shape.</span>]} intro="Demonstration imagery showing the kind of work we do. Open an image marked “Before / After” and drag the slider to compare." />
          <div className="mt-12">
            <Gallery only={["Construction Projects", "Residential Homes", "Luxury Villas"]} />
          </div>
        </Container>
      </section>

      <section id="plan" aria-label="Plan your home" className="scroll-mt-20 bg-cream py-24 sm:py-32">
        <Container className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Start the Conversation" title={["Tell us about", <span key="h" className="italic text-heritage">your home.</span>]} />
            <Reveal delay={0.1}>
              <p className="mt-8 leading-relaxed text-ink-soft">
                Share a few details about your plot and plans. We will call to understand your family&rsquo;s needs and suggest next steps — there is no obligation.
              </p>
              <p className="mt-6 text-sm leading-relaxed text-ink-soft">
                Don&rsquo;t own land yet?{" "}
                <Link href="/properties?category=residential-plots" className="font-semibold text-forest underline underline-offset-4">
                  Browse residential plots
                </Link>
                .
              </p>
            </Reveal>
          </div>
          <div className="border border-heritage/15 bg-ivory p-6 sm:p-10 lg:col-span-8">
            <ConstructionForm />
          </div>
        </Container>
      </section>
    </>
  );
}
