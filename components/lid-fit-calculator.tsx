'use client'

import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { AlertTriangle, CheckCircle2, Ruler } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import {
  MAX_LID_LENGTH_CM,
  MAX_LID_WIDTH_CM,
  checkLidFit,
  cmToInch,
  type LidFitResult,
  type UnitSystem,
} from '@/lib/rimless-tanks'
import type { DimensionUnit } from '@/lib/pricing'
import {
  DIMENSION_STEPS,
  convertDimensionValue,
  formatDimensionValue,
  sanitizeDimensionInput,
  toCm,
} from '@/lib/dimensions'
import { loadStoredUnit, resolveInitialUnit, saveUnitPreference } from '@/lib/geo'
import { useVisitorDefaults } from '@/lib/use-visitor-defaults'
import { useCurrencyUnitSync } from '@/lib/use-currency-unit-sync'

export interface LidFitCalculatorProps {
  defaultUnit?: UnitSystem
  defaultLengthCm?: number
  defaultWidthCm?: number
  contextLabel?: string
  // Controlled mode: unit + dimensions live in the parent section so the
  // fit calculator and the order box stay in sync.
  unit?: DimensionUnit
  length?: string
  width?: string
  onUnitChange?: (unit: DimensionUnit) => void
  onLengthChange?: (value: string) => void
  onWidthChange?: (value: string) => void
}

const UNIT_OPTIONS: ReadonlyArray<{ value: DimensionUnit; label: string; suffix: string }> = [
  { value: 'in', label: 'in', suffix: 'in' },
  { value: 'cm', label: 'cm', suffix: 'cm' },
  { value: 'mm', label: 'mm', suffix: 'mm' },
]

const MAX_LENGTH_IN = cmToInch(MAX_LID_LENGTH_CM)
const MAX_WIDTH_IN = cmToInch(MAX_LID_WIDTH_CM)
const MAX_SIZE_LABEL = `${MAX_LID_LENGTH_CM} × ${MAX_LID_WIDTH_CM} cm (${MAX_LENGTH_IN}" × ${MAX_WIDTH_IN}")`

function parseInput(value: string): number | null {
  const trimmed = value.trim()
  if (trimmed === '') return null
  const parsed = Number(trimmed)
  return Number.isFinite(parsed) ? parsed : Number.NaN
}

// Default/preset sizes (in cm) shown in the current unit, at the unit's
// precision: mm integers, cm 1 decimal, in 2 decimals. (cmToInch rounds
// to 1 decimal, so inches go through the raw cm value instead.)
function cmToDisplay(cm: number | undefined, unit: DimensionUnit): string {
  if (cm === undefined || !Number.isFinite(cm) || cm <= 0) return ''
  return unit === 'in'
    ? formatDimensionValue(cm / 2.54, 'in')
    : unit === 'mm'
      ? formatDimensionValue(cm * 10, 'mm')
      : formatDimensionValue(cm, 'cm')
}

// Dimension precision (decimals, sanitizing, conversion) lives in
// lib/dimensions.ts so the order box, fit calculator and guide section
// share one rule: mm integers only, cm at most 1 decimal, in at most 2.
// convertInput / toCm below are the shared helpers, imported above.

