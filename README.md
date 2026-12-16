# DigiStallion website

Coded website for [digistallion.uk](https://digistallion.uk): a UK ecommerce growth and digital marketing agency.
Built from the DigiStallion Website Development Brief and the Initial Assignment (design Direction A, "Operator").

## Stack

- **Next.js 16** (App Router, React 19, TypeScript), exported as a **static site**
- **Tailwind CSS 4** for styling, design tokens in `src/app/globals.css`
- Self-hosted fonts (Manrope, Inter, JetBrains Mono) via `next/font`
- No database and no Node.js server needed: Hostinger serves plain HTML, CSS and JS

## Run it locally

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

## Build and deploy to Hostinger

```bash
npm run deploy
```

This builds the site and force-pushes the static files from `out/` to the **`deploy`** branch on GitHub.
Hostinger is connected to that branch (hPanel > Advanced > Git, install path empty = `public_html`),
so press **Deploy** there (or use the auto-deploy webhook) to put the new version live.
Never edit files in `public_html` by hand: the next deploy overwrites them.

## Where things live

| What | File |
| --- | --- |
| Site settings, menu, company details | `src/content/site.ts` |
| The six service verticals | `src/content/services.ts` |
| Solution pages (customer problems) | `src/content/solutions.ts` |
| Projects / Managed Services / Dedicated Resources | `src/content/models.ts` |
| Home page | `src/app/page.tsx` |
| Header, footer, cookie banner | `src/components/` |
| Colours and fonts | `src/app/globals.css` |
| Sitemap (add each new page) | `src/app/sitemap.ts` |
| Server rules, redirects, caching | `public/.htaccess` |

To hide a service everywhere until it is ready to sell, set `ready: false` in `services.ts`.

## Staging and SEO

`NEXT_PUBLIC_SITE_ENV=staging` (the default) adds `noindex` to every page and blocks crawlers in `robots.txt`.
Set it to `production` only after go-live approval.

## Tracking and cookies

Google Tag Manager loads **only after** a visitor accepts analytics or marketing cookies, and Google
Consent Mode v2 signals are sent with every choice. Set `NEXT_PUBLIC_GTM_ID` in `.env.local`.
Conversion events can be pushed with `trackEvent()` from `src/components/CookieConsent.tsx`.

## Status

- [x] Home page (all 10 sections from the brief)
- [ ] Inner pages: Services, Solutions, How We Work, About, Contact, Free Audit, Book a Consultation, legal pages
- [ ] Official logo (a text wordmark is used until the logo files are shared)
- [ ] Company details in `site.ts` (name, number, VAT, address, email, phone)
- [ ] Enquiry form to GoHighLevel, booking calendar, Turnstile spam protection
- [ ] GA4 / GTM IDs and Search Console

## Content rules (from the brief)

British English. No invented testimonials, client logos, case studies, statistics or partner badges.
No prices until approved.
