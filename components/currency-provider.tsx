'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import {
  countryOption,
  countryToCurrency,
  DEFAULT_COUNTRY,
  DEFAULT_CURRENCY,
  loadStoredCountry,
  loadStoredCurrency,
  representativeCountryForCurrency,
  saveCountryPreference,
  saveCurrencyPreference,
  type CurrencyCode,
} from '@/lib/geo'
import { FALLBACK_RATES, fetchRates, type RatesResponse } from '@/lib/rates'
import { convertUsdCents, formatMoney } from '@/lib/currency'
import { useVisitorDefaults } from '@/lib/use-visitor-defaults'

interface CurrencyContextValue {
  // The visitor's country (ISO alpha-2). The country is the primary
  // state: its currency follows from the country mapping.
  country: string
  setCountry: (countryCode: string) => void
  currency: CurrencyCode
  // Kept for compatibility: sets the currency without changing the
  // country (the currency->country mapping is ambiguous for shared
  // currencies such as EUR). The switcher uses setCountry instead.
  setCurrency: (currency: CurrencyCode) => void
  // Increments on every manual country/currency pick (never for the
  // geo-derived default). Unit owners watch it to follow a manual
  // switch with the currency's default length unit.
  manualChangeId: number
  rates: Record<string, number>
  ratesSource: RatesResponse['source']
  // Converts a USD amount in cents to the current currency's smallest
  // unit (per-unit rounding, matching the server).
  convertCents: (usdCents: number) => number
  // Formats an amount already converted to the current currency.
  formatConverted: (convertedMinor: number) => string
  // Converts a USD amount and formats it in one step.
  formatCents: (usdCents: number) => string
}

const CurrencyContext = createContext<CurrencyContextValue | null>(null)

// Site-wide display country/currency. The initial state is resolved
// synchronously in a lazy initializer from localStorage, so a returning
// visitor's stored country and currency are already correct on the very
// first client render — the page never flashes back to the US default
// first. Prices are never blocked on the network: the fallback rates
// are in place from the first paint. Static HTML still pre-renders
// USD; React patches the differing text during hydration.
export function CurrencyProvider({ children }: { children: ReactNode }) {
  const visitor = useVisitorDefaults()
  const [locale, setLocaleState] = useState<{ country: string; currency: CurrencyCode }>(() => {
    const storedCountry = loadStoredCountry()
    const storedCurrency = loadStoredCurrency()
    return {
      // A stored country wins outright. With only a legacy stored
      // currency (no stored country), show its representative country.
      country:
        storedCountry ?? representativeCountryForCurrency(storedCurrency ?? DEFAULT_CURRENCY),
      // A stored currency wins outright; otherwise the stored (or
      // default) country's currency.
      currency: storedCurrency ?? countryToCurrency(storedCountry ?? DEFAULT_COUNTRY),
    }
  })
  const { country, currency } = locale
  const [manualChangeId, setManualChangeId] = useState(0)
  const [rates, setRates] = useState<Record<string, number>>(FALLBACK_RATES)
  const [ratesSource, setRatesSource] = useState<RatesResponse['source']>('fallback')
  const userChoseRef = useRef(false)

  // Apply the resolved geo default (country + currency) once. A manual
  // pick made before this resolves is never overwritten. When a stored
  // preference exists the lazy initializer already matches the resolved
  // default, so this is a no-op for returning visitors.
  useEffect(() => {
    if (!visitor.ready || userChoseRef.current) return
    if (visitor.country === country && visitor.currency === currency) return
    setLocaleState({ country: visitor.country, currency: visitor.currency })
  }, [visitor.ready, visitor.country, visitor.currency, country, currency])

  // Load live rates once per session. On any failure the fallback table
  // stays in place, so display conversion always has rates.
  useEffect(() => {
    let cancelled = false
    fetchRates().then((fetched) => {
      if (cancelled) return
      if (fetched) {
        setRates(fetched.rates)
        setRatesSource(fetched.source)
      }
    })
    return () => {
      cancelled = true
    }
  }, [])

  // Pick a country: the currency follows from the country mapping, the
  // unit sync follows from the currency, and both preferences persist.
  const setCountry = useCallback((nextCountry: string) => {
    const option = countryOption(nextCountry)
    if (!option) return
    const nextCurrency = option.currency
    userChoseRef.current = true
    setLocaleState({ country: option.code, currency: nextCurrency })
    setManualChangeId((id) => id + 1)
    saveCountryPreference(option.code)
    saveCurrencyPreference(nextCurrency)
  }, [])

  const setCurrency = useCallback((next: CurrencyCode) => {
    userChoseRef.current = true
    setLocaleState((prev) => ({ ...prev, currency: next }))
    setManualChangeId((id) => id + 1)
    saveCurrencyPreference(next)
  }, [])

  const value = useMemo<CurrencyContextValue>(() => {
    const rate = currency === 'USD' ? 1 : (rates[currency] ?? 1)
    return {
      country,
      setCountry,
      currency,
      setCurrency,
      manualChangeId,
      rates,
      ratesSource,
      convertCents: (usdCents: number) => convertUsdCents(usdCents, rate, currency),
      formatConverted: (convertedMinor: number) => formatMoney(convertedMinor, currency),
      formatCents: (usdCents: number) => formatMoney(convertUsdCents(usdCents, rate, currency), currency),
    }
  }, [country, currency, setCountry, setCurrency, manualChangeId, rates, ratesSource])

  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>
}

export function useCurrency(): CurrencyContextValue {
  const context = useContext(CurrencyContext)
  if (!context) throw new Error('useCurrency must be used inside CurrencyProvider')
  return context
}
