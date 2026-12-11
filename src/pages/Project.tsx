import { ArrowLeft, ArrowRight, Award, Expand } from 'lucide-react'
import { useState } from 'react'
import { Link, useParams } from 'react-router'

import { AppreciateButton } from '../components/Appreciate'
import { SectionLabel, SpecList, Stat, Tag } from '../components/Bits'
import { ArrowLink, ButtonLink } from '../components/Button'
import { Lightbox } from '../components/Overlay'
import { ProductRender } from '../components/ProductRender'
import { Reveal } from '../components/Reveal'
import { StatusBadge } from '../components/StatusBadge'
import { PROJECTS, TONES } from '../data'
import { pad } from '../lib/format'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { NotFound } from './NotFound'

export function ProjectPage() {
  const { slug } = useParams()
  const index = PROJECTS.findIndex((p) => p.slug === slug)
  const project = PROJECTS[index]
  const [viewer, setViewer] = useState<number | null>(null)
  useDocumentTitle(project?.title ?? 'Project not found')
  if (!project) return <NotFound what="project" />
  const next = PROJECTS[(index + 1) % PROJECTS.length]
  const tone = TONES[project.tone]

  return (
    <article>
      <header className="container-page pt-24 md:pt-28">
        <Link to="/works" className="link-underline inline-flex min-h-10 items-center gap-1.5 text-sm text-muted hover:text-ink">
          <ArrowLeft className="size-4" aria-hidden /> All works
        </Link>
        <div className="relative mt-4 aspect-[4/3] overflow-hidden rounded-[var(--radius-xl)] md:aspect-[16/8]" style={{ background: tone.well }}>
          <div className="absolute inset-[6%] animate-float">
            <ProductRender kind={project.kind} tone={project.tone} angle={project.views[0].angle} mark={project.mark} photo={project.heroPhoto ?? project.views[0].photo} focus label={project.views[0].caption} />
          </div>
          <span className="absolute top-5 left-5 text-sm text-muted tabular-nums">
            {pad(index + 1)} / {pad(PROJECTS.length)}
          </span>
        </div>
        <div className="mt-10 grid gap-8 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] md:items-end">
          <div>
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <Tag>{project.category}</Tag>
              <StatusBadge status={project.status} />
              {project.award && (
                <Tag tone="teal">
                  <Award className="size-3.5" aria-hidden />
                  {project.award}
                </Tag>
              )}
            </div>
            <h1 className="font-display text-hero">{project.title.toLowerCase()}</h1>
          </div>
          <div className="space-y-5">
            <p className="text-xl leading-snug tracking-[-0.01em]">{project.tagline}</p>
            {project.links && project.links.length > 0 && (
              <ul className="flex flex-wrap gap-x-6 gap-y-2">
                {project.links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} target="_blank" rel="noreferrer" className="link-underline inline-flex min-h-10 items-center gap-1.5 text-sm font-medium">
                      {l.label}
                      <ArrowRight className="size-4 -rotate-45" aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            )}
            <AppreciateButton slug={project.slug} title={project.title} />
          </div>
        </div>
      </header>

      <section className="container-page mt-20 grid gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]" aria-label="Overview">
        <SpecList
          items={[
            { label: 'Made for', value: project.client },
            { label: 'Year', value: project.year },
            { label: 'Duration', value: project.duration },
            { label: 'My role', value: project.role.join(', ') },
            { label: 'Stack', value: project.materials.join(', ') },
          ]}
        />
        <div className="space-y-10">
          <p className="text-2xl leading-snug tracking-[-0.015em]">{project.summary}</p>
          {(
            [
              ['The brief', project.challenge],
              ['Our approach', project.approach],
              ['The result', project.outcome],
            ] as const
          ).map(([title, body], i) => (
            <Reveal key={title}>
              <SectionLabel index={pad(i + 1)}>{title}</SectionLabel>
              <p className="mt-3 max-w-2xl leading-relaxed text-muted">{body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-page mt-20" aria-labelledby="gallery-title">
        <h2 id="gallery-title" className="sr-only">
          Gallery
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          {project.views.map((v, i) => (
            <Reveal key={v.caption} className={i === 0 && project.views.length % 2 === 1 ? 'md:col-span-2' : undefined}>
              <figure>
                <button
                  type="button"
                  onClick={() => setViewer(i)}
                  className="group relative block aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-lg)] md:aspect-auto md:h-[min(56vw,560px)]"
                  style={{ background: TONES[v.tone].well }}
                >
                  <span className="sr-only">{`Open image: ${v.caption}`}</span>
                  <div className="absolute inset-[10%] transition-transform duration-[var(--duration-slow)] ease-[var(--ease-out-soft)] group-hover:scale-[1.03]">
                    <ProductRender kind={v.kind} tone={v.tone} angle={v.angle} mark={project.mark} photo={v.photo} />
                  </div>
                  <span className="round absolute right-4 bottom-4 inline-flex size-10 items-center justify-center rounded-full bg-surface/90 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                    <Expand className="size-4" aria-hidden />
                  </span>
                </button>
                <figcaption className="mt-3 text-sm text-muted">{v.caption}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-page mt-20" aria-labelledby="process-title">
        <SectionLabel>Process</SectionLabel>
        <h2 id="process-title" className="sr-only">
          Process
        </h2>
        <ol className="mt-6 grid gap-6 md:grid-cols-3">
          {project.process.map((s, i) => (
            <li key={s.title} className="rounded-[var(--radius-lg)] bg-surface p-6 shadow-[var(--shadow-card)]">
              <span className="text-sm text-muted tabular-nums">{pad(i + 1)}</span>
              <p className="mt-6 text-lg font-semibold tracking-[-0.02em]">{s.title}</p>
              <p className="mt-1 text-sm text-muted">{s.body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-16 grid gap-6 sm:grid-cols-3">
          {project.stats.map((s) => (
            <Stat key={s.label} {...s} />
          ))}
        </div>
      </section>

      <nav aria-label="Next project" className="container-page mt-24">
        <Link to={`/works/${next.slug}`} className="group grid items-center gap-6 rounded-[var(--radius-xl)] p-6 transition-colors md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:p-10" style={{ background: TONES[next.tone].well }}>
          <div>
            <p className="text-sm text-muted">Next project</p>
            <p className="font-display mt-2 text-6xl leading-none md:text-8xl">{next.title.toLowerCase()}</p>
            <p className="mt-3 inline-flex items-center gap-2 text-sm font-medium">
              {next.client} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </p>
          </div>
          <div className="h-48 md:h-64">
            <ProductRender kind={next.kind} tone={next.tone} angle={next.views[0].angle} mark={next.mark} photo={next.views[0].photo} />
          </div>
        </Link>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <ArrowLink to="/works">Back to all works</ArrowLink>
          <ButtonLink to={`/contact?type=${encodeURIComponent('Web app')}`}>Start a similar project</ButtonLink>
        </div>
      </nav>

      <Lightbox open={viewer != null} index={viewer ?? 0} count={project.views.length} onIndex={setViewer} onClose={() => setViewer(null)} caption={project.views[viewer ?? 0].caption}>
        {viewer != null && <ProductRender kind={project.views[viewer].kind} tone={project.views[viewer].tone} angle={project.views[viewer].angle} mark={project.mark} photo={project.views[viewer].photo} label={project.views[viewer].caption} />}
      </Lightbox>
    </article>
  )
}
