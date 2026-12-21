import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { CodeXml, Globe2, Sparkles } from 'lucide-react'
import { projects } from '../../data/portfolio'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import SectionHeading from '../ui/SectionHeading'
import ProjectMockup from '../ui/ProjectMockup'
import GlowButton from '../ui/GlowButton'

function ProjectPreview({ project }) {
  const [failed, setFailed] = useState(false)

  if (project.image && !failed) {
    return (
      <img
        src={project.image}
        alt={`${project.title} preview`}
        loading="lazy"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover object-top"
      />
    )
  }

  return <ProjectMockup variant={project.mockup} accent={project.accent} />
}

function PreviewLink({ href, label, className, children }) {
  if (!href) return <div className={className}>{children}</div>
  return (
    <a
      href={href}
      aria-label={label}
      className={`${className} cursor-pointer`}
    >
      {children}
    </a>
  )
}

export default function Projects() {
  const ref = useRef(null)
  const reduced = usePrefersReducedMotion()
  useScrollReveal(ref)

  return (
    <section id="projects" ref={ref} className="relative overflow-hidden py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 grid-overlay opacity-30" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime/[0.035] blur-[130px]" />

      <div className="section-shell relative">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="03 / Selected Work"
            title="Featured"
            highlight="Projects"
            description="A selection of products I've designed and built — each with its own story and challenge."
          />
          <div data-reveal className="mb-12 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted sm:mb-16">
            <Sparkles size={14} className="text-lime" /> {projects.length} projects
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {projects.map((project, i) => (
            <motion.article
              key={project.id}
              data-reveal
              data-reveal-delay={(i % 2) * 0.08}
              whileHover={reduced ? {} : { y: -8 }}
              className="card-base group flex flex-col p-4 transition-colors duration-500 hover:border-lime/[0.35] hover:shadow-glow sm:p-5"
            >
              <PreviewLink
                href={project.demo}
                label={`Open ${project.title} live demo`}
                className="relative block overflow-hidden rounded-xl"
              >
                <div className="transition-transform duration-700 ease-out group-hover:scale-[1.03]">
                  <ProjectPreview project={project} />
                </div>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent opacity-60" />
                <div className="absolute left-3 top-3 flex items-center gap-2">
                  <span className="rounded-full border border-white/15 bg-black/50 px-2.5 py-1 font-mono text-[10px] text-white/80 backdrop-blur-md">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {project.featured && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-lime/30 bg-lime/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-lime backdrop-blur-md">
                      <Sparkles size={10} /> Featured
                    </span>
                  )}
                </div>
                <span
                  className="pointer-events-none absolute -inset-x-10 -top-16 h-24 rotate-12 bg-white/[0.07] blur-xl transition-transform duration-700 group-hover:translate-y-64"
                  aria-hidden="true"
                />
              </PreviewLink>

              <div className="flex flex-1 flex-col px-1 pb-1 pt-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-lime">{project.tagline}</p>
                <h3 className="mt-2 font-display text-xl font-semibold text-white transition-colors group-hover:text-lime sm:text-2xl">
                  {project.demo ? (
                    <a href={project.demo} className="hover:text-lime">
                      {project.title}
                    </a>
                  ) : (
                    project.title
                  )}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{project.description}</p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/[0.09] bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-2.5 border-t border-white/[0.07] pt-5">
                  <GlowButton
                    href={project.demo}
                    variant="primary"
                    icon={Globe2}
                    soonText="Soon"
                    className="!px-4 !py-2 !text-xs"
                  >
                    Live Demo
                  </GlowButton>
                  <GlowButton
                    href={project.github}
                    variant="outline"
                    icon={CodeXml}
                    soonText="Soon"
                    className="!px-4 !py-2 !text-xs"
                  >
                    GitHub
                  </GlowButton>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
