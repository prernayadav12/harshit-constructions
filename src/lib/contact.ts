import { configured, siteConfig } from "@/config/site";

/** wa.me link with a pre-filled message, or null until a number is configured. */
export function whatsappHref(message: string = siteConfig.whatsappGreeting): string | null {
  const raw = configured(siteConfig.contact.whatsapp);
  if (!raw) return null;
  const digits = raw.replace(/\D/g, "");
  if (digits.length < 10) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function telHref(): string | null {
  const raw = configured(siteConfig.contact.phone);
  return raw ? `tel:${raw.replace(/[^\d+]/g, "")}` : null;
}

export function mailHref(subject?: string): string | null {
  const raw = configured(siteConfig.contact.email);
  if (!raw) return null;
  return `mailto:${raw}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;
}

export function mapsEmbedSrc(query: string) {
  return `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;
}

export function mapsDirectionsHref(query: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

/** Fallback when WhatsApp is not configured yet: the enquiry form. */
export const ENQUIRY_FALLBACK_HREF = "/contact#enquiry";
