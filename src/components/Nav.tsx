import { Menu, Moon, Sun } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router'

import { NAV, NAV_PRIMARY, SITE } from '../data'
import { cx } from '../lib/cx'
import { useTheme } from '../lib/theme'
import { IconButton } from './Button'
import { Logo } from './Logo'
import { Drawer } from './Overlay'

function useScrolled(threshold = 12) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > threshold)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [threshold])
  return scrolled
}

/** Monogram top left, small text links top right, as on the home page. */
export function Nav() {
  const [open, setOpen] = useState(false)
  const { theme, toggle } = useTheme()
  const scrolled = useScrolled()
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])
  return (
    <header
      className={cx(
        'fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-[var(--duration-base)]',
        scrolled ? 'bg-paper/80 shadow-[0_1px_0_var(--color-line)] backdrop-blur-md' : 'bg-transparent',
      )}
    >
      <div className="flex h-16 items-center justify-between px-4 md:px-6">
        <Logo />
        <div className="hidden items-center gap-1 md:flex">
          <nav aria-label="Main">
            <ul className="flex items-center gap-2">
              {NAV_PRIMARY.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      cx(
                        'inline-flex h-10 items-center rounded-[var(--radius-xs)] px-3 text-[14px] transition-colors duration-[var(--duration-fast)]',
                        isActive ? 'text-ink' : 'text-muted hover:text-ink',
                      )
                    }
                  >
                    {({ isActive }) => <span className={cx('link-underline', isActive && 'font-medium')}>{item.label}</span>}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <IconButton
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            tone="ghost"
            onClick={toggle}
          >
            {theme === 'dark' ? <Sun className="size-5" aria-hidden /> : <Moon className="size-5" aria-hidden />}
          </IconButton>
        </div>
        <div className="flex items-center gap-1 md:hidden">
          <IconButton
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            tone="ghost"
            onClick={toggle}
          >
            {theme === 'dark' ? <Sun className="size-5" aria-hidden /> : <Moon className="size-5" aria-hidden />}
          </IconButton>
          <IconButton aria-label="Open menu" tone="ghost" aria-expanded={open} onClick={() => setOpen(true)}>
            <Menu className="size-5" aria-hidden />
          </IconButton>
        </div>
      </div>
      <Drawer open={open} onClose={() => setOpen(false)} title="Menu">
        <nav aria-label="Mobile" className="mt-8 flex-1">
          <ul className="flex flex-col">
            {NAV.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    cx('font-display flex min-h-14 items-center text-5xl leading-none', isActive ? 'text-ink' : 'text-muted hover:text-ink')
                  }
                >
                  {item.label.toLowerCase()}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="space-y-1 text-sm text-muted">
          <p>{SITE.availability}</p>
          <a href={`mailto:${SITE.email}`} className="link-underline inline-flex min-h-10 items-center text-ink">
            {SITE.email}
          </a>
        </div>
      </Drawer>
    </header>
  )
}
