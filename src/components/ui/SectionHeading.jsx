import { motion } from 'framer-motion'
import { easeOut } from '@/utils/motion'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
}

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
}

export function SectionHeading({ eyebrow, title, subtitle, align = 'center' }) {
  const reduced = usePrefersReducedMotion()
  const alignClass = align === 'left' ? 'text-left items-start' : 'text-center items-center mx-auto'

  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-80px' }}
      className={`mb-14 flex max-w-3xl flex-col gap-4 ${alignClass}`}
    >
      {eyebrow ? (
        <motion.div variants={item} className="flex flex-col gap-3">
          <motion.span
            variants={
              reduced
                ? item
                : {
                    hidden: { scaleX: 0, opacity: 0 },
                    show: {
                      scaleX: 1,
                      opacity: 1,
                      transition: { duration: 0.65, ease: easeOut },
                    },
                  }
            }
            className="editorial-rule block origin-left"
          />
          <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-accent-600">
            {eyebrow}
          </p>
        </motion.div>
      ) : null}
      <motion.h2
        variants={item}
        className="font-display text-[2.35rem] font-medium leading-[1.08] tracking-tight text-surface-900 sm:text-5xl"
      >
        {title}
      </motion.h2>
      {subtitle ? (
        <motion.p
          variants={item}
          className="max-w-2xl font-sans text-base leading-relaxed text-surface-900/60 sm:text-lg"
        >
          {subtitle}
        </motion.p>
      ) : null}
    </motion.div>
  )
}
