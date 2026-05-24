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
    <footer className="relative mt-8 border-t border-surface-200/60 bg-brand-800 text-surface-100">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(196,165,116,0.12),_transparent_60%)]"
        aria-hidden="true"
      />
      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div className="space-y-5 lg:col-span-1">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent-500/20 font-display text-lg font-medium text-accent-400 ring-1 ring-accent-500/30">
              CS
            </div>
            <div>
              <p className="font-display text-2xl font-medium">CleanSpace</p>
              <p className="text-[10px] uppercase tracking-[0.22em] text-white/40">
                Клининг премиум‑класса
              </p>
            </div>
          </div>
          <p className="max-w-xs font-sans text-sm leading-relaxed text-white/65">
            Процессный подход, прозрачные сметы и команда, которая уважает ваш интерьер.
          </p>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-accent-400/80">
              {col.title}
            </p>
            <ul className="mt-5 space-y-3 font-sans text-sm">
              {col.links.map((link) => (
                <li key={link.to + link.label}>
                  <Link
                    to={link.to}
                    className="text-white/70 transition hover:text-accent-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-accent-400/80">
            Связь
          </p>
          <ul className="mt-5 space-y-4 font-sans text-sm text-white/75">
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" strokeWidth={1.5} />
              <a href="tel:+78001234567" className="hover:text-accent-400">
                +7 (800) 123‑45‑67
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" strokeWidth={1.5} />
              <a href="mailto:hello@cleanspace.studio" className="hover:text-accent-400">
                hello@cleanspace.studio
              </a>
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" strokeWidth={1.5} />
              <span>Москва, наб. Серебрякова, 12</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="relative border-t border-white/8 py-7 text-center font-sans text-xs text-white/40">
        © {new Date().getFullYear()} CleanSpace. Все права защищены.
      </div>
    </footer>
  )
}
