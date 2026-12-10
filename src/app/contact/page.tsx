import type { Metadata } from "next";
import { Plus } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { ContactDetails, EnquiryPathways } from "@/components/home/EnquirySection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Container } from "@/components/ui/Misc";
import { Reveal } from "@/components/motion/Motion";
import { images } from "@/data/images";

export const metadata: Metadata = {
  title: "Contact Us — Buy, Sell or Build in Lucknow",
  description: "Speak with Harshit Constructions about buying property, selling your land confidentially, or building your home in Lucknow and Uttar Pradesh.",
  alternates: { canonical: "/contact" },
};

const faqs = [
  {
    q: "Do you only work in Lucknow?",
    a: "Lucknow is our home and where most of our work happens, but we also assist with land and property across Uttar Pradesh. Tell us the location and we will let you know how we can help.",
  },
  {
    q: "Is my enquiry about selling land kept confidential?",
    a: "Yes. Landowner enquiries are handled discreetly, and details of your land are shared with prospective buyers only with your consent.",
  },
  {
    q: "Do you verify property documents?",
    a: "We share the documents available to us for each property and help you organise checks. We always recommend that buyers have title, approvals and registration independently verified by their own legal adviser.",
  },
  {
    q: "Can you build a home on land I already own?",
    a: "Yes — that is exactly what our Build Your Home service is for. We start with a conversation about your plot, family and budget, then plan and coordinate the construction.",
  },
  {
    q: "Is there a fee for the first conversation?",
    a: "No. The initial discussion is free and without obligation, whether you are buying, selling or building.",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        compact
        image={images.archCorridor}
        eyebrow="Contact & Enquiries"
        title={["Let’s Find the Right", <span key="f" className="italic text-gold-soft">Foundation for You.</span>]}
        intro="Buying, selling or building — choose how we can help, and a member of our family team will respond personally."
        crumbs={[{ label: "Contact" }]}
      />

      <section id="enquiry" aria-label="Enquiry form and contact details" className="scroll-mt-20 bg-ivory py-16 sm:py-24">
        <Container className="grid gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <EnquiryPathways />
          </div>
          <div className="lg:col-span-5">
            <ContactDetails />
          </div>
        </Container>
      </section>

      <section aria-label="Frequently asked questions" className="bg-cream py-24 sm:py-32">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Questions" title={["Before you", <span key="a" className="italic text-heritage">ask.</span>]} />
          </div>
          <Reveal className="lg:col-span-8">
            <ul className="divide-y divide-sand border-y border-sand">
              {faqs.map((f) => (
                <li key={f.q}>
                  <details className="group">
                    <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 font-serif text-2xl text-forest [&::-webkit-details-marker]:hidden">
                      {f.q}
                      <Plus aria-hidden className="size-5 shrink-0 text-gold-deep transition-transform duration-300 group-open:rotate-45" strokeWidth={1.5} />
                    </summary>
                    <p className="max-w-2xl pb-6 leading-relaxed text-ink-soft">{f.a}</p>
                  </details>
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
