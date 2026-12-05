import type { Metadata } from 'next'
import { AquariumMeshSizeGuideArticle } from '@/components/aquarium-mesh-size-guide-article'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'

export const dynamic = 'force-static'
const title = 'How to Choose Aquarium Mesh Size for a Fish Tank Jump Guard'
const description = 'Learn how to assess aquarium mesh openings, secure tank edges, and choose a fish tank jump guard for the smallest animals in your setup.'
const path = '/blog/how-to-choose-aquarium-mesh-size.html'
export const metadata: Metadata = { title: `${title} | BESEGEM`, description, alternates: { canonical: path }, openGraph: { title, description, url: path, type: 'article', publishedTime: '2026-12-05T00:00:00.000Z', modifiedTime: '2026-12-05T00:00:00.000Z', images: ['/images/buyer-review-3.jpeg'] } }
const structuredData = { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: title, description, datePublished: '2026-12-05', dateModified: '2026-12-05', image: 'https://www.besegem.com/images/buyer-review-3.jpeg', mainEntityOfPage: `https://www.besegem.com${path}`, publisher: { '@type': 'Organization', name: 'BESEGEM', url: 'https://www.besegem.com' } }
export default function AquariumMeshSizePage() { return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} /><SiteHeader /><main><AquariumMeshSizeGuideArticle /></main><SiteFooter /></> }
