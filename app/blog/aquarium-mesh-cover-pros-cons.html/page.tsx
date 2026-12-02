import type { Metadata } from 'next'
import { AquariumMeshArticle } from '@/components/aquarium-mesh-article'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'

export const dynamic = 'force-static'

export const metadata: Metadata = {
  title: 'Do Fish Need a Jump Guard? Pros & Cons | BESEGEM',
  description:
    'Learn the benefits and trade-offs of a fish tank lid, aquarium lid, fish tank cover, or aquarium cover, with practical mesh, fit, and maintenance tips.',
  keywords: ['fish tank lid', 'aquarium lid', 'fish tank cover', 'aquarium cover', 'jump guard mesh'],
  alternates: {
    canonical: '/blog/aquarium-mesh-cover-pros-cons.html',
  },
  openGraph: {
    title: 'Do Fish Need a Jump Guard? Pros and Cons of an Aquarium Mesh Cover',
    description:
      'A practical guide to mesh aquarium covers: benefits, trade-offs, mesh openings, materials, and fitting around tank equipment.',
    type: 'article',
    publishedTime: '2026-11-25T00:00:00.000Z',
    images: [{ url: '/images/feeding-window.png', alt: 'A fitted mesh aquarium lid with a feeding window' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Do Fish Need a Jump Guard? Pros and Cons of an Aquarium Mesh Cover',
    description: 'A practical guide to mesh aquarium covers: benefits, trade-offs, mesh openings, materials, and fitting around tank equipment.',
    images: ['/images/feeding-window.png'],
  },
}

const articleStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: 'Do Fish Need a Jump Guard? Pros and Cons of an Aquarium Mesh Cover',
  description: 'A practical guide to mesh aquarium covers: benefits, trade-offs, mesh openings, materials, and fitting around tank equipment.',
  datePublished: '2026-11-25',
  image: 'https://www.besegem.com/images/feeding-window.png',
  mainEntityOfPage: 'https://www.besegem.com/blog/aquarium-mesh-cover-pros-cons.html',
  publisher: { '@type': 'Organization', name: 'BESEGEM', url: 'https://www.besegem.com' },
}

export default function AquariumMeshCoverProsConsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleStructuredData).replace(/</g, '\\u003c') }} />
      <SiteHeader />
      <main>
        <AquariumMeshArticle />
      </main>
      <SiteFooter />
    </>
  )
}
