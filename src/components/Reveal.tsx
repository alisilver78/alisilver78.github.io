import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { usePreferences } from '../context/PreferencesContext'

interface RevealProps {
  children: ReactNode
  delay?: number
  className?: string
  [dataAttr: `data-${string}`]: string | undefined
}

export function Reveal({ children, delay = 0, className, ...rest }: RevealProps) {
  const reduced = useReducedMotion()
  const { language } = usePreferences()

  if (reduced) return <div className={className} {...rest}>{children}</div>

  const offset = language === 'fa' ? -24 : 24
  return (
    <motion.div
      {...rest}
      className={className}
      initial={{ opacity: 0, x: offset, y: 12 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
