import type { CurrencyCode } from './geo'

// The supported display/checkout currencies: USD plus the mapped
// markets from the geo table. Most are 2-decimal currencies, but JPY,
// CLP and VND are zero-decimal in Stripe — their smallest unit is the
// whole yen/peso/dong, so conversion and formatting must not divide by
// 100 for them. See minorUnitDecimals() and convertUsdCents().
export const SUPPORTED_CURRENCIES: readonly CurrencyCode[] = [
  'USD',
  'CAD',
  'GBP',
  'AUD',
  'NZD',
  'EUR',
  'JPY',
  'SGD',
  'CHF',
  'SEK',
  'TRY',
  'AED',
  'SAR',
  'ILS',
  'QAR',
  'BRL',
  'CLP',
  'COP',
  'PEN',
  'MYR',
  'THB',
  'PHP',
  'IDR',
  'VND',
  'ZAR',
  'NGN',
  'KES',
  'EGP',
]

export interface CurrencyMeta {
  // Currency name, e.g. "Japanese Yen".
  label: string
  // Symbol shown with the code, e.g. "¥".
  symbol: string
  // Representative country/region for the switcher label, e.g. "Japan".
  country: string
  // Flag emoji for the switcher label, e.g. "🇯🇵".
  flag: string
}

export const CURRENCY_META: Record<CurrencyCode, CurrencyMeta> = {
  USD: { label: 'US Dollar', symbol: '$', country: 'United States', flag: '🇺🇸' },
  CAD: { label: 'Canadian Dollar', symbol: '$', country: 'Canada', flag: '🇨🇦' },
  GBP: { label: 'British Pound', symbol: '£', country: 'United Kingdom', flag: '🇬🇧' },
  AUD: { label: 'Australian Dollar', symbol: '$', country: 'Australia', flag: '🇦🇺' },
  NZD: { label: 'New Zealand Dollar', symbol: '$', country: 'New Zealand', flag: '🇳🇿' },
  EUR: { label: 'Euro', symbol: '€', country: 'Eurozone', flag: '🇪🇺' },
  JPY: { label: 'Japanese Yen', symbol: '¥', country: 'Japan', flag: '🇯🇵' },
  SGD: { label: 'Singapore Dollar', symbol: '$', country: 'Singapore', flag: '🇸🇬' },
  CHF: { label: 'Swiss Franc', symbol: 'Fr', country: 'Switzerland', flag: '🇨🇭' },
  SEK: { label: 'Swedish Krona', symbol: 'kr', country: 'Sweden', flag: '🇸🇪' },
  TRY: { label: 'Turkish Lira', symbol: '₺', country: 'Türkiye', flag: '🇹🇷' },
  AED: { label: 'UAE Dirham', symbol: 'د.إ', country: 'United Arab Emirates', flag: '🇦🇪' },
  SAR: { label: 'Saudi Riyal', symbol: 'ر.س', country: 'Saudi Arabia', flag: '🇸🇦' },
  ILS: { label: 'Israeli Shekel', symbol: '₪', country: 'Israel', flag: '🇮🇱' },
  QAR: { label: 'Qatari Riyal', symbol: 'ر.ق', country: 'Qatar', flag: '🇶🇦' },
  BRL: { label: 'Brazilian Real', symbol: 'R$', country: 'Brazil', flag: '🇧🇷' },
  CLP: { label: 'Chilean Peso', symbol: '$', country: 'Chile', flag: '🇨🇱' },
  COP: { label: 'Colombian Peso', symbol: '$', country: 'Colombia', flag: '🇨🇴' },
  PEN: { label: 'Peruvian Sol', symbol: 'S/', country: 'Peru', flag: '🇵🇪' },
  MYR: { label: 'Malaysian Ringgit', symbol: 'RM', country: 'Malaysia', flag: '🇲🇾' },
  THB: { label: 'Thai Baht', symbol: '฿', country: 'Thailand', flag: '🇹🇭' },
  PHP: { label: 'Philippine Peso', symbol: '₱', country: 'Philippines', flag: '🇵🇭' },
  IDR: { label: 'Indonesian Rupiah', symbol: 'Rp', country: 'Indonesia', flag: '🇮🇩' },
  VND: { label: 'Vietnamese Dong', symbol: '₫', country: 'Vietnam', flag: '🇻🇳' },
  ZAR: { label: 'South African Rand', symbol: 'R', country: 'South Africa', flag: '🇿🇦' },
  NGN: { label: 'Nigerian Naira', symbol: '₦', country: 'Nigeria', flag: '🇳🇬' },
  KES: { label: 'Kenyan Shilling', symbol: 'KSh', country: 'Kenya', flag: '🇰🇪' },
  EGP: { label: 'Egyptian Pound', symbol: 'E£', country: 'Egypt', flag: '🇪🇬' },
}

// Stripe zero-decimal currencies among the supported set: the smallest
// unit is the whole currency unit (1 yen, 1 peso, 1 dong), not 1/100 of
// it. Every other supported currency is 2-decimal.
export const ZERO_DECIMAL_CURRENCIES: ReadonlySet<CurrencyCode> = new Set(['JPY', 'CLP', 'VND'])

// Decimal places in the currency's smallest unit: 0 for zero-decimal
// currencies, 2 for everything else we support.
export function minorUnitDecimals(currency: CurrencyCode): number {
  return ZERO_DECIMAL_CURRENCIES.has(currency) ? 0 : 2
}

export function isSupportedCurrency(value: unknown): value is CurrencyCode {
  return typeof value === 'string' && (SUPPORTED_CURRENCIES as readonly string[]).includes(value)
}

// Converts a USD amount in cents to the target currency's smallest unit,
// rounded to the nearest minor unit. The rate must come from the
// server-side rates (live/cache/fallback) — never from client input.
// Rounding is applied per unit here; the server rounds the same way, so
// a displayed unit price times quantity always equals the charged total.
// Zero-decimal currencies convert through whole units: $44.34 at ¥156/$
// is 44.34 × 156 = ¥6,917, not 4434 × 156.
export function convertUsdCents(usdCents: number, rate: number, currency: CurrencyCode): number {
  // usdCents / 100 is the USD amount; × rate is the foreign amount in
  // whole units; × 10^decimals converts to the smallest unit.
  return Math.round((usdCents / 100) * rate * 10 ** minorUnitDecimals(currency))
}

// Formats an amount already expressed in the currency's smallest unit,
// with the site's USD habits: symbol prefix, en-US locale, and the
// currency's own decimal places (0 for JPY/CLP/VND, 2 otherwise). The
// code is case-insensitive (Stripe reports lowercase codes); an
// unsupported code falls back to USD so formatting can never throw.
export function formatMoney(minorUnits: number, currency: string): string {
  const normalized = currency.toUpperCase()
  const code = isSupportedCurrency(normalized) ? normalized : 'USD'
  const decimals = minorUnitDecimals(code)
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: code,
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(minorUnits / 10 ** decimals)
}
