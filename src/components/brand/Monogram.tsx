import { cn } from "@/lib/cn";

/**
 * HCA monogram set inside a pointed Mughal arch with a small finial.
 * Inherits colour from `currentColor`; the accent (arch) uses `accent`.
 */
export function Monogram({ className, accent = "var(--color-gold)", title = "Harshit Constructions monogram" }: { className?: string; accent?: string; title?: string }) {
  return (
    <svg viewBox="0 0 64 80" className={cn("shrink-0", className)} role="img" aria-label={title}>
      <g fill="none" stroke={accent} strokeLinecap="round">
        <path d="M6 76V36C6 21 19 11 32 4c13 7 26 17 26 32v40" strokeWidth="1.6" />
        <path d="M11 76V37c0-12 10-21 21-27 11 6 21 15 21 27v39" strokeWidth="0.9" opacity="0.75" />
        <path d="M2 76h60" strokeWidth="1.6" />
        <path d="M18 70h28" strokeWidth="0.8" opacity="0.7" />
        <path d="M32 4V1" strokeWidth="1.2" />
      </g>
      <circle cx="32" cy="1.4" r="1.4" fill={accent} />
      <path d="M32 18l2.2 3.2L32 24.4l-2.2-3.2Z" fill={accent} />
      <text
        x="32"
        y="56"
        textAnchor="middle"
        fill="currentColor"
        style={{ fontFamily: "var(--font-serif)", fontWeight: 600, fontSize: 17, letterSpacing: "0.04em" }}
      >
        HCA
      </text>
    </svg>
  );
}

export function Wordmark({ className, tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  return (
    <span className={cn("flex flex-col leading-none", className)}>
      <span className={cn("font-serif text-[1.15rem] font-semibold tracking-[0.14em]", tone === "light" ? "text-cream" : "text-forest")}>
        HARSHIT
      </span>
      <span className={cn("mt-1 text-[0.58rem] font-semibold tracking-[0.42em]", tone === "light" ? "text-gold-soft" : "text-gold-deep")}>
        CONSTRUCTIONS
      </span>
    </span>
  );
}
