import { motion, useReducedMotion } from 'motion/react'

import { SITE } from '../data'
import { ArrowLink } from './Button'
import { FluidBackdrop } from './FluidBackdrop'

/**
 * The opening screen: a soft gradient mesh over a paper page, the name set
 * huge at the bottom left, and a short introduction beside it.
 */
export function GradientHero() {
  const reduce = useReducedMotion()
  const line = (delay: number) => ({
    initial: reduce ? undefined : { opacity: 0, y: '18%' },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1, delay, ease: [0.22, 1, 0.36, 1] as const },
  })

  return (
    <section className="relative flex min-h-svh flex-col justify-end overflow-hidden">
      <div className="pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,#000_60%,transparent_96%)]">
        <FluidBackdrop />
        <div className="grain absolute inset-0 mix-blend-multiply" />
      </div>

      <div className="relative mx-auto w-full max-w-[1400px] px-5 pt-28 pb-10 sm:px-8 sm:pb-14">
        <motion.p
          className="mb-6 flex items-center gap-2.5 text-[13px] font-medium text-muted"
          initial={reduce ? undefined : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <span className="size-1.5 rounded-full bg-ink" aria-hidden />
          {SITE.availability}
        </motion.p>

        <h1 className="font-display text-hero">
          {SITE.heroName.map((text, i) => (
            <motion.span key={text} className="block" {...line(0.15 + i * 0.1)}>
              {text}
            </motion.span>
          ))}
        </h1>

        <div className="mt-10 flex flex-col gap-6 border-t border-ink/15 pt-6 sm:flex-row sm:items-end sm:justify-between">
          <motion.p
            className="max-w-md text-[17px] leading-snug text-muted"
            initial={reduce ? undefined : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
          >
            {SITE.heroIntro}
          </motion.p>
          <motion.div
            className="flex items-center gap-6"
            initial={reduce ? undefined : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55 }}
          >
            <ArrowLink to="/works">See the work</ArrowLink>
            <ArrowLink to="/contact">Get in touch</ArrowLink>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
