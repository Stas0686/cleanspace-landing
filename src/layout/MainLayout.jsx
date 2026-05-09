import { Outlet } from 'react-router-dom'
import { Header } from '@/layout/Header'
import { Footer } from '@/layout/Footer'
import { ScrollToTopFab } from '@/components/ScrollToTopFab'
import { ToastViewport } from '@/components/ToastViewport'
import { ScrollRestoration } from '@/components/ScrollRestoration'
import { ScrollToHash } from '@/components/ScrollToHash'

export function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-surface-50 via-white to-surface-50">
      <ScrollRestoration />
      <ScrollToHash />
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <ScrollToTopFab />
      <ToastViewport />
    </div>
  )
}
