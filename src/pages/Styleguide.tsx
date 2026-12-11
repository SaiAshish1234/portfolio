import { ArrowRight, Heart, Mail, Search } from 'lucide-react'
import { motion } from 'motion/react'
import { useState, type ReactNode } from 'react'

import { AppreciateButton } from '../components/Appreciate'
import { EmptyState, PageHeader, SectionLabel, Skeleton, SpecList, Stat, Tag, type TagTone } from '../components/Bits'
import { ArrowLink, Button, ButtonLink, IconButton, type ButtonSize, type ButtonVariant, type Force } from '../components/Button'
import { Chip } from '../components/Chip'
import { Dots } from '../components/Dots'
import { Field, FormMessage, Input, Select, Textarea } from '../components/Field'
import { Monogram } from '../components/Logo'
import { Lightbox } from '../components/Overlay'
import { ProductRender } from '../components/ProductRender'
import { ProjectCard, ProjectRow } from '../components/ProjectCard'
import { Segmented } from '../components/Segmented'
import { useToast } from '../components/Toast'
import { PROJECTS, TONES, type RenderKind, type ToneKey } from '../data'
import { cx } from '../lib/cx'
import { useDocumentTitle } from '../lib/useDocumentTitle'

// Mirrors @theme in src/styles.css.
const COLORS = [
  { name: 'Paper', token: '--color-paper', hex: '#f5f5f3', use: 'Page background' },
  { name: 'Surface', token: '--color-surface', hex: '#ffffff', use: 'Cards, inputs' },
  { name: 'Mist', token: '--color-mist', hex: '#ebebe8', use: 'Image wells, neutral tags, hover fill' },
  { name: 'Line', token: '--color-line', hex: '#e1e1dd', use: 'Hairlines' },
  { name: 'Line strong', token: '--color-line-strong', hex: '#c6c6c0', use: 'Control borders' },
  { name: 'Ink', token: '--color-ink', hex: '#17181b', use: 'Text, the name, solid buttons' },
  { name: 'Ink 2', token: '--color-ink-2', hex: '#2c2d31', use: 'Solid button hover' },
  { name: 'Muted', token: '--color-muted', hex: '#5d5e63', use: 'Secondary text (AA on paper)' },
  { name: 'Faint', token: '--color-faint', hex: '#9a9a9f', use: 'Placeholders, idle dots; never body text' },
  { name: 'Teal', token: '--color-teal', hex: '#8db3bc', use: 'Brand fill, renders; never text' },
  { name: 'Teal deep', token: '--color-teal-deep', hex: '#3a6570', use: 'Focus ring, accent text' },
  { name: 'Teal soft', token: '--color-teal-soft', hex: '#e3edef', use: 'Accent tag, selection' },
  { name: 'Success', token: '--color-success', hex: '#2d6a4f', use: 'Confirmations' },
  { name: 'Danger', token: '--color-danger', hex: '#b0392c', use: 'Errors' },
  { name: 'Scrim', token: '--color-scrim', hex: '#0e0f11', use: 'Behind the menu drawer' },
]

const TYPE = [
  { name: 'Hero', cls: 'font-display text-hero', spec: 'Inter Tight 600, clamp(68px, 9.6vw, 172px), 0.8, -0.065em', sample: 'sai' },
  { name: 'Display', cls: 'font-display text-display', spec: 'Inter Tight 600, clamp(48px, 4.6vw, 96px), 0.92', sample: 'recent work' },
  { name: 'Title', cls: 'text-3xl font-semibold tracking-[-0.04em]', spec: '30px 600, -0.04em', sample: 'Frontend development' },
  { name: 'Lead', cls: 'text-2xl leading-snug tracking-[-0.015em]', spec: '24px 400, 1.375', sample: 'An error message, explained in plain English.' },
  { name: 'Body', cls: 'text-base', spec: '16px 400, 1.55', sample: 'I stay from the first commit to the live URL, so the app you approve is the app that runs.' },
  { name: 'Intro', cls: 'text-[15px] leading-[1.3] font-medium tracking-[-0.01em]', spec: '15px 500, 1.3', sample: 'Full-stack developer in India.' },
  { name: 'Small', cls: 'text-sm text-muted', spec: '14px 400 muted', sample: 'Personal project, AI tools' },
  { name: 'Nav', cls: 'text-[13px] text-muted', spec: '13px 400 muted', sample: 'Home  Works  About  Contact' },
]

