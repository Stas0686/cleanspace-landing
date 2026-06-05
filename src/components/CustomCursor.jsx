import { useEffect, useState, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useMouse } from '@/hooks/useMouse'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

let particleSeq = 0

function useFinePointer() {
  const [fine, setFine] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)')
    const update = () => setFine(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  return fine
}

function siteHue(clientX) {
  const w = window.innerWidth || 1
  return Math.round(38 + (clientX / w) * 22)
}

export function CustomCursor() {
  const location = useLocation()
  const mouseState = useMouse()
  const reduced = usePrefersReducedMotion()
  const finePointer = useFinePointer()
  const active = finePointer && !reduced && !location.pathname.startsWith('/game')

  const posRef = useRef({ x: null, y: null })
  const [particles, setParticles] = useState([])

  useEffect(() => {
    posRef.current = mouseState
  }, [mouseState])

  useEffect(() => {
    if (!active) return
    document.documentElement.classList.add('custom-cursor-active')
    return () => document.documentElement.classList.remove('custom-cursor-active')
  }, [active])

  useEffect(() => {
    if (!active) return

    let rafId
    let lastSpawn = 0

    const loop = (time) => {
      const { x, y } = posRef.current
      if (x !== null && y !== null && time - lastSpawn > 50) {
        lastSpawn = time
        const batch = Array.from({ length: 2 }, () => ({
          id: ++particleSeq,
          x: x + (Math.random() - 0.5) * 16,
          y: y + (Math.random() - 0.5) * 16,
          size: Math.random() * 2.5 + 1.5,
          intensity: Math.random() * 0.4 + 0.45,
        }))
        setParticles((prev) => [...prev, ...batch].slice(-24))
      }
      rafId = requestAnimationFrame(loop)
    }

    rafId = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(rafId)
  }, [active])

  if (!active) return null

  const visible = mouseState.x !== null && mouseState.y !== null
  const hue = visible ? siteHue(mouseState.x) : 42

  return (
    <>
      {visible ? (
        <motion.div
          className="pointer-events-none fixed z-[110] mix-blend-multiply"
          animate={{
            left: mouseState.x - 18,
            top: mouseState.y - 18,
          }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
          style={{ width: 36, height: 36 }}
        >
          <div
            className="h-full w-full rounded-full"
            style={{
              background: `radial-gradient(circle at center,
                  hsl(${hue}, 28%, 72%),
                  hsl(${hue + 8}, 35%, 48%))`,
              boxShadow: `0 0 18px hsla(${hue}, 40%, 42%, 0.35)`,
            }}
          />
        </motion.div>
      ) : null}

      <AnimatePresence>
        {particles.map((particle, index) => (
          <motion.div
            key={particle.id}
            className="pointer-events-none fixed z-[109] mix-blend-multiply"
            style={{
              left: particle.x,
              top: particle.y,
              translate: '-50% -50%',
            }}
            initial={{ opacity: particle.intensity, scale: 0 }}
            animate={{ opacity: 0, scale: particle.size }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.85, ease: 'easeOut' }}
          >
            <div
              className="rounded-full"
              style={{
                width: `${particle.size * 3.5}px`,
                height: `${particle.size * 3.5}px`,
                background: `radial-gradient(circle at center,
                  hsla(${hue + index * 4}, 38%, 58%, ${0.55 + particle.intensity * 0.3}),
                  transparent)`,
                filter: 'blur(1.5px)',
              }}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </>
  )
}
