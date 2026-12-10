"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState, useSyncExternalStore } from "react";
import { EASE } from "@/components/motion/Motion";

const KEY = "hc-intro-seen";

/** Signals hero animations that the intro has finished (or was skipped). */
export function markIntroDone() {
  if (typeof window === "undefined") return;
  (window as unknown as { __hcIntroDone?: boolean }).__hcIntroDone = true;
  window.dispatchEvent(new Event("hc:intro-done"));
}

function introSeen() {
  return document.documentElement.hasAttribute("data-intro-seen");
}

function subscribeIntro(onChange: () => void) {
  window.addEventListener("hc:intro-done", onChange);
  // Failsafe: never hold the hero back if the loader is interrupted.
  const failsafe = setTimeout(markIntroDone, 3200);
  return () => {
    window.removeEventListener("hc:intro-done", onChange);
    clearTimeout(failsafe);
  };
}

/** True once the intro has finished, or immediately when it was skipped. */
export function useIntroDone() {
  return useSyncExternalStore(
    subscribeIntro,
    () => Boolean((window as unknown as { __hcIntroDone?: boolean }).__hcIntroDone) || introSeen(),
    () => false,
  );
}

const noopSubscribe = () => () => {};

/**
 * First-visit intro: the HCA monogram is drawn inside an arch, then the arch
 * opens onto the page. Shown once per browser session; skipped entirely when
 * already seen (an inline script in <head> sets data-intro-seen before paint).
 */
export function PageLoader() {
  const reduce = useReducedMotion();
  const seen = useSyncExternalStore(noopSubscribe, introSeen, () => false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (seen) {
      markIntroDone();
      return;
    }
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {}
    const t = setTimeout(() => setVisible(false), reduce ? 500 : 2100);
    return () => clearTimeout(t);
  }, [reduce, seen]);

  // Returning visitors: no loader at all (CSS already hid it before paint).
  if (seen) return null;

  return (
    <AnimatePresence onExitComplete={markIntroDone}>
      {visible && (
        <motion.div
          className="hc-loader fixed inset-0 z-[100] grid place-items-center bg-forest-ink"
          aria-hidden
          exit={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <div className="bg-jaali absolute inset-0 opacity-[0.05]" />
          <div className="relative flex flex-col items-center">
            <svg viewBox="0 0 64 80" className="h-36 w-28 text-cream">
              <motion.path
                d="M6 76V36C6 21 19 11 32 4c13 7 26 17 26 32v40"
                fill="none"
                stroke="var(--color-gold)"
                strokeWidth="1.2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.2, ease: [0.65, 0, 0.35, 1] }}
              />
              <motion.path
                d="M11 76V37c0-12 10-21 21-27 11 6 21 15 21 27v39"
                fill="none"
                stroke="var(--color-gold)"
                strokeWidth="0.7"
                opacity={0.7}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.2, delay: 0.15, ease: [0.65, 0, 0.35, 1] }}
              />
              <motion.path d="M2 76h60" stroke="var(--color-gold)" strokeWidth="1.2" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8, delay: 0.5 }} />
              <motion.text
                x="32"
                y="56"
                textAnchor="middle"
                fill="currentColor"
                style={{ fontFamily: "var(--font-serif)", fontWeight: 600, fontSize: 17, letterSpacing: "0.04em" }}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.8 }}
              >
                HCA
              </motion.text>
            </svg>
            <motion.p
              initial={{ opacity: 0, letterSpacing: "0.6em" }}
              animate={{ opacity: 1, letterSpacing: "0.36em" }}
              transition={{ delay: 0.9, duration: 1 }}
              className="mt-6 font-serif text-sm text-gold-soft"
            >
              HARSHIT CONSTRUCTIONS
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
