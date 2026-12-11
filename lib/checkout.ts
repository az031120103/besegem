import {
  calculateMeshLidQuote,
  type DimensionUnit,
  type MeshLidQuote,
} from './pricing'
import {
  convertUsdCents,
  isSupportedCurrency,
  SUPPORTED_CURRENCIES,
} from './currency'
import type { CurrencyCode } from './geo'

// Server-side checkout validation, amounts and metadata encoding.
// Pure functions (no fetch, no Stripe) shared by the Worker so the
// multi-item path is unit-testable. The frontend never sends amounts:
// every line is re-validated and re-priced here from its spec alone.

// Stripe Checkout accepts many line items, but the per-item metadata
// below is one 500-char value — 20 lines stay comfortably under it.
export const MAX_CHECKOUT_ITEMS = 20

export interface ValidatedCheckoutLine {
  length: number
  width: number
  unit: DimensionUnit
  hasFeedingWindow: boolean
  quantity: number
  quote: MeshLidQuote
}

export type ParseCheckoutBodyResult =
  | {
      ok: true
      mode: 'single' | 'multi'
      currency: CurrencyCode
      lines: ValidatedCheckoutLine[]
    }
  | { ok: false; error: string; errorCode?: string | null }

function isValidUnit(unit: unknown): unit is DimensionUnit {
  return unit === 'mm' || unit === 'cm' || unit === 'in'
}

type ValidateLineResult =
  | { ok: true; line: ValidatedCheckoutLine }
  | { ok: false; error: string; errorCode?: string | null }

// Validates one line with exactly the single-item rules: numeric
// length/width + a unit, a boolean feeding-window flag, an integer
// quantity 1–20, then a valid calculateMeshLidQuote. `prefix` is ''
// for the legacy single-item body (error strings byte-identical to the
// old handler) and `Item N: ` for multi-item bodies.
function validateLine(raw: unknown, prefix: string): ValidateLineResult {
  if (typeof raw !== 'object' || raw === null) {
    return { ok: false, error: `${prefix}must be an object.` }
  }
  const r = raw as Record<string, unknown>
  if (
    typeof r.length !== 'number' ||
    typeof r.width !== 'number' ||
    !isValidUnit(r.unit)
  ) {
    return {
      ok: false,
      error: `${prefix}Please provide length, width, and a unit (mm, cm, or in).`,
    }
  }
  if (typeof r.hasFeedingWindow !== 'boolean') {
    return {
      ok: false,
      error: `${prefix}hasFeedingWindow must be true or false.`,
    }
  }
  let quantity = 1
  if (r.quantity !== undefined) {
    if (
      typeof r.quantity !== 'number' ||
      !Number.isInteger(r.quantity) ||
      r.quantity < 1 ||
      r.quantity > 20
    ) {
      return {
        ok: false,
        error: `${prefix}Quantity must be a whole number between 1 and 20.`,
      }
    }
    quantity = r.quantity
  }
  const quote = calculateMeshLidQuote({
    length: r.length,
    width: r.width,
    unit: r.unit,
    hasFeedingWindow: r.hasFeedingWindow,
  })
  if (!quote.valid) {
    return {
      ok: false,
      error: `${prefix}${quote.errorMessage ?? 'Invalid dimensions.'}`,
      errorCode: quote.errorCode,
    }
  }
  return {
    ok: true,
    line: {
      length: r.length,
      width: r.width,
      unit: r.unit,
      hasFeedingWindow: r.hasFeedingWindow,
      quantity,
      quote,
    },
  }
}

