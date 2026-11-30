import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Check } from 'lucide-react'
import {
  AMAZON_CLASSIC_URL,
  AMAZON_FEEDING_WINDOW_URL,
  AMAZON_SIZE_RANGE_URL,
} from '@/lib/links'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'

const siteUrl = 'https://www.besegem.com'
const productUrl = `${siteUrl}/products/magnetic-aquarium-mesh-lid`
const organizationId = `${siteUrl}/#organization`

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
      name: 'BESEGEM Magnetic Aquarium Mesh Lid',
      description:
        'A cut-to-fit black nylon mesh aquarium cover with magnetic strips, available with or without a feeding window.',
      image: [
        `${siteUrl}/images/feeding-window.png`,
        `${siteUrl}/images/no-window.png`,
      ],
      brand: { '@id': organizationId },
      category: 'Aquarium cover',
      material: 'Nylon mesh',
      color: 'Black',
      additionalProperty: [
        {
          '@type': 'PropertyValue',
          name: 'Versions',
          value: 'With or without feeding window',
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

const versions = [
  {
    title: 'With Feeding Window',
    image: '/images/feeding-window.png',
    alt: 'Black mesh aquarium lid with the feeding window open',
    description:
      'Open the built-in window to feed, then close it while leaving the mesh cover in place.',
    href: AMAZON_FEEDING_WINDOW_URL,
    action: 'View Feeding Window version on Amazon',
  },
  {
    title: 'Classic, No Window',
    image: '/images/no-window.png',
    alt: 'Aquarium covered by a continuous black mesh lid without a feeding window',
    description:
      'A continuous sheet of mesh for people who prefer to lift a corner when feeding.',
    href: AMAZON_CLASSIC_URL,
    action: 'View Classic version on Amazon',
  },
]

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

const sizeRanges = [
  { range: '10–20 gal', note: 'Listed as available' },
  { range: '40–75 gal', note: 'Listed as available' },
  { range: '75–120 gal', note: 'Listed as coming soon' },
  { range: '120–220 gal', note: 'Listed as coming soon' },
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
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-12 md:grid-cols-[1.05fr_1fr] md:py-20">
            <div className="flex flex-col items-start gap-6">
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary-text">BESEGEM Product Guide</p>
              <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-balance md:text-6xl">
                Magnetic Aquarium Mesh Lid
              </h1>
              <p className="max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty">
                A black nylon mesh cover with a magnetic fit kit. Choose a built-in feeding window or one continuous
                sheet of mesh, then measure your tank and check the current size options before ordering.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={AMAZON_FEEDING_WINDOW_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-5 py-3 font-semibold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                >
                  Shop Feeding Window
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
                <Link
                  href="#versions"
                  className="inline-flex min-h-12 items-center rounded-full border border-foreground/20 px-5 py-3 font-semibold transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                >
                  Compare versions
                </Link>
              </div>
              <p className="max-w-lg text-sm leading-relaxed text-muted-foreground">
                The cover is intended to help keep fish inside when installed correctly; it is not a guarantee against
                jumping or a substitute for checking the fit around equipment.
              </p>
            </div>
            <Image
              src="/images/feeding-window.png"
              alt="BESEGEM magnetic aquarium mesh lid with its feeding window open"
              width={1024}
              height={1024}
              sizes="(max-width: 768px) calc(100vw - 2.5rem), 45vw"
              priority
              className="aspect-square w-full rounded-2xl object-cover"
            />
          </div>
        </section>

        <section id="versions" aria-labelledby="versions-title" className="scroll-mt-20">
          <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-16 md:py-20">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary-text">Choose a version</p>
              <h2 id="versions-title" className="mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">
                One magnetic fit kit, two feeding options.
              </h2>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {versions.map((version) => (
                <article key={version.title} className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card">
                  <div className="relative aspect-[16/10] w-full">
                    <Image
                      src={version.image}
                      alt={version.alt}
                      fill
                      sizes="(max-width: 768px) calc(100vw - 2.5rem), 50vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col items-start gap-4 p-6 md:p-8">
                    <h3 className="text-2xl font-extrabold tracking-tight">{version.title}</h3>
                    <p className="leading-relaxed text-muted-foreground">{version.description}</p>
                    <a
                      href={version.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-auto inline-flex min-h-11 items-center gap-2 rounded-full border border-foreground/20 px-5 py-3 font-semibold transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                    >
                      {version.action}
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="fit-and-kit" aria-labelledby="fit-title" className="scroll-mt-20 bg-secondary">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-2 md:py-20">
            <div className="flex flex-col gap-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary-text">Fit and materials</p>
                <h2 id="fit-title" className="mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">
                  Check the tank before choosing a size.
                </h2>
              </div>
              <p className="leading-relaxed text-muted-foreground">
                The mesh is designed to be trimmed to fit. Measure the outside perimeter of your aquarium and compare it
                with the current product listing, especially around filters, cables, and other equipment. Follow the{' '}
                <Link href="/blog/how-to-measure-an-aquarium-for-a-mesh-lid.html" className="font-semibold text-primary-text underline underline-offset-4">
                  step-by-step aquarium measurement guide
                </Link>{' '}
                before cutting.
              </p>
              <dl className="divide-y divide-border border-y border-border">
                <div className="flex justify-between gap-4 py-3"><dt className="text-muted-foreground">Material</dt><dd className="text-right font-medium">Nylon mesh</dd></div>
                <div className="flex justify-between gap-4 py-3"><dt className="text-muted-foreground">Color</dt><dd className="text-right font-medium">Black</dd></div>
                <div className="flex justify-between gap-4 py-3"><dt className="text-muted-foreground">Versions</dt><dd className="text-right font-medium">With or without feeding window</dd></div>
                <div className="flex justify-between gap-4 py-3"><dt className="text-muted-foreground">Warranty</dt><dd className="text-right font-medium">1 year</dd></div>
              </dl>
              <a
                href={AMAZON_SIZE_RANGE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit min-h-11 items-center gap-2 rounded-full bg-primary px-5 py-3 font-semibold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                Check current size options
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Size ranges and availability shown here reflect the current website listing and may change. Confirm the
                current Amazon listing before ordering.
              </p>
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
                The Feeding Window version includes the same kit with a built-in opening for feeding.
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
              <details className="group py-5">
                <summary className="cursor-pointer list-none font-bold marker:hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
                  Does the cover guarantee fish cannot jump out?
                </summary>
                <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
                  No cover can guarantee that. A correctly fitted mesh cover can help reduce open-top escape risk, but
                  check the fit around tank equipment and follow normal aquarium care practices.
                </p>
              </details>
              <details className="group py-5">
                <summary className="cursor-pointer list-none font-bold marker:hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
                  How do I choose between the two versions?
                </summary>
                <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
                  Choose the Feeding Window version for a built-in access opening, or the Classic version for one
                  continuous sheet of mesh.
                </p>
              </details>
              <details className="group py-5">
                <summary className="cursor-pointer list-none font-bold marker:hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
                  How should I check the fit?
                </summary>
                <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
                  Measure the outside perimeter of your tank, account for filters and cables, and compare your
                  measurements with the current size details on the product listing before ordering.
                </p>
              </details>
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
                  <Link href="/blog/how-to-measure-an-aquarium-for-a-mesh-lid.html" className="transition-colors hover:text-primary-text">
                    How to measure an aquarium for a mesh lid
                  </Link>
                </h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">Record the outside footprint and plan for filters, cables, and other equipment before trimming.</p>
              </article>
              <article className="rounded-2xl border border-border bg-card p-6">
                <h3 className="text-xl font-bold">
                  <Link href="/blog/why-do-fish-jump-out-of-aquariums.html" className="transition-colors hover:text-primary-text">
                    Why do fish jump out of aquariums?
                  </Link>
                </h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">A practical checklist for investigating behavior and reducing escape routes without overpromising what a cover can do.</p>
              </article>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
