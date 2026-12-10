import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Misc";
import { CuspedArch } from "@/components/ornaments/Ornaments";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you were looking for may have moved, or the property may no longer be listed.",
};

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[90svh] items-center overflow-hidden bg-forest-ink pb-20 pt-36 text-cream">
      <div aria-hidden className="bg-jaali absolute inset-0 -z-10 opacity-[0.06]" />
      <Container className="relative grid items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="eyebrow text-gold-soft">Page not found · 404</p>
          <h1 className="mt-6 font-serif text-5xl leading-[1.05] sm:text-7xl">
            This doorway leads <span className="italic text-gold-soft">nowhere.</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-cream/75">
            The page you were looking for may have moved, or the property may no longer be listed.
          </p>
          <div className="mt-10 flex flex-col gap-3 xs:flex-row">
            <ButtonLink href="/" variant="gold" arrow>
              Return Home
            </ButtonLink>
            <ButtonLink href="/properties" variant="outline-light">
              Browse Properties
            </ButtonLink>
          </div>
          <p className="mt-8 text-sm text-cream/60">
            Need help? <Link href="/contact" className="text-gold-soft underline underline-offset-4">Contact our team</Link>.
          </p>
        </div>
        <div aria-hidden className="hidden justify-center lg:flex">
          <CuspedArch className="h-[28rem] w-auto text-gold/60" />
        </div>
      </Container>
    </section>
  );
}
