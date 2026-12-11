import type { DimensionUnit } from './pricing'
import { SUPPORTED_CURRENCIES } from './currency'

// NOTE on the import above: currency.ts imports only the CurrencyCode
// *type* from this file (erased at compile time), so there is no runtime
// import cycle — geo.ts is the only direction that carries values.

// Visitor geography: country -> default currency / length unit.
// Pure functions only (no React, no DOM at module scope) so the edge
// Worker can import this file without pulling in any client code.

export type CurrencyCode =
  | 'AED'
  | 'ALL'
  | 'AMD'
  | 'AOA'
  | 'ARS'
  | 'AUD'
  | 'BAM'
  | 'BDT'
  | 'BGN'
  | 'BHD'
  | 'BOB'
  | 'BRL'
  | 'BWP'
  | 'CAD'
  | 'CHF'
  | 'CLP'
  | 'CNY'
  | 'COP'
  | 'CRC'
  | 'CZK'
  | 'DKK'
  | 'DOP'
  | 'DZD'
  | 'EGP'
  | 'ETB'
  | 'EUR'
  | 'FJD'
  | 'GBP'
  | 'GEL'
  | 'GHS'
  | 'GNF'
  | 'GTQ'
  | 'HKD'
  | 'HUF'
  | 'IDR'
  | 'ILS'
  | 'INR'
  | 'ISK'
  | 'JMD'
  | 'JOD'
  | 'JPY'
  | 'KES'
  | 'KGS'
  | 'KRW'
  | 'KWD'
  | 'KZT'
  | 'LBP'
  | 'LKR'
  | 'MAD'
  | 'MDL'
  | 'MGA'
  | 'MKD'
  | 'MNT'
  | 'MUR'
  | 'MXN'
  | 'MYR'
  | 'MZN'
  | 'NAD'
  | 'NGN'
  | 'NOK'
  | 'NPR'
  | 'NZD'
  | 'OMR'
  | 'PAB'
  | 'PEN'
  | 'PGK'
  | 'PHP'
  | 'PKR'
  | 'PLN'
  | 'PYG'
  | 'QAR'
  | 'RON'
  | 'RSD'
  | 'RWF'
  | 'SAR'
  | 'SEK'
  | 'SGD'
  | 'THB'
  | 'TJS'
  | 'TND'
  | 'TRY'
  | 'TWD'
  | 'TZS'
  | 'UAH'
  | 'UGX'
  | 'USD'
  | 'UYU'
  | 'UZS'
  | 'VND'
  | 'XAF'
  | 'XOF'
  | 'ZAR'
  | 'ZMW'

export interface CountryOption {
  // ISO 3166-1 alpha-2 code, e.g. "JP".
  code: string
  // English country/region name, e.g. "Japan".
  name: string
  // The country's ISO currency, e.g. "JPY".
  currency: CurrencyCode
}

