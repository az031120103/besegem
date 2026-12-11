import type { CurrencyCode } from './geo'

// The supported display/checkout currencies: 93 currencies across 130
// countries (see COUNTRY_OPTIONS in geo.ts). Minor-unit rules differ by
// currency — see minorUnitDecimals() and convertUsdCents().
//
// Decimal rules (Stripe, https://docs.stripe.com/currencies):
// - Zero-decimal for charges: JPY, CLP, VND, KRW, PYG, RWF, XOF, XAF,
//   GNF, MGA. The API amount equals the whole-unit amount.
// - Three-decimal: BHD, JOD, KWD, OMR, TND. The API amount is in
//   thousandths (1 dinar/rial = 1000 fils/baisa).
// - ISK and UGX look zero-decimal but Stripe's special-cases table
//   requires the API amount as a two-decimal value that is always a
//   whole number of units: charge 5 ISK as 500, 5 UGX as 500. They are
//   therefore 2-decimal here, and convertUsdCents() rounds them to a
//   multiple of 100 minor units so a fractional króna/shilling can
//   never be charged.
// - HUF and TWD charge as normal two-decimal amounts (their
//   zero-decimal treatment applies to payouts only, which this site
//   never creates).
export const SUPPORTED_CURRENCIES: readonly CurrencyCode[] = [
  'AED',
  'ALL',
  'AMD',
  'AOA',
  'ARS',
  'AUD',
  'BAM',
  'BDT',
  'BGN',
  'BHD',
  'BOB',
  'BRL',
  'BWP',
  'CAD',
  'CHF',
  'CLP',
  'CNY',
  'COP',
  'CRC',
  'CZK',
  'DKK',
  'DOP',
  'DZD',
  'EGP',
  'ETB',
  'EUR',
  'FJD',
  'GBP',
  'GEL',
  'GHS',
  'GNF',
  'GTQ',
  'HKD',
  'HUF',
  'IDR',
  'ILS',
  'INR',
  'ISK',
  'JMD',
  'JOD',
  'JPY',
  'KES',
  'KGS',
  'KRW',
  'KWD',
  'KZT',
  'LBP',
  'LKR',
  'MAD',
  'MDL',
  'MGA',
  'MKD',
  'MNT',
  'MUR',
  'MXN',
  'MYR',
  'MZN',
  'NAD',
  'NGN',
  'NOK',
  'NPR',
  'NZD',
  'OMR',
  'PAB',
  'PEN',
  'PGK',
  'PHP',
  'PKR',
  'PLN',
  'PYG',
  'QAR',
  'RON',
  'RSD',
  'RWF',
  'SAR',
  'SEK',
  'SGD',
  'THB',
  'TJS',
  'TND',
  'TRY',
  'TWD',
  'TZS',
  'UAH',
  'UGX',
  'USD',
  'UYU',
  'UZS',
  'VND',
  'XAF',
  'XOF',
  'ZAR',
  'ZMW',
]

export interface CurrencyMeta {
  // Currency name, e.g. "Japanese Yen".
  label: string
  // Symbol shown with the code, e.g. "¥".
  symbol: string
  // Representative country/region for the currency, e.g. "Japan".
  // The switcher shows one row per country (from COUNTRY_OPTIONS), so
  // this is metadata only — a currency shared by several countries
  // (EUR, XOF, XAF) appears once per country there.
  country: string
  // Flag emoji for the representative country, e.g. "🇯🇵". Kept for
  // completeness; the switcher no longer displays flags.
  flag: string
}

