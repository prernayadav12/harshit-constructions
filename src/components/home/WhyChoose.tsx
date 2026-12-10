"use client";

import { motion } from "motion/react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Container } from "@/components/ui/Misc";
import { DomeSkyline, Gateway, HaveliDoor, Jharokha } from "@/components/ornaments/Ornaments";
import { EASE } from "@/components/motion/Motion";

export const pillars = [
  {
    title: "Family Legacy",
    text: "A trusted family presence in Lucknow's real estate market across generations.",
    Art: HaveliDoor,
  },
  {
    title: "Local Expertise",
    text: "Deep understanding of land, neighbourhoods, and property opportunities.",
    Art: DomeSkyline,
  },
  {
    title: "Personal Attention",
    text: "Every client receives personalised guidance and support.",
    Art: Jharokha,
  },
  {
    title: "End-to-End Assistance",
    text: "From land selection to construction, we stay with you throughout the journey.",
    Art: Gateway,
  },
];

export function WhyChoose({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const dark = tone === "dark";
  return (
    <section aria-label="Why choose us" className={dark ? "relative overflow-hidden bg-heritage-deep py-24 text-cream sm:py-32" : "relative overflow-hidden bg-cream py-24 sm:py-32"}>
      <div aria-hidden className={dark ? "bg-jaali absolute inset-0 animate-jaali-drift opacity-[0.06]" : "bg-jaali-dark absolute inset-0 opacity-[0.035]"} />
      <Container className="relative">
        <SectionHeading
          tone={tone}
          align="center"
          eyebrow="Why Families Choose Us"
          title={["A Relationship Built", <span key="b" className={dark ? "italic text-gold-soft" : "italic text-heritage"}>Beyond the Transaction.</span>]}
        />

        <ul className="mt-20 grid gap-px border border-gold/30 bg-gold/30 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map(({ title, text, Art }, i) => (
            <motion.li
              key={title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, delay: i * 0.12, ease: EASE }}
              className={dark ? "group relative flex flex-col items-center bg-heritage-deep px-8 py-12 text-center" : "group relative flex flex-col items-center bg-cream px-8 py-12 text-center"}
            >
              <span aria-hidden className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gold transition-transform duration-700 group-hover:scale-x-100" />
              <span className={dark ? "text-gold-soft" : "text-gold-deep"}>
                <Art className="size-28 transition-transform duration-700 group-hover:-translate-y-1" />
              </span>
              <span className={dark ? "mt-4 font-serif text-sm tracking-[0.3em] text-gold/80" : "mt-4 font-serif text-sm tracking-[0.3em] text-gold-deep"}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className={dark ? "mt-3 font-serif text-[1.75rem] text-cream" : "mt-3 font-serif text-[1.75rem] text-forest"}>{title}</h3>
              <p className={dark ? "mt-3 text-sm leading-relaxed text-cream/70" : "mt-3 text-sm leading-relaxed text-ink-soft"}>{text}</p>
            </motion.li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
