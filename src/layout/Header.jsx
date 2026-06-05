import { useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { useBodyScrollLock } from '@/hooks/useBodyScrollLock'
import { useScrolled } from '@/hooks/useScrolled'
import { scrollToSection } from '@/utils/scroll'

const navLinkClass = ({ isActive }) =>
  `relative text-sm font-medium tracking-wide transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-accent-500 after:transition-all hover:after:w-full ${
    isActive
      ? 'text-brand-700 after:w-full'
      : 'text-surface-900/65 hover:text-brand-700'
  }`

const items = [
  { to: '/', label: 'Главная', end: true },
  { to: '/services', label: 'Услуги' },
  { to: '/pricing', label: 'Цены' },
  { to: '/game', label: 'Игра' },
  { to: '/contacts', label: 'Контакты' },
]

export function Header() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const scrolled = useScrolled()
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
    <header
      className={`fixed inset-x-0 top-0 z-[90] border-b backdrop-blur-2xl transition-[padding,box-shadow,background-color] duration-300 supports-[backdrop-filter]:bg-surface-50/80 ${
        scrolled
          ? 'border-surface-200/80 bg-surface-50/95 shadow-[0_8px_28px_rgba(28,25,23,0.08)]'
          : 'border-surface-200/50 bg-surface-50/90 shadow-[0_4px_20px_rgba(28,25,23,0.04)]'
      }`}
    >
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between px-4 transition-[padding] duration-300 sm:px-6 lg:px-8 ${
          scrolled ? 'py-3' : 'py-5'
        }`}
      >
        <Link
          to="/"
          className="group flex items-center gap-3.5"
          onClick={() => setOpen(false)}
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-600 font-display text-lg font-semibold text-surface-50 shadow-lift ring-1 ring-accent-500/25 transition group-hover:bg-brand-700">
            CS
          </div>
          <div className="leading-tight">
            <p className="font-display text-xl font-medium tracking-tight text-surface-900">
              CleanSpace
            </p>
            <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-surface-900/45">
              Premium studio
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-10 md:flex">
          {items.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={navLinkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button type="button" onClick={handleOrder} className="px-6 py-2.5 text-sm">
            Заказать уборку
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-surface-200/90 bg-white/60 text-surface-900 md:hidden"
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
            className="border-t border-surface-200/60 bg-surface-50/95 backdrop-blur-2xl md:hidden"
          >
            <motion.div
              initial="hidden"
              animate="show"
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.05 } },
              }}
              className="flex flex-col gap-1 px-4 py-4"
            >
              {items.map((item) => (
                <motion.div
                  key={item.to}
                  variants={{
                    hidden: { opacity: 0, x: -8 },
                    show: { opacity: 1, x: 0 },
                  }}
                >
                  <NavLink
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      `block rounded-xl px-4 py-3.5 font-sans text-base font-medium ${
                        isActive
                          ? 'bg-brand-500/10 text-brand-800'
                          : 'text-surface-900/80'
                      }`
                    }
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </NavLink>
                </motion.div>
              ))}
              <motion.div
                variants={{
                  hidden: { opacity: 0, x: -8 },
                  show: { opacity: 1, x: 0 },
                }}
              >
                <Button type="button" className="mt-3 w-full" onClick={handleOrder}>
                  Заказать уборку
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
