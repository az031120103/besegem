import type { Metadata } from 'next'
import { MagneticAquariumMeshLidPage } from '@/components/magnetic-aquarium-mesh-lid-page'

const pageUrl = 'https://www.besegem.com/products/magnetic-aquarium-mesh-lid'

export const metadata: Metadata = {
  title: 'Magnetic Aquarium Mesh Lid | BESEGEM',
  description:
    'Compare BESEGEM magnetic aquarium mesh lid versions, review the included fit kit, and check tank measurements before ordering.',
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: 'Magnetic Aquarium Mesh Lid | BESEGEM',
    description:
      'Compare feeding-window and classic magnetic mesh aquarium covers, with fit and installation details.',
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
