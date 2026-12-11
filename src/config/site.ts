/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SITE CONFIGURATION — the one place for editable business information.
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *  Everything a visitor can read about the business (phone, email, WhatsApp,
 *  office address, hours, social links) comes from this file.
 *
 *  Values written as PLACEHOLDER("…") are NOT real. They render on the site
 *  with a dotted gold underline so they are easy to spot, and WhatsApp/phone
 *  buttons fall back to the enquiry form until a real value is supplied.
 *  Replace each one with the verified detail, e.g.
 *
 *      phone: "+91 98765 43210",
 *
 *  See PLACEHOLDERS.md in the project root for the full checklist.
 */

export type Placeholder = { __placeholder: true; hint: string };

export const PLACEHOLDER = (hint: string): Placeholder => ({ __placeholder: true, hint });

export type ConfigValue = string | Placeholder;

export function isPlaceholder(value: unknown): value is Placeholder {
  return typeof value === "object" && value !== null && "__placeholder" in value;
}

/** Returns the configured value, or `null` while it is still a placeholder. */
export function configured(value: ConfigValue): string | null {
  return isPlaceholder(value) ? null : value.trim() || null;
}

export const siteConfig = {
  name: "Harshit Constructions",
  shortName: "HCA",
  monogram: "HCA",
  tagline: "Grounded in Trust. Built on Legacy.",
  taglineHindi: "विश्वास की विरासत, आपके सपनों का आशियाना।",
  closingLine: "Building Trust. Creating Foundations. Shaping Futures.",
  description:
    "A Lucknow property house with a family legacy of around four decades — land parcels, residential plots, flats, independent homes, commercial and industrial land, and home construction across Uttar Pradesh.",

  /** Public URL of the deployed site (used for SEO, sitemap, canonical links). */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",

  /**
   * While true, the footer states that listings, imagery and testimonials are
   * demonstration content. Set to false once real content is in place.
   */
  demoMode: true,

  contact: {
    /** Shown on the site and used for tel: links. Format: "+91 98765 43210" */
    phone: PLACEHOLDER("+91 XXXXX XXXXX") as ConfigValue,
    /** Digits only, with country code, no "+" — e.g. "919876543210". */
    whatsapp: PLACEHOLDER("WhatsApp number") as ConfigValue,
    email: PLACEHOLDER("enquiries@your-domain.in") as ConfigValue,
  },

  office: {
    name: "Head Office",
    /** Each line renders on its own row. */
    addressLines: [PLACEHOLDER("Office address, line 1"), PLACEHOLDER("Locality")] as ConfigValue[],
    city: "Lucknow",
    state: "Uttar Pradesh",
    postalCode: PLACEHOLDER("PIN code") as ConfigValue,
    /**
     * Text used for the Google Maps embed and "Get directions" link. Until the
     * office address is set, the map centres on Lucknow.
     */
    mapQuery: "Lucknow, Uttar Pradesh",
  },

  hours: [
    { days: "Monday – Saturday", time: PLACEHOLDER("10:00 am – 7:00 pm") as ConfigValue },
    { days: "Sunday", time: PLACEHOLDER("By appointment") as ConfigValue },
  ],

  social: {
    instagram: PLACEHOLDER("Instagram profile URL") as ConfigValue,
    facebook: PLACEHOLDER("Facebook page URL") as ConfigValue,
  },

  forms: {
    /**
     * Where enquiry forms POST to. The default is this site's own API route
     * (src/app/api/enquiry/route.server.ts), which forwards to ENQUIRY_WEBHOOK_URL
     * and/or stores enquiries on disk. GitHub Pages has no server, so there it is
     * empty unless NEXT_PUBLIC_ENQUIRY_ENDPOINT is set — see README.md.
     */
    endpoint: process.env.NEXT_PUBLIC_ENQUIRY_ENDPOINT ?? "/api/enquiry",
    notConnected: "Online enquiries are not connected yet, so this form cannot be sent.",
    privacyNote: "Your details are used only to respond to your enquiry. We never share them.",
  },

  /** Text pre-filled into WhatsApp when a visitor taps the floating button. */
  whatsappGreeting: "Namaste, I would like to know more about your properties.",
} as const;

export type SiteConfig = typeof siteConfig;
