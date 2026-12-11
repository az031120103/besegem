import type { Metadata } from 'next'
import { MagneticAquariumMeshLidPage } from '@/components/magnetic-aquarium-mesh-lid-page'

const pageUrl = 'https://www.besegem.com/products/magnetic-aquarium-mesh-lid'

export const metadata: Metadata = {
  title: 'Custom Aquarium Mesh Lid with Feeding Window | BESEGEM',
  description:
    'Custom-cut magnetic aquarium mesh lid with a feeding window. Fits tanks up to 200 × 60 cm, from $29.90 with free worldwide shipping and duties included.',
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: 'Custom Aquarium Mesh Lid with Feeding Window | BESEGEM',
    description:
      'BESEGEM cut-to-fit magnetic aquarium mesh lid with built-in feeding window, customer rating, price, and availability details.',
    url: pageUrl,
    type: 'website',
    images: [
      {
        url: '/images/feeding-window.png',
        width: 1024,
        height: 1024,
        alt: 'BESEGEM magnetic aquarium mesh lid with feeding window',
      },
    ],
  },
}

export default function ProductDetailsRoute() {
  return <MagneticAquariumMeshLidPage />
}
