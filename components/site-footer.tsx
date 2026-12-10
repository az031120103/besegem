import { ArrowUpRight, Mail, MapPin } from 'lucide-react'
import { AMAZON_URL } from '@/lib/links'

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-secondary text-secondary-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-14">
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <div className="flex max-w-md flex-col items-start gap-4">
            <a href="/" className="flex items-center gap-2.5" aria-label="BESEGEM home"><span className="mesh size-8 rounded-lg bg-primary text-primary-foreground/40" aria-hidden="true" /><span className="text-xl font-bold tracking-tight">BESEGEM</span></a>
            <p className="text-2xl font-semibold leading-tight tracking-tight text-balance">An open tank, helping keep fish inside.</p>
            <a href={AMAZON_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-85">Shop on Amazon <ArrowUpRight className="size-4" aria-hidden="true" /></a>
          </div>
          <div className="flex flex-col gap-10 sm:flex-row sm:gap-16">
          <nav aria-label="Fit guides" className="flex flex-col gap-4 text-sm">
            <p className="font-semibold">Fit Guides</p>
            <a href="/brands" className="text-muted-foreground hover:text-foreground">All Rimless Brands</a>
            <a href="/sizes" className="text-muted-foreground hover:text-foreground">All Tank Sizes</a>
            <a href="/brands/ada" className="text-muted-foreground hover:text-foreground">ADA tank lids</a>
            <a href="/brands/uns" className="text-muted-foreground hover:text-foreground">UNS tank lids</a>
            <a href="/brands/waterbox" className="text-muted-foreground hover:text-foreground">Waterbox tank lids</a>
            <a href="/sizes/20-gallon-long" className="text-muted-foreground hover:text-foreground">20 gallon long</a>
            <a href="/sizes/40-breeder" className="text-muted-foreground hover:text-foreground">40 gallon breeder</a>
            <a href="/sizes/60cm-60l" className="text-muted-foreground hover:text-foreground">60 cm (60 L)</a>
          </nav>
          <div className="flex flex-col gap-4 text-sm">
            <p className="font-semibold">Get in touch</p>
            <a href="/about" className="text-muted-foreground hover:text-foreground">About BESEGEM</a>
            <a href="/about#contact" className="text-muted-foreground hover:text-foreground">Contact &amp; warranty</a>
            <a href="mailto:support@besegem.com" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground"><Mail className="size-4 shrink-0" aria-hidden="true" />support@besegem.com</a>
            <address className="inline-flex items-start gap-2 not-italic text-muted-foreground"><MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" /><span className="leading-relaxed">13162 Judith Street<br />Baldwin Park, CA</span></address>
          </div>
          </div>
        </div>
        <div className="flex flex-col gap-3 border-t border-border pt-6 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between"><p>{`© ${new Date().getFullYear()} BESEGEM · BESE Aquariums`}</p><p>Sold and shipped on Amazon.com</p></div>
      </div>
    </footer>
  )
}
