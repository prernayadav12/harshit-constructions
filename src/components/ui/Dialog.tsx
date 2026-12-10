"use client";

import { X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, type ReactNode } from "react";
import { CornerFlourish } from "@/components/ornaments/Ornaments";
import { cn } from "@/lib/cn";

/**
 * Accessible modal built on the native <dialog> element (focus trapping,
 * Escape to close and inert background come from the browser).
 */
export function Dialog({
  open,
  onClose,
  title,
  eyebrow,
  description,
  children,
  className,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  eyebrow?: string;
  description?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const pathname = usePathname();
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      document.documentElement.style.overflow = "hidden";
    } else if (!open && d.open) {
      d.close();
    }
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  // Close if the route changes underneath (routes can be kept alive in the background).
  useEffect(() => {
    onCloseRef.current();
  }, [pathname]);

  return (
    <dialog
      ref={ref}
      onClose={() => {
        document.documentElement.style.overflow = "";
        onClose();
      }}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      aria-labelledby={titleId}
      className={cn(
        "m-auto max-h-[calc(100dvh-1.5rem)] w-[calc(100vw-1.5rem)] max-w-2xl overflow-y-auto overscroll-contain bg-cream p-0 text-charcoal shadow-[0_40px_80px_-30px_rgba(11,33,26,0.6)] open:animate-[dialog-in_0.5s_var(--ease-royal)]",
        className,
      )}
    >
      {open && (
        <div className="relative p-6 sm:p-10">
          <CornerFlourish className="pointer-events-none absolute left-2 top-2 size-8 text-gold" />
          <div className="mb-8 flex items-start justify-between gap-6 border-b border-sand pb-6">
            <div>
              {eyebrow && <p className="eyebrow mb-2 text-gold-deep">{eyebrow}</p>}
              <h2 id={titleId} className="font-serif text-3xl leading-tight text-forest sm:text-[2.1rem]">
                {title}
              </h2>
              {description && <div className="mt-2 text-sm leading-relaxed text-ink-soft">{description}</div>}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="grid size-11 shrink-0 place-items-center border border-heritage/20 text-heritage transition-colors hover:border-forest hover:bg-forest hover:text-cream"
            >
              <X className="size-5" strokeWidth={1.5} />
            </button>
          </div>
          {children}
        </div>
      )}
    </dialog>
  );
}
