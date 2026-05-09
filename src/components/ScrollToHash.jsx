import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { scrollToSection } from '@/utils/scroll'

export function ScrollToHash() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) return
    const id = hash.replace('#', '')
    const timer = window.setTimeout(() => scrollToSection(id), 50)
    return () => window.clearTimeout(timer)
  }, [pathname, hash])

  return null
}
