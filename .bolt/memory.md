# Project memory

## Product intent & audience

- Next.js (static export) e-commerce project ("besegem") selling custom magnetic aquarium/reptile mesh lids, priced by dimensions with optional feeding window; free worldwide shipping.
- Architecture: static Next.js site + Cloudflare Worker (`worker/index.ts`) handling `/api/*` (Stripe checkout + order lookup); all other routes serve static assets from `./out` via `ASSETS` binding.
- 4-issue planned feature series; Issues 1 (pricing lib) and 2 (worker entry) are complete. Issues 3–4 remain, likely UI/worker integration.

## Brand personality & voice

- Helpful, customer-facing copy (oversize orders prompt contact for custom quotes; "Payment service is not configured" when Stripe key absent).

## Visual design & UX direction

- No visual design decisions recorded yet; `app/` and `components/` remain untouched.
- Implied flows: checkout redirects to Stripe-hosted session; success lands on `/order?session_id={CHECKOUT_SESSION_ID}`; cancel returns to `/products/magnetic-aquarium-mesh-lid`. Phone number collection enabled; shipping address limited to a 31-country allowlist (US, CA, GB, AU/NZ, EU majors, JP, SG, KR, HK, TW, MY, AE, IL, MX, BR).

## Decisions, constraints & rationale

- `lib/pricing.ts`: pure, zero-dependency TypeScript (no imports) so it can be shared with the Worker; imported directly as `../lib/pricing` from `worker/index.ts`.
- Pricing: perimeter-based linear interpolation, MIN 2990¢ @ 600mm → MAX 12900¢ @ 5200mm; feeding window flat 400¢; free worldwide shipping. Dimension limits: MIN_SIDE_MM 150, short side ≤600, long side ≤2000; error codes `TOO_SMALL`, `OVERSIZE`, `INVALID`. Supports mm/cm/in inputs; sides normalized via min/max. `formattedTotal` is USD style (`$29.90`).
- Worker (Issue 2): native `fetch` + `URLSearchParams` only, zero new packages, no Node-only APIs; local `Env` interface (`STRIPE_SECRET_KEY?`, `ASSETS`) avoids `@cloudflare/workers-types`.
- Server recomputes price via `calculateMeshLidQuote` (client price never trusted); quantity validated as integer 1–20 (default 1).
- `POST /api/checkout` returns 400 `{ error, errorCode }` for invalid quotes, 500 `{ error: 'Payment service is not configured.' }` without key; Stripe session includes `mode=payment`, phone collection, $0 fixed shipping rate ("Free Worldwide Shipping"), product name `Custom Magnetic Aquarium Mesh Lid ({long}×{short} mm)`, and full spec metadata (dimensions, cents breakdown, quantity).
- `GET /api/order` validates `session_id` against `/^cs_[a-zA-Z0-9_]+$/` and returns only sanitized fields (status, paymentStatus, amountTotalCents, currency, createdAt, customer name/email, shipping city/state/postal/country, parsed specs).
- Fallback route: `env.ASSETS.fetch(request)`.
- Hard constraints: never modify `next.config.mjs`, `wrangler.jsonc`, `package.json`, `pnpm-lock.yaml`, `lib/pricing.ts`, `app/`, `components/`; no new packages; issues done one at a time. (`wrangler.jsonc` was explicitly allowed to change for Issue 2 only.)
- `wrangler.jsonc` now has `"main": "worker/index.ts"` and `assets: { directory: "./out", binding: "ASSETS" }`; name/compatibility_date unchanged.
- Verification gate: `pnpm run build` (static export) must succeed; Issue 2 build passed.

## Open questions & assumptions

- Issues 3–4 not yet defined (likely frontend integration: checkout button on product page and `/order` confirmation page consuming the new API routes).
- `STRIPE_SECRET_KEY` not yet set anywhere; live checkout flow untested (no key/deployed Worker in this environment).
- Shipping country allowlist (31 countries) is the current "major worldwide destinations" set; may need expansion.
- Order page must sanitize/derive display data from the `/api/order` response; exact UI copy TBD.