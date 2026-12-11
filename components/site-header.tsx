import { ArrowRight } from 'lucide-react'
import { CurrencySwitcher } from '@/components/currency-switcher'

const links = [
  { href: '/#versions', label: 'Explore lids' },
  { href: '/products/magnetic-aquarium-mesh-lid', label: 'Product details' },
  { href: '/#reviews', label: 'Reviews' },
  { href: '/#features', label: 'Features' },
  { href: '/#install', label: 'How to install' },
  { href: '/#specs', label: 'Sizing' },
  { href: '/blog', label: 'Care guides' },
  { href: '/#faq', label: 'FAQ' },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 text-foreground backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 md:h-20">
        <a href="/" className="flex shrink-0 items-center gap-2.5" aria-label="BESEGEM home">
          <span className="mesh size-8 rounded-lg bg-primary text-primary-foreground/40" aria-hidden="true" />
          <span className="text-xl font-bold tracking-tight">BESEGEM</span>
        </a>
        <p className="hidden text-sm font-medium text-muted-foreground lg:block">Thoughtful covers for happier fishkeeping</p>
        <a href="/products/magnetic-aquarium-mesh-lid#order-calculator" className="inline-flex shrink-0 items-center gap-2 rounded-full border border-border bg-card px-4 py-2.5 text-sm font-semibold text-card-foreground shadow-sm transition-shadow hover:shadow-md">
          Order Custom Lid <ArrowRight className="size-4" aria-hidden="true" />
        </a>
      </div>
      <nav aria-label="Main navigation" className="mx-auto max-w-6xl overflow-x-auto px-5">
        <ul className="flex w-max items-center gap-7 text-sm font-medium text-muted-foreground md:gap-9">
          <li className="flex items-center">
            <CurrencySwitcher />
          </li>
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="block border-b-2 border-transparent py-3 transition-colors hover:border-primary hover:text-foreground focus-visible:border-primary focus-visible:text-foreground">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
