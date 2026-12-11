import type { DimensionUnit } from './pricing'

// Single source of truth for dimension precision across the configurator:
// millimetres are the smallest unit (integers only), centimetres keep at
// most 1 decimal, inches at most 2 decimals. Every input filter, unit
// conversion and display format in the order box, the fit calculator and
// the guide section must go through these helpers, so a raw floating
// point tail (e.g. 248.38000000000002) can never reach the UI or an error
// message.
export const DIMENSION_DECIMALS: Record<DimensionUnit, number> = {
  mm: 0,
  cm: 1,
  in: 2,
}

// Step values for the dimension inputs, matching DIMENSION_DECIMALS.
export const DIMENSION_STEPS: Record<DimensionUnit, string> = {
  mm: '1',
  cm: '0.1',
  in: '0.01',
}

export const MM_PER_UNIT: Record<DimensionUnit, number> = {
  in: 25.4,
  cm: 10,
  mm: 1,
}

/** Round a value to the precision allowed for `unit`. */
export function roundToUnit(value: number, unit: DimensionUnit): number {
  const factor = 10 ** DIMENSION_DECIMALS[unit]
  return Math.round(value * factor) / factor
}

/**
 * Plain dimension entry: digits and one decimal point, decimals capped
 * at the unit's precision (mm rejects the decimal point entirely).
 * No leading zeros ("02000" becomes "2000"). Kept as a string so the
 * displayed value is always exactly the sanitized text.
 */
export function sanitizeDimensionInput(raw: string, unit: DimensionUnit): string {
  const maxDecimals = DIMENSION_DECIMALS[unit]
  let cleaned = raw.replace(/[^0-9.]/g, '')
  const dotIndex = cleaned.indexOf('.')
  if (dotIndex !== -1) {
    const intPart = cleaned.slice(0, dotIndex)
    if (maxDecimals === 0) {
      cleaned = intPart
    } else {
      const decPart = cleaned
        .slice(dotIndex + 1)
        .replace(/\./g, '')
        .slice(0, maxDecimals)
      cleaned = `${intPart}.${decPart}`
    }
  }
  const [intPart, decPart] = cleaned.split('.')
  const trimmedInt = intPart.replace(/^0+(?=\d)/, '')
  return decPart === undefined ? trimmedInt : `${trimmedInt}.${decPart}`
}

/** Format a dimension value at the unit's precision, trailing zeros trimmed ("610", "60.9", "23.62"). */
export function formatDimensionValue(value: number, unit: DimensionUnit): string {
  return String(roundToUnit(value, unit))
}

/** Convert a dimension string from one unit to another, formatted at the target unit's precision. */
export function convertDimensionValue(value: string, from: DimensionUnit, to: DimensionUnit): string {
  if (from === to) return value
  const trimmed = value.trim()
  if (trimmed === '') return value
  const parsed = Number(trimmed)
  if (!Number.isFinite(parsed)) return value
  return formatDimensionValue((parsed * MM_PER_UNIT[from]) / MM_PER_UNIT[to], to)
}

/** Format a centimetre value as a string in `unit` (guide presets, fit-check defaults). */
export function cmToUnitString(cm: number, unit: DimensionUnit): string {
  const value = unit === 'in' ? cm / 2.54 : unit === 'mm' ? cm * 10 : cm
  return formatDimensionValue(value, unit)
}

/**
 * Convert a dimension number to centimetres, rounded to 1 decimal —
 * the granularity the fit check compares at. Same rounding as
 * inchToCm in rimless-tanks; kept here so the fit calculator and the
 * guide section share one conversion instead of two near-duplicates.
 */
export function toCm(value: number, unit: DimensionUnit): number {
  if (unit === 'in') return Math.round(value * 2.54 * 10) / 10
  if (unit === 'mm') return Math.round(value) / 10
  return Math.round(value * 10) / 10
}

/** Parse a dimension string and convert it to centimetres (1 decimal), or null when empty/invalid. */
export function unitToCm(value: string, from: DimensionUnit): number | null {
  const trimmed = value.trim()
  if (trimmed === '') return null
  const parsed = Number(trimmed)
  if (!Number.isFinite(parsed)) return null
  return toCm(parsed, from)
}
