import type { MetadataRoute } from 'next'

export const dynamic = 'force-static'

const siteUrl = 'https://www.besegem.com'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/` },
    { url: `${siteUrl}/blog` },
    { url: `${siteUrl}/about` },
    { url: `${siteUrl}/blog/aquarium-mesh-cover-pros-cons` },
    { url: `${siteUrl}/blog/why-do-fish-jump-out-of-aquariums` },
    { url: `${siteUrl}/blog/how-to-measure-an-aquarium-for-a-mesh-lid` },
    { url: `${siteUrl}/blog/mesh-vs-glass-aquarium-lid` },
    { url: `${siteUrl}/blog/how-to-choose-aquarium-mesh-size` },
    { url: `${siteUrl}/blog/aquarium-evaporation-mesh-lid` },
    { url: `${siteUrl}/products/magnetic-aquarium-mesh-lid` },
  ]
}
