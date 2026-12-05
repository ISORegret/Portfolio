'use client'

import { motion, useReducedMotion } from 'framer-motion'

type Props = {
  children: React.ReactNode
  className?: string
  delay?: number
}

/**
 * Direction B fix (Dec 5, 2026): fast scrolling on mobile left blank
 * gaps — sections sat at opacity 0 until the observer fired, and on
 * a quick flick the content painted late. The reveal is now shorter,
 * shallower, and triggers earlier (a small percentage of the element
 * in view, instead of a fixed 120px lead), so there is no visible
 * empty band while scrolling fast.
 */
export default function Reveal({ children, className, delay = 0 }: Props) {
  const reduce = useReducedMotion()
  if (reduce) return <div className={className}>{children}</div>

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  )
}
