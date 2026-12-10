'use client'

import { useId, useMemo, useState } from 'react'
import { AlertTriangle, CheckCircle2, Ruler } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import {
  MAX_LID_LENGTH_CM,
  MAX_LID_WIDTH_CM,
  checkLidFit,
  cmToInch,
  inchToCm,
  type LidFitResult,
  type UnitSystem,
} from '@/lib/rimless-tanks'

export interface LidFitCalculatorProps {
  defaultUnit?: UnitSystem
  defaultLengthCm?: number
  defaultWidthCm?: number
  contextLabel?: string
}

const UNIT_OPTIONS: ReadonlyArray<{ value: UnitSystem; label: string; suffix: string }> = [
  { value: 'imperial', label: 'Inches (in)', suffix: 'in' },
  { value: 'metric', label: 'Centimeters (cm)', suffix: 'cm' },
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

function formatOneDecimal(value: number): string {
  return String(Math.round(value * 10) / 10)
}

function cmToDisplay(cm: number | undefined, unit: UnitSystem): string {
  if (cm === undefined || !Number.isFinite(cm) || cm <= 0) return ''
  return formatOneDecimal(unit === 'imperial' ? cmToInch(cm) : cm)
}

function convertInput(value: string, from: UnitSystem, to: UnitSystem): string {
  if (from === to) return value
  const parsed = parseInput(value)
  if (parsed === null || Number.isNaN(parsed)) return value
  return formatOneDecimal(to === 'imperial' ? cmToInch(parsed) : inchToCm(parsed))
}

function toCm(value: number, unit: UnitSystem): number {
  return unit === 'imperial' ? inchToCm(value) : value
}

export function LidFitCalculator({
  defaultUnit = 'imperial',
  defaultLengthCm,
  defaultWidthCm,
  contextLabel,
}: LidFitCalculatorProps) {
  const baseId = useId()
  const lengthId = `${baseId}-length`
  const widthId = `${baseId}-width`
  const resultId = `${baseId}-result`

  const [unit, setUnit] = useState<UnitSystem>(defaultUnit)
  const [lengthInput, setLengthInput] = useState<string>(() => cmToDisplay(defaultLengthCm, defaultUnit))
  const [widthInput, setWidthInput] = useState<string>(() => cmToDisplay(defaultWidthCm, defaultUnit))

  const suffix = unit === 'imperial' ? 'in' : 'cm'

  const result = useMemo<LidFitResult | null>(() => {
    const length = parseInput(lengthInput)
    const width = parseInput(widthInput)
    if (length === null || width === null) return null
    return checkLidFit(toCm(length, unit), toCm(width, unit))
  }, [lengthInput, widthInput, unit])

  function handleUnitChange(next: UnitSystem) {
    if (next === unit) return
    setLengthInput((current) => convertInput(current, unit, next))
    setWidthInput((current) => convertInput(current, unit, next))
    setUnit(next)
  }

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
        <DimensionField id={lengthId} label="Tank length" value={lengthInput} suffix={suffix} onChange={setLengthInput} describedBy={resultId} />
        <DimensionField id={widthId} label="Tank width" value={widthInput} suffix={suffix} onChange={setWidthInput} describedBy={resultId} />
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
  describedBy: string
  onChange: (value: string) => void
}

function DimensionField({ id, label, value, suffix, describedBy, onChange }: DimensionFieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
      </label>
      <div className="flex items-center rounded-xl border border-input bg-background focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/30">
        <input
          id={id}
          type="number"
          inputMode="decimal"
          min={0}
          step={0.1}
          value={value}
          placeholder="0.0"
          aria-describedby={describedBy}
          onChange={(event) => onChange(event.target.value)}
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
            {`${formatOneDecimal(result.lengthCm)} × ${formatOneDecimal(result.widthCm)} cm`}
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
