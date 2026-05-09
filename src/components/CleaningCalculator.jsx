import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Calculator } from 'lucide-react'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { calculatorPresets } from '@/data/pricing'
import { estimateCleaningPrice } from '@/utils/pricingCalc'

export function CleaningCalculator() {
  const [area, setArea] = useState(55)
  const [rooms, setRooms] = useState(2)
  const [typeId, setTypeId] = useState('general')

  const price = useMemo(
    () => estimateCleaningPrice(area, rooms, typeId),
    [area, rooms, typeId]
  )

  const formatted = new Intl.NumberFormat('ru-RU').format(price)

  return (
    <GlassPanel className="relative overflow-hidden p-6 sm:p-8">
      <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand-400/25 blur-3xl" />
      <div className="relative space-y-6">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-500/15 text-brand-800">
            <Calculator className="h-5 w-5" />
          </div>
          <div>
            <p className="font-display text-lg font-semibold text-surface-900">
              Калькулятор стоимости
            </p>
            <p className="text-sm text-surface-600">
              Ориентировочная оценка без выезда менеджера
            </p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="text-sm font-medium text-surface-900" htmlFor="calc-area">
              Площадь, м²
            </label>
            <input
              id="calc-area"
              type="number"
              min={20}
              max={500}
              value={area}
              onChange={(e) => setArea(Number(e.target.value))}
              className="mt-2 w-full rounded-2xl border border-surface-200/80 bg-white/90 px-4 py-3 text-sm shadow-inner outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-500/20"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-surface-900" htmlFor="calc-rooms">
              Комнат
            </label>
            <input
              id="calc-rooms"
              type="number"
              min={1}
              max={8}
              value={rooms}
              onChange={(e) => setRooms(Number(e.target.value))}
              className="mt-2 w-full rounded-2xl border border-surface-200/80 bg-white/90 px-4 py-3 text-sm shadow-inner outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-500/20"
            />
          </div>
        </div>

        <div>
          <p className="text-sm font-medium text-surface-900">Тип уборки</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {calculatorPresets.types.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTypeId(t.id)}
                className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wide ring-1 transition ${
                  typeId === t.id
                    ? 'bg-surface-900 text-white ring-surface-900'
                    : 'bg-white/80 text-surface-700 ring-surface-200 hover:bg-white'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          key={formatted}
          initial={{ opacity: 0.5, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl bg-gradient-to-r from-brand-600/90 to-brand-500/90 p-5 text-white shadow-soft"
        >
          <p className="text-xs uppercase tracking-[0.2em] text-white/80">
            Итого ориентир
          </p>
          <p className="mt-2 font-display text-3xl font-semibold">
            от {formatted} <span className="text-lg font-medium">₽</span>
          </p>
          <p className="mt-2 text-sm text-white/85">
            Финальная смета после короткого брифинга. Налоги и логистика уже включены.
          </p>
        </motion.div>
      </div>
    </GlassPanel>
  )
}
