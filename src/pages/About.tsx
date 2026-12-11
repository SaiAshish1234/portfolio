import { ArrowRight } from 'lucide-react'

import { PageHeader, SectionLabel, Stat } from '../components/Bits'
import { ButtonLink } from '../components/Button'
import { Reveal } from '../components/Reveal'
import { ABOUT, PHOTOS, SITE } from '../data'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function About() {
  useDocumentTitle('About')
  return (
    <>
      <PageHeader eyebrow={`About ${SITE.name}`} title={ABOUT.headline.toLowerCase()} />
      <section className="container-page grid gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
        <Reveal>
          <figure>
            <div className="aspect-[3/4] overflow-hidden rounded-[var(--radius-xl)] bg-mist">
              <img src={PHOTOS.portrait.src} alt={PHOTOS.portrait.alt} className="h-full w-full object-cover" />
            </div>
            <figcaption className="mt-3 text-sm text-muted">{SITE.designer}, developer</figcaption>
          </figure>
        </Reveal>
        <div className="space-y-6 md:pt-6">
          {ABOUT.bio.map((p, i) => (
            <p key={i} className={i === 0 ? 'text-2xl leading-snug tracking-[-0.015em]' : 'max-w-xl leading-relaxed text-muted'}>
              {p}
            </p>
          ))}
          <div className="grid grid-cols-2 gap-6 pt-8">
            {ABOUT.stats.map((s) => (
              <Stat key={s.label} {...s} />
            ))}
          </div>
        </div>
      </section>

      <section className="container-page mt-24 grid gap-12 md:grid-cols-2" aria-label="Experience and recognition">
        <div>
          <SectionLabel index="01">Experience</SectionLabel>
          <ol className="mt-6 border-t border-line">
            {ABOUT.timeline.map((t) => (
              <li key={t.years} className="grid grid-cols-[8.5rem_minmax(0,1fr)] gap-4 border-b border-line py-4 text-sm">
                <span className="text-muted tabular-nums">{t.years}</span>
                <span>
                  <span className="block font-medium">{t.title}</span>
                  <span className="text-muted">{t.place}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <SectionLabel index="02">Milestones</SectionLabel>
          <ul className="mt-6 border-t border-line">
            {ABOUT.recognition.map((r) => (
              <li key={r.title + r.year} className="grid grid-cols-[4rem_minmax(0,1fr)] gap-4 border-b border-line py-4 text-sm">
                <span className="text-muted tabular-nums">{r.year}</span>
                <span>
                  <span className="block font-medium">{r.title}</span>
                  <span className="text-muted">{r.detail}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-page mt-24" aria-labelledby="clients-title">
                  <SectionLabel index="03">
          <span id="clients-title">Stack</span>
        </SectionLabel>
        <ul className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-lg)] border border-line bg-line md:grid-cols-4">
          {ABOUT.clients.map((c) => (
            <li key={c} className="flex h-24 items-center justify-center bg-paper px-4 text-center text-lg font-semibold tracking-[-0.03em] text-ink/80">
              {c}
            </li>
          ))}
        </ul>
        <div className="mt-12 flex justify-center">
          <ButtonLink to="/contact" size="lg" iconRight={<ArrowRight className="size-4" aria-hidden />}>
            Work with me
          </ButtonLink>
        </div>
      </section>
    </>
  )
}
