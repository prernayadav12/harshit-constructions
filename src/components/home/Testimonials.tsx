"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Container } from "@/components/ui/Misc";
import { Floral } from "@/components/ornaments/Ornaments";
import { EASE } from "@/components/motion/Motion";
import { showSamples, testimonials } from "@/data/testimonials";
import { cn } from "@/lib/cn";

export function Testimonials() {
  const list = testimonials.filter((t) => !t.sample || showSamples);
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || list.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => {
      setDir(1);
      setI((v) => (v + 1) % list.length);
    }, 7000);
    return () => clearInterval(t);
  }, [paused, list.length]);

  if (list.length === 0) return null;
  const t = list[i];
  const go = (d: 1 | -1) => {
    setDir(d);
    setI((v) => (v + d + list.length) % list.length);
  };

  return (
    <section aria-label="Client stories" className="relative overflow-hidden bg-forest py-24 text-cream sm:py-32">
      <div aria-hidden className="bg-jaali absolute inset-0 opacity-[0.05]" />
      <Container className="relative">
        <SectionHeading
          tone="dark"
          align="center"
          eyebrow="Client Stories"
          title={["Trust, Passed from", <span key="g" className="italic text-gold-soft">One Generation to Another.</span>]}
        />

        <div
          className="relative mx-auto mt-16 max-w-4xl"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
          role="region"
          aria-roledescription="carousel"
          aria-label="Testimonials"
        >
          <span aria-hidden className="absolute -top-10 left-1/2 -translate-x-1/2 font-serif text-[9rem] leading-none text-gold/25">“</span>
          <div className="relative min-h-[17rem] sm:min-h-[15rem]">
            <AnimatePresence mode="wait" custom={dir}>
              <motion.figure
                key={t.id}
                custom={dir}
                initial={{ opacity: 0, x: dir * 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: dir * -40 }}
                transition={{ duration: 0.6, ease: EASE }}
                className="text-center"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${list.length}`}
              >
                {t.sample && (
                  <p className="mb-6 inline-flex items-center gap-2 border border-gold/40 px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-gold-soft">
                    Sample testimonial — placeholder, not a real client
                  </p>
                )}
                <blockquote className="font-serif text-2xl italic leading-snug text-cream/95 sm:text-[2rem]">{t.quote}</blockquote>
                <figcaption className="mt-8 flex flex-col items-center gap-2">
                  <Floral className="size-5 text-gold" />
                  <span className="font-serif text-xl">{t.name}</span>
                  <span className="text-xs uppercase tracking-[0.2em] text-cream/60">
                    {t.propertyType} · {t.location}
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          {list.length > 1 && (
            <div className="mt-12 flex items-center justify-center gap-6">
              <button type="button" onClick={() => go(-1)} aria-label="Previous testimonial" className="grid size-12 place-items-center border border-cream/25 transition-colors hover:bg-gold hover:text-forest-ink">
                <ArrowLeft className="size-4" strokeWidth={1.5} />
              </button>
              <div className="flex gap-2">
                {list.map((x, k) => (
                  <button
                    key={x.id}
                    type="button"
                    onClick={() => {
                      setDir(k > i ? 1 : -1);
                      setI(k);
                    }}
                    aria-label={`Show testimonial ${k + 1}`}
                    aria-current={k === i ? "true" : undefined}
                    className="grid h-11 place-items-center px-1"
                  >
                    <span className={cn("block h-0.5 transition-all duration-500", k === i ? "w-10 bg-gold" : "w-4 bg-cream/35")} />
                  </button>
                ))}
              </div>
              <button type="button" onClick={() => go(1)} aria-label="Next testimonial" className="grid size-12 place-items-center border border-cream/25 transition-colors hover:bg-gold hover:text-forest-ink">
                <ArrowRight className="size-4" strokeWidth={1.5} />
              </button>
            </div>
          )}
          <p className="mx-auto mt-10 max-w-xl text-center text-xs leading-relaxed text-cream/50">
            Verified client stories will be published here with each family&apos;s permission. We do not publish invented endorsements.
          </p>
        </div>
      </Container>
    </section>
  );
}
