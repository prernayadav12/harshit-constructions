"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, MapPin, Ruler } from "lucide-react";
import { Dialog } from "@/components/ui/Dialog";
import { DemoBadge } from "@/components/ui/Misc";
import { PropertyEnquiryForm } from "@/components/forms/Forms";
import { categoryById } from "@/data/categories";
import { availabilityLabels, propertyHref, type Availability, type Property } from "@/data/properties";
import { formatArea, formatPrice } from "@/lib/format";
import { cn } from "@/lib/cn";

const availabilityTone: Record<Availability, string> = {
  available: "bg-forest text-cream",
  "under-offer": "bg-terracotta text-cream",
  "coming-soon": "bg-gold text-forest-ink",
  sold: "bg-charcoal text-sand",
};

export function AvailabilityTag({ value, className }: { value: Availability; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 px-2.5 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.16em]", availabilityTone[value], className)}>
      {availabilityLabels[value]}
    </span>
  );
}

export function PropertyCard({ property, priority = false, className }: { property: Property; priority?: boolean; className?: string }) {
  const [open, setOpen] = useState(false);
  const p = property;
  const href = propertyHref(p);
  const cat = categoryById[p.category];
  const sold = p.availability === "sold";

  return (
    <article className={cn("group relative flex h-full flex-col bg-cream shadow-[0_1px_0_rgba(73,51,39,0.08)] transition-shadow duration-700 hover:shadow-[0_30px_60px_-35px_rgba(23,61,50,0.55)]", className)}>
      {/* Image with arch-top frame */}
      <Link href={href} className="relative block aspect-[4/3.1] overflow-hidden" tabIndex={-1} aria-hidden>
        <Image
          src={p.images[0].src}
          alt=""
          fill
          loading={priority ? "eager" : "lazy"}
          sizes="(min-width:1280px) 30vw, (min-width:768px) 45vw, 100vw"
          className={cn("object-cover transition-transform duration-[1.6s] ease-[var(--ease-royal)] group-hover:scale-[1.07]", sold && "grayscale-[0.6]")}
        />
        <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-forest-ink/55 via-transparent to-transparent" />
        {/* arch outline that draws in on hover */}
        <svg aria-hidden viewBox="0 0 100 80" preserveAspectRatio="none" className="pointer-events-none absolute inset-3 h-[calc(100%-1.5rem)] w-[calc(100%-1.5rem)] text-gold-soft opacity-0 transition-opacity duration-700 group-hover:opacity-100">
          <path d="M1 79V30C1 15 25 5 50 1c25 4 49 14 49 29v49" fill="none" stroke="currentColor" strokeWidth="0.35" vectorEffect="non-scaling-stroke" />
        </svg>
        <span className="absolute left-4 top-4 flex flex-wrap gap-2">
          <AvailabilityTag value={p.availability} />
          {p.isDemo && <DemoBadge>Demo listing</DemoBadge>}
        </span>
        <span className="absolute bottom-4 left-4 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-cream/90">{cat.label}</span>
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-serif text-[1.55rem] leading-tight text-forest">
            <Link href={href} className="after:absolute after:inset-0 after:z-0 focus-visible:outline-none">
              {p.title}
            </Link>
          </h3>
          <ArrowUpRight aria-hidden className="mt-1 size-5 shrink-0 text-gold-deep transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.4} />
        </div>
        <p className="mt-2 flex items-center gap-1.5 text-sm text-ink-soft">
          <MapPin aria-hidden className="size-3.5 text-gold-deep" strokeWidth={1.6} />
          {p.location.locality}, {p.location.city}
        </p>

        <dl className="mt-5 grid grid-cols-2 gap-px border-y border-sand bg-sand text-sm">
          <div className="bg-cream py-3 pr-3">
            <dt className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-heritage/70">{p.area.label}</dt>
            <dd className="mt-1 flex items-center gap-1.5 font-medium text-charcoal">
              <Ruler aria-hidden className="size-3.5 text-gold-deep" strokeWidth={1.6} />
              {formatArea(p.area.value, p.area.unit)}
            </dd>
          </div>
          <div className="bg-cream py-3 pl-4">
            <dt className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-heritage/70">Price</dt>
            <dd className={cn("mt-1 font-serif text-lg leading-tight", p.price.type === "on-request" ? "italic text-heritage" : "text-forest")}>{formatPrice(p)}</dd>
          </div>
        </dl>

        <div className="relative z-10 mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-3 pt-5">
          <span className="whitespace-nowrap text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-ink-soft">ID · {p.id}</span>
          <div className="flex items-center gap-4 whitespace-nowrap">
            <Link href={href} className="link-underline text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-forest">
              View Details
            </Link>
            {!sold && (
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="border border-gold/60 px-3 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-gold-deep transition-colors duration-300 hover:border-forest hover:bg-forest hover:text-cream"
              >
                Enquire Now
              </button>
            )}
          </div>
        </div>
      </div>

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        eyebrow={`Enquiry · ${p.id}`}
        title={p.title}
        description={
          <>
            {p.location.locality}, {p.location.city} · {formatPrice(p)}
            {p.isDemo && <span className="ml-2 text-terracotta-deep">(demonstration listing)</span>}
          </>
        }
      >
        <PropertyEnquiryForm propertyId={p.id} propertyTitle={p.title} />
      </Dialog>
    </article>
  );
}
