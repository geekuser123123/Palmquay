# Palmquay: Website

A one-page site for Palmquay, which provides Solo and self-directed 401(k) plan support from an
office in North Miami Beach, Florida (serving Miami). It's static with no dependencies, built with Node and hosted on
**Cloudflare** (Workers static assets via `wrangler.jsonc`, or Pages).

## Quick start

```bash
node build.mjs          # builds ./dist; checks internal links; lists missing info
STRICT=1 node build.mjs # pre-launch check (fails while placeholders remain)
```

## Deploy to Cloudflare

**Workers (current setup):** Workers & Pages → Create → Import a repository → this repo.
Build command `npm run build`, deploy command `npx wrangler deploy`. `wrangler.jsonc` serves `./dist`.
Every push to the branch redeploys automatically.

**Pages (alternative):** Build command `node build.mjs`, output directory `dist`.

Security headers and redirects live in `src/static/_headers` and `src/static/_redirects`, which
are copied into `dist/` and applied by Cloudflare. After the first deploy, set `site.url` in
`site.config.mjs` to the live address (or custom domain) so canonicals, the sitemap and the form's
thank-you redirect are correct.

## Contact form (n8n)

The meeting form posts to an **n8n Webhook**, and the n8n workflow routes each submission
(email, sheet, CRM) and redirects the visitor to `/thank-you/`. Put the webhook's production URL
in `form.webhookUrl` in `site.config.mjs`. Until then the form shows a "not connected yet" notice
and won't send. Setup steps: `docs/N8N-FORM-SETUP.md`.

## Office

**99 NW 183rd St, North Miami Beach, FL 33169** (storefront office). Phone: **(786) 460-5530**.

## Structure

Pages: `/` home · `/self-directed-401k/` · `/self-directed-ira/` (education) · `/compare-plans/` ·
`/learn/` (knowledge library + FAQ) · `/about/` · `/contact/` (call-to-book / n8n meeting form) ·
`/clarity-session/` (standalone landing page with a 3-step booking-request wizard; no payments) ·
`/privacy-policy/`, `/terms/` and `/disclosures/` (Florida), plus `/thank-you/` and `404.html`.

Clarity Session price, length, host and guarantee are set in `site.config.mjs` → `session`
(placeholders show until then). Booking requests post to `session.bookingWebhookUrl`
(or the main form webhook); until one is set, the wizard tells visitors to call.

## Design

- **Palette:** midnight harbor `#0C1B26`, mango `#F4A93B` (buttons, dark text), palm green `#17704F`, mint `#8FDDB8`, sand `#F2E9DA`, shell `#FBF8F2`
- **Type:** Source Serif 4 (headings) and Inter (text), both self-hosted (SIL Open Font License)
- **Logo:** a rounded diamond with a palm leaning over a wooden quay above the water (`src/brand.mjs`) — unchanged, matches the Google Business Profile
- **Heroes:** background videos (skyline, marina, sunset bay, night skyline) on desktop; phones get poster images. Full-width photo sections with glass cards.

See `docs/` for the launch checklist, media sources, Search Console and Google Business Profile steps.
