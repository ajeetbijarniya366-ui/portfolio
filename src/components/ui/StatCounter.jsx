import { useEffect, useRef, useState } from 'react'
import { animate, useInView } from 'framer-motion'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

export default function StatCounter({ to, suffix = '', label, decimals = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })
  const reduced = usePrefersReducedMotion()
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!inView) return undefined
    if (reduced) {
      setValue(to)
      return undefined
    }
    const controls = animate(0, to, {
      duration: 1.6,
      ease: 'easeOut',
      onUpdate: (v) => setValue(v),
    })
    return () => controls.stop()
  }, [inView, to, reduced])

  return (
    <div ref={ref} data-reveal className="glass rounded-2xl px-5 py-5 sm:px-6">
      <div className="font-display text-3xl font-bold text-white sm:text-4xl">
        {value.toFixed(decimals)}
        <span className="text-lime">{suffix}</span>
      </div>
      <div className="mt-1.5 text-xs uppercase tracking-[0.18em] text-muted sm:text-sm">{label}</div>
    </div>
  )
}
