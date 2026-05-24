import { motion, useScroll, useSpring } from 'framer-motion'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

export function ScrollProgress() {
  const reduced = usePrefersReducedMotion()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 })

  if (reduced) return null

  return (
    <motion.div
      className="fixed left-0 right-0 top-[var(--header-height)] z-[95] h-0.5 origin-left bg-gradient-to-r from-brand-600 via-accent-500 to-brand-500"
      style={{ scaleX }}
      aria-hidden="true"
    />
  )
}
