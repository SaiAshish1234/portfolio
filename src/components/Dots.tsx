import { cx } from '../lib/cx'
import type { Force } from './Button'

/** Slide pagination: a row of small dots; the current one is larger and dark. */
export function Dots({ count, index, onSelect, labels, force, className }: { count: number; index: number; onSelect: (i: number) => void; labels?: string[]; force?: Force; className?: string }) {
  return (
    <div role="group" aria-label="Choose a slide" className={cx('flex items-center', className)}>
      {Array.from({ length: count }, (_, i) => {
        const on = i === index
        return (
          <button
            key={i}
            type="button"
            aria-label={labels?.[i] ? `Show ${labels[i]}` : `Show slide ${i + 1}`}
            aria-current={on ? 'true' : undefined}
            data-force={force}
            onClick={() => onSelect(i)}
            className="group round inline-flex size-10 items-center justify-center rounded-full"
          >
            <span
              className={cx(
                'round block rounded-full transition-[width,height,background-color] duration-[var(--duration-base)] ease-[var(--ease-out-soft)]',
                on ? 'size-2.5 bg-ink' : 'size-1.5 bg-faint group-hover:bg-muted group-data-[force=hover]:bg-muted',
              )}
            />
          </button>
        )
      })}
    </div>
  )
}
