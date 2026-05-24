import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { DocumentHead } from '@/components/DocumentHead'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { extendedServices, serviceHighlights } from '@/data/services'

export function ServicesPage() {
  return (
    <>
      <DocumentHead
        title="Услуги — CleanSpace"
        description="Уборка квартир, офисов, постройка и регулярный сервис. Протоколы CleanSpace для каждого формата."
      />
      <div className="px-4 pb-20 pt-10 sm:px-6 lg:px-8 lg:pt-14">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="relative overflow-hidden rounded-[2rem] bg-brand-800 p-8 text-surface-50 shadow-lift ring-1 ring-accent-500/20 sm:p-10"
          >
            <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-accent-500/15 blur-3xl" aria-hidden="true" />
            <p className="relative text-[10px] font-semibold uppercase tracking-[0.28em] text-accent-400">
              Каталог услуг
            </p>
            <h1 className="relative mt-4 font-display text-4xl font-medium sm:text-5xl">
              Полный спектр клининга — от ламината до фасадного стекла
            </h1>
            <p className="relative mt-4 max-w-2xl font-sans text-sm text-white/75 sm:text-base">
              Соберите комбинацию услуг под проект: жилая недвижимость, коммерция или
              event. Каждое направление сопровождает отдельный супервайзер.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/contacts">
                <Button
                  type="button"
                  variant="secondary"
                  className="bg-white text-brand-700"
                >
                  Запросить смету
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/pricing">
                <Button
                  type="button"
                  variant="ghost"
                  className="border border-white/40 bg-white/10 !text-white hover:bg-white/15"
                >
                  Тарифы
                </Button>
              </Link>
            </div>
          </motion.div>

          <div className="mt-16">
            <SectionHeading
              align="left"
              eyebrow="Базовые направления"
              title="Три столпа CleanSpace"
              subtitle="Каждое направление масштабируется под ваш объект и график."
            />
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {serviceHighlights.map((service, index) => {
                const Icon = service.icon
                return (
                  <motion.div
                    key={service.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ delay: index * 0.05, duration: 0.4 }}
                  >
                    <GlassPanel className="h-full p-6">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-500/12 text-brand-800">
                          <Icon className="h-5 w-5" />
                        </div>
                        <Badge tone="slate">{service.badge}</Badge>
                      </div>
                      <h2 className="mt-4 font-display text-xl font-semibold text-surface-900">
                        {service.title}
                      </h2>
                      <p className="mt-3 text-sm text-surface-600">
                        {service.description}
                      </p>
                    </GlassPanel>
                  </motion.div>
                )
              })}
            </div>
          </div>

          <div className="mt-20">
            <SectionHeading
              align="left"
              eyebrow="Расширение"
              title="Дополнительные программы"
              subtitle="Добавляются к любому тарифу и согласуются до выезда бригады."
            />
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {extendedServices.map((service, index) => {
                const Icon = service.icon
                return (
                  <motion.div
                    key={service.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ delay: index * 0.05, duration: 0.4 }}
                  >
                    <GlassPanel className="h-full p-6">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-surface-900 text-white">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h2 className="mt-4 font-display text-lg font-semibold text-surface-900">
                        {service.title}
                      </h2>
                      <p className="mt-3 text-sm text-surface-600">
                        {service.description}
                      </p>
                    </GlassPanel>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