const SPACING = [4, 8, 12, 16, 24, 32, 48, 64, 96, 128]
const RADII = [
  { name: 'xs', v: '4px' },
  { name: 'sm', v: '8px' },
  { name: 'md', v: '12px' },
  { name: 'lg', v: '20px' },
  { name: 'xl', v: '28px' },
  { name: 'full', v: '9999px' },
]
const SHADOWS = [
  { name: 'card', v: 'var(--shadow-card)' },
  { name: 'float', v: 'var(--shadow-float)' },
  { name: 'focus', v: 'var(--shadow-focus)' },
]
const MOTION = [
  { name: 'fast', token: '--duration-fast', v: '160ms', use: 'Hover, press' },
  { name: 'base', token: '--duration-base', v: '280ms', use: 'Underlines, dots' },
  { name: 'slow', token: '--duration-slow', v: '700ms', use: 'Reveals, card zoom' },
  { name: 'slide', token: '--duration-slide', v: '1100ms', use: 'Hero slide change' },
  { name: 'float', token: '--duration-float', v: '7s', use: 'Idle float of renders' },
]
const STATES: (Force | undefined | 'disabled')[] = [undefined, 'hover', 'focus', 'pressed', 'disabled']
const stateName = (s: Force | undefined | 'disabled') => s ?? 'default'

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const contrast = (a: string, b: string) => {
  const [x, y] = [luminance(a), luminance(b)].sort((m, n) => n - m)
  return (x + 0.05) / (y + 0.05)
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-t`} className="scroll-mt-24 border-t border-line py-14">
      <h2 id={`${id}-t`} className="font-display mb-8 text-4xl">
        {title}
      </h2>
      {children}
    </section>
  )
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid items-center gap-3 py-3 md:grid-cols-[9rem_minmax(0,1fr)]">
      <p className="text-xs text-muted">{label}</p>
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </div>
  )
}

export function Styleguide() {
  useDocumentTitle('Style guide')
  const toast = useToast()
  const [replay, setReplay] = useState(0)
  const [seg, setSeg] = useState<'grid' | 'list'>('grid')
  const [dot, setDot] = useState(0)
  const [lightbox, setLightbox] = useState<number | null>(null)
  const views = PROJECTS[0].views
  const variants: ButtonVariant[] = ['solid', 'outline', 'ghost']
  const sizes: ButtonSize[] = ['sm', 'md', 'lg']

  return (
    <>
      <PageHeader eyebrow="Design system" title="style guide" intro="Tokens and components, drawn by the same code the site uses. Hover, focus and pressed states are pinned so you can compare them." />
      <div className="container-page">
        <nav aria-label="Style guide sections" className="mb-4 flex flex-wrap gap-2">
          {['colour', 'type', 'space', 'motion', 'buttons', 'forms', 'controls', 'content', 'renders', 'overlays'].map((s) => (
            <a key={s} href={`#${s}`} className="inline-flex h-10 items-center rounded-full border border-line-strong px-4 text-[13px] font-medium hover:border-ink">
              {s[0].toUpperCase() + s.slice(1)}
            </a>
          ))}
        </nav>

        <Section id="colour" title="colour">
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {COLORS.map((c) => {
              const onPaper = contrast(c.hex, '#f5f5f3')
              return (
                <li key={c.token} className="overflow-hidden rounded-[var(--radius-md)] border border-line bg-surface">
                  <div className="h-20" style={{ background: `var(${c.token})` }} />
                  <div className="p-3 text-xs">
                    <p className="text-sm font-semibold">{c.name}</p>
                    <p className="font-mono text-muted">{c.hex}</p>
                    <p className="mt-1 text-muted">{c.use}</p>
                    <p className="mt-1 text-muted tabular-nums">{onPaper.toFixed(1)}:1 on paper</p>
                  </div>
                </li>
              )
            })}
          </ul>
          <h3 className="mt-10 mb-4 text-lg font-semibold">Render palettes</h3>
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {(Object.keys(TONES) as ToneKey[]).map((k) => (
              <li key={k} className="rounded-[var(--radius-md)] border border-line bg-surface p-3 text-xs">
                <div className="flex h-10 overflow-hidden rounded-[var(--radius-sm)]">
                  {(['light', 'base', 'shade', 'deep', 'well'] as const).map((s) => (
                    <span key={s} className="flex-1" style={{ background: TONES[k][s] }} title={`${s} ${TONES[k][s]}`} />
                  ))}
                </div>
                <p className="mt-2 text-sm font-semibold">{TONES[k].name}</p>
                <p className="font-mono text-muted">{TONES[k].base}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="type" title="type">
          <p className="mb-6 text-sm text-muted">One family, Inter Tight, from Google Fonts. Display sizes are lowercase with very tight tracking.</p>
          <div className="divide-y divide-line">
            {TYPE.map((t) => (
              <div key={t.name} className="grid gap-2 py-5 md:grid-cols-[12rem_minmax(0,1fr)] md:items-baseline">
                <div>
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-xs text-muted">{t.spec}</p>
                </div>
                <p className={cx(t.cls, 'min-w-0 truncate')}>{t.sample}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="space" title="space, radii, shadows">
          <h3 className="mb-4 text-lg font-semibold">Spacing (px)</h3>
          <ul className="flex flex-wrap items-end gap-4">
            {SPACING.map((s) => (
              <li key={s} className="flex flex-col items-center gap-2 text-xs text-muted">
                <span className="block bg-teal" style={{ width: s, height: s }} />
                {s}
              </li>
            ))}
          </ul>
          <h3 className="mt-10 mb-4 text-lg font-semibold">Radii (squircle corners)</h3>
          <ul className="flex flex-wrap gap-4">
            {RADII.map((r) => (
              <li key={r.name} className="flex flex-col items-center gap-2 text-xs text-muted">
                <span className={cx('block size-20 border border-line-strong bg-surface', r.name === 'full' && 'round')} style={{ borderRadius: r.v }} />
                {r.name} {r.v}
              </li>
            ))}
          </ul>
          <h3 className="mt-10 mb-4 text-lg font-semibold">Shadows</h3>
          <ul className="flex flex-wrap gap-6">
            {SHADOWS.map((s) => (
              <li key={s.name} className="flex flex-col items-center gap-3 text-xs text-muted">
                <span className="block h-20 w-32 rounded-[var(--radius-md)] bg-surface" style={{ boxShadow: s.v }} />
                {s.name}
              </li>
            ))}
          </ul>
        </Section>

        <Section id="motion" title="motion">
          <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <ul className="divide-y divide-line border-y border-line text-sm">
              {MOTION.map((m) => (
                <li key={m.token} className="grid grid-cols-[5rem_5rem_minmax(0,1fr)] gap-3 py-2.5">
                  <span className="font-medium">{m.name}</span>
                  <span className="font-mono text-muted">{m.v}</span>
                  <span className="text-muted">{m.use}</span>
                </li>
              ))}
              <li className="py-2.5 text-muted">Easing: out-soft cubic-bezier(0.22, 1, 0.36, 1). Reduced motion turns off the float, slides and reveals.</li>
            </ul>
            <div>
              <div className="flex h-48 items-center justify-center gap-6 overflow-hidden rounded-[var(--radius-lg)] bg-mist" key={replay}>
                <motion.p className="font-display text-6xl" initial={{ opacity: 0, y: '40%' }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
                  sai
                </motion.p>
                <motion.div className="h-28 w-40" initial={{ opacity: 0, x: '20%', rotate: 4 }} animate={{ opacity: 1, x: 0, rotate: 0 }} transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}>
                  <div className="h-full w-full animate-float">
                    <ProductRender kind="puck" tone="teal" angle={-14} />
                  </div>
                </motion.div>
              </div>
              <Button variant="outline" size="sm" className="mt-4" onClick={() => setReplay((r) => r + 1)}>
                Replay motion
              </Button>
            </div>
          </div>
        </Section>

        <Section id="buttons" title="buttons and links">
          {variants.map((v) => (
            <Row key={v} label={v}>
              {STATES.map((s) => (
                <Button key={stateName(s)} variant={v} force={s === 'disabled' ? undefined : s} disabled={s === 'disabled'}>
                  {stateName(s)}
                </Button>
              ))}
              <Button variant={v} loading>
                Loading
              </Button>
            </Row>
          ))}
          <Row label="light, on ink">
            <div className="flex gap-3 rounded-[var(--radius-md)] bg-ink p-3">
              <Button variant="light">Default</Button>
              <Button variant="light" force="hover">
                Hover
              </Button>
            </div>
          </Row>
          <Row label="sizes">
            {sizes.map((s) => (
              <Button key={s} size={s} iconRight={<ArrowRight className="size-4" aria-hidden />}>
                Size {s}
              </Button>
            ))}
            <ButtonLink to="/contact" variant="outline">
              Button as link
            </ButtonLink>
          </Row>
          <Row label="icon button">
            {(['outline', 'ghost', 'solid'] as const).map((t) =>
              STATES.slice(0, 4).map((s) => (
                <IconButton key={t + stateName(s)} tone={t} force={s as Force | undefined} aria-label={`${t} ${stateName(s)}`}>
                  <Mail className="size-4" aria-hidden />
                </IconButton>
              )),
            )}
            <IconButton aria-label="Disabled" disabled>
              <Mail className="size-4" aria-hidden />
            </IconButton>
          </Row>
          <Row label="arrow link">
            <ArrowLink to="/works">Default</ArrowLink>
            <ArrowLink to="/works" force="hover">
              Hover
            </ArrowLink>
            <ArrowLink to="/works" force="focus">
              Focus
            </ArrowLink>
          </Row>
          <Row label="appreciate">
            <AppreciateButton slug="styleguide-demo" title="Demo" />
            <AppreciateButton slug="styleguide-demo-2" title="Demo" force="hover" />
            <AppreciateButton slug="styleguide-demo" title="Demo" variant="icon" />
          </Row>
        </Section>

        <Section id="forms" title="forms">
          <div className="grid gap-6 md:grid-cols-3">
            <Field label="Default">
              <Input placeholder="you@company.com" />
            </Field>
            <Field label="Hover">
              <Input force="hover" placeholder="you@company.com" />
            </Field>
            <Field label="Focus">
              <Input force="focus" defaultValue="sai@" />
            </Field>
            <Field label="With hint" hint="We reply within two working days.">
              <Input defaultValue="BugSnap" />
            </Field>
            <Field label="Error" error="Enter a valid email address.">
              <Input defaultValue="sai@studio" />
            </Field>
            <Field label="Disabled">
              <Input disabled defaultValue="Not editable" />
            </Field>
            <Field label="Select" optional>
              <Select defaultValue="">
                <option value="">Choose one</option>
                <option>Web app</option>
              </Select>
            </Field>
            <Field label="Textarea" className="md:col-span-2">
              <Textarea placeholder="What should the app do, who is it for?" />
            </Field>
          </div>
          <div className="mt-6 grid gap-3 md:grid-cols-2">
            <FormMessage tone="error">We could not reach the server. Check your connection and try again.</FormMessage>
            <FormMessage tone="success">Thanks, Sai. Your reference is AI-7Q2KXD.</FormMessage>
          </div>
        </Section>

        <Section id="controls" title="controls">
          <Row label="chip">
            <Chip>Default</Chip>
            <Chip force="hover">Hover</Chip>
            <Chip data-force="focus">Focus</Chip>
            <Chip force="pressed">Pressed</Chip>
            <Chip selected count={4}>
              Selected
            </Chip>
            <Chip disabled>Disabled</Chip>
          </Row>
          <Row label="segmented">
            <Segmented label="Demo layout" value={seg} onChange={setSeg} options={[{ value: 'grid', label: 'Grid' }, { value: 'list', label: 'List' }]} />
          </Row>
          <Row label="dots">
            <Dots count={4} index={dot} onSelect={setDot} />
            <Dots count={4} index={1} onSelect={() => {}} force="hover" />
          </Row>
          <Row label="tag">
            {(['neutral', 'teal', 'ink', 'success'] as TagTone[]).map((t) => (
              <Tag key={t} tone={t}>
                {t[0].toUpperCase() + t.slice(1)}
              </Tag>
            ))}
          </Row>
          <Row label="toast">
            <Button variant="outline" size="sm" onClick={() => toast('Saved to appreciated')}>
              Show a toast
            </Button>
          </Row>
          <Row label="monogram">
            <Monogram className="text-[40px]" />
          </Row>
        </Section>

        <Section id="content" title="content">
          <div className="grid gap-6 md:grid-cols-3">
            <ProjectCard project={PROJECTS[0]} index={0} />
            <ProjectCard project={PROJECTS[1]} index={1} force="hover" />
            <ProjectCard project={PROJECTS[2]} index={2} force="focus" />
          </div>
          <ul className="mt-10">
            <ProjectRow project={PROJECTS[3]} index={3} />
          </ul>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <Stat value="5" label="Projects shipped" />
            <SpecList
              items={[
                { label: 'Made for', value: 'Personal project' },
                { label: 'Year', value: 2026 },
              ]}
            />
            <div className="space-y-3">
              <SectionLabel index="01">Section label</SectionLabel>
              <Skeleton className="h-6 w-3/4" />
              <Skeleton className="h-24" />
              <p className="text-xs text-muted">Loading skeleton</p>
            </div>
          </div>
          <div className="mt-10">
            <EmptyState icon={<Heart className="size-5" aria-hidden />} title="Nothing appreciated yet" body="Tap the heart on any project to keep it here." action={<Button variant="outline">Show all projects</Button>} />
          </div>
          <div className="mt-6">
            <EmptyState icon={<Search className="size-5" aria-hidden />} title="No notes match" body="Nothing in the journal matches that search." />
          </div>
        </Section>

        <Section id="renders" title="renders">
          <p className="mb-6 text-sm text-muted">Abstract shapes in SVG. Every kind in every palette; give a project a photo to replace them.</p>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {(['puck', 'speaker', 'lamp', 'dial'] as RenderKind[]).map((k, i) => (
              <div key={k} className="aspect-[5/4] rounded-[var(--radius-lg)] p-4" style={{ background: TONES[(Object.keys(TONES) as ToneKey[])[i]].well }}>
                <ProductRender kind={k} tone={(Object.keys(TONES) as ToneKey[])[i]} mark={k} label={`${k} render`} />
              </div>
            ))}
          </div>
          <div className="mt-4 aspect-[16/7] rounded-[var(--radius-lg)] bg-paper">
            <ProductRender kind="puck" tone="teal" angle={-14} mark="bugsnap" focus label="Shape with depth of field" />
          </div>
        </Section>

        <Section id="overlays" title="overlays">
          <Row label="lightbox">
            <Button variant="outline" onClick={() => setLightbox(0)}>
              Open lightbox
            </Button>
          </Row>
          <p className="text-sm text-muted">The mobile menu drawer opens from the menu button below 768px. Both trap focus, close on Esc and return focus.</p>
        </Section>
      </div>
      <Lightbox open={lightbox != null} index={lightbox ?? 0} count={views.length} onIndex={setLightbox} onClose={() => setLightbox(null)} caption={views[lightbox ?? 0].caption}>
        {lightbox != null && <ProductRender kind={views[lightbox].kind} tone={views[lightbox].tone} angle={views[lightbox].angle} label={views[lightbox].caption} />}
      </Lightbox>
    </>
  )
}
