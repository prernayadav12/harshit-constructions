"use client";

import {
  budgetOptions,
  constructionBudgetOptions,
  constructionSchema,
  contactSchema,
  documentationOptions,
  enquiryTypeOptions,
  floorOptions,
  homeTypeOptions,
  landCategoryOptions,
  landownerSchema,
  propertyEnquirySchema,
  requirementOptions,
  timelineOptions,
  visitTimeOptions,
} from "@/lib/enquiry-schema";
import { ChoiceField, SelectField, TextArea, TextField } from "./Fields";
import { FormShell } from "./FormShell";
import { useEnquiryForm } from "./useEnquiryForm";

type Tone = "light" | "dark";

const grid = "grid gap-x-8 gap-y-7 sm:grid-cols-2";

/* ─────────────────────────── General contact form ────────────────────────── */

export function ContactForm({ tone = "light", defaultType = "" }: { tone?: Tone; defaultType?: string }) {
  const f = useEnquiryForm(contactSchema, {
    formType: "contact",
    name: "",
    phone: "",
    email: "",
    enquiryType: defaultType,
    preferredLocation: "",
    budget: "",
    requirement: "",
    message: "",
    website: "",
  });
  return (
    <FormShell
      label="General enquiry"
      formRef={f.formRef}
      onSubmit={f.onSubmit}
      status={f.status}
      reference={f.reference}
      serverMessage={f.serverMessage}
      onReset={f.reset}
      honeypot={f.values.website}
      setHoneypot={(v) => f.setValue("website", v)}
      submitLabel="Send Enquiry"
      tone={tone}
    >
      <div className={grid}>
        <TextField label="Full name" required autoComplete="name" tone={tone} {...f.field("name")} />
        <TextField label="Phone" required type="tel" inputMode="tel" autoComplete="tel" placeholder="98765 43210" tone={tone} {...f.field("phone")} />
        <TextField label="Email" type="email" autoComplete="email" tone={tone} {...f.field("email")} />
        <SelectField label="Enquiry type" required options={enquiryTypeOptions} tone={tone} {...f.field("enquiryType")} />
        <TextField label="Preferred location" placeholder="e.g. Gomti Nagar, Sultanpur Road" tone={tone} {...f.field("preferredLocation")} />
        <SelectField label="Budget" options={budgetOptions} tone={tone} {...f.field("budget")} />
        <SelectField label="Property requirement" options={requirementOptions} tone={tone} className="sm:col-span-2" {...f.field("requirement")} />
        <TextArea label="Message" required placeholder="Tell us what you are looking for…" tone={tone} className="sm:col-span-2" {...f.field("message")} />
      </div>
    </FormShell>
  );
}

/* ─────────────────────────── Property enquiry ────────────────────────────── */

export function PropertyEnquiryForm({ propertyId, propertyTitle, tone = "light" }: { propertyId: string; propertyTitle: string; tone?: Tone }) {
  const f = useEnquiryForm(propertyEnquirySchema, {
    formType: "property",
    propertyId,
    propertyTitle,
    name: "",
    phone: "",
    email: "",
    visitTime: "",
    message: `I am interested in ${propertyTitle} (${propertyId}). Please share more details.`,
    website: "",
  });
  return (
    <FormShell
      label={`Enquiry for ${propertyTitle}`}
      formRef={f.formRef}
      onSubmit={f.onSubmit}
      status={f.status}
      reference={f.reference}
      serverMessage={f.serverMessage}
      onReset={f.reset}
      honeypot={f.values.website}
      setHoneypot={(v) => f.setValue("website", v)}
      submitLabel="Request Details"
      successText="We will contact you with details of this property and, if you wish, arrange a site visit."
      tone={tone}
    >
      <div className="grid gap-x-8 gap-y-7">
        <TextField label="Full name" required autoComplete="name" tone={tone} {...f.field("name")} />
        <div className={grid}>
          <TextField label="Phone" required type="tel" inputMode="tel" autoComplete="tel" tone={tone} {...f.field("phone")} />
          <TextField label="Email" type="email" autoComplete="email" tone={tone} {...f.field("email")} />
        </div>
        <ChoiceField label="Preferred time to call" options={visitTimeOptions} tone={tone} {...f.choice("visitTime")} />
        <TextArea label="Message" tone={tone} rows={3} {...f.field("message")} />
      </div>
    </FormShell>
  );
}

/* ─────────────────────────── Sell your land ─────────────────────────────── */

