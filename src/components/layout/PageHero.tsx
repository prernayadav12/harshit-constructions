"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { useRef, type ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { EASE, LineReveal } from "@/components/motion/Motion";
import { DemoBadge } from "@/components/ui/Misc";
import type { SiteImage } from "@/data/images";
import { cn } from "@/lib/cn";

/**
 * Banner used at the top of every inner page. Always dark, so the header can
 * stay transparent over it like on the homepage.
 */
export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  crumbs = [],
  children,
  compact = false,
}: {
  eyebrow: string;
  title: ReactNode[];
  intro?: ReactNode;
  image?: SiteImage;
  crumbs?: { label: string; href?: string }[];
  children?: ReactNode;
  compact?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);

  return (
    <section ref={ref} className={cn("relative isolate overflow-hidden bg-forest-ink text-cream", compact ? "pb-16 pt-36 sm:pt-44" : "flex min-h-[78svh] items-end pb-20 pt-40 sm:pb-24")}>
      {image ? (
        <motion.div style={{ y: reduce ? 0 : y }} className="absolute inset-0 -z-20">
          <motion.div className="absolute inset-0" initial={{ scale: 1.15 }} animate={{ scale: 1 }} transition={{ duration: 2.4, ease: EASE }}>
            <Image src={image.src} alt="" fill loading="eager" fetchPriority="high" sizes="100vw" className="object-cover" />
          </motion.div>
        </motion.div>
      ) : (
        <div aria-hidden className="bg-jaali absolute inset-0 -z-20 animate-jaali-drift opacity-[0.07]" />
      )}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(11,33,26,0.94)_0%,rgba(16,45,36,0.8)_45%,rgba(23,61,50,0.35)_100%)]" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-[rgba(54,37,28,0.7)] to-transparent" />

      <div className="relative mx-auto w-full max-w-[88rem] px-5 sm:px-8 lg:px-12">
        {crumbs.length > 0 && (
          <motion.nav aria-label="Breadcrumb" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="mb-8">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-cream/60">
              <li>
                <Link href="/" className="hover:text-gold-soft">
                  Home
                </Link>
              </li>
              {crumbs.map((c, i) => (
                <li key={i} className="flex items-center gap-1.5">
                  <ChevronRight className="size-3 text-gold/70" aria-hidden />
                  {c.href ? (
                    <Link href={c.href} className="hover:text-gold-soft">
                      {c.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-cream/90">
                      {c.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </motion.nav>
        )}

        <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.15, ease: EASE }} className="eyebrow flex items-center gap-3 text-gold-soft">
          <span aria-hidden className="h-px w-8 bg-gold-soft/60" />
          {eyebrow}
        </motion.p>
        <LineReveal
          as="h1"
          animateOnMount
          delay={0.25}
          lines={title}
          className="mt-6 max-w-5xl font-serif text-[2.7rem] leading-[1.02] text-cream sm:text-6xl lg:text-[5rem]"
        />
        <motion.div aria-hidden initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.2, delay: 0.7, ease: EASE }} className="mt-8 flex origin-left items-center gap-3">
          <span className="h-px w-20 bg-gold" />
          <span className="size-1.5 rotate-45 bg-gold" />
          <span className="h-px w-8 bg-gold/40" />
        </motion.div>
        {intro && (
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.85, ease: EASE }} className="mt-7 max-w-2xl text-base leading-relaxed text-cream/80 sm:text-lg">
            {intro}
          </motion.div>
        )}
        {children && (
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 1, ease: EASE }} className="mt-10 flex flex-col gap-3 xs:flex-row xs:flex-wrap">
            {children}
          </motion.div>
        )}
      </div>
      {image?.demo && <DemoBadge className="absolute bottom-4 right-4 sm:right-8">Demonstration image</DemoBadge>}
    </section>
  );
}
