'use client'

import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { Check, ChevronDown, Search } from 'lucide-react'
import { CURRENCY_META } from '@/lib/currency'
import { countryOption, filterCountryOptions } from '@/lib/geo'
import { useCurrency } from '@/components/currency-provider'

// Independent-store style country/currency picker: a flat text trigger
// ("United States (USD $)") that opens a searchable list of countries
// in A–Z order, one row per country ("Germany (EUR €)"). Picking a
// country picks its currency; the choice takes effect immediately, is
// persisted (besegem:country + besegem:currency), and overrides the
// geo default. The panel opens upward (it lives in the footer) and
// stays in the DOM while closed (hidden), so the options are in the
// static HTML too.
export function CurrencySwitcher() {
  const { country, setCountry } = useCurrency()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const rootRef = useRef<HTMLSpanElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const searchRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const listboxId = useId()

  const current = countryOption(country)
  const currentLabel = current
    ? `${current.name} (${current.currency} ${CURRENCY_META[current.currency].symbol})`
    : `United States (USD $)`

  const filtered = useMemo(() => filterCountryOptions(query), [query])

  // Reset the keyboard position whenever the search text changes.
  useEffect(() => {
    setActiveIndex(0)
  }, [query])

  // Focus the search box when the panel opens; close on outside click.
  useEffect(() => {
    if (!open) return
    searchRef.current?.focus()
    const onPointerDown = (event: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', onPointerDown)
    return () => document.removeEventListener('mousedown', onPointerDown)
  }, [open ])

  const close = () => {
    setOpen(false)
    triggerRef.current?.focus()
  }

  const toggle = () => {
    if (open) {
      setOpen(false)
      return
    }
    setQuery('')
    const currentIndex = filtered.findIndex((option) => option.code === country)
    setActiveIndex(currentIndex === -1 ? 0 : currentIndex)
    setOpen(true)
  }

  const select = (code: string) => {
    if (code !== country) setCountry(code)
    setOpen(false)
    triggerRef.current?.focus()
  }

  const scrollActiveIntoView = (index: number) => {
    listRef.current?.children[index]?.scrollIntoView({ block: 'nearest' })
  }

  const onSearchKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      close()
      return
    }
    if (filtered.length === 0) return
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      const next = Math.min(activeIndex + 1, filtered.length - 1)
      setActiveIndex(next)
      scrollActiveIntoView(next)
      return
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault()
      const next = Math.max(activeIndex - 1, 0)
      setActiveIndex(next)
      scrollActiveIntoView(next)
      return
    }
    if (event.key === 'Enter') {
      event.preventDefault()
      select(filtered[activeIndex].code)
    }
  }

  return (
    <span ref={rootRef} className="relative inline-flex shrink-0">
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-label="Country and currency"
        onClick={toggle}
        className="inline-flex min-h-9 cursor-pointer items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <span>{currentLabel}</span>
        <ChevronDown
          className={`size-3.5 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>
      <span
        hidden={!open}
        className="absolute bottom-full left-0 z-50 mb-2 w-72 max-w-[calc(100vw-2.5rem)] overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-lg"
      >
        <span className="flex items-center gap-2 border-b border-border px-3 py-2">
          <Search className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
          <input
            ref={searchRef}
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={onSearchKeyDown}
            placeholder="Search country or currency…"
            aria-label="Search country or currency"
            autoComplete="off"
            className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
        </span>
        <span
          id={listboxId}
          ref={listRef}
          role="listbox"
          aria-label="Country and currency"
          className="block max-h-64 overflow-y-auto p-1"
        >
          {filtered.length === 0 ? (
            <span className="block px-3 py-6 text-center text-sm text-muted-foreground">
              No matching country
            </span>
          ) : (
            filtered.map((option, index) => {
              const label = `${option.name} (${option.currency} ${CURRENCY_META[option.currency].symbol})`
              const isCurrent = option.code === country
              return (
                <button
                  key={option.code}
                  type="button"
                  role="option"
                  aria-selected={isCurrent}
                  onClick={() => select(option.code)}
                  onMouseEnter={() => setActiveIndex(index)}
                  className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-sm transition-colors focus-visible:outline-2 focus-visible:outline-primary ${
                    index === activeIndex ? 'bg-secondary' : ''
                  } ${isCurrent ? 'font-semibold' : ''}`}
                >
                  <span>{label}</span>
                  {isCurrent ? (
                    <Check className="size-4 shrink-0 text-primary" aria-hidden="true" />
                  ) : null}
                </button>
              )
            })
          )}
        </span>
      </span>
    </span>
  )
}
