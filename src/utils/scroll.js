/**
 * Scrolls to a section reliably on desktop and mobile.
 * Mobile browsers can ignore scrolling while a menu is closing or body has
 * overflow:hidden, so we clear overflow and retry if scrolling never started.
 */
export function scrollToId(id) {
  const target = document.getElementById(id)
  if (!target) return

  document.body.style.overflow = ''
  document.documentElement.style.overflow = ''

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  // Use the collapsed navbar height (menu may still be animating closed).
  const offset = 80

  const scroll = (behavior) => {
    const el = document.getElementById(id)
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY - offset
    window.scrollTo({ top: Math.max(0, top), behavior })
  }

  const startY = window.scrollY
  scroll(reduced ? 'auto' : 'smooth')

  // If the browser ignored the smooth scroll (common on mobile after menu close),
  // force an instant jump once the overlay has finished exiting.
  setTimeout(() => {
    if (Math.abs(window.scrollY - startY) < 2) {
      scroll('auto')
    }
  }, 300)

  if (window.history?.replaceState) {
    window.history.replaceState(null, '', `#${id}`)
  }
}
