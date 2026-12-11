import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { Link } from 'react-router'

import { TONES, type Project } from '../data'
import { cx } from '../lib/cx'
import type { Force } from './Button'
import { ProductRender } from './ProductRender'
import { StatusBadge } from './StatusBadge'

/** A work tile: a large image, the title, and the kind and year beside it. */
export function ProjectCard({ project, force, className }: { project: Project; index?: number; size?: 'md' | 'lg'; force?: Force; className?: string }) {
  const tone = TONES[project.tone]
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  // The art moves a little slower than the page as it passes.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const drift = useTransform(scrollYProgress, [0, 1], ['-4%', '4%'])

  return (
    <article ref={ref} className={cx('group relative', className)}>
      <Link to={`/works/${project.slug}`} data-force={force === 'focus' ? 'focus' : undefined} className="block rounded-[var(--radius-lg)]">
        <div className="relative aspect-[16/10] overflow-hidden rounded-[var(--radius-lg)]" style={{ background: tone.well }}>
          <motion.div
            className={cx(
              'absolute inset-0 transition-transform duration-[var(--duration-slow)] ease-[var(--ease-out-soft)] group-hover:scale-[1.03]',
              force === 'hover' && 'scale-[1.03]',
            )}
            style={reduce ? undefined : { y: drift }}
          >
            <ProductRender kind={project.kind} tone={project.tone} angle={project.views[0].angle} mark={project.mark} photo={project.views[0].photo} />
          </motion.div>
          <StatusBadge
            status={project.status}
            className="absolute top-3 right-3 z-10 transition-transform duration-[var(--duration-base)] ease-[var(--ease-out-soft)] group-hover:-translate-y-0.5"
          />
          <span
            aria-hidden
            className={cx(
              'pointer-events-none absolute top-4 left-4 hidden items-center rounded-[10px] bg-ink px-3.5 py-2 text-[13px] font-medium text-paper transition-opacity duration-300 md:flex',
              force === 'hover' ? 'opacity-100' : 'opacity-0 group-hover:opacity-100',
            )}
          >
            View project
          </span>
        </div>
        <div className="mt-4 flex items-baseline justify-between gap-4">
          <h3 className="font-display text-[26px] leading-tight sm:text-[30px]">{project.title}</h3>
          <p className="shrink-0 text-[13px] text-muted">
            {project.category}
            <span className="ml-3 text-faint tabular-nums">{project.year}</span>
          </p>
        </div>
      </Link>
    </article>
  )
}

/** The same project as one row of the index list. */
export function ProjectRow({ project, index }: { project: Project; index: number }) {
  const tone = TONES[project.tone]
  return (
    <li className="group border-t border-line last:border-b">
      <Link to={`/works/${project.slug}`} className="grid grid-cols-[3rem_minmax(0,1fr)_auto] items-center gap-4 py-4 md:grid-cols-[4rem_minmax(0,2fr)_minmax(0,1.4fr)_minmax(0,1fr)_4rem_5rem]">
        <span className="text-sm text-muted tabular-nums">{String(index + 1).padStart(2, '0')}</span>
        <span className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1.5">
          <span className="font-display text-3xl leading-none transition-transform duration-[var(--duration-base)] group-hover:translate-x-1 md:text-4xl">
            {project.title.toLowerCase()}
          </span>
          <StatusBadge status={project.status} className="h-6 text-[10px]" />
        </span>
        <span className="hidden text-sm text-muted md:block">{project.client}</span>
        <span className="hidden text-sm text-muted md:block">{project.category}</span>
        <span className="text-sm text-muted tabular-nums max-md:hidden">{project.year}</span>
        <span className="relative ml-auto h-12 w-20 overflow-hidden rounded-[var(--radius-sm)]" style={{ background: tone.well }}>
          <ProductRender kind={project.kind} tone={project.tone} angle={project.views[0].angle} photo={project.views[0].photo} className="scale-110" />
        </span>
      </Link>
    </li>
  )
}
