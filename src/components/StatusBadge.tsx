import { STATUS, type ProjectStatus } from '../data'
import { cx } from '../lib/cx'

/** A small floating pill that says what state a project is in: live, building or planned. */
export function StatusBadge({ status, className }: { status: ProjectStatus; className?: string }) {
  const meta = STATUS[status]
  return (
    <span
      className={cx(
        'inline-flex h-7 items-center gap-2 rounded-full border border-ink/10 bg-surface/85 pr-3 pl-2.5 text-[11px] font-medium backdrop-blur-sm',
        'shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_18px_-8px_rgba(0,0,0,0.25)]',
        className,
      )}
    >
      <span className="relative flex size-1.5 items-center justify-center" aria-hidden>
        {status === 'live' && (
          <span className={cx('absolute inline-flex size-1.5 animate-ping rounded-full opacity-70 [animation-duration:2.6s]', meta.dot)} />
        )}
        <span className={cx('relative inline-flex size-1.5 rounded-full', meta.dot)} />
      </span>
      {meta.label}
    </span>
  )
}
