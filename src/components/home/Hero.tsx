"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { CuspedArch, Floral } from "@/components/ornaments/Ornaments";
import { EASE, LineReveal } from "@/components/motion/Motion";
import { useIntroDone } from "@/components/layout/PageLoader";
import { images } from "@/data/images";
import { siteConfig } from "@/config/site";

export function Hero() {
  const ready = useIntroDone();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const state = ready ? "visible" : "hidden";

  return (
    <section ref={ref} aria-label="Introduction" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-forest-ink text-cream">
      {/* Background photograph: slow cinematic settle + parallax */}
      <motion.div style={{ y: reduce ? 0 : imgY }} className="absolute inset-0 -z-20">
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.22 }}
          animate={ready ? { scale: 1.04 } : { scale: 1.22 }}
          transition={{ duration: 3.2, ease: EASE }}
        >
          <Image
            src={images.rumiDarwazaDusk.src}
            alt={images.rumiDarwazaDusk.alt}
            fill
            loading="eager"
            fetchPriority="high"
            sizes="100vw"
            className="object-cover object-[62%_center] sm:object-center"
          />
        </motion.div>
      </motion.div>

      {/* Colour grade: deep green from the left, warm brown from below */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(11,33,26,0.94)_0%,rgba(16,45,36,0.82)_32%,rgba(23,61,50,0.35)_62%,rgba(23,61,50,0.15)_100%)]" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(54,37,28,0.85)_0%,rgba(54,37,28,0)_38%)]" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_40%,rgba(179,148,89,0.18),transparent_60%)] mix-blend-screen" />

      {/* Architectural arch drawing (desktop) */}
      <div aria-hidden className="pointer-events-none absolute right-[6%] top-[14%] hidden h-[74%] text-gold/70 lg:block">
        {ready && <CuspedArch className="h-full w-auto" delay={0.4} strokeWidth={1.1} />}
      </div>

      {/* Foreground: the copy and the bottom band drift and fade as one layer on scroll,
          so the buttons can never slide underneath the band. */}
      <motion.div style={reduce ? undefined : { y: contentY, opacity: fade }} className="relative flex flex-1 flex-col">
        <div className="relative mx-auto flex w-full max-w-[92rem] flex-1 items-center px-5 pb-36 pt-32 sm:px-8 lg:px-10 lg:pt-36">
          <div className="max-w-2xl">
            {/* Emblem + label */}
            <motion.div
              initial="hidden"
              animate={state}
              variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.9, delay: 0.1, ease: EASE } } }}
              className="flex items-center gap-4"
            >
              <span className="relative grid size-12 place-items-center">
                <span aria-hidden className="absolute inset-0 rotate-45 border border-gold/60" />
                <span aria-hidden className="absolute inset-1.5 rotate-45 border border-gold/30" />
                <Floral className="size-6 text-gold-soft" />
              </span>
              <p className="eyebrow max-w-[17rem] leading-relaxed text-gold-soft sm:max-w-none">
                Established in Lucknow <span className="mx-1.5 text-gold/60">|</span> Serving Uttar Pradesh
              </p>
            </motion.div>

            <LineReveal
              as="h1"
              animateOnMount
              play={ready}
              delay={0.25}
              lines={["Where Legacy", "Finds Its", <span key="f" className="italic text-gold-soft">Foundation.</span>]}
              className="mt-8 font-serif text-[3.2rem] font-medium uppercase leading-[0.95] tracking-[0.01em] text-cream xs:text-[3.6rem] sm:text-7xl lg:text-[5.6rem] xl:text-[6.2rem]"
            />

            {/* Animated gold divider */}
            <motion.div
              aria-hidden
              initial={{ scaleX: 0 }}
              animate={ready ? { scaleX: 1 } : { scaleX: 0 }}
              transition={{ duration: 1.4, delay: 0.95, ease: EASE }}
              className="mt-9 flex origin-left items-center gap-3"
            >
              <span className="h-px w-24 bg-gradient-to-r from-gold to-gold/40" />
              <span className="size-1.5 rotate-45 bg-gold" />
              <span className="h-px w-10 bg-gold/40" />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 1.1, ease: EASE }}
              className="mt-7 max-w-xl text-base leading-relaxed text-cream/80 sm:text-lg"
            >
              From carefully selected land parcels to thoughtfully built homes, we help you find the right foundation for your future.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 1.3, ease: EASE }}
              className="mt-10 flex flex-col gap-3 xs:flex-row xs:flex-wrap"
            >
              <ButtonLink href="/properties" variant="gold" arrow>
                Explore Our Properties
              </ButtonLink>
              <ButtonLink href="/build-your-home" variant="outline-light">
                Build Your Dream Home
              </ButtonLink>
            </motion.div>
          </div>
        </div>

        {/* Bottom band: tagline + scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : {}}
          transition={{ delay: 1.6, duration: 1 }}
          className="absolute inset-x-0 bottom-0 border-t border-cream/15"
        >
          <div className="mx-auto flex max-w-[92rem] items-center justify-between gap-6 px-5 py-5 sm:px-8 lg:px-10">
            <p className="font-serif text-lg italic text-cream/90 sm:text-xl">{siteConfig.tagline}</p>
            <a href="#legacy" className="group flex items-center gap-3 text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-cream/70 hover:text-gold-soft">
              <span className="hidden sm:inline">Scroll</span>
              <span aria-hidden className="relative h-10 w-px overflow-hidden bg-cream/20">
                <span className="absolute inset-x-0 top-0 h-1/2 animate-scroll-cue bg-gold" />
              </span>
              <span className="sr-only">to our legacy</span>
            </a>
          </div>
          <p className="absolute -top-7 right-5 text-[0.6rem] uppercase tracking-[0.18em] text-cream/40 sm:right-8 lg:right-10">Demonstration image · Rumi Darwaza, Lucknow</p>
        </motion.div>
      </motion.div>
    </section>
  );
}
