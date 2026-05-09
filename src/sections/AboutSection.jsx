import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import { SectionHeading } from '@/components/ui/SectionHeading'

const bullets = [
  'Единый цифровой трекер: статус бригады и чек-лист в реальном времени',
  'Сертифицированные мастера с медстраховкой и фирменной униформой',
  'Эко-линейка расходников без резкого запаха — по умолчанию',
]

export function AboutSection() {
  return (
    <section id="about" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="О компании"
          title="Инженерный подход к уборке"
          subtitle="Мы выстроили сервис как продукт: предсказуемый результат, понятные этапы и забота о деталях, которые заметны только вам."
        />

        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="relative overflow-hidden rounded-[2rem] border border-white/60 bg-gradient-to-br from-surface-100 via-white to-brand-500/10 p-1 shadow-soft"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-[1.8rem] bg-surface-900/5">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=1200&q=80')] bg-cover bg-center" />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-900/55 via-surface-900/10 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 rounded-2xl bg-white/85 p-4 text-sm text-surface-900 shadow-glass backdrop-blur-xl">
                <p className="font-semibold">Контроль качества</p>
                <p className="mt-1 text-surface-600">
                  Двойная инспекция: бригадир + удалённый супервайзер.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <p className="text-lg text-surface-700">
              CleanSpace вырос из студии facility-менеджмента. Мы знаем, как важно
              сохранить внимание к деталям, когда на кону репутация и комфорт команды.
            </p>
            <ul className="space-y-4">
              {bullets.map((item) => (
                <li key={item} className="flex gap-3 text-surface-800">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
