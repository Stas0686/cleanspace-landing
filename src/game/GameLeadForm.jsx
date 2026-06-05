import { useState } from 'react'
import { motion } from 'framer-motion'
import { Copy, Loader2, Send } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { useToast } from '@/hooks/useToast'
import { submitLead } from '@/utils/submitLead'
import { isFormValid, validateGameLeadForm } from '@/utils/validation'

const inputClass =
  'mt-2 w-full rounded-2xl border border-surface-200/80 bg-white/80 px-4 py-3 text-sm text-surface-900 shadow-inner shadow-surface-200/40 outline-none transition placeholder:text-surface-400 focus:border-brand-400 focus:ring-2 focus:ring-brand-500/20'

export function GameLeadForm({ progress, discount, promoCode, onSubmitted }) {
  const { showToast } = useToast()
  const [values, setValues] = useState({
    name: '',
    phone: '',
    spaceType: 'apartment',
    consent: false,
  })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  const onChange = (field) => (e) => {
    const value = field === 'consent' ? e.target.checked : e.target.value
    setValues((v) => ({ ...v, [field]: value }))
    setErrors((er) => ({ ...er, [field]: undefined }))
  }

  const copyPromo = async () => {
    try {
      await navigator.clipboard.writeText(promoCode)
      showToast('Промокод скопирован')
    } catch {
      showToast('Скопируйте промокод вручную', 'error')
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const nextErrors = validateGameLeadForm(values)
    setErrors(nextErrors)
    if (!isFormValid(nextErrors)) {
      showToast('Проверьте поля формы', 'error')
      return
    }

    setSubmitting(true)
    try {
      await submitLead({
        name: values.name.trim(),
        phone: values.phone.trim(),
        spaceType: values.spaceType,
        promoCode,
        score: progress,
        discount,
        source: 'game',
        message: `CleanSpace Challenge — скидка ${discount}%, промокод ${promoCode}`,
      })
      showToast('Заявка отправлена! Мы свяжемся с вами в течение 15 минут.')
      onSubmitted?.()
    } catch {
      showToast(
        'Не удалось отправить автоматически. Напишите нам в Telegram @tat_spb_nsk',
        'error',
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <GlassPanel className="p-6 sm:p-8">
      <div className="mb-6 space-y-3 text-center sm:text-left">
        <p className="font-display text-3xl font-medium text-surface-900 sm:text-4xl">
          {progress}% чистоты
        </p>
        <p className="font-sans text-surface-900/65">
          Ваша скидка на первую уборку:{' '}
          <span className="font-semibold text-brand-700">{discount}%</span>
        </p>
        <button
          type="button"
          onClick={copyPromo}
          className="inline-flex items-center gap-2 rounded-2xl bg-brand-600/10 px-4 py-2 font-mono text-sm font-semibold tracking-wider text-brand-700 ring-1 ring-brand-500/20 transition hover:bg-brand-600/15"
        >
          {promoCode}
          <Copy className="h-4 w-4" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="game-name" className="text-sm font-medium text-surface-900">
              Имя
            </label>
            <input
              id="game-name"
              name="name"
              autoComplete="name"
              value={values.name}
              onChange={onChange('name')}
              className={inputClass}
              placeholder="Как к вам обращаться"
            />
            {errors.name ? <p className="mt-1 text-xs text-red-600">{errors.name}</p> : null}
          </div>
          <div>
            <label htmlFor="game-phone" className="text-sm font-medium text-surface-900">
              Телефон
            </label>
            <input
              id="game-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              value={values.phone}
              onChange={onChange('phone')}
              className={inputClass}
              placeholder="+7 (___) ___-__-__"
            />
            {errors.phone ? <p className="mt-1 text-xs text-red-600">{errors.phone}</p> : null}
          </div>
        </div>

        <div>
          <label htmlFor="game-space" className="text-sm font-medium text-surface-900">
            Тип пространства
          </label>
          <select
            id="game-space"
            name="spaceType"
            value={values.spaceType}
            onChange={onChange('spaceType')}
            className={inputClass}
          >
            <option value="apartment">Квартира / дом</option>
            <option value="office">Офис / коммерция</option>
          </select>
        </div>

        <label className="flex items-start gap-3 text-sm text-surface-900/70">
          <input
            type="checkbox"
            checked={values.consent}
            onChange={onChange('consent')}
            className="mt-1 h-4 w-4 rounded border-surface-300 text-brand-600 focus:ring-brand-500/30"
          />
          <span>
            Согласен на обработку персональных данных для связи по заявке
            {errors.consent ? (
              <span className="mt-1 block text-xs text-red-600">{errors.consent}</span>
            ) : null}
          </span>
        </label>

        <motion.div whileHover={{ scale: submitting ? 1 : 1.01 }} whileTap={{ scale: submitting ? 1 : 0.99 }}>
          <Button type="submit" className="w-full sm:w-auto" disabled={submitting}>
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Отправляем...
              </>
            ) : (
              <>
                <Send className="h-4 w-4" />
                Забрать скидку и заказать уборку
              </>
            )}
          </Button>
        </motion.div>
      </form>
    </GlassPanel>
  )
}
