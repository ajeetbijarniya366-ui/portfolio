import { useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Check, Sparkles } from 'lucide-react'
import { bynora } from '../../data/portfolio'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import GlowButton from '../ui/GlowButton'
import ProjectMockup from '../ui/ProjectMockup'

function Component({ href, className, children }) {
  if (!href) return <div className={className}>{children}</div>
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label="Visit Bynora website" className={`${className} cursor-pointer`}>
      {children}
    </a>
  )
}

export default function Bynora() {
  const ref = useRef(null)
  const reduced = usePrefersReducedMotion()
  useScrollReveal(ref)

  return (
    <section id="bynora" ref={ref} className="relative overflow-hidden py-20 sm:py-28">
      <div className="section-shell relative">
        <div className="relative overflow-hidden rounded-[28px] border border-white/[0.09] bg-[#0d0f13] px-6 py-12 sm:px-10 sm:py-16 lg:px-14">
          <div className="pointer-events-none absolute inset-0 grid-overlay opacity-30" aria-hidden="true" />
          <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-lime/[0.09] blur-[100px]" aria-hidden="true" />
          <span className="pointer-events-none absolute -right-6 top-0 font-display text-[22rem] font-extrabold leading-none text-white/[0.018] sm:text-[30rem]" aria-hidden="true">
            B
          </span>

          <div className="relative grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <div>
              <div data-reveal className="mb-8 flex items-center gap-3">
                <span className="font-display text-2xl font-extrabold tracking-[0.16em] text-white">
                  BYNORA<span className="text-lime">.</span>
                </span>
                <span className="h-px w-16 bg-lime/40" />
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Digital Agency</span>
              </div>

              <h2
                data-reveal
                data-reveal-delay="0.06"
                className="font-display text-3xl font-semibold leading-[1.14] tracking-tight sm:text-4xl lg:text-5xl"
              >
                {bynora.headline.split(' ').slice(0, 3).join(' ')}{' '}
                <span className="text-gradient">{bynora.headline.split(' ').slice(3).join(' ')}</span>
              </h2>

              <p data-reveal data-reveal-delay="0.12" className="mt-6 max-w-xl text-base leading-relaxed text-muted">
                {bynora.description}
              </p>

              <div data-reveal data-reveal-delay="0.18" className="mt-8 grid gap-3 sm:grid-cols-2">
                {bynora.services.map((service) => (
                  <div key={service} className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-lime/15 text-lime">
                      <Check size={13} strokeWidth={2.5} />
                    </span>
                    <span className="text-sm text-white/85">{service}</span>
                  </div>
                ))}
              </div>

              <div data-reveal data-reveal-delay="0.22" className="mt-10 flex flex-wrap gap-3">
                <GlowButton href={bynora.website} icon={ArrowUpRight} soonText="Soon">
                  Visit Bynora Website
                </GlowButton>
                <GlowButton to="contact" variant="outline">
                  Work With Us
                </GlowButton>
              </div>
            </div>

            <motion.div
              data-reveal
              data-reveal-delay="0.1"
              animate={reduced ? {} : { y: [0, -12, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
              className="relative mx-auto w-full max-w-lg"
            >
              <div className="absolute -inset-6 rounded-[30px] bg-lime/[0.06] blur-3xl" aria-hidden="true" />
              <Component
                href={bynora.website}
                className="relative block rounded-2xl border border-white/10 bg-[#0a0c0f] p-3 shadow-2xl"
              >
                <ProjectMockup variant="bynora" accent="#B6FF5C" />
              </Component>
              <div className="absolute -bottom-5 -left-3 flex items-center gap-2 rounded-xl border border-lime/25 bg-ink/95 px-4 py-2.5 font-mono text-[10px] uppercase tracking-wider text-lime shadow-glow backdrop-blur-md sm:-left-8">
                <Sparkles size={13} /> Ideas → Impact
              </div>
              <div className="absolute -right-2 -top-5 rounded-xl border border-white/15 bg-ink/95 px-4 py-2.5 font-mono text-[10px] uppercase tracking-wider text-white backdrop-blur-md sm:-right-6">
                Built with care
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
