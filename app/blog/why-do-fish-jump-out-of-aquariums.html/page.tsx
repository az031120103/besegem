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

export default function FishJumpingGuidePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <FishJumpingGuideArticle />
      </main>
      <SiteFooter />
    </>
  )
}
