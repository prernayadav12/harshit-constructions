"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState, useSyncExternalStore } from "react";
import { Building2, Clock, Hammer, KeyRound, Mail, MapPin, Phone, Search } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ConfigText, Container, WhatsAppIcon } from "@/components/ui/Misc";
import { ConstructionForm, ContactForm, LandownerForm } from "@/components/forms/Forms";
import { EASE } from "@/components/motion/Motion";
import { configured, siteConfig } from "@/config/site";
import { mailHref, mapsDirectionsHref, mapsEmbedSrc, telHref, whatsappHref } from "@/lib/contact";
import { cn } from "@/lib/cn";

const pathways = [
  { id: "buy", label: "Buy a Property", short: "Buy", icon: Search, text: "Plots, land, flats, homes and commercial property — tell us what you're looking for." },
  { id: "sell", label: "Sell Your Land", short: "Sell", icon: KeyRound, text: "Confidential enquiries. No-obligation initial discussion." },
  { id: "build", label: "Build Your Home", short: "Build", icon: Hammer, text: "From planning to construction — on your land or land we help you find." },
] as const;

type PathId = (typeof pathways)[number]["id"];

const isPathId = (v: unknown): v is PathId => v === "buy" || v === "sell" || v === "build";

/** Deep links: /contact?path=sell or /contact#sell */
function pathFromUrl(): PathId | null {
  const params = new URLSearchParams(window.location.search).get("path");
  const hash = window.location.hash.slice(1);
  return isPathId(params) ? params : isPathId(hash) ? hash : null;
}

function subscribeUrl(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  window.addEventListener("popstate", onChange);
  return () => {
    window.removeEventListener("hashchange", onChange);
    window.removeEventListener("popstate", onChange);
  };
}

