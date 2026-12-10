"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import { cn } from "@/lib/cn";

const draw = (delay = 0, duration = 1.6): Variants => ({
  hidden: { pathLength: 0, opacity: 0 },
  visible: { pathLength: 1, opacity: 1, transition: { pathLength: { delay, duration, ease: [0.65, 0, 0.35, 1] as const }, opacity: { delay, duration: 0.2 } } },
});

/** Gold divider: line · diamond · line. Draws itself when in view. */
export function GoldRule({ className, width = 160, tone = "gold" }: { className?: string; width?: number; tone?: "gold" | "soft" | "deep" }) {
  const color = tone === "soft" ? "var(--color-gold-soft)" : tone === "deep" ? "var(--color-gold-deep)" : "var(--color-gold)";
  const half = width / 2;
  return (
    <motion.svg
      viewBox={`0 0 ${width} 12`}
      width={width}
      height={12}
      className={cn("overflow-visible", className)}
      aria-hidden
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
    >
      <motion.path d={`M${half - 10} 6H0`} stroke={color} strokeWidth="1" variants={draw(0.1, 0.9)} />
      <motion.path d={`M${half + 10} 6H${width}`} stroke={color} strokeWidth="1" variants={draw(0.1, 0.9)} />
      <motion.path
        d={`M${half} 1l5 5-5 5-5-5Z`}
        fill="none"
        stroke={color}
        strokeWidth="1"
        variants={{ hidden: { opacity: 0, scale: 0.4 }, visible: { opacity: 1, scale: 1, transition: { duration: 0.6 } } }}
        style={{ transformOrigin: "center" }}
      />
      <circle cx={half} cy={6} r={1.4} fill={color} />
    </motion.svg>
  );
}

/** Small Awadhi floral motif (chikankari-style buti). */
export function Floral({ className, color = "currentColor" }: { className?: string; color?: string }) {
  const petals = Array.from({ length: 8 }, (_, i) => i * 45);
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden fill="none" stroke={color} strokeWidth="0.9">
      {petals.map((a) => (
        <ellipse key={a} cx="20" cy="11.5" rx="3" ry="7" transform={`rotate(${a} 20 20)`} />
      ))}
      <circle cx="20" cy="20" r="3.2" />
      <circle cx="20" cy="20" r="1" fill={color} />
    </svg>
  );
}

/** Corner flourish for framed panels. */
export function CornerFlourish({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth="1">
      <path d="M2 46V14C2 7 7 2 14 2h32" />
      <path d="M8 46V18c0-6 4-10 10-10h28" opacity="0.6" />
      <path d="M14 14c4 0 6 2 6 6-4 0-6-2-6-6Z" />
      <circle cx="14" cy="14" r="1.2" fill="currentColor" />
    </svg>
  );
}

/**
 * Large cusped (multi-foil) Mughal arch drawn with fine gold lines.
 * Used as a framing motif in the hero and on section panels.
 */
