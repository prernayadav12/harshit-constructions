"use client";

import { AnimatePresence, motion } from "motion/react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState, useTransition } from "react";
import Link from "next/link";
import { ChevronDown, Search, SlidersHorizontal, X } from "lucide-react";
import { PropertyCard } from "./PropertyCard";
import { EASE } from "@/components/motion/Motion";
import { categories, categoryById } from "@/data/categories";
import { availabilityLabels, districts, getAllProperties, type Availability } from "@/data/properties";
import { activeFilterCount, applyFilters, areaRanges, budgetRanges, emptyFilters, filtersFromParams, filtersToParams, sortOptions, type Filters } from "@/lib/filters";
import { cn } from "@/lib/cn";

const all = getAllProperties();

function FilterSelect({
  label,
  value,
  onChange,
  options,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
  placeholder: string;
}) {
  const id = `filter-${label.toLowerCase().replace(/\W+/g, "-")}`;
  return (
    <div>
      <label htmlFor={id} className="text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-heritage/80">
        {label}
      </label>
      <div className="relative mt-2">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={cn(
            "min-h-12 w-full cursor-pointer appearance-none border bg-cream px-4 pr-10 text-[0.95rem] outline-none transition-colors focus:border-gold",
            value ? "border-forest/60 text-forest" : "border-heritage/20 text-charcoal",
          )}
        >
          <option value="">{placeholder}</option>
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <ChevronDown aria-hidden className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-heritage/60" strokeWidth={1.6} />
      </div>
    </div>
  );
}

function FilterPanel({ filters, set }: { filters: Filters; set: (patch: Partial<Filters>) => void }) {
  return (
    <div className="space-y-6">
      <FilterSelect
        label="Property type"
        value={filters.category}
        onChange={(v) => set({ category: v as Filters["category"] })}
        placeholder="All types"
        options={categories.map((c) => ({ value: c.id, label: c.title }))}
      />
      <FilterSelect label="Location (district)" value={filters.district} onChange={(v) => set({ district: v })} placeholder="All locations" options={districts.map((d) => ({ value: d, label: d }))} />
      <FilterSelect label="Budget" value={filters.budget} onChange={(v) => set({ budget: v })} placeholder="Any budget" options={budgetRanges.map((r) => ({ value: r.id, label: r.label }))} />
      <FilterSelect label="Land / built-up area" value={filters.area} onChange={(v) => set({ area: v })} placeholder="Any size" options={areaRanges.map((r) => ({ value: r.id, label: r.label }))} />
      <fieldset>
        <legend className="text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-heritage/80">Availability</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {(["", ...Object.keys(availabilityLabels)] as ("" | Availability)[]).map((a) => {
            const on = filters.availability === a;
            return (
              <button
                key={a || "any"}
                type="button"
                aria-pressed={on}
                onClick={() => set({ availability: a })}
                className={cn(
                  "min-h-10 border px-3 text-xs font-semibold uppercase tracking-[0.12em] transition-colors",
                  on ? "border-forest bg-forest text-cream" : "border-heritage/20 text-heritage hover:border-forest/50",
                )}
              >
                {a ? availabilityLabels[a] : "Any"}
              </button>
            );
          })}
        </div>
      </fieldset>
    </div>
  );
}

/**
 * Full property listing with filters, search and sorting. State lives in the
 * URL (?category=…&budget=…) so filtered views can be shared and bookmarked.
 */
