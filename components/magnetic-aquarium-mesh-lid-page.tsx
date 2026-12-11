import Image from 'next/image'
import Link from 'next/link'
import { Check } from 'lucide-react'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { MeshLidOrderBox } from '@/components/mesh-lid-order-box'
import { ConvertedPrice } from '@/components/converted-price'
import { MIN_PRICE_CENTS } from '@/lib/pricing'

const siteUrl = 'https://www.besegem.com'
const productUrl = `${siteUrl}/products/magnetic-aquarium-mesh-lid`
const organizationId = `${siteUrl}/#organization`

// Visible FAQ for the "Before you order" section. The FAQPage node in
// `structuredData` is built from this same array, so the structured data
// always matches the visible text verbatim. Answers are 40–60 words with
// the conclusion first, and only use verified product facts.
const productFaqs = [
  {
    q: 'Can I cut the lid to fit my tank?',
    a: 'Yes — every BESEGEM lid is cut to fit your tank at home. Measure the outside length and width of your tank, then trim the mesh to match; the kit fits tanks up to 200 × 60 cm. The magnetic strips bend to follow the rim, and the four corner buckles hold the trimmed edge in place.',
  },
  {
    q: 'How does the feeding window work?',
    a: 'The lid has a built-in feeding window, so you can feed without lifting the whole cover. Open the window, drop in flakes, pellets, or tablets, then close it while the mesh stays in place. You can feed, dose, and drop in tablets every day without removing the lid, which matters most when you feed daily.',
  },
  {
    q: 'Is shipping really free, and are duties included?',
    a: 'Yes — shipping is free worldwide, and import duties and taxes are included in the price you pay at checkout. You pay nothing extra on delivery. Every lid is made to order in one business day and arrives in 7–10 business days, with tracking by email.',
  },
  {
    q: 'How do I measure my tank for the right fit?',
    a: 'Measure the outside length and width of your tank, then enter those numbers in the order calculator above for an instant price. Leave room for filters, cables, and other equipment around the rim. We make your lid slightly larger than your measurements to ensure full coverage — never smaller.',
  },
]

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': organizationId,
      name: 'BESEGEM',
      url: siteUrl,
    },
    {
      '@type': 'Product',
      '@id': `${productUrl}#product`,
      name: 'BESEGEM Magnetic Aquarium Mesh Lid with Feeding Window',
      sku: 'BSEG-MESH-FW',
      description:
        'A cut-to-fit black nylon mesh aquarium cover with a built-in feeding window and magnetic fit kit. Designed to fit multiple aquarium sizes.',
      image: `${siteUrl}/images/feeding-window.png`,
      brand: { '@id': organizationId },
      category: 'Aquarium cover',
      material: 'Nylon mesh',
      color: 'Black',
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: '4.5',
        reviewCount: '2',
        bestRating: '5',
      },
      offers: {
        '@type': 'AggregateOffer',
        url: productUrl,
        priceCurrency: 'USD',
        lowPrice: '29.90',
        highPrice: '73.00',
        offerCount: '20',
        availability: 'https://schema.org/InStock',
        itemCondition: 'https://schema.org/NewCondition',
      },
      additionalProperty: [
        {
          '@type': 'PropertyValue',
          name: 'Feeding access',
          value: 'Built-in feeding window',
        },
        {
          '@type': 'PropertyValue',
          name: 'Warranty',
          value: '1 year',
        },
        {
          '@type': 'PropertyValue',
          name: 'Included components',
          value:
            'Soft nylon mesh, magnetic strip set, plastic locking strip, and four corner buckles',
        },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: productFaqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.a,
        },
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
          name: 'Magnetic Aquarium Mesh Lid',
          item: productUrl,
        },
      ],
    },
  ],
}

const kitItems = [
  'Soft nylon mesh',
  'Adhesive and grooved magnetic strip set',
  'Plastic locking strip',
  'Four corner buckles',
]

