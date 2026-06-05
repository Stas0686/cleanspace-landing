const SPACE_LABELS = {
  apartment: 'Квартира / дом',
  office: 'Офис / коммерция',
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function formatLeadMessage(body) {
  const space = SPACE_LABELS[body.spaceType] || body.spaceType || '—'
  const lines = [
    '<b>🧹 Новая заявка CleanSpace</b>',
    '',
    `<b>Источник:</b> ${escapeHtml(body.source || 'site')}`,
    `<b>Имя:</b> ${escapeHtml(body.name)}`,
    `<b>Телефон:</b> ${escapeHtml(body.phone)}`,
    `<b>Тип:</b> ${escapeHtml(space)}`,
  ]

  if (body.promoCode) {
    lines.push(`<b>Промокод:</b> ${escapeHtml(body.promoCode)}`)
  }
  if (body.discount) {
    lines.push(`<b>Скидка:</b> ${escapeHtml(body.discount)}%`)
  }
  if (body.score) {
    lines.push(`<b>Результат игры:</b> ${escapeHtml(body.score)}%`)
  }
  if (body.message) {
    lines.push('', escapeHtml(body.message))
  }

  return lines.join('\n')
}

function formatPlainText(body) {
  const space = SPACE_LABELS[body.spaceType] || body.spaceType || '—'
  return [
    'Новая заявка CleanSpace',
    '',
    `Источник: ${body.source || 'site'}`,
    `Имя: ${body.name}`,
    `Телефон: ${body.phone}`,
    `Тип: ${space}`,
    body.promoCode ? `Промокод: ${body.promoCode}` : null,
    body.discount ? `Скидка: ${body.discount}%` : null,
    body.score ? `Результат игры: ${body.score}%` : null,
    body.message ? `\n${body.message}` : null,
  ]
    .filter(Boolean)
    .join('\n')
}

async function sendTelegram(text) {
  const token = process.env.TELEGRAM_BOT_TOKEN
  const chatId = process.env.TELEGRAM_CHAT_ID
  if (!token || !chatId) return { ok: false, skipped: true }

  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      parse_mode: 'HTML',
    }),
  })

  if (!res.ok) {
    const err = await res.text()
    throw new Error(`Telegram: ${err}`)
  }

  return { ok: true }
}

async function sendEmail(subject, text) {
  const host = process.env.SMTP_HOST || 'smtp.mail.ru'
  const port = Number(process.env.SMTP_PORT || 465)
  const user = process.env.SMTP_USER
  const pass = process.env.SMTP_PASS
  const to = process.env.LEAD_EMAIL || 'tat.ngs@mail.ru'

  if (!user || !pass) return { ok: false, skipped: true }

  const nodemailer = await import('nodemailer')
  const transporter = nodemailer.default.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  })

  await transporter.sendMail({
    from: `"CleanSpace" <${user}>`,
    to,
    subject,
    text,
  })

  return { ok: true }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' })
    return
  }

  const body = req.body || {}
  const { name, phone } = body

  if (!name?.trim() || !phone?.trim()) {
    res.status(400).json({ error: 'Name and phone are required' })
    return
  }

  const phoneDigits = phone.replace(/\D/g, '')
  if (phoneDigits.length < 10) {
    res.status(400).json({ error: 'Invalid phone' })
    return
  }

  const html = formatLeadMessage(body)
  const plain = formatPlainText(body)
  const subject =
    body.source === 'game'
      ? `CleanSpace Challenge — ${name.trim()} (${body.promoCode || 'без промокода'})`
      : `Заявка CleanSpace — ${name.trim()}`

  const results = []

  try {
    const tg = await sendTelegram(html)
    if (tg.ok) results.push('telegram')
  } catch (error) {
    console.error(error)
    res.status(502).json({ error: 'Telegram delivery failed' })
    return
  }

  try {
    const mail = await sendEmail(subject, plain)
    if (mail.ok) results.push('email')
  } catch (error) {
    console.error(error)
    if (!results.length) {
      res.status(502).json({ error: 'Email delivery failed' })
      return
    }
  }

  if (!results.length) {
    res.status(503).json({
      error: 'Lead delivery is not configured. Set TELEGRAM_BOT_TOKEN or SMTP credentials.',
    })
    return
  }

  res.status(200).json({ ok: true, delivered: results })
}
