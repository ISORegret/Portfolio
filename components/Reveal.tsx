'use client'

import { motion, useReducedMotion } from 'framer-motion'

type Props = {
  children: React.ReactNode
  className?: string
  delay?: number
}

/**
 * A short fade as a section scrolls in. Reduced motion keeps the same element
 * and only drops the animation: swapping in a plain div left the server's
 * opacity: 0 behind, so those visitors saw blank sections.
 */
export default function Reveal({ children, className, delay = 0 }: Props) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={reduce ? { duration: 0 } : { duration: 0.5, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  )
}
