# Project memory

## Product intent & audience

- Next.js (static export) e-commerce project for custom mesh lids (likely reptile/terrarium enclosures), sold by dimensions with optional feeding window.
- Architecture spans web app + Cloudflare Workers; Issue 1 of 4 in a planned feature series.

## Brand personality & voice

- Helpful, customer-facing error copy (e.g., oversize orders prompt users to contact for custom quotes).

## Visual design & UX direction

- (No visual design decisions recorded yet; app/ and components/ untouched so far.)

## Decisions, constraints & rationale

- `lib/pricing.ts` is a pure, zero-dependency TypeScript module — no React, Next.js, Node built-ins, or third-party imports (shared later with a Cloudflare Worker).
- Pricing is perimeter-based linear interpolation: MIN 2990¢ @ 600mm perimeter → MAX 12900¢ @ 5200mm perimeter; feeding window adds a flat 400¢; shipping is free worldwide.
- Dimension constraints: MIN_SIDE_MM 150, MAX short side 600, MAX long side 2000; error codes `TOO_SMALL` and `OVERSIZE`, plus `INVALID` for non-positive/non-finite inputs.
- Supports mm/cm/in input units; long/short sides normalized via min/max.
- Hard constraint: do not modify `next.config.mjs`, `wrangler.jsonc`, `package.json`, `pnpm-lock.yaml`, or files under `app/` and `components/`; no new packages; issues must be done one at a time.
- `pnpm run build` must succeed (static export) as a verification gate.

## Open questions & assumptions

- Remaining issues 2–4 of 4 not yet defined (likely UI/worker integration for the pricing module).
- Exact wording of error messages and quote interface fields fixed by Issue 1 spec; format used for `formattedTotal` is USD (`$29.90` style).
- Assumed INCH-to-mm conversion and rounding behavior as implemented pass future acceptance; no tests file exists in repo yet.