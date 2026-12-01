import { motion, useReducedMotion } from 'framer-motion'
import type { HTMLMotionProps } from 'framer-motion'

type RevealSectionProps = Omit<
  HTMLMotionProps<'section'>,
  'initial' | 'whileInView' | 'viewport' | 'transition'
> & {
  delay?: number
}

export default function RevealSection({ delay = 0, ...props }: RevealSectionProps) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.section
      {...props}
      initial={reduceMotion ? false : { opacity: 0, y: 34 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12, margin: '0px 0px -48px 0px' }}
      transition={{ duration: 0.68, delay, ease: 'easeOut' }}
    />
  )
}