export function CuspedArch({ className, delay = 0, strokeWidth = 1 }: { className?: string; delay?: number; strokeWidth?: number }) {
  const reduce = useReducedMotion();
  const w = 300;
  const spring = 190;
  const base = 420;
  // Points along a pointed arch, then scallops between them.
  const curve = (t: number, side: 1 | -1) => {
    // cubic bezier from springing (side) to apex
    const p0 = { x: side === -1 ? 20 : w - 20, y: spring };
    const p1 = { x: side === -1 ? 20 : w - 20, y: spring - 95 };
    const p2 = { x: w / 2 + side * 62, y: 52 };
    const p3 = { x: w / 2, y: 16 };
    const mt = 1 - t;
    return {
      x: mt ** 3 * p0.x + 3 * mt ** 2 * t * p1.x + 3 * mt * t ** 2 * p2.x + t ** 3 * p3.x,
      y: mt ** 3 * p0.y + 3 * mt ** 2 * t * p1.y + 3 * mt * t ** 2 * p2.y + t ** 3 * p3.y,
    };
  };
  const lobes = 5;
  const left = Array.from({ length: lobes + 1 }, (_, i) => curve(i / lobes, -1));
  const right = Array.from({ length: lobes + 1 }, (_, i) => curve(i / lobes, 1)).reverse();
  const scallop = (pts: { x: number; y: number }[]) =>
    pts
      .slice(1)
      .map((p, i) => {
        const prev = pts[i];
        const r = Math.hypot(p.x - prev.x, p.y - prev.y) * 0.56;
        return `A${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
      })
      .join(" ");
  const inner = `M20 ${base} V${spring} ${scallop(left)} ${scallop(right)} V${base}`;
  const outer = `M6 ${base} V${spring} C6 ${spring - 110} ${w / 2 - 80} 34 ${w / 2} 0 C${w / 2 + 80} 34 ${w - 6} ${spring - 110} ${w - 6} ${spring} V${base}`;

  const variants = (d: number, dur: number) =>
    reduce ? { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { delay: d } } } : draw(d, dur);

  return (
    <motion.svg viewBox={`0 0 ${w} ${base}`} className={className} fill="none" aria-hidden initial="hidden" animate="visible">
      <motion.path d={outer} stroke="currentColor" strokeWidth={strokeWidth} variants={variants(delay, 2.2)} />
      <motion.path d={inner} stroke="currentColor" strokeWidth={strokeWidth * 0.8} opacity={0.7} variants={variants(delay + 0.3, 2.4)} />
      <motion.path d={`M${w / 2} 0V-14`} stroke="currentColor" strokeWidth={strokeWidth} variants={variants(delay + 1.6, 0.5)} />
      <motion.circle cx={w / 2} cy={-18} r={3} stroke="currentColor" strokeWidth={strokeWidth} variants={variants(delay + 1.9, 0.5)} />
    </motion.svg>
  );
}

/* ── Mughal line illustrations for the "Why choose us" pillars ───────────── */

type IllustrationProps = { className?: string };

function LineArt({ className, paths, circles = [] }: IllustrationProps & { paths: string[]; circles?: [number, number, number][] }) {
  const reduce = useReducedMotion();
  return (
    <motion.svg
      viewBox="0 0 120 120"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
    >
      {paths.map((d, i) => (
        <motion.path key={i} d={d} variants={reduce ? undefined : draw(i * 0.08, 1.4)} />
      ))}
      {circles.map(([cx, cy, r], i) => (
        <motion.circle key={`c${i}`} cx={cx} cy={cy} r={r} variants={reduce ? undefined : draw(0.6 + i * 0.05, 0.6)} />
      ))}
    </motion.svg>
  );
}

/** Haveli doorway — family legacy */
export function HaveliDoor({ className }: IllustrationProps) {
  return (
    <LineArt
      className={className}
      paths={[
        "M14 110h92M18 116h84",
        "M24 110V42h72v68",
        "M20 42h80M22 36h76",
        "M34 110V64c0-15 13-25 26-31 13 6 26 16 26 31v46",
        "M42 110V68c0-10 9-17 18-21 9 4 18 11 18 21v42",
        "M60 47v63",
        "M30 36c0-6 3-8 5-12 2 4 5 6 5 12M80 36c0-6 3-8 5-12 2 4 5 6 5 12",
        "M35 24v-4M85 24v-4",
      ]}
      circles={[
        [52, 80, 1.2],
        [68, 80, 1.2],
        [52, 92, 1.2],
        [68, 92, 1.2],
      ]}
    />
  );
}

/** Domed monument with minarets — local expertise */
export function DomeSkyline({ className }: IllustrationProps) {
  return (
    <LineArt
      className={className}
      paths={[
        "M8 108h104",
        "M30 108V72h60v36",
        "M40 72c-6-10 0-22 12-28 5-3 7-6 8-12 1 6 3 9 8 12 12 6 18 18 12 28",
        "M60 32V22M57 26h6",
        "M52 108V92c0-5 4-9 8-11 4 2 8 6 8 11v16",
        "M36 100v-7c0-3 2-5 4-6 2 1 4 3 4 6v7M76 100v-7c0-3 2-5 4-6 2 1 4 3 4 6v7",
        "M14 108V58M24 108V58M12 58h14M15 58c0-6 4-8 4-14 0 6 4 8 4 14M19 44v-6",
        "M96 108V58M106 108V58M94 58h14M97 58c0-6 4-8 4-14 0 6 4 8 4 14M101 44v-6",
        "M14 82h10M96 82h10",
      ]}
      circles={[[60, 19, 2]]}
    />
  );
}

/** Jharokha balcony window — personal attention */
export function Jharokha({ className }: IllustrationProps) {
  return (
    <LineArt
      className={className}
      paths={[
        "M28 36c16-10 48-10 64 0M28 36v4h64v-4",
        "M46 28c2-7 8-11 14-13 6 2 12 6 14 13",
        "M60 15V7",
        "M36 40v48M84 40v48",
        "M42 88V58c0-8 8-14 18-17 10 3 18 9 18 17v30",
        "M42 70h36M60 58v30M51 62v26M69 62v26",
        "M60 62l6 8-6 8-6-8Z",
        "M30 88h60M34 88c0 9 5 13 10 15M86 88c0 9-5 13-10 15M44 103h32",
        "M14 112h92",
      ]}
      circles={[[60, 5, 2]]}
    />
  );
}

/** Grand gateway — end-to-end assistance */
export function Gateway({ className }: IllustrationProps) {
  return (
    <LineArt
      className={className}
      paths={[
        "M6 112h108",
        "M30 112V58c0-20 16-34 30-42 14 8 30 22 30 42v54",
        "M40 112V62c0-14 10-24 20-30 10 6 20 16 20 30v50",
        "M60 16V9",
        "M14 112V40M24 112V40M12 40h14M14 40c0-8 5-10 5-14 0 4 5 6 5 14M19 26v-5",
        "M96 112V40M106 112V40M94 40h14M96 40c0-8 5-10 5-14 0 4 5 6 5 14M101 26v-5",
        "M24 58h6M90 58h6M24 80h6M90 80h6",
        "M50 112v-14c0-4 4-7 10-9 6 2 10 5 10 9v14",
      ]}
      circles={[[60, 6, 2.2]]}
    />
  );
}
