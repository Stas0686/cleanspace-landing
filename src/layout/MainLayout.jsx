import { Header } from '@/layout/Header'
import { Footer } from '@/layout/Footer'
import { ScrollToTopFab } from '@/components/ScrollToTopFab'
import { ToastViewport } from '@/components/ToastViewport'
import { ScrollRestoration } from '@/components/ScrollRestoration'
import { ScrollToHash } from '@/components/ScrollToHash'
import { ScrollProgress } from '@/components/ScrollProgress'
import { PageTransition } from '@/components/PageTransition'
import { CustomCursor } from '@/components/CustomCursor'

export function MainLayout() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden bg-surface-50">
      <div className="page-grain" aria-hidden="true" />
      <div
        className="pointer-events-none fixed -right-32 top-0 h-[520px] w-[520px] rounded-full bg-accent-500/12 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed -left-40 bottom-20 h-96 w-96 rounded-full bg-brand-500/10 blur-3xl"
        aria-hidden="true"
      />
      <ScrollRestoration />
      <ScrollToHash />
      <ScrollProgress />
      <CustomCursor />
      <Header />
      <main className="relative flex-1 pt-[var(--header-height)]">
        <PageTransition />
      </main>
      <Footer />
      <ScrollToTopFab />
      <ToastViewport />
    </div>
  )
}
