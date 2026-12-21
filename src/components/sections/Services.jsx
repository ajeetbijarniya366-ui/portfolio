import { useRef } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Globe2,
  Layers3,
  LayoutTemplate,
  RefreshCw,
  ShoppingBag,
  Smartphone,
} from 'lucide-react'
import { services } from '../../data/portfolio'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import SectionHeading from '../ui/SectionHeading'
import GlowButton from '../ui/GlowButton'

const ICONS = {
  globe: Globe2,
  layout: LayoutTemplate,
  layers: Layers3,
  bag: ShoppingBag,
  mobile: Smartphone,
  refresh: RefreshCw,
}

export default function Services() {
  const ref = useRef(null)
  const reduced = usePrefersReducedMotion()
  useScrollReveal(ref)

  return (
    <section id="services" ref={ref} className="relative overflow-hidden py-24 sm:py-32">
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-lime/[0.045] blur-[120px]" />
      <div className="section-shell relative">
        <SectionHeading
          eyebrow="04 / What I Do"
          title="Services built for"
          highlight="real impact."
          description="From a single landing page to a complete product — thoughtful development at every scale."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => {
            const Icon = ICONS[service.icon] || Layers3
            return (
              <motion.div
                key={service.title}
                data-reveal
                data-reveal-delay={(i % 3) * 0.07}
                whileHover={reduced ? {} : { y: -6 }}
                className="card-base group flex min-h-[230px] flex-col p-6 transition-colors duration-300 hover:border-lime/40"
              >
                <span
                  className="pointer-events-none absolute -bottom-12 -left-12 h-32 w-32 rounded-full bg-lime/0 blur-3xl transition-all duration-500 group-hover:bg-lime/[0.14]"
                  aria-hidden="true"
                />
                <div className="flex items-start justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-lime transition-colors duration-300 group-hover:bg-lime group-hover:text-ink">
                    <Icon size={21} strokeWidth={1.7} />
                  </span>
                  <span className="font-mono text-[10px] text-white/20">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h3 className="mt-6 font-display text-lg font-semibold text-white">{service.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{service.description}</p>
                <div className="mt-5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted transition-colors group-hover:text-lime">
                  Explore <ArrowUpRight size={13} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </motion.div>
            )
          })}
        </div>

        <div data-reveal className="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl border border-lime/20 bg-lime/[0.04] p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h3 className="font-display text-xl font-semibold text-white sm:text-2xl">Have something specific in mind?</h3>
            <p className="mt-2 text-sm text-muted">Let&apos;s talk about your idea and shape it into something remarkable.</p>
          </div>
          <GlowButton to="contact" className="shrink-0">
            Start a Conversation
          </GlowButton>
        </div>
      </div>
    </section>
  )
}
