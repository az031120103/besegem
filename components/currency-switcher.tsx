'use client'

import { ChevronDown } from 'lucide-react'
import { CURRENCY_META, SUPPORTED_CURRENCIES } from '@/lib/currency'
import type { CurrencyCode } from '@/lib/geo'
import { useCurrency } from '@/components/currency-provider'

// Independent-store style currency switcher: the current currency code
// with a native dropdown. A manual pick takes effect immediately, is
// persisted (besegem:currency), and overrides the geo default.
export function CurrencySwitcher() {
  const { currency, setCurrency } = useCurrency()
  return (
    <span className="relative inline-flex shrink-0 items-center">
      <label htmlFor="currency-switcher" className="sr-only">
        Display currency
      </label>
      <select
        id="currency-switcher"
        value={currency}
        onChange={(event) => setCurrency(event.target.value as CurrencyCode)}
        aria-label="Display currency"
        className="min-h-9 cursor-pointer appearance-none rounded-full border border-border bg-card py-1.5 pl-3 pr-7 text-sm font-semibold text-card-foreground shadow-sm transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        {SUPPORTED_CURRENCIES.map((code) => (
          <option key={code} value={code}>
            {CURRENCY_META[code].flag} {CURRENCY_META[code].country} · {code} ({CURRENCY_META[code].symbol})
          </option>
        ))}
      </select>
      <ChevronDown
        className="pointer-events-none absolute right-2.5 size-4 text-muted-foreground"
        aria-hidden="true"
      />
    </span>
  )
}
