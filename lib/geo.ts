import type { DimensionUnit } from './pricing'
import { SUPPORTED_CURRENCIES } from './currency'

// NOTE on the import above: currency.ts imports only the CurrencyCode
// *type* from this file (erased at compile time), so there is no runtime
// import cycle — geo.ts is the only direction that carries values.

// Visitor geography: country -> default currency / length unit.
// Pure functions only (no React, no DOM at module scope) so the edge
// Worker can import this file without pulling in any client code.

export type CurrencyCode =
  | 'USD'
  | 'GBP'
  | 'CAD'
  | 'AUD'
  | 'NZD'
  | 'EUR'
  | 'JPY'
  | 'SGD'
  | 'CHF'
  | 'SEK'
  | 'TRY'
  | 'AED'
  | 'SAR'
  | 'ILS'
  | 'QAR'
  | 'BRL'
  | 'CLP'
  | 'COP'
  | 'PEN'
  | 'MYR'
  | 'THB'
  | 'PHP'
  | 'IDR'
  | 'VND'
  | 'ZAR'
  | 'NGN'
  | 'KES'
  | 'EGP'

export const DEFAULT_COUNTRY = 'US'
export const DEFAULT_CURRENCY: CurrencyCode = 'USD'
export const DEFAULT_UNIT: DimensionUnit = 'in'

// Visitor country (CF-IPCountry) -> display currency. Only the listed
// markets map away from USD; every other country falls back to USD.
const COUNTRY_CURRENCY: Record<string, CurrencyCode> = {
  GB: 'GBP',
  CA: 'CAD',
  AU: 'AUD',
  NZ: 'NZD',
  IE: 'EUR',
  DE: 'EUR',
  FR: 'EUR',
  NL: 'EUR',
  ES: 'EUR',
  IT: 'EUR',
  JP: 'JPY',
  SG: 'SGD',
  CH: 'CHF',
  SE: 'SEK',
  TR: 'TRY',
  AE: 'AED',
  SA: 'SAR',
  IL: 'ILS',
  QA: 'QAR',
  BR: 'BRL',
  CL: 'CLP',
  CO: 'COP',
  PE: 'PEN',
  MY: 'MYR',
  TH: 'THB',
  PH: 'PHP',
  ID: 'IDR',
  VN: 'VND',
  ZA: 'ZAR',
  NG: 'NGN',
  KE: 'KES',
  EG: 'EGP',
}

const UNITS: readonly DimensionUnit[] = ['mm', 'cm', 'in']

// Normalizes a raw country value (e.g. a CF-IPCountry header) to an
// uppercase ISO 3166-1 alpha-2 code, or null when it is missing or not a
// real country. Cloudflare sends XX for unknown and T1 for Tor exits.
export function normalizeCountryCode(value: unknown): string | null {
  if (typeof value !== 'string') return null
  const code = value.trim().toUpperCase()
  if (!/^[A-Z]{2}$/.test(code)) return null
  if (code === 'XX' || code === 'T1') return null
  return code
}

export function countryToCurrency(country: string | null): CurrencyCode {
  if (!country) return DEFAULT_CURRENCY
  return COUNTRY_CURRENCY[country] ?? DEFAULT_CURRENCY
}

// US visitors measure in inches; everyone else defaults to millimetres
// (centimetres stay available in the unit switcher). Unknown country
// (local dev, no header) falls back to the US default.
export function countryToUnit(country: string | null): DimensionUnit {
  if (!country || country === 'US') return 'in'
  return 'mm'
}

// A currency's default length unit, for when the user switches currency:
// USD measures in inches, every other currency in millimetres. This is
// also what a returning visitor's stored currency implies when they
// never picked a unit themselves (see resolveVisitorDefaults).
export function defaultUnitForCurrency(currency: CurrencyCode): DimensionUnit {
  return currency === 'USD' ? 'in' : 'mm'
}

export interface VisitorDefaults {
  country: string
  currency: CurrencyCode
  unit: DimensionUnit
}

// A stored manual preference always wins over the geo-derived default.
// With no stored unit, the effective currency decides the unit: a
// returning visitor who once picked EUR (but never touched the unit)
// gets millimetres, not the geo unit, so currency and unit stay in sync.
export function resolveVisitorDefaults(country: string | null): VisitorDefaults {
  const storedUnit = loadStoredUnit()
  const storedCurrency = loadStoredCurrency()
  return {
    country: country ?? DEFAULT_COUNTRY,
    currency: storedCurrency ?? countryToCurrency(country),
    unit:
      storedUnit ??
      (storedCurrency ? defaultUnitForCurrency(storedCurrency) : countryToUnit(country)),
  }
}

const STORAGE_UNIT_KEY = 'besegem:unit'
const STORAGE_CURRENCY_KEY = 'besegem:currency'

export function loadStoredUnit(): DimensionUnit | null {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null
    const value = window.localStorage.getItem(STORAGE_UNIT_KEY)
    return (UNITS as readonly string[]).includes(value ?? '') ? (value as DimensionUnit) : null
  } catch {
    return null
  }
}

export function loadStoredCurrency(): CurrencyCode | null {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null
    const value = window.localStorage.getItem(STORAGE_CURRENCY_KEY)
    return (SUPPORTED_CURRENCIES as readonly string[]).includes(value ?? '')
      ? (value as CurrencyCode)
      : null
  } catch {
    return null
  }
}

// Persist a manual choice. Called only from user-initiated unit/currency
// switches — never for a geo-derived default, so travelling to another
// country still picks up the new default. Failures (private mode,
// disabled storage) are swallowed: the preference just won't persist.
export function saveUnitPreference(unit: DimensionUnit): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return
    window.localStorage.setItem(STORAGE_UNIT_KEY, unit)
  } catch {
    // See above.
  }
}

export function saveCurrencyPreference(currency: CurrencyCode): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return
    window.localStorage.setItem(STORAGE_CURRENCY_KEY, currency)
  } catch {
    // See above.
  }
}

export const GEO_FETCH_TIMEOUT_MS = 3000

// Fetches the visitor country from the edge (/api/geo). Never throws:
// any failure (local dev without the Worker, offline, timeout, bad
// payload) resolves to null, and callers fall back to US defaults.
export async function fetchVisitorCountry(): Promise<string | null> {
  try {
    if (typeof fetch === 'undefined') return null
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), GEO_FETCH_TIMEOUT_MS)
    try {
      const response = await fetch('/api/geo', { signal: controller.signal })
      if (!response.ok) return null
      const data = (await response.json()) as { country?: unknown }
      return normalizeCountryCode(data.country)
    } finally {
      clearTimeout(timer)
    }
  } catch {
    return null
  }
}
