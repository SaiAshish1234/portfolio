// EmailJS client-side email. The public key is meant to be public; the service
// and template ids are not secret either, so they live in code with an optional
// override through VITE_EMAILJS_* environment variables.
import emailjs from '@emailjs/browser'

export const EMAILJS_SERVICE_ID =
  import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_64skjhn'
export const EMAILJS_TEMPLATE_ENQUIRY =
  import.meta.env.VITE_EMAILJS_TEMPLATE_ENQUIRY || 'template_97zxk81'
export const EMAILJS_TEMPLATE_SUBSCRIBE =
  import.meta.env.VITE_EMAILJS_TEMPLATE_SUBSCRIBE || 'template_97zxk81'
export const EMAILJS_PUBLIC_KEY =
  import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'LjjHC4qq7Asryf-Jv'

/** Send one email through EmailJS. Resolves on success, throws on failure. */
export function sendEmail(
  templateId: string,
  params: Record<string, string>,
): Promise<unknown> {
  return emailjs.send(EMAILJS_SERVICE_ID, templateId, params, EMAILJS_PUBLIC_KEY)
}
