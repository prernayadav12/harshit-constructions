import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";
import { ConfigText } from "@/components/ui/Misc";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Harshit Constructions collects, uses and protects the information you share through this website.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage title="Privacy Policy">
      <p>
        This policy explains what information {siteConfig.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) collects through this website, how it is used, and the
        choices you have.
      </p>
      <h2>Information we collect</h2>
      <ul>
        <li>Details you enter in our enquiry forms: name, phone number, email address, and information about the property, land or home you are interested in.</li>
        <li>Basic technical information that web servers record automatically, such as your IP address, browser type and the pages you visit.</li>
      </ul>
      <h2>How we use it</h2>
      <ul>
        <li>To respond to your enquiry and follow up about the property, land or construction service you asked about.</li>
        <li>To keep a record of our conversations so we can serve you better.</li>
        <li>To protect the website against spam and misuse.</li>
      </ul>
      <p>We do not sell your personal information. We share it only with people who need it to respond to your enquiry, or where the law requires.</p>
      <h2>Third-party services</h2>
      <p>
        Pages on this site may include embedded maps from Google Maps and open WhatsApp when you choose to message us. These services have their own privacy
        policies and may set cookies.
      </p>
      <h2>How long we keep it</h2>
      <p>We keep enquiry information only for as long as needed to respond to you and for our reasonable business records, after which it is deleted.</p>
      <h2>Your choices</h2>
      <p>
        You can ask us to see, correct or delete the information you have shared by writing to <ConfigText value={siteConfig.contact.email} />.
      </p>
      <h2>Changes to this policy</h2>
      <p>We may update this policy from time to time. The latest version will always be available on this page.</p>
    </LegalPage>
  );
}
