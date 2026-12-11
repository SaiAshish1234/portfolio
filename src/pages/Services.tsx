import { ArrowRight, Check } from 'lucide-react'

import { PageHeader, SectionLabel, Tag } from '../components/Bits'
import { ButtonLink } from '../components/Button'
import { ProductRender } from '../components/ProductRender'
import { RevealItem } from '../components/Reveal'
import { ENGAGEMENTS, PROCESS, SERVICES, SITE } from '../data'
import { pad } from '../lib/format'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Services() {
  useDocumentTitle('Services')
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="from first commit to launch"
        intro={
          <>
            <p>One developer for the whole build, so nothing gets lost between the design and the code.</p>
            <Tag tone="teal" className="mt-4">
              {SITE.availability}
            </Tag>
          </>
        }
      />

      <section className="container-page" aria-label="What we do">
        <ul className="grid gap-px overflow-hidden rounded-[var(--radius-xl)] border border-line bg-line md:grid-cols-2">
          {SERVICES.map((s, i) => (
            <li key={s.title} className="bg-paper p-6 md:p-10">
              <span className="text-sm text-muted tabular-nums">{pad(i + 1)}</span>
              <h2 className="mt-10 text-3xl font-semibold tracking-[-0.04em]">{s.title}</h2>
              <p className="mt-2 max-w-md text-muted">{s.body}</p>
              <ul className="mt-6 space-y-1.5 text-sm">
                {s.items.map((it) => (
                  <li key={it} className="flex items-center gap-2">
                    <Check className="size-4 text-teal-deep" aria-hidden />
                    {it}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-page mt-24" aria-labelledby="process-title">
        <SectionLabel>Process</SectionLabel>
        <h2 id="process-title" className="font-display mt-4 text-5xl leading-[0.9] md:text-7xl">
          five stages
        </h2>
        <ol className="mt-10 grid gap-4 md:grid-cols-5">
          {PROCESS.map((p, i) => (
            <RevealItem key={p.title} delay={i * 0.06} className="h-full border-t border-ink pt-4">
                <span className="text-sm text-muted tabular-nums">{pad(i + 1)}</span>
                <p className="mt-6 text-xl font-semibold tracking-[-0.03em]">{p.title}</p>
                <p className="text-xs text-muted">{p.weeks}</p>
                <p className="mt-3 text-sm text-muted">{p.body}</p>
            </RevealItem>
          ))}
        </ol>
      </section>

      <section className="container-page mt-24" aria-labelledby="engage-title">
        <div className="grid gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <div>
            <SectionLabel>Ways to work together</SectionLabel>
            <h2 id="engage-title" className="font-display mt-4 text-5xl leading-[0.9]">
              engagements
            </h2>
            <div className="mt-8 hidden h-56 md:block">
              <ProductRender kind="dial" tone="ivory" angle={-6} />
            </div>
          </div>
          <ul className="grid gap-4 sm:grid-cols-3">
            {ENGAGEMENTS.map((e) => (
              <li key={e.title} className="flex flex-col rounded-[var(--radius-lg)] bg-surface p-6 shadow-[var(--shadow-card)]">
                <p className="text-lg font-semibold tracking-[-0.02em]">{e.title}</p>
                <p className="text-sm text-muted">{e.length}</p>
                <p className="font-display mt-8 text-4xl">{e.price}</p>
                <p className="mt-3 flex-1 text-sm text-muted">{e.body}</p>
                <ButtonLink to={`/contact?type=${encodeURIComponent(e.title === 'Sprint' ? 'Something else' : 'Web app')}`} variant="outline" size="sm" className="mt-6 self-start" iconRight={<ArrowRight className="size-4" aria-hidden />}>
                  Enquire
                </ButtonLink>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
