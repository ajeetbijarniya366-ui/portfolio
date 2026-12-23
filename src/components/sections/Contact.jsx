import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { AlertCircle, Check, CodeXml, Briefcase, Mail, MessageCircle, Send } from 'lucide-react'
import { profile } from '../../data/portfolio'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import SectionHeading from '../ui/SectionHeading'

const EMPTY = { name: '', email: '', subject: '', message: '' }

const channels = [
  { label: 'Email', value: profile.email, icon: Mail, href: profile.email ? `mailto:${profile.email}` : '' },
  { label: 'GitHub', value: profile.socials.github, icon: CodeXml, href: profile.socials.github },
  { label: 'LinkedIn', value: profile.socials.linkedin, icon: Briefcase, href: profile.socials.linkedin },
  { label: 'WhatsApp', value: profile.socials.whatsapp, icon: MessageCircle, href: profile.socials.whatsapp },
]

function Field({ label, name, value, error, textarea, onChange, placeholder, type = 'text' }) {
  const shared = {
    id: name,
    name,
    value,
    onChange,
    placeholder,
    'aria-invalid': Boolean(error),
    'aria-describedby': error ? `${name}-error` : undefined,
    className: `w-full rounded-xl border bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/25 outline-none transition-colors focus:border-lime/60 focus:bg-white/[0.05] ${error ? 'border-red-400/60' : 'border-white/10'} ${textarea ? 'min-h-[150px] resize-y' : ''}`,
  }

  return (
    <div>
      <label htmlFor={name} className="mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
        {label}
      </label>
      {textarea ? <textarea {...shared} /> : <input {...shared} type={type} />}
      {error && (
        <p id={`${name}-error`} role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
          <AlertCircle size={12} /> {error}
        </p>
      )}
    </div>
  )
}

