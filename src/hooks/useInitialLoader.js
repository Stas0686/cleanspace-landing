import { useState, useEffect } from 'react'

export function useInitialLoader(minMs = 720) {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const t = window.setTimeout(() => setLoading(false), minMs)
    return () => window.clearTimeout(t)
  }, [minMs])

  return loading
}
