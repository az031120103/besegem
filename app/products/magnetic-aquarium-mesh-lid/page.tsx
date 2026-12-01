import type { Metadata } from 'next'
import { MagneticAquariumMeshLidPage } from '@/components/magnetic-aquarium-mesh-lid-page'

const pageUrl = 'https://www.besegem.com/products/magnetic-aquarium-mesh-lid'

export const metadata: Metadata = {
  title: '75-Gallon Magnetic Aquarium Mesh Lid with Feeding Window | BESEGEM',
  description:
    'Shop the BESEGEM 75-gallon magnetic aquarium mesh lid with feeding window. View price, customer rating, listed inventory, and Amazon availability.',
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: '75-Gallon Magnetic Aquarium Mesh Lid with Feeding Window | BESEGEM',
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
