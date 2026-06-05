import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Clock, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { CleaningCanvas } from '@/game/CleaningCanvas'
import { GAME_DURATION_SEC, TOOL_ORDER, TOOLS } from '@/game/constants'
import { generatePromoCode, getDiscount } from '@/game/dirt'
import { GameLeadForm } from '@/game/GameLeadForm'

const phases = {
  intro: 'intro',
  playing: 'playing',
  result: 'result',
}

function formatTime(seconds) {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${m}:${s.toString().padStart(2, '0')}`
}

export function CleaningGame({ compact = false }) {
  const [phase, setPhase] = useState(phases.intro)
  const [activeTool, setActiveTool] = useState('cloth')
  const [progress, setProgress] = useState(0)
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION_SEC)
  const [promoCode, setPromoCode] = useState('')
  const [discount, setDiscount] = useState(5)
  const [gameKey, setGameKey] = useState(0)
  const timerRef = useRef(null)
  const progressRef = useRef(0)
  const finishingRef = useRef(false)

  useEffect(() => {
    progressRef.current = progress
  }, [progress])

  const finishGame = useCallback((finalProgress) => {
    if (finishingRef.current) return
    finishingRef.current = true

    if (timerRef.current) {
      clearInterval(timerRef.current)
      timerRef.current = null
    }
    const score = finalProgress ?? progressRef.current
    const tier = getDiscount(score)
    setDiscount(tier.percent)
    setPromoCode(generatePromoCode(tier.prefix))
    setPhase(phases.result)
  }, [])

  const startGame = () => {
    if (timerRef.current) clearInterval(timerRef.current)
    finishingRef.current = false
    setPhase(phases.playing)
    setActiveTool('cloth')
    setProgress(0)
    setTimeLeft(GAME_DURATION_SEC)
    setPromoCode('')
    setGameKey((k) => k + 1)
  }

  useEffect(() => {
    if (phase !== phases.playing) return undefined

    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timerRef.current)
          timerRef.current = null
          setTimeout(() => finishGame(), 0)
          return 0
        }
        return t - 1
      })
    }, 1000)

    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [phase, gameKey, finishGame])

  if (phase === phases.intro) {
    return (
      <GlassPanel className={`text-center ${compact ? 'p-6 sm:p-8' : 'p-8 sm:p-12'}`}>
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-[1.25rem] bg-brand-600 font-display text-xl font-semibold text-surface-50 shadow-lift">
          cs
        </div>
        <h2 className="font-display text-3xl font-medium text-surface-900 sm:text-4xl">
          CleanSpace Challenge
        </h2>
        <p className="mx-auto mt-4 max-w-md font-sans text-base leading-relaxed text-surface-900/60">
          Выберите инструмент и уберите комнату за {GAME_DURATION_SEC} секунд. Скидка на первую
          уборку — до 15%.
        </p>
        <ul className="mx-auto mt-6 max-w-sm space-y-2 text-left text-sm text-surface-900/55">
          {TOOL_ORDER.map((id) => (
            <li key={id} className="flex items-center gap-2">
              <span>{TOOLS[id].emoji}</span>
              <span>
                <strong className="text-surface-900">{TOOLS[id].label}</strong> — {TOOLS[id].hint}
              </span>
            </li>
          ))}
        </ul>
        <Button type="button" className="mt-8" onClick={startGame}>
          <Sparkles className="h-4 w-4" />
          Начать игру
        </Button>
      </GlassPanel>
    )
  }

  if (phase === phases.result) {
    return (
      <div className="space-y-6">
        <GameLeadForm progress={progress} discount={discount} promoCode={promoCode} />
        <div className="flex flex-wrap justify-center gap-3">
          <Button type="button" variant="secondary" onClick={startGame}>
            Играть снова
          </Button>
          <Link to="/contacts">
            <Button type="button" variant="ghost">
              Связаться с нами
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[1.25rem] bg-white/60 px-4 py-3 ring-1 ring-surface-200/70 backdrop-blur-md">
        <div className="flex items-center gap-2 font-sans text-sm text-surface-900/70">
          <Clock className="h-4 w-4 text-brand-600" />
          <span className="tabular-nums font-semibold text-surface-900">{formatTime(timeLeft)}</span>
        </div>
        <div className="flex min-w-[140px] flex-1 items-center gap-3 sm:max-w-xs sm:flex-none">
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-surface-200/80">
            <motion.div
              className="h-full rounded-full bg-brand-600"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.2 }}
            />
          </div>
          <span className="w-10 text-right text-sm font-semibold tabular-nums text-brand-700">
            {progress}%
          </span>
        </div>
      </div>

      <div key={gameKey}>
        <CleaningCanvas
          activeTool={activeTool}
          playing={phase === phases.playing}
          onProgressChange={setProgress}
          onFinish={finishGame}
        />
      </div>

      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {TOOL_ORDER.map((id) => {
          const tool = TOOLS[id]
          const active = activeTool === id
          return (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTool(id)}
              className={`rounded-[1.25rem] px-3 py-3 text-center transition sm:py-4 ${
                active
                  ? 'bg-brand-600 text-surface-50 shadow-lift ring-1 ring-accent-500/30'
                  : 'bg-white/70 text-surface-900 ring-1 ring-surface-200/80 hover:bg-white'
              }`}
            >
              <span className="text-xl sm:text-2xl">{tool.emoji}</span>
              <span className="mt-1 block text-xs font-semibold sm:text-sm">{tool.label}</span>
            </button>
          )
        })}
      </div>
      <p className="text-center text-xs text-surface-900/45">
        Ведите пальцем или мышью по грязным зонам выбранным инструментом
      </p>
    </div>
  )
}
