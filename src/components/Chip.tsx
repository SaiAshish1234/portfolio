import type { ButtonHTMLAttributes } from 'react'

import { cx } from '../lib/cx'
import type { Force } from './Button'

/** A pill toggle used for filters. */
export function Chip({ selected, count, force, className, children, ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { selected?: boolean; count?: number; force?: Force }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      data-force={force}
      className={cx(
        'inline-flex h-10 shrink-0 items-center gap-2 rounded-full border px-4 text-[13px] font-medium transition-[background-color,color,border-color,transform] duration-[var(--duration-fast)] active:scale-[0.97] data-[force=pressed]:scale-[0.97] disabled:pointer-events-none disabled:opacity-40',
        selected ? 'border-ink bg-ink text-paper' : 'border-line-strong text-ink hover:border-ink data-[force=hover]:border-ink',
        className,
      )}
      {...rest}
    >
      {children}
      {count != null && <span className={cx('tabular-nums', selected ? 'text-paper/70' : 'text-muted')}>{count}</span>}
    </button>
  )
}
