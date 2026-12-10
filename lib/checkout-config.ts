export const isStripeCheckoutEnabled: boolean =
  process.env.NEXT_PUBLIC_ENABLE_STRIPE_CHECKOUT === 'true'

export const INQUIRY_EMAIL: string =
  process.env.NEXT_PUBLIC_INQUIRY_EMAIL || 'support@besegem.com'

export type LidVersion = 'feeding-window' | 'classic'

export interface WorldwideInquiryParams {
  label: string
  dimensions?: string
  version?: LidVersion
}

const VERSION_LABELS: Record<LidVersion, string> = {
  'feeding-window': 'Feeding window version',
  classic: 'Classic version',
}

export function buildWorldwideInquiryMailto(params: WorldwideInquiryParams): string {
  const label = params.label.trim() || 'BESEGEM DIY Magnetic Mesh Lid'
  const dimensions = params.dimensions?.trim()
  const versionLabel = params.version ? VERSION_LABELS[params.version] : undefined

  const subject = `Worldwide order inquiry: ${label}${dimensions ? ` (${dimensions})` : ''}`

  const bodyLines: string[] = [
    'Hi BESEGEM team,',
    '',
    `I would like to order: ${label}`,
    `Version: ${versionLabel ?? '[Feeding window / Classic]'}`,
    `Tank brand / model: [e.g. ADA 60-P, UNS 60U, Waterbox Cube 20]`,
    `Tank outer size (L x W): ${dimensions || '[length x width in cm or inches]'}`,
    'Overflow / HOB filter / cable cutouts needed: [yes / no, details]',
    'Quantity: [1]',
    'Ship-to country: [country]',
    'Postal code: [postal code]',
    '',
    'Thank you!',
  ]

  const query = [
    `subject=${encodeURIComponent(subject)}`,
    `body=${encodeURIComponent(bodyLines.join('\r\n'))}`,
  ].join('&')

  return `mailto:${INQUIRY_EMAIL}?${query}`
}
