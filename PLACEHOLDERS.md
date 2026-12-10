# Before launch — placeholders to replace

The site deliberately invents nothing about the business. These items are placeholders and must be supplied by
Harshit Constructions.

## Contact details — `src/config/site.ts`

- [ ] `contact.phone` — public phone number
- [ ] `contact.whatsapp` — WhatsApp number, digits only with country code (e.g. `919876543210`)
- [ ] `contact.email` — enquiries email address
- [ ] `office.addressLines`, `office.postalCode` — office address
- [ ] `office.mapQuery` — the office address or Google Maps place name (the map centres on Lucknow until then)
- [ ] `hours` — office hours
- [ ] `social.instagram`, `social.facebook` — profile URLs (icons stay disabled until set)
- [ ] `siteUrl` / `NEXT_PUBLIC_SITE_URL` — the live domain
- [ ] `demoMode` — set to `false` once listings, photos and testimonials below are real

## Enquiry delivery — `.env.local`

- [ ] `ENQUIRY_WEBHOOK_URL` (required on serverless hosting) and/or the local store — see README → *Enquiry forms*
- [ ] Send a test enquiry from each form and confirm it arrives

## Content

- [ ] **Listings** — `src/data/properties.ts`: replace every `HC-DEMO-…` listing with real, verified listings
      (`isDemo: false`). Only state prices, areas, availability and documentation you can confirm.
- [ ] **Photographs** — `src/data/images.ts`: replace Unsplash stand-ins with the company's own photography and set
      `demo: false` (see PHOTO-CREDITS.md).
- [ ] **Testimonials** — `src/data/testimonials.ts`: replace samples with real client words, used with the client's
      permission (`sample: false`). Remove the section if none are available yet.
- [ ] **Gallery** — `src/data/gallery.ts`: real projects only.
- [ ] **Heritage timeline** — `src/components/home/Legacy.tsx` (`legacyTimeline`): the milestones are written without
      dates. Add exact years only if the family confirms them.
- [ ] **UP map** — `src/data/locations.ts`: keep only districts where the company actually works.

## Legal

- [ ] Have `/privacy-policy` and `/terms` reviewed and completed by a lawyer.
- [ ] If any project is RERA-registered, add the registration number to that listing's `documentation` — never on
      an unregistered project.
