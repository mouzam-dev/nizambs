# Nizam Business Solutions — Website

Marketing site for **Nizam Business Solutions (NBS)**, a Hyderabad-based technology company that
runs IT for growing businesses and supplies the business software they run on.

All content on the site is taken from the supplied company profile
(`Nizam-Business-Solutions-Company-Profile.pdf`) and the brand mark (`NBS LOGO.jpg`).

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 15.5 (App Router, React 19, TypeScript strict) |
| Styling | Tailwind CSS v4 (CSS-first `@theme` tokens in `app/globals.css`) |
| Fonts | Plus Jakarta Sans (display) + Inter (body), self-hosted in `app/fonts` via `next/font/local` |
| Icons | Hand-authored inline SVG set (`components/Icon.tsx`) — no icon dependency |
| Runtime deps | `next`, `react`, `react-dom` only |

## Commands

```bash
npm run dev
```

```bash
npm run build
```

Do not run `next build` while `next dev` is running — they share `.next` and the dev server will
start throwing `__webpack_modules__` errors until restarted.

Production build: 32 prerendered routes, ~102 kB shared First Load JS.

## Brand

Palette is taken from the logo and the brochure's own fills:

| Token | Value | Source |
| --- | --- | --- |
| `ink-900` | `#08192f` | brochure darkest navy |
| `ink-800` / `brand-800` | `#0e2a52` | brochure navy |
| `brand-600` | `#14539e` | logo blue |
| `accent-400` | `#9fb7d6` | brochure light steel blue (on-dark highlight) |
| `steel-600` | `#3a3a3c` | charcoal half of the NBS monogram |

The supplied logo is a square JPG of the full stacked lockup. `components/Logo.tsx` exposes two
variants: `LogoMark` (CSS-cropped to just the NBS monogram, used in the header) and `LogoFull`
(the whole lockup, used on About and in the footer on a white panel).

## Structure

```
app/
  layout.tsx              Root shell, fonts, SEO metadata, Organization JSON-LD
  page.tsx                Home — hero (the two halves of the business), pillars, about,
                          6 services, popular apps, why NBS, process, engagement models, FAQ
  services/               Catalogue grouped into the profile's 3 service families
  services/[slug]/        6 statically generated service pages + Service JSON-LD
  products/               Product range with a category filter
  products/[slug]/        111 statically generated platform pages + SoftwareApplication JSON-LD
  about/                  Who we are, mission/vision, pillars, why NBS, how we work, engagement
  contact/                Enquiry form + office, phone, email
  legal/[slug]/           Privacy, Terms
  api/contact/route.ts    Form endpoint: validation + honeypot (delivery not yet wired)
  sitemap.ts, robots.ts   SEO plumbing
components/               Header (services + products mega menus), Footer, PageHero, Cards,
                          ProductsExplorer, CtaBand, Faq, Reveal, Logo, Icon, ui primitives
lib/site.ts               Company name, phones, email, address, nav, headline figures, pillars
lib/services.ts           6 IT service families (single source of truth)
lib/products.ts           111 product platforms (single source of truth); exports productCount and
                          popularProducts so counts and highlights never go stale
                          number quoted across the site can never go stale
lib/content.ts            Why NBS, process, engagement models, buying/deployment models, FAQs
lib/icons.ts              IconKey union
```

## Content model

**6 IT service families**, grouped as in the profile:

- *Managed IT and Cloud* — Managed IT & Support · Cloud & Hosting
- *Software, Data and AI* — Software & Applications · Data, AI & Automation
- *Infrastructure and Security* — Infrastructure & Networking · Cybersecurity & Compliance

**111 product platforms** across 17 categories.

The original 17 enterprise platforms (Business Operations, Industry Platforms,
Digital Platforms) plus 94 ready-made app templates imported from the
`100 Products` brief folder, grouped by vertical (Food & Grocery, Fintech,
E-commerce, Transport, Home Services, Health, Education, Religious, Lifestyle,
Business Tools, Real Estate, Travel, Events, Jobs).

Twelve are flagged `popular: true` and are the ones shown on the home page,
in the mega menu, the footer and the 404 page

Adding a service to `lib/services.ts` or a product to `lib/products.ts` automatically creates its
detail page, its mega-menu and footer entries, its sitemap row and its contact-form option.

## Customising

- **Brand colours / type scale** — `@theme` block at the top of `app/globals.css`.
- **Company name, phones, email, address, nav, figures** — `lib/site.ts`.
- **Logo** — replace `public/nbs-logo.jpg`; adjust the `CROP` fractions in `components/Logo.tsx`
  if the new artwork frames the monogram differently.

## Before going live

1. Confirm `site.url` in `lib/site.ts` (`https://www.nizambs.com`) — it drives `metadataBase`,
   canonical URLs, the sitemap and JSON-LD.
2. Wire `app/api/contact/route.ts` to a real destination (email, CRM or ticketing). It currently
   validates and logs only — nothing is transmitted anywhere.
3. Add the full street address to `site.address` if you want a complete `PostalAddress` in the
   structured data; only city/region/country were in the profile.
4. Add an OG image at `app/opengraph-image.png` (1200×630) for link previews.
5. A vector logo (SVG/AI) would render more crisply than the JPG, especially the header mark.

## Accessibility & SEO

Skip link, focus-visible rings, semantic landmarks, breadcrumbs, `aria-expanded` on all
disclosures, and `prefers-reduced-motion` honoured globally. Per-page metadata, Organization /
Service / SoftwareApplication JSON-LD, sitemap and robots are generated at build time.
