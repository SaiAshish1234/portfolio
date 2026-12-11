import { Link } from 'react-router'

import { SITE } from '../data'
import { cx } from '../lib/cx'

/** The stacked S/A monogram. */
export function Monogram({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cx('inline-flex flex-col font-display text-[15px] leading-[0.78] font-bold tracking-[-0.04em]', className)}>
      <span>s</span>
      <span>a</span>
    </span>
  )
}

export function Logo({ className, tone = 'ink' }: { className?: string; tone?: 'ink' | 'light' }) {
  return (
    <Link
      to="/"
      aria-label={`${SITE.name}, home`}
      className={cx('inline-flex min-h-10 items-center rounded-[var(--radius-xs)]', tone === 'ink' ? 'text-ink' : 'text-paper', className)}
    >
      <span className="font-display text-[15px] font-medium tracking-[-0.02em]">{SITE.name}</span>
    </Link>
  )
}
