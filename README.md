# Harshit Constructions — website

Real estate and construction website for **Harshit Constructions (HCA)**, Lucknow.
*Grounded in Trust. Built on Legacy.* · *विश्वास की विरासत, आपके सपनों का आशियाना।*

Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Motion and Lucide icons.

> **Status: demonstration content.** Listings, photographs and testimonials are clearly labelled placeholders, and
> contact details are unset. See [PLACEHOLDERS.md](PLACEHOLDERS.md) for everything to replace before launch.

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the production build
npm run lint
```

Copy `.env.example` to `.env.local` and fill in the values you need.

## Pages

| Route | What it is |
|---|---|
| `/` | Home: hero, legacy, categories, featured listings, land, build, UP map, why us, gallery, testimonials, enquiry |
| `/about` | Family story, timeline, philosophy, values, services |
| `/properties` | All listings with search, filters (type, location, budget, area, availability) and sorting — state is kept in the URL |
| `/properties/[id]` | Listing detail: gallery, key details, amenities, documentation, map, enquiry form, WhatsApp, similar properties |
| `/land-parcels` | Land services, land listings, buyer/seller process, landowner form |
| `/flats-homes` | Apartments and independent houses |
| `/build-your-home` | Construction services, process, design inspirations, gallery, construction form |
| `/gallery` | Filterable masonry gallery with lightbox and before/after slider |
| `/contact` | Buy / Sell / Build enquiry pathways, contact details, map, FAQ |
| `/privacy-policy`, `/terms` | Template legal text — **have these reviewed by a lawyer** |

## Where to edit things

| What | File |
|---|---|
| Phone, WhatsApp, email, office address, hours, social links, demo-mode notice | [`src/config/site.ts`](src/config/site.ts) |
| Menu and footer links | [`src/config/navigation.ts`](src/config/navigation.ts) |
| Property listings | [`src/data/properties.ts`](src/data/properties.ts) |
| Property categories (homepage "Discover") | [`src/data/categories.ts`](src/data/categories.ts) |
| Photographs | [`src/data/images.ts`](src/data/images.ts) — see [PHOTO-CREDITS.md](PHOTO-CREDITS.md) |
| Gallery | [`src/data/gallery.ts`](src/data/gallery.ts) |
| Testimonials | [`src/data/testimonials.ts`](src/data/testimonials.ts) |
| Uttar Pradesh map locations | [`src/data/locations.ts`](src/data/locations.ts) |
| Colours, fonts, patterns | [`src/app/globals.css`](src/app/globals.css) (`@theme`) and [`src/app/layout.tsx`](src/app/layout.tsx) |

Contact values that are still placeholders are written as `PLACEHOLDER("hint")`. The site shows them with a dotted
underline, and WhatsApp/Call buttons fall back to the enquiry form, so nothing fake is ever displayed. Replace a
placeholder with a plain string to switch it on everywhere:

```ts
phone: "+91 98765 43210",
whatsapp: "919876543210",
```

### Adding a property

Add an object to the `properties` array in `src/data/properties.ts`. The `Property` type documents every field.
Only include facts you can confirm:

- `price` — `{ type: "fixed", amount: 9500000 }` (in rupees) or `{ type: "on-request" }`.
- `documentation` — list only documents you have actually verified. Leave it empty and the page says documents are
  shared on request and should be independently verified.
- `isDemo` — set to `false` for real listings. Demo listings are labelled, kept out of the sitemap and marked `noindex`.

The page `/properties/<id>` is generated automatically (the id is lower-cased in the URL).

### Moving listings to a CMS

All pages read listings through the helpers at the bottom of `src/data/properties.ts`
(`getAllProperties`, `getPropertyById`, `getFeaturedProperties`, `getSimilarProperties`). To use a headless CMS
(Sanity, Strapi, Contentful, a Google Sheet…), make those helpers fetch from the CMS and map the response to the
`Property` type; mark the fetch with `"use cache"` and `cacheLife`/`cacheTag` so pages stay fast and can be
revalidated from a CMS webhook. Components do not need to change.

## Enquiry forms

All forms (contact, property enquiry, sell your land, build your home) are validated in the browser and again on the
server with the same schema ([`src/lib/enquiry-schema.ts`](src/lib/enquiry-schema.ts)), then POST to
[`/api/enquiry`](src/app/api/enquiry/route.server.ts). The route delivers each enquiry to:

| Variable | Effect |
|---|---|
| `ENQUIRY_WEBHOOK_URL` | Each enquiry is POSTed as JSON to this URL. Use a Zapier / Make / n8n / Google Apps Script / CRM webhook to email the team, post to WhatsApp Business, or add a row to a sheet. |
| `ENQUIRY_STORE` | Local file store, on by default. Set to `off` to disable. |
| `ENQUIRY_STORE_PATH` | File the local store appends to (one JSON object per line). Default `.data/enquiries.ndjson`. |

The local file store suits a normal Node server or VPS. **On serverless hosting (e.g. Vercel) the filesystem is
temporary — set `ENQUIRY_WEBHOOK_URL` there**, and set `ENQUIRY_STORE=off`.

If no destination accepts an enquiry, the visitor sees an honest message with the direct contact details instead of
a false "thank you". The route also has a hidden honeypot field against bots and a simple per-IP rate limit
(8 enquiries / 10 minutes per server instance).

## GitHub Pages

Every push to `main` is built and published by [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).
GitHub Pages serves static files only, so that build leaves out `/api/enquiry`. The forms say they are not connected
until you give them somewhere to send to: add a repository variable named `ENQUIRY_ENDPOINT` (Settings → Secrets and
variables → Actions → Variables) holding the URL of a form service that accepts JSON from the browser, such as
Formspree, then re-run the workflow.

## Accessibility and motion

- Semantic landmarks, skip link, visible focus states, labelled form fields with inline errors, keyboard-operable
  menus, dialogs, tabs, gallery lightbox (arrow keys) and before/after slider.
- Animation respects the operating system's *reduce motion* setting: entrance animations, parallax and autoplay are
  turned off or simplified.
- The intro loader shows once per browser session and is skipped for returning page views.

## SEO

Per-page titles and descriptions, canonical URLs, Open Graph/Twitter images, `RealEstateAgent` structured data,
`/sitemap.xml` and `/robots.txt`. Set `NEXT_PUBLIC_SITE_URL` to the live domain.
