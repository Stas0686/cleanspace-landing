import { motion, AnimatePresence } from 'framer-motion'

export function PageLoader({ show }) {
  return (
    <AnimatePresence>
      {show ? (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[200] flex items-center justify-center bg-surface-50"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="flex flex-col items-center gap-6"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <motion.div
              className="relative flex h-20 w-20 items-center justify-center"
              initial={{ scale: 0.85 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="absolute inset-0 rounded-full border border-brand-500/20" />
              <motion.span
                className="absolute inset-1 rounded-full border-2 border-transparent border-t-accent-500 border-r-brand-600"
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1.2, ease: 'linear' }}
              />
              <span className="font-display text-2xl font-medium text-brand-700">CS</span>
            </motion.div>
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.35em] text-surface-900/40">
              CleanSpace
            </p>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
