# Project memory

## Product intent & audience

- Next.js (static export) e-commerce project ("besegem") selling custom magnetic aquarium/reptile mesh lids, priced by dimensions with optional feeding window; free worldwide shipping.
- Architecture: static Next.js site + Cloudflare Worker (`worker/index.ts`) handling `/api/*` (Stripe checkout + order lookup); all other routes serve static assets from `./out` via `ASSETS` binding.
- Planned 4-issue feature series (pricing lib, worker, product-page order box, `/order` status page) — **all 4 issues complete**.
- Additional global site search UI (`components/site-search.tsx` + `lib/search.ts`) covering products, brands (ADA, UNS, etc.), models, and a "Build a custom lid" fallback entry.

## Brand personality & voice

- Helpful customer-facing copy: oversize orders prompt contact via email link; "Payment service is not configured" when Stripe key absent; "Redirecting to Stripe…" during handoff; order page uses Paid/Pending/Unpaid badges, "Look up another order", "Order Another Lid", "Need Help?" links.

## Visual design & UX direction

- Order page (`app/order/page.tsx` + `components/order-status-view.tsx`): metadata title "Order Status | BESEGEM", `robots: noindex, nofollow`; standard header/footer container; reads `session_id` from `window.location.search` (client-side, static-export safe); manual lookup validates `cs_` prefix; success card shows status badge, order ID with Copy button, Custom Lid Specs, Payment Summary (USD + "Free Worldwide Shipping $0.00"), Customer & Shipping Summary.
- Product page hero: "Starting price $29.90" + smooth-scroll "Price Your Lid" to `#order-calculator`; oversize shows contact-us callout.
- Site search (`components/site-search.tsx`): Portal-based overlay; results use strictly unique composite keys (`kind:title:subtitle:href` — model pages share brand hrefs like `/brands/ada`, so href-only keys collide); highlight matches strictly `index === activeIndex`; each result `<Link>` is `block w-full` filling the `<li>` to eliminate dead zones; clicks use `router.push` before closing the Portal (sync unmount was interrupting navigation; same-page hash links use `preventDefault` + smooth scroll); results list container has `pb-2` so the last row ("Build a custom lid") isn't clipped.

## Decisions, constraints & rationale

- `lib/pricing.ts`: pure, zero-dependency TS shared with Worker; perimeter interpolation, 2990¢–12900¢; feeding window 400¢; errors `TOO_SMALL`/`OVERSIZE`/`INVALID`; limits: short side 150–600mm, long ≤2000mm; `formattedTotal` USD.
- Worker: native fetch only, zero packages; server recomputes price via `calculateMeshLidQuote` (client price never trusted); quantity 1–20. `GET /api/order` validates `session_id` against `/^cs_[a-zA-Z0-9_]+$/`, returns only sanitized fields; `order-status-view.tsx` mirrors that shape.
- `wrangler.jsonc`: `"main": "worker/index.ts"`, assets `./out` with `ASSETS` binding.
- Hard constraints: never modify `next.config.mjs`, `wrangler.jsonc`, `package.json`, `pnpm-lock.yaml`, `lib/pricing.ts`, `worker/index.ts`, or Issue 3 product-page components; no new packages. Recent fix touched only `components/site-search.tsx`; `lib/search.ts` verified bug-free for substring matching (user-reported "unh" mass-match was a stale-input state issue, not a search bug) and left untouched.
- Project has **no git repository** — changes are reported via summaries, not git diff.
- Verification gate: `npx tsc --noEmit` + `npm run build` must pass; last run passed.

## Open questions & assumptions

- Live end-to-end checkout/order-lookup untested: requires deployed worker + `STRIPE_SECRET_KEY` (not set). Next step: deploy worker, set key, place a real test order.
- Shipping country allowlist (31 countries) may need expansion.
- Homepage/blog/header/footer untouched by the issue series.