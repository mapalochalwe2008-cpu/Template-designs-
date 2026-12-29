# NovaTemplates — Commercial Launch Checklist

Use this internal checklist before switching `STORE_CONFIG.mode` to `'live'` in `src/config/store.ts`. Keep `checkoutEnabled` and `downloadsEnabled` set to `false` until every required item below is confirmed.

## 1. Product & Deliverable Verification
- [ ] Decide whether the launch catalog remains **22 templates** or add the final 3 verified templates.
- [ ] Confirm **Brand Guide** deliverable format (`'PDF Guide'` or `'Canva Template & PDF'`) and set `STORE_CONFIG.delivery.brandGuideFormat`.
- [ ] Audit every actual Canva template share link for **Canva Free vs. Canva Pro** assets/fonts and update copy in `src/data/templates.ts`.
- [ ] Verify exact page counts, slide counts, and dimensions for all delivered templates.
- [ ] Replace illustrative CSS previews with real Canva screenshots via `template.previewImage` in `src/data/templates.ts` as screenshots become available.
- [ ] (Optional) Swap `/public/media/novatemplates-hero-film.mp4` with live-action footage and optionally provide a smaller `.webm` via `HERO_VIDEO_SOURCES.webm`.

## 2. Pricing, Legal & Business Identity
- [ ] Set confirmed bundle `amount` and ISO `currency` (e.g., `'USD'`, `'EUR'`, `'GBP'`) in `src/config/store.ts`.
- [ ] Confirm `business.legalName`, `business.country`, `business.supportEmail`, and `business.responseWindow`.
- [ ] Confirm digital-goods `policies.refundWindowDays` and `policies.lastUpdated`.
- [ ] Have legal counsel review final Licensing, Privacy, and Terms copy in `src/components/PolicyModal.tsx` and `src/data/templates.ts`.
- [ ] Confirm tax/VAT handling for international digital sales (Merchant-of-Record platforms such as Paddle or Lemon Squeezy simplify this; Stripe requires Stripe Tax setup).

## 3. Payments, Fulfillment & Mailing List Backend
- [ ] Select payment provider supported in the operating country and store API keys strictly as server-side environment secrets (see `.env.example`).
- [ ] Implement server-side checkout creation and signed webhook verification (`PAYMENT_WEBHOOK_SECRET`) to deliver Canva template access links only after verified payment.
- [ ] Never expose private download URLs or Canva template links in client-side source code.
- [ ] Connect Launch Dispatch email submissions (`src/components/NewsletterSection.tsx`) to a real mailing-list backend with double opt-in and unsubscribe handling, then set `STORE_CONFIG.newsletter.mode = 'connected'`.

## 4. Domain, SEO & Launch QA
- [ ] Attach the production domain over HTTPS and add `VITE_SITE_URL`.
- [ ] Add `public/sitemap.xml` referencing the live canonical domain and verify indexing in Google Search Console.
- [ ] Confirm OpenGraph/Twitter social share previews render cleanly on real URLs.
- [ ] Run a real end-to-end test purchase (sandbox + low-value live check), webhook delivery test, refund test, and mobile/desktop browser verification before announcing launch.
