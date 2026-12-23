import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { navLinks } from '../../data/portfolio'
import { scrollToId } from '../../utils/scroll'

const SECTION_IDS = ['home', 'about', 'skills', 'projects', 'services', 'contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    )
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const go = (href) => {
    setOpen(false)
    document.body.style.overflow = ''
    requestAnimationFrame(() => scrollToId(href.replace('#', '')))
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open ? 'border-b border-white/10 bg-ink/85 backdrop-blur-xl' : 'border-b border-transparent bg-transparent'
      }`}
    >
      <motion.div
        style={{ scaleX: progress }}
        className="absolute inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-lime/40 via-lime to-lime/40"
      />

      <nav className="section-shell flex h-[72px] items-center justify-between" aria-label="Primary navigation">
        <button
          type="button"
          onClick={() => go('#home')}
          className="group flex items-center gap-3"
          aria-label="Ajeet Bijarniya â€” back to top"
        >
          <span className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-lime/30 bg-lime/[0.06] font-display text-sm font-extrabold tracking-tight text-lime transition-colors group-hover:bg-lime group-hover:text-ink">
            AJ
            <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-lime shadow-glow" />
          </span>
          <span className="hidden text-left sm:block">
            <span className="block font-display text-sm font-semibold leading-tight">Ajeet Bijarniya</span>
            <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-muted">Full Stack Developer</span>
          </span>
        </button>

        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const id = link.href.replace('#', '')
            const isActive = active === id
            return (
              <button
                key={link.label}
                type="button"
                onClick={() => go(link.href)}
                className={`relative rounded-full px-4 py-2 text-sm transition-colors ${
                  isActive ? 'text-white' : 'text-muted hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-full border border-lime/20 bg-lime/[0.07]"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-[1]">{link.label}</span>
              </button>
            )
          })}
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => go('#contact')}
            className="shine group relative hidden overflow-hidden rounded-full border border-lime/40 bg-lime/[0.08] px-5 py-2.5 text-sm font-medium text-lime transition-colors hover:bg-lime hover:text-ink sm:inline-flex"
          >
            <span className="relative z-[1] flex items-center gap-2">
              Let&apos;s Talk <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-white lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            <AnimatePresence mode="wait" initial={false}>
              {open ? (
                <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
                  <X size={19} />
                </motion.span>
              ) : (
                <motion.span key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
                  <Menu size={19} />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/[0.06] bg-ink/95 backdrop-blur-xl lg:hidden"
          >
            <div className="section-shell flex flex-col gap-1 py-5">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.label}
                  type="button"
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.05 }}
                  onClick={() => go(link.href)}
                  className="flex items-center justify-between rounded-xl px-4 py-3 text-left text-lg font-medium text-white hover:bg-white/[0.05]"
                >
                  {link.label}
                  <ArrowUpRight size={16} className="text-lime" />
                </motion.button>
              ))}
              <button
                type="button"
                onClick={() => go('#contact')}
                className="mt-3 rounded-full bg-lime px-5 py-3 text-center text-sm font-semibold text-ink"
              >
                Let&apos;s Talk â†’
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

