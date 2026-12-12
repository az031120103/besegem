import type { MetadataRoute } from 'next'
import { BRAND_GUIDES, SIZE_GUIDES } from '@/lib/rimless-tanks'

export const dynamic = 'force-static'

const siteUrl = 'https://www.besegem.com'

export default function sitemap(): MetadataRoute.Sitemap {
  const corePages: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/` },
    { url: `${siteUrl}/blog` },
    { url: `${siteUrl}/about` },
    { url: `${siteUrl}/contact` },
    { url: `${siteUrl}/blog/aquarium-mesh-cover-pros-cons` },
    { url: `${siteUrl}/blog/why-do-fish-jump-out-of-aquariums` },
    { url: `${siteUrl}/blog/how-to-measure-an-aquarium-for-a-mesh-lid` },
    { url: `${siteUrl}/blog/mesh-vs-glass-aquarium-lid` },
    { url: `${siteUrl}/blog/how-to-choose-aquarium-mesh-size` },
    { url: `${siteUrl}/blog/aquarium-evaporation-mesh-lid` },
    { url: `${siteUrl}/products/magnetic-aquarium-mesh-lid` },
    { url: `${siteUrl}/refund-policy` },
    { url: `${siteUrl}/shipping-policy` },
    { url: `${siteUrl}/terms` },
    { url: `${siteUrl}/privacy` },
  ]

  const guideIndexes: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/brands`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${siteUrl}/sizes`, changeFrequency: 'monthly', priority: 0.8 },
  ]

  const brandPages: MetadataRoute.Sitemap = BRAND_GUIDES.map((brand) => ({
    url: `${siteUrl}/brands/${brand.slug}`,
    changeFrequency: 'monthly',
    priority: 0.7,
  }))

  const sizePages: MetadataRoute.Sitemap = SIZE_GUIDES.map((size) => ({
    url: `${siteUrl}/sizes/${size.slug}`,
    changeFrequency: 'monthly',
    priority: 0.7,
  }))

  return [...corePages, ...guideIndexes, ...brandPages, ...sizePages]
}
