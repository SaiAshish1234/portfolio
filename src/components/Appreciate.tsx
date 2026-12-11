import { Heart } from 'lucide-react'
import { motion } from 'motion/react'

import { useAppreciated } from '../lib/storage'
import { cx } from '../lib/cx'
import type { Force } from './Button'

/** Toggle that marks a project as appreciated (kept in this browser). */
export function AppreciateButton({ slug, title, variant = 'pill', force }: { slug: string; title: string; variant?: 'pill' | 'icon'; force?: Force }) {
  const { has, toggle } = useAppreciated()
  const on = has(slug)
  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label={variant === 'icon' ? `Appreciate ${title}` : undefined}
      data-force={force}
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        toggle(slug)
      }}
      className={cx(
        'round inline-flex shrink-0 items-center justify-center gap-2 rounded-full border transition-[background-color,color,border-color,transform] duration-[var(--duration-fast)] active:scale-95 data-[force=pressed]:scale-95',
        variant === 'pill' ? 'h-11 px-5 text-sm font-medium' : 'size-10',
        on ? 'border-ink bg-ink text-paper' : 'border-line-strong bg-surface/90 text-ink backdrop-blur hover:border-ink data-[force=hover]:border-ink',
      )}
    >
      <motion.span key={String(on)} initial={{ scale: on ? 0.6 : 1 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 500, damping: 18 }} className="inline-flex">
        <Heart className={cx('size-4', on && 'fill-current')} aria-hidden />
      </motion.span>
      {variant === 'pill' && <span>{on ? 'Appreciated' : 'Appreciate'}</span>}
    </button>
  )
}
