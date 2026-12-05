import type { MetadataRoute } from 'next'
import { cms } from '@/lib/cms'

const siteUrl = 'https://www.besegem.com'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await cms.getEntries('blog')
  return [
    ...posts.filter((post) => post.data.status === 'published').map((post) => ({ url: `${siteUrl}/blog/${post.slug}.html` })),
    { url: `${siteUrl}/` },
    { url: `${siteUrl}/blog` },
    { url: `${siteUrl}/blog/aquarium-mesh-cover-pros-cons.html` },
    { url: `${siteUrl}/blog/why-do-fish-jump-out-of-aquariums.html` },
    { url: `${siteUrl}/blog/how-to-measure-an-aquarium-for-a-mesh-lid.html` },
    { url: `${siteUrl}/products/magnetic-aquarium-mesh-lid` },
  ]
}
