import { DocumentHead } from '@/components/DocumentHead'
import { HeroSection } from '@/sections/HeroSection'
import { AboutSection } from '@/sections/AboutSection'
import { ServicesSection } from '@/sections/ServicesSection'
import { PricingSection } from '@/sections/PricingSection'
import { GamePromoSection } from '@/sections/GamePromoSection'
import { ReviewsSection } from '@/sections/ReviewsSection'
import { GallerySection } from '@/sections/GallerySection'
import { FAQSection } from '@/sections/FAQSection'
import { ContactSection } from '@/sections/ContactSection'

export function HomePage() {
  return (
    <>
      <DocumentHead
        title="CleanSpace — профессиональный клининг"
        description="Премиальный клининг квартир и офисов: смета онлайн, контроль качества и бережный сервис."
      />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <PricingSection />
      <GamePromoSection />
      <ReviewsSection />
      <GallerySection />
      <FAQSection />
      <ContactSection />
    </>
  )
}
