import { useRef } from 'react'
import { journey } from '../../data/portfolio'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import SectionHeading from '../ui/SectionHeading'

export default function Timeline() {
  const ref = useRef(null)
  useScrollReveal(ref)

  return (
    <section id="journey" ref={ref} className="relative overflow-hidden py-24 sm:py-32">
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-lime/[0.035] blur-[120px]" />
      <div className="section-shell relative">
        <SectionHeading
          eyebrow="05 / The Journey"
          title="Built step by"
          highlight="step."
          description="A phase-based look at the path — from first lines of code to full stack products."
          align="center"
        />

        <div className="relative mx-auto max-w-4xl">
          <span className="absolute left-[7px] top-2 h-[calc(100%-2rem)] w-px bg-gradient-to-b from-lime/60 via-white/10 to-transparent sm:left-1/2" aria-hidden="true" />

          <div className="space-y-8 sm:space-y-10">
            {journey.map((item, i) => {
              const right = i % 2 === 1
              return (
                <div
                  key={item.phase}
                  data-reveal
                  data-reveal-delay={(i % 2) * 0.06}
                  className={`relative pl-10 sm:w-1/2 sm:pl-0 ${right ? 'sm:ml-auto sm:pl-12' : 'sm:pr-12'}`}
                >
                  <span
                    className={`absolute left-0 top-6 h-[15px] w-[15px] rounded-full border-[3px] border-ink bg-lime shadow-glow ${
                      right ? 'sm:-left-[7px]' : 'sm:left-auto sm:-right-[7px]'
                    }`}
                    aria-hidden="true"
                  />
                  <div className="card-base p-5 transition-colors duration-300 hover:border-lime/30 sm:p-6">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-lime">{item.phase}</span>
                      <span className="font-mono text-[10px] text-white/20">{String(i + 1).padStart(2, '0')}</span>
                    </div>
                    <h3 className="mt-3 font-display text-lg font-semibold text-white sm:text-xl">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
