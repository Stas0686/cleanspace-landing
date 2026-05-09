import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { faqItems } from '@/data/faq'

export function FAQSection() {
  const [openId, setOpenId] = useState(faqItems[0]?.id)

  return (
    <section id="faq" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          eyebrow="FAQ"
          title="Отвечаем до старта работ"
          subtitle="Если не нашли ответ — напишите в чат на странице контактов, мы подключим менеджера."
        />

        <div className="space-y-3">
          {faqItems.map((item, index) => {
            const open = openId === item.id
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: index * 0.04, duration: 0.35 }}
              >
                <GlassPanel className="overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenId(open ? null : item.id)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    aria-expanded={open}
                  >
                    <span className="font-semibold text-surface-900">
                      {item.question}
                    </span>
                    <motion.span
                      animate={{ rotate: open ? 180 : 0 }}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/80 text-surface-700 ring-1 ring-surface-200/80"
                    >
                      <ChevronDown className="h-4 w-4" />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {open ? (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28 }}
                      >
                        <p className="border-t border-white/50 px-5 pb-5 pt-3 text-sm leading-relaxed text-surface-600">
                          {item.answer}
                        </p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </GlassPanel>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
