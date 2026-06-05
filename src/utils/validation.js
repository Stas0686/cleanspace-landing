export function validateRequestForm({ name, phone, email, message }) {
  const errors = {}

  if (!name?.trim() || name.trim().length < 2) {
    errors.name = 'Укажите имя (минимум 2 символа)'
  }

  const phoneDigits = phone?.replace(/\D/g, '') ?? ''
  if (phoneDigits.length < 10) {
    errors.phone = 'Введите корректный номер телефона'
  }

  if (email?.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    errors.email = 'Некорректный email'
  }

  if (!message?.trim() || message.trim().length < 10) {
    errors.message = 'Опишите задачу (минимум 10 символов)'
  }

  return errors
}

export function isFormValid(errors) {
  return Object.keys(errors).length === 0
}

export function validateGameLeadForm({ name, phone, consent }) {
  const errors = {}

  if (!name?.trim() || name.trim().length < 2) {
    errors.name = 'Укажите имя (минимум 2 символа)'
  }

  const phoneDigits = phone?.replace(/\D/g, '') ?? ''
  if (phoneDigits.length < 10) {
    errors.phone = 'Введите корректный номер телефона'
  }

  if (!consent) {
    errors.consent = 'Необходимо согласие на обработку данных'
  }

  return errors
}
