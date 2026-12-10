"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { WhatsAppIcon } from "@/components/ui/Misc";
import { whatsappHref, ENQUIRY_FALLBACK_HREF } from "@/lib/contact";
import { cn } from "@/lib/cn";

/** Floating WhatsApp button (always) and back-to-top (after scrolling). */
export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);
  const pathname = usePathname();
  // Property pages have a fixed action bar on mobile: sit above it.
  const raised = pathname.startsWith("/properties/");
  const wa = whatsappHref();

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 900);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const waClass =
    "group relative grid size-14 place-items-center rounded-full bg-forest text-cream shadow-[0_14px_30px_-10px_rgba(11,33,26,0.6)] ring-1 ring-gold/60 transition-transform duration-500 hover:scale-105";

  return (
    <div className={cn("fixed right-5 z-40 flex flex-col items-end gap-3 sm:right-7", raised ? "bottom-20 lg:bottom-7" : "bottom-5 sm:bottom-7")}>
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            key="top"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}
            aria-label="Back to top"
            className="grid size-11 place-items-center rounded-full border border-gold/50 bg-ivory/95 text-forest shadow-md backdrop-blur transition-colors hover:bg-gold hover:text-forest-ink"
          >
            <ArrowUp className="size-4" strokeWidth={1.6} />
          </motion.button>
        )}
      </AnimatePresence>

      <motion.div initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 1.2, type: "spring", stiffness: 260, damping: 20 }}>
        {wa ? (
          <a href={wa} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp" className={waClass}>
            <span aria-hidden className="absolute inset-0 animate-pulse-ring rounded-full border border-gold/60" />
            <WhatsAppIcon className="size-6" />
          </a>
        ) : (
          <Link href={ENQUIRY_FALLBACK_HREF} aria-label="Enquire with us (WhatsApp number not configured yet)" title="WhatsApp number not configured yet — opens the enquiry form" className={waClass}>
            <span aria-hidden className="absolute inset-0 animate-pulse-ring rounded-full border border-gold/60" />
            <WhatsAppIcon className="size-6" />
          </Link>
        )}
      </motion.div>
    </div>
  );
}