export const CURRENCY_META: Record<CurrencyCode, CurrencyMeta> = {
  AED: { label: 'UAE Dirham', symbol: 'د.إ', country: 'United Arab Emirates', flag: '🇦🇪' },
  ALL: { label: 'Albanian Lek', symbol: 'L', country: 'Albania', flag: '🇦🇱' },
  AMD: { label: 'Armenian Dram', symbol: '֏', country: 'Armenia', flag: '🇦🇲' },
  AOA: { label: 'Angolan Kwanza', symbol: 'Kz', country: 'Angola', flag: '🇦🇴' },
  ARS: { label: 'Argentine Peso', symbol: '$', country: 'Argentina', flag: '🇦🇷' },
  AUD: { label: 'Australian Dollar', symbol: '$', country: 'Australia', flag: '🇦🇺' },
  BAM: { label: 'Bosnia-Herzegovina Convertible Mark', symbol: 'KM', country: 'Bosnia and Herzegovina', flag: '🇧🇦' },
  BDT: { label: 'Bangladeshi Taka', symbol: '৳', country: 'Bangladesh', flag: '🇧🇩' },
  BGN: { label: 'Bulgarian Lev', symbol: 'лв', country: 'Bulgaria', flag: '🇧🇬' },
  BHD: { label: 'Bahraini Dinar', symbol: '.د.ب', country: 'Bahrain', flag: '🇧🇭' },
  BOB: { label: 'Bolivian Boliviano', symbol: 'Bs', country: 'Bolivia', flag: '🇧🇴' },
  BRL: { label: 'Brazilian Real', symbol: 'R$', country: 'Brazil', flag: '🇧🇷' },
  BWP: { label: 'Botswanan Pula', symbol: 'P', country: 'Botswana', flag: '🇧🇼' },
  CAD: { label: 'Canadian Dollar', symbol: '$', country: 'Canada', flag: '🇨🇦' },
  CHF: { label: 'Swiss Franc', symbol: 'Fr', country: 'Switzerland', flag: '🇨🇭' },
  CLP: { label: 'Chilean Peso', symbol: '$', country: 'Chile', flag: '🇨🇱' },
  CNY: { label: 'Chinese Yuan', symbol: '¥', country: 'China', flag: '🇨🇳' },
  COP: { label: 'Colombian Peso', symbol: '$', country: 'Colombia', flag: '🇨🇴' },
  CRC: { label: 'Costa Rican Colón', symbol: '₡', country: 'Costa Rica', flag: '🇨🇷' },
  CZK: { label: 'Czech Koruna', symbol: 'Kč', country: 'Czechia', flag: '🇨🇿' },
  DKK: { label: 'Danish Krone', symbol: 'kr', country: 'Denmark', flag: '🇩🇰' },
  DOP: { label: 'Dominican Peso', symbol: 'RD$', country: 'Dominican Republic', flag: '🇩🇴' },
  DZD: { label: 'Algerian Dinar', symbol: 'د.ج', country: 'Algeria', flag: '🇩🇿' },
  EGP: { label: 'Egyptian Pound', symbol: 'E£', country: 'Egypt', flag: '🇪🇬' },
  ETB: { label: 'Ethiopian Birr', symbol: 'Br', country: 'Ethiopia', flag: '🇪🇹' },
  EUR: { label: 'Euro', symbol: '€', country: 'Eurozone', flag: '🇪🇺' },
  FJD: { label: 'Fijian Dollar', symbol: '$', country: 'Fiji', flag: '🇫🇯' },
  GBP: { label: 'British Pound', symbol: '£', country: 'United Kingdom', flag: '🇬🇧' },
  GEL: { label: 'Georgian Lari', symbol: '₾', country: 'Georgia', flag: '🇬🇪' },
  GHS: { label: 'Ghanaian Cedi', symbol: '₵', country: 'Ghana', flag: '🇬🇭' },
  GNF: { label: 'Guinean Franc', symbol: 'FG', country: 'Guinea', flag: '🇬🇳' },
  GTQ: { label: 'Guatemalan Quetzal', symbol: 'Q', country: 'Guatemala', flag: '🇬🇹' },
  HKD: { label: 'Hong Kong Dollar', symbol: 'HK$', country: 'Hong Kong', flag: '🇭🇰' },
  HUF: { label: 'Hungarian Forint', symbol: 'Ft', country: 'Hungary', flag: '🇭🇺' },
  IDR: { label: 'Indonesian Rupiah', symbol: 'Rp', country: 'Indonesia', flag: '🇮🇩' },
  ILS: { label: 'Israeli Shekel', symbol: '₪', country: 'Israel', flag: '🇮🇱' },
  INR: { label: 'Indian Rupee', symbol: '₹', country: 'India', flag: '🇮🇳' },
  ISK: { label: 'Icelandic Króna', symbol: 'kr', country: 'Iceland', flag: '🇮🇸' },
  JMD: { label: 'Jamaican Dollar', symbol: 'J$', country: 'Jamaica', flag: '🇯🇲' },
  JOD: { label: 'Jordanian Dinar', symbol: 'د.ا', country: 'Jordan', flag: '🇯🇴' },
  JPY: { label: 'Japanese Yen', symbol: '¥', country: 'Japan', flag: '🇯🇵' },
  KES: { label: 'Kenyan Shilling', symbol: 'KSh', country: 'Kenya', flag: '🇰🇪' },
  KGS: { label: 'Kyrgystani Som', symbol: 'с', country: 'Kyrgyzstan', flag: '🇰🇬' },
  KRW: { label: 'South Korean Won', symbol: '₩', country: 'South Korea', flag: '🇰🇷' },
  KWD: { label: 'Kuwaiti Dinar', symbol: 'د.ك', country: 'Kuwait', flag: '🇰🇼' },
  KZT: { label: 'Kazakhstani Tenge', symbol: '₸', country: 'Kazakhstan', flag: '🇰🇿' },
  LBP: { label: 'Lebanese Pound', symbol: 'ل.ل', country: 'Lebanon', flag: '🇱🇧' },
  LKR: { label: 'Sri Lankan Rupee', symbol: 'Rs', country: 'Sri Lanka', flag: '🇱🇰' },
  MAD: { label: 'Moroccan Dirham', symbol: 'د.م.', country: 'Morocco', flag: '🇲🇦' },
  MDL: { label: 'Moldovan Leu', symbol: 'L', country: 'Moldova', flag: '🇲🇩' },
  MGA: { label: 'Malagasy Ariary', symbol: 'Ar', country: 'Madagascar', flag: '🇲🇬' },
  MKD: { label: 'Macedonian Denar', symbol: 'ден', country: 'North Macedonia', flag: '🇲🇰' },
  MNT: { label: 'Mongolian Tugrik', symbol: '₮', country: 'Mongolia', flag: '🇲🇳' },
  MUR: { label: 'Mauritian Rupee', symbol: '₨', country: 'Mauritius', flag: '🇲🇺' },
  MXN: { label: 'Mexican Peso', symbol: '$', country: 'Mexico', flag: '🇲🇽' },
  MYR: { label: 'Malaysian Ringgit', symbol: 'RM', country: 'Malaysia', flag: '🇲🇾' },
  MZN: { label: 'Mozambican Metical', symbol: 'MT', country: 'Mozambique', flag: '🇲🇿' },
  NAD: { label: 'Namibian Dollar', symbol: '$', country: 'Namibia', flag: '🇳🇦' },
  NGN: { label: 'Nigerian Naira', symbol: '₦', country: 'Nigeria', flag: '🇳🇬' },
  NOK: { label: 'Norwegian Krone', symbol: 'kr', country: 'Norway', flag: '🇳🇴' },
  NPR: { label: 'Nepalese Rupee', symbol: '₨', country: 'Nepal', flag: '🇳🇵' },
  NZD: { label: 'New Zealand Dollar', symbol: '$', country: 'New Zealand', flag: '🇳🇿' },
  OMR: { label: 'Omani Rial', symbol: 'ر.ع.', country: 'Oman', flag: '🇴🇲' },
  PAB: { label: 'Panamanian Balboa', symbol: 'B/.', country: 'Panama', flag: '🇵🇦' },
  PEN: { label: 'Peruvian Sol', symbol: 'S/', country: 'Peru', flag: '🇵🇪' },
  PGK: { label: 'Papua New Guinean Kina', symbol: 'K', country: 'Papua New Guinea', flag: '🇵🇬' },
  PHP: { label: 'Philippine Peso', symbol: '₱', country: 'Philippines', flag: '🇵🇭' },
  PKR: { label: 'Pakistani Rupee', symbol: '₨', country: 'Pakistan', flag: '🇵🇰' },
  PLN: { label: 'Polish Zloty', symbol: 'zł', country: 'Poland', flag: '🇵🇱' },
  PYG: { label: 'Paraguayan Guarani', symbol: '₲', country: 'Paraguay', flag: '🇵🇾' },
  QAR: { label: 'Qatari Riyal', symbol: 'ر.ق', country: 'Qatar', flag: '🇶🇦' },
  RON: { label: 'Romanian Leu', symbol: 'lei', country: 'Romania', flag: '🇷🇴' },
  RSD: { label: 'Serbian Dinar', symbol: 'дин.', country: 'Serbia', flag: '🇷🇸' },
  RWF: { label: 'Rwandan Franc', symbol: 'FRw', country: 'Rwanda', flag: '🇷🇼' },
  SAR: { label: 'Saudi Riyal', symbol: 'ر.س', country: 'Saudi Arabia', flag: '🇸🇦' },
  SEK: { label: 'Swedish Krona', symbol: 'kr', country: 'Sweden', flag: '🇸🇪' },
  SGD: { label: 'Singapore Dollar', symbol: '$', country: 'Singapore', flag: '🇸🇬' },
  THB: { label: 'Thai Baht', symbol: '฿', country: 'Thailand', flag: '🇹🇭' },
  TJS: { label: 'Tajikistani Somoni', symbol: 'SM', country: 'Tajikistan', flag: '🇹🇯' },
  TND: { label: 'Tunisian Dinar', symbol: 'د.ت', country: 'Tunisia', flag: '🇹🇳' },
  TRY: { label: 'Turkish Lira', symbol: '₺', country: 'Türkiye', flag: '🇹🇷' },
  TWD: { label: 'New Taiwan Dollar', symbol: 'NT$', country: 'Taiwan', flag: '🇹🇼' },
  TZS: { label: 'Tanzanian Shilling', symbol: 'TSh', country: 'Tanzania', flag: '🇹🇿' },
  UAH: { label: 'Ukrainian Hryvnia', symbol: '₴', country: 'Ukraine', flag: '🇺🇦' },
  UGX: { label: 'Ugandan Shilling', symbol: 'USh', country: 'Uganda', flag: '🇺🇬' },
  USD: { label: 'US Dollar', symbol: '$', country: 'United States', flag: '🇺🇸' },
  UYU: { label: 'Uruguayan Peso', symbol: '$U', country: 'Uruguay', flag: '🇺🇾' },
  UZS: { label: 'Uzbekistani Som', symbol: "so'm", country: 'Uzbekistan', flag: '🇺🇿' },
  VND: { label: 'Vietnamese Dong', symbol: '₫', country: 'Vietnam', flag: '🇻🇳' },
  XAF: { label: 'Central African CFA Franc', symbol: 'FCFA', country: 'Cameroon', flag: '🇨🇲' },
  XOF: { label: 'West African CFA Franc', symbol: 'CFA', country: 'Senegal', flag: '🇸🇳' },
  ZAR: { label: 'South African Rand', symbol: 'R', country: 'South Africa', flag: '🇿🇦' },
  ZMW: { label: 'Zambian Kwacha', symbol: 'ZK', country: 'Zambia', flag: '🇿🇲' },
}

