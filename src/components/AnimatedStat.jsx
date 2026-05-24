import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

function formatValue(value, { decimals, suffix, prefix, useGrouping }) {
  let core
  if (decimals > 0) {
    core = value.toFixed(decimals).replace('.', ',')
  } else if (useGrouping) {
    core = Math.round(value).toLocaleString('ru-RU')
  } else {
    core = String(Math.round(value))
  }
  return `${prefix ?? ''}${core}${suffix ?? ''}`
}

function AnimatedStatMotion({
  end,
  decimals = 0,
  suffix = '',
  prefix = '',
  useGrouping = false,
  className = '',
  duration = 1400,
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-30px' })
  const opts = { decimals, suffix, prefix, useGrouping }
  const [text, setText] = useState(() => formatValue(0, opts))

  useEffect(() => {
    if (!inView) return

    let frame = 0
    const start = performance.now()

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - (1 - progress) ** 3
      setText(formatValue(end * eased, opts))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, end, decimals, suffix, prefix, useGrouping, duration])

  return (
    <dd ref={ref} className={className}>
      {text}
    </dd>
  )
}

export function AnimatedStat(props) {
  const reduced = usePrefersReducedMotion()
  const opts = {
    decimals: props.decimals ?? 0,
    suffix: props.suffix ?? '',
    prefix: props.prefix ?? '',
    useGrouping: props.useGrouping ?? false,
  }

  if (reduced) {
    return (
      <dd className={props.className}>{formatValue(props.end, opts)}</dd>
    )
  }

  return <AnimatedStatMotion {...props} />
}
