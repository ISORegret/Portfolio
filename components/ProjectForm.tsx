'use client'

import { useState } from 'react'
import { CheckCircle2, Loader2 } from 'lucide-react'
import { Field, Input, Select, Textarea } from './ui'

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mldwlpkk'

/**
 * Dec 5, 2026 rebuild — the sikkshoots /contact form, in Ryan's
 * words. Six fields, car first: the form asks about the dream car,
 * not the transaction. Same Formspree endpoint as the old contact
 * form. Only the $150 starting price is published (Dec 5 pricing
 * change) — everything else is quoted, so the "What are you looking
 * for?" field lists the session type, not a price.
 */
export default function ProjectForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    setStatus('sending')
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      })
      if (res.ok) {
        setStatus('success')
        form.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="py-8" role="status">
        <CheckCircle2 className="mb-4 h-8 w-8 text-[rgb(var(--accent))]" aria-hidden />
        <h3 className="font-display text-4xl font-medium">Message sent</h3>
        <p className="mt-3 text-[rgb(var(--text-muted))]">I’ll get back to you within 24 hours.</p>
        <button type="button" onClick={() => setStatus('idle')} className="text-link mt-4">
          Send another message
        </button>
      </div>
    )
  }

  const locked = status === 'sending'

  return (
    <form action={FORMSPREE_ENDPOINT} method="POST" onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name">
          <Input name="name" autoComplete="name" required disabled={locked} />
        </Field>
        <Field label="Email">
          <Input name="email" type="email" autoComplete="email" required disabled={locked} />
        </Field>
      </div>
      <Field label="The car / project">
        <Textarea
          name="car"
          required
          disabled={locked}
          placeholder="Year, make, model — and anything I should know about it."
        />
      </Field>
      <Field label="Preferred date" hint="Optional">
        <Input name="date" type="date" disabled={locked} />
      </Field>
      <Field label="What are you looking for?">
        <Select name="looking_for" required disabled={locked} defaultValue="Short session ($150)">
          <option>Short session ($150)</option>
          <option>Half-day</option>
          <option>Film</option>
          <option>Something bigger</option>
        </Select>
      </Field>
      <Field label="Message">
        <Textarea
          name="message"
          required
          disabled={locked}
          placeholder="What you have in mind — the place, the date, the kind of session."
        />
      </Field>
      {status === 'error' ? (
        <p role="alert" className="text-sm text-red-300">
          Something went wrong. Please try again or email me directly.
        </p>
      ) : null}
      <button type="submit" className="btn btn-gold" disabled={locked}>
        {locked ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
            Sending…
          </>
        ) : (
          'Start a project'
        )}
      </button>
    </form>
  )
}
