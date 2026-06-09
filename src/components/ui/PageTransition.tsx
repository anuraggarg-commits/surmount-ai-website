import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

type Props = {
  children: ReactNode
}

/** Fades a page in on mount. Reduced-motion safe. */
export function PageTransition({ children }: Props) {
  const shouldReduce = useReducedMotion()

  return (
    <motion.main
      id="main"
      initial={shouldReduce ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.main>
  )
}
