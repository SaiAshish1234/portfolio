import { motion, type HTMLMotionProps } from 'motion/react'

const reveal = (delay: number, y: number) => ({
  initial: { opacity: 0, y },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '0px 0px -60px 0px' },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
})

/** Fades and lifts its children in the first time they scroll into view. */
export function Reveal({ delay = 0, y = 18, ...rest }: HTMLMotionProps<'div'> & { delay?: number; y?: number }) {
  return <motion.div {...reveal(delay, y)} {...rest} />
}

/** The same reveal on a list item. */
export function RevealItem({ delay = 0, y = 18, ...rest }: HTMLMotionProps<'li'> & { delay?: number; y?: number }) {
  return <motion.li {...reveal(delay, y)} {...rest} />
}