// The selectable countries/regions, strictly A–Z by English country
// name. One entry per country; a currency shared by several countries
// (EUR, XOF, XAF, USD) appears once per country, so picking a country
// always picks exactly one currency. The list covers the mainstream
// cross-border markets in North America, all of Europe, Asia-Pacific,
// the Middle East, Latin America and Africa.
//
// Deliberately excluded: Venezuela (VES), Zimbabwe (ZWL) and Iraq
// (IQD) — their ISO currencies are not on Stripe's presentment list,
// so they could not check out in local currency; Russia and Belarus
// (RUB/BYN) — presentment status is ambiguous under sanctions. A
// visitor from an unlisted country still gets USD + mm defaults.
export const COUNTRY_OPTIONS: readonly CountryOption[] = [
  { code: 'AL', name: 'Albania', currency: 'ALL' },
  { code: 'DZ', name: 'Algeria', currency: 'DZD' },
  { code: 'AD', name: 'Andorra', currency: 'EUR' },
  { code: 'AO', name: 'Angola', currency: 'AOA' },
  { code: 'AR', name: 'Argentina', currency: 'ARS' },
  { code: 'AM', name: 'Armenia', currency: 'AMD' },
  { code: 'AU', name: 'Australia', currency: 'AUD' },
  { code: 'AT', name: 'Austria', currency: 'EUR' },
  { code: 'BH', name: 'Bahrain', currency: 'BHD' },
  { code: 'BD', name: 'Bangladesh', currency: 'BDT' },
  { code: 'BE', name: 'Belgium', currency: 'EUR' },
  { code: 'BJ', name: 'Benin', currency: 'XOF' },
  { code: 'BO', name: 'Bolivia', currency: 'BOB' },
  { code: 'BA', name: 'Bosnia and Herzegovina', currency: 'BAM' },
  { code: 'BW', name: 'Botswana', currency: 'BWP' },
  { code: 'BR', name: 'Brazil', currency: 'BRL' },
  { code: 'BG', name: 'Bulgaria', currency: 'BGN' },
  { code: 'BF', name: 'Burkina Faso', currency: 'XOF' },
  { code: 'CM', name: 'Cameroon', currency: 'XAF' },
  { code: 'CA', name: 'Canada', currency: 'CAD' },
  { code: 'CF', name: 'Central African Republic', currency: 'XAF' },
  { code: 'TD', name: 'Chad', currency: 'XAF' },
  { code: 'CL', name: 'Chile', currency: 'CLP' },
  { code: 'CN', name: 'China', currency: 'CNY' },
  { code: 'CO', name: 'Colombia', currency: 'COP' },
  { code: 'CG', name: 'Congo', currency: 'XAF' },
  { code: 'CR', name: 'Costa Rica', currency: 'CRC' },
  { code: 'CI', name: "Côte d'Ivoire", currency: 'XOF' },
  { code: 'HR', name: 'Croatia', currency: 'EUR' },
  { code: 'CY', name: 'Cyprus', currency: 'EUR' },
  { code: 'CZ', name: 'Czechia', currency: 'CZK' },
  { code: 'DK', name: 'Denmark', currency: 'DKK' },
  { code: 'DO', name: 'Dominican Republic', currency: 'DOP' },
  { code: 'EC', name: 'Ecuador', currency: 'USD' },
  { code: 'EG', name: 'Egypt', currency: 'EGP' },
  { code: 'GQ', name: 'Equatorial Guinea', currency: 'XAF' },
  { code: 'EE', name: 'Estonia', currency: 'EUR' },
  { code: 'ET', name: 'Ethiopia', currency: 'ETB' },
  { code: 'FJ', name: 'Fiji', currency: 'FJD' },
  { code: 'FI', name: 'Finland', currency: 'EUR' },
  { code: 'FR', name: 'France', currency: 'EUR' },
  { code: 'GA', name: 'Gabon', currency: 'XAF' },
  { code: 'GE', name: 'Georgia', currency: 'GEL' },
  { code: 'DE', name: 'Germany', currency: 'EUR' },
  { code: 'GH', name: 'Ghana', currency: 'GHS' },
  { code: 'GR', name: 'Greece', currency: 'EUR' },
  { code: 'GT', name: 'Guatemala', currency: 'GTQ' },
  { code: 'GN', name: 'Guinea', currency: 'GNF' },
  { code: 'GW', name: 'Guinea-Bissau', currency: 'XOF' },
  { code: 'HK', name: 'Hong Kong', currency: 'HKD' },
  { code: 'HU', name: 'Hungary', currency: 'HUF' },
  { code: 'IS', name: 'Iceland', currency: 'ISK' },
  { code: 'IN', name: 'India', currency: 'INR' },
  { code: 'ID', name: 'Indonesia', currency: 'IDR' },
  { code: 'IE', name: 'Ireland', currency: 'EUR' },
  { code: 'IL', name: 'Israel', currency: 'ILS' },
  { code: 'IT', name: 'Italy', currency: 'EUR' },
  { code: 'JM', name: 'Jamaica', currency: 'JMD' },
  { code: 'JP', name: 'Japan', currency: 'JPY' },
  { code: 'JO', name: 'Jordan', currency: 'JOD' },
  { code: 'KZ', name: 'Kazakhstan', currency: 'KZT' },
  { code: 'KE', name: 'Kenya', currency: 'KES' },
  { code: 'KW', name: 'Kuwait', currency: 'KWD' },
  { code: 'KG', name: 'Kyrgyzstan', currency: 'KGS' },
  { code: 'LV', name: 'Latvia', currency: 'EUR' },
  { code: 'LB', name: 'Lebanon', currency: 'LBP' },
  { code: 'LI', name: 'Liechtenstein', currency: 'CHF' },
  { code: 'LT', name: 'Lithuania', currency: 'EUR' },
  { code: 'LU', name: 'Luxembourg', currency: 'EUR' },
  { code: 'MG', name: 'Madagascar', currency: 'MGA' },
  { code: 'MY', name: 'Malaysia', currency: 'MYR' },
  { code: 'ML', name: 'Mali', currency: 'XOF' },
  { code: 'MT', name: 'Malta', currency: 'EUR' },
  { code: 'MU', name: 'Mauritius', currency: 'MUR' },
  { code: 'MX', name: 'Mexico', currency: 'MXN' },
  { code: 'MD', name: 'Moldova', currency: 'MDL' },
  { code: 'MC', name: 'Monaco', currency: 'EUR' },
  { code: 'MN', name: 'Mongolia', currency: 'MNT' },
  { code: 'ME', name: 'Montenegro', currency: 'EUR' },
  { code: 'MA', name: 'Morocco', currency: 'MAD' },
  { code: 'MZ', name: 'Mozambique', currency: 'MZN' },
  { code: 'NA', name: 'Namibia', currency: 'NAD' },
  { code: 'NP', name: 'Nepal', currency: 'NPR' },
  { code: 'NL', name: 'Netherlands', currency: 'EUR' },
  { code: 'NZ', name: 'New Zealand', currency: 'NZD' },
  { code: 'NE', name: 'Niger', currency: 'XOF' },
  { code: 'NG', name: 'Nigeria', currency: 'NGN' },
  { code: 'MK', name: 'North Macedonia', currency: 'MKD' },
  { code: 'NO', name: 'Norway', currency: 'NOK' },
  { code: 'OM', name: 'Oman', currency: 'OMR' },
  { code: 'PK', name: 'Pakistan', currency: 'PKR' },
  { code: 'PA', name: 'Panama', currency: 'PAB' },
  { code: 'PG', name: 'Papua New Guinea', currency: 'PGK' },
  { code: 'PY', name: 'Paraguay', currency: 'PYG' },
  { code: 'PE', name: 'Peru', currency: 'PEN' },
  { code: 'PH', name: 'Philippines', currency: 'PHP' },
  { code: 'PL', name: 'Poland', currency: 'PLN' },
  { code: 'PT', name: 'Portugal', currency: 'EUR' },
  { code: 'QA', name: 'Qatar', currency: 'QAR' },
  { code: 'RO', name: 'Romania', currency: 'RON' },
  { code: 'RW', name: 'Rwanda', currency: 'RWF' },
  { code: 'SM', name: 'San Marino', currency: 'EUR' },
  { code: 'SA', name: 'Saudi Arabia', currency: 'SAR' },
  { code: 'SN', name: 'Senegal', currency: 'XOF' },
  { code: 'RS', name: 'Serbia', currency: 'RSD' },
  { code: 'SG', name: 'Singapore', currency: 'SGD' },
  { code: 'SK', name: 'Slovakia', currency: 'EUR' },
  { code: 'SI', name: 'Slovenia', currency: 'EUR' },
  { code: 'ZA', name: 'South Africa', currency: 'ZAR' },
  { code: 'KR', name: 'South Korea', currency: 'KRW' },
  { code: 'ES', name: 'Spain', currency: 'EUR' },
  { code: 'LK', name: 'Sri Lanka', currency: 'LKR' },
  { code: 'SE', name: 'Sweden', currency: 'SEK' },
  { code: 'CH', name: 'Switzerland', currency: 'CHF' },
  { code: 'TW', name: 'Taiwan', currency: 'TWD' },
  { code: 'TJ', name: 'Tajikistan', currency: 'TJS' },
  { code: 'TZ', name: 'Tanzania', currency: 'TZS' },
  { code: 'TH', name: 'Thailand', currency: 'THB' },
  { code: 'TG', name: 'Togo', currency: 'XOF' },
  { code: 'TN', name: 'Tunisia', currency: 'TND' },
  { code: 'TR', name: 'Türkiye', currency: 'TRY' },
  { code: 'UG', name: 'Uganda', currency: 'UGX' },
  { code: 'UA', name: 'Ukraine', currency: 'UAH' },
  { code: 'AE', name: 'United Arab Emirates', currency: 'AED' },
  { code: 'GB', name: 'United Kingdom', currency: 'GBP' },
  { code: 'US', name: 'United States', currency: 'USD' },
  { code: 'UY', name: 'Uruguay', currency: 'UYU' },
  { code: 'UZ', name: 'Uzbekistan', currency: 'UZS' },
  { code: 'VN', name: 'Vietnam', currency: 'VND' },
  { code: 'ZM', name: 'Zambia', currency: 'ZMW' },
]

