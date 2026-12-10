import type { ReactNode } from "react";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Misc";

/** Shared layout for policy pages. */
export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <PageHero compact eyebrow="Legal" title={[title]} crumbs={[{ label: title }]} />
      <section className="bg-ivory py-16 sm:py-24">
        <Container>
          <div className="mx-auto max-w-3xl">
            <p className="mb-10 border-l-2 border-terracotta bg-terracotta/[0.07] px-4 py-3 text-sm leading-relaxed text-heritage">
              <strong className="font-semibold">Template text.</strong> This page is a starting draft and has not been reviewed by a lawyer. Please have it
              reviewed and completed before the website goes live.
            </p>
            <div className="space-y-5 leading-relaxed text-ink-soft [&_h2]:mt-12 [&_h2]:font-serif [&_h2]:text-3xl [&_h2]:text-forest [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-2">
              {children}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
