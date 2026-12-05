import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'

export const dynamic = 'force-static'

export const metadata: Metadata = {
  title: 'Aquarium Care Blog | BESEGEM',
  description:
    'Practical aquarium care guides on fish jumping, measuring a mesh lid, and choosing a fish tank cover.',
  keywords: ['fish tank lid', 'aquarium lid', 'fish tank cover', 'aquarium cover', 'aquarium care'],
  alternates: {
    canonical: '/blog',
  },
  openGraph: {
    title: 'Aquarium Care Blog | BESEGEM',
    description: 'Practical aquarium care guides on fish jumping, measuring a mesh lid, and choosing a fish tank cover.',
    url: '/blog',
    type: 'website',
    images: [{ url: '/images/aquarium-panorama.png', alt: 'Aquarium care from BESEGEM' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aquarium Care Blog | BESEGEM',
    description: 'Practical aquarium care guides on fish jumping, measuring a mesh lid, and choosing a fish tank cover.',
    images: ['/images/aquarium-panorama.png'],
  },
}

const articles = [
  {
    href: '/blog/mesh-vs-glass-aquarium-lid.html',
    title: 'Mesh vs. Glass Aquarium Lid: What Is the Best Fish Tank Cover?',
    label: 'Aquarium lid comparison',
    description: 'Compare mesh and glass covers for evaporation, airflow, light, maintenance, and fit.',
    image: '/images/buyer-review-3.jpeg',
    imageAlt: 'Customer-shared photo of an aquarium with a mesh cover installed',
  },
  {
    href: '/blog/how-to-choose-aquarium-mesh-size.html',
    title: 'How to Choose Aquarium Mesh Size for a Fish Tank Jump Guard',
    label: 'Mesh selection guide',
    description: 'Assess mesh openings, tank edges, and equipment gaps for the smallest animals in your setup.',
    image: '/images/buyer-review-3.jpeg',
    imageAlt: 'Customer-shared photo of an aquarium with a mesh cover installed',
  },
  {
    href: '/blog/aquarium-evaporation-mesh-lid.html',
    title: 'Why Does Aquarium Water Evaporate? A Guide to Lids and Top-Offs',
    label: 'Aquarium maintenance guide',
    description: 'Understand water loss, cover trade-offs, and safer freshwater and saltwater top-offs.',
    image: '/images/buyer-review-3.jpeg',
    imageAlt: 'Customer-shared photo of an aquarium with a mesh cover installed',
  },
  {
    href: '/blog/why-do-fish-jump-out-of-aquariums.html',
    title: 'Why Do Fish Jump Out of Aquariums?',
    label: 'Fish behavior guide',
    description:
      'A cautious checklist for observing fish jumps, reviewing tank conditions, and reducing escape gaps without treating a lid as a cure-all.',
    image: '/images/buyer-review-3.jpeg',
    imageAlt: 'Customer-shared photo of an aquarium with a mesh cover installed',
  },
  {
    href: '/blog/how-to-measure-an-aquarium-for-a-mesh-lid.html',
    title: 'How to Measure an Aquarium for a Mesh Lid',
    label: 'Fit and installation guide',
    description:
      'Measure the outside footprint, identify the tank top, and map filters, cables, and other obstructions before fitting a cover.',
    image: '/images/feeding-window.png',
    imageAlt: 'Mesh aquarium lid with its feeding window open',
  },
  {
    href: '/blog/aquarium-mesh-cover-pros-cons.html',
    title: 'Do Fish Need a Jump Guard? Pros and Cons of an Aquarium Mesh Cover',
    label: 'Aquarium care guide',
    description:
      'Explore the benefits and trade-offs of a fish tank lid, plus practical tips for mesh, fit, and everyday access.',
    image: '/images/feeding-window.png',
    imageAlt: 'Aquarium covered with a mesh lid that includes a feeding window',
  },
]

export default function BlogPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="border-b border-border">
          <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-16 md:py-24">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary-text">BESEGEM Journal</p>
            <h1 className="max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-balance md:text-6xl">
              Aquarium care, made practical.
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground text-pretty">
              Straightforward guides for safer, easier fish keeping—from understanding fish behavior to fitting a mesh cover.
            </p>
          </div>
        </section>

        <section aria-labelledby="articles-title" className="mx-auto max-w-6xl px-5 py-12 md:py-20">
          <h2 id="articles-title" className="sr-only">Latest aquarium care articles</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <article key={article.href} className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card">
                <Link href={article.href} className="relative block aspect-[4/3] overflow-hidden">
                  <Image
                    src={article.image}
                    alt={article.imageAlt}
                    fill
                    sizes="(max-width: 768px) calc(100vw - 2.5rem), (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 hover:scale-[1.02]"
                  />
                </Link>
                <div className="flex flex-1 flex-col items-start gap-4 p-6">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary-text">{article.label}</p>
                  <h3 className="text-2xl font-extrabold leading-tight tracking-tight text-balance">
                    <Link href={article.href} className="transition-colors hover:text-primary-text">
                      {article.title}
                    </Link>
                  </h3>
                  <p className="flex-1 leading-relaxed text-muted-foreground text-pretty">{article.description}</p>
                  <Link
                    href={article.href}
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                  >
                    Read the guide <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
