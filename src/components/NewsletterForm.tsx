import { ArrowRight } from 'lucide-react'
import { useState, type FormEvent } from 'react'

import { postJson } from '../lib/api'
import { KEYS, useStored } from '../lib/storage'
import { validateSubscribe } from '../shared/validation'
import { Button } from './Button'
import { Field, FormMessage, Input } from './Field'

/** The studio notes signup in the footer. Remembers a successful signup. */
export function NewsletterForm() {
  const [subscribed, setSubscribed] = useStored<string | null>(KEYS.subscribed, null)
  const [email, setEmail] = useState('')
  const [error, setError] = useState<string>()
  const [busy, setBusy] = useState(false)

  async function submit(e: FormEvent) {
    e.preventDefault()
    const errors = validateSubscribe({ email })
    if (errors.email) return setError(errors.email)
    setBusy(true)
    setError(undefined)
    const res = await postJson('/api/subscribe', { email })
    setBusy(false)
    if (!res.ok) return setError(res.fieldErrors?.email ?? res.error)
    setSubscribed(email.trim())
    setEmail('')
  }

  if (subscribed) {
    return (
      <FormMessage tone="success">
        Thanks. Studio notes will go to {subscribed}.{' '}
        <button type="button" className="link-underline min-h-10 font-medium underline-offset-2" onClick={() => setSubscribed(null)}>
          Use another address
        </button>
      </FormMessage>
    )
  }
  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-3 sm:flex-row sm:items-start">
      <Field label="Email for studio notes" error={error} className="flex-1">
        <Input type="email" autoComplete="email" placeholder="you@company.com" value={email} onChange={(e) => setEmail(e.target.value)} />
      </Field>
      <Button type="submit" loading={busy} iconRight={<ArrowRight className="size-4" aria-hidden />} className="sm:mt-[26px]">
        Subscribe
      </Button>
    </form>
  )
}
