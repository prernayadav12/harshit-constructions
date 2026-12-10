"use client";

import { useEffect } from "react";
import { Container } from "@/components/ui/Misc";
import { ButtonLink } from "@/components/ui/Button";

export default function Error({ error, retry }: { error: Error & { digest?: string }; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="relative isolate flex min-h-[80svh] items-center bg-forest-ink pb-20 pt-36 text-cream">
      <div aria-hidden className="bg-jaali absolute inset-0 -z-10 opacity-[0.06]" />
      <Container>
        <p className="eyebrow text-gold-soft">Something went wrong</p>
        <h1 className="mt-6 max-w-3xl font-serif text-5xl leading-tight sm:text-6xl">We could not load this page.</h1>
        <p className="mt-6 max-w-lg text-lg text-cream/75">Please try again. If the problem continues, contact us directly and we will help.</p>
        <div className="mt-10 flex flex-col gap-3 xs:flex-row">
          <button
            type="button"
            onClick={() => retry()}
            className="inline-flex min-h-13 items-center justify-center bg-gold px-8 text-xs font-semibold uppercase tracking-[0.18em] text-forest-ink transition-colors hover:bg-gold-soft"
          >
            Try Again
          </button>
          <ButtonLink href="/" variant="outline-light">
            Return Home
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
