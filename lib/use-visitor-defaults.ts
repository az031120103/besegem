'use client'

import { useEffect, useState } from 'react'
import {
  DEFAULT_COUNTRY,
  DEFAULT_CURRENCY,
  DEFAULT_UNIT,
  fetchVisitorCountry,
  loadStoredCurrency,
  loadStoredUnit,
  resolveVisitorDefaults,
  type VisitorDefaults,
} from './geo'

// Resolves the visitor defaults (geo-derived, with a stored manual
// preference winning) once on mount. When `enabled` is false no network
// call is made — only the component that owns the unit state calls this
// with the default true, so a page never fetches /api/geo twice.
export function useVisitorDefaults(enabled = true): VisitorDefaults & { ready: boolean } {
  const [defaults, setDefaults] = useState<VisitorDefaults>({
    country: DEFAULT_COUNTRY,
    currency: DEFAULT_CURRENCY,
    unit: DEFAULT_UNIT,
  })
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (!enabled) return
    let cancelled = false
    // A stored preference for both values already answers everything
    // geo could — skip the network call entirely.
    if (loadStoredUnit() && loadStoredCurrency()) {
      setDefaults(resolveVisitorDefaults(null))
      setReady(true)
      return
    }
    fetchVisitorCountry().then((country) => {
      if (cancelled) return
      setDefaults(resolveVisitorDefaults(country))
      setReady(true)
    })
    return () => {
      cancelled = true
    }
  }, [enabled])

  return { ...defaults, ready }
}
