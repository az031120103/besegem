'use client'

import { useEffect } from 'react'
import { track } from '@vercel/analytics'

function getPlacement(element: Element) {
  const section = element.closest('section[id]')
  if (section?.id) return `section:${section.id}`
  if (element.closest('header')) return 'header'
  if (element.closest('footer')) return 'footer'
  return 'page'
}

function getDestination(element: Element) {
  if (!(element instanceof HTMLAnchorElement)) return 'action'

  const href = element.getAttribute('href') ?? ''
  if (href.startsWith('#')) return href === '#' ? 'top' : `section:${href.slice(1)}`
  if (href.startsWith('mailto:')) return 'email'
  if (element.hostname === window.location.hostname) return 'internal'
  return 'external'
}

export function AnalyticsClickTracker() {
  useEffect(() => {
    function handleClick(event: MouseEvent) {
      if (!(event.target instanceof Element)) return

      const control = event.target.closest('a, button, summary, [role="button"]')
      if (!control) return

      const label = (control.getAttribute('aria-label') || control.textContent || 'Unnamed control')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, 80)

      track('UI Click', {
        label: label || 'Unnamed control',
        placement: getPlacement(control),
        control: control.tagName.toLowerCase(),
        destination: getDestination(control),
      })

      if (control instanceof HTMLAnchorElement && (control.hostname === 'amazon.com' || control.hostname.endsWith('.amazon.com'))) {
        track('Amazon Outbound Click', {
          placement: getPlacement(control),
          label: label || 'Unnamed control',
        })
      }
    }

    document.addEventListener('click', handleClick)
    return () => document.removeEventListener('click', handleClick)
  }, [])

  return null
}
