export default function SectionHeading({ eyebrow, title, highlight, description, align = 'left' }) {
  const centered = align === 'center'

  return (
    <div className={`${centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} mb-12 sm:mb-16`}>
      {eyebrow && (
        <div data-reveal className="mb-5 flex items-center gap-3">
          <span className="h-px w-8 bg-lime/70" />
          <span className="eyebrow">{eyebrow}</span>
        </div>
      )}
      <h2
        data-reveal
        data-reveal-delay="0.08"
        className="font-display text-3xl font-semibold leading-[1.15] tracking-tight sm:text-4xl lg:text-5xl"
      >
        {title} {highlight && <span className="text-gradient">{highlight}</span>}
      </h2>
      {description && (
        <p
          data-reveal
          data-reveal-delay="0.16"
          className={`mt-5 text-base leading-relaxed text-muted sm:text-lg ${centered ? 'mx-auto' : ''}`}
        >
          {description}
        </p>
      )}
    </div>
  )
}
