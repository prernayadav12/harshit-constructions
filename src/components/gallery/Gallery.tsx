"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Expand, MapPin, X } from "lucide-react";
import { DemoBadge } from "@/components/ui/Misc";
import { EASE } from "@/components/motion/Motion";
import { galleryCategories, galleryItems, type GalleryCategory, type GalleryItem } from "@/data/gallery";
import { cn } from "@/lib/cn";

const shapeClass: Record<GalleryItem["shape"], string> = {
  tall: "aspect-[3/4.2]",
  square: "aspect-square",
  wide: "aspect-[4/3]",
};

/**
 * Masonry gallery with category filters, hover zoom and a lightbox that
 * supports keyboard navigation and before/after comparisons.
 */
export function Gallery({
  limit,
  showFilters = true,
  tone = "light",
  only,
}: {
  limit?: number;
  showFilters?: boolean;
  tone?: "light" | "dark";
  /** Restrict the gallery to these categories. */
  only?: readonly GalleryCategory[];
}) {
  const [filter, setFilter] = useState<GalleryCategory | "All">("All");
  const [index, setIndex] = useState<number | null>(null);
  const pool = only ? galleryItems.filter((g) => only.includes(g.category)) : galleryItems;
  const filterOptions = only ?? galleryCategories;
  const items = pool.filter((g) => filter === "All" || g.category === filter).slice(0, limit);
  const dark = tone === "dark";

  return (
    <div>
      {showFilters && (
        <div className="-mx-5 overflow-x-auto px-5 scrollbar-none sm:mx-0 sm:px-0">
          <div role="group" aria-label="Filter gallery" className="flex w-max gap-2 sm:w-auto sm:flex-wrap">
            {(["All", ...filterOptions] as const).map((c) => {
              const on = filter === c;
              return (
                <button
                  key={c}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setFilter(c)}
                  className={cn(
                    "relative min-h-11 whitespace-nowrap border px-4 text-[0.7rem] font-semibold uppercase tracking-[0.16em] transition-colors duration-300",
                    on
                      ? dark
                        ? "border-gold text-forest-ink"
                        : "border-forest text-cream"
                      : dark
                        ? "border-cream/25 text-cream/80 hover:border-gold-soft"
                        : "border-heritage/20 text-heritage hover:border-forest/60",
                  )}
                >
                  {on && <motion.span layoutId={`gallery-chip-${tone}`} className={cn("absolute inset-0", dark ? "bg-gold" : "bg-forest")} transition={{ duration: 0.45, ease: EASE }} />}
                  <span className="relative">{c}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <motion.ul layout className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3 [&>li]:mb-5">
        <AnimatePresence mode="popLayout" initial={false}>
          {items.map((g, i) => (
            <motion.li
              key={g.id}
              layout
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
              transition={{ duration: 0.7, delay: (i % 6) * 0.05, ease: EASE }}
              className="break-inside-avoid"
            >
              <button
                type="button"
                onClick={() => setIndex(i)}
                className={cn("group relative block w-full overflow-hidden text-left", shapeClass[g.shape])}
                aria-label={`View ${g.title}`}
              >
                <Image
                  src={g.image.src}
                  alt={g.image.alt}
                  fill
                  sizes="(min-width:1024px) 31vw, (min-width:640px) 48vw, 100vw"
                  className="object-cover transition-transform duration-[1.6s] ease-[var(--ease-royal)] group-hover:scale-[1.08]"
                />
                <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-forest-ink/90 via-forest-ink/10 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="absolute left-3 top-3 flex gap-2">
                  {g.image.demo && <DemoBadge />}
                  {g.before && <span className="bg-gold px-2 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-forest-ink">Before / After</span>}
                </span>
                <span className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-cream/90 text-forest opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <Expand className="size-4" strokeWidth={1.5} aria-hidden />
                </span>
                <span className="absolute inset-x-0 bottom-0 p-5 text-cream">
                  <span className="eyebrow text-gold-soft">{g.category}</span>
                  <span className="mt-1.5 block font-serif text-2xl leading-tight">{g.title}</span>
                  <span className="mt-1 flex items-center gap-1 text-xs text-cream/70">
                    <MapPin className="size-3" aria-hidden /> {g.location}
                  </span>
                </span>
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <Lightbox items={items} index={index} onClose={() => setIndex(null)} onIndex={setIndex} />
    </div>
  );
}

function Lightbox({ items, index, onClose, onIndex }: { items: GalleryItem[]; index: number | null; onClose: () => void; onIndex: (i: number) => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const open = index !== null;
  const item = index !== null ? items[index] : null;

  const go = useCallback(
    (d: 1 | -1) => {
      if (index === null) return;
      onIndex((index + d + items.length) % items.length);
    },
    [index, items.length, onIndex],
  );

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement) return;
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, go]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      aria-label={item?.title ?? "Gallery"}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-forest-ink/[0.97] p-0 text-cream backdrop:bg-transparent"
    >
      {item && (
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-4 px-5 py-4 sm:px-8">
            <p className="text-xs uppercase tracking-[0.2em] text-cream/60">
              {index! + 1} / {items.length}
            </p>
            <button type="button" onClick={onClose} aria-label="Close gallery" className="grid size-11 place-items-center border border-cream/25 hover:bg-gold hover:text-forest-ink">
              <X className="size-5" strokeWidth={1.5} />
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20">
            <AnimatePresence mode="wait">
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: EASE }}
                className="relative h-full max-h-[70vh] w-full max-w-5xl"
              >
                {item.before ? (
                  <BeforeAfter before={item.before.src} after={item.image.src} alt={item.image.alt} />
                ) : (
                  <Image src={item.image.src} alt={item.image.alt} fill sizes="90vw" className="object-contain" />
                )}
              </motion.div>
            </AnimatePresence>
            <button type="button" onClick={() => go(-1)} aria-label="Previous image" className="absolute left-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center border border-cream/25 bg-forest-ink/60 hover:bg-gold hover:text-forest-ink sm:left-6">
              <ArrowLeft className="size-5" strokeWidth={1.5} />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next image" className="absolute right-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center border border-cream/25 bg-forest-ink/60 hover:bg-gold hover:text-forest-ink sm:right-6">
              <ArrowRight className="size-5" strokeWidth={1.5} />
            </button>
          </div>

          <div className="mx-auto w-full max-w-5xl px-5 pb-8 pt-6 sm:px-8">
            <p className="eyebrow text-gold-soft">
              {item.category} · {item.location}
            </p>
            <h2 className="mt-2 font-serif text-3xl">{item.title}</h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-cream/70">{item.description}</p>
            {item.image.demo && <p className="mt-3 text-xs text-sand/70">Demonstration photograph — not a Harshit Constructions project.</p>}
          </div>
        </div>
      )}
    </dialog>
  );
}

/** Drag / keyboard slider comparing two images. */
export function BeforeAfter({ before, after, alt }: { before: string; after: string; alt: string }) {
  const [pos, setPos] = useState(50);
  return (
    <div className="relative h-full w-full select-none overflow-hidden">
      <Image src={after} alt={`After: ${alt}`} fill sizes="90vw" className="object-cover" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Image src={before} alt="Before: construction stage" fill sizes="90vw" className="object-cover" />
      </div>
      <span className="absolute left-3 top-3 bg-forest-ink/80 px-2 py-1 text-[0.65rem] uppercase tracking-[0.2em]">Before</span>
      <span className="absolute right-3 top-3 bg-forest-ink/80 px-2 py-1 text-[0.65rem] uppercase tracking-[0.2em]">After</span>
      <div aria-hidden className="pointer-events-none absolute inset-y-0 w-px bg-gold" style={{ left: `${pos}%` }}>
        <span className="absolute left-1/2 top-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-gold bg-forest-ink text-gold">
          <span className="flex gap-1">
            <ArrowLeft className="size-3.5" />
            <ArrowRight className="size-3.5" />
          </span>
        </span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label="Compare before and after"
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
