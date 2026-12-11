import type { CurrencyCode } from './geo'

// The six display/checkout currencies: USD plus the English-speaking and
// core markets from the geo map. All are 2-decimal currencies, so the
// smallest unit is always cents and conversion is a single rounding.
export const SUPPORTED_CURRENCIES: readonly CurrencyCode[] = ['USD', 'CAD', 'GBP', 'AUD', 'NZD', 'EUR']

export const CURRENCY_META: Record<CurrencyCode, { label: string; symbol: string }> = {
  USD: { label: 'US Dollar', symbol: '$' },
  CAD: { label: 'Canadian Dollar', symbol: '$' },
  GBP: { label: 'British Pound', symbol: '£' },
  AUD: { label: 'Australian Dollar', symbol: '$' },
  NZD: { label: 'New Zealand Dollar', symbol: '$' },
  EUR: { label: 'Euro', symbol: '€' },
}

export function isSupportedCurrency(value: unknown): value is CurrencyCode {
  return typeof value === 'string' && (SUPPORTED_CURRENCIES as readonly string[]).includes(value)
}

// Converts a USD amount in cents to the target currency's smallest unit,
// rounded to the nearest cent. The rate must come from the server-side
// rates (live/cache/fallback) — never from client input. Rounding is
// applied per unit here; the server rounds the same way, so a displayed
// unit price times quantity always equals the charged total.
export function convertUsdCents(usdCents: number, rate: number): number {
  return Math.round(usdCents * rate)
}

// Formats an amount already expressed in the currency's smallest unit,
// with the site's USD habits: 2 decimals, symbol prefix, en-US locale.
// The code is case-insensitive (Stripe reports lowercase codes); an
// unsupported code falls back to USD so formatting can never throw.
export function formatMoney(cents: number, currency: string): string {
  const normalized = currency.toUpperCase()
  const code = isSupportedCurrency(normalized) ? normalized : 'USD'
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: code,
  }).format(cents / 100)
}
