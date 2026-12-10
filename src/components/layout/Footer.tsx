import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Monogram } from "@/components/brand/Monogram";
import { CornerFlourish, Floral } from "@/components/ornaments/Ornaments";
import { ConfigText, Container, FacebookIcon, InstagramIcon, WhatsAppIcon } from "@/components/ui/Misc";
import { footerNav } from "@/config/navigation";
import { configured, siteConfig } from "@/config/site";
import { mailHref, telHref, whatsappHref } from "@/lib/contact";

function Social({ href, label, children }: { href: string | null; label: string; children: React.ReactNode }) {
  const cls = "grid size-11 place-items-center border border-gold/35 text-gold-soft transition-colors duration-500 hover:border-gold hover:bg-gold hover:text-forest-ink";
  if (!href) {
    return (
      <span className={`${cls} cursor-help opacity-60`} title={`${label} link not configured yet — set it in src/config/site.ts`} aria-label={`${label} (not configured)`}>
        {children}
      </span>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className={cls}>
      {children}
    </a>
  );
}

export function Footer() {
  const { contact, office } = siteConfig;
  const tel = telHref();
  const mail = mailHref();

  return (
    <footer className="relative overflow-hidden bg-forest-ink text-cream">
      <div aria-hidden className="bg-jaali pointer-events-none absolute inset-0 animate-jaali-drift opacity-[0.06]" />
      {/* gold double border */}
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gold/60" />
      <div aria-hidden className="absolute inset-x-0 top-1.5 h-px bg-gold/25" />

      <Container className="relative pt-20 lg:pt-24">
        {/* Brand row */}
        <div className="flex flex-col items-center text-center">
          <Monogram className="h-20 w-16 text-cream" />
          <p className="mt-5 font-serif text-3xl tracking-[0.18em] text-cream sm:text-4xl">HARSHIT CONSTRUCTIONS</p>
          <div className="mt-4 flex items-center gap-4 text-gold-soft">
            <span aria-hidden className="h-px w-10 bg-gold/50" />
            <Floral className="size-5" />
            <span aria-hidden className="h-px w-10 bg-gold/50" />
          </div>
          <p className="mt-4 font-serif text-xl italic text-gold-soft">{siteConfig.tagline}</p>
          <p className="mt-2 font-deva text-sm text-cream/60">{siteConfig.taglineHindi}</p>
        </div>

        <div className="mt-16 grid gap-12 border-t border-gold/20 pt-14 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="eyebrow text-gold-soft">Visit &amp; Reach Us</h2>
            <ul className="mt-6 space-y-4 text-sm leading-relaxed text-cream/75">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-gold" strokeWidth={1.5} />
                <span>
                  {office.addressLines.map((l, i) => (
                    <span key={i} className="block">
                      <ConfigText value={l} />
                    </span>
                  ))}
                  <span className="block">
                    {office.city}, {office.state} <ConfigText value={office.postalCode} />
                  </span>
                </span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-gold" strokeWidth={1.5} />
                {tel ? <a href={tel} className="link-underline">{configured(contact.phone)}</a> : <ConfigText value={contact.phone} />}
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-gold" strokeWidth={1.5} />
                {mail ? <a href={mail} className="link-underline">{configured(contact.email)}</a> : <ConfigText value={contact.email} />}
              </li>
            </ul>
          </div>

          <nav aria-label="Footer — explore" className="lg:col-span-2">
            <h2 className="eyebrow text-gold-soft">Explore</h2>
            <ul className="mt-6 space-y-3 text-sm">
              {footerNav.explore.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="link-underline text-cream/75 hover:text-cream">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer — property types" className="lg:col-span-3">
            <h2 className="eyebrow text-gold-soft">Properties</h2>
            <ul className="mt-6 space-y-3 text-sm">
              {footerNav.categories.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="link-underline text-cream/75 hover:text-cream">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="eyebrow text-gold-soft">Follow &amp; Message</h2>
            <div className="mt-6 flex gap-3">
              <Social href={configured(siteConfig.social.instagram)} label="Instagram">
                <InstagramIcon className="size-[18px]" />
              </Social>
              <Social href={configured(siteConfig.social.facebook)} label="Facebook">
                <FacebookIcon className="size-[18px]" />
              </Social>
              <Social href={whatsappHref()} label="WhatsApp">
                <WhatsAppIcon className="size-[18px]" />
              </Social>
            </div>
            <div className="relative mt-8 border border-gold/25 p-5">
              <CornerFlourish className="absolute -left-px -top-px size-6 text-gold" />
              <p className="text-sm leading-relaxed text-cream/70">
                Looking to buy, sell or build? Tell us what you need and our family team will respond personally.
              </p>
              <Link href="/contact#enquiry" className="mt-4 inline-flex items-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-gold-soft hover:text-cream">
                Send an enquiry <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
        </div>
      </Container>

      {/* Closing line */}
      <div className="relative mt-20 border-y border-gold/20 py-10">
        <Container>
          <p className="text-center font-serif text-2xl italic leading-snug text-cream/90 sm:text-3xl lg:text-4xl">{siteConfig.closingLine}</p>
        </Container>
      </div>

      {/* Bottom padding / right inset keep this row clear of the floating WhatsApp and back-to-top buttons. */}
      <Container className="relative flex flex-col gap-4 pb-28 pt-8 text-xs text-cream/50 md:flex-row md:items-center md:justify-between md:pb-8 md:pr-28 lg:pr-28">
        <p>© {siteConfig.name}. All rights reserved.</p>
        {siteConfig.demoMode && (
          <p className="max-w-xl text-cream/45 md:text-center">
            Listings, photography and testimonials shown are demonstration content and do not represent actual offerings.
          </p>
        )}
        <ul className="flex gap-6">
          {footerNav.legal.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="link-underline hover:text-cream">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </footer>
  );
}
