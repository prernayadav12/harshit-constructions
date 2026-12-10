import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Check, FileText, Info, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { PropertyGallery } from "@/components/property/PropertyGallery";
import { AvailabilityTag, PropertyCard } from "@/components/property/PropertyCard";
import { PropertyEnquiryForm } from "@/components/forms/Forms";
import { Container, DemoBadge, WhatsAppIcon } from "@/components/ui/Misc";
import { Reveal } from "@/components/motion/Motion";
import { categoryById } from "@/data/categories";
import { getAllProperties, getPropertyById, getSimilarProperties, propertyHref } from "@/data/properties";
import { formatArea, formatDate, formatPrice } from "@/lib/format";
import { cn } from "@/lib/cn";
import { mapsDirectionsHref, mapsEmbedSrc, telHref, whatsappHref, ENQUIRY_FALLBACK_HREF } from "@/lib/contact";

type Props = { params: Promise<{ id: string }> };

export async function generateStaticParams() {
  return getAllProperties().map((p) => ({ id: p.id.toLowerCase() }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const p = getPropertyById(id);
  if (!p) return { title: "Property not found" };
  const cat = categoryById[p.category];
  return {
    title: `${p.title} — ${p.location.locality}, ${p.location.city}`,
    description: `${cat.label} · ${formatArea(p.area.value, p.area.unit)} · ${formatPrice(p)}. ${p.summary}`,
    alternates: { canonical: propertyHref(p) },
    openGraph: { images: [{ url: `${p.images[0].src}?w=1200&h=630&fit=crop&q=75`, width: 1200, height: 630, alt: p.images[0].alt }] },
    robots: p.isDemo ? { index: false, follow: true } : undefined,
  };
}

/**
 * The route param is read inside <Suspense> so every property link shares the
 * same prefetched shell (instant navigation); the listing itself streams in.
 * Known listings are still fully prerendered at build time.
 */
export default function PropertyPage({ params }: Props) {
  return (
    <Suspense fallback={<PropertyDetailSkeleton />}>
      <PropertyDetail params={params} />
    </Suspense>
  );
}

function PropertyDetailSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading property">
      <section className="relative isolate overflow-hidden bg-forest-ink pb-16 pt-36 sm:pt-44">
        <div aria-hidden className="bg-jaali absolute inset-0 -z-10 opacity-[0.06]" />
        <Container>
          <nav aria-label="Breadcrumb" className="mb-8 text-xs uppercase tracking-[0.18em] text-cream/60">
            <Link href="/" className="hover:text-gold-soft">Home</Link>
            <span className="mx-2 text-gold/70">›</span>
            <Link href="/properties" className="hover:text-gold-soft">Properties</Link>
          </nav>
          <div className="h-3 w-48 animate-pulse bg-gold-soft/30" />
          <div className="mt-7 h-12 w-full max-w-3xl animate-pulse bg-cream/15 sm:h-16" />
          <div className="mt-4 h-12 w-2/3 max-w-xl animate-pulse bg-cream/10 sm:h-16" />
          <div className="mt-10 h-5 w-72 animate-pulse bg-cream/10" />
        </Container>
      </section>
      <div className="bg-ivory pb-24 pt-12 sm:pt-16">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-8">
              <div className="aspect-[16/10] animate-pulse bg-sand/60" />
              <div className="mt-3 grid grid-cols-4 gap-3 sm:grid-cols-5">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="aspect-[4/3] animate-pulse bg-sand/50" />
                ))}
              </div>
              <div className="mt-12 h-9 w-64 animate-pulse bg-sand/70" />
              <div className="mt-5 space-y-3">
                <div className="h-4 animate-pulse bg-sand/50" />
                <div className="h-4 animate-pulse bg-sand/50" />
                <div className="h-4 w-4/5 animate-pulse bg-sand/50" />
              </div>
            </div>
            <div className="lg:col-span-4">
              <div className="h-[28rem] animate-pulse border border-gold/30 bg-cream" />
            </div>
          </div>
        </Container>
      </div>
    </div>
  );
}

