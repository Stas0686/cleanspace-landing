import { DocumentHead } from '@/components/DocumentHead'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { CleaningGame } from '@/game/CleaningGame'

export function GamePage() {
  return (
    <>
      <DocumentHead
        title="CleanSpace Challenge — игра и скидка на уборку"
        description="Интерактивная игра CleanSpace: уберите комнату за 30 секунд и получите скидку до 15% на первую уборку."
      />
      <section className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-3xl">
          <SectionHeading
            eyebrow="CleanSpace Challenge"
            title="Создайте чистое пространство"
            subtitle="Уберите комнату, заберите промокод и оставьте заявку — мы свяжемся в течение 15 минут."
          />
          <CleaningGame />
        </div>
      </section>
    </>
  )
}
