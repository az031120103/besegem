'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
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
  const [mounted, setMounted] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const router = useRouter()
  // Scroll the active result into view only for keyboard navigation.
  // Hovering a result also moves the highlight, but scrolling for a
  // hover feeds back into itself: scroll -> a different item ends up
  // under the mouse -> mouseenter moves the highlight -> scroll again.
  // That render/scroll/hover cycle is what froze the page on input
  // (the highlight reset on each keystroke fired the scroll). The flag
  // is set only by ArrowUp/ArrowDown below.
  const scrollOnActiveChangeRef = useRef(false)

  // The portal target (document.body) only exists on the client. The
  // first render (server prerender + hydration) returns null so there
  // is no hydration mismatch; the modal mounts after hydration.
  useEffect(() => {
    setMounted(true)
  }, [])

  const trimmedQuery = query.trim()
  const results = useMemo(
    () => (trimmedQuery === '' ? [] : searchSite(trimmedQuery)),
    [trimmedQuery],
  )
  // The custom-build entry is the call to action; keep it visually
  // separate from the brand/model/size hits. These derivations are
  // memoized so the arrays (and the keyboard handler that depends on
  // them) keep stable identities across renders with the same query.
  const customEntry = useMemo(
    () => results.find((result) => result.kind === 'custom'),
    [results],
  )
  const hitResults = useMemo(
    () => results.filter((result) => result.kind !== 'custom'),
    [results],
  )
  const allResults = useMemo(
    () => [...hitResults, ...(customEntry ? [customEntry] : [])],
    [hitResults, customEntry],
  )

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

  // The highlight reset lives here, in the input's onChange, instead
  // of a separate effect watching the query: one state update per
  // keystroke, no extra render, and no effect that can re-fire.
  const handleQueryChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(event.target.value)
    setActiveIndex(0)
  }

  const handleClear = () => {
    setQuery('')
    setActiveIndex(0)
    inputRef.current?.focus()
  }

  // Keep the keyboard-active result in view while navigating — only
  // when the highlight moved via the keyboard (see the flag above).
  // Hover-driven highlight changes deliberately do not scroll.
  useEffect(() => {
    if (!scrollOnActiveChangeRef.current) return
    scrollOnActiveChangeRef.current = false
    const list = listRef.current
    if (!list) return
    const active = list.querySelector<HTMLElement>(`[data-index="${activeIndex}"]`)
    if (active) active.scrollIntoView({ block: 'nearest' })
  }, [activeIndex])

  const onInputKeyDown = useCallback(
    (event: React.KeyboardEvent) => {
      if (event.key === 'ArrowDown' && allResults.length > 0) {
        event.preventDefault()
        scrollOnActiveChangeRef.current = true
        setActiveIndex((index) => Math.min(index + 1, allResults.length - 1))
      } else if (event.key === 'ArrowUp' && allResults.length > 0) {
        event.preventDefault()
        scrollOnActiveChangeRef.current = true
        setActiveIndex((index) => Math.max(index - 1, 0))
      } else if (event.key === 'Enter' && allResults.length > 0) {
        event.preventDefault()
        router.push(allResults[activeIndex].href)
        onClose()
      }
    },
    [allResults, activeIndex, router, onClose],
  )

  // Single render path for every result row, driven by one allResults
  // map below: the DOM order is the array order (hits first, the custom
  // entry last), and the index passed here is the array index, so the
  // highlight, the data-index attribute and the scroll lookup can never
  // drift apart. The custom entry keeps its visual separator ("Custom"
  // label + top border) inside its own <li>.
  const renderResult = useCallback(
    (result: SearchResult, index: number) => {
      const isCustom = result.kind === 'custom'
      // Hover follows the row under the mouse, on enter and on move:
      // when the list re-renders or scrolls under a stationary mouse,
      // mouseenter alone does not re-fire, so the highlight could sit
      // on the wrong row. Only call setActiveIndex when the row
      // actually changes, and never arm the scroll flag — hover-driven
      // highlight changes must not scroll, or the scroll -> new row
      // under mouse -> highlight -> scroll loop comes back.
      const handleHover = () => {
        if (activeIndex !== index) setActiveIndex(index)
      }
      // The href can repeat across results (e.g. several ADA models all
      // link to /brands/ada), so the key must include the title/subtitle
      // to stay unique — a duplicate key corrupts reconciliation and can
      // leave the highlight on the wrong row.
      const rowKey = `${result.kind}:${result.title}:${result.subtitle}:${result.href}`
      return (
        <li
          key={rowKey}
          data-index={index}
          className={isCustom ? 'mt-2 border-t border-border pt-2' : undefined}
        >
          {isCustom ? (
            <p className="px-3 pb-1 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
              Custom
            </p>
          ) : null}
          <Link
            href={result.href}
            onClick={(event) => {
              if (result.href.startsWith('#')) {
                event.preventDefault()
                document.querySelector(result.href)?.scrollIntoView({ behavior: 'smooth' })
              }
              onClose()
            }}
            onMouseEnter={handleHover}
            onMouseMove={handleHover}
            className={`block w-full rounded-xl px-4 py-3 transition-colors ${
              index === activeIndex ? 'bg-accent/20 text-primary-text' : ''
            }`}
          >
            <span className="flex w-full items-center justify-between gap-3">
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
            </span>
          </Link>
        </li>
      )
    },
    [activeIndex, onClose],
  )

  // The modal lives in a portal on document.body, not inside the
  // sticky header: the header's backdrop-filter makes it the
  // containing block for fixed descendants, which clipped the old
  // overlay to the header bar. Until the client has mounted, render
  // nothing (see the mounted flag above) so prerendered HTML matches.
  if (!mounted) return null
  return createPortal(
    <div
      hidden={!open}
      className="fixed inset-0 z-50"
      role="dialog"
      aria-modal="true"
      aria-label="Search the site"
    >
      <div
        className="absolute inset-0 bg-black/50"
        onClick={(event) => {
          // Strict target check: only a click that lands on the
          // backdrop itself closes the modal. Clicks on the panel (a
          // sibling, painted above) never reach this handler, and the
          // panel stops propagation below as a second layer.
          if (event.target === event.currentTarget) onClose()
        }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 top-16 mx-auto w-[calc(100%-2rem)] max-w-lg rounded-2xl bg-card text-card-foreground shadow-lg sm:top-24"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center gap-2 border-b border-border px-4 py-3">
          <Search className="size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={handleQueryChange}
            onKeyDown={onInputKeyDown}
            placeholder="Search brands, models, or sizes…"
            aria-label="Search brands, models, or sizes"
            autoComplete="off"
            className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground"
          />
          {query ? (
            <>
              <button
                type="button"
                onClick={handleClear}
                aria-label="Clear search"
                className="shrink-0 rounded-lg px-2 py-1 text-sm font-semibold text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                Clear
              </button>
              <span className="h-5 w-px shrink-0 bg-border" aria-hidden="true" />
            </>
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
          <div className="max-h-[60vh] overflow-y-auto px-2 py-3 pb-2">
            <ul ref={listRef} className="pb-2">
              {allResults.map((result, index) => renderResult(result, index))}
            </ul>
          </div>
        )}
      </div>
    </div>,
    document.body,
  )
}
