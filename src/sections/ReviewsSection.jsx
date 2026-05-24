import { motion } from 'framer-motion'
import { Quote, Star } from 'lucide-react'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { reviews } from '@/data/reviews'

export function ReviewsSection() {
  return (
    <section id="reviews" className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Отзывы"
          title="Нас рекомендуют тем, кому важна репутация"
          subtitle="Реальные истории от жильцов, офис-менеджеров и дизайнеров интерьера."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: index * 0.07, duration: 0.45 }}
            >
              <GlassPanel className="flex h-full flex-col p-7 transition hover:shadow-soft">
                <div className="flex items-center justify-between gap-3">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${review.avatarColor} text-sm font-bold text-white shadow-soft`}
                  >
                    {review.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')}
                  </div>
                  <Quote className="h-6 w-6 text-brand-500/40" />
                </div>
                <div className="mt-4 flex gap-1">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="mt-4 flex-1 text-sm text-surface-700">{review.text}</p>
                <div className="mt-6 border-t border-surface-200/80 pt-4 text-sm">
                  <p className="font-semibold text-surface-900">{review.name}</p>
                  <p className="text-surface-500">
                    {review.role} · {review.city}
                  </p>
                </div>
              </GlassPanel>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
