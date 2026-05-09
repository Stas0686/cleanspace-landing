import { motion } from 'framer-motion'
import { ArrowRight, Shield, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { heroStats } from '@/data/stats'
import { scrollToSection } from '@/utils/scroll'

export function HeroSection() {
  return (
    <section className="relative overflow-hidden px-4 pb-20 pt-12 sm:px-6 lg:px-8 lg:pb-28 lg:pt-16">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(45,212,191,0.18),_transparent_55%),radial-gradient(circle_at_20%_20%,_rgba(14,165,233,0.12),_transparent_40%)]" />
      <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-brand-400/30 blur-3xl" />
      <div className="pointer-events-none absolute -left-20 bottom-0 h-64 w-64 rounded-full bg-sky-300/25 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-brand-800 shadow-glass backdrop-blur-xl"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Новый стандарт чистоты
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05, duration: 0.55 }}
            className="mt-6 font-display text-4xl font-semibold leading-tight tracking-tight text-surface-900 sm:text-5xl lg:text-6xl"
          >
            Клининг, который{' '}
            <span className="bg-gradient-to-r from-brand-600 to-sky-500 bg-clip-text text-transparent">
              чувствуется
            </span>{' '}
            с порога
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, duration: 0.55 }}
            className="mt-6 max-w-xl text-lg text-surface-700"
          >
            Процессы уровня SaaS: смета за минуту, супервайзер на линии и бережный
            протокол для дорогих поверхностей.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18, duration: 0.55 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <Button type="button" onClick={() => scrollToSection('contact')}>
              Заказать уборку
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Link to="/pricing">
              <Button variant="secondary" type="button" className="border-dashed">
                Смотреть тарифы
              </Button>
            </Link>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24, duration: 0.55 }}
            className="mt-12 grid gap-6 sm:grid-cols-3"
          >
            {heroStats.map((item, idx) => (
              <div
                key={item.label}
                className="rounded-2xl bg-white/60 p-4 shadow-glass ring-1 ring-white/60 backdrop-blur-lg"
              >
                <dt className="text-xs uppercase tracking-wide text-surface-500">
                  {item.label}
                </dt>
                <dd className="mt-2 font-display text-2xl font-semibold text-surface-900">
                  {item.value}
                </dd>
                {idx === 0 ? (
                  <Badge tone="slate" className="mt-3">
                    live ops
                  </Badge>
                ) : null}
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.6 }}
          className="relative"
        >
          <GlassPanel className="relative overflow-hidden p-6 sm:p-8">
            <div className="absolute inset-0 bg-gradient-to-br from-brand-500/10 via-transparent to-sky-400/10" />
            <div className="relative space-y-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-700">
                    Сегодня в работе
                  </p>
                  <p className="mt-2 font-display text-2xl font-semibold text-surface-900">
                    18 активных бригад
                  </p>
                </div>
                <div className="rounded-2xl bg-white/80 p-3 shadow-inner ring-1 ring-white/70">
                  <Shield className="h-6 w-6 text-brand-600" />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-surface-900 p-4 text-white shadow-soft">
                  <p className="text-xs text-white/60">SLA на выезд</p>
                  <p className="mt-2 font-display text-3xl font-semibold">2ч 40м</p>
                  <p className="mt-1 text-xs text-emerald-200/90">
                    −18% к прошлой неделе
                  </p>
                </div>
                <div className="rounded-2xl border border-white/60 bg-white/70 p-4 backdrop-blur-md">
                  <p className="text-xs text-surface-500">NPS клиентов</p>
                  <p className="mt-2 font-display text-3xl font-semibold text-surface-900">
                    68
                  </p>
                  <p className="mt-1 text-xs text-brand-700">стабильно 3 месяца</p>
                </div>
              </div>
              <div className="rounded-2xl border border-dashed border-brand-400/40 bg-brand-500/5 p-4">
                <p className="text-sm text-surface-800">
                  «Мы не просто моем полы — закрываем чек-лист из 120 пунктов и фиксируем
                  результат фотоотчётом.»
                </p>
                <p className="mt-3 text-xs font-semibold text-brand-800">
                  — Служба контроля CleanSpace
                </p>
              </div>
            </div>
          </GlassPanel>
        </motion.div>
      </div>
    </section>
  )
}
