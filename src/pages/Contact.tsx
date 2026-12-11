import { Mail, MapPin } from 'lucide-react'
import { useSearchParams } from 'react-router'

import { PageHeader, Tag } from '../components/Bits'
import { EnquiryForm } from '../components/EnquiryForm'
import { SITE } from '../data'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Contact() {
  useDocumentTitle('Contact')
  const [params] = useSearchParams()
  return (
    <>
      <PageHeader eyebrow="Contact" title="tell me about the project" intro="A few lines are enough. I read every message myself and reply within two working days." />
      <section className="container-page grid gap-14 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <EnquiryForm initialType={params.get('type') ?? undefined} />
        <aside className="space-y-8 text-sm md:border-l md:border-line md:pl-10" aria-label="Contact details">
          <Tag tone="teal">{SITE.availability}</Tag>
          <ul className="space-y-3">
            <li>
              <a href={`mailto:${SITE.email}`} className="link-underline inline-flex min-h-10 items-center gap-2.5">
                <Mail className="size-4 text-muted" aria-hidden />
                {SITE.email}
              </a>
            </li>
            <li className="flex gap-2.5">
              <MapPin className="mt-0.5 size-4 shrink-0 text-muted" aria-hidden />
              <address className="not-italic leading-relaxed">
                {SITE.address.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </address>
            </li>
          </ul>
          <p className="text-muted">{SITE.hours}</p>
          <div>
            <p className="font-medium">What happens next</p>
            <ol className="mt-3 list-decimal space-y-1.5 pl-4 text-muted">
              <li>I reply with a few questions.</li>
              <li>A short call to talk through the app.</li>
              <li>A written plan with scope, timeline and price.</li>
            </ol>
          </div>
        </aside>
      </section>
    </>
  )
}