export function PropertyExplorer() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [pending, startTransition] = useTransition();
  const filters = useMemo(() => filtersFromParams(new URLSearchParams(params.toString())), [params]);
  const [q, setQ] = useState(filters.q);
  const [drawer, setDrawer] = useState(false);

  const set = (patch: Partial<Filters>) => {
    const next = { ...filters, ...patch };
    startTransition(() => router.replace(`${pathname}${filtersToParams(next)}`, { scroll: false }));
  };

  // Debounce the search box into the URL
  useEffect(() => {
    if (q === filters.q) return;
    const t = setTimeout(() => set({ q }), 300);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);

  // Close the mobile drawer when navigating elsewhere
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setDrawer(false);
  }
  // Mobile drawer behaves as a modal dialog: scroll lock, initial focus,
  // Escape to close, Tab kept inside, focus returned to the trigger.
  const drawerRef = useRef<HTMLDivElement>(null);
  const drawerTrigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!drawer) return;
    const trigger = drawerTrigger.current;
    document.documentElement.style.overflow = "hidden";
    drawerRef.current?.querySelector<HTMLElement>("button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return setDrawer(false);
      if (e.key !== "Tab" || !drawerRef.current) return;
      const items = [...drawerRef.current.querySelectorAll<HTMLElement>("button, select, input, a[href]")].filter((el) => !el.hasAttribute("disabled"));
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      trigger?.focus({ preventScroll: true });
    };
  }, [drawer]);

  const results = useMemo(() => applyFilters(all, filters), [filters]);
  const count = activeFilterCount(filters);

  const chips: { key: keyof Filters; label: string }[] = [];
  if (filters.category) chips.push({ key: "category", label: categoryById[filters.category].title });
  if (filters.district) chips.push({ key: "district", label: filters.district });
  if (filters.budget) chips.push({ key: "budget", label: budgetRanges.find((r) => r.id === filters.budget)!.label });
  if (filters.area) chips.push({ key: "area", label: areaRanges.find((r) => r.id === filters.area)!.label });
  if (filters.availability) chips.push({ key: "availability", label: availabilityLabels[filters.availability] });
  if (filters.q) chips.push({ key: "q", label: `“${filters.q}”` });

  const clearAll = () => {
    setQ("");
    set({ ...emptyFilters, sort: filters.sort });
  };

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      {/* Desktop sidebar */}
      <aside className="hidden lg:col-span-3 lg:block" aria-label="Filters">
        <div className="sticky top-28 border border-heritage/15 bg-cream p-6">
          <div className="mb-6 flex items-center justify-between border-b border-sand pb-4">
            <h2 className="font-serif text-2xl text-forest">Refine</h2>
            {count > 0 && (
              <button type="button" onClick={clearAll} className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-deep hover:text-forest">
                Clear all
              </button>
            )}
          </div>
          <FilterPanel filters={filters} set={set} />
        </div>
      </aside>

      <div className="lg:col-span-9">
        {/* Search + sort bar (sticky on mobile) */}
        <div className="sticky top-[4.25rem] z-20 -mx-5 border-b border-heritage/10 bg-ivory/95 px-5 py-3 backdrop-blur-md sm:-mx-8 sm:px-8 lg:static lg:mx-0 lg:border-0 lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <label className="relative flex-1">
              <span className="sr-only">Search properties</span>
              <Search aria-hidden className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-heritage/60" strokeWidth={1.6} />
              <input
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search by locality, road or property ID"
                className="min-h-12 w-full border border-heritage/20 bg-cream pl-11 pr-4 text-[0.95rem] outline-none transition-colors placeholder:text-ink-soft/60 focus:border-gold"
              />
            </label>
            <div className="flex gap-3">
              <button
                ref={drawerTrigger}
                type="button"
                onClick={() => setDrawer(true)}
                className="flex min-h-12 flex-1 items-center justify-center gap-2 border border-forest bg-forest px-4 text-xs font-semibold uppercase tracking-[0.16em] text-cream lg:hidden"
                aria-haspopup="dialog"
              >
                <SlidersHorizontal className="size-4" strokeWidth={1.6} aria-hidden /> Filters{count > 0 && ` (${count})`}
              </button>
              <label className="relative flex-1 sm:w-56 sm:flex-none">
                <span className="sr-only">Sort by</span>
                <select
                  value={filters.sort}
                  onChange={(e) => set({ sort: e.target.value as Filters["sort"] })}
                  className="min-h-12 w-full cursor-pointer appearance-none border border-heritage/20 bg-cream px-4 pr-10 text-[0.9rem] outline-none focus:border-gold"
                >
                  {sortOptions.map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.label}
                    </option>
                  ))}
                </select>
                <ChevronDown aria-hidden className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-heritage/60" strokeWidth={1.6} />
              </label>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2" aria-live="polite">
          <p className={cn("mr-3 text-sm text-ink-soft transition-opacity", pending && "opacity-50")}>
            <strong className="font-semibold text-forest">{results.length}</strong> {results.length === 1 ? "property" : "properties"}
            {count > 0 ? (results.length === 1 ? " matches your filters" : " match your filters") : " listed"}
          </p>
          <AnimatePresence initial={false}>
            {chips.map((c) => (
              <motion.button
                key={c.key}
                type="button"
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                onClick={() => {
                  if (c.key === "q") setQ("");
                  set({ [c.key]: "" } as Partial<Filters>);
                }}
                className="inline-flex min-h-9 items-center gap-2 border border-gold/50 bg-cream px-3 text-xs text-heritage hover:border-forest hover:text-forest"
                aria-label={`Remove filter ${c.label}`}
              >
                {c.label} <X className="size-3" aria-hidden />
              </motion.button>
            ))}
          </AnimatePresence>
        </div>

        <motion.ul layout className={cn("mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3 transition-opacity duration-300", pending && "opacity-60")}>
          <AnimatePresence mode="popLayout" initial={false}>
            {results.map((p, i) => (
              <motion.li
                key={p.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
                transition={{ duration: 0.6, delay: Math.min(i, 8) * 0.04, ease: EASE }}
              >
                <PropertyCard property={p} priority={i < 2} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        {results.length === 0 && (
          <div className="mt-8 border border-dashed border-heritage/30 bg-cream p-10 text-center">
            <p className="font-serif text-3xl text-forest">No properties match these filters.</p>
            <p className="mx-auto mt-3 max-w-md text-ink-soft">Try widening your search — or tell us what you need and we will look for you, including properties not listed online.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button type="button" onClick={clearAll} className="min-h-12 border border-forest px-6 text-xs font-semibold uppercase tracking-[0.16em] text-forest hover:bg-forest hover:text-cream">
                Clear filters
              </button>
              <Link href="/contact#enquiry" className="flex min-h-12 items-center bg-forest px-6 text-xs font-semibold uppercase tracking-[0.16em] text-cream hover:bg-forest-deep">
                Send a requirement
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* Mobile filter drawer */}
      <AnimatePresence>
        {drawer && (
          <>
            <motion.div key="scrim" className="fixed inset-0 z-[60] bg-forest-ink/60 lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDrawer(false)} />
            <motion.div
              key="drawer"
              ref={drawerRef}
              role="dialog"
              aria-modal="true"
              aria-label="Filter properties"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ duration: 0.5, ease: EASE }}
              className="fixed inset-x-0 bottom-0 z-[61] flex max-h-[88dvh] flex-col bg-ivory lg:hidden"
            >
              <div className="flex items-center justify-between border-b border-sand px-5 py-4">
                <h2 className="font-serif text-2xl text-forest">Filters</h2>
                <button type="button" onClick={() => setDrawer(false)} aria-label="Close filters" className="grid size-11 place-items-center border border-heritage/20">
                  <X className="size-5" strokeWidth={1.5} />
                </button>
              </div>
              <div className="overflow-y-auto px-5 py-6">
                <FilterPanel filters={filters} set={set} />
              </div>
              <div className="grid grid-cols-2 gap-3 border-t border-sand p-4">
                <button type="button" onClick={clearAll} className="min-h-12 border border-forest/30 text-xs font-semibold uppercase tracking-[0.16em] text-forest">
                  Clear
                </button>
                <button type="button" onClick={() => setDrawer(false)} className="min-h-12 bg-forest text-xs font-semibold uppercase tracking-[0.16em] text-cream">
                  Show {results.length}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

export function PropertyExplorerFallback() {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3" aria-busy="true" aria-label="Loading properties">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="animate-pulse bg-cream">
          <div className="aspect-[4/3.1] bg-sand/60" />
          <div className="space-y-3 p-6">
            <div className="h-6 w-3/4 bg-sand/70" />
            <div className="h-4 w-1/2 bg-sand/50" />
            <div className="h-12 bg-sand/40" />
          </div>
        </div>
      ))}
    </div>
  );
}
