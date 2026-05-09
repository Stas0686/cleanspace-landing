import { motion } from 'framer-motion'
import { Clock3, Mail, MapPin, Phone } from 'lucide-react'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { RequestForm } from '@/components/RequestForm'

const contacts = [
  {
    icon: Phone,
    label: 'Телефон',
    value: '+7 (800) 123‑45‑67',
    href: 'tel:+78001234567',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'hello@cleanspace.studio',
    href: 'mailto:hello@cleanspace.studio',
  },
  {
    icon: MapPin,
    label: 'Офис',
    value: 'Москва, наб. Серебрякова, 12',
  },
  {
    icon: Clock3,
    label: 'Время работы колл-центра',
    value: '08:00 — 23:00, без выходных',
  },
]

export function ContactSection() {
  return (
    <section id="contact" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Контакты"
          title="Расскажите о задаче — мы соберём идеальную бригаду"
          subtitle="Ответим за 15 минут в рабочее время. Срочно? Отметьте это в сообщении."
        />

        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45 }}
            className="space-y-4 rounded-[2rem] border border-white/60 bg-white/70 p-6 shadow-glass backdrop-blur-xl sm:p-8"
          >
            {contacts.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.label}
                  className="flex gap-4 rounded-2xl bg-surface-50/80 p-4"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-500/12 text-brand-800">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-surface-500">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="mt-1 inline-block text-sm font-semibold text-surface-900 hover:text-brand-700"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="mt-1 text-sm font-semibold text-surface-900">
                        {item.value}
                      </p>
                    )}
                  </div>
                </div>
              )
            })}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45 }}
          >
            <RequestForm id="request-form" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
