import { useState } from 'react'
import { motion } from 'framer-motion'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Badge } from '@/components/ui/Badge'
import { galleryPairs } from '@/data/gallery'

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&h=600&fit=crop&q=80'

function GalleryImage({ src, alt, className }) {
  const [currentSrc, setCurrentSrc] = useState(src)

  return (
    <img
      src={currentSrc}
      alt={alt}
      className={className}
      loading="lazy"
      decoding="async"
      onError={() => {
        if (currentSrc !== FALLBACK_IMAGE) setCurrentSrc(FALLBACK_IMAGE)
      }}
    />
  )
}

export function GallerySection() {
  return (
    <section id="gallery" className="section-band px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Галерея"
          title="До / После — без фильтров"
          subtitle="Реальные объекты команды CleanSpace. Съёмка на телефон супервайзера сразу после приёмки."
        />

        <div className="space-y-12">
          {galleryPairs.map((pair, index) => (
            <motion.div
              key={pair.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: index * 0.05, duration: 0.5 }}
              className="grid gap-6 lg:grid-cols-2"
            >
              <figure className="group relative overflow-hidden rounded-[2rem] border border-white/60 bg-surface-200/40 shadow-soft">
                <GalleryImage
                  src={pair.before}
                  alt={`${pair.title} — до`}
                  className="h-72 w-full object-cover transition duration-700 group-hover:scale-[1.03] sm:h-80"
                />
                <figcaption className="absolute left-4 top-4">
                  <Badge tone="dark">До</Badge>
                </figcaption>
              </figure>
              <figure className="group relative overflow-hidden rounded-[2rem] border border-white/60 bg-surface-200/40 shadow-soft">
                <GalleryImage
                  src={pair.after}
                  alt={`${pair.title} — после`}
                  className="h-72 w-full object-cover transition duration-700 group-hover:scale-[1.03] sm:h-80"
                />
                <figcaption className="absolute left-4 top-4">
                  <Badge tone="brand">После</Badge>
                </figcaption>
              </figure>
              <p className="lg:col-span-2 text-center text-sm font-medium text-surface-600">
                {pair.title}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
