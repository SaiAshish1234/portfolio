import { ChevronDown, CircleAlert, CircleCheck } from 'lucide-react'
import { cloneElement, isValidElement, useId, type InputHTMLAttributes, type ReactElement, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react'

import { cx } from '../lib/cx'
import type { Force } from './Button'

const control =
  'w-full rounded-[var(--radius-sm)] border border-line-strong bg-surface px-3.5 text-[15px] text-ink placeholder:text-faint transition-[border-color,box-shadow] duration-[var(--duration-fast)] hover:border-muted data-[force=hover]:border-muted focus:border-ink focus:outline-none focus:shadow-[var(--shadow-focus)] data-[force=focus]:border-ink data-[force=focus]:shadow-[var(--shadow-focus)] disabled:cursor-not-allowed disabled:bg-mist disabled:opacity-60 aria-[invalid=true]:border-danger'

type FieldProps = { label: string; hint?: string; error?: string; optional?: boolean; children: ReactElement<Record<string, unknown>>; className?: string }

/** Label, control, hint and error, wired together for screen readers. */
export function Field({ label, hint, error, optional, children, className }: FieldProps) {
  const id = useId()
  const hintId = hint ? `${id}-hint` : undefined
  const errorId = error ? `${id}-error` : undefined
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined
  const child = isValidElement(children)
    ? cloneElement(children, { id, 'aria-invalid': error ? true : undefined, 'aria-describedby': describedBy })
    : children
  return (
    <div className={cx('flex flex-col gap-1.5', className)}>
      <label htmlFor={id} className="flex items-baseline justify-between text-sm font-medium text-ink">
        {label}
        {optional && <span className="text-xs font-normal text-muted">Optional</span>}
      </label>
      {child}
      {hint && !error && (
        <p id={hintId} className="text-xs text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="flex items-center gap-1.5 text-xs font-medium text-danger">
          <CircleAlert className="size-3.5 shrink-0" aria-hidden />
          {error}
        </p>
      )}
    </div>
  )
}

export function Input({ className, force, ...rest }: InputHTMLAttributes<HTMLInputElement> & { force?: Force }) {
  return <input data-force={force} className={cx(control, 'h-11', className)} {...rest} />
}

export function Textarea({ className, force, ...rest }: TextareaHTMLAttributes<HTMLTextAreaElement> & { force?: Force }) {
  return <textarea data-force={force} className={cx(control, 'min-h-36 py-3 leading-relaxed', className)} {...rest} />
}

export function Select({ className, children, force, ...rest }: SelectHTMLAttributes<HTMLSelectElement> & { force?: Force }) {
  return (
    <div className="relative">
      <select data-force={force} className={cx(control, 'h-11 appearance-none pr-10', className)} {...rest}>
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-muted" aria-hidden />
    </div>
  )
}

/** A form-level status line: error or success. */
export function FormMessage({ tone, children }: { tone: 'error' | 'success'; children: ReactNode }) {
  return (
    <div
      role={tone === 'error' ? 'alert' : 'status'}
      className={cx(
        'flex items-start gap-2.5 rounded-[var(--radius-sm)] px-4 py-3 text-sm',
        tone === 'error' ? 'bg-danger/8 text-danger' : 'bg-success/8 text-success',
      )}
    >
      {tone === 'error' ? <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden /> : <CircleCheck className="mt-0.5 size-4 shrink-0" aria-hidden />}
      <div>{children}</div>
    </div>
  )
}
