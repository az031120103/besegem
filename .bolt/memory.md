# Project memory

## Product intent & audience

- Next.js (static export) e-commerce project ("besegem") selling custom magnetic aquarium/reptile mesh lids, priced by dimensions with optional feeding window; free worldwide shipping.
- Architecture: static Next.js site + Cloudflare Worker (`worker/index.ts`) handling `/api/*` (Stripe checkout + order lookup); all other routes serve static assets from `./out` via `ASSETS` binding.
- 4-issue planned feature series; Issues 1–3 complete (pricing lib, worker entry, frontend order box/integration). Issue 4 remains.

## Brand personality & voice

- Helpful, customer-facing copy: oversize orders prompt contact via email link (plus About page link) for custom quotes; "Payment service is not configured" when Stripe key absent; "Redirecting to Stripe…" during checkout handoff.

## Visual design & UX direction

- Issue 3 UI: `components/mesh-lid-order-box.tsx` lives in the product page hero (`components/magnetic-aquarium-mesh-lid-page.tsx`), anchor `#order-calculator`. Supports inches/cm/mm input, live price updates while typing, feeding-window toggle, quantity (up to 20).
- Oversize (>200×60 cm) disables checkout and shows a callout with contact-us email + About link; too-small/empty inputs show short inline messages.
- Product page hero shows "Starting price $29.90" with a "Price Your Lid" button that smooth-scrolls to the calculator; all Amazon links/badges and the old $23.90 price removed; structured data uses AggregateOffer ($29.90–$133.00).
- Checkout redirects to Stripe-hosted session; success lands on `/order?session_id={CHECKOUT_SESSION_ID}`; cancel returns to `/products/magnetic-aquarium-mesh-lid`. Phone collection enabled; shipping address limited to a 31-country allowlist (US, CA, GB, AU/NZ, EU majors, JP, SG, KR, HK, TW, MY, AE, IL, MX, BR).

## Decisions, constraints & rationale

- `lib/pricing.ts`: pure, zero-dependency TypeScript (no imports) so it can be shared with the Worker; imported directly as `../lib/pricing` from `worker/index.ts`.
- Pricing: perimeter-based linear interpolation, MIN 2990¢ @ 600mm → MAX 12900¢ @ 5200mm; feeding window flat 400¢; free worldwide shipping. Limits: MIN_SIDE_MM 150, short side ≤600, long side ≤2000; error codes `TOO_SMALL`, `OVERSIZE`, `INVALID`. Supports mm/cm/in inputs; sides normalized via min/max. `formattedTotal` is USD style (`$29.90`).
- Worker (Issue 2): native `fetch` + `URLSearchParams` only, zero new packages, no Node-only APIs; local `Env` interface avoids `@cloudflare/workers-types`.
- Server recomputes price via `calculateMeshLidQuote` (client price never trusted); quantity validated as integer 1–20 (default 1).
- `POST /api/checkout`: 400 `{ error, errorCode }` for invalid quotes, 500 without key; Stripe session includes `mode=payment`, phone collection, $0 fixed shipping rate ("Free Worldwide Shipping"), product name `Custom Magnetic Aquarium Mesh Lid ({long}×{short} mm)`, and full spec metadata.
- `GET /api/order` validates `session_id` against `/^cs_[a-zA-Z0-9_]+$/`, returns only sanitized fields (status, paymentStatus, amountTotalCents, currency, createdAt, customer name/email, shipping city/state/postal/country, parsed specs).
- `wrangler.jsonc`: `"main": "worker/index.ts"`, `assets: { directory: "./out", binding: "ASSETS" }`. Fallback route: `env.ASSETS.fetch(request)`.
- Hard constraints: never modify `next.config.mjs`, `wrangler.jsonc`, `package.json`, `pnpm-lock.yaml`, `lib/pricing.ts`, `worker/index.ts`, `app/`, `components/`; no new packages; issues done one at a time.
- Verification gate: `pnpm run build` (static export) must succeed; Issue 3 build passed.

## Open questions & assumptions

- Issue 4 not yet defined — likely the `/order` confirmation page consuming `/api/order` (must sanitize/derive display data; exact UI copy TBD).
- `STRIPE_SECRET_KEY` not yet set anywhere; live checkout handoff untested (needs deployed worker + key). UI, build, and code paths verified only.
- Shipping country allowlist (31 countries) may need expansion.
- Homepage/blog/header/footer untouched by Issues 1–3.