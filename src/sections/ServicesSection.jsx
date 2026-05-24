import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Badge } from '@/components/ui/Badge'
import { serviceHighlights } from '@/data/services'

export function ServicesSection() {
  return (
    <section id="services" className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Услуги"
          title="Три направления — один стандарт"
          subtitle="От лёгкой поддержки до постройки: отдельные протоколы, одна философия бережности."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {serviceHighlights.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{
                  delay: index * 0.09,
                  duration: 0.55,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -6 }}
                className={`group relative overflow-hidden rounded-[1.75rem] border border-surface-200/70 bg-white/50 p-7 shadow-glass backdrop-blur-sm ${
                  index === 1 ? 'md:-translate-y-3 md:shadow-soft' : ''
                }`}
              >
                <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-accent-500/10 transition group-hover:bg-accent-500/20" />
                <div className="relative flex items-start justify-between gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-600 text-surface-50 shadow-lift">
                    <Icon className="h-5 w-5" strokeWidth={1.5} />
                  </div>
                  <Badge tone={index === 1 ? 'gold' : 'slate'}>{service.badge}</Badge>
                </div>
                <h3 className="relative mt-6 font-display text-2xl font-medium text-surface-900">
                  {service.title}
                </h3>
                <p className="relative mt-3 font-sans text-sm leading-relaxed text-surface-900/60">
                  {service.description}
                </p>
                <Link
                  to="/services"
                  className="relative mt-8 inline-flex items-center gap-2 font-sans text-sm font-semibold text-brand-700 transition group-hover:gap-3"
                >
                  Подробнее
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                </Link>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
