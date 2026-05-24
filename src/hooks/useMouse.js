import { useEffect, useState } from 'react'

export function useMouse() {
  const [mouseState, setMouseState] = useState({ x: null, y: null })

  useEffect(() => {
    const handleMouseMove = (event) => {
      setMouseState({ x: event.clientX, y: event.clientY })
    }

    const handleMouseLeave = () => {
      setMouseState({ x: null, y: null })
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    document.documentElement.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  return mouseState
}