export function LandownerForm({ tone = "light" }: { tone?: Tone }) {
  const f = useEnquiryForm(landownerSchema, {
    formType: "landowner",
    name: "",
    phone: "",
    email: "",
    landLocation: "",
    district: "",
    landArea: "",
    landCategory: "",
    expectedPrice: "",
    documentationStatus: "",
    details: "",
    website: "",
  });
  return (
    <FormShell
      label="Sell your land"
      formRef={f.formRef}
      onSubmit={f.onSubmit}
      status={f.status}
      reference={f.reference}
      serverMessage={f.serverMessage}
      onReset={f.reset}
      honeypot={f.values.website}
      setHoneypot={(v) => f.setValue("website", v)}
      submitLabel="Submit Land Details"
      successTitle="Thank you — we have your land details."
      successText="Your enquiry is confidential. We will call you for a no-obligation initial discussion."
      note="Confidential enquiries. No-obligation initial discussion."
      tone={tone}
    >
      <div className={grid}>
        <TextField label="Full name" required autoComplete="name" tone={tone} {...f.field("name")} />
        <TextField label="Phone" required type="tel" inputMode="tel" autoComplete="tel" tone={tone} {...f.field("phone")} />
        <TextField label="Email" type="email" autoComplete="email" tone={tone} className="sm:col-span-2" {...f.field("email")} />
        <TextField label="Land location" required placeholder="Village / locality / road" tone={tone} {...f.field("landLocation")} />
        <TextField label="District" required placeholder="e.g. Lucknow, Barabanki" tone={tone} {...f.field("district")} />
        <TextField label="Approximate land area" required placeholder="e.g. 2 acres, 1,800 sq ft" tone={tone} {...f.field("landArea")} />
        <SelectField label="Land category" required options={landCategoryOptions} tone={tone} {...f.field("landCategory")} />
        <TextField label="Expected price" placeholder="Optional — e.g. ₹1.2 Cr" tone={tone} {...f.field("expectedPrice")} />
        <SelectField label="Ownership / documentation status" required options={documentationOptions} tone={tone} {...f.field("documentationStatus")} />
        <TextArea label="Additional details" placeholder="Access road, frontage, current use, family considerations…" tone={tone} className="sm:col-span-2" {...f.field("details")} />
      </div>
    </FormShell>
  );
}

/* ─────────────────────────── Build your home ────────────────────────────── */

export function ConstructionForm({ tone = "light" }: { tone?: Tone }) {
  const f = useEnquiryForm(constructionSchema, {
    formType: "construction",
    name: "",
    phone: "",
    email: "",
    preferredLocation: "",
    ownsLand: "",
    plotSize: "",
    homeType: "",
    floors: "",
    budget: "",
    timeline: "",
    requirements: "",
    website: "",
  });
  return (
    <FormShell
      label="Build your home"
      formRef={f.formRef}
      onSubmit={f.onSubmit}
      status={f.status}
      reference={f.reference}
      serverMessage={f.serverMessage}
      onReset={f.reset}
      honeypot={f.values.website}
      setHoneypot={(v) => f.setValue("website", v)}
      submitLabel="Let's Build Your Home"
      successTitle="Thank you — let's begin planning."
      successText="We will call you to understand your family, your plot and your plans before suggesting next steps."
      tone={tone}
    >
      <div className={grid}>
        <TextField label="Full name" required autoComplete="name" tone={tone} {...f.field("name")} />
        <TextField label="Phone" required type="tel" inputMode="tel" autoComplete="tel" tone={tone} {...f.field("phone")} />
        <TextField label="Email" type="email" autoComplete="email" tone={tone} {...f.field("email")} />
        <TextField label="Preferred location" required placeholder="Where would you like to build?" tone={tone} {...f.field("preferredLocation")} />
        <ChoiceField label="Do you already own land?" required options={{ yes: "Yes, I own land", no: "Not yet" }} tone={tone} className="sm:col-span-2" {...f.choice("ownsLand")} />
        <TextField label="Plot size" placeholder="e.g. 1,800 sq ft or 200 sq yd" hint={f.values.ownsLand === "no" ? "If you don't have land yet, tell us the size you have in mind." : undefined} tone={tone} {...f.field("plotSize")} />
        <SelectField label="Home type" required options={homeTypeOptions} tone={tone} {...f.field("homeType")} />
        <SelectField label="Number of floors" required options={floorOptions} tone={tone} {...f.field("floors")} />
        <SelectField label="Approximate budget" required options={constructionBudgetOptions} tone={tone} {...f.field("budget")} />
        <SelectField label="Timeline" required options={timelineOptions} tone={tone} className="sm:col-span-2" {...f.field("timeline")} />
        <TextArea label="Your requirements" placeholder="Rooms, courtyard, puja room, parking, elders' suite, style preferences…" tone={tone} className="sm:col-span-2" {...f.field("requirements")} />
      </div>
    </FormShell>
  );
}
