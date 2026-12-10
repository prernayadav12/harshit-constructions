"use client";

import Image from "next/image";
import { AnimatePresence, motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Container, DemoBadge } from "@/components/ui/Misc";
import { EASE, Reveal } from "@/components/motion/Motion";
import { images, type SiteImage } from "@/data/images";
import { cn } from "@/lib/cn";

export const buildSteps: { n: string; title: string; text: string; image: SiteImage }[] = [
  {
    n: "01",
    title: "Find Your Land",
    text: "Choose the right location and plot for your future home — or bring us the land you already own.",
    image: images.landPlotted,
  },
  {
    n: "02",
    title: "Plan Your Home",
    text: "Develop the layout, design, and requirements together, around the way your family lives.",
    image: images.architectDrawing,
  },
  {
    n: "03",
    title: "Build Your Home",
    text: "Construction coordinated with attention to quality and timelines, with regular updates on site.",
    image: images.constructionFrame,
  },
  {
    n: "04",
    title: "Make It Yours",
    text: "Move into a home designed for your family and future — and remain part of ours.",
    image: images.homeDusk,
  },
];

export const homeStyles: { title: string; text: string; image: SiteImage }[] = [
  { title: "Awadhi-Inspired Homes", text: "Arches, jharokhas, jaali screens and courtyards, reinterpreted for modern family life.", image: images.haveliFacade },
  { title: "Modern Villas", text: "Generous plots, open plans and gardens that flow into living spaces.", image: images.villaPool },
  { title: "Contemporary Houses", text: "Clean lines, natural light and efficient, low-maintenance layouts.", image: images.homeModernA },
  { title: "Courtyard Homes", text: "An open-to-sky heart that keeps the home cool, bright and connected.", image: images.haveliCourtyard },
  { title: "Premium Residential Designs", text: "Considered details and refined materials for a home that lasts generations.", image: images.villaDusk },
];

function Step({ step, index, onActive }: { step: (typeof buildSteps)[number]; index: number; onActive: (i: number) => void }) {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { margin: "-45% 0px -45% 0px" });
  useEffect(() => {
    if (inView) onActive(index);
  }, [inView, index, onActive]);
  return (
    <li ref={ref} className="relative pl-16 lg:min-h-[52vh] lg:py-10">
      <motion.span
        initial={{ opacity: 0.2 }}
        animate={{ opacity: inView ? 1 : 0.35 }}
        className="absolute left-0 top-0 font-serif text-5xl leading-none text-gold-deep lg:top-10"
      >
        {step.n}
      </motion.span>
      <motion.div animate={{ opacity: inView ? 1 : 0.45 }} transition={{ duration: 0.5 }} className="lg:max-w-md">
        <h3 className="font-serif text-3xl text-forest sm:text-4xl">{step.title}</h3>
        <p className="mt-3 text-base leading-relaxed text-ink-soft sm:text-lg">{step.text}</p>
      </motion.div>
      {/* Mobile image */}
      <div className="relative mt-6 aspect-[4/3] overflow-hidden lg:hidden">
        <Image src={step.image.src} alt={step.image.alt} fill sizes="100vw" className="object-cover" />
      </div>
    </li>
  );
}

export function BuildSteps() {
  const [active, setActive] = useState(0);
  return (
    <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
      <ol className="relative space-y-14 border-l border-sand lg:space-y-0 lg:border-l-0">
        {buildSteps.map((s, i) => (
          <Step key={s.n} step={s} index={i} onActive={setActive} />
        ))}
      </ol>

      {/* Sticky arch window that changes with the active step (desktop) */}
      <div className="hidden lg:block">
        <div className="sticky top-28">
          <div className="arch-pointed relative aspect-[3/4] w-full overflow-hidden bg-forest">
            <AnimatePresence initial={false}>
              <motion.div
                key={active}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.12 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.1, ease: EASE }}
              >
                <Image src={buildSteps[active].image.src} alt={buildSteps[active].image.alt} fill sizes="45vw" className="object-cover" />
              </motion.div>
            </AnimatePresence>
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-forest-ink/70 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-8 text-cream">
              <span className="font-serif text-2xl italic">{buildSteps[active].title}</span>
              <span className="flex gap-1.5" aria-hidden>
                {buildSteps.map((_, i) => (
                  <span key={i} className={cn("h-0.5 transition-all duration-500", i === active ? "w-8 bg-gold" : "w-3 bg-cream/40")} />
                ))}
              </span>
            </div>
          </div>
          <DemoBadge className="mt-3">Demonstration imagery</DemoBadge>
        </div>
      </div>
    </div>
  );
}

