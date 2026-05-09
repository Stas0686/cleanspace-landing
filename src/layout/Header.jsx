import { useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { useBodyScrollLock } from '@/hooks/useBodyScrollLock'
import { scrollToSection } from '@/utils/scroll'

const navLinkClass = ({ isActive }) =>
  `text-sm font-medium transition hover:text-brand-700 ${
    isActive ? 'text-brand-700' : 'text-surface-700'
  }`

const items = [
  { to: '/', label: 'Главная', end: true },
  { to: '/services', label: 'Услуги' },
  { to: '/pricing', label: 'Цены' },
  { to: '/contacts', label: 'Контакты' },
]

export function Header() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  useBodyScrollLock(open)

  const handleOrder = () => {
    setOpen(false)
    if (location.pathname === '/') {
      scrollToSection('contact')
    } else {
      navigate({ pathname: '/contacts', hash: 'request-form' })
    }
  }

  return (
    <header className="sticky top-0 z-40 border-b border-white/30 bg-white/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-brand-400 text-sm font-bold text-white shadow-soft">
            CS
          </div>
          <div className="leading-tight">
            <p className="font-display text-base font-semibold text-surface-900">
              CleanSpace
            </p>
            <p className="text-xs text-surface-500">Premium cleaning studio</p>
          </div>
          <Badge tone="brand" className="hidden sm:inline-flex">
            24/7
          </Badge>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {items.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={navLinkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button type="button" onClick={handleOrder} className="px-5 py-2.5 text-sm">
            Заказать уборку
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-surface-200/80 bg-white/80 text-surface-900 shadow-inner md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-white/40 bg-white/90 backdrop-blur-2xl md:hidden"
          >
            <div className="flex flex-col gap-2 px-4 py-4">
              {items.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `rounded-2xl px-4 py-3 text-base font-semibold ${
                      isActive ? 'bg-brand-500/10 text-brand-800' : 'text-surface-800'
                    }`
                  }
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </NavLink>
              ))}
              <Button type="button" className="mt-2 w-full" onClick={handleOrder}>
                Заказать уборку
              </Button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
