import { ArrowRight, RotateCcw } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'

import { BUDGETS, PROJECT_TYPES, TIMELINES } from '../data'
import { KEYS, useStored } from '../lib/storage'
import { sendEmail, EMAILJS_TEMPLATE_ENQUIRY } from '../lib/emailjs'
import { validateEnquiry, type EnquiryInput, type FieldErrors } from '../shared/validation'
import { Button } from './Button'
import { Chip } from './Chip'
import { Field, FormMessage, Input, Select, Textarea } from './Field'

const EMPTY: EnquiryInput = { name: '', email: '', company: '', projectType: '', budget: '', timeline: '', message: '' }

/**
 * The new-project enquiry. The draft is saved in this browser as you type and
 * cleared when the Worker accepts it.
 */
export function EnquiryForm({ initialType }: { initialType?: string }) {
  const [draft, setDraft] = useStored<EnquiryInput>(KEYS.enquiryDraft, EMPTY)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<{ tone: 'error' | 'success'; text: string } | null>(null)
  const [busy, setBusy] = useState(false)
  const form = useRef<HTMLFormElement>(null)
  const v = { ...EMPTY, ...draft }

  useEffect(() => {
    if (initialType && (PROJECT_TYPES as readonly string[]).includes(initialType) && !v.projectType) setDraft((d) => ({ ...EMPTY, ...d, projectType: initialType }))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialType])

  const set = (k: keyof EnquiryInput) => (value: string) => {
    setDraft((d) => ({ ...EMPTY, ...d, [k]: value }))
    if (errors[k]) setErrors((e) => ({ ...e, [k]: '' }))
  }

  const focusFirstError = (errs: FieldErrors) => {
    const first = Object.keys(errs).find((k) => errs[k])
    if (!first) return
    requestAnimationFrame(() => form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus())
  }

  async function submit(e: FormEvent) {
    e.preventDefault()
    setStatus(null)
    const errs = validateEnquiry(v)
    setErrors(errs)
    if (Object.keys(errs).length) {
      focusFirstError(errs)
      return
    }
    setBusy(true)
    const ref = `AI-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
    try {
      await sendEmail(EMAILJS_TEMPLATE_ENQUIRY, {
        name: v.name,
        time: v.timeline,
        message: v.message,
        email: v.email,
        company: v.company,
        project_type: v.projectType,
        budget: v.budget,
        timeline: v.timeline,
      })
      setBusy(false)
      setStatus({ tone: 'success', text: `Thanks, ${v.name.split(' ')[0]}. Your reference is ${ref}. I reply within two working days.` })
      setDraft(EMPTY)
    } catch {
      setBusy(false)
      setStatus({ tone: 'error', text: 'Something went wrong sending your message. Please try again or email me directly.' })
    }
  }

  const hasDraft = Object.values(v).some(Boolean)

  if (status?.tone === 'success') {
    return (
      <div className="space-y-6">
        <FormMessage tone="success">{status.text}</FormMessage>
        <Button variant="outline" onClick={() => setStatus(null)}>
          Send another enquiry
        </Button>
      </div>
    )
  }

  return (
    <form ref={form} onSubmit={submit} noValidate className="space-y-6" aria-label="New project enquiry">
      {status && <FormMessage tone="error">{status.text}</FormMessage>}
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name" error={errors.name}>
          <Input name="name" autoComplete="name" value={v.name} onChange={(e) => set('name')(e.target.value)} />
        </Field>
        <Field label="Email" error={errors.email}>
          <Input name="email" type="email" autoComplete="email" value={v.email} onChange={(e) => set('email')(e.target.value)} />
        </Field>
        <Field label="Company" optional error={errors.company}>
          <Input name="company" autoComplete="organization" value={v.company} onChange={(e) => set('company')(e.target.value)} />
        </Field>
        <Field label="Project type" error={errors.projectType}>
          <Select name="projectType" value={v.projectType} onChange={(e) => set('projectType')(e.target.value)}>
            <option value="">Choose one</option>
            {PROJECT_TYPES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </Select>
        </Field>
      </div>
      <fieldset aria-describedby={errors.budget ? 'budget-error' : undefined}>
        <legend className="mb-2 text-sm font-medium">Budget</legend>
        <div className="flex flex-wrap gap-2">
          {BUDGETS.map((b) => (
            <Chip key={b} name="budget" selected={v.budget === b} onClick={() => set('budget')(b)}>
              {b}
            </Chip>
          ))}
        </div>
        {errors.budget && (
          <p id="budget-error" className="mt-2 text-xs font-medium text-danger">
            {errors.budget}
          </p>
        )}
      </fieldset>
      <Field label="Timeline" error={errors.timeline}>
        <Select name="timeline" value={v.timeline} onChange={(e) => set('timeline')(e.target.value)}>
          <option value="">Choose one</option>
          {TIMELINES.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </Select>
      </Field>
      <Field label="About the project" hint="What should the app do, who is it for, and when do you need it?" error={errors.message}>
        <Textarea name="message" value={v.message} onChange={(e) => set('message')(e.target.value)} />
      </Field>
      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" size="lg" loading={busy} iconRight={<ArrowRight className="size-4" aria-hidden />}>
          Send enquiry
        </Button>
        {hasDraft && (
          <Button
            variant="ghost"
            icon={<RotateCcw className="size-4" aria-hidden />}
            onClick={() => {
              setDraft(EMPTY)
              setErrors({})
            }}
          >
            Clear form
          </Button>
        )}
        <p className="text-xs text-muted">{hasDraft ? 'Your draft is saved in this browser.' : 'I reply within two working days.'}</p>
      </div>
    </form>
  )
}
