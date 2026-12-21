import { useRef } from 'react'
import { motion } from 'framer-motion'
import {
  Atom,
  Braces,
  Code2,
  Database,
  GitBranch,
  Layers3,
  Palette,
  PlugZap,
  Server,
  Wind,
  Zap,
} from 'lucide-react'
import { skills } from '../../data/portfolio'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import SectionHeading from '../ui/SectionHeading'

const ICONS = {
  code: Code2,
  palette: Palette,
  braces: Braces,
  atom: Atom,
  wind: Wind,
  server: Server,
  zap: Zap,
  database: Database,
  git: GitBranch,
  plug: PlugZap,
}

export default function Skills() {
  const ref = useRef(null)
  const reduced = usePrefersReducedMotion()
  useScrollReveal(ref)

  return (
    <section id="skills" ref={ref} className="relative overflow-hidden py-24 sm:py-32">
      <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-lime/[0.04] blur-[110px]" />
      <div className="section-shell relative">
        <SectionHeading
          eyebrow="02 / Toolkit"
          title="Skills &"
          highlight="Technologies"
          description="The tools I use to design, build and ship modern web experiences."
          align="center"
        />

        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
          {skills.map((skill, i) => {
            const Icon = ICONS[skill.icon] || Layers3
            return (
              <motion.div
                key={skill.name}
                data-reveal
                data-reveal-delay={(i % 5) * 0.06}
                whileHover={reduced ? {} : { y: -6 }}
                className="card-base group flex min-h-[150px] flex-col justify-between p-4 transition-colors duration-300 hover:border-lime/40 sm:p-5"
              >
                <span
                  className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-lime/0 blur-2xl transition-all duration-500 group-hover:bg-lime/20"
                  aria-hidden="true"
                />
                <div className="flex items-start justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-lime transition-colors duration-300 group-hover:border-lime/40 group-hover:bg-lime group-hover:text-ink">
                    <Icon size={20} strokeWidth={1.7} />
                  </span>
                  <span className="font-mono text-[10px] text-white/20">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <div className="relative z-[1] mt-5">
                  <h3 className="font-display text-sm font-semibold text-white sm:text-base">{skill.name}</h3>
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted">{skill.category}</span>
                    <span className="h-1 w-1 rounded-full bg-lime opacity-60" />
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