// Stripe Checkout `shipping_address_collection.allowed_countries`
// accepts ISO 3166-1 alpha-2 codes except the codes in Stripe's
// unsupported list (Stripe API enum: AS, CX, CC, CU, HM, IR, KP, MH,
// FM, NF, MP, PW, SD, SY, UM, VI). None of the 130 selectable
// countries is in that list today, so the whitelist aligns 1:1 with
// COUNTRY_OPTIONS — the filter below is a safety net so a future
// addition can never break Checkout session creation (Stripe rejects
// the whole session when any listed code is unsupported).
export const STRIPE_UNSUPPORTED_SHIPPING_COUNTRIES: ReadonlySet<string> = new Set([
  'AS', 'CX', 'CC', 'CU', 'HM', 'IR', 'KP', 'MH',
  'FM', 'NF', 'MP', 'PW', 'SD', 'SY', 'UM', 'VI',
])

// The shipping whitelist, derived from the selectable countries — one
// source of truth, so adding a country automatically adds it here.
export const ALLOWED_SHIPPING_COUNTRIES: readonly string[] = COUNTRY_OPTIONS.map(
  (option) => option.code,
).filter((code) => !STRIPE_UNSUPPORTED_SHIPPING_COUNTRIES.has(code))

// Visitor country (CF-IPCountry) -> display currency. Derived from the
// country list above, so adding a country automatically adds its
// mapping. Only the listed markets map away from USD; every other
// country falls back to USD.
const COUNTRY_CURRENCY: Record<string, CurrencyCode> = Object.fromEntries(
  COUNTRY_OPTIONS.map((option) => [option.code, option.currency]),
)

