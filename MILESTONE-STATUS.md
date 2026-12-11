# Erode X-Ray milestone status

## Milestone 0 — Existing source audit

**Status: Complete**

- Confirmed React/Create React App project structure.
- Identified existing homepage sections, six service categories, WhatsApp appointment enquiry, partnership enquiry, FAQ, contact, SEO generator and image assets.
- Confirmed there is no database or backend in the supplied source.
- Identified unconfirmed business details (email, exact address, hours and map embed) and retained them as unconfirmed rather than inventing values.

## Milestone 1 — Website foundation

**Status: Implemented; verification pending**

- Added Vercel build/output configuration and baseline response security headers.
- Added production canonical origin for `https://erodexray.com` so the SEO post-build step can generate canonical URLs, sitemap and robots output.
- Improved mobile-menu Escape-key behavior so keyboard focus returns to the menu toggle.
- Strengthened visible keyboard focus styling and added a 320px minimum layout width safeguard.
- Rewrote project documentation with setup, testing, build, deployment and safe replacement instructions.

## Remaining milestones

- Milestone 2: Patient appointment enquiry UX and validation review.
- Milestone 3: Hospital/clinic partnership enquiry review.
- Milestone 4: Premium website experience and content polish.
- Milestone 5: SEO and performance audit.
- Milestone 6: Cross-device, accessibility, form and production-build verification.
- Milestone 7: Vercel deployment and live-domain verification.

## Explicitly out of scope for the current no-database decision

A persistent admin dashboard, user accounts and stored enquiry management are not included. They require a secure backend or approved external storage and a separate decision.
