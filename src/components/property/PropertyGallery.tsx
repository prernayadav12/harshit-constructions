"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { DemoBadge } from "@/components/ui/Misc";
import { EASE } from "@/components/motion/Motion";
import type { SiteImage } from "@/data/images";
import { cn } from "@/lib/cn";

export function PropertyGallery({ images, title }: { images: SiteImage[]; title: string }) {
  const [i, setI] = useState(0);
  const go = (d: number) => setI((v) => (v + d + images.length) % images.length);
  const current = images[i];

  return (
    <div>
      <div className="relative aspect-[16/10] overflow-hidden bg-forest-ink">
        <AnimatePresence initial={false}>
          <motion.div key={current.src} className="absolute inset-0" initial={{ opacity: 0, scale: 1.06 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.9, ease: EASE }}>
            <Image src={current.src} alt={current.alt} fill loading={i === 0 ? "eager" : "lazy"} fetchPriority={i === 0 ? "high" : "auto"} sizes="(min-width:1024px) 60vw, 100vw" className="object-cover" />
          </motion.div>
        </AnimatePresence>
        {current.demo && <DemoBadge className="absolute left-4 top-4">Demonstration photograph</DemoBadge>}
        {images.length > 1 && (
          <>
            <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className="absolute left-3 top-1/2 grid size-12 -translate-y-1/2 place-items-center bg-cream/90 text-forest transition-colors hover:bg-gold">
              <ArrowLeft className="size-5" strokeWidth={1.5} />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next photo" className="absolute right-3 top-1/2 grid size-12 -translate-y-1/2 place-items-center bg-cream/90 text-forest transition-colors hover:bg-gold">
              <ArrowRight className="size-5" strokeWidth={1.5} />
            </button>
            <p className="absolute bottom-4 right-4 bg-forest-ink/75 px-3 py-1 text-xs tracking-[0.15em] text-cream" aria-live="polite">
              {i + 1} / {images.length}
            </p>
          </>
        )}
      </div>
      {images.length > 1 && (
        <ul className="mt-3 grid grid-cols-4 gap-3 sm:grid-cols-5" aria-label={`${title} photos`}>
          {images.map((img, k) => (
            <li key={img.src}>
              <button
                type="button"
                onClick={() => setI(k)}
                aria-label={`Show photo ${k + 1}`}
                aria-current={k === i ? "true" : undefined}
                className={cn("relative block aspect-[4/3] w-full overflow-hidden ring-offset-2 ring-offset-ivory transition", k === i ? "ring-2 ring-gold" : "opacity-70 hover:opacity-100")}
              >
                <Image src={img.src} alt="" fill sizes="160px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
