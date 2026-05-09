import { DocumentHead } from '@/components/DocumentHead'
import { PricingSection } from '@/sections/PricingSection'

export function PricingPage() {
  return (
    <>
      <DocumentHead
        title="Цены и калькулятор — CleanSpace"
        description="Тарифы Light, Pro и Elite, онлайн-калькулятор уборки и корпоративные условия."
      />
      <div className="pt-6 sm:pt-10">
        <PricingSection />
      </div>
    </>
  )
}
