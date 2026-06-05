import { useCallback, useEffect, useRef, useState } from 'react'
import { BRUSH_RADIUS, CLEAN_RATE } from '@/game/constants'
import { calcProgress, generateDirtSpots } from '@/game/dirt'
import { loadFurnitureSprites } from '@/game/furnitureAssets'
import { drawBrushHint, drawDirtSpot, drawRoom } from '@/game/roomRenderer'

function getPointerPos(canvas, clientX, clientY) {
  const rect = canvas.getBoundingClientRect()
  const scaleX = canvas.width / rect.width
  const scaleY = canvas.height / rect.height
  return {
    x: (clientX - rect.left) * scaleX,
    y: (clientY - rect.top) * scaleY,
  }
}

export function CleaningCanvas({ activeTool, playing, onProgressChange, onFinish }) {
  const canvasRef = useRef(null)
  const spotsRef = useRef(generateDirtSpots())
  const draggingRef = useRef(false)
  const pointerRef = useRef({ x: 0, y: 0 })
  const rafRef = useRef(0)
  const finishedRef = useRef(false)
  const assetsReadyRef = useRef(false)
  const [hintPos, setHintPos] = useState(null)
  const [assetsReady, setAssetsReady] = useState(false)

  useEffect(() => {
    let cancelled = false
    loadFurnitureSprites()
      .then(() => {
        if (!cancelled) {
          assetsReadyRef.current = true
          setAssetsReady(true)
        }
      })
      .catch(() => {
        if (!cancelled) setAssetsReady(true)
      })
    return () => {
      cancelled = true
    }
  }, [])

  const cleanAtPointer = useCallback(() => {
    if (!draggingRef.current || !playing) return

    const canvas = canvasRef.current
    if (!canvas) return

    const { x, y } = pointerRef.current
    const brush = BRUSH_RADIUS[activeTool]
    let changed = false

    spotsRef.current.forEach((spot) => {
      if (spot.type !== activeTool || spot.cleaned >= 1) return

      const sx = spot.x * canvas.width
      const sy = spot.y * canvas.height
      const sr = spot.radius * Math.min(canvas.width, canvas.height)
      const dist = Math.hypot(x - sx, y - sy)

      if (dist <= brush + sr) {
        spot.cleaned = Math.min(1, spot.cleaned + CLEAN_RATE)
        changed = true
      }
    })

    if (changed) {
      const progress = calcProgress(spotsRef.current)
      onProgressChange(progress)
      if (progress >= 100 && !finishedRef.current) {
        finishedRef.current = true
        onFinish(progress)
      }
    }
  }, [activeTool, onFinish, onProgressChange, playing])

  const render = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas || !assetsReadyRef.current) return

    const ctx = canvas.getContext('2d')
    drawRoom(ctx, canvas.width, canvas.height)
    spotsRef.current.forEach((spot) => drawDirtSpot(ctx, spot, canvas.width, canvas.height))

    if (hintPos && playing) {
      drawBrushHint(ctx, hintPos.x, hintPos.y, activeTool, draggingRef.current)
    }
  }, [activeTool, hintPos, playing])

  useEffect(() => {
    const loop = () => {
      cleanAtPointer()
      render()
      rafRef.current = requestAnimationFrame(loop)
    }
    rafRef.current = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(rafRef.current)
  }, [cleanAtPointer, render])

  useEffect(() => {
    if (assetsReady) render()
  }, [assetsReady, render])

  useEffect(() => {
    const resize = () => {
      const canvas = canvasRef.current
      if (!canvas?.parentElement) return
      const { clientWidth } = canvas.parentElement
      const height = Math.min(clientWidth * 0.72, 520)
      canvas.width = clientWidth
      canvas.height = height
      render()
    }

    resize()
    window.addEventListener('resize', resize)
    return () => window.removeEventListener('resize', resize)
  }, [render])

  const handlePointerDown = (e) => {
    if (!playing) return
    draggingRef.current = true
    canvasRef.current?.setPointerCapture(e.pointerId)
    const pos = getPointerPos(canvasRef.current, e.clientX, e.clientY)
    pointerRef.current = pos
    setHintPos(pos)
  }

  const handlePointerMove = (e) => {
    if (!playing) return
    const pos = getPointerPos(canvasRef.current, e.clientX, e.clientY)
    pointerRef.current = pos
    setHintPos(pos)
  }

  const handlePointerUp = (e) => {
    draggingRef.current = false
    canvasRef.current?.releasePointerCapture(e.pointerId)
  }

  return (
    <canvas
      ref={canvasRef}
      className="block w-full touch-none rounded-[1.5rem] bg-surface-100 shadow-soft ring-1 ring-surface-200/80"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      onPointerCancel={handlePointerUp}
      aria-label="Игровое поле — уберите грязь выбранным инструментом"
    />
  )
}
