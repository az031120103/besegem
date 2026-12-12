'use client'

import { useState, type FormEvent } from 'react'
import { CheckCircle2, Send } from 'lucide-react'

const TOPICS = [
  'Custom tank sizing',
  'Brand & model compatibility',
  'Oversize lid (> 150 × 60 cm)',
  'Order & warranty',
  'Other',
] as const

const MESSAGE_MAX_LENGTH = 2000
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const inputClassName =
  'min-h-11 w-full rounded-lg border border-border bg-background px-3 text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-60'
const labelClassName = 'text-sm font-semibold'

type Status = 'idle' | 'submitting' | 'success' | 'error'

export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const topic = String(data.get('topic') ?? '')
    const tank = String(data.get('tank') ?? '').trim()
    const message = String(data.get('message') ?? '').trim()
    const website = String(data.get('website') ?? '')

    if (!name || !email || !message) {
      setStatus('error')
      setErrorMessage('Please fill in your name, email and message.')
      return
    }
    if (!EMAIL_PATTERN.test(email)) {
      setStatus('error')
      setErrorMessage('Please enter a valid email address.')
      return
    }
    if (message.length > MESSAGE_MAX_LENGTH) {
      setStatus('error')
      setErrorMessage(`Please keep your message under ${MESSAGE_MAX_LENGTH} characters.`)
      return
    }

    setStatus('submitting')
    setErrorMessage('')
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ name, email, topic, tank, message, website }),
      })
      if (!response.ok) {
        const payload = (await response.json().catch(() => null)) as { error?: string } | null
        throw new Error(payload?.error ?? 'Your message could not be sent. Please try again.')
      }
      form.reset()
      setStatus('success')
    } catch (error) {
      setStatus('error')
      setErrorMessage(
        error instanceof Error && error.message
          ? error.message
          : 'Your message could not be sent. Please try again.',
      )
    }
  }

  if (status === 'success') {
    return (
      <div
        role="status"
        className="flex flex-col items-start gap-3 rounded-2xl border border-border bg-card p-6 text-card-foreground sm:p-8"
      >
        <CheckCircle2 aria-hidden="true" className="size-8 text-primary-text" />
        <h2 className="text-2xl font-bold tracking-tight">Message sent</h2>
        <p className="leading-relaxed text-muted-foreground">
          Thanks for getting in touch — we&apos;ll reply to your email within 1–2 business days.
        </p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="text-sm font-semibold text-primary-text underline underline-offset-4"
        >
          Send another message
        </button>
      </div>
    )
  }

  const submitting = status === 'submitting'

  return (
    <form
      onSubmit={handleSubmit}
      className="relative flex flex-col gap-5 rounded-2xl border border-border bg-card p-6 text-card-foreground sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="contact-name" className={labelClassName}>
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            maxLength={100}
            autoComplete="name"
            disabled={submitting}
            className={inputClassName}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="contact-email" className={labelClassName}>
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            disabled={submitting}
            className={inputClassName}
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="contact-topic" className={labelClassName}>
          Topic
        </label>
        <select
          id="contact-topic"
          name="topic"
          required
          defaultValue={TOPICS[0]}
          disabled={submitting}
          className={inputClassName}
        >
          {TOPICS.map((topic) => (
            <option key={topic} value={topic}>
              {topic}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="contact-tank" className={labelClassName}>
          Tank Brand / Model or Outer Dimensions{' '}
          <span className="font-normal text-muted-foreground">(optional)</span>
        </label>
        <input
          id="contact-tank"
          name="tank"
          type="text"
          maxLength={200}
          placeholder="ADA 60-P or 600 × 300 mm"
          disabled={submitting}
          className={inputClassName}
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="contact-message" className={labelClassName}>
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={6}
          maxLength={MESSAGE_MAX_LENGTH}
          disabled={submitting}
          className={`${inputClassName} py-3 leading-relaxed`}
        />
      </div>

      {/* Honeypot: invisible to people, tempting to spam bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {status === 'error' && (
        <p
          role="alert"
          className="rounded-lg border border-destructive/30 bg-destructive/10 p-4 text-sm font-medium text-destructive"
        >
          {errorMessage}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex min-h-12 items-center justify-center gap-2 self-start rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? 'Sending…' : 'Send message'}
        <Send aria-hidden="true" className="size-5" />
      </button>
    </form>
  )
}
