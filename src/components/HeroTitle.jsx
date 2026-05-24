import { useRef } from 'react'
import { motion } from 'framer-motion'
import VariableProximity from '@/components/VariableProximity'
import { easeOut } from '@/utils/motion'

const rise = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: easeOut },
  },
}

const proximityFrom = "'wght' 400"
const proximityTo = "'wght' 700"

export function HeroTitle({ variants = rise }) {
  const containerRef = useRef(null)

  return (
    <motion.div ref={containerRef} variants={variants} className="relative mt-8">
      <h1 className="font-display text-[2.75rem] font-medium leading-[1.02] tracking-tight text-surface-900 sm:text-6xl lg:text-[3.75rem] xl:text-[4.25rem]">
        <VariableProximity
          label="Чистота как"
          className="text-surface-900"
          fromFontVariationSettings={proximityFrom}
          toFontVariationSettings={proximityTo}
          containerRef={containerRef}
          radius={140}
          falloff="gaussian"
          revealDelay={0.1}
        />{' '}
        <VariableProximity
          label="ритуал"
          className="variable-proximity-accent"
          fromFontVariationSettings={proximityFrom}
          toFontVariationSettings="'wght' 700"
          containerRef={containerRef}
          radius={120}
          falloff="gaussian"
          revealDelay={0.55}
        />
        <br />
        <span className="mt-2 inline-block">
          <VariableProximity
            label="а не как спешка"
            className="variable-proximity-muted"
            fromFontVariationSettings="'wght' 400"
            toFontVariationSettings="'wght' 600"
            containerRef={containerRef}
            radius={100}
            falloff="linear"
            revealDelay={0.85}
          />
        </span>
      </h1>
    </motion.div>
  )
}
