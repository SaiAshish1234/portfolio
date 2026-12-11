import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'

import { Stat } from '../components/Bits'
import { ArrowLink, ButtonLink } from '../components/Button'
import { GradientHero } from '../components/GradientHero'
import { ProjectCard } from '../components/ProjectCard'
import { Reveal } from '../components/Reveal'
import { NewsletterForm } from '../components/NewsletterForm'
import { StackMarquee } from '../components/StackMarquee'
import { ABOUT, PHOTOS, PROJECTS, SERVICES, SITE, type Project } from '../data'
import { pad } from '../lib/format'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Home() {
  useDocumentTitle()
  const selected = ['url-shortener', 'credit-risk-predictor', 'bugsnap', 'ai-task-manager']
    .map((slug) => PROJECTS.find((p) => p.slug === slug))
    .filter((p): p is Project => Boolean(p))
  const LINKEDIN = SITE.socials.find((s) => s.label === 'LinkedIn') ?? SITE.socials[0]
  return (
    <>
      <GradientHero />

      <StackMarquee items={ABOUT.clients} className="border-y-0" />

      <section id="work" className="container-page scroll-mt-20 pt-24 md:pt-32" aria-labelledby="selected-title">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-t border-ink/15 pt-5">
          <h2 id="selected-title" className="font-display text-4xl md:text-5xl">
            selected work
          </h2>
          <ArrowLink to="/works">All {PROJECTS.length} projects</ArrowLink>
        </div>
        <div className="grid gap-x-8 gap-y-14 md:grid-cols-2">
          {selected.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 0.08}>
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-page pt-28 md:pt-40" aria-labelledby="about-title">
        <div className="grid gap-10 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] md:gap-16">
          <div className="overflow-hidden rounded-[var(--radius-xl)] bg-mist">
            <img
              src={PHOTOS.portrait.src}
              alt={PHOTOS.portrait.alt}
              loading="lazy"
              className="aspect-[4/5] h-full w-full object-cover"
            />
          </div>
          <div className="md:py-4">
            <p className="text-[13px] font-medium text-muted">About</p>
            <h2 id="about-title" className="font-display mt-5 text-4xl leading-[1.02] text-balance md:text-6xl">
              {ABOUT.headline}
            </h2>
            <p className="mt-7 max-w-xl text-[17px] leading-relaxed text-muted">{ABOUT.bio[1]}</p>
            <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-muted">{ABOUT.bio[2]}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-2">
              <ArrowLink to="/about">More about me</ArrowLink>
              <a
                href={LINKEDIN.href}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex min-h-10 items-center gap-1.5 text-sm font-medium"
              >
                <span className="link-underline">LinkedIn</span>
                <ArrowUpRight className="size-4 transition-transform duration-[var(--duration-base)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
              </a>
            </div>
          </div>
        </div>
        <div className="mt-16 grid grid-cols-2 gap-6 border-t border-ink/15 pt-8 md:grid-cols-4">
          {ABOUT.stats.map((s) => (
            <Stat key={s.label} {...s} />
          ))}
        </div>
      </section>

      <section className="container-page pt-28 md:pt-40" aria-labelledby="services-title">
        <div className="flex flex-wrap items-end justify-between gap-4 border-t border-ink/15 pt-5">
          <h2 id="services-title" className="font-display text-4xl md:text-5xl">
            what i do
          </h2>
          <p className="max-w-xs text-sm text-muted">Four things, done properly. Most projects use two of them.</p>
        </div>
        <ol className="mt-10">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title}>
              <li className="grid gap-3 border-b border-line py-6 md:grid-cols-[4rem_minmax(0,1fr)_minmax(0,1.2fr)] md:items-baseline md:gap-8">
                <span className="text-sm text-muted tabular-nums">{pad(i + 1)}</span>
                <h3 className="text-xl font-medium tracking-[-0.02em] md:text-2xl">{s.title}</h3>
                <div>
                  <p className="max-w-xl text-[15px] leading-relaxed text-muted">{s.body}</p>
                  <p className="mt-2 text-[13px] text-faint">{s.items.join(' · ')}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="container-page pt-28 md:pt-40" aria-label="How I work">
        <blockquote className="max-w-4xl">
          <p className="font-display text-3xl leading-[1.15] text-balance md:text-5xl">
            “I build the thing and the thing behind the thing: the screen people see, the API that feeds it, and the
            deploy that keeps it up.”
          </p>
          <footer className="mt-6 text-sm text-muted">Sai Ashish, on how I work</footer>
        </blockquote>
      </section>

      <section className="container-page pt-28 md:pt-40" aria-labelledby="contact-title">
        <div className="grid gap-10 border-t border-ink/15 pt-10 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:items-center md:gap-16">
          <div>
            <h2
              id="contact-title"
              className="font-display-bold text-[clamp(3rem,7.8vw,7.25rem)] leading-[0.86] text-balance"
            >
              have a project
              <br />
              in <span className="text-accent">mind?</span>
            </h2>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
              <ButtonLink to="/contact" size="lg" iconRight={<ArrowRight className="size-4" aria-hidden />}>
                Start a project
              </ButtonLink>
              <p className="text-sm text-muted">Taking on projects for next quarter</p>
            </div>
            <Link
              to="/journal"
              className="link-underline mt-4 inline-flex min-h-10 items-center gap-1.5 text-sm font-medium"
            >
              Read the journal
              <ArrowUpRight className="size-4" aria-hidden />
            </Link>
          </div>
          <div className="rounded-[var(--radius-xl)] bg-mist p-6 md:p-8">
            <p className="text-[13px] font-medium text-muted">Studio notes</p>
            <p className="font-display mt-3 text-2xl leading-[1.1] md:text-3xl">One short email a month.</p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
              What I built, what broke, and what I learned. No noise.
            </p>
            <div className="mt-6">
              <NewsletterForm />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
