import type { Metadata } from 'next'
import { FishJumpingGuideArticle } from '@/components/fish-jumping-guide-article'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'

export const dynamic = 'force-static'

export const metadata: Metadata = {
  title: 'Why Do Fish Jump Out of Aquariums? | BESEGEM',
  description:
    'Understand possible reasons for aquarium fish jumping, what to check first, and how to reduce escape gaps without treating a lid as a cure-all.',
  keywords: ['why do fish jump out of aquariums', 'fish jumping', 'aquarium fish care', 'aquarium mesh cover'],
  alternates: {
    canonical: '/blog/why-do-fish-jump-out-of-aquariums.html',
  },
  openGraph: {
    title: 'Why Do Fish Jump Out of Aquariums?',
    description:
      'A practical, careful guide to observing fish jumps, checking tank conditions, and reducing escape routes.',
    type: 'article',
    publishedTime: '2026-11-29T00:00:00.000Z',
    images: ['/images/buyer-review-3.jpeg'],
  },
}

const articleStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: 'Why Do Fish Jump Out of Aquariums?',
  description: 'A practical, careful guide to observing fish jumps, checking tank conditions, and reducing escape routes.',
  datePublished: '2026-11-29',
  image: 'https://www.besegem.com/images/buyer-review-3.jpeg',
  mainEntityOfPage: 'https://www.besegem.com/blog/why-do-fish-jump-out-of-aquariums.html',
  publisher: { '@type': 'Organization', name: 'BESEGEM', url: 'https://www.besegem.com' },
}

export default function FishJumpingGuidePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleStructuredData).replace(/</g, '\\u003c') }} />
      <SiteHeader />
      <main>
        <FishJumpingGuideArticle />
      </main>
      <SiteFooter />
    </>
  )
}
