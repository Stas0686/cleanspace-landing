import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles } from 'lucide-react'

export function PageLoader({ show }) {
  return (
    <AnimatePresence>
      {show ? (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[200] flex items-center justify-center bg-surface-50/90 backdrop-blur-md"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          <motion.div
            className="flex flex-col items-center gap-4"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.35 }}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1.1, ease: 'linear' }}
              className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-brand-400 text-white shadow-soft"
            >
              <Sparkles className="h-8 w-8" />
            </motion.div>
            <p className="font-display text-sm font-semibold tracking-wide text-surface-900/70">
              CleanSpace
            </p>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
