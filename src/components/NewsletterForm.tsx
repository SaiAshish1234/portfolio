import { ArrowRight } from 'lucide-react'
import { useState, type FormEvent } from 'react'

import { KEYS, useStored } from '../lib/storage'
import { sendEmail, EMAILJS_TEMPLATE_SUBSCRIBE } from '../lib/emailjs'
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
    try {
      await sendEmail(EMAILJS_TEMPLATE_SUBSCRIBE, {
        name: '',
        time: '',
        message: `New subscriber: ${email.trim()}`,
        email: email.trim(),
        subscriber_email: email.trim(),
      })
      setBusy(false)
      setSubscribed(email.trim())
      setEmail('')
    } catch {
      setBusy(false)
      setError('Could not subscribe. Please try again.')
    }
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
