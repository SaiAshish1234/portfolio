import { Hono } from 'hono'

import { validateEnquiry, validateSubscribe, type FieldErrors } from '../shared/validation'
import { SITE } from '../data'

// The Worker in front of the static site. The form routes validate input and
// send a notification email through Resend when RESEND_API_KEY is set.
// Connect the routes to email, a CRM or a D1 table to keep the enquiries.
type Env = {
  ASSETS: Fetcher
  RESEND_API_KEY?: string
  RESEND_FROM?: string
  CONTACT_EMAIL?: string
}

const app = new Hono<{ Bindings: Env }>()

const reference = (prefix: string) => `${prefix}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`

async function readBody(req: Request): Promise<Record<string, unknown> | null> {
  try {
    const body = await req.json()
    return body && typeof body === 'object' && !Array.isArray(body) ? (body as Record<string, unknown>) : null
  } catch {
    return null
  }
}

const invalid = (fieldErrors: FieldErrors) =>
  Response.json({ error: 'Please check the highlighted fields.', fieldErrors }, { status: 422 })
const badJson = () => Response.json({ error: 'Send a JSON object.' }, { status: 400 })

async function sendEmail(env: Env, payload: { to: string; subject: string; html: string; replyTo?: string }): Promise<{ ok: boolean; error?: string }> {
  if (!env.RESEND_API_KEY) return { ok: false, error: 'RESEND_API_KEY is not set.' }
  const from = env.RESEND_FROM || 'Portfolio <onboarding@resend.dev>'
  const to = env.CONTACT_EMAIL || payload.to
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [to],
        subject: payload.subject,
        html: payload.html,
        reply_to: payload.replyTo,
      }),
    })
    if (!res.ok) {
      const json = (await res.json().catch(() => ({}))) as Record<string, unknown>
      return { ok: false, error: typeof json.message === 'string' ? json.message : `Email send failed (${res.status}).` }
    }
    return { ok: true }
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Email send failed.' }
  }
}

function escapeHtml(value: unknown): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

app.get('/api/health', (c) => c.json({ ok: true }))

app.post('/api/enquiries', async (c) => {
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  const errors = validateEnquiry(body)
  if (Object.keys(errors).length) return invalid(errors)

  const ref = reference('AI')
  const email = String(body.email ?? '').trim()
  const name = String(body.name ?? '').trim()
  const company = String(body.company ?? '').trim()
  const projectType = String(body.projectType ?? '').trim()
  const budget = String(body.budget ?? '').trim()
  const timeline = String(body.timeline ?? '').trim()
  const message = String(body.message ?? '').trim()

  const html = `
    <h2>New enquiry (${ref})</h2>
    <p><strong>Name:</strong> ${escapeHtml(name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(email)}</p>
    <p><strong>Company:</strong> ${escapeHtml(company || '-')}</p>
    <p><strong>Project type:</strong> ${escapeHtml(projectType)}</p>
    <p><strong>Budget:</strong> ${escapeHtml(budget)}</p>
    <p><strong>Timeline:</strong> ${escapeHtml(timeline)}</p>
    <p><strong>Message:</strong></p>
    <p>${escapeHtml(message).replace(/\n/g, '<br/>')}</p>
  `

  // Send best-effort: a missing key or a failed send does not block the reply.
  await sendEmail(c.env, {
    to: SITE.email,
    subject: `New enquiry ${ref} from ${name}`,
    html,
    replyTo: email,
  })

  return c.json({ ok: true, reference: ref }, 201)
})

app.post('/api/subscribe', async (c) => {
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  const errors = validateSubscribe(body)
  if (Object.keys(errors).length) return invalid(errors)

  const email = String(body.email ?? '').trim()
  const html = `<p>New subscriber: ${escapeHtml(email)}</p>`
  await sendEmail(c.env, {
    to: SITE.email,
    subject: `New subscriber: ${email}`,
    html,
    replyTo: email,
  })

  return c.json({ ok: true }, 201)
})

app.all('/api/*', (c) => c.json({ error: 'Not found' }, 404))

app.all('*', (c) => c.env.ASSETS.fetch(c.req.raw))

export default app
