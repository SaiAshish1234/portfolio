import { ArrowUpRight, LoaderCircle } from 'lucide-react'
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router'

import { cx } from '../lib/cx'

export type ButtonVariant = 'solid' | 'outline' | 'ghost' | 'light'
export type ButtonSize = 'sm' | 'md' | 'lg'
export type Force = 'hover' | 'focus' | 'pressed'

const base =
  'relative inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium tracking-[-0.01em] transition-[background-color,color,border-color,transform,box-shadow] duration-[var(--duration-fast)] ease-[var(--ease-out-soft)] active:scale-[0.98] data-[force=pressed]:scale-[0.98] disabled:pointer-events-none disabled:opacity-40 aria-disabled:pointer-events-none aria-disabled:opacity-40'

const variants: Record<ButtonVariant, string> = {
  solid: 'bg-ink text-paper hover:bg-ink-2 data-[force=hover]:bg-ink-2 active:bg-black data-[force=pressed]:bg-black',
  outline: 'border border-line-strong text-ink hover:border-ink data-[force=hover]:border-ink active:bg-mist data-[force=pressed]:bg-mist',
  ghost: 'text-ink hover:bg-mist data-[force=hover]:bg-mist active:bg-line data-[force=pressed]:bg-line',
  light: 'on-dark bg-paper text-ink hover:bg-white data-[force=hover]:bg-white',
}

const sizes: Record<ButtonSize, string> = {
  sm: 'h-10 px-4 text-[13px]',
  md: 'h-11 px-5 text-sm',
  lg: 'h-13 px-7 text-[15px]',
}

export function buttonClass(variant: ButtonVariant = 'solid', size: ButtonSize = 'md', className?: string) {
  return cx(base, variants[variant], sizes[size], className)
}

type Common = { variant?: ButtonVariant; size?: ButtonSize; icon?: ReactNode; iconRight?: ReactNode; force?: Force }

export function Button({
  variant = 'solid',
  size = 'md',
  loading = false,
  icon,
  iconRight,
  force,
  className,
  children,
  disabled,
  type = 'button',
  ...rest
}: Common & ButtonHTMLAttributes<HTMLButtonElement> & { loading?: boolean }) {
  return (
    <button
      type={type}
      data-force={force}
      className={buttonClass(variant, size, className)}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading ? <LoaderCircle className="size-4 animate-spin" aria-hidden /> : icon}
      <span>{children}</span>
      {!loading && iconRight}
    </button>
  )
}

export function ButtonLink({ variant = 'solid', size = 'md', icon, iconRight, force, className, children, ...rest }: Common & LinkProps) {
  return (
    <Link data-force={force} className={buttonClass(variant, size, className)} {...rest}>
      {icon}
      <span>{children}</span>
      {iconRight}
    </Link>
  )
}

/** Round icon-only button. Always pass an aria-label. */
export function IconButton({
  className,
  tone = 'outline',
  pressed,
  force,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { tone?: 'outline' | 'ghost' | 'solid'; pressed?: boolean; force?: Force; 'aria-label': string }) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      data-force={force}
      className={cx(
        'round inline-flex size-11 shrink-0 items-center justify-center rounded-full transition-[background-color,color,border-color,transform] duration-[var(--duration-fast)] active:scale-95 data-[force=pressed]:scale-95 disabled:pointer-events-none disabled:opacity-40',
        tone === 'outline' && 'border border-line-strong bg-surface text-ink hover:border-ink data-[force=hover]:border-ink',
        tone === 'ghost' && 'text-ink hover:bg-mist data-[force=hover]:bg-mist',
        tone === 'solid' && 'bg-ink text-paper hover:bg-ink-2 data-[force=hover]:bg-ink-2',
        className,
      )}
      {...rest}
    />
  )
}

/** A text link with an arrow and an underline that grows on hover. */
export function ArrowLink({ className, children, external, force, ...rest }: LinkProps & { external?: boolean; force?: Force }) {
  const inner = (
    <>
      <span className="link-underline" data-force={force === 'hover' ? 'hover' : undefined}>
        {children}
      </span>
      <ArrowUpRight className="size-4 transition-transform duration-[var(--duration-base)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
    </>
  )
  const cls = cx('group inline-flex min-h-10 items-center gap-1 rounded-[var(--radius-xs)] text-sm font-medium text-ink', className)
  if (external) {
    return (
      <a href={String(rest.to)} target="_blank" rel="noreferrer" data-force={force === 'focus' ? 'focus' : undefined} className={cls}>
        {inner}
      </a>
    )
  }
  return (
    <Link data-force={force === 'focus' ? 'focus' : undefined} className={cls} {...rest}>
      {inner}
    </Link>
  )
}
