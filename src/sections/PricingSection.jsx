import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Button } from '@/components/ui/Button'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { pricingPlans } from '@/data/pricing'
import { CleaningCalculator } from '@/components/CleaningCalculator'

export function PricingSection() {
  return (
    <section id="pricing" className="section-band px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Тарифы"
          title="Прозрачные пакеты без мелкого шрифта"
          subtitle="Каждый план можно кастомизировать: добавим химчистку, мытьё фасадов или ночной слот."
        />

        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div className="grid gap-6 md:grid-cols-3">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: index * 0.05, duration: 0.45 }}
                className={plan.highlighted ? 'md:-translate-y-2' : ''}
              >
                <GlassPanel
                  className={`relative flex h-full flex-col p-6 ${
                    plan.highlighted
                      ? 'ring-2 ring-accent-500/50 bg-gradient-to-b from-white/95 to-accent-500/8'
                      : ''
                  }`}
                >
                  {plan.highlighted ? (
                    <span
                      className="absolute right-4 top-4 shrink-0 rounded-full bg-accent-500 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-brand-800"
                      title="Популярный тариф"
                    >
                      Топ
                    </span>
                  ) : null}
                  <div className={plan.highlighted ? 'pr-12' : ''}>
                    <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">
                      {plan.name}
                    </p>
                    <p className="text-sm text-surface-600">{plan.tagline}</p>
                  </div>
                  <p className="mt-6 font-display text-4xl font-semibold text-surface-900">
                    от {new Intl.NumberFormat('ru-RU').format(plan.priceFrom)}
                    <span className="text-lg font-medium text-surface-600">
                      {' '}
                      {plan.currency}
                    </span>
                  </p>
                  <p className="text-xs text-surface-500">{plan.period}</p>
                  <ul className="mt-6 flex-1 space-y-3 text-sm text-surface-700">
                    {plan.features.map((f) => (
                      <li key={f} className="flex gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    type="button"
                    variant={plan.highlighted ? 'primary' : 'secondary'}
                    className="mt-6 w-full"
                  >
                    {plan.cta}
                  </Button>
                </GlassPanel>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            <CleaningCalculator />
            <div className="rounded-3xl border border-dashed border-surface-200/90 bg-white/60 p-5 text-sm text-surface-600 backdrop-blur-lg">
              Нужен корпоративный контракт?{' '}
              <Link
                to="/contacts"
                className="font-semibold text-brand-700 hover:underline"
              >
                Напишите нам
              </Link>{' '}
              — подготовим индивидуальное КП за 1 рабочий день.
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
