import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, X, AlertCircle } from 'lucide-react'
import { useToast } from '@/hooks/useToast'

export function ToastViewport() {
  const { toasts, dismissToast } = useToast()

  return (
    <div
      className="pointer-events-none fixed bottom-6 right-6 z-[100] flex w-full max-w-sm flex-col gap-3 px-4 sm:px-0"
      aria-live="polite"
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            layout
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            className="pointer-events-auto"
          >
            <div
              className={`flex items-start gap-3 rounded-2xl border px-4 py-3 shadow-soft backdrop-blur-xl ${
                toast.variant === 'error'
                  ? 'border-red-200/80 bg-red-50/95 text-red-900'
                  : 'border-white/50 bg-white/95 text-surface-900'
              }`}
            >
              {toast.variant === 'error' ? (
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
              ) : (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
              )}
              <p className="flex-1 text-sm font-medium leading-snug">{toast.message}</p>
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                className="rounded-lg p-1 text-surface-500 transition hover:bg-surface-100 hover:text-surface-900"
                aria-label="Закрыть уведомление"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
