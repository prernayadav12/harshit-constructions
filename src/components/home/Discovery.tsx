"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Container } from "@/components/ui/Misc";
import { EASE } from "@/components/motion/Motion";
import { categories } from "@/data/categories";
import { getAllProperties } from "@/data/properties";
import { cn } from "@/lib/cn";

/**
 * Asymmetric editorial grid (12 columns on desktop). Each tile is a category,
 * framed like an arched window that opens on hover.
 */
const layout = [
  "lg:col-span-7 lg:row-span-2 aspect-[4/3] lg:aspect-auto", // land parcels — hero tile
  "lg:col-span-5 aspect-[4/3]",
  "lg:col-span-5 aspect-[4/3]",
  "lg:col-span-4 aspect-[4/5] lg:aspect-[4/4.6]",
  "lg:col-span-4 aspect-[4/5] lg:aspect-[4/4.6] lg:translate-y-14",
  "lg:col-span-4 aspect-[4/5] lg:aspect-[4/4.6]",
];

export function Discovery() {
  const all = getAllProperties();
  const live = all.filter((p) => p.availability !== "sold");
  const counts = Object.fromEntries(categories.map((c) => [c.id, live.filter((p) => p.category === c.id)]));

  return (
    <section aria-label="Property categories" className="relative bg-cream py-24 sm:py-32">
      <Container>
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <SectionHeading eyebrow="Property Discovery" title={["Spaces for", <span key="v" className="italic">Every Vision.</span>]} />
          <p className="max-w-md text-base leading-relaxed text-ink-soft lg:pb-3">
            Whether you are planning a family home, an investment, a business or a farm — begin with the kind of foundation you need.
          </p>
        </div>

        <ul className="mt-16 grid gap-5 sm:grid-cols-2 lg:mt-20 lg:grid-cols-12 lg:gap-6 lg:pb-14">
          {categories.map((c, i) => (
            <motion.li
              key={c.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1, delay: (i % 3) * 0.12, ease: EASE }}
              // min-w-0: aspect-ratio + the link's min-height would otherwise force a
              // 384px minimum width (18rem × 4/3) and overflow narrow screens.
              className={cn("relative min-w-0", layout[i], i === 0 && "sm:col-span-2 lg:col-span-7")}
            >
              <Link
                href={`/properties?category=${c.id}`}
                className="group relative block h-full min-h-[18rem] overflow-hidden bg-forest-ink text-cream"
              >
                <Image
                  src={c.image.src}
                  alt={c.image.alt}
                  fill
                  sizes={i === 0 ? "(min-width:1024px) 58vw, 100vw" : "(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"}
                  className="object-cover opacity-90 transition-transform duration-[1.8s] ease-[var(--ease-royal)] group-hover:scale-[1.08]"
                />
                <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-forest-ink/95 via-forest-ink/35 to-forest-ink/5 transition-colors duration-700 group-hover:via-forest-ink/50" />
                {/* Arched window frame */}
                <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-4 h-[calc(100%-2rem)] w-[calc(100%-2rem)] text-gold-soft/0 transition-colors duration-700 group-hover:text-gold-soft/70">
                  <path d="M0.5 99.5V26C0.5 12 24 3 50 0.5 76 3 99.5 12 99.5 26v73.5Z" fill="none" stroke="currentColor" strokeWidth="0.5" vectorEffect="non-scaling-stroke" />
                </svg>

                <span className="absolute right-5 top-5 font-serif text-sm tracking-[0.2em] text-gold-soft">{c.number}</span>
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-7">
                  <span>
                    <span className={cn("block font-serif leading-[1.05]", i === 0 ? "text-4xl sm:text-5xl" : "text-[1.9rem]")}>{c.title}</span>
                    <span className="mt-3 block max-w-sm text-sm leading-relaxed text-cream/75 transition-all duration-700 lg:max-h-0 lg:translate-y-2 lg:opacity-0 lg:group-hover:max-h-24 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:group-focus-visible:max-h-24 lg:group-focus-visible:opacity-100">
                      {c.description}
                    </span>
                    <span className="mt-4 flex items-center gap-3 text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-gold-soft">
                      <span aria-hidden className="h-px w-6 bg-gold-soft transition-all duration-500 group-hover:w-10" />
                      {counts[c.id].length
                        ? `${counts[c.id].length} ${counts[c.id].every((p) => p.isDemo) ? "demo " : ""}listing${counts[c.id].length > 1 ? "s" : ""}`
                        : "Enquire"}
                    </span>
                  </span>
                  <span className="grid size-12 shrink-0 place-items-center rounded-full border border-cream/30 transition-colors duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-forest-ink">
                    <ArrowUpRight className="size-5" strokeWidth={1.4} aria-hidden />
                  </span>
                </span>
              </Link>
            </motion.li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
