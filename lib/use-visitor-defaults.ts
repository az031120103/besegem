'use client'

import { useEffect, useState } from 'react'
import {
  fetchVisitorCountry,
  loadStoredCountry,
  loadStoredCurrency,
  loadStoredUnit,
  resolveVisitorDefaults,
  type VisitorDefaults,
} from './geo'

// Resolves the visitor defaults (geo-derived, with a stored manual
// preference winning) once on mount. When `enabled` is false no network
// call is made — only the component that owns the unit state calls this
// with the default true, so a page never fetches /api/geo twice.
//
// The initial state is resolved synchronously in a lazy initializer, so
// a returning visitor's stored country/currency/unit is already correct
// on the very first client render — no effect re-applies it afterwards,
// and the page never flashes back to the US default first. The effect
// below only runs the geo lookup when no stored preference answers
// everything (a stored country or a stored currency does; only a stored
// unit alone still needs geo for the country/currency).
export function useVisitorDefaults(enabled = true): VisitorDefaults & { ready: boolean } {
  const [defaults, setDefaults] = useState<VisitorDefaults>(() => resolveVisitorDefaults(null))
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (!enabled) return
    let cancelled = false
    // A stored preference already answers everything geo could —
    // skip the network call entirely. A stored country implies its
    // currency; a stored currency implies its representative country;
    // only a stored unit alone still needs geo for country/currency.
    if (loadStoredCountry() || loadStoredCurrency()) {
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
