'use client'

import { useEffect, useRef } from 'react'
import { defaultUnitForCurrency } from '@/lib/geo'
import { useCurrency } from '@/components/currency-provider'
import type { DimensionUnit } from '@/lib/pricing'

// Follows a manual currency switch with the length unit: USD measures in
// inches, every other currency in millimetres. Fires only when the user
// picks a currency in the switcher — never on mount, and never for the
// geo-derived default (the geo effect owns that). The owner passes the
// same apply function its unit buttons use, so dimensions are converted
// (the physical size never changes) and the choice is persisted. Only
// the component that owns the unit state calls this — in controlled mode
// the parent section runs its own sync and children pass a no-op.
export function useCurrencyUnitSync(applyUnit: (next: DimensionUnit) => void): void {
  const { currency, manualChangeId } = useCurrency()
  const seenRef = useRef(manualChangeId)
  const applyRef = useRef(applyUnit)

  // Keep the latest apply function without re-running the effect below
  // when its identity changes between renders.
  useEffect(() => {
    applyRef.current = applyUnit
  })

  useEffect(() => {
    if (manualChangeId === seenRef.current) return
    seenRef.current = manualChangeId
    applyRef.current(defaultUnitForCurrency(currency))
  }, [manualChangeId, currency])
}
