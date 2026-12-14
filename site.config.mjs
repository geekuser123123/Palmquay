/**
 * ============================================================================
 *  PALMQUAY — SITE & BUSINESS CONFIGURATION
 *  Single source of truth for the page, footer, structured data (JSON-LD),
 *  sitemap and canonical URLs.
 * ============================================================================
 *
 *  - `null` means "not provided yet". Required items show a marked placeholder
 *    on the page and are listed when you run `node build.mjs`.
 *  - `STRICT=1 node build.mjs` fails while required launch items are missing.
 *  - Nothing here is invented. Never add private data (EIN, home address).
 * ============================================================================
 */

export default {
  site: {
    url: 'https://palmquay401k.com', // custom domain (Cloudflare Registrar), no trailing slash
    googleSiteVerification: 'LxOy6ZUOVECz_G50ijhAmLbAMQaZWioxcyJdlC8w2XM', // Search Console HTML-tag "content" value
    locale: 'en_US',
    language: 'en-US',
  },

  business: {
    legalName: null, // PRIVATE — schema only, and only if different from publicName
    publicName: 'Palmquay',
    tagline: 'Solo & Self-Directed 401(k) Plan Support',
    publicNameConfirmed: true, // confirmed by owner: registered with the Florida Division of Corporations (Sunbiz)
    owner: null, // optional
    foundingYear: null,

    phone: '(786) 460-5530',
    phoneE164: '+17864605530',
    email: null, // optional — hidden until set; visitors use the contact form

    /**
     * "office": a staffed storefront office that receives clients during the
     * posted hours (Google Business Profile "Local store"). The address shows
     * on the site, the map appears and storefront schema is output ONLY once
     * streetAddress and postalCode are real. Until then, marked placeholders.
     */
    locationType: 'office',
    address: {
      streetAddress: '99 NW 183rd St', // real, staffed office — add suite if any
      addressLocality: 'North Miami Beach',
      addressRegion: 'FL',
      postalCode: '33169',
      addressCountry: 'US',
    },
    geo: null, // real coordinates of the office only
    serviceArea: ['Miami, FL'],

    hours: [
      { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '17:00' },
    ],
    hoursNote: 'Office meetings by appointment.',
    timeZoneLabel: 'Eastern Time',

    sameAs: [],
  },

  /** All confirmed by the owner. */
  services: {
    education: { offered: true },
    solo401k: { offered: true },
    planSetup: { offered: true },
    filing: { offered: true },
    recordkeeping: { offered: true },
    ongoing: { offered: true },
    consultation: { offered: true },
  },

  team: [],
  about: { story: null, professionalBackground: null },
  /**
   * Contact form — submissions are POSTed to an n8n Webhook (production URL,
   * https://…/webhook/…). The n8n workflow routes them (email, sheet, CRM) and
   * should answer with a redirect to `redirect_to` (the /thank-you/ page).
   * Until webhookUrl is set, the form shows a "not connected yet" notice and won't send.
   * See docs/N8N-FORM-SETUP.md.
   */
  form: { name: 'consultation', provider: 'n8n', webhookUrl: null },

  /**
   * Palmquay Clarity Session — paid one-on-one planning call (front end only).
   * null = not decided yet → a marked placeholder shows on the page.
   * Payments are NOT connected; the booking wizard sends a request only.
   */
  session: {
    name: 'Clarity Session',
    price: '$125',
    minutes: 15,
    host: 'Session led by a licensed attorney', // owner asked to show the role, not a name
    guarantee: 'Full refund if you’re not satisfied.',
    // n8n workflow "Clarity Session - Palmquay (GHL)": books the GHL appointment, charges the card, sends emails.
    // Live once that workflow is imported into n8n and set Active.
    bookingWebhookUrl: 'https://n8n.coreautomations.org/webhook/palmquay-clarity-ghl',
    // Card payment (Stripe Elements). Payments go to the Roth Academy Stripe account; the page says so under the card field.
    payment: {
      stripePublishableKey: 'pk_live_51UI6jT2eiso8i6zsDPPGW72Fkv3WuLxmNuhVmSulZSfksut4TlmHARwr5z2MybVM7RtuxtZR4bAUCdIpGMPPiIyN005Ld2TTyN', // public key, safe in the page
      amountCents: 12500, // $125.00 — the workflow charges this fixed amount
      processorName: 'Roth Academy', // the name that charges the card
    },
    /**
     * Live availability — n8n workflow "Check Slots GHL" (Webhook path: get-slots-ghl).
     * Production URL, e.g. https://<your-n8n-host>/webhook/get-slots-ghl. null = fixed weekday times.
     * The wizard POSTs { from_time, to_time, date, timezone } for the picked day and
     * expects { availableSlots: ["9:00 AM", …] } back.
     */
    slotsWebhookUrl: 'https://n8n.coreautomations.org/webhook/get-slots-ghl',
    slotsTimeZone: 'America/Chicago', // booking times are shown in the attorney's zone (Central), like the Roth Academy page
    slotsTimeZoneLabel: 'Central Time',
    // Same rules as the other sites on this webhook (e.g. the Roth Academy calendar):
    openDays: [1, 2, 4],               // Mon, Tue, Thu — the attorney's available days (0 = Sun … 6 = Sat)
    slotsSourceTimeZone: 'America/Chicago', // the zone the n8n workflow returns times in
    slotsWindow: ['09:30', '15:00'],   // daily window requested, in slotsSourceTimeZone
    // n8n "Manage Booking - Palmquay (Tax Academy CRM)": powers /manage-booking/ (cancel or reschedule, linked from booking emails).
    manageWebhookUrl: 'https://n8n.coreautomations.org/webhook/palmquay-crm-manage',
    /**
     * Hidden test page /session-crm-test/ (noindex, not linked, not in the sitemap):
     * the same booking form wired to the Tax Academy CRM workflows and the Stripe sandbox.
     * Empty stripePublishableKey = page not built. Remove this block after testing.
     */
    crmTest: {
      slotsWebhookUrl: 'https://n8n.coreautomations.org/webhook/palmquay-crm-slots',
      bookingWebhookUrl: 'https://n8n.coreautomations.org/webhook/palmquay-clarity-crm',
      stripePublishableKey: 'pk_test_51UI6ja2c0Q84dTy8JJT3865xKgK10bn2HvHDSVIzY8rFMFDHNEai9YXDRId8A37bdeET4Bgk11pWlepaxcHXwfs100LGKoYcxw', // Stripe TEST publishable key (public)
    },
  },
  analytics: { plausibleDomain: null },

  /** MEDIA — self-hosted, people-free imagery in src/assets/media/. */
  media: {
    // Pexels video 6345130 — drone past Brickell Key toward the Miami skyline at sunset (Pexels License)
    heroVideo: { webm: '/assets/media/hero.webm', mp4: '/assets/media/hero.mp4', poster: '/assets/media/hero-poster.webp' },
    // Additional hero videos (Pexels License, no identifiable people) — sources in docs/MEDIA.md
    videos: {
      skyline: { webm: '/assets/media/hero.webm', mp4: '/assets/media/hero.mp4', poster: '/assets/media/hero-poster.webp' },
      marina: { webm: '/assets/media/marina.webm', mp4: '/assets/media/marina.mp4', poster: '/assets/media/marina-poster.webp' }, // Pexels 11094699 (0–7 s)
      sunset: { webm: '/assets/media/sunset.webm', mp4: '/assets/media/sunset.mp4', poster: '/assets/media/sunset-poster.webp' }, // Pexels 11094699 (28–49 s)
      night: { webm: '/assets/media/night.webm', mp4: '/assets/media/night.mp4', poster: '/assets/media/night-poster.webp' }, // Pexels 19109601
    },
    // Stock photos from Pexels (Pexels License), no identifiable people — sources in docs/MEDIA.md
    images: {
      bay: { src: '/assets/media/bay.webp', pos: '50% 60%', alt: 'Palm-lined causeway and sailboats on Biscayne Bay at dusk' },
      downtown: { src: '/assets/media/downtown.webp', pos: '50% 45%', alt: 'Downtown Miami towers and palm trees under a blue sky' },
      causeway: { src: '/assets/media/causeway.webp', pos: '50% 55%', alt: 'Biscayne Bay and a palm-lined causeway under summer clouds' },
      park: { src: '/assets/media/park.webp', pos: '50% 50%', alt: 'Palm-filled bayfront park with Biscayne Bay and the downtown Miami skyline' },
      port: { src: '/assets/media/port.webp', pos: '50% 50%', alt: 'Miami skyline and the port channel under a violet sunset' },
      palms: { src: '/assets/media/palms.webp', pos: '50% 50%', alt: 'Tall palm trees framing a waterway with the Miami skyline in the distance' },
    },
  },
};
