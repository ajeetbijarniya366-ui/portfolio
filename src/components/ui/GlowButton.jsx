import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { scrollToId } from '../../utils/scroll'

const variants = {
  primary:
    'bg-lime text-ink font-semibold shadow-glow hover:shadow-glow-lg border border-lime',
  outline:
    'border border-white/20 text-white hover:border-lime/70 hover:text-lime bg-white/[0.02]',
  ghost: 'border border-transparent text-muted hover:text-white',
}

/**
 * href     -> real external/internal link
 * to       -> smooth scroll to section id
 * neither  -> disabled "Soon" button (never a fake working link)
 */
export default function GlowButton({
  children,
  href,
  to,
  onClick,
  variant = 'primary',
  icon: Icon = ArrowUpRight,
  soonText = 'Soon',
  external = false,
  className = '',
}) {
  const base = `shine group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3 text-sm tracking-wide transition-colors duration-300 ${variants[variant]} ${className}`

  const content = (
    <>
      <span className="relative z-[1]">{children}</span>
      {Icon && (
        <Icon
          size={16}
          className="relative z-[1] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      )}
    </>
  )

  if (href) {
    return (
      <motion.a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className={base}
        whileHover={{ y: -3 }}
        whileTap={{ scale: 0.97 }}
      >
        {content}
      </motion.a>
    )
  }

  if (to || onClick) {
    return (
      <motion.button
        type="button"
        onClick={onClick || (() => scrollToId(to))}
        className={base}
        whileHover={{ y: -3 }}
        whileTap={{ scale: 0.97 }}
      >
        {content}
      </motion.button>
    )
  }

  return (
    <button
      type="button"
      disabled
      title="Link abhi configure nahi kiya gaya — src/data/portfolio.js me add karein"
      aria-disabled="true"
      className={`${base} cursor-not-allowed opacity-50`}
    >
      <span className="relative z-[1]">{children}</span>
      <span className="relative z-[1] rounded-full border border-current/30 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider">
        {soonText}
      </span>
    </button>
  )
}
