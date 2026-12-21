import { ArrowUp, CodeXml, Briefcase, Mail, MessageCircle } from 'lucide-react'
import { profile } from '../../data/portfolio'
import { scrollToId } from '../../utils/scroll'

const quickLinks = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Services', id: 'services' },
  { label: 'Journey', id: 'journey' },
  { label: 'Bynora', id: 'bynora' },
  { label: 'Contact', id: 'contact' },
]

const socials = [
  { label: 'Email', icon: Mail, href: profile.email },
  { label: 'GitHub', icon: CodeXml, href: profile.socials.github },
  { label: 'LinkedIn', icon: Briefcase, href: profile.socials.linkedin },
  { label: 'WhatsApp', icon: MessageCircle, href: profile.socials.whatsapp },
]

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.07] bg-[#0a0b0e]">
      <div className="section-shell py-14 sm:py-16">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <button type="button" onClick={() => scrollToId('home')} className="flex items-center gap-3" aria-label="Back to top">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-lime/30 bg-lime/[0.06] font-display text-sm font-extrabold text-lime">
                AJ
              </span>
              <span>
                <span className="block font-display text-base font-semibold">Ajeet Bijarniya</span>
                <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-muted">Full Stack Web Developer</span>
              </span>
            </button>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
              Building digital experiences that matter — one thoughtful, beautifully engineered detail at a time.
            </p>
          </div>

          <div>
            <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.22em] text-white">Quick Navigation</h3>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2.5">
              {quickLinks.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => scrollToId(link.id)}
                  className="text-left text-sm text-muted transition-colors hover:text-lime"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.22em] text-white">Elsewhere</h3>
            <div className="flex flex-wrap gap-2">
              {socials.map(({ label, icon: Icon, href }) =>
                href ? (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-2 text-xs text-muted transition-colors hover:border-lime/40 hover:text-lime"
                  >
                    <Icon size={14} /> {label}
                  </a>
                ) : (
                  <span
                    key={label}
                    title="Link abhi add nahi kiya gaya"
                    className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-full border border-white/[0.06] px-3 py-2 text-xs text-muted/50"
                  >
                    <Icon size={14} /> {label}
                  </span>
                ),
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/[0.07] pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-xs text-muted">
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <button
            type="button"
            onClick={() => scrollToId('home')}
            className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs text-muted transition-colors hover:border-lime/40 hover:text-lime"
          >
            Back to top
            <ArrowUp size={14} className="transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  )
}
