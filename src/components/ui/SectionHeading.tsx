import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { GoldRule } from "@/components/ornaments/Ornaments";
import { LineReveal, Reveal } from "@/components/motion/Motion";

type Props = {
  eyebrow?: string;
  /** Each item renders on its own line. */
  title: ReactNode[];
  intro?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
  as?: "h1" | "h2";
};

/** Eyebrow · serif headline (line-by-line reveal) · gold rule · intro. */
export function SectionHeading({ eyebrow, title, intro, align = "left", tone = "light", className, as = "h2" }: Props) {
  const dark = tone === "dark";
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <Reveal y={12}>
          <p className={cn("eyebrow mb-5 flex items-center gap-3", align === "center" && "justify-center", dark ? "text-gold-soft" : "text-gold-deep")}>
            <span aria-hidden className={cn("h-px w-8", dark ? "bg-gold-soft/60" : "bg-gold-deep/50")} />
            {eyebrow}
            {align === "center" && <span aria-hidden className={cn("h-px w-8", dark ? "bg-gold-soft/60" : "bg-gold-deep/50")} />}
          </p>
        </Reveal>
      )}
      <LineReveal
        as={as}
        lines={title}
        className={cn("text-[2.35rem] leading-[1.05] sm:text-5xl lg:text-[3.6rem]", dark ? "text-cream" : "text-forest")}
      />
      <GoldRule className={cn("mt-7", align === "center" && "mx-auto")} tone={dark ? "soft" : "gold"} />
      {intro && (
        <Reveal delay={0.15}>
          <div className={cn("mt-6 text-base leading-relaxed sm:text-lg", dark ? "text-cream/75" : "text-ink-soft")}>{intro}</div>
        </Reveal>
      )}
    </div>
  );
}
