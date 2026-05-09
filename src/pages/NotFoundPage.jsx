import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Home, SearchX } from 'lucide-react'
import { DocumentHead } from '@/components/DocumentHead'
import { Button } from '@/components/ui/Button'

export function NotFoundPage() {
  return (
    <>
      <DocumentHead
        title="Страница не найдена — CleanSpace"
        description="Запрашиваемая страница не существует."
      />
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 py-24 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45 }}
          className="max-w-md rounded-[2rem] border border-white/60 bg-white/80 p-10 shadow-glass backdrop-blur-xl"
        >
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-500/15 text-brand-800">
            <SearchX className="h-7 w-7" />
          </div>
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.25em] text-brand-700">
            404
          </p>
          <h1 className="mt-3 font-display text-2xl font-semibold text-surface-900">
            Такой страницы нет
          </h1>
          <p className="mt-3 text-sm text-surface-600">
            Возможно, ссылка устарела. Вернитесь на главную или откройте раздел с
            услугами.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/">
              <Button type="button">
                <Home className="h-4 w-4" />
                На главную
              </Button>
            </Link>
            <Link to="/services">
              <Button type="button" variant="secondary">
                Услуги
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </>
  )
}
