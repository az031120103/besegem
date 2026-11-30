import type { Metadata } from 'next'
import { AquariumMeasurementGuideArticle } from '@/components/aquarium-measurement-guide-article'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'

export const dynamic = 'force-static'

export const metadata: Metadata = {
  title: 'How to Measure an Aquarium for a Mesh Lid | BESEGEM',
  description:
    'Measure the outside aquarium footprint, note rim or frame details, and map filters, cables, and other obstructions before fitting a mesh lid.',
  keywords: ['measure aquarium for lid', 'aquarium mesh lid', 'fish tank cover measurements', 'aquarium rimless tank'],
  alternates: {
    canonical: '/blog/how-to-measure-an-aquarium-for-a-mesh-lid.html',
  },
  openGraph: {
    title: 'How to Measure an Aquarium for a Mesh Lid',
    description:
      'A step-by-step aquarium measurement guide with an outside-footprint diagram and equipment-clearance checklist.',
    type: 'article',
    publishedTime: '2026-11-29T00:00:00.000Z',
    images: ['/images/feeding-window.png'],
  },
}

export default function AquariumMeasurementGuidePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <AquariumMeasurementGuideArticle />
      </main>
      <SiteFooter />
    </>
  )
}
