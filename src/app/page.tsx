import { Hero } from "@/components/home/Hero";
import { Legacy } from "@/components/home/Legacy";
import { Discovery } from "@/components/home/Discovery";
import { Featured } from "@/components/home/Featured";
import { LandSection } from "@/components/home/LandSection";
import { BuildSection } from "@/components/home/BuildSection";
import { Roots } from "@/components/home/Roots";
import { WhyChoose } from "@/components/home/WhyChoose";
import { Testimonials } from "@/components/home/Testimonials";
import { EnquirySection } from "@/components/home/EnquirySection";
import { Gallery } from "@/components/gallery/Gallery";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Misc";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Legacy />
      <Discovery />
      <Featured />
      <LandSection />
      <BuildSection />
      <Roots />
      <WhyChoose />

      <section aria-label="Project gallery" className="bg-cream py-24 sm:py-32">
        <Container>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading eyebrow="Project Gallery" title={["Spaces That Inspire.", <span key="h" className="italic text-heritage">Homes That Belong.</span>]} />
            <ButtonLink href="/gallery" variant="outline-dark" arrow className="self-start lg:self-auto">
              View Full Gallery
            </ButtonLink>
          </div>
          <div className="mt-12">
            <Gallery limit={6} showFilters={false} />
          </div>
        </Container>
      </section>

      <Testimonials />
      <EnquirySection />
    </>
  );
}