export function StylesCarousel({ tone = "light" }: { tone?: "light" | "dark" }) {
  const track = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const update = () => {
    const el = track.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 });
  };

  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li");
    el.scrollBy({ left: dir * ((card?.clientWidth ?? 320) + 24), behavior: "smooth" });
  };

  const dark = tone === "dark";
  return (
    <div>
      <div className="flex items-end justify-between gap-6">
        <h3 className={cn("font-serif text-3xl sm:text-4xl", dark ? "text-cream" : "text-forest")}>Homes we can build</h3>
        <div className="flex gap-2">
          {[-1, 1].map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => scroll(d as 1 | -1)}
              disabled={d === -1 ? edge.start : edge.end}
              aria-label={d === -1 ? "Previous styles" : "Next styles"}
              className={cn(
                "grid size-12 place-items-center border transition-colors disabled:opacity-30",
                dark ? "border-cream/30 text-cream hover:bg-gold hover:text-forest-ink" : "border-forest/25 text-forest hover:bg-forest hover:text-cream",
              )}
            >
              {d === -1 ? <ArrowLeft className="size-4" strokeWidth={1.5} /> : <ArrowRight className="size-4" strokeWidth={1.5} />}
            </button>
          ))}
        </div>
      </div>
      <ul
        ref={track}
        onScroll={update}
        className="scrollbar-none -mx-5 mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12"
      >
        {homeStyles.map((s, i) => (
          <motion.li
            key={s.title}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: i * 0.08, ease: EASE }}
            className="group w-[78vw] max-w-[23rem] shrink-0 snap-start"
          >
            <div className="arch-round relative aspect-[3/4] overflow-hidden">
              <Image src={s.image.src} alt={s.image.alt} fill sizes="(min-width:640px) 23rem, 78vw" className="object-cover transition-transform duration-[1.6s] ease-[var(--ease-royal)] group-hover:scale-[1.07]" />
              <DemoBadge className="absolute left-1/2 top-16 -translate-x-1/2">Inspiration</DemoBadge>
            </div>
            <h4 className={cn("mt-5 font-serif text-2xl", dark ? "text-cream" : "text-forest")}>{s.title}</h4>
            <p className={cn("mt-2 text-sm leading-relaxed", dark ? "text-cream/70" : "text-ink-soft")}>{s.text}</p>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

export function BuildSection() {
  return (
    <section aria-label="Build your home" className="relative bg-cream py-24 sm:py-32">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Design & Build"
              title={["Your Land. Your Vision.", <span key="c" className="italic text-heritage">Our Craft.</span>]}
            />
          </div>
          <Reveal className="lg:col-span-5">
            <p className="text-base leading-relaxed text-ink-soft sm:text-lg">
              Whether you already own a plot or are searching for the right land, we help bring your vision to life through thoughtful planning and quality construction.
            </p>
          </Reveal>
        </div>

        <div className="mt-20">
          <BuildSteps />
        </div>

        <div className="mt-28">
          <StylesCarousel />
        </div>

        <Reveal className="mt-16 flex flex-col items-center gap-4 border-t border-sand pt-14 text-center">
          <p className="font-serif text-2xl italic text-heritage sm:text-3xl">Every home begins with a conversation.</p>
          <ButtonLink href="/build-your-home" variant="forest" arrow className="mt-2">
            Let&apos;s Build Your Home
          </ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}