export function LidFitCalculator({
  defaultUnit = 'imperial',
  defaultLengthCm,
  defaultWidthCm,
  contextLabel,
  unit: controlledUnit,
  length: controlledLength,
  width: controlledWidth,
  onUnitChange,
  onLengthChange,
  onWidthChange,
}: LidFitCalculatorProps) {
  const baseId = useId()
  const lengthId = `${baseId}-length`
  const widthId = `${baseId}-width`
  const resultId = `${baseId}-result`

  // The metric default is millimetres, not centimetres. The stored
  // visitor default (stored country/currency, e.g. GB -> mm) is resolved
  // synchronously in the lazy initializers below, so a returning
  // visitor's unit is already correct on the first client render.
  const initialUnit: DimensionUnit = defaultUnit === 'imperial' ? 'in' : 'mm'
  // The unit starts from the stored preference / stored visitor default
  // (lazy initializer, so the first client render already shows it)
  // and falls back to the page default. Dimensions are converted into
  // that same unit, so a returning visitor never sees the default unit
  // flash first.
  const [internalUnit, setInternalUnit] = useState<DimensionUnit>(() => resolveInitialUnit(initialUnit))
  const [internalLength, setInternalLength] = useState<string>(() =>
    cmToDisplay(defaultLengthCm, resolveInitialUnit(initialUnit)),
  )
  const [internalWidth, setInternalWidth] = useState<string>(() =>
    cmToDisplay(defaultWidthCm, resolveInitialUnit(initialUnit)),
  )

  // Controlled mode: the parent owns unit + dimensions.
  const unit = controlledUnit ?? internalUnit
  const lengthInput = controlledLength ?? internalLength
  const widthInput = controlledWidth ?? internalWidth

  const suffix = unit

  const setUnitValue = (next: DimensionUnit) => {
    if (onUnitChange) onUnitChange(next)
    else setInternalUnit(next)
  }
  const setLengthValue = (value: string) => {
    if (onLengthChange) onLengthChange(value)
    else setInternalLength(value)
  }
  const setWidthValue = (value: string) => {
    if (onWidthChange) onWidthChange(value)
    else setInternalWidth(value)
  }

  const result = useMemo<LidFitResult | null>(() => {
    const length = parseInput(lengthInput)
    const width = parseInput(widthInput)
    if (length === null || width === null) return null
    return checkLidFit(toCm(length, unit), toCm(width, unit))
  }, [lengthInput, widthInput, unit])

  function handleUnitChange(next: DimensionUnit) {
    if (next === unit) return
    unitChosenRef.current = true
    setLengthValue(convertDimensionValue(lengthInput, unit, next))
    setWidthValue(convertDimensionValue(widthInput, unit, next))
    setUnitValue(next)
    saveUnitPreference(next)
  }

  // Follow a manual currency switch with the unit (USD -> in, every
  // other currency -> mm), converting the inputs so the physical size
  // never changes. Controlled mode: the parent section owns the unit
  // and runs its own sync, so this calculator stays out of it.
  useCurrencyUnitSync(controlledUnit === undefined ? handleUnitChange : () => {})

  // Visitor default unit (uncontrolled mode only — the parent owns the
  // unit in controlled mode). Applied once, after the geo lookup
  // resolves. See the order box for the full rule: stored preference or
  // a manual pick always wins; the geo default is never saved.
  const visitor = useVisitorDefaults(controlledUnit === undefined)
  const geoAppliedRef = useRef(false)
  const unitChosenRef = useRef(false)
  useEffect(() => {
    if (!visitor.ready || geoAppliedRef.current || unitChosenRef.current) return
    if (controlledUnit !== undefined) return
    // A stored unit already owns the initial state (lazy initializer
    // above) — the geo default must never overwrite it.
    if (loadStoredUnit()) return
    geoAppliedRef.current = true
    if (visitor.unit === unit) return
    setLengthValue(convertDimensionValue(lengthInput, unit, visitor.unit))
    setWidthValue(convertDimensionValue(widthInput, unit, visitor.unit))
    setUnitValue(visitor.unit)
  }, [visitor.ready, visitor.unit, unit, lengthInput, widthInput, controlledUnit])

  return (
    <section
      aria-labelledby={`${baseId}-title`}
      className="flex flex-col gap-6 rounded-3xl border border-border bg-card p-6 text-card-foreground md:p-8"
    >
      <div className="flex flex-col gap-2">
        <p className="flex items-center gap-2 text-sm font-semibold text-primary-text">
          <Ruler className="size-4" aria-hidden="true" />
          FIT CHECK
        </p>
        <h3 id={`${baseId}-title`} className="text-2xl font-semibold tracking-tight text-balance">
          {contextLabel ? `Will the DIY mesh lid fit your ${contextLabel}?` : 'Will the DIY mesh lid fit your tank?'}
        </h3>
        <p className="leading-relaxed text-muted-foreground text-pretty">
          Enter the outer length and width of your tank glass. One cut-to-fit kit covers up to {MAX_SIZE_LABEL}.
        </p>
      </div>

      <div role="group" aria-label="Measurement unit" className="flex w-fit gap-1 rounded-xl bg-secondary p-1">
        {UNIT_OPTIONS.map((option) => {
          const active = option.value === unit
          return (
            <Button
              key={option.value}
              type="button"
              variant={active ? 'default' : 'ghost'}
              size="lg"
              aria-pressed={active}
              onClick={() => handleUnitChange(option.value)}
              className={cn('rounded-lg px-4 font-semibold', !active && 'text-muted-foreground')}
            >
              {option.label}
            </Button>
          )
        })}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <DimensionField id={lengthId} label="Tank length" value={lengthInput} suffix={suffix} unit={unit} onChange={setLengthValue} describedBy={resultId} />
        <DimensionField id={widthId} label="Tank width" value={widthInput} suffix={suffix} unit={unit} onChange={setWidthValue} describedBy={resultId} />
      </div>

      <div id={resultId} aria-live="polite">
        <FitResult result={result} />
      </div>
    </section>
  )
}

