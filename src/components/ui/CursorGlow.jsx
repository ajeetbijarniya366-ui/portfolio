import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

export default function CursorGlow() {
  const glowRef = useRef(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (reduced) return undefined
    if (!window.matchMedia('(pointer: fine)').matches) return undefined

    const target = { x: -600, y: -600 }
    const current = { x: -600, y: -600 }
    let frame

    const onMove = (event) => {
      target.x = event.clientX
      target.y = event.clientY
    }

    const tick = () => {
      current.x += (target.x - current.x) * 0.12
      current.y += (target.y - current.y) * 0.12
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${current.x}px, ${current.y}px, 0)`
      }
      frame = requestAnimationFrame(tick)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    frame = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(frame)
    }
  }, [reduced])

  if (reduced) return null

  return <div ref={glowRef} className="cursor-glow" aria-hidden="true" />
}
