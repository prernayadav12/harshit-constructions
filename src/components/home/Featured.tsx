"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Misc";
import { PropertyCard } from "@/components/property/PropertyCard";
import { EASE } from "@/components/motion/Motion";
import { categories, type CategoryId } from "@/data/categories";
import { getAllProperties, getFeaturedProperties } from "@/data/properties";
import { cn } from "@/lib/cn";

export function Featured() {
  const [active, setActive] = useState<CategoryId | "featured">("featured");

  const list = useMemo(() => {
    if (active === "featured") return getFeaturedProperties(6);
    return getAllProperties()
      .filter((p) => p.category === active)
      .sort((a, b) => b.listedOn.localeCompare(a.listedOn))
      .slice(0, 6);
  }, [active]);

  const tabs: { id: CategoryId | "featured"; label: string }[] = [{ id: "featured", label: "Featured" }, ...categories.map((c) => ({ id: c.id, label: c.title }))];

  return (
    <section aria-label="Featured properties" className="relative overflow-hidden bg-ivory py-24 sm:py-32">
      <div aria-hidden className="bg-jaali-dark pointer-events-none absolute inset-x-0 top-0 h-64 opacity-[0.045] [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <Container className="relative">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Featured Properties"
            title={["Exceptional Properties.", <span key="t" className="italic text-heritage">Thoughtfully Selected.</span>]}
          />
          <p className="max-w-sm text-sm leading-relaxed text-ink-soft lg:pb-3">
            The listings shown are <strong className="font-semibold text-heritage">demonstration examples</strong> that show how verified properties will be
            presented. Prices, sizes and availability are illustrative.
          </p>
        </div>

        {/* Category chips — horizontally scrollable on mobile */}
        <div className="-mx-5 mt-12 overflow-x-auto px-5 scrollbar-none sm:mx-0 sm:px-0">
          <div role="tablist" aria-label="Filter featured properties by type" className="flex w-max gap-2 sm:w-auto sm:flex-wrap">
            {tabs.map((t) => {
              const selected = active === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="featured-grid"
                  onClick={() => setActive(t.id)}
                  className={cn(
                    "relative min-h-11 whitespace-nowrap border px-4 text-[0.7rem] font-semibold uppercase tracking-[0.16em] transition-colors duration-300",
                    selected ? "border-forest text-cream" : "border-heritage/20 text-heritage hover:border-forest/60 hover:text-forest",
                  )}
                >
                  {selected && <motion.span layoutId="featured-chip" className="absolute inset-0 bg-forest" transition={{ duration: 0.5, ease: EASE }} />}
                  <span className="relative">{t.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.ul id="featured-grid" role="tabpanel" layout className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {list.map((p, i) => (
              <motion.li
                key={p.id}
                layout
                initial={{ opacity: 0, y: 30, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.25 } }}
                transition={{ duration: 0.7, delay: i * 0.06, ease: EASE }}
              >
                <PropertyCard property={p} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
        {list.length === 0 && (
          <p className="mt-10 border border-dashed border-heritage/30 p-10 text-center text-ink-soft">
            No listings in this category right now. <Link href="/contact#enquiry" className="text-forest underline underline-offset-4">Tell us what you need</Link> and we will look for you.
          </p>
        )}

        <div className="mt-14 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <ButtonLink href={active === "featured" ? "/properties" : `/properties?category=${active}`} variant="forest" arrow>
            View All Properties
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
