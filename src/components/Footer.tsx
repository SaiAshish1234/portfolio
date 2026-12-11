import { useEffect, useState } from 'react'
import { Link } from 'react-router'

import { NAV, SITE } from '../data'
import { ArrowLink } from './Button'

/** The time in your city, so a client knows when you are awake. */
function LocalTime() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const t = window.setInterval(() => setNow(new Date()), 30_000)
    return () => window.clearInterval(t)
  }, [])
  const time = now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' })
  return (
    <p>
      {SITE.city}, {time} IST
    </p>
  )
}

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="container-page grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,1fr)]">
        <div className="max-w-md md:col-span-2 lg:col-span-1">
          <p className="font-display-bold text-4xl leading-[0.95]">
            open to
            <br />
            new <span className="text-accent">work</span>
          </p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
            Web apps, APIs and AI features. Based in {SITE.city}, working with teams anywhere.
          </p>
          <ArrowLink to="/contact" className="mt-5">
            Start a project
          </ArrowLink>
        </div>
        <nav aria-label="Footer">
          <p className="mb-3 text-sm text-muted">Site</p>
          <ul className="grid grid-cols-2 gap-x-6">
            {NAV.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="link-underline inline-flex min-h-10 min-w-10 items-center text-sm">
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/styleguide" className="link-underline inline-flex min-h-10 min-w-10 items-center text-sm">
                Style guide
              </Link>
            </li>
          </ul>
        </nav>
        <div className="text-sm">
          <p className="mb-3 text-muted">Contact</p>
          <address className="not-italic leading-relaxed">
            {SITE.address.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </address>
          <a href={`mailto:${SITE.email}`} className="link-underline mt-3 inline-flex min-h-10 items-center">
            {SITE.email}
          </a>
          <ul className="mt-2 flex flex-wrap gap-x-5">
            {SITE.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer" className="link-underline inline-flex min-h-10 items-center text-muted hover:text-ink">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="container-page flex flex-wrap items-center justify-between gap-2 border-t border-line py-5 text-xs text-muted">
        <p>
          © {new Date().getFullYear()} {SITE.name}. Built with React and Vite.
        </p>
        <LocalTime />
      </div>
    </footer>
  )
}
