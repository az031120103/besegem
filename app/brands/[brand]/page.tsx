import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { AlertTriangle } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { LidFitCalculator } from '@/components/lid-fit-calculator'
import { LidCtaCard } from '@/components/lid-cta-card'
import {
  BRAND_GUIDES,
  MAX_LID_LENGTH_CM,
  MAX_LID_WIDTH_CM,
  MAX_TANK_GALLONS,
  SIZE_GUIDES,
  cmToInch,
  getBrandBySlug,
  type BrandGuide,
  type SizeGuide,
  type UnitSystem,
} from '@/lib/rimless-tanks'

export const dynamic = 'force-static'
export const dynamicParams = false

const SITE_URL = 'https://www.besegem.com'

interface BrandPageProps {
  params: Promise<{ brand: string }>
}

export function generateStaticParams(): Array<{ brand: string }> {
  return BRAND_GUIDES.map((brand) => ({ brand: brand.slug }))
}

export async function generateMetadata({ params }: BrandPageProps): Promise<Metadata> {
  const { brand: slug } = await params
  const brand = getBrandBySlug(slug)
  if (!brand) notFound()

  const url = `${SITE_URL}/brands/${brand.slug}`
  return {
    title: brand.seoTitle,
    description: brand.seoDescription,
    keywords: [...brand.seoKeywords],
    alternates: { canonical: url },
    openGraph: { title: brand.seoTitle, description: brand.seoDescription, url, type: 'website' },
  }
}

function defaultUnitFor(brand: BrandGuide): UnitSystem {
  return brand.regionFocus.includes('US') || brand.regionFocus.includes('CA') ? 'imperial' : 'metric'
}

function regionIntro(brand: BrandGuide): string {
  const unit = defaultUnitFor(brand)
  const regions = brand.regionFocus.join(', ')
  const unitNote =
    unit === 'imperial'
      ? 'Sizes below are shown in centimetres and inches, with volume in US gallons and litres, so you can measure with whatever tape you have.'
      : 'Sizes below are shown in centimetres first, with inches and litres alongside, matching how these tanks are listed in stores.'
  return `${brand.name} rimless tanks are popular in ${regions}. Every model in this guide fits inside one BESEGEM DIY cuttable magnetic mesh lid kit (up to ${MAX_LID_LENGTH_CM} × ${MAX_LID_WIDTH_CM} cm, ${MAX_TANK_GALLONS} gallons). ${unitNote}`
}

function relatedSizes(brand: BrandGuide): SizeGuide[] {
  return SIZE_GUIDES.filter((size) =>
    brand.models.some(
      (model) =>
        Math.abs(model.lengthCm - size.typicalLengthCm) <= 5 && Math.abs(model.widthCm - size.typicalWidthCm) <= 10,
    ),
  ).slice(0, 6)
}

function toJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}

