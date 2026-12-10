"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { ArrowRight, MapPin } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Container } from "@/components/ui/Misc";
import { EASE, Reveal } from "@/components/motion/Motion";
import { coverageAreas, lucknowCorridors, type CoverageArea } from "@/data/locations";
import { getAllProperties } from "@/data/properties";
import { cn } from "@/lib/cn";

/* ── Illustrative projection of Uttar Pradesh (not to scale) ─────────────── */
const W = 760;
const H = 730;
const px = (lng: number) => (lng - 76.9) * 95;
const py = (lat: number) => (30.6 - lat) * 106;
const toPath = (pts: [number, number][], close = false) =>
  pts.map(([lng, lat], i) => `${i ? "L" : "M"}${px(lng).toFixed(1)} ${py(lat).toFixed(1)}`).join(" ") + (close ? "Z" : "");

/** Simplified state outline as [lng, lat] pairs. */
const outline: [number, number][] = [
  [77.55, 30.4], [77.85, 30.25], [78.2, 29.95], [78.5, 29.75], [78.9, 29.45], [79.2, 29.1], [79.6, 28.95], [80.05, 28.85],
  [80.4, 28.65], [80.95, 28.45], [81.3, 28.15], [81.7, 27.95], [82.1, 27.7], [82.7, 27.45], [83.35, 27.35], [83.95, 27.45],
  [84.4, 27.0], [84.2, 26.6], [84.55, 26.1], [84.65, 25.7], [84.0, 25.45], [83.55, 25.2], [83.35, 24.75], [83.5, 24.3],
  [83.25, 23.9], [82.75, 24.0], [82.3, 24.45], [81.75, 24.95], [81.2, 25.05], [80.65, 25.05], [80.3, 25.35], [79.85, 25.15],
  [79.45, 25.05], [79.1, 24.75], [78.95, 24.3], [78.75, 24.1], [78.3, 24.3], [78.25, 24.85], [78.45, 25.3], [78.9, 25.55],
  [79.0, 25.95], [78.8, 26.3], [79.05, 26.6], [78.4, 26.8], [77.8, 26.9], [77.45, 27.05], [77.3, 27.5], [77.45, 27.85],
  [77.5, 28.4], [77.3, 28.55], [77.2, 28.9], [77.15, 29.4], [77.1, 29.9], [77.3, 30.2],
];

const rivers: { name: string; pts: [number, number][]; label: [number, number] }[] = [
  {
    name: "Ganga",
    pts: [[78.15, 29.95], [78.3, 29.0], [78.6, 28.2], [79.4, 27.4], [80.0, 27.0], [80.35, 26.5], [81.0, 25.9], [81.85, 25.42], [82.6, 25.2], [83.0, 25.3], [83.6, 25.5], [84.6, 25.7]],
    label: [79.05, 27.7],
  },
  {
    name: "Gomti",
    pts: [[80.1, 28.5], [80.5, 27.6], [80.9, 26.9], [81.4, 26.6], [82.1, 26.2], [82.7, 25.6], [83.2, 25.5]],
    label: [80.25, 27.95],
  },
  {
    name: "Yamuna",
    pts: [[77.6, 30.3], [77.2, 29.3], [77.3, 28.5], [77.7, 27.5], [78.0, 27.2], [78.9, 26.75], [79.6, 26.1], [80.6, 25.6], [81.85, 25.42]],
    label: [79.75, 25.95],
  },
];

const kindLabel: Record<CoverageArea["kind"], string> = {
  home: "Home city",
  nearby: "Nearby districts",
  region: "Across Uttar Pradesh",
};

