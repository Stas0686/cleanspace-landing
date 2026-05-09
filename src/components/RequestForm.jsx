import { useState } from 'react'
import { motion } from 'framer-motion'
import { Loader2, Send } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { useToast } from '@/hooks/useToast'
import { validateRequestForm, isFormValid } from '@/utils/validation'

const initial = {
  name: '',
  phone: '',
  email: '',
  message: '',
}

export function RequestForm({ id = 'request-form', compact = false }) {
  const { showToast } = useToast()
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  const onChange = (field) => (e) => {
    setValues((v) => ({ ...v, [field]: e.target.value }))
    setErrors((er) => ({ ...er, [field]: undefined }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const nextErrors = validateRequestForm(values)
    setErrors(nextErrors)
    if (!isFormValid(nextErrors)) {
      showToast('Проверьте поля формы', 'error')
      return
    }
    setSubmitting(true)
    await new Promise((r) => setTimeout(r, 900))
    setSubmitting(false)
    setValues(initial)
    showToast('Заявка отправлена. Мы свяжемся с вами в течение 15 минут.')
  }

  const inputClass =
    'mt-2 w-full rounded-2xl border border-surface-200/80 bg-white/80 px-4 py-3 text-sm text-surface-900 shadow-inner shadow-surface-200/40 outline-none transition placeholder:text-surface-400 focus:border-brand-400 focus:ring-2 focus:ring-brand-500/20'

  const wrap = (child) =>
    compact ? (
      child
    ) : (
      <GlassPanel className="p-6 sm:p-8">
        <div className="space-y-6">{child}</div>
      </GlassPanel>
    )

  return wrap(
    <form id={id} onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className="text-sm font-medium text-surface-900">
            Имя
          </label>
          <input
            id={`${id}-name`}
            name="name"
            autoComplete="name"
            value={values.name}
            onChange={onChange('name')}
            className={inputClass}
            placeholder="Как к вам обращаться"
          />
          {errors.name ? (
            <p className="mt-1 text-xs text-red-600">{errors.name}</p>
          ) : null}
        </div>
        <div>
          <label htmlFor={`${id}-phone`} className="text-sm font-medium text-surface-900">
            Телефон
          </label>
          <input
            id={`${id}-phone`}
            name="phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={onChange('phone')}
            className={inputClass}
            placeholder="+7 (___) ___-__-__"
          />
          {errors.phone ? (
            <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
          ) : null}
        </div>
      </div>
      <div>
        <label htmlFor={`${id}-email`} className="text-sm font-medium text-surface-900">
          Email <span className="font-normal text-surface-500">(необязательно)</span>
        </label>
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={onChange('email')}
          className={inputClass}
          placeholder="you@company.com"
        />
        {errors.email ? (
          <p className="mt-1 text-xs text-red-600">{errors.email}</p>
        ) : null}
      </div>
      <div>
        <label htmlFor={`${id}-message`} className="text-sm font-medium text-surface-900">
          Задача
        </label>
        <textarea
          id={`${id}-message`}
          name="message"
          rows={compact ? 3 : 4}
          value={values.message}
          onChange={onChange('message')}
          className={`${inputClass} resize-none`}
          placeholder="Площадь, тип уборки, желаемое время"
        />
        {errors.message ? (
          <p className="mt-1 text-xs text-red-600">{errors.message}</p>
        ) : null}
      </div>
      <motion.div
        whileHover={{ scale: submitting ? 1 : 1.01 }}
        whileTap={{ scale: submitting ? 1 : 0.99 }}
      >
        <Button type="submit" className="w-full sm:w-auto" disabled={submitting}>
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Отправляем...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              Отправить заявку
            </>
          )}
        </Button>
      </motion.div>
    </form>
  )
}