const installSteps = [
  'Clean and dry the tank rim, then attach the adhesive magnetic strip.',
  'Place the grooved magnetic strip over it so the strips lock together.',
  'Lay the mesh over the tank and press the plastic strip into the groove.',
  'Fit the four corner buckles and trim excess mesh for a clean edge.',
]

export function MagneticAquariumMeshLidPage() {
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
        <nav aria-label="Breadcrumb" className="mx-auto max-w-6xl px-5 pt-6 text-sm text-muted-foreground">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link href="/" className="transition-colors hover:text-foreground">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-foreground">Magnetic Aquarium Mesh Lid</li>
          </ol>
        </nav>

        <section className="border-b border-border">
          <div className="mx-auto grid max-w-6xl items-start gap-10 px-5 py-12 md:grid-cols-[1.05fr_1fr] md:py-20">
            <div className="flex flex-col items-start gap-6">
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary-text">BESEGEM Product Guide</p>
              <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-balance md:text-6xl">
                Magnetic Aquarium Mesh Lid with Feeding Window
              </h1>
              <p className="max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty">
                A cut-to-fit black nylon mesh aquarium cover with a built-in feeding opening and magnetic fit kit. Enter your tank size for an instant price, shipped free worldwide.
              </p>
              <dl className="grid w-full max-w-xl grid-cols-2 gap-3 rounded-2xl border border-border bg-card p-4 sm:grid-cols-3">
                <div><dt className="text-sm text-muted-foreground">Starting price</dt><dd className="mt-1 text-xl font-bold"><ConvertedPrice usdCents={MIN_PRICE_CENTS} /></dd></div>
                <div><dt className="text-sm text-muted-foreground">Customer rating</dt><dd className="mt-1 text-xl font-bold">4.5 / 5 <span className="text-sm font-medium text-muted-foreground">(2 reviews)</span></dd></div>
                <div><dt className="text-sm text-muted-foreground">Shipping</dt><dd className="mt-1 text-xl font-bold">Free, worldwide</dd></div>
              </dl>
              <div className="flex flex-wrap gap-3">
                <a
                  href="#order-calculator"
                  className="inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-5 py-3 font-semibold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                >
                  Price Your Lid
                </a>
              </div>
              <p className="max-w-lg text-sm leading-relaxed text-muted-foreground">
                The cover is intended to help keep fish inside when installed correctly; it is not a guarantee against
                jumping or a substitute for checking the fit around equipment.
              </p>
            </div>
            <MeshLidOrderBox />
          </div>
          <div className="mx-auto max-w-6xl px-5 pb-12 md:pb-20">
            <Image
              src="/images/feeding-window.png"
              alt="BESEGEM magnetic aquarium mesh lid with its feeding window open"
              width={1024}
              height={1024}
              sizes="(max-width: 768px) calc(100vw - 2.5rem), 100vw"
              priority
              className="aspect-[2/1] w-full rounded-2xl object-cover"
            />
          </div>
        </section>

        <section id="fit-and-kit" aria-labelledby="fit-title" className="scroll-mt-20 bg-secondary">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-2 md:py-20">
            <div className="flex flex-col gap-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary-text">Fit and materials</p>
                <h2 id="fit-title" className="mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">
                  Designed for multiple aquarium sizes.
                </h2>
              </div>
              <p className="leading-relaxed text-muted-foreground">
                The mesh can be trimmed for a tailored fit across multiple aquarium sizes. Use the order calculator above for fit guidance and account for filters, cables, and other equipment before installation.
              </p>
              <dl className="divide-y divide-border border-y border-border">
                <div className="flex justify-between gap-4 py-3"><dt className="text-muted-foreground">Material</dt><dd className="text-right font-medium">Nylon mesh</dd></div>
                <div className="flex justify-between gap-4 py-3"><dt className="text-muted-foreground">Color</dt><dd className="text-right font-medium">Black</dd></div>
                <div className="flex justify-between gap-4 py-3"><dt className="text-muted-foreground">Feeding access</dt><dd className="text-right font-medium">Built-in feeding window</dd></div>
                <div className="flex justify-between gap-4 py-3"><dt className="text-muted-foreground">Warranty</dt><dd className="text-right font-medium">1 year</dd></div>
              </dl>
            </div>

            <div className="flex flex-col gap-6 rounded-2xl bg-background p-6 md:p-8">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary-text">Included in the kit</p>
                <h3 className="mt-3 text-2xl font-extrabold tracking-tight">The parts for a magnetic fit.</h3>
              </div>
              <ul className="flex flex-col gap-4">
                {kitItems.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check className="mt-1 size-4 shrink-0 text-primary-text" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="border-t border-border pt-4 text-sm leading-relaxed text-muted-foreground">
                This feeding-window lid includes the magnetic fit kit and built-in opening for feeding.
              </p>
            </div>
          </div>
        </section>

        <section id="installation" aria-labelledby="installation-title" className="scroll-mt-20">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-20">
            <Image
              src="/images/install.png"
              alt="A hand lifting the corner of a magnetic mesh aquarium cover"
              width={1024}
              height={1024}
              sizes="(max-width: 768px) calc(100vw - 2.5rem), 48vw"
              className="aspect-square w-full rounded-2xl object-cover"
            />
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary-text">Installation overview</p>
              <h2 id="installation-title" className="mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">
                Install, secure, then trim.
              </h2>
              <ol className="mt-6 divide-y divide-border border-y border-border">
                {installSteps.map((step, index) => (
                  <li key={step} className="flex gap-4 py-4">
                    <span className="font-mono text-sm font-semibold text-primary-text" aria-hidden="true">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section aria-labelledby="questions-title" className="border-t border-border bg-card">
          <div className="mx-auto max-w-4xl px-5 py-16 md:py-20">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary-text">Product questions</p>
            <h2 id="questions-title" className="mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">
              Before you order
            </h2>
            <div className="mt-6 divide-y divide-border border-y border-border">
              {productFaqs.map((f) => (
                <details key={f.q} className="group py-5">
                  <summary className="cursor-pointer list-none font-bold marker:hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
                    {f.q}
                  </summary>
                  <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
                    {f.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="related-guides-title" className="border-t border-border bg-background">
          <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary-text">Aquarium care guides</p>
            <h2 id="related-guides-title" className="mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">
              Get the fit right and understand the risk.
            </h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <article className="rounded-2xl border border-border bg-card p-6">
                <h3 className="text-xl font-bold">
                  <Link href="/blog/how-to-measure-an-aquarium-for-a-mesh-lid" className="transition-colors hover:text-primary-text">
                    How to measure an aquarium for a mesh lid
                  </Link>
                </h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">Record the outside footprint and plan for filters, cables, and other equipment before trimming.</p>
              </article>
              <article className="rounded-2xl border border-border bg-card p-6">
                <h3 className="text-xl font-bold">
                  <Link href="/blog/why-do-fish-jump-out-of-aquariums" className="transition-colors hover:text-primary-text">
                    Why do fish jump out of aquariums?
                  </Link>
                </h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">A practical checklist for investigating behavior and reducing escape routes without overpromising what a cover can do.</p>
              </article>
              <article className="rounded-2xl border border-border bg-card p-6">
                <h3 className="text-xl font-bold"><Link href="/blog/how-to-choose-aquarium-mesh-size" className="transition-colors hover:text-primary-text">How to choose aquarium mesh size</Link></h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">Understand mesh openings, livestock size, and the gaps around equipment.</p>
              </article>
              <article className="rounded-2xl border border-border bg-card p-6">
                <h3 className="text-xl font-bold"><Link href="/blog/mesh-vs-glass-aquarium-lid" className="transition-colors hover:text-primary-text">Mesh vs. glass aquarium lids</Link></h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">Compare airflow, evaporation, daily access, and fit before choosing a cover.</p>
              </article>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