export function Roots() {
  const home = coverageAreas.find((a) => a.kind === "home") ?? coverageAreas[0];
  const [active, setActive] = useState<string>(home.id);
  const current = coverageAreas.find((a) => a.id === active) ?? home;

  const counts = useMemo(() => {
    const live = getAllProperties().filter((p) => p.availability !== "sold");
    return Object.fromEntries(coverageAreas.map((a) => [a.id, live.filter((p) => p.location.district === a.district).length]));
  }, []);

  return (
    <section aria-label="Our roots and coverage" className="relative overflow-hidden bg-ivory py-24 sm:py-32">
      {/* Urdu calligraphic watermark: Lucknow */}
      <p aria-hidden lang="ur" className="pointer-events-none absolute -left-10 top-10 select-none font-urdu text-[14rem] leading-none text-heritage/[0.045] sm:text-[20rem]">
        لکھنؤ
      </p>
      <Container className="relative grid gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow="Our Roots"
            title={["Rooted in Lucknow.", <span key="c" className="italic text-heritage">Connected Across</span>, <span key="u" className="italic text-heritage">Uttar Pradesh.</span>]}
          />
          <Reveal delay={0.1}>
            <p className="mt-8 text-lg leading-relaxed text-ink-soft">
              From established neighbourhoods to emerging growth corridors, our understanding of the land extends throughout the region.
            </p>
            <p className="mt-6 border-l-2 border-gold pl-5 font-serif text-2xl italic leading-snug text-forest">
              Local understanding makes every property decision stronger.
            </p>
          </Reveal>

          <Reveal delay={0.2} className="mt-10">
            <p className="eyebrow text-gold-deep">Around Lucknow</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {lucknowCorridors.map((c) => (
                <li key={c} className="border border-heritage/20 bg-cream px-3 py-1.5 text-sm text-heritage">
                  {c}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <div className="relative mx-auto max-w-[44rem]">
            <MapSvg activeId={active} />
            {/* Accessible marker buttons positioned over the SVG */}
            {coverageAreas.map((a, i) => {
              const isActive = a.id === active;
              const left = (px(a.lng) / W) * 100;
              const top = (py(a.lat) / H) * 100;
              return (
                <motion.button
                  key={a.id}
                  type="button"
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6 + i * 0.07, type: "spring", stiffness: 300, damping: 18 }}
                  onMouseEnter={() => setActive(a.id)}
                  onFocus={() => setActive(a.id)}
                  onClick={() => setActive(a.id)}
                  aria-pressed={isActive}
                  aria-label={`${a.name}: ${kindLabel[a.kind]}`}
                  style={{ left: `${left}%`, top: `${top}%` }}
                  className="group absolute z-10 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center"
                >
                  {a.kind === "home" && <span aria-hidden className="absolute size-5 animate-pulse-ring rounded-full border border-gold" />}
                  <span
                    aria-hidden
                    className={cn(
                      "relative block rotate-45 border transition-all duration-300",
                      a.kind === "home" ? "size-4 border-gold bg-gold" : a.kind === "nearby" ? "size-3 border-gold bg-forest" : "size-2.5 border-gold/80 bg-ivory",
                      isActive && "scale-150 bg-terracotta border-terracotta",
                    )}
                  />
                  <span
                    className={cn(
                      "pointer-events-none absolute left-1/2 top-full -translate-x-1/2 whitespace-nowrap font-serif text-[0.95rem] transition-opacity duration-300 sm:text-base",
                      a.kind === "region" && !isActive ? "opacity-0 group-hover:opacity-100 sm:opacity-70" : "opacity-100",
                      isActive ? "font-semibold text-terracotta-deep" : "text-forest",
                    )}
                  >
                    {a.name}
                  </span>
                </motion.button>
              );
            })}
          </div>

          {/* Detail panel */}
          <div className="relative mt-8 min-h-[9.5rem] border border-gold/40 bg-cream p-6 sm:p-7" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.div key={current.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.35, ease: EASE }}>
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h3 className="flex items-center gap-2 font-serif text-3xl text-forest">
                    <MapPin className="size-5 text-gold-deep" strokeWidth={1.5} aria-hidden />
                    {current.name}
                  </h3>
                  <span className="eyebrow text-gold-deep">{kindLabel[current.kind]}</span>
                </div>
                <p className="mt-2 text-ink-soft">{current.note}</p>
                <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
                  {counts[current.id] > 0 ? (
                    <Link href={`/properties?district=${encodeURIComponent(current.district)}`} className="link-underline inline-flex items-center gap-2 font-semibold text-forest">
                      View {counts[current.id]} listing{counts[current.id] > 1 ? "s" : ""} in {current.district} <ArrowRight className="size-3.5" aria-hidden />
                    </Link>
                  ) : (
                    <Link href="/contact#enquiry" className="link-underline inline-flex items-center gap-2 font-semibold text-forest">
                      Ask about {current.name} <ArrowRight className="size-3.5" aria-hidden />
                    </Link>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-xs text-ink-soft" aria-label="Map legend">
            <li className="flex items-center gap-2"><span aria-hidden className="size-3 rotate-45 border border-gold bg-gold" /> Home city</li>
            <li className="flex items-center gap-2"><span aria-hidden className="size-2.5 rotate-45 border border-gold bg-forest" /> Nearby districts</li>
            <li className="flex items-center gap-2"><span aria-hidden className="size-2 rotate-45 border border-gold/80 bg-ivory" /> Assistance on request</li>
            <li className="ml-auto italic">Illustrative map, not to scale</li>
          </ul>
        </div>
      </Container>
    </section>
  );
}

function MapSvg({ activeId }: { activeId: string }) {
  const home = coverageAreas.find((a) => a.kind === "home") ?? coverageAreas[0];
  const hx = px(home.lng);
  const hy = py(home.lat);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" role="img" aria-label="Illustrative map of Uttar Pradesh showing Lucknow and the districts we cover">
      <defs>
        <pattern id="map-jaali" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M0 11h22M11 0v22" stroke="#B39459" strokeWidth="0.6" opacity="0.28" />
          <circle cx="11" cy="11" r="2.2" fill="none" stroke="#B39459" strokeWidth="0.5" opacity="0.35" />
        </pattern>
        <radialGradient id="map-glow" cx={hx / W} cy={hy / H} r="0.45">
          <stop offset="0" stopColor="#B39459" stopOpacity="0.32" />
          <stop offset="1" stopColor="#B39459" stopOpacity="0" />
        </radialGradient>
        <clipPath id="map-clip">
          <path d={toPath(outline, true)} />
        </clipPath>
      </defs>

      {/* Offset shadow outline */}
      <path d={toPath(outline, true)} transform="translate(8 10)" fill="#D7C3A1" opacity="0.45" />
      <motion.path
        d={toPath(outline, true)}
        fill="#173D32"
        stroke="#B39459"
        strokeWidth="1.6"
        strokeLinejoin="round"
        initial={{ pathLength: 0, fillOpacity: 0 }}
        whileInView={{ pathLength: 1, fillOpacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ pathLength: { duration: 2.2, ease: [0.65, 0, 0.35, 1] }, fillOpacity: { duration: 1, delay: 1 } }}
      />
      <g clipPath="url(#map-clip)">
        <rect width={W} height={H} fill="url(#map-jaali)" />
        <rect width={W} height={H} fill="url(#map-glow)" />
      </g>

      {/* Rivers */}
      {rivers.map((r, i) => (
        <g key={r.name}>
          <motion.path
            d={toPath(r.pts)}
            fill="none"
            stroke="#7FA6A0"
            strokeOpacity="0.55"
            strokeWidth="1.3"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2, delay: 1 + i * 0.2 }}
          />
          <text x={px(r.label[0])} y={py(r.label[1])} fill="#A9C4BF" fillOpacity="0.75" fontSize="13" fontStyle="italic" style={{ fontFamily: "var(--font-serif)" }}>
            {r.name}
          </text>
        </g>
      ))}

      {/* Connections from Lucknow */}
      {coverageAreas
        .filter((a) => a.kind !== "home")
        .map((a, i) => {
          const x = px(a.lng);
          const y = py(a.lat);
          const mx = (hx + x) / 2;
          const my = (hy + y) / 2 - Math.hypot(x - hx, y - hy) * 0.18;
          const on = a.id === activeId;
          return (
            <motion.path
              key={a.id}
              d={`M${hx} ${hy} Q${mx} ${my} ${x} ${y}`}
              fill="none"
              stroke={on ? "#A96F55" : "#CDB27E"}
              strokeWidth={on ? 1.8 : 0.9}
              strokeDasharray={a.kind === "region" ? "3 5" : undefined}
              strokeOpacity={on ? 1 : a.kind === "nearby" ? 0.75 : 0.45}
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 1.4 + i * 0.08, ease: EASE }}
            />
          );
        })}

      {/* Compass rose */}
      <g transform={`translate(${W - 70} ${H - 80})`} stroke="#B39459" fill="none" strokeWidth="0.9">
        <circle r="26" opacity="0.6" />
        <path d="M0 -34 L5 0 L0 34 L-5 0Z" fill="#B39459" fillOpacity="0.25" />
        <path d="M-34 0 L0 4 L34 0 L0 -4Z" opacity="0.6" />
        <text y="-40" textAnchor="middle" fill="#7A5F30" stroke="none" fontSize="12" style={{ fontFamily: "var(--font-serif)" }}>
          N
        </text>
      </g>
    </svg>
  );
}