async function PropertyDetail({ params }: Props) {
  const { id } = await params;
  const p = getPropertyById(id);
  if (!p) notFound();

  const cat = categoryById[p.category];
  const similar = getSimilarProperties(p);
  const wa = whatsappHref(`Namaste, I am interested in ${p.title} (${p.id}). Please share more details.`);
  const tel = telHref();
  const sold = p.availability === "sold";

  const facts: { label: string; value: string }[] = [
    { label: "Property type", value: cat.label },
    { label: p.area.label, value: formatArea(p.area.value, p.area.unit) },
    ...(p.secondaryArea ? [{ label: p.secondaryArea.label, value: formatArea(p.secondaryArea.value, p.secondaryArea.unit) }] : []),
    { label: "Location", value: `${p.location.locality}, ${p.location.district}` },
    ...(p.specs ?? []),
    { label: "Listed", value: formatDate(p.listedOn) },
    { label: "Property ID", value: p.id },
  ];

  return (
    <>
      <PageHero
        compact
        eyebrow={`${cat.title} · ${p.location.city}`}
        title={[p.title]}
        crumbs={[{ label: "Properties", href: "/properties" }, { label: cat.title, href: `/properties?category=${cat.id}` }, { label: p.id }]}
        intro={
          <span className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <span className="flex items-center gap-1.5">
              <MapPin className="size-4 text-gold-soft" aria-hidden /> {p.location.locality}, {p.location.city}, {p.location.state}
            </span>
            <AvailabilityTag value={p.availability} />
            {p.isDemo && <DemoBadge>Demo listing</DemoBadge>}
          </span>
        }
      />

      <div className="bg-ivory pb-28 pt-12 sm:pt-16 lg:pb-24">
        <Container>
          {p.isDemo && (
            <p className="mb-10 flex gap-3 border-l-2 border-terracotta bg-terracotta/[0.07] px-4 py-3 text-sm leading-relaxed text-heritage">
              <Info className="mt-0.5 size-4 shrink-0 text-terracotta" aria-hidden />
              <span>
                <strong className="font-semibold">This is a demonstration listing.</strong> It shows how a property will be presented on this site. The
                price, size, availability, amenities and photographs are illustrative and do not describe a real property on offer.
              </span>
            </p>
          )}

          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Main column */}
            <div className="min-w-0 lg:col-span-8">
              <PropertyGallery images={p.images} title={p.title} />

              <Reveal className="mt-12">
                <h2 className="font-serif text-3xl text-forest sm:text-4xl">About this property</h2>
                <div className="mt-5 space-y-4 text-[1.05rem] leading-relaxed text-ink-soft">
                  {p.description.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              </Reveal>

              <Reveal className="mt-12">
                <h2 className="font-serif text-3xl text-forest">Key details</h2>
                <dl className="mt-6 grid gap-px border border-sand bg-sand sm:grid-cols-2">
                  {facts.map((f, i) => (
                    <div
                      key={f.label}
                      className={cn("flex items-baseline justify-between gap-4 bg-cream px-5 py-4", i === facts.length - 1 && facts.length % 2 === 1 && "sm:col-span-2")}
                    >
                      <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-heritage/75">{f.label}</dt>
                      <dd className="text-right font-medium text-charcoal">{f.value}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>

              {p.amenities.length > 0 && (
                <Reveal className="mt-12">
                  <h2 className="font-serif text-3xl text-forest">Amenities &amp; features</h2>
                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {p.amenities.map((a) => (
                      <li key={a} className="flex items-center gap-3 text-charcoal">
                        <span className="grid size-6 shrink-0 rotate-45 place-items-center border border-gold/70">
                          <Check className="size-3 -rotate-45 text-gold-deep" strokeWidth={2} aria-hidden />
                        </span>
                        {a}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              )}

              <Reveal className="mt-12">
                <h2 className="font-serif text-3xl text-forest">Documentation</h2>
                {p.documentation.length > 0 ? (
                  <ul className="mt-6 space-y-3">
                    {p.documentation.map((d) => (
                      <li key={d.label} className="flex gap-3 border border-sand bg-cream p-4">
                        <FileText className="mt-0.5 size-5 shrink-0 text-gold-deep" strokeWidth={1.4} aria-hidden />
                        <span>
                          <span className="block font-semibold text-forest">{d.label}</span>
                          <span className="text-sm text-ink-soft">{d.detail}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-5 flex gap-3 border border-sand bg-cream p-5 text-sm leading-relaxed text-ink-soft">
                    <FileText className="mt-0.5 size-5 shrink-0 text-gold-deep" strokeWidth={1.4} aria-hidden />
                    Documentation details are shared on request once an enquiry is made. We recommend every buyer independently verifies title, approvals and
                    registration with their own legal adviser before any transaction.
                  </p>
                )}
              </Reveal>

              <Reveal className="mt-12">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <h2 className="font-serif text-3xl text-forest">Location</h2>
                  <a href={mapsDirectionsHref(p.location.mapQuery)} target="_blank" rel="noopener noreferrer" className="link-underline text-sm font-semibold text-forest">
                    Open in Google Maps
                  </a>
                </div>
                <p className="mt-2 text-sm text-ink-soft">
                  {p.location.locality}, {p.location.city}, {p.location.district} district. {p.isDemo ? "Map shows the general area only." : "Exact location shared on enquiry."}
                </p>
                <div className="relative mt-5 aspect-[16/9] overflow-hidden border border-sand bg-sand-soft">
                  <iframe
                    title={`Map of ${p.location.locality}`}
                    src={mapsEmbedSrc(p.location.mapQuery)}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="absolute inset-0 h-full w-full border-0"
                  />
                </div>
              </Reveal>
            </div>

            {/* Sticky enquiry sidebar */}
            <aside className="lg:col-span-4" aria-label="Price and enquiry">
              <div className="lg:sticky lg:top-24">
                <div className="relative border border-gold/40 bg-cream p-6 sm:p-8" id="enquire">
                  <span aria-hidden className="absolute -top-px left-8 h-px w-16 bg-gold" />
                  <p className="eyebrow text-gold-deep">{p.price.type === "fixed" ? "Asking price" : "Price"}</p>
                  <p className="mt-2 font-serif text-4xl text-forest">{formatPrice(p)}</p>
                  {p.price.type === "fixed" && p.price.negotiable && <p className="mt-1 text-sm text-ink-soft">Negotiable</p>}
                  {p.isDemo && <p className="mt-1 text-xs text-terracotta-deep">Illustrative figure — demonstration listing</p>}

                  <div className="mt-6 grid grid-cols-2 gap-3">
                    <a
                      href={wa ?? "#property-enquiry"}
                      target={wa ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="flex min-h-12 items-center justify-center gap-2 bg-forest text-xs font-semibold uppercase tracking-[0.14em] text-cream hover:bg-forest-deep"
                      title={wa ? undefined : "WhatsApp number not configured yet"}
                    >
                      <WhatsAppIcon className="size-4 text-gold-soft" /> WhatsApp
                    </a>
                    <a
                      href={tel ?? "#property-enquiry"}
                      className="flex min-h-12 items-center justify-center gap-2 border border-forest/30 text-xs font-semibold uppercase tracking-[0.14em] text-forest hover:bg-forest hover:text-cream"
                      title={tel ? undefined : "Phone number not configured yet"}
                    >
                      <Phone className="size-4" strokeWidth={1.6} aria-hidden /> Call
                    </a>
                  </div>

                  <div className="mt-8 border-t border-sand pt-8" id="property-enquiry">
                    {sold ? (
                      <p className="text-sm leading-relaxed text-ink-soft">
                        This property has been sold. <a href={ENQUIRY_FALLBACK_HREF} className="font-semibold text-forest underline underline-offset-4">Tell us what you are looking for</a> and we will suggest similar options.
                      </p>
                    ) : (
                      <>
                        <h2 className="mb-6 font-serif text-2xl text-forest">Enquire about this property</h2>
                        <PropertyEnquiryForm propertyId={p.id} propertyTitle={p.title} />
                      </>
                    )}
                  </div>
                </div>
              </div>
            </aside>
          </div>

          {similar.length > 0 && (
            <section className="mt-24" aria-label="Similar properties">
              <h2 className="font-serif text-4xl text-forest">Similar properties</h2>
              <ul className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {similar.map((s) => (
                  <li key={s.id}>
                    <PropertyCard property={s} />
                  </li>
                ))}
              </ul>
            </section>
          )}
        </Container>
      </div>

      {/* Mobile action bar */}
      {!sold && (
        <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 gap-px border-t border-gold/40 bg-gold/40 lg:hidden">
          <a href="#property-enquiry" className="flex min-h-14 items-center justify-center bg-forest text-xs font-semibold uppercase tracking-[0.16em] text-cream">
            Enquire Now
          </a>
          <a
            href={wa ?? "#property-enquiry"}
            target={wa ? "_blank" : undefined}
            rel="noopener noreferrer"
            className="flex min-h-14 items-center justify-center gap-2 bg-cream text-xs font-semibold uppercase tracking-[0.16em] text-forest"
          >
            <WhatsAppIcon className="size-4" /> WhatsApp
          </a>
        </div>
      )}
    </>
  );
}
