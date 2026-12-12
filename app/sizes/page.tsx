import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { TankLidDiagram } from '@/components/tank-lid-diagram'
import { CtaCard } from '@/components/cta-card'
import {
  MAX_LID_LENGTH_CM,
  MAX_LID_WIDTH_CM,
  MAX_TANK_GALLONS,
  SIZE_GUIDES,
  cmToInch,
  type SizeGuide,
} from '@/lib/rimless-tanks'

export const dynamic = 'force-static'

const pageUrl = 'https://www.besegem.com/sizes'
const title = 'Aquarium Lid Size Guide | 5 to 75 Gallon & 30 to 150 cm Tanks | BESEGEM'
const description = `Find the right DIY magnetic mesh lid for your tank size, from 5 gallon nanos to 75 gallon displays and 30 cm to 150 cm metric tanks. One BESEGEM kit cuts to any size up to ${MAX_LID_LENGTH_CM} x ${MAX_LID_WIDTH_CM} cm.`

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: pageUrl },
  openGraph: { title, description, url: pageUrl, type: 'website' },
}

// ItemList of the 15 sizes. Item names and URLs come from SIZE_GUIDES, the
// same data the visible cards render.
const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ItemList',
      itemListElement: SIZE_GUIDES.map((size, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: size.title,
        url: `${pageUrl}/${size.slug}`,
      })),
    },
  ],
}

const GROUPS = [
  { id: 'imperial-sizes', heading: 'US & Canada (Gallons / Inches)', unit: 'imperial' },
  { id: 'metric-sizes', heading: 'UK, EU & Australia (mm / Litres)', unit: 'metric' },
] as const

function footprintLabel(size: SizeGuide): string {
  // The metric display is millimetres (the unified default metric
  // unit); imperial sizes lead with inches, metric sizes with mm.
  const inches = `${cmToInch(size.typicalLengthCm)} × ${cmToInch(size.typicalWidthCm)} in`
  const mm = `${size.typicalLengthCm * 10} × ${size.typicalWidthCm * 10} mm`
  return size.unitSystem === 'imperial' ? `${inches} · ${mm}` : `${mm} · ${inches}`
}

export default function SizesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
        }}
      />
      <SiteHeader />
      <main>
        <section className="border-b border-border bg-secondary text-secondary-foreground">
          <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-16 md:py-24">
            <p className="font-mono text-sm uppercase tracking-widest text-primary-text">Tank size guides</p>
            <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight text-balance md:text-6xl">
              Aquarium Lid Size Guide: Find Your Tank Size
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground text-pretty">
              {`Pick your tank size to see typical dimensions and common models. The BESEGEM DIY cuttable magnetic mesh lid trims to any tank up to ${MAX_LID_LENGTH_CM} × ${MAX_LID_WIDTH_CM} cm (${MAX_TANK_GALLONS} gallons).`}
            </p>
          </div>
        </section>

        <div className="mx-auto flex max-w-6xl flex-col gap-16 px-5 py-16 md:py-20">
          {GROUPS.map((group) => (
            <section key={group.id} aria-labelledby={group.id} className="flex flex-col gap-6">
              <h2 id={group.id} className="text-2xl font-bold tracking-tight">{group.heading}</h2>
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {SIZE_GUIDES.filter((size) => size.unitSystem === group.unit).map((size) => (
                  <li key={size.slug}>
                    <Link
                      href={`/sizes/${size.slug}`}
                      className="group flex h-full flex-col gap-3 rounded-2xl border border-border bg-card p-6 text-card-foreground transition-colors hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                      <div className="flex h-36 items-center justify-center rounded-xl bg-secondary">
                        <TankLidDiagram
                          lengthCm={size.typicalLengthCm}
                          widthCm={size.typicalWidthCm}
                          className="h-full w-full"
                        />
                      </div>
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="text-lg font-bold">{size.title}</h3>
                        <ArrowUpRight aria-hidden="true" className="size-5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary-text" />
                      </div>
                      <p className="font-mono text-sm text-muted-foreground">{footprintLabel(size)}</p>
                      <p className="text-sm leading-relaxed text-muted-foreground">{size.commonTanks.join(', ')}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}

          <CtaCard
            title="Can't find your exact size?"
            description="Every BESEGEM lid is cut to order. Enter your tank's outer dimensions in the configurator for an instant price — or send us a message through the contact form and we'll help you confirm the fit."
          />

          <nav aria-label="Related pages" className="flex flex-wrap gap-6 border-t border-border pt-8 text-sm font-semibold">
            <Link className="text-primary-text underline underline-offset-4" href="/brands">Browse fit guides by brand</Link>
            <Link className="text-primary-text underline underline-offset-4" href="/products/magnetic-aquarium-mesh-lid">
              See the magnetic mesh lid kit
            </Link>
          </nav>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
