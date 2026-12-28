// Magic UI NumberTicker (adapted): counts up on mount, final value in SSR HTML.
import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'
export function NumberTicker({
  value,
  suffix = '',
  className,
}: {
  value: number
  suffix?: string
  className?: string
}) {
  const [n, setN] = useState(value)
  const ref = useRef<HTMLSpanElement>(null)
  const reduce = useReducedMotion()
  useEffect(() => {
    if (reduce) return
    let raf = 0
    const start = performance.now()
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / 1200)
      setN(Math.round(value * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    setN(0)
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [value, reduce])
  return (
    <span ref={ref} className={className}>
      {n}
      {suffix}
    </span>
  )
}