export default async function BrandPage({ params }: BrandPageProps) {
  const { brand: slug } = await params
  const brand = getBrandBySlug(slug)
  if (!brand) notFound()

  const url = `${SITE_URL}/brands/${brand.slug}`
  const firstModel = brand.models[0]
  const sizes = relatedSizes(brand)
  const contextLabel = `rimless tank (BESEGEM lid for ${brand.name} models)`
  const heading = `DIY magnetic mesh lid for ${brand.name} rimless tanks: BESEGEM fit guide`
  const crumbLabel = `Fit guide for ${brand.name}`

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: heading,
      description: brand.seoDescription,
      url,
      publisher: { '@type': 'Organization', name: 'BESEGEM', url: `${SITE_URL}/` },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Aftermarket fit guides', item: `${SITE_URL}/brands` },
        { '@type': 'ListItem', position: 3, name: crumbLabel, item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: brand.faq.map((item) => ({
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
                <li><Link className="hover:text-foreground hover:underline" href="/brands">Fit guides</Link></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="font-semibold text-foreground">{crumbLabel}</li>
              </ol>
            </nav>
            <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight text-balance md:text-5xl">{heading}</h1>
            <p className="max-w-3xl text-lg leading-relaxed text-muted-foreground text-pretty">{regionIntro(brand)}</p>
          </div>
        </section>

        <div className="mx-auto flex max-w-6xl flex-col gap-16 px-5 py-16 md:py-20">
          <section aria-labelledby="models" className="flex flex-col gap-5">
            <h2 id="models" className="text-2xl font-bold tracking-tight">{`Models compatible with the BESEGEM kit for ${brand.name} tanks`}</h2>
            <div className="overflow-x-auto rounded-2xl border border-border">
              <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
                <caption className="sr-only">{`${brand.name} tank footprints, volumes and glass thickness`}</caption>
                <thead className="bg-muted text-muted-foreground">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-semibold">Model</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Footprint (cm)</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Footprint (in)</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Volume</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Glass</th>
                  </tr>
                </thead>
                <tbody>
                  {brand.models.map((model) => (
                    <tr key={model.model} className="border-t border-border">
                      <th scope="row" className="px-4 py-3 font-semibold">{model.model}</th>
                      <td className="px-4 py-3 font-mono">{`${model.lengthCm} × ${model.widthCm}`}</td>
                      <td className="px-4 py-3 font-mono">{`${cmToInch(model.lengthCm)} × ${cmToInch(model.widthCm)}`}</td>
                      <td className="px-4 py-3 font-mono">{`${model.gallons} gal / ${model.litres} L`}</td>
                      <td className="px-4 py-3 font-mono">{`${model.glassThicknessMm} mm`}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Footprints are typical outer glass dimensions. Always measure your own tank before cutting.
            </p>
          </section>

          <section aria-labelledby="fit-notes" className="flex flex-col gap-5">
            <h2 id="fit-notes" className="text-2xl font-bold tracking-tight">{`Installation tips for ${brand.name}`}</h2>
            <ul className="flex flex-col gap-3">
              {brand.fitNotes.map((note) => (
                <li key={note} className="flex gap-3 rounded-xl border border-border bg-card p-4 leading-relaxed text-card-foreground">
                  <AlertTriangle aria-hidden="true" className="mt-1 size-4 shrink-0 text-primary-text" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="fit-check" className="flex flex-col gap-8 lg:flex-row lg:items-start">
            <div className="flex flex-1 flex-col gap-5">
              <h2 id="fit-check" className="text-2xl font-bold tracking-tight">Check your exact size</h2>
              <LidFitCalculator
                defaultUnit={defaultUnitFor(brand)}
                defaultLengthCm={firstModel?.lengthCm}
                defaultWidthCm={firstModel?.widthCm}
                contextLabel={contextLabel}
              />
            </div>
            <div className="lg:w-96">
              <LidCtaCard
                contextLabel={contextLabel}
                presetLengthCm={firstModel?.lengthCm}
                presetWidthCm={firstModel?.widthCm}
                presetUnit={defaultUnitFor(brand) === 'imperial' ? 'in' : 'cm'}
              />
            </div>
          </section>

          <section aria-labelledby="faq" className="flex flex-col gap-5">
            <h2 id="faq" className="text-2xl font-bold tracking-tight">{`FAQ: BESEGEM mesh lid for ${brand.name} tanks`}</h2>
            <dl className="flex flex-col divide-y divide-border rounded-2xl border border-border">
              {brand.faq.map((item) => (
                <div key={item.question} className="flex flex-col gap-2 p-5">
                  <dt className="font-semibold">{item.question}</dt>
                  <dd className="leading-relaxed text-muted-foreground">{item.answer}</dd>
                </div>
              ))}
            </dl>
          </section>

          <aside aria-label="Trademark disclaimer">
            <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
              {`Disclaimer: BESEGEM is an independent aftermarket brand and is not affiliated with, endorsed by, or sponsored by ${brand.name}. All brand names, model names, and trademarks belong to their respective owners and are used solely to indicate product compatibility.`}
            </p>
          </aside>

          <nav aria-label="Related guides" className="flex flex-col gap-4 border-t border-border pt-8">
            <h2 className="text-lg font-bold">Related guides</h2>
            <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold">
              {sizes.map((size) => (
                <Link key={size.slug} className="text-primary-text underline underline-offset-4" href={`/sizes/${size.slug}`}>
                  {size.title}
                </Link>
              ))}
              <Link className="text-primary-text underline underline-offset-4" href="/brands">All brands</Link>
              <Link className="text-primary-text underline underline-offset-4" href="/products/magnetic-aquarium-mesh-lid">
                Magnetic mesh lid kit
              </Link>
            </div>
          </nav>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
