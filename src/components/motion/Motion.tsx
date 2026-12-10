"use client";

import { MotionConfig, motion, useReducedMotion, useScroll, useTransform, type Variants } from "motion/react";
import { useRef, type ReactNode, type ElementType } from "react";
import { cn } from "@/lib/cn";

export const EASE = [0.22, 1, 0.36, 1] as const;

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ ease: EASE, duration: 0.8 }}>
      {children}
    </MotionConfig>
  );
}

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: "div" | "section" | "li" | "article" | "p" | "span" | "header" | "figure";
  amount?: number;
};

/** Fades and lifts content into place once it scrolls into view. */
export function Reveal({ children, className, delay = 0, y = 28, as = "div", amount = 0.2 }: RevealProps) {
  const Comp = motion[as] as typeof motion.div;
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </Comp>
  );
}

const staggerParent: Variants = {
  hidden: {},
  visible: (stagger: number = 0.1) => ({ transition: { staggerChildren: stagger, delayChildren: 0.05 } }),
};

export const staggerChild: Variants = {
  hidden: { opacity: 0, y: 26 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

export function Stagger({ children, className, stagger = 0.1, as = "div", amount = 0.15 }: { children: ReactNode; className?: string; stagger?: number; as?: "div" | "ul" | "ol" | "dl"; amount?: number }) {
  const Comp = motion[as] as typeof motion.div;
  return (
    <Comp className={className} variants={staggerParent} custom={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount }}>
      {children}
    </Comp>
  );
}

export function StaggerItem({ children, className, as = "div" }: { children: ReactNode; className?: string; as?: "div" | "li" | "article" }) {
  const Comp = motion[as] as typeof motion.div;
  return (
    <Comp className={className} variants={staggerChild}>
      {children}
    </Comp>
  );
}

/**
 * Heading whose lines rise out of a mask one after another.
 * Pass `lines` so line breaks are intentional on every screen size.
 */
export function LineReveal({
  lines,
  as = "h2",
  className,
  lineClassName,
  delay = 0,
  animateOnMount = false,
  play = true,
}: {
  lines: ReactNode[];
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  lineClassName?: string;
  delay?: number;
  /** Animate immediately (hero) instead of when scrolled into view. */
  animateOnMount?: boolean;
  /** When animateOnMount, hold the animation until this becomes true. */
  play?: boolean;
}) {
  const Tag = as as ElementType;
  const trigger = animateOnMount ? { animate: play ? "visible" : "hidden" } : { whileInView: "visible", viewport: { once: true, amount: 0.4 } };
  return (
    <Tag className={className}>
      <motion.span className="block" initial="hidden" {...trigger} variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.14, delayChildren: delay } } }}>
        {lines.map((line, i) => (
          <span key={i} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
            <motion.span
              className={cn("block will-change-transform", lineClassName)}
              variants={{ hidden: { y: "105%" }, visible: { y: "0%", transition: { duration: 1.1, ease: EASE } } }}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}

/**
 * Wraps an image in an architectural mask that "opens" from the bottom while
 * the image settles from a slight zoom. `shape` picks the arch profile.
 */
export function ArchReveal({
  children,
  className,
  shape = "pointed",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  shape?: "pointed" | "round" | "none";
  delay?: number;
}) {
  const reduce = useReducedMotion();
  const mask = shape === "pointed" ? "arch-pointed overflow-hidden" : shape === "round" ? "arch-round overflow-hidden" : "overflow-hidden";
  // The outer element is the in-view trigger. It must not be clipped itself:
  // Chromium's IntersectionObserver treats a fully clipped target as invisible.
  return (
    <motion.div className={cn("relative", className)} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }}>
      <motion.div
        className={cn("absolute inset-0", mask)}
        variants={{
          hidden: reduce ? { opacity: 0 } : { clipPath: "inset(100% 0% 0% 0%)" },
          visible: reduce ? { opacity: 1 } : { clipPath: "inset(0% 0% 0% 0%)" },
        }}
        transition={{ duration: 1.4, delay, ease: EASE }}
      >
        <motion.div className="absolute inset-0" variants={{ hidden: { scale: 1.18 }, visible: { scale: 1 } }} transition={{ duration: 1.8, delay, ease: EASE }}>
          {children}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

/** Moves its child vertically as the section scrolls past (parallax). */
export function Parallax({ children, className, distance = 60 }: { children: ReactNode; className?: string; distance?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-distance, distance]);
  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)}>
      <motion.div style={{ y, top: -distance, bottom: -distance }} className="absolute inset-x-0">
        {children}
      </motion.div>
    </div>
  );
}
