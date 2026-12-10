"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Handshake, Landmark, MapPinned, ScrollText, UserRound } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArchReveal, Reveal, Stagger, StaggerItem } from "@/components/motion/Motion";
import { Container, DemoBadge } from "@/components/ui/Misc";
import { Floral } from "@/components/ornaments/Ornaments";
import { images } from "@/data/images";

const strengths = [
  { icon: Landmark, title: "Family legacy", text: "A presence in Lucknow's property market carried across generations." },
  { icon: MapPinned, title: "Local market understanding", text: "Neighbourhoods, corridors and land values understood on the ground." },
  { icon: ScrollText, title: "Land acquisition expertise", text: "Experience with land parcels, from evaluation to completed transaction." },
  { icon: Handshake, title: "Transparent transactions", text: "Clear communication on documents, terms and every step in between." },
  { icon: UserRound, title: "Personalised assistance", text: "One family team that stays with you from first visit to handover." },
];

/**
 * Timeline milestones are described qualitatively — no founding dates or
 * transaction statistics are claimed. Edit freely once facts are confirmed.
 */
export const legacyTimeline = [
  { marker: "≈ 40 years", title: "A family legacy begins", text: "Roots in Lucknow's property market, built on relationships and word of mouth across roughly four decades." },
  { marker: "Generations", title: "Land & transactions", text: "Experience gathered across property transactions and land parcels — residential, agricultural and commercial." },
  { marker: "Lucknow", title: "Deep local roots", text: "An understanding of the city's neighbourhoods, growth corridors and the families who live in them." },
  { marker: "Uttar Pradesh", title: "Expertise across the state", text: "Property knowledge extending to districts and land opportunities beyond the city." },
  { marker: "Today", title: "Harshit Constructions", text: "Land, plots, flats, homes and construction coordination — one trusted house for every foundation." },
];

export function Legacy({ showTimeline = true }: { showTimeline?: boolean }) {
  return (
    <section id="legacy" aria-label="Our legacy" className="relative overflow-hidden bg-ivory py-24 sm:py-32">
      <div aria-hidden className="bg-jaali-dark pointer-events-none absolute -right-40 top-0 h-[38rem] w-[38rem] opacity-[0.05] [mask-image:radial-gradient(circle,black,transparent_70%)]" />
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-12 lg:gap-12">
          {/* Images in arch masks */}
          <div className="relative order-2 mx-auto w-full max-w-lg lg:order-1 lg:col-span-6 lg:max-w-none">
            <div className="relative grid grid-cols-12 gap-4">
              <ArchReveal className="col-span-8 aspect-[3/4.4]" shape="pointed">
                <Image src={images.jaaliCorridor.src} alt={images.jaaliCorridor.alt} fill sizes="(min-width:1024px) 30vw, 66vw" className="object-cover" />
              </ArchReveal>
              <div className="col-span-4 flex flex-col justify-end gap-4 pb-6">
                <ArchReveal className="aspect-[3/4] w-full" shape="round" delay={0.2}>
                  <Image src={images.haveliFacade.src} alt={images.haveliFacade.alt} fill sizes="20vw" className="object-cover" />
                </ArchReveal>
                <ArchReveal className="aspect-[3/4] w-full" shape="round" delay={0.35}>
                  <Image src={images.homeDusk.src} alt={images.homeDusk.alt} fill sizes="20vw" className="object-cover" />
                </ArchReveal>
              </div>
            </div>
            <DemoBadge className="absolute left-3 top-[42%]">Demo imagery</DemoBadge>
            {/* Floating quote card */}
            <Reveal delay={0.4} className="absolute -bottom-10 right-0 max-w-[15rem] border border-gold/40 bg-forest p-5 text-cream shadow-[0_24px_50px_-25px_rgba(11,33,26,0.7)] sm:-right-4">
              <Floral className="mb-3 size-6 text-gold-soft" />
              <p className="font-serif text-lg italic leading-snug">“Real estate is about building relationships.”</p>
            </Reveal>
          </div>

          {/* Story */}
          <div className="order-1 lg:order-2 lg:col-span-6 lg:pl-8">
            <SectionHeading
              eyebrow="Our Legacy"
              title={["Built on Trust.", <span key="r" className="italic text-heritage">Rooted in Lucknow.</span>]}
            />
            <Reveal delay={0.1}>
              <div className="mt-8 space-y-5 text-[1.05rem] leading-relaxed text-ink-soft">
                <p>
                  <span className="float-left mr-3 mt-1 font-serif text-6xl leading-[0.8] text-gold-deep">R</span>eal estate is not just about buying and selling land.
                  It is about building relationships, creating opportunities, and helping families find a place they can truly call their own.
                </p>
                <p>
                  With a family legacy spanning generations in Lucknow, our approach is built around trust, local understanding, and long-term relationships.
                </p>
              </div>
            </Reveal>
            <Stagger as="ul" className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2" stagger={0.08}>
              {strengths.map(({ icon: Icon, title, text }) => (
                <StaggerItem as="li" key={title} className="flex gap-4">
                  <span className="grid size-10 shrink-0 place-items-center border border-gold/50 text-gold-deep">
                    <Icon className="size-[18px]" strokeWidth={1.4} />
                  </span>
                  <span>
                    <span className="block font-serif text-xl text-forest">{title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-ink-soft">{text}</span>
                  </span>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>

        {showTimeline && <Timeline />}
      </Container>
    </section>
  );
}

export function Timeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 55%"] });
  const progress = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={ref} className="relative mt-32 lg:mt-40">
      <Reveal className="mb-14 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <h3 className="font-serif text-3xl text-forest sm:text-4xl">A heritage, in five chapters</h3>
        <p className="max-w-sm text-sm text-ink-soft">Milestones are described in approximate terms — a living family history rather than a list of dates.</p>
      </Reveal>

      {/* Desktop: horizontal; mobile: vertical */}
      <div className="relative">
        <div aria-hidden className="absolute left-[11px] top-0 h-full w-px bg-sand lg:left-0 lg:top-[11px] lg:h-px lg:w-full" />
        <motion.div
          aria-hidden
          style={{ scaleY: progress }}
          className="absolute left-[11px] top-0 h-full w-px origin-top bg-gold lg:hidden"
        />
        <motion.div aria-hidden style={{ scaleX: progress }} className="absolute left-0 top-[11px] hidden h-px w-full origin-left bg-gold lg:block" />

        <ol className="relative grid gap-12 lg:grid-cols-5 lg:gap-8">
          {legacyTimeline.map((m, i) => (
            <motion.li
              key={m.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.8, delay: i * 0.12 }}
              className="relative pl-12 lg:pl-0 lg:pt-12"
            >
              <span aria-hidden className="absolute left-0 top-0 grid size-[23px] place-items-center bg-ivory">
                <span className="size-3 rotate-45 border border-gold bg-ivory" />
                <span className="absolute size-1.5 rotate-45 bg-gold" />
              </span>
              <p className="eyebrow text-gold-deep">{m.marker}</p>
              <h4 className="mt-3 font-serif text-2xl text-forest">{m.title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{m.text}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </div>
  );
}
