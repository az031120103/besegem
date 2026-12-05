import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Content, formatDate } from 'v0-cms/react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { cms } from '@/lib/cms'

export const dynamic = 'force-static'

type Props = { params: Promise<{ slug: string }> }

async function getPost(slug: string) {
  if (!slug.endsWith('.html')) return null
  const post = await cms.getEntry('blog', slug.slice(0, -5))
  return post?.data.status === 'published' ? post : null
}

export async function generateStaticParams() {
  const posts = await cms.getEntries('blog')
  return posts.filter((post) => post.data.status === 'published').map((post) => ({ slug: `${post.slug}.html` }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost((await params).slug)
  if (!post) return {}
  const path = `/blog/${post.slug}.html`
  return {
    title: `${post.data.title} | BESEGEM`,
    description: post.data.description,
    keywords: post.data.tags,
    alternates: { canonical: path },
    openGraph: { title: post.data.title, description: post.data.description, url: path, type: 'article', publishedTime: post.data.date, images: [{ url: post.data.image, alt: post.data.imageAlt }] },
    twitter: { card: 'summary_large_image', title: post.data.title, description: post.data.description, images: [post.data.image] },
  }
}

export default async function BlogArticlePage({ params }: Props) {
  const post = await getPost((await params).slug)
  if (!post) notFound()
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.data.title,
    description: post.data.description,
    datePublished: post.data.date,
    image: `https://www.besegem.com${post.data.image}`,
    mainEntityOfPage: `https://www.besegem.com/blog/${post.slug}.html`,
    publisher: { '@type': 'Organization', name: 'BESEGEM', url: 'https://www.besegem.com' },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
      <SiteHeader />
      <main>
        <article className="mx-auto max-w-6xl px-5 py-12 md:py-20">
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground">Home</Link><span className="mx-2" aria-hidden="true">/</span>
            <Link href="/blog" className="hover:text-foreground">Blog</Link><span className="mx-2" aria-hidden="true">/</span>
            <span aria-current="page" className="text-foreground">{post.data.label}</span>
          </nav>
          <header className="mb-10 flex max-w-4xl flex-col gap-5">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary-text">{post.data.label}</p>
            <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-balance md:text-6xl">{post.data.title}</h1>
            <p className="max-w-3xl text-lg leading-relaxed text-muted-foreground text-pretty">{post.data.description}</p>
            <p className="text-sm text-muted-foreground">Published <time dateTime={post.data.date}>{formatDate(post.data.date)}</time> · Aquarium care guide</p>
          </header>
          <Content markdown={post.body} className="max-w-3xl text-base leading-8 text-muted-foreground [&_h2]:mt-10 [&_h2]:mb-4 [&_h2]:text-2xl [&_h2]:font-extrabold [&_h2]:leading-tight [&_h2]:tracking-tight [&_h2]:text-foreground [&_h3]:mt-7 [&_h3]:mb-3 [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-foreground [&_p]:my-4 [&_ul]:my-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:my-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_li]:my-2 [&_strong]:text-foreground [&_a]:font-semibold [&_a]:text-primary-text [&_a]:underline [&_a]:underline-offset-4" />
        </article>
      </main>
      <SiteFooter />
    </>
  )
}
