'use client'

import { useId, useState, type FormEvent } from 'react'

type SubmitState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'joined' }
  | { status: 'failed'; message: string }

type ApiErrorBody = { error?: { message?: string } }

export function WaitlistForm() {
  const emailId = useId()
  const [email, setEmail] = useState('')
  const [submitState, setSubmitState] = useState<SubmitState>({ status: 'idle' })

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitState({ status: 'submitting' })

    try {
      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ email }),
      })

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as ApiErrorBody | null
        setSubmitState({ status: 'failed', message: data?.error?.message ?? 'Could not join the waitlist. Try again.' })
        return
      }

      setEmail('')
      setSubmitState({ status: 'joined' })
    } catch {
      setSubmitState({ status: 'failed', message: 'Could not reach the server. Check your connection and try again.' })
    }
  }

  const isSubmitting = submitState.status === 'submitting'

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <label htmlFor={emailId} className="text-sm font-medium">
        Email address
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          id={emailId}
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
          autoComplete="email"
          placeholder="you@example.com"
          className="min-w-0 flex-1 rounded-md border border-border bg-card px-3.5 py-2.5 text-base text-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        />
        <button
          type="submit"
          disabled={isSubmitting}
          aria-busy={isSubmitting}
          className="rounded-md bg-primary px-4 py-2.5 font-medium text-primary-foreground hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? 'Joining…' : 'Join the waitlist'}
        </button>
      </div>
      {submitState.status === 'joined' && (
        <p role="status" className="text-sm font-medium text-primary">
          {"You're on the list."}
        </p>
      )}
      {submitState.status === 'failed' && (
        <p role="alert" className="text-sm text-destructive">
          {submitState.message}
        </p>
      )}
    </form>
  )
}
