import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";
import { ConfigText } from "@/components/ui/Misc";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms that apply to the use of the Harshit Constructions website.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use">
      <p>By using this website you agree to the terms below. If you do not agree, please do not use the site.</p>
      <h2>Information on this website</h2>
      <p>
        Property information on this website is provided for general guidance only and does not form part of any offer or contract. Prices, sizes,
        availability, amenities and photographs may change and must be confirmed with us directly.
      </p>
      <p>
        Listings marked &ldquo;Demo listing&rdquo; and images marked &ldquo;Demonstration&rdquo; are illustrative examples and do not represent
        properties currently offered.
      </p>
      <h2>Your own checks</h2>
      <p>
        Before buying, selling or building, you should independently verify title, ownership, approvals, registration and any other legal or technical
        matter with qualified professionals. Nothing on this website is legal, financial or investment advice.
      </p>
      <h2>Enquiries</h2>
      <p>Submitting an enquiry does not create any obligation on you or on us. We will respond to genuine enquiries as soon as we reasonably can.</p>
      <h2>Intellectual property</h2>
      <p>
        The {siteConfig.name} name, monogram and the design of this website belong to {siteConfig.name}. Photographs may belong to third parties and are used
        under their licences.
      </p>
      <h2>Contact</h2>
      <p>
        Questions about these terms can be sent to <ConfigText value={siteConfig.contact.email} />.
      </p>
    </LegalPage>
  );
}
