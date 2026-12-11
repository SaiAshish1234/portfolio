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
      body: JSON.stringify({ from, to: [to], subject: payload.subject, html: payload.html, reply_to: payload.replyTo }),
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
  const email = String(body.email ?? '').trim();
  if (!EMAIL.test(email)) {
    res.status(422).json({ error: 'Please check the highlighted fields.', fieldErrors: { email: 'Enter a valid email address.' } });
    return;
  }
  const html = `<p>New subscriber: ${escapeHtml(email)}</p>`;
  await sendEmail(process.env, { to: 'saiashish236@gmail.com', subject: `New subscriber: ${email}`, html, replyTo: email });
  res.status(201).json({ ok: true });
}