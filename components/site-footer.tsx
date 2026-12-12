import { ArrowRight, Mail } from 'lucide-react'
import { CurrencySwitcher } from '@/components/currency-switcher'
import { PaymentBadges } from '@/components/payment-badges'

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-secondary text-secondary-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-14">
        <div className="flex flex-col justify-between gap-10 lg:flex-row">
          <div className="flex max-w-md flex-col items-start gap-4 lg:max-w-sm lg:shrink-0">
            <a href="/" className="flex items-center gap-2.5" aria-label="BESEGEM home"><span className="mesh size-8 rounded-lg bg-primary text-primary-foreground/40" aria-hidden="true" /><span className="text-xl font-bold tracking-tight">BESEGEM</span></a>
            <p className="text-2xl font-semibold leading-tight tracking-tight text-balance">An open tank, helping keep fish inside.</p>
            <a href="/products/magnetic-aquarium-mesh-lid#order-calculator" className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-85">Order Custom Lid <ArrowRight className="size-4" aria-hidden="true" /></a>
          </div>
          <div className="flex flex-col gap-10 sm:flex-row sm:flex-wrap sm:gap-x-12 sm:gap-y-10 lg:flex-nowrap lg:gap-12">
          <nav aria-label="Fit guides" className="flex flex-col gap-4 text-sm">
            <p className="font-semibold">Fit Guides</p>
            <a href="/brands" className="whitespace-nowrap text-muted-foreground hover:text-foreground">All Rimless Brands</a>
            <a href="/sizes" className="whitespace-nowrap text-muted-foreground hover:text-foreground">All Tank Sizes</a>
            <a href="/brands/ada" className="whitespace-nowrap text-muted-foreground hover:text-foreground">ADA tank lids</a>
            <a href="/brands/uns" className="whitespace-nowrap text-muted-foreground hover:text-foreground">UNS tank lids</a>
            <a href="/brands/waterbox" className="whitespace-nowrap text-muted-foreground hover:text-foreground">Waterbox tank lids</a>
            <a href="/sizes/20-gallon-long" className="whitespace-nowrap text-muted-foreground hover:text-foreground">20 gallon long</a>
            <a href="/sizes/40-breeder" className="whitespace-nowrap text-muted-foreground hover:text-foreground">40 gallon breeder</a>
            <a href="/sizes/60cm-60l" className="whitespace-nowrap text-muted-foreground hover:text-foreground">60 cm (60 L)</a>
          </nav>
          <nav aria-label="Policies and support" className="flex flex-col gap-4 text-sm">
            <p className="font-semibold">Policies &amp; Support</p>
            <a href="/order" className="whitespace-nowrap text-muted-foreground hover:text-foreground">Order Lookup</a>
            <a href="/refund-policy" className="whitespace-nowrap text-muted-foreground hover:text-foreground">Return &amp; Refund Policy</a>
            <a href="/shipping-policy" className="whitespace-nowrap text-muted-foreground hover:text-foreground">Shipping Policy</a>
            <a href="/terms" className="whitespace-nowrap text-muted-foreground hover:text-foreground">Terms of Service</a>
            <a href="/privacy" className="whitespace-nowrap text-muted-foreground hover:text-foreground">Privacy Policy</a>
          </nav>
          <div className="flex flex-col gap-4 text-sm">
            <p className="font-semibold">Get in touch</p>
            <a href="/about" className="whitespace-nowrap text-muted-foreground hover:text-foreground">About BESEGEM</a>
            <a href="/contact" className="whitespace-nowrap text-muted-foreground hover:text-foreground">Contact &amp; warranty</a>
            <a href="mailto:support@besegem.com" className="inline-flex items-center gap-2 whitespace-nowrap text-muted-foreground hover:text-foreground"><Mail className="size-4 shrink-0" aria-hidden="true" />support@besegem.com</a>
          </div>
          </div>
        </div>
        <div className="flex flex-col gap-4 border-t border-border pt-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col items-start gap-3 text-sm text-muted-foreground sm:flex-row sm:items-center sm:gap-6">
            <CurrencySwitcher />
            <p>{`© ${new Date().getFullYear()} BESEGEM · BESE Aquariums`}</p>
            <p>Direct-to-consumer store · support@besegem.com</p>
          </div>
          <PaymentBadges />
        </div>
      </div>
    </footer>
  )
}
