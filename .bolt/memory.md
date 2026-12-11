# Project memory

## Product intent & audience

- Next.js (static export) e-commerce project ("besegem") selling custom magnetic aquarium/reptile mesh lids, priced by dimensions with optional feeding window; free worldwide shipping.
- Architecture: static Next.js site + Cloudflare Worker (`worker/index.ts`) handling `/api/*` (Stripe checkout + order lookup); all other routes serve static assets from `./out` via `ASSETS` binding.
- 4-issue planned feature series — **all 4 issues complete** (pricing lib, worker, product-page order box, `/order` status page).

## Brand personality & voice

- Helpful, customer-facing copy: oversize orders prompt contact via email link; "Payment service is not configured" when Stripe key absent; "Redirecting to Stripe…" during handoff; order page uses Paid/Pending/Unpaid badge language, "Look up another order", "Order Another Lid", "Need Help?" links.

## Visual design & UX direction

- Order page (`app/order/page.tsx` + `components/order-status-view.tsx`): metadata title "Order Status | BESEGEM", `robots: { index: false, follow: false }`; wrapped in the site's standard header/footer container.
- Client component reads `session_id` from `window.location.search` via URLSearchParams (no server-side searchParams, keeping static export clean); auto-fetches on mount when present.
- Manual lookup form: customer pastes Order ID, client validates it starts with `cs_`, updates URL query string, then fetches.
- Success card: payment status badge, formatted order timestamp, order ID with one-click Copy button, Custom Lid Specs (mm/cm dims, perimeter, Feeding Window Included/No, quantity), Payment Summary (USD total + "Free Worldwide Shipping $0.00" line), Customer & Shipping Summary (name, email, city/state/postal/country), nav links to product page and support/about.
- Error state: inline card with retry/reset action and support contact link; loading state uses a clean indicator.
- Product page hero (unchanged): "Starting price $29.90" + smooth-scroll "Price Your Lid" to `#order-calculator`; oversize shows contact-us callout.

## Decisions, constraints & rationale

- `lib/pricing.ts`: pure, zero-dependency TypeScript shared with Worker; perimeter-based interpolation, MIN 2990¢ → MAX 12900¢; feeding window 400¢; error codes `TOO_SMALL`/`OVERSIZE`/`INVALID`; limits: short side 150–600mm, long ≤2000mm. `formattedTotal` is USD style.
- Worker: native `fetch`/`URLSearchParams` only, zero packages; server recomputes price via `calculateMeshLidQuote` (client price never trusted); quantity integer 1–20.
- `GET /api/order` validates `session_id` against `/^cs_[a-zA-Z0-9_]+$/`, returns only sanitized fields (status, paymentStatus, amountTotalCents, currency, createdAt, customer name/email, shipping city/state/postal/country, parsed specs) — `order-status-view.tsx` mirrors this shape exactly.
- `/api/order` lookup page deliberately avoids server-side `searchParams` for static-export compatibility; no new npm packages; used existing Tailwind, lucide-react, and `components/ui/*`.
- `wrangler.jsonc`: `"main": "worker/index.ts"`, assets dir `./out` with `ASSETS` binding; fallback route serves static assets.
- Hard constraints: never modify `next.config.mjs`, `wrangler.jsonc`, `package.json`, `pnpm-lock.yaml`, `lib/pricing.ts`, `worker/index.ts`, or the Issue 3 product-page components; no new packages.
- Verification gate: `pnpm run build` must succeed; Issue 4 build passed and `out/order.html` generated cleanly.

## Open questions & assumptions

- Live end-to-end checkout/order-lookup untested: requires deployed worker + `STRIPE_SECRET_KEY` (not yet set anywhere). Natural next step: deploy worker, set key, place a real test order.
- Shipping country allowlist (31 countries) may need expansion.
- Homepage/blog/header/footer untouched by the issue series.