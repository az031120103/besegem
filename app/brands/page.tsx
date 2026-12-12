import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { CtaCard } from '@/components/cta-card'
import { BRAND_GUIDES, MAX_LID_LENGTH_CM, MAX_LID_WIDTH_CM, MAX_TANK_GALLONS } from '@/lib/rimless-tanks'

export const dynamic = 'force-static'

const pageUrl = 'https://www.besegem.com/brands'
const siteUrl = 'https://www.besegem.com'
const title = 'Rimless Tank Lid Fit Guides | BESEGEM'
const description = `Aftermarket fit guides for the BESEGEM DIY magnetic mesh lid, compatible with ADA, UNS, Waterbox, Red Sea, Landen, Innovative Marine, Oase, Dennerle and Aqua One rimless tanks. One kit covers tanks up to ${MAX_LID_LENGTH_CM} x ${MAX_LID_WIDTH_CM} cm (${MAX_TANK_GALLONS} gallons).`

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: pageUrl },
  openGraph: { title, description, url: pageUrl, type: 'website' },
}

// ItemList of the 9 brands + BreadcrumbList. Item names and URLs come from
// BRAND_GUIDES, the same data the visible cards render.
const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ItemList',
      itemListElement: BRAND_GUIDES.map((brand, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: brand.name,
        url: `${pageUrl}/${brand.slug}`,
      })),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `${siteUrl}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Brands',
          item: pageUrl,
        },
      ],
    },
  ],
}

export default function BrandsPage() {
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
            <p className="font-mono text-sm uppercase tracking-widest text-primary-text">Aftermarket fit guides</p>
            <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight text-balance md:text-6xl">
              BESEGEM mesh lid fit guides for popular rimless tank brands
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground text-pretty">
              {`These are third-party compatibility guides for one product: the BESEGEM DIY cuttable magnetic mesh lid. Cut it at home to any size up to ${MAX_LID_LENGTH_CM} × ${MAX_LID_WIDTH_CM} cm (${MAX_TANK_GALLONS} gallons), using the notes for each brand on overflows, lily pipes and glass thickness.`}
            </p>
          </div>
        </section>

        <section aria-labelledby="brand-list" className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-16 md:py-20">
          <h2 id="brand-list" className="text-2xl font-bold tracking-tight">
            {`Compatible with ${BRAND_GUIDES.length} rimless aquarium brands`}
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {BRAND_GUIDES.map((brand) => (
              <li key={brand.slug}>
                <Link
                  href={`/brands/${brand.slug}`}
                  className="group flex h-full flex-col gap-4 rounded-2xl border border-border bg-card p-6 text-card-foreground transition-colors hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="flex min-w-0 flex-col gap-1">
                      <span className="text-sm font-medium text-muted-foreground">BESEGEM lid for</span>
                      <span className="block min-h-[3.75rem] text-2xl leading-tight font-extrabold tracking-tight text-balance">
                        {brand.name}
                      </span>
                    </h3>
                    <ArrowUpRight aria-hidden="true" className="size-5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary-text" />
                  </div>
                  <dl className="flex flex-col gap-4 text-sm">
                    <div className="flex flex-col gap-2">
                      <dt className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">Regions</dt>
                      <dd>
                        <ul className="flex flex-wrap gap-1.5">
                          {brand.regionFocus.map((region) => (
                            <li
                              key={region}
                              className="rounded-full border border-border bg-secondary px-2.5 py-0.5 text-xs font-semibold text-secondary-foreground"
                            >
                              {region}
                            </li>
                          ))}
                        </ul>
                      </dd>
                    </div>
                    <div className="flex justify-between gap-3 border-t border-border pt-4">
                      <dt className="text-muted-foreground">Models covered</dt>
                      <dd className="font-mono font-semibold">{brand.models.length}</dd>
                    </div>
                  </dl>
                  <span className="mt-auto text-sm font-semibold text-primary-text">{`View fit guide for ${brand.name}`}</span>
                </Link>
              </li>
            ))}
          </ul>

          <CtaCard
            title="Don't see your brand?"
            description="Every BESEGEM lid is cut to order and fits any rimless tank. Enter your tank's outer dimensions in the configurator for an instant price — or send us a message through the contact form and we'll help you confirm the fit."
          />

          <aside aria-label="Trademark disclaimer" className="border-t border-border pt-6">
            <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
              Disclaimer: BESEGEM is an independent aftermarket brand and is not affiliated with, endorsed by, or
              sponsored by any aquarium manufacturer listed on this page. All brand names, model names, and trademarks
              belong to their respective owners and are used solely to indicate product compatibility.
            </p>
          </aside>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
