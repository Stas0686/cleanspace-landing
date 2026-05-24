import { Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { easeOut, pageTransition, pageTransitionReduced } from '@/utils/motion'

export function PageTransition() {
  const location = useLocation()
  const reduced = usePrefersReducedMotion()
  const variants = reduced ? pageTransitionReduced : pageTransition

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial="initial"
        animate="animate"
        exit="exit"
        variants={variants}
        transition={{ duration: reduced ? 0 : 0.32, ease: easeOut }}
      >
        <Outlet />
      </motion.div>
    </AnimatePresence>
  )
}
