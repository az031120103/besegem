// Exchange rates (USD base) for later checkout/display reuse.
// The live source is open.er-api.com (free, no key). Every failure path
// ends in a built-in fallback table, so a rate outage can never break
// rendering or checkout.

export const RATES_BASE_CURRENCY = 'USD'
export const RATES_TTL_SECONDS = 3600
export const RATES_UPSTREAM_URL = 'https://open.er-api.com/v6/latest/USD'
export const RATES_FETCH_TIMEOUT_MS = 4000

export type RatesSource = 'live' | 'cache' | 'fallback'

export interface RatesResponse {
  base: string
  rates: Record<string, number>
  updatedAt: string
  source: RatesSource
  ttlSeconds: number
}

// Approximate fallback rates (USD base). Only used when the live source
// and the cache are both unavailable; marked source: 'fallback' so
// callers can tell these are not live quotes.
export const FALLBACK_RATES: Record<string, number> = {
  USD: 1,
  GBP: 0.74,
  EUR: 0.86,
  CAD: 1.4,
  AUD: 1.51,
  NZD: 1.73,
  JPY: 156,
  CHF: 0.8,
  SGD: 1.29,
  HKD: 7.77,
  CNY: 7.1,
}

export const RATES_CURRENCIES: readonly string[] = Object.keys(FALLBACK_RATES)

export function buildFallbackRatesResponse(now: Date = new Date()): RatesResponse {
  return {
    base: RATES_BASE_CURRENCY,
    rates: { ...FALLBACK_RATES },
    updatedAt: now.toISOString(),
    source: 'fallback',
    ttlSeconds: RATES_TTL_SECONDS,
  }
}

// Validates an upstream payload and extracts exactly the currencies we
// serve. Returns null when anything is missing or malformed, so the
// caller falls back instead of serving a partial table.
export function pickRates(data: unknown): Record<string, number> | null {
  if (typeof data !== 'object' || data === null) return null
  const rates = (data as { rates?: unknown }).rates
  if (typeof rates !== 'object' || rates === null) return null
  const picked: Record<string, number> = {}
  for (const code of RATES_CURRENCIES) {
    const value = (rates as Record<string, unknown>)[code]
    if (typeof value !== 'number' || !Number.isFinite(value) || value <= 0) return null
    picked[code] = value
  }
  if (picked.USD !== 1) return null
  return picked
}
