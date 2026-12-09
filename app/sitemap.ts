import type { MetadataRoute } from 'next'

export const dynamic = 'force-static'

const siteUrl = 'https://www.besegem.com'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/` },
    { url: `${siteUrl}/blog` },
    { url: `${siteUrl}/about` },
    { url: `${siteUrl}/blog/aquarium-mesh-cover-pros-cons.html` },
    { url: `${siteUrl}/blog/why-do-fish-jump-out-of-aquariums.html` },
    { url: `${siteUrl}/blog/how-to-measure-an-aquarium-for-a-mesh-lid.html` },
    { url: `${siteUrl}/blog/mesh-vs-glass-aquarium-lid.html` },
    { url: `${siteUrl}/blog/how-to-choose-aquarium-mesh-size.html` },
    { url: `${siteUrl}/blog/aquarium-evaporation-mesh-lid.html` },
    { url: `${siteUrl}/products/magnetic-aquarium-mesh-lid` },
  ]
}
