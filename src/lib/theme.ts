import { useEffect, useState } from 'react'

export type Theme = 'light' | 'dark'

const KEY = 'sa:theme'

function initialTheme(): Theme {
  try {
    const stored = localStorage.getItem(KEY)
    if (stored === 'light' || stored === 'dark') return stored
  } catch {
    /* storage blocked: fall back to system preference */
  }
  try {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}

/** Reads, persists and applies the light/dark theme. */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(initialTheme)

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', theme === 'dark')
    try {
      localStorage.setItem(KEY, theme)
    } catch {
      /* ignore */
    }
    const cs = document.querySelector('meta[name="color-scheme"]')
    if (cs) cs.setAttribute('content', theme)
    const tc = document.querySelector('meta[name="theme-color"]')
    if (tc) tc.setAttribute('content', theme === 'dark' ? '#0e0f11' : '#f2efe9')
  }, [theme])

  const toggle = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))
  return { theme, setTheme, toggle }
}