interface DimensionFieldProps {
  id: string
  label: string
  value: string
  suffix: string
  unit: DimensionUnit
  describedBy: string
  onChange: (value: string) => void
}

// Placeholder decimals match the unit's precision (mm integers, cm 1 decimal, in 2).
const PLACEHOLDERS: Record<DimensionUnit, string> = { mm: '0', cm: '0.0', in: '0.00' }

function DimensionField({ id, label, value, suffix, unit, describedBy, onChange }: DimensionFieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
      </label>
      <div className="flex items-center rounded-xl border border-input bg-background focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/30">
        <input
          id={id}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          step={DIMENSION_STEPS[unit]}
          value={value}
          placeholder={PLACEHOLDERS[unit]}
          aria-describedby={describedBy}
          onChange={(event) => onChange(sanitizeDimensionInput(event.target.value, unit))}
          className="min-h-12 w-full min-w-0 bg-transparent px-4 font-mono text-lg outline-none placeholder:text-muted-foreground"
        />
        <span className="px-4 font-mono text-sm text-muted-foreground" aria-hidden="true">
          {suffix}
        </span>
      </div>
    </div>
  )
}

function FitResult({ result }: { result: LidFitResult | null }) {
  if (result === null) {
    return (
      <p className="rounded-2xl bg-secondary p-5 text-sm leading-relaxed text-muted-foreground">
        Enter both length and width to check your fit.
      </p>
    )
  }

  if (!result.fits) {
    return (
      <div role="alert" className="flex flex-col gap-3 rounded-2xl border-2 border-destructive bg-destructive/10 p-5">
        <p className="flex items-center gap-2 font-semibold text-destructive">
          <AlertTriangle className="size-5 shrink-0" aria-hidden="true" />
          This size is not covered by one kit
        </p>
        <p className="leading-relaxed text-foreground">{result.reason}</p>
        <p className="text-sm leading-relaxed text-muted-foreground">
          A single BESEGEM DIY magnetic mesh kit covers a maximum of {MAX_SIZE_LABEL}. Please double-check your
          measurements before ordering.
        </p>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-emerald-700/30 bg-emerald-50 p-5">
      <p className="flex w-fit items-center gap-2 rounded-full bg-emerald-700 px-4 py-2 text-sm font-semibold text-emerald-50">
        <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
        {`Fits one kit (≤ ${MAX_LID_LENGTH_CM} × ${MAX_LID_WIDTH_CM} cm / ${MAX_LENGTH_IN}" × ${MAX_WIDTH_IN}")`}
      </p>
      <dl className="grid grid-cols-2 gap-3">
        <div className="flex flex-col gap-1 rounded-xl bg-background p-4">
          <dt className="text-xs font-semibold text-muted-foreground">Metric</dt>
          <dd className="font-mono text-lg font-semibold text-foreground">
            {`${Math.round(result.lengthCm * 10)} × ${Math.round(result.widthCm * 10)} mm`}
          </dd>
        </div>
        <div className="flex flex-col gap-1 rounded-xl bg-background p-4">
          <dt className="text-xs font-semibold text-muted-foreground">Imperial</dt>
          <dd className="font-mono text-lg font-semibold text-foreground">
            {`${cmToInch(result.lengthCm)}" × ${cmToInch(result.widthCm)}"`}
          </dd>
        </div>
      </dl>
      <p className="text-sm leading-relaxed text-foreground text-pretty">{result.trimAllowanceNote}</p>
    </div>
  )
}
