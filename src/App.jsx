import { Routes, Route } from 'react-router-dom'
import { MainLayout } from '@/layout/MainLayout'
import { HomePage } from '@/pages/HomePage'
import { ServicesPage } from '@/pages/ServicesPage'
import { PricingPage } from '@/pages/PricingPage'
import { ContactsPage } from '@/pages/ContactsPage'
import { GamePage } from '@/pages/GamePage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { PageLoader } from '@/components/PageLoader'
import { useInitialLoader } from '@/hooks/useInitialLoader'

export default function App() {
  const loading = useInitialLoader()

  return (
    <>
      <PageLoader show={loading} />
      {!loading ? (
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/contacts" element={<ContactsPage />} />
            <Route path="/game" element={<GamePage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      ) : null}
    </>
  )
}
