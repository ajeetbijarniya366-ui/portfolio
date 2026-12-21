import { motion } from 'framer-motion'
import { ArrowDown, Sparkles } from 'lucide-react'
import { profile } from '../../data/portfolio'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import GlowButton from '../ui/GlowButton'
import ParticleField from '../ui/ParticleField'
import { scrollToId } from '../../utils/scroll'

const WORDS = [
  { text: 'Building', accent: false },
  { text: 'Digital', accent: true },
  { text: 'Experiences', accent: true },
  { text: 'That', accent: false },
  { text: 'Matter.', accent: false },
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.2 } },
}

const word = {
  hidden: { opacity: 0, y: 30, filter: 'blur(10px)' },
  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
}

const codeLines = [
  { n: 1, parts: [['const ', 'text-lime'], ['developer', 'text-white'], [' = {', 'text-muted']] },
  { n: 2, parts: [['  name: ', 'text-muted'], ["'Ajeet'", 'text-[#9ae6ff]'], [',', 'text-muted']] },
  { n: 3, parts: [['  craft: ', 'text-muted'], ["'premium web'", 'text-[#9ae6ff]'], [',', 'text-muted']] },
  { n: 4, parts: [['  stack: ', 'text-muted'], ["['React', 'Node', 'Mongo']", 'text-[#9ae6ff]']] },
  { n: 5, parts: [['}', 'text-muted']] },
  { n: 6, parts: [['', '']] },
  { n: 7, parts: [['export ', 'text-lime'], ['default ', 'text-lime'], ['developer', 'text-white']] },
]

export default function Hero() {
  const reduced = usePrefersReducedMotion()

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20 sm:pt-32">
      {/* Atmosphere */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="grid-overlay absolute inset-0 opacity-60" />
        <div className="absolute -left-40 top-10 h-[32rem] w-[32rem] animate-pulse-glow rounded-full bg-lime/[0.07] blur-[120px]" />
        <div className="absolute -right-32 bottom-0 h-[30rem] w-[30rem] animate-pulse-glow rounded-full bg-lime/[0.05] blur-[130px] [animation-delay:2s]" />
        <div className="absolute left-1/2 top-1/2 h-px w-[80%] -translate-x-1/2 bg-gradient-to-r from-transparent via-lime/20 to-transparent" />
        <ParticleField />
      </div>

      <div className="section-shell relative z-[3] grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-lime/20 bg-lime/[0.05] px-4 py-2"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-lime" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-lime">Full Stack Web Developer</span>
          </motion.div>

          <motion.h1
            variants={container}
            initial="hidden"
            animate="show"
            className="max-w-3xl font-display text-[2.6rem] font-bold leading-[1.08] tracking-tight sm:text-6xl lg:text-[4.4rem]"
          >
            {WORDS.map((w, i) => (
              <motion.span key={w.text} variants={word} className="mr-[0.25em] inline-block">
                <span className={w.accent ? 'text-gradient' : ''}>{w.text}</span>
              </motion.span>
            ))}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.7 }}
            className="mt-7"
          >
            <p className="font-display text-lg font-semibold text-white sm:text-xl">
              {profile.name} <span className="mx-2 text-white/20">/</span>
              <span className="text-muted">{profile.role}</span>
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{profile.intro}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.7 }}
            className="mt-9 flex flex-wrap items-center gap-3 sm:gap-4"
          >
            <GlowButton to="projects" icon={Sparkles}>
              Explore My Work
            </GlowButton>
            <GlowButton to="contact" variant="outline">
              Let&apos;s Talk
            </GlowButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.3, duration: 0.8 }}
            className="mt-12 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted/70"
          >
            <button type="button" onClick={() => scrollToId('about')} className="group flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 transition-colors group-hover:border-lime/50">
                <ArrowDown size={14} className="text-lime" />
              </span>
              Scroll to explore
            </button>
          </motion.div>
        </div>

        {/* Developer visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <div className="absolute -inset-10 rounded-full bg-lime/[0.06] blur-3xl" aria-hidden="true" />
          <div className="absolute -left-6 -top-6 h-24 w-24 rounded-full border border-lime/20" aria-hidden="true" />
          <div className="absolute -bottom-8 -right-5 h-32 w-32 rounded-full border border-white/10" aria-hidden="true" />

          <motion.div
            animate={reduced ? {} : { y: [0, -14, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            className="relative overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0d1014]/90 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)] backdrop-blur-xl"
          >
            <div className="flex items-center justify-between border-b border-white/[0.07] bg-white/[0.02] px-4 py-3">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#ff6b6b]/70" />
                <span className="h-2 w-2 rounded-full bg-[#ffd166]/70" />
                <span className="h-2 w-2 rounded-full bg-lime/70" />
              </div>
              <span className="font-mono text-[10px] text-muted">developer.jsx</span>
              <span className="font-mono text-[10px] text-lime">● live</span>
            </div>
            <div className="space-y-2 px-4 py-5 font-mono text-[11px] leading-relaxed sm:text-xs">
              {codeLines.map((line) => (
                <div key={line.n} className="flex gap-4">
                  <span className="w-3 select-none text-right text-white/20">{line.n}</span>
                  <span>
                    {line.parts.map(([text, color], i) => (
                      <span key={i} className={color}>
                        {text}
                      </span>
                    ))}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between border-t border-white/[0.07] bg-white/[0.02] px-4 py-3 font-mono text-[10px] text-muted">
              <span>UTF-8</span>
              <span>JavaScript React</span>
              <span className="text-lime">Ln 7, Col 1</span>
            </div>
          </motion.div>

          <div className="absolute -right-3 top-1/4 animate-float rounded-xl border border-lime/25 bg-ink/90 px-3 py-2 font-mono text-[10px] text-lime shadow-glow backdrop-blur-md sm:-right-8">
            React ⚛
          </div>
          <div className="absolute -left-4 bottom-1/4 animate-float-slow rounded-xl border border-white/15 bg-ink/90 px-3 py-2 font-mono text-[10px] text-white shadow-lg backdrop-blur-md [animation-delay:1.4s] sm:-left-10">
            Node.js ⬢
          </div>
        </motion.div>
      </div>
    </section>
  )
}
