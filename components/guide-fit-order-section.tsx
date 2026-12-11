'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { LidFitCalculator } from '@/components/lid-fit-calculator'
import { MeshLidOrderBox } from '@/components/mesh-lid-order-box'
import type { DimensionUnit } from '@/lib/pricing'
import { loadStoredUnit, resolveInitialUnit, saveUnitPreference } from '@/lib/geo'
import { useVisitorDefaults } from '@/lib/use-visitor-defaults'
import { useCurrencyUnitSync } from '@/lib/use-currency-unit-sync'
import type { UnitSystem } from '@/lib/rimless-tanks'

export interface GuideFitOrderSectionProps {
  defaultUnit?: UnitSystem
  defaultLengthCm?: number
  defaultWidthCm?: number
  contextLabel?: string
}

// At most 2 decimals, trailing zeros trimmed ("20", "11.81", "508").
function cmToUnitString(cm: number, unit: DimensionUnit): string {
  const value = unit === 'in' ? cm / 2.54 : unit === 'mm' ? cm * 10 : cm
  return String(Math.round(value * 100) / 100)
}

function unitToCm(value: string, from: DimensionUnit): number | null {
  const trimmed = value.trim()
  if (trimmed === '') return null
  const parsed = Number(trimmed)
  if (!Number.isFinite(parsed)) return null
  return from === 'in' ? parsed * 2.54 : from === 'mm' ? parsed / 10 : parsed
}

// Brand/size guide section: the fit calculator and the order box share one
// size + unit, so picking cm in the fit check switches the order box too
// (and typing a size in either updates the other) — no page jump, no
// re-entering dimensions.
export function GuideFitOrderSection({
  defaultUnit = 'metric',
  defaultLengthCm = 60,
  defaultWidthCm = 30,
  contextLabel,
}: GuideFitOrderSectionProps) {
  // The metric default is millimetres, not centimetres: a guide's
  // 'metric' system only says "not inches". The visitor's own default
  // (stored country/currency, e.g. GB -> mm) is resolved synchronously
  // in the lazy initializers below, so a returning visitor's unit is
  // already correct on the very first client render.
  const initialUnit: DimensionUnit = defaultUnit === 'imperial' ? 'in' : 'mm'
  // The unit starts from the stored preference / stored visitor default
  // (lazy initializer, so the first client render already shows it)
  // and falls back to the guide default. Dimensions are converted into
  // that same unit, so a returning visitor never sees the default unit
  // flash first.
  const [unit, setUnit] = useState<DimensionUnit>(() => resolveInitialUnit(initialUnit))
  const [length, setLength] = useState(() =>
    cmToUnitString(defaultLengthCm, resolveInitialUnit(initialUnit)),
  )
  const [width, setWidth] = useState(() =>
    cmToUnitString(defaultWidthCm, resolveInitialUnit(initialUnit)),
  )

  // The children persist a manual unit pick themselves (in their unit
  // buttons); this ref only guards the one-time geo default below.
  const unitChosenRef = useRef(false)
  const handleUnitChange = (next: DimensionUnit) => {
    unitChosenRef.current = true
    setUnit(next)
  }

  // Follow a manual currency switch with the shared unit (USD -> in,
  // every other currency -> mm), converting the dimensions through
  // centimetres so the physical size never changes. The section owns the
  // shared state, so it persists the choice itself — the children stay
  // out of it in controlled mode.
  const applyCurrencyUnit = useCallback(
    (next: DimensionUnit) => {
      if (next === unit) return
      unitChosenRef.current = true
      const lengthCm = unitToCm(length, unit)
      const widthCm = unitToCm(width, unit)
      if (lengthCm !== null) setLength(cmToUnitString(lengthCm, next))
      if (widthCm !== null) setWidth(cmToUnitString(widthCm, next))
      setUnit(next)
      saveUnitPreference(next)
    },
    [unit, length, width],
  )
  useCurrencyUnitSync(applyCurrencyUnit)

  // Visitor default unit, applied once after the geo lookup resolves:
  // US visitors keep the guide default, everyone else gets millimetres.
  // A stored preference or a manual pick always wins, and a deep-link
  // unit in the URL wins over geo. The geo default is never saved as a
  // preference. Dimensions are converted through centimetres, so the
  // physical size never changes.
  const visitor = useVisitorDefaults()
  const geoAppliedRef = useRef(false)
  useEffect(() => {
    if (!visitor.ready || geoAppliedRef.current || unitChosenRef.current) return
    // A stored unit already owns the initial state (lazy initializer
    // above) — the geo default must never overwrite it.
    if (loadStoredUnit()) return
    if (new URLSearchParams(window.location.search).get('unit')) return
    geoAppliedRef.current = true
    if (visitor.unit === unit) return
    const lengthCm = unitToCm(length, unit)
    const widthCm = unitToCm(width, unit)
    if (lengthCm !== null) setLength(cmToUnitString(lengthCm, visitor.unit))
    if (widthCm !== null) setWidth(cmToUnitString(widthCm, visitor.unit))
    setUnit(visitor.unit)
  }, [visitor.ready, visitor.unit, unit, length, width])

  return (
    <section aria-labelledby="fit-check" className="flex flex-col gap-8 lg:flex-row lg:items-start">
      <div className="flex flex-1 flex-col gap-5">
        <h2 id="fit-check" className="text-2xl font-bold tracking-tight">
          Check your exact size
        </h2>
        <LidFitCalculator
          contextLabel={contextLabel}
          unit={unit}
          length={length}
          width={width}
          onUnitChange={handleUnitChange}
          onLengthChange={setLength}
          onWidthChange={setWidth}
        />
      </div>
      <div className="lg:w-[26rem]">
        <MeshLidOrderBox
          unit={unit}
          length={length}
          width={width}
          onUnitChange={handleUnitChange}
          onLengthChange={setLength}
          onWidthChange={setWidth}
          hideDimensionInputs
        />
      </div>
    </section>
  )
}
