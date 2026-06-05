import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Gamepad2, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { easeOut } from '@/utils/motion'

export function GamePromoSection() {
  return (
    <section className="section-band px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Интерактив"
          title="Поиграйте — получите скидку"
          subtitle="CleanSpace Challenge: уберите комнату за минуту и заберите промокод до −15% на первую уборку."
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: easeOut }}
          className="card-editorial mx-auto flex max-w-4xl flex-col items-center gap-8 p-8 sm:flex-row sm:p-10"
        >
          <div className="relative flex h-40 w-full max-w-xs shrink-0 items-center justify-center overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-brand-600/15 via-surface-100 to-accent-500/20 sm:h-48 sm:w-48">
            <div className="absolute inset-0 opacity-40">
              <div className="absolute left-4 top-6 h-8 w-12 rotate-12 rounded-full bg-amber-800/30 blur-sm" />
              <div className="absolute bottom-8 right-6 h-6 w-6 rounded-full bg-stone-600/25" />
              <div className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-brand-600/20" />
            </div>
            <Sparkles className="relative h-12 w-12 text-brand-600" />
          </div>

          <div className="flex flex-1 flex-col items-center text-center sm:items-start sm:text-left">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-brand-600/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-700">
              <Gamepad2 className="h-3.5 w-3.5" />
              Скидка до 15%
            </div>
            <h3 className="font-display text-2xl font-medium text-surface-900 sm:text-3xl">
              Грязный дом → идеальная чистота
            </h3>
            <p className="mt-3 max-w-lg font-sans text-base leading-relaxed text-surface-900/60">
              Три инструмента, 30 секунд и ваш результат — промокод на уборку квартиры или офиса.
            </p>
            <Link to="/game" className="mt-6">
              <Button type="button">
                <Gamepad2 className="h-4 w-4" />
                Играть и получить скидку
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
