import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useId, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'

import { cx } from '../lib/cx'
import { IconButton } from './Button'

const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])'

/** Traps Tab inside `ref`, closes on Escape and restores focus on close. */
export function useFocusTrap(open: boolean, ref: React.RefObject<HTMLElement | null>, onClose: () => void) {
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose
  useEffect(() => {
    if (!open) return
    const previous = document.activeElement as HTMLElement | null
    const el = ref.current
    const first = el?.querySelector<HTMLElement>('[data-autofocus]') ?? el?.querySelector<HTMLElement>(FOCUSABLE)
    ;(first ?? el)?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        onCloseRef.current()
        return
      }
      if (e.key !== 'Tab' || !el) return
      const items = Array.from(el.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((n) => n.offsetParent !== null)
      if (!items.length) return
      const head = items[0]
      const tail = items[items.length - 1]
      if (e.shiftKey && (document.activeElement === head || !el.contains(document.activeElement))) {
        e.preventDefault()
        tail.focus()
      } else if (!e.shiftKey && (document.activeElement === tail || !el.contains(document.activeElement))) {
        e.preventDefault()
        head.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = overflow
      previous?.focus?.()
    }
  }, [open, ref])
}

/** A panel that slides in from the right (the mobile menu). */
export function Drawer({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: ReactNode }) {
  return createPortal(
    <AnimatePresence>
      {open && (
        <DrawerPanel onClose={onClose} title={title}>
          {children}
        </DrawerPanel>
      )}
    </AnimatePresence>,
    document.body,
  )
}

function DrawerPanel({ onClose, title, children }: { onClose: () => void; title: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const id = useId()
  useFocusTrap(true, ref, onClose)
  return (
    <div className="fixed inset-0 z-[80]">
      <motion.div className="absolute inset-0 bg-scrim/40 backdrop-blur-[2px]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
      <motion.div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby={id}
        tabIndex={-1}
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-y-0 right-0 flex w-full max-w-sm flex-col bg-paper p-5 shadow-[var(--shadow-float)] focus:outline-none"
      >
        <div className="flex items-center justify-between">
          <h2 id={id} className="text-sm font-medium text-muted">
            {title}
          </h2>
          <IconButton aria-label="Close menu" tone="ghost" onClick={onClose}>
            <X className="size-5" aria-hidden />
          </IconButton>
        </div>
        {children}
      </motion.div>
    </div>
  )
}

/** Full-screen viewer for a set of slides, with arrows, arrow keys and Esc. */
export function Lightbox({
  open,
  index,
  count,
  onIndex,
  onClose,
  caption,
  children,
}: {
  open: boolean
  index: number
  count: number
  onIndex: (i: number) => void
  onClose: () => void
  caption: string
  children: ReactNode
}) {
  return createPortal(
    <AnimatePresence>
      {open && (
        <LightboxPanel {...{ index, count, onIndex, onClose, caption }}>
          {children}
        </LightboxPanel>
      )}
    </AnimatePresence>,
    document.body,
  )
}

function LightboxPanel({ index, count, onIndex, onClose, caption, children }: Omit<Parameters<typeof Lightbox>[0], 'open'>) {
  const ref = useRef<HTMLDivElement>(null)
  useFocusTrap(true, ref, onClose)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') onIndex((index + 1) % count)
      if (e.key === 'ArrowLeft') onIndex((index - 1 + count) % count)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [index, count, onIndex])
  return (
    <motion.div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label={`Image ${index + 1} of ${count}: ${caption}`}
      tabIndex={-1}
      className="fixed inset-0 z-[80] flex flex-col bg-paper focus:outline-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <div className="container-page flex h-16 items-center justify-between">
        <p className="text-sm text-muted tabular-nums">
          {index + 1} / {count}
        </p>
        <IconButton aria-label="Close viewer" tone="ghost" onClick={onClose} data-autofocus>
          <X className="size-5" aria-hidden />
        </IconButton>
      </div>
      <div className="relative flex flex-1 items-center justify-center px-4 sm:px-20">
        <motion.div key={index} className="h-full max-h-[72svh] w-full max-w-5xl" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}>
          {children}
        </motion.div>
        <IconButton aria-label="Previous image" className={cx('absolute top-1/2 left-4 -translate-y-1/2 max-sm:top-auto max-sm:bottom-0 max-sm:translate-y-0')} onClick={() => onIndex((index - 1 + count) % count)}>
          <ChevronLeft className="size-5" aria-hidden />
        </IconButton>
        <IconButton aria-label="Next image" className="absolute top-1/2 right-4 -translate-y-1/2 max-sm:top-auto max-sm:bottom-0 max-sm:translate-y-0" onClick={() => onIndex((index + 1) % count)}>
          <ChevronRight className="size-5" aria-hidden />
        </IconButton>
      </div>
      <p className="container-page py-6 text-center text-sm text-muted">{caption}</p>
    </motion.div>
  )
}
