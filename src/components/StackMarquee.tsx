import { cx } from '../lib/cx'

/**
 * A strip of items that moves on its own, slowly, in a loop. The list is
 * printed twice so the loop has no seam; a second copy is hidden from screen
 * readers. Hovering pauses it, and reduced motion stops it (see styles.css).
 */
export function StackMarquee({ items, className }: { items: readonly string[]; className?: string }) {
  return (
    <div className={cx('group relative overflow-hidden border-y border-line py-4', className)}>
      <div className="marquee-track flex w-max items-center gap-10 pr-10 group-hover:[animation-play-state:paused]">
        <Row items={items} />
        <Row items={items} hidden />
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-paper to-transparent" />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-paper to-transparent" />
    </div>
  )
}

function Row({ items, hidden = false }: { items: readonly string[]; hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-10">
      {items.map((item) => (
        <li key={item} className="flex items-center gap-10 text-sm font-medium text-muted">
          <span className="size-1.5 rounded-full bg-teal" aria-hidden />
          {item}
        </li>
      ))}
    </ul>
  )
}
