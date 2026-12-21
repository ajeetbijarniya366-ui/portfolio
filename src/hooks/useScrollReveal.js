import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'

gsap.registerPlugin(ScrollTrigger)

/**
 * Scroll-triggered reveals for any descendant with `data-reveal`.
 * Optional `data-reveal-delay="0.15"` staggers an element.
 * Elements are visible by default — animations only set the initial state
 * when GSAP actually runs, so reduced-motion / no-JS users never see blanks.
 */
export function useScrollReveal(scopeRef, deps = []) {
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (reduced || !scopeRef.current) return undefined

    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-reveal]').forEach((el) => {
        const delay = Number(el.dataset.revealDelay || 0)
        gsap.fromTo(
          el,
          { y: 34, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            delay,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          },
        )
      })
    }, scopeRef)

    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced, ...deps])
}