// Parses a checkout body. Two shapes, one validator:
// - legacy single item: {length, width, unit, hasFeedingWindow, quantity?, currency?}
// - multi item: {items: [{length, width, unit, hasFeedingWindow, quantity?}...], currency?}
// Any forged amount fields in the body are ignored outright — amounts
// are always recomputed here. Any invalid line fails the whole request.
export function parseCheckoutBody(body: unknown): ParseCheckoutBodyResult {
  if (typeof body !== 'object' || body === null) {
    return { ok: false, error: 'Request body must be an object.' }
  }
  const b = body as Record<string, unknown>

  if (Array.isArray(b.items)) {
    if (b.items.length === 0 || b.items.length > MAX_CHECKOUT_ITEMS) {
      return {
        ok: false,
        error: `items must be a non-empty array of at most ${MAX_CHECKOUT_ITEMS} items.`,
      }
    }
    const lines: ValidatedCheckoutLine[] = []
    for (let i = 0; i < b.items.length; i++) {
      const validated = validateLine(b.items[i], `Item ${i + 1}: `)
      if (!validated.ok) {
        return { ok: false, error: validated.error, errorCode: validated.errorCode ?? null }
      }
      lines.push(validated.line)
    }
    const multiCurrency = resolveCurrency(b.currency)
    if (!multiCurrency.ok) return { ok: false, error: multiCurrency.error }
    return { ok: true, mode: 'multi', currency: multiCurrency.currency, lines }
  }

  const validated = validateLine(b, '')
  if (!validated.ok) {
    return { ok: false, error: validated.error, errorCode: validated.errorCode ?? null }
  }
  const singleCurrency = resolveCurrency(b.currency)
  if (!singleCurrency.ok) return { ok: false, error: singleCurrency.error }
  return { ok: true, mode: 'single', currency: singleCurrency.currency, lines: [validated.line] }
}

// Charge currency. Absent means USD (original checkout compatibility);
// a present but unsupported value is rejected, never silently coerced.
export function resolveCurrency(
  value: unknown,
): { ok: true; currency: CurrencyCode } | { ok: false; error: string } {
  if (value === undefined) return { ok: true, currency: 'USD' }
  if (!isSupportedCurrency(value)) {
    return { ok: false, error: `Currency must be one of ${SUPPORTED_CURRENCIES.join(', ')}.` }
  }
  return { ok: true, currency: value }
}

// Per-line converted unit amounts (smallest unit of the charge
// currency), using the server's own rate and the shared per-unit
// rounding — identical to the single-item path, so a displayed unit
// price times quantity always equals the charged total. Zero-decimal,
// three-decimal and ISK/UGX rules come from convertUsdCents unchanged.
export function computeCheckoutAmounts(
  lines: readonly ValidatedCheckoutLine[],
  rate: number,
  currency: CurrencyCode,
): { perLineMinor: number[]; totalMinor: number; usdTotalCents: number } {
  const perLineMinor = lines.map((line) =>
    convertUsdCents(line.quote.totalCents, rate, currency),
  )
  const totalMinor = lines.reduce(
    (sum, line, index) => sum + perLineMinor[index] * line.quantity,
    0,
  )
  const usdTotalCents = lines.reduce(
    (sum, line) => sum + line.quote.totalCents * line.quantity,
    0,
  )
  return { perLineMinor, totalMinor, usdTotalCents }
}

export interface DecodedCheckoutItem {
  longMm: number
  shortMm: number
  hasFeedingWindow: boolean
  quantity: number
  // Converted per-unit amount in the charge currency's smallest unit.
  unitMinor: number
}

// Compact per-item encoding for one Stripe metadata value (500 chars
// max): "609.6x304.8|w|2|4434" = longMm x shortMm | w(indow)/n(o) |
// qty | converted unit amount (minor). About 20 chars per item, so 20
// lines stay under ~460 chars.
export function encodeCheckoutItems(
  lines: readonly ValidatedCheckoutLine[],
  perLineMinor: readonly number[],
): string {
  return lines
    .map(
      (line, index) =>
        `${line.quote.longMm}x${line.quote.shortMm}|${line.hasFeedingWindow ? 'w' : 'n'}|${line.quantity}|${perLineMinor[index]}`,
    )
    .join(';')
}

export function decodeCheckoutItems(
  value: string | null | undefined,
): DecodedCheckoutItem[] | null {
  if (!value) return null
  const items: DecodedCheckoutItem[] = []
  for (const part of value.split(';')) {
    const match = part.match(/^([\d.]+)x([\d.]+)\|([wn])\|(\d+)\|(\d+)$/)
    if (!match) return null
    items.push({
      longMm: Number(match[1]),
      shortMm: Number(match[2]),
      hasFeedingWindow: match[3] === 'w',
      quantity: Number(match[4]),
      unitMinor: Number(match[5]),
    })
  }
  return items.length > 0 ? items : null
}
