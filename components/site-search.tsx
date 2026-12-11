'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Search, X } from 'lucide-react'
import { SEARCH_QUICK_LINKS, searchSite, type SearchResult } from '@/lib/search'

// Full-site search modal. Opens from the header search button; the
// index is the shared brand/model/size data (lib/search.ts), so no
// duplicated index is maintained here. Esc closes, a click on the
// backdrop closes, ArrowUp/Down + Enter pick a result.
export function SiteSearch({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLUListElement>(null)

  const trimmedQuery = query.trim()
  const results = useMemo(
    () => (trimmedQuery === '' ? [] : searchSite(trimmedQuery)),
    [trimmedQuery],
  )
  // The custom-build entry is the call to action; keep it visually
  // separate from the brand/model/size hits.
  const customEntry = results.find((result) => result.kind === 'custom')
  const hitResults = results.filter((result) => result.kind !== 'custom')
  const allResults = [...hitResults, ...(customEntry ? [customEntry] : [])]

  useEffect(() => {
    if (open) {
      setQuery('')
      setActiveIndex(0)
      const timer = window.setTimeout(() => inputRef.current?.focus(), 0)
      return () => window.clearTimeout(timer)
    }
  }, [open ])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [open, onClose])

  useEffect(() => {
    setActiveIndex(0)
  }, [trimmedQuery])

  // Keep the keyboard-active result in view while navigating.
  useEffect(() => {
    const list = listRef.current
    if (!list) return
    const active = list.querySelector<HTMLElement>(`[data-index="${activeIndex}"]`)
    if (active) active.scrollIntoView({ block: 'nearest' })
  }, [activeIndex])

  const onInputKeyDown = useCallback(
    (event: React.KeyboardEvent) => {
      if (event.key === 'ArrowDown' && allResults.length > 0) {
        event.preventDefault()
        setActiveIndex((index) => Math.min(index + 1, allResults.length - 1))
      } else if (event.key === 'ArrowUp' && allResults.length > 0) {
        event.preventDefault()
        setActiveIndex((index) => Math.max(index - 1, 0))
      } else if (event.key === 'Enter' && allResults.length > 0) {
        event.preventDefault()
        window.location.href = allResults[activeIndex].href
      }
    },
    [allResults, activeIndex],
  )

  const renderResult = useCallback(
    (result: SearchResult, index: number) => (
      <li key={`${result.kind}-${result.href}`} data-index={index}>
        <a
          href={result.href}
          onClick={onClose}
          onMouseEnter={() => setActiveIndex(index)}
          className={`flex items-center justify-between gap-3 rounded-xl px-4 py-3 transition-colors ${
            index === activeIndex ? 'bg-accent/20 text-primary-text' : ''
          }`}
        >
          <span className="min-w-0">
            <span className="block truncate font-semibold">{result.title}</span>
            <span className="block truncate text-sm text-muted-foreground">
              {result.subtitle}
            </span>
          </span>
          <span className="shrink-0 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
            {result.kind === 'brand'
              ? 'Brand'
              : result.kind === 'model'
                ? 'Model'
                : result.kind === 'size'
                  ? 'Size'
                  : 'Custom'}
          </span>
        </a>
      </li>
    ),
    [activeIndex, onClose],
  )

  return (
    <div
      hidden={!open}
      className="fixed inset-0 z-50"
      role="dialog"
      aria-modal="true"
      aria-label="Search the site"
    >
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="absolute inset-x-0 top-16 mx-auto w-[calc(100%-2rem)] max-w-lg rounded-2xl bg-card text-card-foreground shadow-lg sm:top-24">
        <div className="flex items-center gap-2 border-b border-border px-4 py-3">
          <Search className="size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={onInputKeyDown}
            placeholder="Search brands, models, or sizes…"
            aria-label="Search brands, models, or sizes"
            autoComplete="off"
            className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          ) : null}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>

        {trimmedQuery === '' ? (
          <div className="max-h-[60vh] overflow-y-auto px-2 py-3">
            <p className="px-3 pb-1 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
              Popular
            </p>
            <ul>
              {SEARCH_QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={onClose}
                    className="block rounded-xl px-4 py-3 font-semibold transition-colors hover:bg-accent/20 hover:text-primary-text"
                  >
                    {link.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ) : allResults.length === 0 ? (
          <div className="px-5 py-8 text-center">
            <p className="font-semibold">No matching brand, model or size.</p>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              Try a different size or build a lid to your exact measurements.
            </p>
            <a
              href="/products/magnetic-aquarium-mesh-lid"
              onClick={onClose}
              className="mt-4 inline-flex min-h-11 items-center rounded-full bg-primary px-5 py-3 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Build a custom lid
            </a>
          </div>
        ) : (
          <div className="max-h-[60vh] overflow-y-auto px-2 py-3">
            {hitResults.length > 0 ? (
              <ul ref={listRef}>{hitResults.map((result, index) => renderResult(result, index))}</ul>
            ) : null}
            {customEntry ? (
              <div className="mt-2 border-t border-border pt-2">
                <p className="px-3 pb-1 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                  Custom
                </p>
                <ul>{renderResult(customEntry, hitResults.length)}</ul>
              </div>
            ) : null}
          </div>
        )}
      </div>
    </div>
  )
}
