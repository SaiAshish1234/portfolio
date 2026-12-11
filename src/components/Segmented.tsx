import { useRef, type ReactNode } from 'react'

import { cx } from '../lib/cx'

/** A small radio group drawn as a segmented control (arrow keys move the choice). */
export function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
  className,
}: {
  label: string
  value: T
  options: { value: T; label: ReactNode; icon?: ReactNode }[]
  onChange: (v: T) => void
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const move = (dir: number) => {
    const i = options.findIndex((o) => o.value === value)
    const next = options[(i + dir + options.length) % options.length]
    onChange(next.value)
    requestAnimationFrame(() => ref.current?.querySelector<HTMLButtonElement>('[aria-checked="true"]')?.focus())
  }
  return (
    <div
      ref={ref}
      role="radiogroup"
      aria-label={label}
      className={cx('inline-flex h-11 items-center rounded-full border border-line-strong p-px', className)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
          e.preventDefault()
          move(1)
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
          e.preventDefault()
          move(-1)
        }
      }}
    >
      {options.map((o) => {
        const on = o.value === value
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={on}
            tabIndex={on ? 0 : -1}
            onClick={() => onChange(o.value)}
            className={cx(
              'inline-flex h-full min-w-10 items-center justify-center gap-1.5 rounded-full px-3 text-[13px] font-medium transition-colors duration-[var(--duration-fast)]',
              on ? 'bg-ink text-paper' : 'text-muted hover:text-ink',
            )}
          >
            {o.icon}
            {o.label}
          </button>
        )
      })}
    </div>
  )
}
