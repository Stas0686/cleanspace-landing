import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'

const columns = [
  {
    title: 'Компания',
    links: [
      { to: '/#about', label: 'О нас' },
      { to: '/services', label: 'Услуги' },
      { to: '/pricing', label: 'Тарифы' },
    ],
  },
  {
    title: 'Клиентам',
    links: [
      { to: '/contacts', label: 'Контакты' },
      { to: '/#faq', label: 'FAQ' },
      { to: '/#gallery', label: 'Галерея' },
    ],
  },
]

export function Footer() {
  return (
    <footer className="border-t border-surface-200/80 bg-surface-900 text-surface-100">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10 font-display text-sm font-bold text-white">
              CS
            </div>
            <div>
              <p className="font-display text-lg font-semibold">CleanSpace</p>
              <p className="text-xs text-white/60">Клининг премиум‑класса</p>
            </div>
          </div>
          <p className="text-sm text-white/70">
            Процессный подход, прозрачные сметы и команда, которая уважает ваш интерьер.
          </p>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
              {col.title}
            </p>
            <ul className="mt-4 space-y-3 text-sm">
              {col.links.map((link) => (
                <li key={link.to + link.label}>
                  <Link
                    to={link.to}
                    className="text-white/75 transition hover:text-white hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
            Связь
          </p>
          <ul className="mt-4 space-y-4 text-sm text-white/80">
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" />
              <a href="tel:+78001234567" className="hover:text-white">
                +7 (800) 123‑45‑67
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" />
              <a href="mailto:hello@cleanspace.studio" className="hover:text-white">
                hello@cleanspace.studio
              </a>
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" />
              <span>Москва, наб. Серебрякова, 12</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-xs text-white/50">
        © {new Date().getFullYear()} CleanSpace. Все права защищены.
      </div>
    </footer>
  )
}