// Stripe zero-decimal currencies among the supported set, charge side:
// the smallest unit is the whole currency unit (1 yen, 1 won, 1
// guaraní, ...), not 1/100 of it. UGX is on Stripe's zero-decimal
// list but is NOT here: its special-cases rule requires a two-decimal
// API amount (see the header note).
export const ZERO_DECIMAL_CURRENCIES: ReadonlySet<CurrencyCode> = new Set([
  'JPY',
  'CLP',
  'VND',
  'KRW',
  'PYG',
  'RWF',
  'XOF',
  'XAF',
  'GNF',
  'MGA',
])

// Stripe three-decimal currencies among the supported set: the smallest
// unit is 1/1000 of the currency unit.
export const THREE_DECIMAL_CURRENCIES: ReadonlySet<CurrencyCode> = new Set([
  'BHD',
  'JOD',
  'KWD',
  'OMR',
  'TND',
])

// Currencies whose Stripe API amount must be a whole number of units
// expressed in two-decimal minor units (a multiple of 100). Stripe
// special cases: charge 5 ISK as 500, 5 UGX as 500 — fractions of a
// króna/shilling cannot be charged.
export const WHOLE_UNIT_TWO_DECIMAL_CURRENCIES: ReadonlySet<CurrencyCode> = new Set([
  'ISK',
  'UGX',
])

