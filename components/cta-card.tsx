import Link from 'next/link'
import { ArrowRight, Mail } from 'lucide-react'

interface CtaCardProps {
  title: string
  description: string
}

// Shared bottom-of-page card for /sizes and /brands: two exits —
// build a custom lid in the product configurator (enter the tank's
// outer dimensions for an instant price), or email support for help
// confirming the fit. There is no standalone contact-form page on the
// site, so the contact exit is mailto:support@besegem.com.
export function CtaCard({ title, description }: CtaCardProps) {
  return (
    <section
      aria-label={title}
      className="flex flex-col gap-5 rounded-2xl border border-border bg-card p-6 text-card-foreground sm:p-8"
    >
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
        <p className="max-w-2xl leading-relaxed text-muted-foreground">{description}</p>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <Link
          href="/products/magnetic-aquarium-mesh-lid#order-calculator"
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 font-semibold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          Build your custom lid
          <ArrowRight aria-hidden="true" className="size-5" />
        </Link>
        <a
          href="mailto:support@besegem.com"
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-border px-5 py-3 font-semibold transition-colors hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          <Mail aria-hidden="true" className="size-5" />
          Email support@besegem.com
        </a>
      </div>
    </section>
  )
}