export function countryOption(code: string | null): CountryOption | null {
  if (!code) return null
  return COUNTRY_OPTIONS.find((option) => option.code === code) ?? null
}

// Representative country for a currency: the first country in the A–Z
// list with that currency, with explicit overrides where the first
// match would be surprising (Ecuador also uses USD; Andorra and
// Liechtenstein come before Germany and Switzerland alphabetically).
// Used only when a stored currency exists with no stored country
// (legacy preference from before the country picker), so the switcher
// can still show a country.
const CURRENCY_REPRESENTATIVE_COUNTRY: Partial<Record<CurrencyCode, string>> = {
  USD: 'US',
  EUR: 'DE',
  XOF: 'SN',
  CHF: 'CH',
}

export function representativeCountryForCurrency(currency: CurrencyCode): string {
  return (
    CURRENCY_REPRESENTATIVE_COUNTRY[currency] ??
    COUNTRY_OPTIONS.find((option) => option.currency === currency)?.code ??
    DEFAULT_COUNTRY
  )
}

// Case-insensitive substring match on country name, country code, or
// currency code — what the switcher search uses. An empty query returns
// the full list.
export function filterCountryOptions(query: string): readonly CountryOption[] {
  const needle = query.trim().toLowerCase()
  if (!needle) return COUNTRY_OPTIONS
  return COUNTRY_OPTIONS.filter(
    (option) =>
      option.name.toLowerCase().includes(needle) ||
      option.code.toLowerCase().includes(needle) ||
      option.currency.toLowerCase().includes(needle),
  )
}

