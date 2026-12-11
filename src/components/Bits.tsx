import type { ReactNode } from 'react'

import { cx } from '../lib/cx'

/** Page title block used at the top of every inner page. */
export function PageHeader({ eyebrow, title, intro, children, className }: { eyebrow?: string; title: ReactNode; intro?: ReactNode; children?: ReactNode; className?: string }) {
  return (
    <header className={cx('container-page pt-28 pb-10 md:pt-36 md:pb-14', className)}>
      {eyebrow && <p className="mb-5 text-sm font-medium text-muted">{eyebrow}</p>}
      <div className="grid gap-8 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] md:items-end">
        <h1 className="font-display text-display text-balance">{title}</h1>
        {intro && <div className="max-w-md text-[17px] leading-snug text-muted md:pb-2">{intro}</div>}
      </div>
      {children}
    </header>
  )
}

/** A small label above a section. */
export function SectionLabel({ index, children, className }: { index?: string; children: ReactNode; className?: string }) {
  return (
    <p className={cx('flex items-baseline gap-3 text-sm font-medium text-muted', className)}>
      {index && <span className="tabular-nums">{index}</span>}
      <span className="text-ink">{children}</span>
    </p>
  )
}

export function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="border-t border-ink pt-4">
      <p className="font-display text-5xl leading-none md:text-6xl">{value}</p>
      <p className="mt-2 text-sm text-muted">{label}</p>
    </div>
  )
}

export type TagTone = 'neutral' | 'teal' | 'ink' | 'success'
export function Tag({ tone = 'neutral', children, className }: { tone?: TagTone; children: ReactNode; className?: string }) {
  return (
    <span
      className={cx(
        'inline-flex h-7 items-center gap-1.5 rounded-full px-3 text-xs font-medium',
        tone === 'neutral' && 'bg-mist text-ink',
        tone === 'teal' && 'bg-teal-soft text-teal-deep',
        tone === 'ink' && 'bg-ink text-paper',
        tone === 'success' && 'bg-success/10 text-success',
        className,
      )}
    >
      {children}
    </span>
  )
}

/** Definition list of facts (client, year, role...). */
export function SpecList({ items, className }: { items: { label: string; value: ReactNode }[]; className?: string }) {
  return (
    <dl className={cx('divide-y divide-line border-y border-line', className)}>
      {items.map((i) => (
        <div key={i.label} className="grid grid-cols-[7rem_minmax(0,1fr)] gap-4 py-3 text-sm">
          <dt className="text-muted">{i.label}</dt>
          <dd className="text-ink">{i.value}</dd>
        </div>
      ))}
    </dl>
  )
}

export function EmptyState({ icon, title, body, action }: { icon?: ReactNode; title: string; body: string; action?: ReactNode }) {
  return (
    <div role="status" className="flex flex-col items-center rounded-[var(--radius-lg)] border border-dashed border-line-strong px-6 py-16 text-center">
      {icon && <div className="round mb-4 flex size-12 items-center justify-center rounded-full bg-mist text-muted">{icon}</div>}
      <p className="text-lg font-semibold tracking-[-0.02em]">{title}</p>
      <p className="mt-1 max-w-sm text-sm text-muted">{body}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  )
}

export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden className={cx('skeleton rounded-[var(--radius-md)]', className)} />
}