export default function Contact() {
  const ref = useRef(null)
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [feedback, setFeedback] = useState('')
  useScrollReveal(ref)

  const update = (e) => {
    setValues((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    setErrors((prev) => ({ ...prev, [e.target.name]: undefined }))
  }

  const validate = () => {
    const next = {}
    if (!values.name.trim()) next.name = 'Please enter your name.'
    if (!values.email.trim()) next.email = 'Please enter your email address.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) next.email = 'Please enter a valid email address.'
    if (!values.subject.trim()) next.subject = 'Please add a subject.'
    if (values.message.trim().length < 10) next.message = 'Please write at least 10 characters.'
    return next
  }

  const submit = async (e) => {
    e.preventDefault()
    const next = validate()
    setErrors(next)
    if (Object.keys(next).length) return

    setStatus('sending')

    const payload = {
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
    }

    const text =
      'Hi Ajeet, new portfolio enquiry:%0A%0A' +
      'Name: ' + encodeURIComponent(payload.name) +
      '%0AEmail: ' + encodeURIComponent(payload.email) +
      '%0ASubject: ' + encodeURIComponent(payload.subject) +
      '%0AMessage: ' + encodeURIComponent(payload.message)

    const mailSubject = encodeURIComponent(payload.subject)
    const mailBody = encodeURIComponent('Name: ' + payload.name + '\nEmail: ' + payload.email + '\n\n' + payload.message)
    const mailto = profile.email ? `mailto:${profile.email}?subject=${mailSubject}&body=${mailBody}` : ''

    const waNumber = (profile.whatsappNumber || profile.socials.whatsapp || '').replace(/[^0-9]/g, '')
    const whatsapp = waNumber ? `https://wa.me/${waNumber}?text=${text}` : `https://wa.me/?text=${text}`

    if (profile.contactEndpoint) {
      try {
        const res = await fetch(profile.contactEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        })
        if (!res.ok) throw new Error('Request failed')
      } catch {
        // fall through to WhatsApp/email so the enquiry still reaches you
      }
    }

    // Open WhatsApp with the prefilled message to your number, then email draft.
    window.open(whatsapp, '_blank', 'noopener,noreferrer')
    if (mailto) {
      setTimeout(() => {
        window.open(mailto, '_self')
      }, 600)
    }

    setStatus('success')
    setFeedback(
      waNumber
        ? 'WhatsApp khul raha hai message ke saath. Email draft bhi open ho jayega.'
        : 'WhatsApp message ready hai (number add karne ke liye src/data/portfolio.js me whatsappNumber bharo). Email draft bhi open ho jayega.'
    )
    setValues(EMPTY)
  }

  return (
    <section id="contact" ref={ref} className="relative overflow-hidden py-24 sm:py-32">
      <div className="pointer-events-none absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-lime/[0.045] blur-[120px]" />
      <div className="pointer-events-none absolute inset-0 grid-overlay opacity-20" />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute right-10 top-20 h-40 w-40 rounded-full border border-lime/15"
        animate={{ y: [0, -14, 0], rotate: [0, 8, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="section-shell relative">
        <SectionHeading
          eyebrow="06 / Get In Touch"
          title="Let's build something"
          highlight="remarkable."
          description="Have a project, an idea, or just want to say hello? Drop a message  I'd love to hear from you."
        />

        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <div data-reveal>
              <h3 className="font-display text-2xl font-semibold leading-tight text-white sm:text-3xl">
                Your idea, <span className="text-gradient">elevated.</span>
              </h3>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-muted sm:text-base">
                Tell me what you&apos;re working on. I&apos;ll get back to you as soon as I can and we can take it from there.
              </p>
            </div>

            <div data-reveal data-reveal-delay="0.08" className="mt-9 space-y-3">
              {channels.map(({ label, value, icon: Icon, href }, i) =>
                href ? (
                  <motion.a
                    key={label}
                    href={href}
                    target={href.startsWith('mailto:') ? undefined : '_blank'}
                    rel="noopener noreferrer"
                    whileHover={{ x: 6 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                    className="group flex items-center gap-4 rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 py-3.5 transition-colors hover:border-lime/40"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-lime">
                      <Icon size={18} />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[10px] uppercase tracking-wider text-muted">{label}</span>
                      <span className="block truncate text-sm text-white">{value}</span>
                    </span>
                    <Send size={14} className="ml-auto text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-lime" />
                  </motion.a>
                ) : (
                  <div
                    key={label}
                    title="Link abhi add nahi kiya gaya"
                    className="flex cursor-not-allowed items-center gap-4 rounded-xl border border-white/[0.05] bg-white/[0.015] px-4 py-3.5 opacity-60"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.07] bg-white/[0.02] text-muted">
                      <Icon size={18} />
                    </span>
                    <span>
                      <span className="block font-mono text-[10px] uppercase tracking-wider text-muted">{label}</span>
                      <span className="block text-sm text-muted">Add link in config</span>
                    </span>
                  </div>
                ),
              )}
            </div>

            <div data-reveal data-reveal-delay="0.14" className="mt-8 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
              <span className="h-px w-10 bg-lime/50" /> Based in {profile.location} · Working worldwide
            </div>
          </div>

          <motion.form
            data-reveal
            data-reveal-delay="0.08"
            onSubmit={submit}
            noValidate
            className="card-base p-5 sm:p-8"
          >
            <div className="mb-7 flex items-center justify-between">
              <div>
                <h3 className="font-display text-lg font-semibold text-white">Send a Message</h3>
                <p className="mt-1 text-xs text-muted">Fill in the details below.</p>
              </div>
              <motion.span
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-lime/25 bg-lime/[0.07] text-lime"
              >
                <Send size={16} />
              </motion.span>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Your Name" name="name" value={values.name} error={errors.name} onChange={update} placeholder="Ajeet" />
              <Field label="Email Address" name="email" type="email" value={values.email} error={errors.email} onChange={update} placeholder="you@example.com" />
            </div>
            <div className="mt-5">
              <Field label="Subject" name="subject" value={values.subject} error={errors.subject} onChange={update} placeholder="Let's talk about a project" />
            </div>
            <div className="mt-5">
              <Field label="Message" name="message" textarea value={values.message} error={errors.message} onChange={update} placeholder="Tell me a little about what you have in mind..." />
            </div>

            <motion.button
              type="submit"
              disabled={status === 'sending'}
              whileHover={{ scale: status === 'sending' ? 1 : 1.03, y: status === 'sending' ? 0 : -2 }}
              whileTap={{ scale: 0.98 }}
              className="shine group relative mt-6 inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-lime px-6 py-3.5 text-sm font-semibold text-ink shadow-glow transition-all hover:shadow-glow-lg disabled:cursor-wait disabled:opacity-70 sm:w-auto"
            >
              <span className="relative z-[1] flex items-center gap-2">
                {status === 'sending' ? (
                  <>
                    <span className="inline-flex gap-1">
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-ink [animation-delay:0ms]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-ink [animation-delay:120ms]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-ink [animation-delay:240ms]" />
                    </span>
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <Send size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </>
                )}
              </span>
            </motion.button>

            {feedback && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                role="status"
                className={`mt-4 flex items-start gap-2 rounded-xl border px-4 py-3 text-sm ${status === 'error' ? 'border-red-400/25 bg-red-400/[0.06] text-red-300' : 'border-lime/25 bg-lime/[0.06] text-lime'}`}
              >
                {status === 'error' ? <AlertCircle size={16} className="mt-0.5 shrink-0" /> : <Check size={16} className="mt-0.5 shrink-0" />}
                <span>{feedback}</span>
              </motion.div>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  )
}
