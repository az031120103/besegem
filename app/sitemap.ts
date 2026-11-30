import type { MetadataRoute } from 'next'

const siteUrl = 'https://www.besegem.com'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/` },
    { url: `${siteUrl}/blog` },
    { url: `${siteUrl}/blog/aquarium-mesh-cover-pros-cons.html` },
    { url: `${siteUrl}/blog/why-do-fish-jump-out-of-aquariums.html` },
    { url: `${siteUrl}/blog/how-to-measure-an-aquarium-for-a-mesh-lid.html` },
    { url: `${siteUrl}/products/magnetic-aquarium-mesh-lid` },
  ]
}