// Decimal places in the currency's smallest unit for charges: 0 for
// zero-decimal currencies, 3 for three-decimal currencies, 2 for
// everything else (including ISK/UGX, whose API amount is two-decimal
// by Stripe's special rule).
export function minorUnitDecimals(currency: CurrencyCode): number {
  if (ZERO_DECIMAL_CURRENCIES.has(currency)) return 0
  if (THREE_DECIMAL_CURRENCIES.has(currency)) return 3
  return 2
}

export function isSupportedCurrency(value: unknown): value is CurrencyCode {
  return typeof value === 'string' && (SUPPORTED_CURRENCIES as readonly string[]).includes(value)
}

// Converts a USD amount in cents to the target currency's smallest unit,
// rounded to the nearest minor unit. The rate must come from the
// server-side rates (live/cache/fallback) — never from client input.
// Rounding is applied per unit here; the server rounds the same way, so
// a displayed unit price times quantity always equals the charged total.
// Zero-decimal currencies convert through whole units: $44.34 at ¥161/$
// is 44.34 × 161 = ¥7,139, not 4434 × 161. Three-decimal currencies
// convert through thousandths. ISK/UGX are rounded to the nearest whole
// unit (multiple of 100 minor units) so no fractional króna/shilling
// is ever sent to Stripe.
export function convertUsdCents(usdCents: number, rate: number, currency: CurrencyCode): number {
  // usdCents / 100 is the USD amount; × rate is the foreign amount in
  // whole units; × 10^decimals converts to the smallest unit.
  const minor = Math.round((usdCents / 100) * rate * 10 ** minorUnitDecimals(currency))
  if (WHOLE_UNIT_TWO_DECIMAL_CURRENCIES.has(currency)) {
    return Math.round(minor / 100) * 100
  }
  return minor
}

// Formats an amount already expressed in the currency's smallest unit,
// with the site's USD habits: symbol prefix, en-US locale, and the
// currency's own decimal places (0 for JPY/KRW/..., 3 for BHD/KWD/...,
// 2 otherwise). The code is case-insensitive (Stripe reports lowercase
// codes); an unsupported code falls back to USD so formatting can never
// throw.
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
