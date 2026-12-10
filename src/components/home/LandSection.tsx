"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Check } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Container, DemoBadge } from "@/components/ui/Misc";
import { Dialog } from "@/components/ui/Dialog";
import { LandownerForm } from "@/components/forms/Forms";
import { Stagger, StaggerItem } from "@/components/motion/Motion";
import { images } from "@/data/images";
import { landServices } from "@/data/services";


/** Button that opens the confidential landowner form in a dialog. */
export function SellLandButton({ variant = "outline-light", label = "Want to Sell Your Land?", className }: { variant?: "outline-light" | "outline-dark" | "gold" | "forest"; label?: string; className?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant={variant} onClick={() => setOpen(true)} className={className} aria-haspopup="dialog">
        {label}
      </Button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        eyebrow="For landowners"
        title="Tell us about your land"
        description="Confidential enquiries. No-obligation initial discussion."
      >
        <LandownerForm />
      </Dialog>
    </>
  );
}

export function LandSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1.15, 1]);

  return (
    <section ref={ref} aria-label="Land acquisition and sales" className="relative isolate overflow-hidden bg-forest-deep text-cream">
      {/* Full-bleed aerial with parallax */}
      <motion.div style={{ y, scale }} className="absolute -inset-y-[14%] inset-x-0 -z-20">
        <Image src={images.landRoadAerial.src} alt={images.landRoadAerial.alt} fill sizes="100vw" className="object-cover" />
      </motion.div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(11,33,26,0.97)_0%,rgba(16,45,36,0.9)_45%,rgba(16,45,36,0.55)_100%)]" />
      <div aria-hidden className="bg-jaali absolute inset-y-0 left-0 -z-10 w-1/2 opacity-[0.05]" />

      <Container className="grid gap-16 py-24 sm:py-32 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <SectionHeading
            tone="dark"
            eyebrow="Land Acquisition & Sales"
            title={["Every Great", "Development Begins", <span key="l" className="italic text-gold-soft">with the Right Land.</span>]}
            intro="Large land holdings across Uttar Pradesh — evaluated on the ground, presented with clarity, and transacted with care. Whether you are buying for a home, a business or the next generation, or selling land your family has held for years."
          />
          <div className="mt-10 flex flex-col gap-3 xs:flex-row xs:flex-wrap">
            <ButtonLink href="/land-parcels" variant="gold" arrow>
              Looking to Buy Land?
            </ButtonLink>
            <SellLandButton />
          </div>
        </div>

        <div className="lg:col-span-5 lg:col-start-8">
          <div className="relative border border-gold/30 bg-forest-ink/60 p-8 backdrop-blur-[2px] sm:p-10">
            <span aria-hidden className="absolute -top-px left-8 h-px w-16 bg-gold" />
            <p className="eyebrow text-gold-soft">What we help with</p>
            <Stagger as="ul" className="mt-6 divide-y divide-cream/10" stagger={0.07}>
              {landServices.map((s) => (
                <StaggerItem as="li" key={s} className="flex items-center gap-4 py-3.5">
                  <span className="grid size-6 shrink-0 rotate-45 place-items-center border border-gold/60">
                    <Check className="size-3 -rotate-45 text-gold-soft" strokeWidth={2} aria-hidden />
                  </span>
                  <span className="font-serif text-xl text-cream/95">{s}</span>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
          <DemoBadge className="mt-4">Demonstration aerial photograph</DemoBadge>
        </div>
      </Container>
    </section>
  );
}
