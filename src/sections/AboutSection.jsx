import { motion } from 'framer-motion'
import { SectionHeading } from '@/components/ui/SectionHeading'
import aboutPhoto from '@/assets/gallery/about-team.jpg'

const bullets = [
  'Единый цифровой трекер: статус бригады и чек-лист в реальном времени',
  'Сертифицированные мастера с медстраховкой и фирменной униформой',
  'Эко-линейка расходников без резкого запаха — по умолчанию',
]

export function AboutSection() {
  return (
    <section id="about" className="section-band px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="О компании"
          title="Инженерная дисциплина в каждой детали"
          subtitle="Сервис, выстроенный как частный клуб: предсказуемый результат, тихие бригады и уважение к материалам."
        />

        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-7"
          >
            <div className="absolute -left-4 top-8 z-10 hidden font-display text-[8rem] font-medium leading-none text-brand-500/8 lg:block">
              01
            </div>
            <div className="relative overflow-hidden rounded-[2rem] p-1 shadow-soft ring-1 ring-surface-200/80">
              <div className="relative aspect-[5/4] overflow-hidden rounded-[1.85rem]">
                <img
                  src={aboutPhoto}
                  alt="Команда CleanSpace на объекте"
                  className="absolute inset-0 h-full w-full object-cover object-[50%_25%]"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-brand-800/70 via-brand-800/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                  <p className="font-display text-3xl font-medium text-surface-50 sm:text-4xl">
                    Контроль качества
                  </p>
                  <p className="mt-2 max-w-sm font-sans text-sm text-white/75">
                    Двойная инспекция: бригадир на объекте и супервайзер в эфире.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-8 lg:col-span-5 lg:pl-4"
          >
            <p className="font-display text-2xl leading-snug text-surface-900/90">
              CleanSpace вырос из студии facility-менеджмента — мы знаем цену{' '}
              <span className="display-italic text-brand-600">тишине</span> и безупречной
              отделке.
            </p>
            <ul className="space-y-5 border-l border-accent-500/40 pl-6">
              {bullets.map((item, i) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: 12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.45 }}
                  className="font-sans text-sm leading-relaxed text-surface-900/75"
                >
                  <span className="mb-1 block font-display text-lg text-brand-700">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
