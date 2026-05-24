import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { heroStats } from '@/data/stats'
import { scrollToSection } from '@/utils/scroll'
import { AnimatedStat } from '@/components/AnimatedStat'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { easeOut } from '@/utils/motion'
import { HeroTitle } from '@/components/HeroTitle'
import founderPhoto from '@/assets/foto.png'

const stagger = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.11, delayChildren: 0.15 } },
}

const rise = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
}

export function HeroSection() {
  const reduced = usePrefersReducedMotion()

  return (
    <section className="relative overflow-hidden px-4 pb-24 pt-10 sm:px-6 lg:px-8 lg:pb-32 lg:pt-14">
      <div className="mesh-hero pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-8 top-24 hidden h-[420px] w-[420px] rotate-12 rounded-[3rem] border border-accent-500/20 bg-accent-500/5 lg:block"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="grid gap-12 lg:grid-cols-2 lg:items-start lg:gap-16 xl:gap-20"
        >
          <div className="min-w-0 lg:py-4 lg:pr-4">
            <motion.div variants={rise}>
              <Badge tone="gold">Студия премиум-клининга</Badge>
            </motion.div>

            <HeroTitle variants={rise} />

            <motion.p
              variants={rise}
              className="mt-7 max-w-lg font-sans text-lg leading-relaxed text-surface-900/65"
            >
              Бережные протоколы для дорогих интерьеров, смета за минуту и личный контроль
              качества на каждом объекте.
            </motion.p>

            <motion.div variants={rise} className="mt-10 flex flex-wrap items-center gap-4">
              <Button type="button" onClick={() => scrollToSection('contact')}>
                Заказать уборку
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Link to="/pricing">
                <Button variant="secondary" type="button">
                  Тарифы и калькулятор
                </Button>
              </Link>
            </motion.div>

            <motion.dl
              variants={rise}
              className="mt-16 grid gap-4 border-t border-surface-200/80 pt-10 sm:grid-cols-3"
            >
              {heroStats.map((item, idx) => (
                <div
                  key={item.label}
                  className={`relative ${idx === 1 ? 'sm:border-x sm:border-surface-200/80 sm:px-6' : ''}`}
                >
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.24em] text-surface-900/45">
                    {item.label}
                  </dt>
                  <AnimatedStat
                    end={item.end}
                    decimals={item.decimals}
                    suffix={item.suffix}
                    useGrouping={item.useGrouping}
                    className="mt-2 font-display text-4xl font-medium text-brand-700"
                  />
                </div>
              ))}
            </motion.dl>
          </div>

          <motion.div
            variants={rise}
            className="flex w-full min-w-0 flex-col gap-5 lg:max-w-[480px] lg:justify-self-end"
          >
            <div className="relative shrink-0">
              <div
                className="absolute -left-4 top-8 z-0 hidden h-[calc(100%-2rem)] w-[calc(100%-1rem)] rounded-[2rem] border border-accent-500/35 bg-accent-500/8 lg:block"
                aria-hidden="true"
              />
              <div
                className="absolute -right-2 -top-2 z-0 h-20 w-20 rounded-full bg-brand-500/15 blur-2xl"
                aria-hidden="true"
              />

              <motion.div
                className="relative z-10 overflow-hidden rounded-[2rem] shadow-soft ring-1 ring-surface-200/90"
                initial={reduced ? false : { scale: 1.03, opacity: 0.92 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1, ease: easeOut, delay: 0.25 }}
              >
                <div className="relative aspect-[4/5] w-full sm:aspect-[5/6]">
                  <img
                    src={founderPhoto}
                    alt="Руководитель CleanSpace"
                    className="hero-portrait h-full w-full object-cover object-[50%_28%]"
                    width={640}
                    height={800}
                    fetchPriority="high"
                  />
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-brand-800/50 to-transparent"
                    aria-hidden="true"
                  />
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={reduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: easeOut, delay: 0.35 }}
            >
            <GlassPanel className="relative z-10 w-full p-5 sm:p-6">
              <Badge tone="gold">С вами на связи</Badge>
              <p className="mt-4 font-display text-2xl font-medium leading-tight text-surface-900 sm:text-3xl">
                Личный стандарт
                <span className="display-italic text-brand-600"> заботы</span>
              </p>
              <p className="mt-1 font-sans text-sm text-surface-900/55">
                Руководитель студии · CleanSpace
              </p>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-brand-800 px-4 py-4 text-surface-50">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-white/45">SLA выезда</p>
                  <p className="mt-1 font-display text-3xl font-medium">2ч 40м</p>
                </div>
                <div className="rounded-2xl border border-surface-200/80 bg-surface-50/90 px-4 py-4">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-surface-900/45">
                    Оценка клиентов
                  </p>
                  <p className="mt-1 font-display text-3xl font-medium text-brand-700">4.9</p>
                </div>
              </div>
              <p className="mt-4 border-l-2 border-accent-500/60 pl-3 font-display text-lg leading-snug text-surface-900/85">
                «Каждый объект — под моим вниманием до финальной приёмки.»
              </p>
            </GlassPanel>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
