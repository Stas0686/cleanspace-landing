import { motion } from 'framer-motion'

const variants = {
  primary:
    'btn-shine bg-brand-600 text-surface-50 shadow-lift ring-1 ring-accent-500/30 hover:bg-brand-700',
  secondary:
    'bg-white/70 text-surface-900 ring-1 ring-surface-200/90 backdrop-blur-md hover:bg-white hover:ring-accent-500/40',
  ghost: 'text-brand-700 hover:bg-brand-500/8',
}

export function Button({
  children,
  variant = 'primary',
  className = '',
  type = 'button',
  ...props
}) {
  return (
    <motion.button
      type={type}
      whileHover={{ scale: 1.02, y: -1 }}
      whileTap={{ scale: 0.98 }}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 disabled:pointer-events-none disabled:opacity-50 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  )
}
