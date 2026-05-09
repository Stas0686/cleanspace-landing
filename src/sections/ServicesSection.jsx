import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Badge } from '@/components/ui/Badge'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { serviceHighlights } from '@/data/services'

export function ServicesSection() {
  return (
    <section id="services" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Услуги"
          title="Покрываем весь цикл чистоты"
          subtitle="От лёгкой поддержки до тяжёлой постройки — с отдельными протоколами и сметами."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {serviceHighlights.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: index * 0.06, duration: 0.45 }}
              >
                <GlassPanel className="group relative h-full p-6 transition hover:-translate-y-1 hover:shadow-soft">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-500/12 text-brand-800">
                      <Icon className="h-6 w-6" />
                    </div>
                    <Badge tone="slate">{service.badge}</Badge>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold text-surface-900">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm text-surface-600">{service.description}</p>
                  <Link
                    to="/services"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-700 transition group-hover:gap-3"
                  >
                    Подробнее
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </GlassPanel>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
