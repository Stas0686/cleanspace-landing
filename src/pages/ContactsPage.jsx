import { DocumentHead } from '@/components/DocumentHead'
import { ContactSection } from '@/sections/ContactSection'

export function ContactsPage() {
  return (
    <>
      <DocumentHead
        title="Контакты — CleanSpace"
        description="Телефон, email и форма заявки. Ответим за 15 минут в рабочее время."
      />
      <div className="pt-6 sm:pt-10">
        <ContactSection />
      </div>
    </>
  )
}