export const DEFAULT_COUNTRY = 'US'
export const DEFAULT_CURRENCY: CurrencyCode = 'USD'
export const DEFAULT_UNIT: DimensionUnit = 'in'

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
// The country is the primary stored value: a stored country implies its
// currency and (without a stored unit) its unit. A legacy stored
// currency with no stored country still wins for the currency, and its
// representative country is shown — the geo country is only used when
// neither a stored country nor a stored currency exists. With no stored
// unit, the effective currency decides the unit: a returning visitor
// who once picked EUR (but never touched the unit) gets millimetres,
// not the geo unit, so currency and unit stay in sync.
export function resolveVisitorDefaults(country: string | null): VisitorDefaults {
  const storedUnit = loadStoredUnit()
  const storedCurrency = loadStoredCurrency()
  const storedCountry = loadStoredCountry()
  const effectiveCountry =
    storedCountry ??
    (storedCurrency
      ? representativeCountryForCurrency(storedCurrency)
      : (country ?? DEFAULT_COUNTRY))
  const effectiveCurrency = storedCurrency ?? countryToCurrency(effectiveCountry)
  return {
    country: effectiveCountry,
    currency: effectiveCurrency,
    unit:
      storedUnit ??
      (storedCurrency ? defaultUnitForCurrency(storedCurrency) : countryToUnit(effectiveCountry)),
  }
}

// Resolves the unit for the very first client render, synchronously:
// 1. a stored manual unit wins;
// 2. a stored country/currency already tells us the visitor's default
//    unit (GB -> mm, US -> in) with no network round trip;
// 3. otherwise the page's guide default (metric -> mm, imperial -> in).
// On the server (static prerender) the stored lookups return null, so
// the guide default is used — the static HTML already shows mm for
// metric guides. The async geo effect still corrects first-time
// visitors afterwards (e.g. a first-time US visitor on a metric guide
// flips mm -> in once /api/geo resolves).
export function resolveInitialUnit(guideDefault: DimensionUnit): DimensionUnit {
  const storedUnit = loadStoredUnit()
  if (storedUnit) return storedUnit
  if (loadStoredCountry() || loadStoredCurrency()) return resolveVisitorDefaults(null).unit
  return guideDefault
}

const STORAGE_UNIT_KEY = 'besegem:unit'
const STORAGE_CURRENCY_KEY = 'besegem:currency'
const STORAGE_COUNTRY_KEY = 'besegem:country'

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

export function loadStoredCountry(): string | null {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null
    const value = window.localStorage.getItem(STORAGE_COUNTRY_KEY)
    return COUNTRY_OPTIONS.some((option) => option.code === value) ? value : null
  } catch {
    return null
  }
}

// Persist a manual choice. Called only from user-initiated unit/currency/
// country switches — never for a geo-derived default, so travelling to
// another country still picks up the new default. Failures (private
// mode, disabled storage) are swallowed: the preference just won't
// persist.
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

export function saveCountryPreference(country: string): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return
    window.localStorage.setItem(STORAGE_COUNTRY_KEY, country)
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
