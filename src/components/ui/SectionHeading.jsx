import { motion } from 'framer-motion'

export function SectionHeading({ eyebrow, title, subtitle, align = 'center' }) {
  const alignClass = align === 'left' ? 'text-left' : 'text-center mx-auto'

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5 }}
      className={`mb-12 max-w-3xl space-y-4 ${alignClass}`}
    >
      {eyebrow ? (
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-700">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-display text-3xl font-semibold tracking-tight text-surface-900 sm:text-4xl">
        {title}
      </h2>
      {subtitle ? (
        <p className="text-base text-surface-900/65 sm:text-lg">{subtitle}</p>
      ) : null}
    </motion.div>
  )
}
