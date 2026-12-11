// Exchange rates (USD base) for later checkout/display reuse.
// The live source is open.er-api.com (free, no key). Every failure path
// ends in a built-in fallback table, so a rate outage can never break
// rendering or checkout.

export const RATES_BASE_CURRENCY = 'USD'
export const RATES_TTL_SECONDS = 3600
export const RATES_UPSTREAM_URL = 'https://open.er-api.com/v6/latest/USD'
export const RATES_FETCH_TIMEOUT_MS = 4000
export const RATES_CLIENT_TIMEOUT_MS = 4000

export type RatesSource = 'live' | 'cache' | 'fallback'

export interface RatesResponse {
  base: string
  rates: Record<string, number>
  updatedAt: string
  source: RatesSource
  ttlSeconds: number
}

// Approximate fallback rates (USD base), rounded from the live
// open.er-api.com quotes of 2026-12-11 (≥100 → integer, ≥10 → 1dp,
// ≥1 → 2dp, <1 → 3dp). Only used when the live source and the cache
// are both unavailable; marked source: 'fallback' so callers can tell
// these are not live quotes. The table covers every supported currency,
// so a total rate outage still converts every selectable currency.
export const FALLBACK_RATES: Record<string, number> = {
  AED: 3.67, // live 3.6725
  ALL: 82.9, // live 82.926466
  AMD: 361, // live 360.79453
  AOA: 929, // live 928.752406
  ARS: 1628, // live 1628.0915
  AUD: 1.53, // live 1.531354
  BAM: 1.81, // live 1.809794
  BDT: 125, // live 124.904801
  BGN: 1.81, // live 1.809794
  BHD: 0.376, // live 0.376
  BOB: 12.2, // live 12.167024
  BRL: 5.71, // live 5.710325
  BWP: 14.8, // live 14.750777
  CAD: 1.44, // live 1.436699
  CHF: 0.863, // live 0.862824
  CLP: 1024, // live 1024.149419
  CNY: 6.69, // live 6.688236
  COP: 3511, // live 3511.155037
  CRC: 445, // live 445.491059
  CZK: 22.6, // live 22.609163
  DKK: 6.88, // live 6.881177
  DOP: 62, // live 62.024723
  DZD: 139, // live 139.244255
  EGP: 54.3, // live 54.250799
  ETB: 163, // live 162.713578
  EUR: 0.925, // live 0.925379
  FJD: 2.32, // live 2.31767
  GBP: 0.771, // live 0.770878
  GEL: 2.6, // live 2.601215
  GHS: 12, // live 12.02327
  GNF: 8929, // live 8928.857373
  GTQ: 7.7, // live 7.696063
  HKD: 7.83, // live 7.832036
  HUF: 340, // live 340.460596
  IDR: 18399, // live 18399.400914
  ILS: 3.31, // live 3.308554
  INR: 92.8, // live 92.839915
  ISK: 126, // live 125.932376
  JMD: 159, // live 159.308533
  JOD: 0.709, // live 0.709
  JPY: 161, // live 161.429167
  KES: 130, // live 130.168335
  KGS: 87.9, // live 87.910551
  KRW: 1326, // live 1325.549175
  KWD: 0.313, // live 0.31267
  KZT: 467, // live 467.210394
  LBP: 89500, // live 89500
  LKR: 333, // live 332.858731
  MAD: 10.2, // live 10.156158
  MDL: 18.6, // live 18.558502
  MGA: 4621, // live 4620.605891
  MKD: 57.2, // live 57.183494
  MNT: 3617, // live 3617.133355
  MUR: 46.6, // live 46.583666
  MXN: 19.9, // live 19.922427
  MYR: 4.15, // live 4.146529
  MZN: 64.3, // live 64.28072
  NAD: 17.6, // live 17.55603
  NGN: 1377, // live 1376.980312
  NOK: 9.88, // live 9.881673
  NPR: 149, // live 148.5395
  NZD: 1.86, // live 1.861572
  OMR: 0.384, // live 0.384497
  PAB: 1, // live 1
  PEN: 3.48, // live 3.478457
  PGK: 4.54, // live 4.539289
  PHP: 64.2, // live 64.152425
  PKR: 278, // live 277.516714
  PLN: 4.13, // live 4.130853
  PYG: 6334, // live 6334.292639
  QAR: 3.64, // live 3.64
  RON: 4.92, // live 4.92402
  RSD: 109, // live 108.594255
  RWF: 1487, // live 1486.650441
  SAR: 3.75, // live 3.75
  SEK: 10.5, // live 10.451384
  SGD: 1.29, // live 1.294547
  THB: 33.9, // live 33.947241
  TJS: 9.33, // live 9.32573
  TND: 3.09, // live 3.092417
  TRY: 51.2, // live 51.174764
  TWD: 33.1, // live 33.074063
  TZS: 2700, // live 2700.072253
  UAH: 45.3, // live 45.270398
  UGX: 4239, // live 4238.700248
  USD: 1, // live 1
  UYU: 41.4, // live 41.400454
  UZS: 12199, // live 12199.155027
  VND: 26044, // live 26044.032629
  XAF: 607, // live 606.978728
  XOF: 607, // live 606.978728
  ZAR: 17.5, // live 17.547879
  ZMW: 21.5, // live 21.529499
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

// Client-side fetch of /api/rates. Never throws: any failure (local dev
// without the Worker, offline, timeout, bad payload) resolves to null,
// and callers fall back to FALLBACK_RATES.
export async function fetchRates(): Promise<RatesResponse | null> {
  try {
    if (typeof fetch === 'undefined') return null
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), RATES_CLIENT_TIMEOUT_MS)
    try {
      const response = await fetch('/api/rates', { signal: controller.signal })
      if (!response.ok) return null
      const data = (await response.json()) as RatesResponse & { rates?: unknown }
      const rates = pickRates(data)
      if (!rates) return null
      return {
        base: 'USD',
        rates,
        updatedAt: typeof data.updatedAt === 'string' ? data.updatedAt : new Date().toISOString(),
        source:
          data.source === 'cache' || data.source === 'fallback' ? data.source : 'live',
        ttlSeconds: RATES_TTL_SECONDS,
      }
    } finally {
      clearTimeout(timer)
    }
  } catch {
    return null
  }
}