/** Three enquiry pathways (Buy / Sell / Build) leading to the right form. */
export function EnquiryPathways({ initial = "buy" }: { initial?: PathId }) {
  const fromUrl = useSyncExternalStore(subscribeUrl, pathFromUrl, () => null);
  // A tab the visitor picks wins until the URL asks for a different pathway.
  const [chosen, setChosen] = useState<{ path: PathId; url: PathId | null } | null>(null);
  const path: PathId = chosen && chosen.url === fromUrl ? chosen.path : (fromUrl ?? initial);
  const setPath = (p: PathId) => setChosen({ path: p, url: fromUrl });

  // WAI-ARIA tabs keyboard pattern: arrows / Home / End move focus and select.
  const onTabKey = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = pathways.length - 1;
    const next =
      e.key === "ArrowRight" ? (index === last ? 0 : index + 1)
      : e.key === "ArrowLeft" ? (index === 0 ? last : index - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    setPath(pathways[next].id);
    document.getElementById(`tab-${pathways[next].id}`)?.focus();
  };

  return (
    <div>
      <div role="tablist" aria-label="What would you like to do?" className="grid grid-cols-3 gap-2 sm:gap-3">
        {pathways.map((p, i) => {
          const on = p.id === path;
          const Icon = p.icon;
          return (
            <button
              key={p.id}
              type="button"
              role="tab"
              id={`tab-${p.id}`}
              aria-selected={on}
              aria-controls={`panel-${p.id}`}
              tabIndex={on ? 0 : -1}
              onClick={() => setPath(p.id)}
              onKeyDown={(e) => onTabKey(e, i)}
              className={cn(
                "group relative flex flex-col items-start gap-3 overflow-hidden border p-4 text-left transition-colors duration-500 sm:p-5",
                on ? "border-forest bg-forest text-cream" : "border-heritage/20 bg-cream text-forest hover:border-forest/50",
              )}
            >
              <Icon className={cn("size-5", on ? "text-gold-soft" : "text-gold-deep")} strokeWidth={1.4} aria-hidden />
              <span className="font-serif text-lg leading-tight sm:text-2xl">
                <span className="sm:hidden">{p.short}</span>
                <span className="hidden sm:inline">{p.label}</span>
              </span>
              {on && <motion.span layoutId="path-underline" className="absolute inset-x-0 bottom-0 h-0.5 bg-gold" transition={{ duration: 0.5, ease: EASE }} />}
            </button>
          );
        })}
      </div>

      <div className="mt-8 border border-heritage/15 bg-cream p-6 sm:p-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={path}
            role="tabpanel"
            id={`panel-${path}`}
            aria-labelledby={`tab-${path}`}
            tabIndex={0}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <p className="mb-8 text-sm leading-relaxed text-ink-soft">{pathways.find((p) => p.id === path)!.text}</p>
            {path === "buy" && <ContactForm defaultType="buy" />}
            {path === "sell" && <LandownerForm />}
            {path === "build" && <ConstructionForm />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/** Contact details column: WhatsApp, phone, email, office, hours, map. */
export function ContactDetails({ showMap = true }: { showMap?: boolean }) {
  const wa = whatsappHref();
  const tel = telHref();
  const mail = mailHref("Enquiry from website");
  const { office } = siteConfig;
  const row = "flex gap-4 border-b border-heritage/15 py-5";
  const label = "eyebrow text-gold-deep";

  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        <a
          href={wa ?? "#enquiry"}
          target={wa ? "_blank" : undefined}
          rel="noopener noreferrer"
          className="group flex min-h-14 items-center justify-center gap-3 bg-forest px-5 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-cream transition-colors hover:bg-forest-deep"
          title={wa ? undefined : "WhatsApp number not configured yet"}
        >
          <WhatsAppIcon className="size-5 text-gold-soft" /> WhatsApp Us
        </a>
        <a
          href={tel ?? "#enquiry"}
          className="flex min-h-14 items-center justify-center gap-3 border border-forest/30 px-5 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-forest transition-colors hover:bg-forest hover:text-cream"
          title={tel ? undefined : "Phone number not configured yet"}
        >
          <Phone className="size-4" strokeWidth={1.6} aria-hidden /> Call Us
        </a>
      </div>

      <dl className="mt-6">
        <div className={row}>
          <Phone className="mt-1 size-4 shrink-0 text-gold-deep" strokeWidth={1.5} aria-hidden />
          <div>
            <dt className={label}>Phone</dt>
            <dd className="mt-1.5 text-charcoal">{tel ? <a href={tel} className="link-underline">{configured(siteConfig.contact.phone)}</a> : <ConfigText value={siteConfig.contact.phone} />}</dd>
          </div>
        </div>
        <div className={row}>
          <Mail className="mt-1 size-4 shrink-0 text-gold-deep" strokeWidth={1.5} aria-hidden />
          <div>
            <dt className={label}>Email</dt>
            <dd className="mt-1.5 text-charcoal">{mail ? <a href={mail} className="link-underline">{configured(siteConfig.contact.email)}</a> : <ConfigText value={siteConfig.contact.email} />}</dd>
          </div>
        </div>
        <div className={row}>
          <Building2 className="mt-1 size-4 shrink-0 text-gold-deep" strokeWidth={1.5} aria-hidden />
          <div>
            <dt className={label}>{office.name}</dt>
            <dd className="mt-1.5 text-charcoal">
              {office.addressLines.map((l, k) => (
                <span key={k} className="block">
                  <ConfigText value={l} />
                </span>
              ))}
              <span className="block">
                {office.city}, {office.state} <ConfigText value={office.postalCode} />
              </span>
            </dd>
          </div>
        </div>
        <div className={row}>
          <Clock className="mt-1 size-4 shrink-0 text-gold-deep" strokeWidth={1.5} aria-hidden />
          <div>
            <dt className={label}>Office hours</dt>
            <dd className="mt-1.5 space-y-1 text-charcoal">
              {siteConfig.hours.map((h) => (
                <span key={h.days} className="flex flex-wrap gap-x-3">
                  <span className="min-w-36">{h.days}</span>
                  <ConfigText value={h.time} />
                </span>
              ))}
            </dd>
          </div>
        </div>
      </dl>

      {showMap && (
        <div className="mt-8">
          <div className="arch-round relative aspect-[4/3] overflow-hidden border border-gold/40 bg-sand-soft">
            <iframe
              title={`Map — ${office.mapQuery}`}
              src={mapsEmbedSrc(office.mapQuery)}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full border-0 grayscale-[0.35] sepia-[0.15]"
            />
          </div>
          <a href={mapsDirectionsHref(office.mapQuery)} target="_blank" rel="noopener noreferrer" className="link-underline mt-4 inline-flex items-center gap-2 text-sm font-semibold text-forest">
            <MapPin className="size-4 text-gold-deep" aria-hidden /> Get directions
          </a>
        </div>
      )}
    </div>
  );
}

export function EnquirySection() {
  return (
    <section id="enquiry" aria-label="Contact and enquiries" className="relative scroll-mt-20 overflow-hidden bg-ivory py-24 sm:py-32">
      <div aria-hidden className="bg-jaali-dark pointer-events-none absolute -left-32 bottom-0 h-[32rem] w-[32rem] opacity-[0.05] [mask-image:radial-gradient(circle,black,transparent_70%)]" />
      <Container className="relative">
        <SectionHeading
          eyebrow="Contact & Enquiries"
          title={["Let's Find the Right", <span key="f" className="italic text-heritage">Foundation for You.</span>]}
          intro="Choose how we can help, and a member of our family team will get back to you personally."
        />
        <div className="mt-16 grid gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <EnquiryPathways />
          </div>
          <div className="lg:col-span-5">
            <ContactDetails />
          </div>
        </div>
      </Container>
    </section>
  );
}
