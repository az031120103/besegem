import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { CtaCard } from '@/components/cta-card'
import { TankLidDiagram } from '@/components/tank-lid-diagram'
import { GuideFitOrderSection } from '@/components/guide-fit-order-section'
import {
  MAX_LID_LENGTH_CM,
  MAX_LID_WIDTH_CM,
  MAX_TANK_GALLONS,
  SIZE_GUIDES,
  cmToInch,
  getSizeBySlug,
  type SizeGuide,
} from '@/lib/rimless-tanks'

export const dynamic = 'force-static'
export const dynamicParams = false

const SITE_URL = 'https://www.besegem.com'

interface SizePageProps {
  params: Promise<{ size: string }>
}

export function generateStaticParams(): Array<{ size: string }> {
  return SIZE_GUIDES.map((size) => ({ size: size.slug }))
}

function seoTitle(guide: SizeGuide): string {
  return `${guide.title} | DIY Magnetic Mesh Lid for Rimless Tanks | BESEGEM`
}

export async function generateMetadata({ params }: SizePageProps): Promise<Metadata> {
  const { size: slug } = await params
  const guide = getSizeBySlug(slug)
  if (!guide) notFound()

  const url = `${SITE_URL}/sizes/${guide.slug}`
  const title = seoTitle(guide)
  return {
    title,
    description: guide.seoDescription,
    keywords: [...guide.searchTerms],
    alternates: { canonical: url },
    openGraph: { title, description: guide.seoDescription, url, type: 'website' },
  }
}

function dimensionsLabel(guide: SizeGuide): string {
  // The metric display is millimetres (the unified default metric
  // unit); inches stay the primary display for imperial sizes, with
  // the millimetre equivalent alongside.
  const mm = `${guide.typicalLengthCm * 10} × ${guide.typicalWidthCm * 10} mm`
  const inches = `${cmToInch(guide.typicalLengthCm)} × ${cmToInch(guide.typicalWidthCm)} in`
  return guide.unitSystem === 'imperial' ? `${inches} (${mm})` : `${mm} (${inches})`
}

function regionIntro(guide: SizeGuide): string {
  const habit =
    guide.unitSystem === 'imperial'
      ? 'In the US and Canada, tanks are usually sold by volume in gallons and measured in inches, so most people search for a lid by gallon size.'
      : 'In the UK, EU and Australia, tanks are usually listed by length in centimetres with volume in litres, so most people search for a lid by tank length.'
  return `${habit} A typical ${guide.title.replace(/ Tank Lid$/, '')} tank measures about ${dimensionsLabel(guide)}. The BESEGEM DIY cuttable magnetic mesh lid trims to that footprint at home, with material to spare up to ${MAX_LID_LENGTH_CM} × ${MAX_LID_WIDTH_CM} cm (${MAX_TANK_GALLONS} gallons).`
}

function toJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}

export default async function SizePage({ params }: SizePageProps) {
  const { size: slug } = await params
  const guide = getSizeBySlug(slug)
  if (!guide) notFound()

  const url = `${SITE_URL}/sizes/${guide.slug}`
  const contextLabel = guide.title.replace(/ Lid$/, '')
  const otherSizes = SIZE_GUIDES.filter((size) => size.unitSystem === guide.unitSystem && size.slug !== guide.slug)

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Sizes', item: `${SITE_URL}/sizes` },
        { '@type': 'ListItem', position: 3, name: guide.title, item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: guide.faq.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    },
  ]

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(structuredData) }} />
      <SiteHeader />
      <main>
        <section className="border-b border-border bg-secondary text-secondary-foreground">
          <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-14 md:py-20">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                <li><Link className="hover:text-foreground hover:underline" href="/">Home</Link></li>
                <li aria-hidden="true">/</li>
                <li><Link className="hover:text-foreground hover:underline" href="/sizes">Sizes</Link></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="font-semibold text-foreground">{guide.title}</li>
              </ol>
            </nav>
            <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight text-balance md:text-5xl">
              {`${guide.title}: DIY magnetic mesh cover`}
            </h1>
            <p className="max-w-3xl text-lg leading-relaxed text-muted-foreground text-pretty">{regionIntro(guide)}</p>
          </div>
        </section>

        <div className="mx-auto flex max-w-6xl flex-col gap-16 px-5 py-16 md:py-20">
          <section aria-labelledby="typical-size" className="flex flex-col gap-6 md:flex-row md:gap-12">
            <div className="flex flex-col gap-3 md:w-80">
              <h2 id="typical-size" className="text-2xl font-bold tracking-tight">Typical footprint</h2>
              <p className="font-mono text-2xl font-bold">{dimensionsLabel(guide)}</p>
              <TankLidDiagram
                lengthCm={guide.typicalLengthCm}
                widthCm={guide.typicalWidthCm}
                className="h-auto w-full max-w-80"
              />
              <p className="text-sm leading-relaxed text-muted-foreground">
                Outer glass length × width. Measure your own tank before cutting.
              </p>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Schematic — footprint drawn to scale; wall height is illustrative.
              </p>
            </div>
            <div className="flex flex-1 flex-col gap-3">
              <h3 className="text-lg font-bold">Common tanks at this size</h3>
              <ul className="flex flex-wrap gap-2">
                {guide.commonTanks.map((tank) => (
                  <li key={tank} className="rounded-full border border-border bg-card px-4 py-2 text-sm text-card-foreground">
                    {tank}
                  </li>
                ))}
              </ul>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {`People also search for: ${guide.searchTerms.join(', ')}.`}
              </p>
            </div>
          </section>

          <GuideFitOrderSection
            defaultUnit={guide.unitSystem}
            defaultLengthCm={guide.typicalLengthCm}
            defaultWidthCm={guide.typicalWidthCm}
            contextLabel={contextLabel}
          />

          <section aria-labelledby="faq" className="flex flex-col gap-5">
            <h2 id="faq" className="text-2xl font-bold tracking-tight">{`${guide.title} FAQ`}</h2>
            <dl className="flex flex-col divide-y divide-border rounded-2xl border border-border">
              {guide.faq.map((item) => (
                <div key={item.question} className="flex flex-col gap-2 p-5">
                  <dt className="font-semibold">{item.question}</dt>
                  <dd className="leading-relaxed text-muted-foreground">{item.answer}</dd>
                </div>
              ))}
            </dl>
          </section>

          <CtaCard
            title="Can't find your exact size?"
            description="Every BESEGEM lid is cut to order. Enter your tank's outer dimensions in the configurator for an instant price — or send us a message through the contact form and we'll help you confirm the fit."
          />

          <nav aria-label="Related guides" className="flex flex-col gap-4 border-t border-border pt-8">
            <h2 className="text-lg font-bold">Related guides</h2>
            <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold">
              <Link className="text-primary-text underline underline-offset-4" href="/brands">Fit guides by brand</Link>
              <Link className="text-primary-text underline underline-offset-4" href="/products/magnetic-aquarium-mesh-lid">
                Magnetic mesh lid kit
              </Link>
              {otherSizes.map((size) => (
                <Link key={size.slug} className="text-primary-text underline underline-offset-4" href={`/sizes/${size.slug}`}>
                  {size.title}
                </Link>
              ))}
            </div>
          </nav>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
