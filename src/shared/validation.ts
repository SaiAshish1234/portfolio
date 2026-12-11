// Validation shared by the forms (instant feedback) and the Worker (the
// authority). Each validator returns a map of field -> message; empty = valid.
import { BUDGETS, PROJECT_TYPES, TIMELINES } from '../data'

export type FieldErrors = Record<string, string>

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '')

export type EnquiryInput = {
  name: string
  email: string
  company: string
  projectType: string
  budget: string
  timeline: string
  message: string
}

export function validateEnquiry(input: Record<string, unknown>): FieldErrors {
  const errors: FieldErrors = {}
  const name = str(input.name)
  if (name.length < 2) errors.name = 'Enter your name.'
  else if (name.length > 120) errors.name = 'Keep your name under 120 characters.'
  if (!EMAIL.test(str(input.email))) errors.email = 'Enter a valid email address.'
  if (str(input.company).length > 120) errors.company = 'Keep the company name under 120 characters.'
  if (!(PROJECT_TYPES as readonly string[]).includes(str(input.projectType))) errors.projectType = 'Choose a project type.'
  if (!(BUDGETS as readonly string[]).includes(str(input.budget))) errors.budget = 'Choose a budget range.'
  if (!(TIMELINES as readonly string[]).includes(str(input.timeline))) errors.timeline = 'Choose a timeline.'
  const message = str(input.message)
  if (message.length < 20) errors.message = 'Tell me a little more about the project (at least 20 characters).'
  else if (message.length > 3000) errors.message = 'Keep your message under 3,000 characters.'
  return errors
}

export function validateSubscribe(input: Record<string, unknown>): FieldErrors {
  return EMAIL.test(str(input.email)) ? {} : { email: 'Enter a valid email address.' }
}
