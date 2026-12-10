import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

type Variant = "gold" | "outline-light" | "outline-dark" | "forest" | "ghost-light" | "ghost-dark" | "ivory";

const base =
  "group/btn relative inline-flex min-h-12 items-center justify-center gap-3 overflow-hidden px-7 py-3 text-[0.78rem] font-semibold uppercase tracking-[0.18em] transition-[color,background-color,border-color,box-shadow,transform] duration-500 ease-[var(--ease-royal)] active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60";

const variants: Record<Variant, string> = {
  gold: "bg-gold text-forest-ink hover:text-cream shadow-[0_10px_30px_-12px_rgba(179,148,89,0.7)]",
  forest: "bg-forest text-cream hover:text-forest-ink",
  ivory: "bg-ivory text-forest hover:text-cream",
  "outline-light": "border border-cream/40 text-cream hover:border-gold-soft hover:text-forest-ink",
  "outline-dark": "border border-forest/30 text-forest hover:border-forest hover:text-cream",
  "ghost-light": "px-0 text-cream hover:text-gold-soft min-h-0",
  "ghost-dark": "px-0 text-forest hover:text-gold-deep min-h-0",
};

/** The fill that sweeps in on hover, per variant. */
const sweep: Partial<Record<Variant, string>> = {
  gold: "bg-forest",
  forest: "bg-gold",
  ivory: "bg-forest",
  "outline-light": "bg-gold-soft",
  "outline-dark": "bg-forest",
};

function Inner({ children, variant, arrow }: { children: ReactNode; variant: Variant; arrow?: boolean }) {
  const fill = sweep[variant];
  return (
    <>
      {fill && (
        <span
          aria-hidden
          className={cn(
            "absolute inset-0 -z-0 origin-bottom scale-y-0 transition-transform duration-500 ease-[var(--ease-royal)] group-hover/btn:scale-y-100",
            fill,
          )}
          style={{ borderRadius: "999px 999px 0 0 / 60% 60% 0 0" }}
        />
      )}
      <span className="relative z-10 flex items-center gap-3">
        {children}
        {arrow && <ArrowRight aria-hidden className="size-4 transition-transform duration-500 group-hover/btn:translate-x-1" strokeWidth={1.6} />}
      </span>
    </>
  );
}

type ButtonLinkProps = Omit<ComponentProps<typeof Link>, "className"> & { variant?: Variant; className?: string; arrow?: boolean };

export function ButtonLink({ variant = "gold", className, arrow, children, ...props }: ButtonLinkProps) {
  return (
    <Link className={cn(base, variants[variant], className)} {...props}>
      <Inner variant={variant} arrow={arrow}>
        {children}
      </Inner>
    </Link>
  );
}

type ButtonProps = ComponentProps<"button"> & { variant?: Variant; arrow?: boolean };

export function Button({ variant = "gold", className, arrow, children, type = "button", ...props }: ButtonProps) {
  return (
    <button type={type} className={cn(base, variants[variant], className)} {...props}>
      <Inner variant={variant} arrow={arrow}>
        {children}
      </Inner>
    </button>
  );
}

type AnchorProps = ComponentProps<"a"> & { variant?: Variant; arrow?: boolean };

export function ButtonAnchor({ variant = "gold", className, arrow, children, ...props }: AnchorProps) {
  return (
    <a className={cn(base, variants[variant], className)} {...props}>
      <Inner variant={variant} arrow={arrow}>
        {children}
      </Inner>
    </a>
  );
}
