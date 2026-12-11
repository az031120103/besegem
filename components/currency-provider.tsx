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
import { DEFAULT_CURRENCY, saveCurrencyPreference, type CurrencyCode } from '@/lib/geo'
import { FALLBACK_RATES, fetchRates, type RatesResponse } from '@/lib/rates'
import { convertUsdCents, formatMoney } from '@/lib/currency'
import { useVisitorDefaults } from '@/lib/use-visitor-defaults'

interface CurrencyContextValue {
  currency: CurrencyCode
  setCurrency: (currency: CurrencyCode) => void
  // Increments on every manual currency pick (never for the geo-derived
  // default). Unit owners watch it to follow a manual switch with the
  // currency's default length unit.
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

// Site-wide display currency. Initial render is always USD with the
// fallback rates (matching the statically rendered HTML), then the
// resolved default (stored preference, else geo default) and the live
// rates are applied once their lookups resolve. Prices are never blocked
// on the network: the fallback table is in place from the first paint.
export function CurrencyProvider({ children }: { children: ReactNode }) {
  const visitor = useVisitorDefaults()
  const [currency, setCurrencyState] = useState<CurrencyCode>(DEFAULT_CURRENCY)
  const [manualChangeId, setManualChangeId] = useState(0)
  const [rates, setRates] = useState<Record<string, number>>(FALLBACK_RATES)
  const [ratesSource, setRatesSource] = useState<RatesResponse['source']>('fallback')
  const userChoseRef = useRef(false)

  // Apply the resolved default currency once. A manual pick made before
  // this resolves is never overwritten.
  useEffect(() => {
    if (!visitor.ready || userChoseRef.current) return
    setCurrencyState(visitor.currency)
  }, [visitor.ready, visitor.currency])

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

  const setCurrency = useCallback((next: CurrencyCode) => {
    userChoseRef.current = true
    setCurrencyState(next)
    setManualChangeId((id) => id + 1)
    saveCurrencyPreference(next)
  }, [])

  const value = useMemo<CurrencyContextValue>(() => {
    const rate = currency === 'USD' ? 1 : (rates[currency] ?? 1)
    return {
      currency,
      setCurrency,
      manualChangeId,
      rates,
      ratesSource,
      convertCents: (usdCents: number) => convertUsdCents(usdCents, rate, currency),
      formatConverted: (convertedMinor: number) => formatMoney(convertedMinor, currency),
      formatCents: (usdCents: number) => formatMoney(convertUsdCents(usdCents, rate, currency), currency),
    }
  }, [currency, setCurrency, manualChangeId, rates, ratesSource])

  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>
}

export function useCurrency(): CurrencyContextValue {
  const context = useContext(CurrencyContext)
  if (!context) throw new Error('useCurrency must be used inside CurrencyProvider')
  return context
}
