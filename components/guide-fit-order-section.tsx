'use client'

import { useState } from 'react'
import { LidFitCalculator } from '@/components/lid-fit-calculator'
import { MeshLidOrderBox } from '@/components/mesh-lid-order-box'
import type { DimensionUnit } from '@/lib/pricing'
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
  const initialUnit: DimensionUnit = defaultUnit === 'imperial' ? 'in' : 'cm'
  const [unit, setUnit] = useState<DimensionUnit>(initialUnit)
  const [length, setLength] = useState(() => cmToUnitString(defaultLengthCm, initialUnit))
  const [width, setWidth] = useState(() => cmToUnitString(defaultWidthCm, initialUnit))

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
          onUnitChange={setUnit}
          onLengthChange={setLength}
          onWidthChange={setWidth}
        />
      </div>
      <div className="lg:w-[26rem]">
        <MeshLidOrderBox
          unit={unit}
          length={length}
          width={width}
          onUnitChange={setUnit}
          onLengthChange={setLength}
          onWidthChange={setWidth}
          hideDimensionInputs
        />
      </div>
    </section>
  )
}
