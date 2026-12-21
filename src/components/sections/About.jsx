import { useRef } from 'react'
import { Download, Quote } from 'lucide-react'
import { profile } from '../../data/portfolio'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import SectionHeading from '../ui/SectionHeading'
import GlowButton from '../ui/GlowButton'
import StatCounter from '../ui/StatCounter'

export default function About() {
  const ref = useRef(null)
  useScrollReveal(ref)

  return (
    <section id="about" ref={ref} className="relative overflow-hidden py-24 sm:py-32">
      <div className="pointer-events-none absolute left-0 top-1/3 h-80 w-80 rounded-full bg-lime/[0.04] blur-[100px]" />
      <div className="section-shell relative">
        <SectionHeading
          eyebrow="01 / About Me"
          title="A developer who cares about"
          highlight="the details."
          description="I'm Ajeet — a full stack web developer who believes great software is equal parts engineering, design and empathy."
        />

        <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
          <div className="space-y-6 text-base leading-relaxed text-muted sm:text-lg">
            <p data-reveal>
              My journey started with curiosity about how websites are built. That curiosity turned into a craft:
              learning the fundamentals of the web, then steadily moving toward modern frameworks and complete
              full stack architectures.
            </p>
            <p data-reveal data-reveal-delay="0.08">
              Today I build <span className="text-white">responsive, high-performance websites and web applications</span>{' '}
              — from immersive frontends to the APIs and databases that power them. I care about clean code,
              thoughtful interactions and experiences that feel effortless.
            </p>
            <p data-reveal data-reveal-delay="0.12">
              I&apos;m passionate about modern design, motion and turning ambitious ideas into products that look
              exceptional and work beautifully.
            </p>

            <div data-reveal data-reveal-delay="0.16" className="flex flex-wrap gap-3 pt-2">
              <GlowButton href={profile.resumeUrl} variant="outline" icon={Download} soonText="PDF Soon">
                Download Resume
              </GlowButton>
              <GlowButton to="contact" variant="ghost">
                Work with me
              </GlowButton>
            </div>
          </div>

          {/* Portrait frame — optionally shows public/ajeet.jpg when added */}
          <div data-reveal data-reveal-delay="0.1" className="relative mx-auto w-full max-w-md">
            <div className="card-base aspect-[4/4.4] w-full p-3">
              <div className="relative h-full w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#161a1e] via-[#0e1114] to-[#161a1e]">
                <div className="absolute inset-0 grid-overlay opacity-40" />
                <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 animate-spin-slow rounded-full border border-lime/15" />
                <div className="absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10" />
                <div className="absolute left-1/2 top-1/2 h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime/[0.07] blur-2xl" />

                {profile.photoUrl ? (
                  <img
                    src={profile.photoUrl}
                    alt={profile.name}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="font-display text-7xl font-extrabold tracking-tighter text-white sm:text-8xl">
                      A<span className="text-gradient">J</span>
                    </span>
                    <span className="mt-4 font-mono text-[10px] uppercase tracking-[0.3em] text-muted">{profile.name}</span>
                  </div>
                )}

                <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-3 py-1.5 font-mono text-[9px] uppercase tracking-widest text-lime backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-lime" /> Developer
                </div>
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                  <div className="rounded-xl border border-white/10 bg-black/30 px-3 py-2 backdrop-blur-md">
                    <p className="font-mono text-[9px] uppercase tracking-widest text-muted">Focus</p>
                    <p className="mt-0.5 text-xs font-medium text-white">Frontend + Full Stack</p>
                  </div>
                  <Quote size={22} className="text-lime/50" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          <StatCounter to={10} suffix="+" label="Technologies" />
          <StatCounter to={5} suffix="" label="Featured Projects" />
          <StatCounter to={6} suffix="" label="Services Offered" />
          <StatCounter to={100} suffix="%" label="Dedication" />
        </div>
      </div>
    </section>
  )
}
