# Erode X-Ray — Visitor Website

A React visitor website for Erode X-Ray, built with Create React App, React 19, Framer Motion and Lucide icons.

## Current project scope

- Premium single-page visitor website with responsive layouts.
- Six service categories: Home Visit, Clinic, OT, ICU/Bedside, Factory and Pet Clinic.
- Appointment enquiry form with client-side validation and WhatsApp hand-off.
- Hospital / clinic partnership enquiry section.
- FAQ, contact, service-area and visitor information sections.
- SEO metadata, structured data, Open Graph/Twitter metadata, sitemap and robots generation.
- No database, backend or admin dashboard. Enquiries are handed to the team through WhatsApp; submitting the form does not confirm an appointment.

## Business details currently configured

- Website: https://erodexray.com
- Call: +91 98427 99800
- WhatsApp: +91 98427 38800
- Service area: Erode and nearby districts, Tamil Nadu, India

The business email, exact street address, confirmed operating hours and exact map embed are intentionally not fabricated. Add them in `src/data/site.js` after the business owner confirms the details.

## Requirements

- Node.js 18 or newer (Node 20 LTS recommended)
- npm 9 or newer

## Run locally

```bash
npm ci
npm start
```

Open http://localhost:3000.

## Test and production build

```bash
npm test -- --watchAll=false
npm run build
```

The production build runs `scripts/generate-seo.js` after Create React App finishes. `.env.production` sets the public canonical origin to `https://erodexray.com`, so the build injects canonical, hreflang and social URLs and generates `build/sitemap.xml` and `build/robots.txt`.

If the domain changes, update `REACT_APP_SITE_URL` in `.env.production` before building. It must be an HTTPS origin, for example `https://example.com` (no path or trailing slash required).

## Deploy to Vercel

1. Import the project folder/repository into Vercel.
2. Vercel reads `vercel.json`; the build command is `npm run build` and the output directory is `build`.
3. Keep the production domain set to `erodexray.com` and `www.erodexray.com` as required by your domain preference. Set one as the primary domain and configure the other to redirect in Vercel.
4. If you override build environment variables in Vercel, set `REACT_APP_SITE_URL=https://erodexray.com` for Production, Preview and Development as appropriate. Preview deployments should ideally use their own canonical policy rather than indexing preview URLs.
5. After deployment, open the production URL and test the phone, WhatsApp, appointment and partnership links on desktop and mobile.
6. Submit `https://erodexray.com/sitemap.xml` in Google Search Console after verifying domain ownership.

`vercel.json` adds baseline response headers: MIME sniffing protection, a strict-origin referrer policy, disabled camera/microphone/geolocation permissions, and same-origin framing. It also enables long-lived immutable caching for CRA's fingerprinted `/static/` assets.

## Safe replacement workflow

1. Keep a backup of the currently deployed project before replacing files.
2. Extract the complete ZIP while preserving the `Erodex-ray-main` project folder.
3. In the project root (the folder containing `package.json`), run `npm ci`.
4. Run `npm test -- --watchAll=false` and `npm run build`.
5. Deploy the tested project to Vercel. Do not upload only the `src` folder; the complete project, public assets, scripts and configuration are required.

## Project structure

```text
public/                 Static HTML, icons, manifest and crawler files
scripts/                Post-build SEO generation
src/components/         Page sections and reusable UI components
src/data/               Business, service, navigation and FAQ content
src/assets/images/      Website image assets
src/hooks/              Reusable React hooks
src/utils/              WhatsApp and form validation helpers
vercel.json             Vercel build and response-header configuration
.env.production         Public production canonical URL
```

## Important content and operational notes

- Confirm service availability, location coverage and appointment details with the Erode X-Ray team before promising a visit.
- The appointment form opens WhatsApp with the enquiry text; the visitor must send that message.
- Do not collect or request sensitive medical records through the website enquiry form.
- Do not add a public admin login or pretend to persist enquiries without an approved secure backend/storage decision.
- Confirm the business email, street address, opening/service hours, map pin and any professional credentials before publishing them.
