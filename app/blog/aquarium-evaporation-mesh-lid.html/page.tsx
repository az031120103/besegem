import type { Metadata } from 'next'
import { AquariumEvaporationGuideArticle } from '@/components/aquarium-evaporation-guide-article'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'

export const dynamic = 'force-static'
const title = 'Why Does Aquarium Water Evaporate? A Guide to Lids and Top-Offs'
const description = 'Understand why aquarium water levels drop, how mesh and solid lids affect evaporation, and how to plan safe freshwater or saltwater top-offs.'
const path = '/blog/aquarium-evaporation-mesh-lid.html'
export const metadata: Metadata = { title: `${title} | BESEGEM`, description, alternates: { canonical: path }, openGraph: { title, description, url: path, type: 'article', publishedTime: '2026-12-05T00:00:00.000Z', modifiedTime: '2026-12-05T00:00:00.000Z', images: ['/images/buyer-review-3.jpeg'] } }
const structuredData = { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: title, description, datePublished: '2026-12-05', dateModified: '2026-12-05', image: 'https://www.besegem.com/images/buyer-review-3.jpeg', mainEntityOfPage: `https://www.besegem.com${path}`, publisher: { '@type': 'Organization', name: 'BESEGEM', url: 'https://www.besegem.com' } }
export default function AquariumEvaporationPage() { return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} /><SiteHeader /><main><AquariumEvaporationGuideArticle /></main><SiteFooter /></> }
