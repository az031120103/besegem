'use client'

import { useEffect, useState } from 'react'

type Heading = { id: string; label: string }

export function ArticleTableOfContents() {
  const [headings, setHeadings] = useState<Heading[]>([])

  useEffect(() => {
    const usedIds = new Set<string>()
    const items = Array.from(document.querySelectorAll<HTMLElement>('[data-article-content] h2')).map((heading) => {
      const label = heading.textContent?.trim() ?? ''
      const base = label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'section'
      let id = base
      let suffix = 2
      while (usedIds.has(id)) id = `${base}-${suffix++}`
      usedIds.add(id)
      heading.id = id
      return { id, label }
    })
    setHeadings(items)
  }, [])

  if (!headings.length) return null

  return (
    <nav aria-label="On this page" className="h-fit rounded-2xl border border-border bg-card p-5 md:sticky md:top-24 md:col-start-2 md:row-start-1">
      <h2 className="font-bold text-foreground">On this page</h2>
      <ul className="mt-3 flex flex-col gap-3 text-sm">
        {headings.map(({ id, label }) => (
          <li key={id}>
            <a href={`#${id}`} className="text-muted-foreground transition-colors hover:text-primary-text">{label}</a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
