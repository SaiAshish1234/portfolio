const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function escapeHtml(v) {
  return String(v ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

async function sendEmail(env, payload) {
  if (!env.RESEND_API_KEY) return { ok: false, error: 'RESEND_API_KEY is not set.' };
  const from = env.RESEND_FROM || 'Portfolio <onboarding@resend.dev>';
  const to = env.CONTACT_EMAIL || 'saiashish236@gmail.com';
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: [to],
        subject: payload.subject,
        html: payload.html,
        reply_to: payload.replyTo,
      }),
    });
    if (!res.ok) {
      const json = await res.json().catch(() => ({}));
      return { ok: false, error: typeof json.message === 'string' ? json.message : `Email send failed (${res.status}).` };
    }
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Email send failed.' };
  }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed.' });
    return;
  }
  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { body = null; }
  }
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    res.status(400).json({ error: 'Send a JSON object.' });
    return;
  }
  const name = String(body.name ?? '').trim();
  const email = String(body.email ?? '').trim();
  const company = String(body.company ?? '').trim();
  const projectType = String(body.projectType ?? '').trim();
  const budget = String(body.budget ?? '').trim();
  const timeline = String(body.timeline ?? '').trim();
  const message = String(body.message ?? '').trim();

  const errors = {};
  if (name.length < 2) errors.name = 'Enter your name.';
  if (!EMAIL.test(email)) errors.email = 'Enter a valid email address.';
  if (!projectType) errors.projectType = 'Choose a project type.';
  if (!budget) errors.budget = 'Choose a budget range.';
  if (!timeline) errors.timeline = 'Choose a timeline.';
  if (message.length < 20) errors.message = 'Tell me a little more about the project (at least 20 characters).';
  if (Object.keys(errors).length) {
    res.status(422).json({ error: 'Please check the highlighted fields.', fieldErrors: errors });
    return;
  }

  const ref = `AI-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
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
  `;
  await sendEmail(process.env, { to: 'saiashish236@gmail.com', subject: `New enquiry ${ref} from ${name}`, html, replyTo: email });
  res.status(201).json({ ok: true, reference: ref });
}