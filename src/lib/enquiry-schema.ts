/**
 * Shared enquiry validation — used by every form in the browser and again by
 * the API route on the server, so the rules cannot drift apart.
 */
import { z } from "zod";

const phoneMessage = "Enter a valid phone number (10-digit Indian mobile, or with country code).";

export const phoneSchema = z
  .string()
  .trim()
  .min(1, { error: "Please enter your phone number." })
  .refine(
    (v) => {
      const plus = v.startsWith("+");
      const digits = v.replace(/\D/g, "");
      if (!/^[\d\s()+-]+$/.test(v)) return false;
      if (!plus && digits.length === 10) return /^[6-9]/.test(digits);
      if (!plus && digits.length === 11 && digits.startsWith("0")) return /^0[6-9]/.test(digits);
      if (digits.length === 12 && digits.startsWith("91")) return /^91[6-9]/.test(digits);
      return plus && digits.length >= 10 && digits.length <= 15;
    },
    { error: phoneMessage },
  );

const name = z.string().trim().min(2, { error: "Please enter your full name." }).max(80, { error: "Please keep the name under 80 characters." });
const optionalEmail = z
  .string()
  .trim()
  .max(120)
  .refine((v) => v === "" || z.email().safeParse(v).success, { error: "Enter a valid email address, or leave it blank." })
  .optional()
  .default("");
const requiredEmail = z.string().trim().min(1, { error: "Please enter your email address." }).pipe(z.email({ error: "Enter a valid email address." }));
const shortText = (max = 120) => z.string().trim().max(max).optional().default("");
const required = (msg: string, max = 120) => z.string().trim().min(1, { error: msg }).max(max);

/** Hidden "website" field: real visitors never fill it in. */
const honeypot = z.string().max(0).optional().default("");

// ── Option lists (value → label) ────────────────────────────────────────────

export const enquiryTypeOptions = {
  buy: "Buy a property",
  sell: "Sell my property",
  build: "Build a home",
  invest: "Investment / acquisition",
  other: "Something else",
} as const;

export const requirementOptions = {
  "land-parcel": "Land parcel",
  "residential-plot": "Residential plot",
  "flat-apartment": "Flat / apartment",
  "independent-house": "Independent house / villa",
  commercial: "Commercial property",
  "industrial-agricultural": "Industrial / agricultural land",
  construction: "Home construction",
  "not-sure": "Not sure yet",
} as const;

export const budgetOptions = {
  "under-50l": "Under ₹50 Lakh",
  "50l-1cr": "₹50 Lakh – ₹1 Cr",
  "1cr-3cr": "₹1 Cr – ₹3 Cr",
  "above-3cr": "Above ₹3 Cr",
  "discuss": "Prefer to discuss",
} as const;

export const landCategoryOptions = {
  residential: "Residential",
  agricultural: "Agricultural",
  commercial: "Commercial",
  industrial: "Industrial",
  mixed: "Mixed / other",
  "not-sure": "Not sure",
} as const;

export const documentationOptions = {
  "clear-title": "Clear title, documents available",
  partial: "Some documents available",
  "in-progress": "Documentation in progress",
  "not-sure": "Not sure — need guidance",
} as const;

export const homeTypeOptions = {
  "independent-house": "Independent house",
  villa: "Luxury villa",
  "courtyard-home": "Courtyard-style home",
  "awadhi-inspired": "Awadhi-inspired traditional home",
  duplex: "Duplex",
  farmhouse: "Farmhouse",
  "not-sure": "Not sure yet",
} as const;

export const floorOptions = { "1": "1 floor", "2": "2 floors", "3": "3 floors", "4+": "4 or more", "not-sure": "Not sure" } as const;

export const constructionBudgetOptions = {
  "under-50l": "Under ₹50 Lakh",
  "50l-1cr": "₹50 Lakh – ₹1 Cr",
  "1cr-2cr": "₹1 Cr – ₹2 Cr",
  "above-2cr": "Above ₹2 Cr",
  discuss: "Prefer to discuss",
} as const;

export const timelineOptions = {
  "0-6": "Within 6 months",
  "6-12": "6 – 12 months",
  "12+": "More than a year",
  exploring: "Just exploring",
} as const;

export const visitTimeOptions = { morning: "Morning", afternoon: "Afternoon", evening: "Evening", any: "Any time" } as const;

const keysOf = <T extends Record<string, string>>(o: T) => Object.keys(o) as [keyof T & string, ...(keyof T & string)[]];
const pick = <T extends Record<string, string>>(o: T, msg: string) => z.enum(keysOf(o), { error: msg });
const optionalPick = <T extends Record<string, string>>(o: T) =>
  z.union([z.enum(keysOf(o)), z.literal("")]).optional().default("");

// ── Form schemas ────────────────────────────────────────────────────────────

export const contactSchema = z.object({
  formType: z.literal("contact"),
  name,
  phone: phoneSchema,
  email: optionalEmail,
  enquiryType: pick(enquiryTypeOptions, "Please choose what you would like help with."),
  preferredLocation: shortText(),
  budget: optionalPick(budgetOptions),
  requirement: optionalPick(requirementOptions),
  message: z.string().trim().min(10, { error: "Please add a few words about what you are looking for." }).max(2000),
  website: honeypot,
});

export const propertyEnquirySchema = z.object({
  formType: z.literal("property"),
  propertyId: required("Missing property reference.", 40),
  propertyTitle: shortText(160),
  name,
  phone: phoneSchema,
  email: optionalEmail,
  visitTime: optionalPick(visitTimeOptions),
  message: shortText(2000),
  website: honeypot,
});

export const landownerSchema = z.object({
  formType: z.literal("landowner"),
  name,
  phone: phoneSchema,
  email: optionalEmail,
  landLocation: required("Please tell us where the land is (village / locality / road)."),
  district: required("Please enter the district."),
  landArea: required("Please give the approximate land area, e.g. 2 acres or 1,800 sq ft."),
  landCategory: pick(landCategoryOptions, "Please choose the land category."),
  expectedPrice: shortText(),
  documentationStatus: pick(documentationOptions, "Please choose the documentation status."),
  details: shortText(2000),
  website: honeypot,
});

export const constructionSchema = z.object({
  formType: z.literal("construction"),
  name,
  phone: phoneSchema,
  email: optionalEmail,
  preferredLocation: required("Please tell us where you would like to build."),
  ownsLand: z.enum(["yes", "no"], { error: "Please let us know if you already own land." }),
  plotSize: shortText(),
  homeType: pick(homeTypeOptions, "Please choose a home type (or “Not sure yet”)."),
  floors: pick(floorOptions, "Please choose the number of floors."),
  budget: pick(constructionBudgetOptions, "Please choose an approximate budget."),
  timeline: pick(timelineOptions, "Please choose a timeline."),
  requirements: shortText(2000),
  website: honeypot,
});

export const enquirySchema = z.discriminatedUnion("formType", [contactSchema, propertyEnquirySchema, landownerSchema, constructionSchema]);

export type ContactEnquiry = z.infer<typeof contactSchema>;
export type PropertyEnquiry = z.infer<typeof propertyEnquirySchema>;
export type LandownerEnquiry = z.infer<typeof landownerSchema>;
export type ConstructionEnquiry = z.infer<typeof constructionSchema>;
export type Enquiry = z.infer<typeof enquirySchema>;
export type FormType = Enquiry["formType"];

export const formTypeLabels: Record<FormType, string> = {
  contact: "General enquiry",
  property: "Property enquiry",
  landowner: "Sell your land",
  construction: "Build your home",
};

export { requiredEmail };

/** Turns zod issues into { field: firstMessage }. */
export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}
